---
tags:
  - materia
  - git
  - git/comandos
  - cheatsheet
modulo: Git e GitLab
aula_origem: "[[2026-11-30 - Git]]"
date: 2026-11-30
status: aprendendo
description: "Os comandos do Git do dia a dia e boas práticas para escrever mensagens de commit."
---

# Git - Comandos Essenciais e Boas Práticas

> **Material de estudo · 30/11/2026**

## Comandos Básicos do Dia a Dia

| Comando | O que faz |
| :--- | :--- |
| `git init` | Inicia um novo repositório Git na pasta atual. |
| `git status` | Mostra em qual branch você está, commits atuais, arquivos não rastreados e arquivos não commitados. |
| `git add <arquivo>` | Envia o arquivo para a área de preparação (ex: `git add README.md`). |
| `git commit -m "mensagem"` | Consolida as mudanças preparadas no repositório local (ex: `git commit -m "descreve o objetivo do projeto"`). |
| `git log --oneline` | Exibe o histórico resumido de commits (com os primeiros caracteres do SHA-1). |
| `git log -p` | Exibe o histórico completo com as alterações linha a linha (*patch*) e autor. |
| `git diff` | Mostra as diferenças nos arquivos modificados antes de preparar. |
| `git show` | Exibe os detalhes e alterações de um commit específico. |

## Boas Práticas para Mensagens de Commit
- **Primeira linha curta:** Diga de forma direta *o que* mudou.
- **Corpo explicativo (opcional):** Se precisar de contexto, pule uma linha e explique *o porquê* da alteração.
- **Escopo único:** Faça um commit por mudança lógica (apenas um assunto por commit).

> **Ideia-chave:** O `git diff` já mostra *como* o código foi alterado; a mensagem de commit existe para explicar *o motivo* da mudança.

## Perguntas de Revisão
- **Qual comando mostra em que estado estão os arquivos (modificado, preparado, não rastreado)?** `git status`.
- **Como achar o commit que alterou uma palavra específica (ex.: "TED")?** `git log -G 'TED'` (ver exercício em [[2026-11-30 - Git]]).
