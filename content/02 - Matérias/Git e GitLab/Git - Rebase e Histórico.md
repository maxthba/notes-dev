---
tags:
  - materia
  - git
  - git/rebase
modulo: Git e GitLab
aula_origem: "[[2026-12-01 - GitLab]]"
date: 2026-12-01
status: aprendendo
description: "Como fazer rebase da branch sobre a main e por que nunca reescrever um histórico já publicado."
---

# Git - Rebase e Histórico

> **Material de estudo · 01/12/2026**

## Rebase da branch sobre a `main`
- **O que faz:** Reorganiza o histórico pegando todos os *commits* da sua *branch* (`feature`) e **reaplicando-os um por um no topo** do último *commit* da `main`.
- **Diferença para o Merge:** Em vez de criar um *commit* extra de junção, o `rebase` reescreve a base da sua *branch*, deixando o histórico **totalmente linear** (como se você tivesse começado a trabalhar a partir da versão mais recente da `main`).
- **Novos Hashes:** Como a base mudou, o Git cria **novos *commits*** (`C1'`, `C2'`) com novos códigos SHA-1, mesmo que o código dentro deles seja o mesmo.

```bash
# 1. Entre na branch que você quer atualizar
git switch feature/extrato

# 2. Reaplique os commits dela sobre a ponta da main
git rebase main
```

### Visualizando: Antes vs. Depois do Rebase

**1. Antes do Rebase** *(a `main` avançou com o commit `B` enquanto você trabalhava na `feature`)*:
```mermaid
gitGraph
   commit id: "A (Base antiga)"
   branch feature
   checkout feature
   commit id: "C1"
   commit id: "C2"
   checkout main
   commit id: "B (Novo na main)"
```

**2. Depois do Rebase** *(a `feature` passa a nascer do commit `B`, com os commits recriados)*:
```mermaid
gitGraph
   commit id: "A"
   commit id: "B (Nova base)"
   branch feature
   checkout feature
   commit id: "C1' (Novo SHA)"
   commit id: "C2' (Novo SHA)"
```

## Não reescrever o que já foi publicado
- **Troca de hashes (SHA-1):** O `git rebase` recria os *commits* da *branch*, gerando novos códigos SHA-1 para cada um deles.
- **Históricos divergentes:** Se outra pessoa já baixou os *commits* antigos, ela ficará com uma linha do tempo diferente da sua, gerando conflitos e duplicação de *commits* ao sincronizar.
- **Onde usar com segurança:** Faça `rebase` **apenas em *branches* locais** nas quais só você está trabalhando e que ninguém mais baixou.
- **`push` recusado (`rejected`):** Quando o Git bloqueia o envio, significa que o repositório remoto possui *commits* (ou históricos) diferentes dos que estão na sua máquina.
- **O perigo do `git push --force`:** Força o envio sobrescrevendo o histórico do repositório remoto pelo seu local, podendo apagar o trabalho enviado por outros colegas. *(Boas práticas: em branches pessoais de feature após um rebase, prefira `git push --force-with-lease`, que trava o envio caso alguém tenha subido algo novo antes de você).*

> **Ideia-chave (Regra de ouro do Rebase):** Nunca reescreva o histórico (com `rebase` ou `commit --amend`) de *commits* que já foram publicados em *branches* compartilhadas pela equipe (como a `main`).
