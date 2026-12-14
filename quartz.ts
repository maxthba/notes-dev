import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { componentRegistry } from "./quartz/components/registry"

// Opções que precisam de funções (não cabem no quartz.config.yaml).
// Precisam vir antes de loadQuartzConfig().

// "Últimas aulas" na página inicial: só as notas da pasta de aulas.
componentRegistry.setOptionOverrides("@quartz-community/recent-notes", {
  filter: (page: { slug?: string }) =>
    page.slug?.toLowerCase().startsWith("01---aulas-diarias/") ?? false,
})

// Texto do tempo de leitura na imagem de prévia, em português.
componentRegistry.setOptionOverrides("@quartz-community/og-image", {
  readingTimeText: (minutes: number) => `Leitura de ${minutes} min`,
})

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()
