---
tags:
  - aula
  - ia
date: 2026-12-15
modulo: IA e Claude Code
title: "Aula · 15/12/2026 — IA na Prática com Claude Code"
description: "Como usar IA com responsabilidade (os 4 D's), como o Claude Code trabalha dentro do projeto (CLAUDE.md, modos, comandos e fluxos) e como configurá-lo com subagentes, hooks, MCP e plugins."
---

# Aula · 15/12/2026 — IA na Prática com Claude Code

> **Resumo do dia:** Como usar IA com responsabilidade (os 4 D's), como o Claude Code trabalha dentro do projeto (CLAUDE.md, modos, comandos e fluxos) e como configurá-lo com subagentes, hooks, MCP e plugins.

## Matérias abordadas hoje
- [[IA - Fluência em IA e os 4 D's]]
- [[Claude Code - CLAUDE.md, Modos e Comandos]]
- [[Claude Code - Pedidos e Fluxos de Trabalho]]
- [[Claude Code - Subagentes, Hooks e MCP]]
- [[Claude Code - Plugins, Superpowers e ECC]]

## Ideias-chave da aula

| Tema | O que levar |
|---|---|
| **4 D's** | Delegar, descrever, discernir e agir com diligência. Nesta semana: **revisão sim, autoria não**. |
| **Chat × Claude Code** | Use o chat para pensar; use o Claude Code para trabalhar dentro do projeto. |
| **CLAUDE.md** | Memória do projeto, lida em toda sessão. Curta e versionada no Git. |
| **Modo plano** | O Claude lê e propõe, mas não altera nada até você aprovar (`Shift+Tab`). |
| **`/clear` e `/compact`** | Terminou a tarefa → `/clear`. Mesma tarefa com conversa longa → `/compact`. |
| **Bom pedido** | Contexto, regras, o que você quer e o que você **não** quer. |
| **Espinha de toda tarefa** | Contexto → plano → um passo pequeno → verificação fora da IA → commit. |
| **Sete peças** | CLAUDE.md, comando, skill, subagente, hook, MCP e plugin, quase tudo em `.claude/`. |
| **Plugins** | Pacotes prontos (ex.: Superpowers, Everything Claude Code). Leia o que instalam antes. |

## Rascunho e Anotações Rápidas
-

## Questões e Exercícios da Aula
- **Pergunta:** Por que começar cada fluxo com um pedido que não altera nada?
  - *Resposta:* Para primeiro entender o código e conferir o plano (discernimento). Só depois de aprovado o Claude passa a editar.
- **Pergunta:** Onde colocar uma regra que **nunca** pode ser quebrada, como "não alterar os testes"?
  - *Resposta:* Em um **hook** (`PreToolUse` que bloqueia a edição). No `CLAUDE.md` ela é só um pedido.
- **Pergunta:** O que fazer quando a verificação de um passo falha?
  - *Resposta:* Voltar ao plano, e não ficar pedindo "conserta" em cima do erro.

## Casos Reais / Exemplos Citados
- **Prática "encapsular Pedido":** exemplo de pedido de revisão com contexto, regras e limites. Ver [[Claude Code - Pedidos e Fluxos de Trabalho]].
- **Projeto Loja (`Carrinho.java`, cupom de desconto):** usado nos exemplos de `CLAUDE.md`, `/compact`, subagente `revisor-java` e hooks.

