---
tags:
  - materia
  - dev
  - git
  - branches
aula_origem: "[[2026-11-30 - Git]]"
status:
---
# Git - Branches e HEAD

> **Material de estudo · 01/12/2026**

## 1. Conceito
- **Branch:** É apenas um **ponteiro leve** que aponta para um commit específico (armazenado em `.git/refs/heads/`).
- **HEAD:** É um ponteiro especial (`.git/HEAD`) que indica **onde você está trabalhando no momento**, apontando geralmente para a branch atual.

## 2. Como Funciona na Prática
```text
[HEAD] ──► [main] ──► [Commit C] ──► [Commit B] ──► [Commit A]
```
- Cada **novo commit** avança automaticamente o ponteiro da branch atual para o commit recém-criado, e o `HEAD` se move junto com ela.

> **Ideia-chave:** Criar uma branch no Git não duplica pastas nem arquivos — apenas cria um novo ponteiro apontando para o commit atual.