import { PageFrame, PageFrameProps } from "./types"
import { DefaultFrame } from "./DefaultFrame"

/**
 * Igual ao frame "default" (três colunas), mas cada barra lateral ganha um botão
 * para recolhê-la ou abri-la de novo, independente da outra.
 *
 * - O estado fica em atributos do <html> (data-sidebar-left / data-sidebar-right),
 *   que a navegação SPA não substitui, e é salvo no localStorage.
 * - O script roda no início do <body>, antes das barras aparecerem: a página já
 *   abre com elas recolhidas, sem "piscar".
 * - Os estilos estão em quartz/styles/custom.scss ("Barras laterais recolhíveis").
 *
 * Usado pelas notas via `layout.byPageType.content.template: collapsible`.
 */

const STORAGE_KEY = "sidebar-state"

const script = `(() => {
  const root = document.documentElement
  const KEY = ${JSON.stringify(STORAGE_KEY)}
  const sides = ["left", "right"]
  const names = { left: "esquerda", right: "direita" }
  let state = {}
  try { state = JSON.parse(localStorage.getItem(KEY) || "{}") || {} } catch {}
  for (const side of sides) {
    if (state[side] === "collapsed") root.dataset["sidebar" + (side === "left" ? "Left" : "Right")] = "collapsed"
  }
  if (window.__sidebarToggleReady) return
  window.__sidebarToggleReady = true

  const attr = (side) => "sidebar" + (side === "left" ? "Left" : "Right")
  const isCollapsed = (side) => root.dataset[attr(side)] === "collapsed"
  const sync = () => {
    for (const btn of document.querySelectorAll("button.sidebar-toggle")) {
      const side = btn.dataset.side
      const collapsed = isCollapsed(side)
      const label = (collapsed ? "Mostrar" : "Recolher") + " barra lateral " + names[side]
      btn.setAttribute("aria-expanded", String(!collapsed))
      btn.setAttribute("aria-label", label)
      btn.title = label
    }
  }
  document.addEventListener("click", (e) => {
    const btn = e.target instanceof Element ? e.target.closest("button.sidebar-toggle") : null
    if (!btn) return
    const side = btn.dataset.side
    if (isCollapsed(side)) delete root.dataset[attr(side)]
    else root.dataset[attr(side)] = "collapsed"
    const next = {}
    for (const s of sides) if (isCollapsed(s)) next[s] = "collapsed"
    try { localStorage.setItem(KEY, JSON.stringify(next)) } catch {}
    sync()
  })
  document.addEventListener("nav", sync)
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", sync)
  else sync()
})()`

// Ícone de "painel": um retângulo com a coluna lateral marcada.
const PanelIcon = ({ side }: { side: "left" | "right" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d={side === "left" ? "M9 3v18" : "M15 3v18"} />
  </svg>
)

const ToggleButton = ({ side }: { side: "left" | "right" }) => {
  const label = `Recolher barra lateral ${side === "left" ? "esquerda" : "direita"}`
  return (
    <button
      type="button"
      class={`sidebar-toggle ${side}`}
      data-side={side}
      aria-expanded="true"
      aria-label={label}
      title={label}
    >
      <PanelIcon side={side} />
    </button>
  )
}

export const CollapsibleFrame: PageFrame = {
  name: "collapsible",
  render(props: PageFrameProps) {
    const page = DefaultFrame.render(props)
    // DefaultFrame devolve um fragmento: [aside.left, main, aside.right, ...footer]
    const children = [page.props.children].flat()
    const withToggle = children.map((child: any) => {
      const cls: string | undefined = child?.props?.class
      if (child?.type === "aside" && cls?.includes("sidebar")) {
        const side = cls.includes("left") ? "left" : "right"
        return {
          ...child,
          props: {
            ...child.props,
            children: [<ToggleButton side={side} />, ...[child.props.children].flat()],
          },
        }
      }
      return child
    })
    return (
      <>
        <script dangerouslySetInnerHTML={{ __html: script }} />
        {withToggle}
      </>
    )
  },
}
