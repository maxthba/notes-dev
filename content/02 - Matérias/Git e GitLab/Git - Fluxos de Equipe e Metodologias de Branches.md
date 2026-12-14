---
tags:
  - materia
  - git
  - git/workflow
  - gitlab
modulo: Git e GitLab
aula_origem: "[[2026-12-01 - GitLab]]"
date: 2026-12-01
status: aprendendo
description: "Como uma mudança anda numa equipe e as estratégias Git Flow, GitHub Flow, GitLab Flow e Trunk-Based Development."
---

# Git - Fluxos de Equipe e Metodologias de Branches

> **Material de estudo · 01/12/2026**

## Fluxos de uma Equipe

### O caminho de uma mudança numa empresa

```mermaid
flowchart TD
    A["<b>1. 📋 ISSUE (Demanda e Planejamento)</b><br>Registro oficial de bug, melhoria ou nova funcionalidade.<br>Define <i>o que</i> e <i>por que</i> fazer antes de escrever código."]
    B["<b>2. 🌿 BRANCH (Desenvolvimento Isolado)</b><br>Ramificação criada a partir da main (ex: feat/pix-pj)<br>para desenvolver e commitar sem afetar a produção."]
    C["<b>3. 👀 REVISÃO / MERGE REQUEST (Code Review)</b><br>Pedido formal para unir a branch à main. Outros devs<br>analisam o código e aprovam a qualidade da entrega."]
    D["<b>4. ⚙️ PIPELINE (CI/CD e Testes)</b><br>Esteira automática que roda testes, segurança e build<br>para garantir que a mudança não quebrou o sistema."]
    E["<b>5. 🚀 MAIN E VERSÃO (Integração e Release)</b><br>Código aprovado é mesclado na main, recebe uma tag<br>de versão (ex: v1.4.0) e sobe para produção."]

    A --> B --> C --> D --> E

    style A fill:#2b3a4a,stroke:#4a90e2,stroke-width:2px,color:#fff
    style B fill:#1e4620,stroke:#4caf50,stroke-width:2px,color:#fff
    style C fill:#4a3b19,stroke:#f5a623,stroke-width:2px,color:#fff
    style D fill:#3a234a,stroke:#9b59b6,stroke-width:2px,color:#fff
    style E fill:#1b4332,stroke:#2ecc71,stroke-width:2px,color:#fff
```

### Fluxo numa squad de desenvolvimento de software
- **Rastreabilidade:** Toda alteração no código deve estar vinculada a uma demanda registrada (como uma *issue* ou *ticket*) que permita rastrear sua origem.
- **Revisão obrigatória:** Nenhuma mudança chega à *branch* principal (`main`) sem passar por análise e aprovação de outro desenvolvedor (*Merge Request* / *Code Review*).
- **Janela de mudança:** As publicações em produção seguem dias e horários previamente combinados e autorizados para reduzir riscos.
- **Correção urgente (*Hotfix*):** Falhas críticas em produção seguem um fluxo emergencial próprio e mais ágil, mantendo a rastreabilidade.
- **Histórico como registro:** O histórico de *commits* do Git funciona como documentação oficial e auditável de tudo o que foi alterado.

## Metodologias de Organização de Branches

### 1. Git Flow
Modelo estruturado com *branches* permanentes (`main` e `develop`) e temporárias (`feature`, `release`, `hotfix`). Ideal para sistemas com **versões fechadas** e **janelas de mudança**.

```mermaid
gitGraph
   commit id: "v0.1" tag: "v0.1"
   branch develop
   checkout develop
   commit id: "Base dev"
   branch feature
   checkout feature
   commit id: "Cria tela"
   commit id: "Regra PIX"
   checkout develop
   merge feature id: "Integra feature"
   branch release
   checkout release
   commit id: "Testes QA"
   checkout main
   merge release id: "v1.0" tag: "v1.0"
   checkout develop
   merge release id: "Sincroniza"
   checkout main
   branch hotfix
   checkout hotfix
   commit id: "Fix urgente"
   checkout main
   merge hotfix id: "v1.0.1" tag: "v1.0.1"
   checkout develop
   merge hotfix id: "Sincroniza fix"
```

### 2. GitHub Flow
Modelo enxuto focado em **entrega contínua (CD)**. Existe apenas uma *branch* fixa (`main`), que está sempre estável; cada demanda nasce em uma *branch* curta e volta para a `main` após revisão e testes.

```mermaid
gitGraph
   commit id: "Prod inicial" tag: "v1.0"
   branch feature
   checkout feature
   commit id: "Novo código"
   commit id: "Testes unit."
   checkout main
   merge feature id: "PR Aprovado" tag: "v1.1"
   branch bugfix
   checkout bugfix
   commit id: "Corrige erro"
   checkout main
   merge bugfix id: "PR Deploy" tag: "v1.1.1"
```

### 3. GitLab Flow (Com Branches de Ambiente)
Adiciona *branches* específicas para representar cada ambiente (`staging` para homologação e `production` para produção), garantindo que o código seja validado antes de chegar ao usuário final.

```mermaid
gitGraph
   commit id: "Inicial"
   branch staging
   commit id: "Ambiente Stg"
   checkout main
   branch production
   commit id: "Ambiente Prod"
   checkout main
   branch feature
   commit id: "Desenvolve"
   commit id: "Testa local"
   checkout main
   merge feature id: "MR Aprovado"
   checkout staging
   merge main id: "Homologação"
   checkout production
   merge staging id: "Deploy Prod" tag: "v1.0"
```

### 4. Trunk-Based Development (TBD)
Todos os devs integram código diariamente na *branch* principal (`main` / *trunk*) usando *branches* curtíssimas (poucas horas) e **Feature Flags** para esconder recursos inacabados em produção.

```mermaid
gitGraph
   commit id: "v1.0"
   branch feat-curta-1
   checkout feat-curta-1
   commit id: "Commit rápido"
   checkout main
   merge feat-curta-1 id: "Merge (horas)"
   commit id: "Flag OFF"
   branch feat-curta-2
   checkout feat-curta-2
   commit id: "Ajuste API"
   checkout main
   merge feat-curta-2 id: "Merge diário"
   commit id: "Flag ON" tag: "v1.1"
```

### Comparativo Rápido

| Metodologia | Complexidade | Ideal para | Ponto de atenção |
| :--- | :--- | :--- | :--- |
| **Git Flow** | Alta | Sistemas com versões marcadas, *releases* agendadas e regras rígidas de auditoria. | Pode gerar conflitos difíceis se *branches* demorarem muito para voltar à `develop`. |
| **GitHub Flow** | Baixa | Aplicações web e APIs com *deploy* contínuo e times ágeis. | Exige bons testes automatizados antes do *merge* na `main`. |
| **GitLab Flow** | Média | Equipes que precisam separar ambientes (`staging`, `production`) com controle visual. | Exige disciplina para manter o fluxo sempre em uma direção (`main` ➔ `production`). |
| **Trunk-Based** | Baixa (processo) / Alta (técnica) | Times maduros com forte cultura de testes automatizados e CI/CD. | Sem *Feature Flags* e testes sólidos, quebra a produção rapidamente. |
