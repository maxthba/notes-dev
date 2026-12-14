---
tags:
  - materia
  - git
  - git/branches
  - git/merge
modulo: Git e GitLab
aula_origem: "[[2026-12-01 - GitLab]]"
date: 2026-12-01
status: aprendendo
description: "Branch como ponteiro para um commit, merge, resolução de conflitos e o básico de trabalhar com remoto."
---

# Git - Branches, Merge e Conflitos

> **Material de estudo · 30/11/2026 a 01/12/2026**

## Branch é um ponteiro para um commit
- **Branch:** É apenas um **ponteiro leve** (armazenado em `.git/refs/heads/`) que aponta para um *commit* específico. Criar uma *branch* não duplica pastas nem arquivos.
- **HEAD:** É um ponteiro especial (`.git/HEAD`) que indica **onde você está trabalhando no momento**, apontando geralmente para a *branch* atual. Cada novo *commit* avança o ponteiro da *branch* ativa e o `HEAD` acompanha.

```bash
# 1. Commits iniciais na main
git commit -m "Commit A"
git commit -m "Commit B"

# 2. Cria a branch e move o HEAD para ela
git switch -c "feature/extrato"

# 3. Novo commit avança apenas a feature
git commit -m "Commit C"
```

```mermaid
flowchart LR
    A(("A")) --> B(("B")) --> C(("C"))
    Main["🌿 main"] -.-> B
    Feat["🌿 feature/extrato"] -.-> C
    Head["📍 HEAD"] -.-> Feat

    style A fill:#2b3a4a,stroke:#4a90e2,color:#fff
    style B fill:#2b3a4a,stroke:#4a90e2,color:#fff
    style C fill:#1e4620,stroke:#4caf50,color:#fff
    style Main fill:#2b3a4a,stroke:#4a90e2,color:#fff
    style Feat fill:#1e4620,stroke:#4caf50,color:#fff
    style Head fill:#4a3b19,stroke:#f5a623,color:#fff
```

## Remoto básico para trabalhar em equipe
- **Repositório Remoto (`origin`):** É a cópia compartilhada do projeto hospedada em um servidor (como GitLab ou GitHub) onde a equipe sincroniza o trabalho.

| Comando | O que faz |
| :--- | :--- |
| `git clone <url>` | Copia o repositório remoto para a sua máquina com todo o histórico de commits. |
| `git push -u origin <branch>` | Envia a *branch* local para o remoto; a flag `-u` (*upstream*) vincula a *branch* local à remota para os próximos envios. |
| `git fetch` | Baixa as novidades do repositório remoto para atualização de leitura, **sem alterar** seus arquivos locais. |
| `git pull` | Executa um `git fetch` seguido da integração (`merge`) automática das alterações na sua *branch* atual. |

> **Ideia-chave:** Na prática, `git pull` = `git fetch` + `git merge`. Use `git fetch` quando quiser ver o que mudou no servidor antes de integrar com o seu código local.

## Merge de 3 vias (*3-Way Merge*)
- **Quando ocorre:** Quando as duas *branches* ganharam novos *commits* depois que se separaram (os históricos divergiram).
- **Ancestral comum (*Merge Base*):** É o último *commit* compartilhado pelas duas *branches* antes da separação.
- **Como o Git compara:** Ele analisa **três pontos** simultaneamente: o ancestral comum, a ponta da *branch* atual (`main`) e a ponta da *branch* trazida (`feature`).
- **Combinação automática:** Mudanças em arquivos diferentes ou em linhas distantes costumam se combinar sozinhas (se mexerem na mesma linha, ocorre um **conflito de merge**).
- **Resultado:** O Git gera um novo ***commit* de merge** que possui **dois *commits* pais**, unindo os dois históricos.

```mermaid
gitGraph
   commit id: "Ancestral comum"
   branch feature
   checkout feature
   commit id: "Commit na feature"
   checkout main
   commit id: "Commit na main"
   merge feature id: "Commit de Merge"
```

> **Ideia-chave:** Recebe o nome de "3 vias" porque o Git compara **três *snapshots*** para decidir o resultado final: o **ancestral comum**, o topo da **branch de destino** e o topo da **branch de origem**.

## Fluxo de integrar uma branch na `main`
1. **Garanta que sua *branch* esteja salva:** Faça o `git add` e `git commit` de todas as alterações pendentes na sua *branch* atual.
2. **Vá para a `main` e atualize:** Mude para a *branch* de destino (`git switch main`) e baixe o que a equipe já enviou para o remoto (`git pull origin main`).
3. **Execute a integração:**
   - **Localmente:** Estando na `main`, rode `git merge feature/extrato` (se houver conflitos, resolva os arquivos e finalize com `git commit`).
   - **Em equipe (GitLab / GitHub):** Envie sua *branch* (`git push -u origin feature/extrato`) e abra um **Merge Request (MR)** para revisão e execução da *pipeline* antes do *merge*.
