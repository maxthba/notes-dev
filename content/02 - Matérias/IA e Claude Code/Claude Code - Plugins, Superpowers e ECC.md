---
tags:
  - materia
  - ia
  - ia/plugins
modulo: IA e Claude Code
aula_origem: "[[2026-12-15 - IA na Prática com Claude Code]]"
date: 2026-12-15
status: aprendendo
description: "Como instalar plugins e marketplaces no Claude Code, e como funcionam o Superpowers e o Everything Claude Code."
---

# Claude Code - Plugins, Superpowers e ECC

> **Material de estudo · 15/12/2026**

## Plugins

Um plugin é um **pacote** que instala de uma vez skills, comandos, subagentes, hooks e servidores MCP. Eles vêm de um **marketplace** (catálogo). O marketplace oficial da Anthropic, `claude-plugins-official`, já vem configurado.

**Como instalar:**

```text
/plugin                                              # abre o painel: Discover, Installed, Marketplaces
/plugin install commit-commands@claude-plugins-official
/plugin marketplace add minha-empresa/plugins        # adiciona outro marketplace (repo no GitHub)
/plugin install revisor-java@plugins                 # instala de um marketplace adicionado
/reload-plugins                                      # aplica as mudanças na sessão aberta
```

Pelo terminal (fora do Claude Code): `claude plugin install commit-commands@claude-plugins-official --scope project`.

Ao instalar, você escolhe o **escopo**:

| Escopo | Quem recebe | Onde fica registrado |
|---|---|---|
| Usuário | Você, em todos os projetos | `~/.claude/settings.json` |
| Projeto | Toda a equipe do repositório | `.claude/settings.json` (vai pro Git) |
| Local | Só você, só neste repositório | `.claude/settings.local.json` |

**Alguns plugins do marketplace oficial** (confira a lista atual em `/plugin` → Discover):

| Plugin | O que adiciona |
|---|---|
| `commit-commands` | Comandos para commit, push e abrir PR (`/commit-commands:commit`). |
| `code-review` | Revisão automática de código/PR. |
| `feature-dev` | Fluxo guiado para desenvolver uma feature (explorar, planejar, implementar, revisar). |
| `security-guidance` | Hook que avisa sobre padrões inseguros enquanto o Claude edita. |
| `jdtls-lsp` | Servidor de linguagem Java: o Claude vê erros de compilação e navega pelo código como a IDE. |

Depois de instalar, os comandos aparecem como `/<plugin>:<comando>`.

> [!warning] Antes de instalar
> Um plugin pode rodar hooks e servidores MCP na sua máquina. Leia o painel de detalhes ("Will install") e prefira marketplaces confiáveis.

## Plugin Superpowers

O **Superpowers** (de Jesse Vincent, `obra/superpowers`) é um plugin com uma biblioteca de **skills** que fazem o Claude seguir um processo de engenharia disciplinado: projetar antes de codar, planejar em tarefas pequenas, TDD e revisão entre tarefas. As skills **ativam sozinhas** pelo contexto do pedido; não precisa de comando especial.

**Como instalar:**

```text
/plugin marketplace add obra/superpowers-marketplace
/plugin install superpowers@superpowers-marketplace
```

Depois, abra uma sessão nova e pergunte: "Você tem superpowers?" para confirmar que carregou.

**Como funciona:**

```mermaid
flowchart TD
    A["Pedido: 'vamos criar a feature X'"] --> B[brainstorming<br/>perguntas + design aprovado por você]
    B --> C[using-git-worktrees<br/>branch isolada para o trabalho]
    C --> D[writing-plans<br/>tarefas pequenas, cada uma com verificação]
    D --> E[executing-plans / subagent-driven-development<br/>uma tarefa por vez]
    E --> F[test-driven-development<br/>RED → GREEN → REFACTOR]
    F --> G[requesting-code-review<br/>revisão entre tarefas]
    G -- ainda há tarefas --> E
    G -- tudo pronto --> H[finishing-a-development-branch<br/>testes finais + merge, PR ou descartar]
```

