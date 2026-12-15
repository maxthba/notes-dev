---
tags:
  - materia
  - ia
  - ia/configuracao
modulo: IA e Claude Code
aula_origem: "[[2026-12-15 - IA na Prática com Claude Code]]"
date: 2026-12-15
status: aprendendo
description: "As sete peças que configuram o Claude Code no projeto, com exemplos de subagente, hook e servidor MCP."
---

# Claude Code - Subagentes, Hooks e MCP

> **Material de estudo · 15/12/2026**

## Sete peças transformam o Claude Code de um chat no terminal em uma ferramenta do projeto

| Peça | O que é | Onde fica | Exemplo |
|---|---|---|---|
| **CLAUDE.md** | Memória do projeto: comandos, convenções e regras. É lido no começo de toda sessão. | `CLAUDE.md` na raiz (ou `.claude/CLAUDE.md`) | "Valores monetários sempre com `BigDecimal`." |
| **Comando** | Um pedido que você repete muito, salvo como `/nome`. Pode receber argumentos. | `.claude/commands/nome.md` | `/testar Carrinho` roda os testes da classe e resume as falhas. |
| **Skill** | Um "manual" de uma tarefa (instruções + arquivos de apoio). O Claude carrega sozinho quando a tarefa combina com a descrição, ou você chama por `/nome`. | `.claude/skills/nome/SKILL.md` | Skill "criar-entidade" com o passo a passo e o modelo de classe do projeto. |
| **Subagente** | Um Claude especialista com contexto próprio, instruções e ferramentas limitadas. Trabalha separado e devolve só o resultado. | `.claude/agents/nome.md` | `revisor-java`: só lê o diff e aponta problemas, sem editar nada. |
| **Hook** | Um comando que roda **automaticamente** em um evento (antes/depois de usar uma ferramenta, ao terminar etc.). Não depende do Claude "lembrar". | `.claude/settings.json` | Depois de cada edição em `.java`, rodar o formatador; bloquear edição em `src/test`. |
| **MCP** | Conector que dá ao Claude acesso a sistemas de fora: banco de dados, GitLab, Jira, navegador. | `.mcp.json` na raiz | Servidor MCP do GitLab para ler issues e MRs. |
| **Plugin** | Um pacote que junta várias peças (comandos, skills, subagentes, hooks, MCP) para instalar de uma vez com `/plugin`. | Instalado de um *marketplace* | Plugin do time com o `revisor-java` + hooks + comandos padrão. |

Tudo fica versionado no Git junto com o código, então a equipe inteira usa a mesma configuração:

```text
meu-projeto/
├── CLAUDE.md               # memória do projeto
├── .mcp.json               # conectores MCP
├── .claude/
│   ├── settings.json       # permissões e hooks
│   ├── commands/
│   │   └── testar.md       # /testar
│   ├── skills/
│   │   └── criar-entidade/
│   │       └── SKILL.md
│   └── agents/
│       └── revisor-java.md # subagente
└── src/
```

> [!tip] Qual peça usar?
> - Regra que vale **sempre** → `CLAUDE.md`.
> - Pedido que **você** repete → **comando**.
> - Procedimento que o **Claude** deve seguir quando a tarefa aparecer → **skill**.
> - Tarefa que precisa de **contexto separado** ou ferramentas limitadas → **subagente**.
> - Algo que **tem que** acontecer, sem exceção → **hook**.
> - Acesso a **sistema externo** → **MCP**.
> - **Compartilhar** tudo isso com outros projetos → **plugin**.

## Subagentes

**Como criar:** rode `/agents` no Claude Code e siga o assistente, ou crie o arquivo à mão em `.claude/agents/`. O arquivo tem um cabeçalho (nome, descrição e ferramentas permitidas) e, abaixo, as instruções do agente.

```markdown
---
name: revisor-java
description: Revisa diffs de código Java procurando quebras de encapsulamento, uso de double para dinheiro e falta de testes. Use antes de abrir um MR.
tools: Read, Grep, Glob, Bash(git diff:*)
---
Você é um revisor de código Java para um curso de POO.

Ao receber uma tarefa:
1. Rode `git diff main...HEAD` e leia só os arquivos alterados.
2. Aponte problemas em três níveis: bloqueia, deveria corrigir, sugestão.
3. Verifique: atributos private, BigDecimal para valores, testes para código novo.
4. Não edite nenhum arquivo. Devolva só a lista de apontamentos com arquivo e linha.
```

**Como usar:**
- **Pedindo pelo nome:** "Use o subagente `revisor-java` no diff desta branch contra a `main`."
- **Automático:** o Claude lê a `description` e chama o subagente sozinho quando a tarefa combina (por isso a descrição precisa dizer *quando* usar).

