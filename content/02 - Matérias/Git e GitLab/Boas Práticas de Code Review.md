---
tags:
  - materia
  - gitlab
  - gitlab/code-review
modulo: Git e GitLab
aula_origem: "[[2026-12-02 - Fluxo de Trabalho Issues e Merge Requests]]"
date: 2026-12-02
status: aprendendo
description: "O que olhar primeiro numa revisão, quando aprovar um Merge Request e como comentar direto na linha do diff."
---

# Boas Práticas de Code Review

> **Material de estudo · 02/12/2026**

## O que procurar primeiro numa revisão (*Code Review*)
Ao revisar um *Merge Request*, avalie o código seguindo uma ordem de prioridade — do impacto estrutural mais alto até os detalhes visuais:

1. **Design e Arquitetura:** A mudança está no lugar certo do projeto? Ela segue os padrões da equipe e faz sentido dentro da estrutura atual sem criar complexidade desnecessária?
2. **Funcionalidade e Casos de Borda:** O código realmente resolve o que a *Issue* pediu? Ele trata cenários de erro, entradas inválidas e casos inesperados (*edge cases*) sem introduzir falhas de segurança?
3. **Testes:** Existem testes automatizados cobrindo o novo comportamento e os possíveis cenários de falha? Os testes são claros e legíveis?
4. **Legibilidade, Nomes e Estilo (por último):** Só depois de validar estrutura, lógica e testes, observe nomes de variáveis/funções, clareza de comentários e formatação. *(Em times maduros, regras de estilo e indentação já são verificadas automaticamente por ferramentas de Lint na pipeline).*

> **Ideia-chave:** Não comece apontando espaços ou nomes de variáveis se houver um problema de lógica ou arquitetura — se o design mudar, todo o código de detalhe será reescrito de qualquer forma.

## Quando aprovar um Merge Request
- **Critério principal (Saúde do código):** Aprove o *Merge Request* sempre que a alteração **melhorar a saúde geral do código** em relação ao estado anterior, atendendo aos requisitos da demanda sem introduzir *bugs*.
- **Progresso acima de perfeição:** Não bloqueie uma entrega útil exigindo um código "perfeito" ou reescrevendo tudo do seu jeito pessoal. Se o código está limpo, testado, seguro e melhor do que estava antes, ele está pronto para avançar.
- **Sugestões não bloqueantes (*Nitpicks*):** Quando quiser apontar melhorias pequenas e opcionais (como um nome alternativo ou um ajuste estético), deixe claro no comentário que não é um impedimento (ex: usando o prefixo `nit:` ou `sugestão:`) e **aprove o MR mesmo assim** para não travar o fluxo do autor.

> **Ideia-chave:** O objetivo do *Code Review* é garantir melhoria contínua e segurança na base de código, não impor preferências pessoais que atrasam a entrega de valor.
## Como comentar numa linha (*Inline Comment*)
- **Onde acessar:** Abra o *Merge Request* (MR) e entre na aba **Changes** (*Alterações*), onde o GitLab exibe o *diff* com as linhas adicionadas (verde) e removidas (vermelho).
- **Comentário em uma linha:** Passe o mouse sobre o número da linha desejada e clique no **ícone de balão de fala** que aparece na margem esquerda.
- **Comentário em várias linhas:** Clique no balão da primeira linha do trecho e **arraste até a última linha** para vincular o comentário a um bloco inteiro de código.
- **Sugestão direta de código (*Suggestion*):** Na barra do comentário, clique no ícone **Insert suggestion** para escrever o código corrigido; o autor poderá aplicar sua mudança com um clique no botão **Apply suggestion**.
- **Discussões resolvíveis (*Threads*):** Todo comentário em linha abre uma *thread* rastreável. Após o ajuste ou resposta, o revisor ou autor marca **Resolve thread** (projetos protegidos costumam bloquear o *merge* enquanto existirem *threads* abertas).
- **Boas práticas de comunicação:** Critique o **código** e nunca a pessoa, explique o motivo técnico do apontamento e prefira perguntas construtivas (ex: *"O que acha de tratar o caso nulo aqui para evitar erro em produção?"*).

> **Ideia-chave:** Comentar diretamente na linha do *diff* prende a discussão ao trecho exato de código e transforma cada ponto de melhoria em uma *thread* rastreável até a aprovação do MR.
## Sugestões no MR
* **Bloco de sugestão:** O revisor escreve a correção já pronta diretamente no comentário da revisão.
* **Aplicação:** O autor pode aceitar e aplicar uma sugestão isolada ou várias de uma vez (**em lote**).
* **Recusa:** O autor também pode recusar a alteração, explicando o motivo na conversa.
* **Créditos no commit:** Ao aplicar a sugestão, o commit gerado fica creditado a quem a propôs.
## Fluxo: Autor, Revisor e Aprovação (GitLab)

* **Autor:** Abre o MR (`Ready`), indica o revisor e realiza os ajustes solicitados.
* **Revisor:** Analisa o *diff* e o pipeline, deixa comentários/sugestões e registra a aprovação (`Approve`).
* **Maintainer:** Faz a validação final (quando exigida) e executa o **Merge** na branch protegida (`main`).

```mermaid
flowchart TD
    subgraph Autor ["1. Autor"]
        A1["Abre o MR (Ready) e<br/>designa o Revisor"]
        A2["Aplica sugestões ou<br/>envia novos commits"]
    end

    subgraph Revisor ["2. Revisor"]
        R1["Analisa diff, threads<br/>e resultado do pipeline"]
        R2{"Aprovado?"}
    end

    subgraph Maintainer ["3. Maintainer"]
        M1["Validação final e<br/>botão Merge"]
        M2(["Integrado na branch main"])
    end

    A1 --> R1
    R1 --> R2
    R2 -- "Solicita ajustes" --> A2
    A2 --> R1
    R2 -- "Sim (Approve)" --> M1
    M1 --> M2
```

## MRs Pequenos e Focados
* **Escopo único:** Cada MR deve resolver apenas um problema ou tarefa específica.
* **Revisão mais eficiente:** *Diffs* menores tornam a análise mais rápida e cuidadosa, evitando que erros passem despercebidos.
* **Separação de contexto:** Refatorações devem ir em um MR dedicado, separadas de alterações na regra de negócio.
* **Preferência por granularidade:** É melhor dividir a entrega em vários MRs pequenos do que acumular tudo em um único MR gigante.