| Etapa | O que acontece |
|---|---|
| **brainstorming** | O Claude faz perguntas, propõe abordagens e apresenta o design para você aprovar. O design é salvo em `docs/plans/`. |
| **using-git-worktrees** | Cria um espaço de trabalho isolado (worktree) para não mexer na sua branch atual. |
| **writing-plans** | Quebra o trabalho em tarefas pequenas, com arquivos, código e como verificar cada uma. |
| **executing-plans** | Executa o plano tarefa por tarefa (ou com um subagente por tarefa). |
| **test-driven-development** | Escreve o teste, vê falhar, implementa o mínimo, vê passar, faz commit. |
| **requesting-code-review** | Revisa a tarefa contra o plano antes de seguir; problemas graves bloqueiam o avanço. |
| **finishing-a-development-branch** | Roda os testes finais e oferece: merge, abrir PR, manter ou descartar. |

Outras skills entram conforme o pedido, ex.: "corrija este bug" ativa **systematic-debugging** (achar a causa antes de corrigir).

> [!tip] Relação com a aula
> É a mesma "espinha" vista em [[Claude Code - Pedidos e Fluxos de Trabalho|Fluxos de trabalho]] (contexto → plano → passo pequeno → verificação → commit), só que automatizada por skills.

## Everything Claude Code (ECC)

O **Everything Claude Code** (`affaan-m/everything-claude-code`) é um plugin da comunidade que junta, num pacote só, uma configuração completa: **subagentes**, **comandos**, **skills**, **hooks**, **regras** (rules) e configurações de **MCP**. A ideia é sair do Claude Code "puro" para um ambiente já organizado para planejar, testar, revisar e checar segurança.

**Como instalar:**

```text
/plugin marketplace add affaan-m/everything-claude-code
/plugin install everything-claude-code@everything-claude-code
```

> [!note] Regras são à parte
> O sistema de plugins não instala as **rules**. É preciso clonar o repositório e copiar `rules/common/` (e a pasta da sua linguagem) para `~/.claude/rules/` (todas as sessões) ou `.claude/rules/` (só o projeto).

**O que vem no pacote:**

| Peça | Exemplos |
|---|---|
| **Subagentes** | `planner` (planeja a feature), `architect` (design do sistema), `tdd-guide`, `code-reviewer`, `security-reviewer`, `build-error-resolver`, `refactor-cleaner`, `doc-updater` |
| **Comandos** | `/plan`, `/tdd`, `/code-review`, `/build-fix`, `/verify`, `/test-coverage`, `/e2e`, `/checkpoint` (no formato `/everything-claude-code:<comando>`) |
| **Skills** | Padrões de código, design de API, fluxo de TDD, testes E2E, revisão de segurança, Docker... |
| **Hooks** | Automações em eventos (ex.: checagens depois de editar, lembretes ao terminar a sessão) |
| **Rules** | Regras comuns + regras por linguagem (estilo, testes, segurança, git) |
| **MCP** | Configurações prontas de servidores MCP |

**Como usar (fluxo de uma feature):**

```mermaid
flowchart TD
    A["/plan 'descrição da feature'"] --> B[subagente planner<br/>monta o plano em etapas]
    B --> C{Você aprova o plano?}
    C -- não --> A
    C -- sim --> D["/tdd"]
    D --> E[tdd-guide<br/>teste falhando → implementação → teste passa]
    E --> F{Build quebrou?}
    F -- sim --> G["/build-fix<br/>build-error-resolver"]
    G --> E
    F -- não --> H["/code-review<br/>code-reviewer + security-reviewer"]
    H -- problemas --> E
    H -- ok --> I["/verify e /test-coverage<br/>checagem final"]
    I --> J[Commit / MR]
```

- **Bug:** `/tdd` com um teste que reproduz o bug → corrige → teste passa → `/code-review`.
- **Antes de produção:** revisão de segurança, `/e2e` e `/test-coverage`.

> [!warning] Superpowers × ECC
> - **Superpowers:** foco no **processo** (brainstorm → plano → TDD → revisão), ativado sozinho pelas skills.
> - **ECC:** **kit completo** de agentes, comandos e regras, acionados mais por comandos.
> - Os dois são da comunidade, não da Anthropic. São grandes: ocupam contexto e podem conflitar entre si. Teste um de cada vez e leia o que o plugin instala antes.

## Perguntas de Revisão
- **O que um plugin pode instalar?** Skills, comandos, subagentes, hooks e servidores MCP de uma vez.
- **Qual a diferença entre o Superpowers e o Everything Claude Code?** O Superpowers foca no processo (brainstorm, plano, TDD, revisão) ativado por skills; o ECC é um kit grande de agentes, comandos e regras acionados por comandos.

## Veja também
- [[Claude Code - Subagentes, Hooks e MCP]]
- [[Claude Code - Pedidos e Fluxos de Trabalho]]