> [!note] Por que usar um subagente
> Ele trabalha com um **contexto separado**: lê vários arquivos, pensa, e devolve só o resumo. A conversa principal não enche, e as ferramentas limitadas (`tools`) garantem que o revisor não vai editar nada.

## Hooks

Um hook é um comando que o Claude Code roda **automaticamente** quando um evento acontece. Os eventos mais usados:

| Evento | Quando dispara | Uso típico |
|---|---|---|
| `PreToolUse` | Antes de o Claude usar uma ferramenta | Bloquear ações proibidas |
| `PostToolUse` | Depois de a ferramenta rodar | Formatar código, rodar testes |
| `UserPromptSubmit` | Quando você envia um pedido | Adicionar contexto ao pedido |
| `Stop` | Quando o Claude termina de responder | Avisar, rodar uma verificação final |

**Como criar:** rode `/hooks` ou edite `.claude/settings.json`. Exemplo com dois hooks:

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command", "command": ".claude/hooks/proteger-testes.sh" }
        ]
      }
    ],
    "PostToolUse": [
      {
        "matcher": "Edit|Write",
        "hooks": [
          { "type": "command", "command": "mvn -q spotless:apply" }
        ]
      }
    ]
  }
}
```

E o script que bloqueia edições nos testes (`.claude/hooks/proteger-testes.sh`):

```bash
#!/bin/bash
# O Claude Code manda os dados da ação em JSON pela entrada padrão
arquivo=$(jq -r '.tool_input.file_path')

if [[ "$arquivo" == *"src/test"* ]]; then
  echo "Proibido alterar testes: corrija o código de produção." >&2
  exit 2   # código 2 = bloqueia a ação e mostra a mensagem ao Claude
fi
exit 0     # código 0 = libera
```

**Como funciona:**
1. O Claude decide editar `src/test/java/CarrinhoTest.java`.
2. Antes da edição, o `PreToolUse` roda o script, que recebe o caminho do arquivo.
3. O script sai com código `2`: a edição é **bloqueada** e o Claude recebe a mensagem, então muda de estratégia.
4. Se a edição for em `src/main`, ela acontece e, em seguida, o `PostToolUse` formata o código.

> [!important] Hook vs CLAUDE.md
> No `CLAUDE.md`, "não altere os testes" é um **pedido**: o Claude normalmente segue, mas pode esquecer. No hook é uma **garantia**: roda sempre, sem depender do modelo.

## MCP

O **MCP** (*Model Context Protocol*) é um padrão aberto para conectar o Claude a sistemas de fora do projeto. Cada **servidor MCP** dá ao Claude novas ferramentas: consultar um banco, ler issues do GitLab, abrir um navegador etc.

**Como adicionar (pelo terminal):**

```bash
# Servidor remoto (HTTP)
claude mcp add --transport http nome-do-servidor https://exemplo.com/mcp

# Servidor local (roda um programa na sua máquina)
claude mcp add banco-loja -- npx -y @modelcontextprotocol/server-postgres postgresql://localhost:5432/loja
```

Com `--scope project`, a configuração vai para o `.mcp.json` na raiz e entra no Git, para a equipe toda usar:

```json
{
  "mcpServers": {
    "banco-loja": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-postgres", "postgresql://localhost:5432/loja"]
    }
  }
}
```

**Como usar:** depois de conectado, é só pedir em linguagem natural. O Claude escolhe a ferramenta do MCP sozinho e pede sua permissão antes de usar.

```text
> Quantos pedidos com cupom foram feitos ontem? Use o banco-loja e não altere nada.

  Claude: [usa a ferramenta query do banco-loja]
  SELECT COUNT(*) FROM pedido WHERE cupom_id IS NOT NULL AND data = CURRENT_DATE - 1;
  Foram 42 pedidos com cupom ontem.
```

- `/mcp`: mostra os servidores conectados, o status e as ferramentas de cada um.

> [!warning] Cuidado
> Um servidor MCP age **com as suas credenciais**. Prefira usuários só de leitura (banco de produção, por exemplo) e só instale servidores de fontes confiáveis.

## Perguntas de Revisão
- **Qual a diferença entre uma regra no CLAUDE.md e um hook?** A regra no CLAUDE.md é um pedido que o modelo pode esquecer; o hook roda sempre, como garantia.
- **Por que usar um subagente para revisar código?** Ele trabalha com contexto separado e ferramentas limitadas: lê muito, devolve só o resumo e não consegue editar nada.

## Veja também
- [[Claude Code - CLAUDE.md, Modos e Comandos]]
- [[Claude Code - Pedidos e Fluxos de Trabalho]]
- [[Claude Code - Plugins, Superpowers e ECC]]
