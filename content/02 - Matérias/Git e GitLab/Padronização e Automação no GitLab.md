---
tags:
  - materia
  - gitlab
  - gitlab/templates
  - gitlab/quick-actions
modulo: Git e GitLab
aula_origem: "[[2026-12-02 - Fluxo de Trabalho Issues e Merge Requests]]"
date: 2026-12-02
status: aprendendo
description: "Templates de Merge Request e a pasta .gitlab/ para padronizar o contexto que chega ao Code Review."
---

# Padronização e Automação no GitLab

> **Material de estudo · 02/12/2026**

## Template de Merge Request
- **O que é:** Uma descrição padrão carregada automaticamente no campo de texto sempre que um desenvolvedor abre um novo *Merge Request* (MR).
- **Onde fica:** Arquivo `Default.md` dentro da pasta `.gitlab/merge_request_templates/` na raiz do repositório. *(Outros arquivos `.md` nessa mesma pasta aparecem como opções extras em um menu seletor ao criar o MR).*
- **O que pergunta ao autor:** Guia quem abriu o MR a documentar **o que** foi alterado, **por que** a mudança é necessária e **como testar** o comportamento antes da aprovação.
- **Personalização:** Cada projeto define suas próprias perguntas, *checklists* e critérios de revisão conforme as regras da equipe.

```markdown
## O que foi feito?
<!-- Descreva resumidamente as alterações realizadas -->

## Por que essa mudança é necessária?
<!-- Explique o contexto ou vincule a issue (ex: Closes #42) -->

## Como testar?
1. Descreva o passo a passo para validar a alteração...
```

> **Ideia-chave:** O *template* de MR padroniza a entrega de contexto para o *Code Review*, evitando que o revisor precise adivinhar o objetivo ou a forma de testar o código.

## Estrutura de Projeto (`.gitlab/`)
- **Pasta `.gitlab/`:** Fica na raiz do projeto e reúne os arquivos de padronização e automação lidos pela plataforma GitLab.
- **Padrão de nomenclatura:** Os nomes das subpastas devem ser escritos exatamente em **letras minúsculas** (`merge_request_templates` e `issue_templates`) para que o GitLab os reconheça automaticamente.

```text
projeto/
└── .gitlab/
    ├── merge_request_templates/
    │   └── Default.md
    └── issue_templates/
        └── Default.md
```

> **Ideia-chave:** Como os modelos ficam versionados dentro do próprio repositório, qualquer mudança nos padrões de *Issues* ou *Merge Requests* da equipe também fica registrada no histórico do Git.

## Exemplos de Templates no GitLab

### 1. Template de Merge Request (`.gitlab/merge_request_templates/Default.md`)
Modelo padrão para guiar o autor na abertura do MR e facilitar o *Code Review* da equipe:

```markdown
## O que foi feito?
<!-- Descreva de forma objetiva as alterações implementadas neste MR -->

## Por que essa mudança é necessária?
<!-- Explique o contexto da demanda ou o problema resolvido -->
Closes #numero-da-issue

## Como testar?
1. Acesse a tela ou rota...
2. Execute a ação...
3. Verifique se o resultado esperado ocorre...

## Checklist do Autor
- [ ] Testei as alterações localmente
- [ ] Os testes automatizados passaram na pipeline
- [ ] Não deixei logs temporários ou dados sensíveis no código
```

### 2. Template de Issue — Reporte de Bug (`.gitlab/issue_templates/Bug.md`)
Modelo para padronizar a abertura de falhas com passos reproduzíveis e aplicação automática de etiquetas (*labels*):

```markdown
## Descrição do Problema
<!-- Resuma o que está acontecendo de errado -->

## Passos para Reproduzir
1. Acesse '...'
2. Clique em '...'
3. Observe o erro...

## Comportamento Esperado vs. Atual
- **Esperado:** O sistema deveria...
- **Atual:** O sistema está exibindo...

## Evidências (Prints ou Logs)
<!-- Cole aqui capturas de tela ou mensagens de erro -->

/label ~bug ~triagem
```

> **Ideia-chave:** Além de estruturar o texto em Markdown, os *templates* do GitLab suportam **Quick Actions** (comandos iniciados com `/`, como `/label` ou `/assign`) que aplicam etiquetas e responsáveis automaticamente ao criar a *Issue* ou o *Merge Request*.

## Quick Actions
- **O que são:** Atalhos em formato de comando de texto que executam ações administrativas no GitLab automaticamente ao salvar uma descrição ou comentário em *Issues* e *Merge Requests*.
- **Regra de escrita:** Cada comando deve ser escrito **em uma linha própria e isolada**, começando com barra (`/`). Ao enviar o comentário, o GitLab executa a ação e oculta o comando do texto final.
- **Principais comandos usados no dia a dia:**
  - `/assign_reviewer @usuario`: Designa quem fará o *Code Review* do MR.
  - `/assign @usuario`: Define o responsável (*assignee*) pela entrega da tarefa.
  - `/label ~bug ~urgente`: Aplica etiquetas (*labels*) para categorizar a demanda.
  - `/draft`: Marca o MR como rascunho (*Work in Progress*), bloqueando o *merge* até ficar pronto.
  - `/approve`: Registra sua aprovação no *Merge Request* sem precisar clicar no botão da interface.
  - `/merge`: Agenda o *merge* automático assim que a *pipeline* terminar com sucesso.

```markdown
Código revisado e testes validados localmente.

/label ~revisado ~pronto-para-merge
/assign_reviewer @maria.silva
```

> **Ideia-chave:** As *Quick Actions* agilizam o fluxo de trabalho da equipe porque permitem revisar, etiquetar e encaminhar tarefas usando apenas o teclado, sem navegar por vários menus da interface.