4. **Sincronize e limpe:** Envie a `main` atualizada (`git push origin main`) e apague a *branch* temporária já concluída (`git branch -d feature/extrato`).

```mermaid
flowchart LR
    A["1. Ir para main<br><code>git switch main</code><br><code>git pull</code>"] --> B["2. Integrar<br><code>git merge feature</code><br><i>(ou Merge Request)</i>"]
    B --> C{"Conflito?"}
    C -->|Sim| D["Ajusta código<br>e faz commit"]
    C -->|Não| E["3. Publicar<br><code>git push origin main</code>"]
    D --> E
    E --> F["4. Limpar branch<br><code>git branch -d feature</code>"]

    style A fill:#2b3a4a,stroke:#4a90e2,color:#fff
    style B fill:#1e4620,stroke:#4caf50,color:#fff
    style C fill:#4a3b19,stroke:#f5a623,color:#fff
    style D fill:#5c1a1a,stroke:#e74c3c,color:#fff
    style E fill:#1b4332,stroke:#2ecc71,color:#fff
    style F fill:#2f3640,stroke:#7f8fa6,color:#fff
```

> **Ideia-chave:** O comando `git merge` sempre puxa **de fora para dentro** — você precisa estar posicionado na *branch* de destino (`main`) para puxar a *branch* de origem (`feature`). Em empresas, a `main` costuma ser protegida e essa etapa acontece via **Merge Request**.

## Conflitos: quando acontecem e como resolver
- **Causa:** Dois lados (*branches*) modificaram as **mesmas linhas** (ou linhas imediatamente vizinhas) de formas diferentes. *(Mudanças em linhas distantes costumam ser combinadas automaticamente).*
- **Comportamento do Git:** O Git não decide qual versão deve prevalecer — ele **interrompe a integração no meio** e marca os arquivos afetados no `git status` (*both modified*).
- **Como o arquivo fica:** O Git insere marcadores diretamente no código exibindo as duas versões em disputa:
  ```text
  <<<<<<< HEAD
  Código da sua branch atual
  =======
  Código da branch que está sendo integrada
  >>>>>>> feature/extrato
  ```
- **Quem resolve:** A pessoa que está fazendo a integração (`merge` ou `pull`), conversando com quem escreveu a outra mudança para garantir que nenhuma regra de negócio se perca.
- **Como finalizar:** Escolher ou combinar o código correto, apagar os marcadores (`<<<`, `===`, `>>>`), rodar `git add <arquivo>` e concluir com `git commit`.

> **Ideia-chave:** Conflito não é um erro do Git — é uma **trava de segurança** para impedir que o trabalho de um desenvolvedor sobrescreva silenciosamente o de outro.

## Marcadores de conflito com `zdiff3`
- **O que é:** Um modo de exibição de conflitos no Git que, além das duas versões em disputa, mostra também **como o código era originalmente** (o ancestral comum) antes de qualquer alteração.
- **Por que ajuda:** Ver o ponto de partida facilita entender *qual* era a intenção de cada lado ao editar a linha, evitando apagar regras importantes por engano.
- **Vantagem do `zdiff3` sobre o `diff3` comum:** O `zdiff3` (*Zealous diff3*) recorta automaticamente linhas idênticas no início e no fim do bloco, deixando a área de conflito menor e mais fácil de ler.
- **Como ativar no seu Git:**
  ```bash
  git config --global merge.conflictstyle zdiff3
  ```
- **Como o conflito aparece no arquivo:**
  ```text
  <<<<<<< HEAD
  Código da sua branch atual (suas alterações)
  ||||||| merged common ancestors
  Código original que havia antes das mudanças
  =======
  Código da outra branch (alterações recebidas)
  >>>>>>> feature/extrato
  ```

> **Ideia-chave:** Enquanto o padrão do Git mostra apenas **seu código** vs. **código recebido**, o `zdiff3` adiciona a seção do meio (`|||||||`) revelando o **ancestral comum** para você comparar exatamente o que cada lado modificou.

> **Ideia-chave:** Criar uma branch no Git não duplica pastas nem arquivos: apenas cria um novo ponteiro para o commit atual.

## Perguntas de Revisão
- **Criar uma branch copia os arquivos do projeto?** Não. Ela é só um ponteiro para um commit.
- **Qual a diferença entre `git fetch` e `git pull`?** O `fetch` só baixa as novidades do remoto; o `pull` baixa e já integra (`fetch` + `merge`).
- **Quando o Git precisa de um merge de 3 vias?** Quando as duas branches ganharam commits depois de se separarem; o Git compara as duas pontas com o ancestral comum.
