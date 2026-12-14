---
tags:
  - materia
  - gitlab
  - gitlab/issues
  - gitlab/merge-request
modulo: Git e GitLab
aula_origem: "[[2026-12-02 - Fluxo de Trabalho Issues e Merge Requests]]"
date: 2026-12-02
status: aprendendo
description: "Issues, labels, Merge Requests, MRs em rascunho, o ciclo da issue ao merge e os papéis no projeto."
---

# Fundamentos de Issues, MRs e Papéis

> **Material de estudo · 02/12/2026**

## Issue e Vínculo com o MR
* **O que é:** Registro formal de uma demanda, definindo **o que** precisa ser feito e **o porquê**.
* **Origem do MR:** Todo Merge Request nasce de uma issue, mantendo registrado quem solicitou a demanda.
* **Palavras-chave na descrição do MR:**
  * `Closes #N`: Vincula e **fecha automaticamente** a issue ao integrar o MR na branch padrão.
  * `Related to #N`: Apenas **conecta** o MR à issue como referência, sem fechá-la após o merge.

## Labels (Etiquetas)
Classificam e organizam as issues, indicando o **tipo de trabalho** e o **estado** em que a tarefa se encontra.
* **Exemplos por tipo:** `correção`, `nova seção`, `texto`, `versão`.

## O que é um Merge Request (MR)
Pedido formal para integrar alterações de uma **branch de origem** em uma **branch de destino**.

**Principais funções:**
* **Diff:** Mostra exatamente o que muda entre as duas branches.
* **Discussão:** Reúne a conversa e a revisão em *threads* (comentários gerais ou diretamente na linha de código).
* **Pipeline:** Exibe o resultado dos testes e verificações automatizadas.
* **Auditoria:** Registra formalmente a aprovação e a realização do merge.

## MR em Rascunho (`Draft`)
* **Sinalização:** Indica que o trabalho ainda não está pronto para revisão final.
* **Proteção:** Um MR em `Draft` não pode ser integrado.
* **Colaboração antecipada:** Abrir o MR cedo como rascunho permite pedir opiniões e tirar dúvidas no meio do caminho.
* **Finalização:** Quando o trabalho termina, o autor marca o MR como **pronto (`Ready`)**.

## Ciclo Completo: Da Issue ao Merge

```mermaid
flowchart LR
    A["1. Issue<br/>(Demanda)"] --> B["2. Branch<br/>(Origem)"]
    B --> C["3. Commits"]
    C --> D["4. Merge Request<br/>(Draft ➔ Ready)"]
    D --> E{"5. Pipeline &<br/>Revisão"}
    E -- "Pedir ajustes" --> C
    E -- "Aprovado" --> F["6. Merge<br/>(Branch Destino)"]
    F -. "Closes #N" .-> G(["Issue Fechada"])
```

## Papeis no projeto

| Papel      | Ver codigo               | issue e labels | Push em branch | integrar na main  | configurar |
| ---------- | ------------------------ | -------------- | -------------- | ----------------- | ---------- |
| Guest      | publico sim, privado não | comenta        | não            | não               | não        |
| Planner    | depende                  | sim            | não            | não               | não        |
| Reporter   | sim                      | sim            | não            | não               | não        |
| Developer  | sim                      | sim            | sim            | se a regra deixar | não        |
| Mainteiner | sim                      | sim            | sim            | sim               | sim        |
| Owner      | sim                      | sim            | sim            | sim               | sim        |

## Fluxo de Contribuição: Time vs. Outsider

* **Membro do time (`Developer` ou superior):** Possui acesso de escrita no repositório oficial, podendo criar *branches* diretamente nele.
* **Pessoa de fora (`Outsider`):** Não tem permissão de *push* no repositório original; precisa criar um **Fork** (cópia própria) e enviar um MR de lá para o projeto do time.

```mermaid
flowchart TD
    subgraph Time ["Membro do Time (Developer+)"]
        T1["Cria Branch direto<br/>no Projeto Oficial"] --> T2["Faz Commits"]
    end

    subgraph Outsider ["Pessoa de Fora (Outsider)"]
        O1["Faz um Fork<br/>(Cópia Pessoal)"] --> O2["Cria Branch no Fork<br/>e faz Commits"]
    end

    Repo[("Projeto do Time<br/>(Branch main)")]

    T2 -- "Abre MR interno" --> MR{"Revisão e<br/>Aprovação"}
    O2 -- "Abre MR do Fork<br/>para o Oficial" --> MR
    MR -- "Merge" --> Repo
```
