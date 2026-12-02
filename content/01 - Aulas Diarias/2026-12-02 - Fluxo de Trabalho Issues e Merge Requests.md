---
tags: [aula, diario]
data: 2026-12-02
modulo: 
---
# Aula · 02/12/2026 — Fluxo de Trabalho: Issues e Merge Requests


> **Resumo do dia:** Fluxo de Trabalho

## Matérias abordadas hoje

## 1. Issue e Vínculo com o MR
* **O que é:** Registro formal de uma demanda, definindo **o que** precisa ser feito e **o porquê**.
* **Origem do MR:** Todo Merge Request nasce de uma issue, mantendo registrado quem solicitou a demanda.
* **Palavras-chave na descrição do MR:**
  * `Closes #N`: Vincula e **fecha automaticamente** a issue ao integrar o MR na branch padrão.
  * `Related to #N`: Apenas **conecta** o MR à issue como referência, sem fechá-la após o merge.

## 2. Labels (Etiquetas)
Classificam e organizam as issues, indicando o **tipo de trabalho** e o **estado** em que a tarefa se encontra.
* **Exemplos por tipo:** `correção`, `nova seção`, `texto`, `versão`.

## 3. O que é um Merge Request (MR)
Pedido formal para integrar alterações de uma **branch de origem** em uma **branch de destino**.

**Principais funções:**
* **Diff:** Mostra exatamente o que muda entre as duas branches.
* **Discussão:** Reúne a conversa e a revisão em *threads* (comentários gerais ou diretamente na linha de código).
* **Pipeline:** Exibe o resultado dos testes e verificações automatizadas.
* **Auditoria:** Registra formalmente a aprovação e a realização do merge.

## 4. MR em Rascunho (`Draft`)
* **Sinalização:** Indica que o trabalho ainda não está pronto para revisão final.
* **Proteção:** Um MR em `Draft` não pode ser integrado.
* **Colaboração antecipada:** Abrir o MR cedo como rascunho permite pedir opiniões e tirar dúvidas no meio do caminho.
* **Finalização:** Quando o trabalho termina, o autor marca o MR como **pronto (`Ready`)**.

## 5. Ciclo Completo: Da Issue ao Merge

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

## 6. Papeis no projeto

| Papel      | Ver codigo               | issue e labels | Push em branch | integrar na main  | configurar |
| ---------- | ------------------------ | -------------- | -------------- | ----------------- | ---------- |
| Guest      | publico sim, privado não | comenta        | não            | não               | não        |
| Planner    | depende                  | sim            | não            | não               | não        |
| Reporter   | sim                      | sim            | não            | não               | não        |
| Developer  | sim                      | sim            | sim            | se a regra deixar | não        |
| Mainteiner | sim                      | sim            | sim            | sim               | sim        |
| Owner      | sim                      | sim            | sim            | sim               | sim        |

## 7. Fluxo de Contribuição: Time vs. Outsider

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

## 8. Template de Merge Request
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

## 9. Estrutura de Projeto (`.gitlab/`)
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

## 10. Exemplos de Templates no GitLab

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

## 11. Quick actions
- Comando de texto escritos numa lista própria do comentário 
- /assign_reviewer designa quem vai revisar
- /label aplica labels

## 12. Branch protegida
- Regra do projeto sobre uma branch, em geral a main
- Define quem pode fazer push direto
- Define quem pode fazer merge

## 13. O que procurar primeiro numa revisão
- Design: a mudança esta no lugar certo e faz sentid?
- Funcionalidade: faz o que a issue pediu?
- Testes: cobrem o comportamento novo?
- Só depois: estilo, nomes e formatação

## 14.  Quando aprovar
- aprove quando a mudança melhora a saude do codigo
- não exija perfeiçã, exija que esteja melhor que antigamente

## 15. Como comentar numa linha
- ...

## 16. Sugestões no MR
- Bloco de sugestão: o revisor escrever a correção pronta
- O autor aplica uma sugestão, ou varias de uma vez em lote
- O autor também pode recusar, dizendo o motivo
- O commit fica creditado a quem sugeriu

## 17. fluxo autor, revisor e aprovação 
autor revisor mainteiner gitlab

## 18. MRs pequenos e focados
- Um MR resolve uma coisa só
- Revisar pouco código é mais rapido e mais cuidadoso
- Refatoração vai em outro MR, separada da regra de negocio
- Mais MRs pequenos

## 19. Para que serve a mensagem de commit
- é a unica explicação de por que a linha mudou
- quem le o historico conhece o contexto de hoje
- diff
## 20. estrutura da mensagem
- assunto curto ate cerca de 50 caracteres
- verbo no imperativo sem ponto final
- linha em branco depois do assunto
## 21. anatomia de mesnagem de commit
assunto
linha em branco
corpo 
rodapé

## 22. Conventional commits
- convenção de formato: tipo(escopo): descrição
- ...
## 23. Reorganizar commits antes de publicar
- Commits de trabalho ('wip', 'agora vai') poluem o historico
- git commit --amend troca o ultimo commit por um novo
- ...

## 24. Squash de commit de trabalho
 *colocar um fluxo grama aqui com exemplo de commits ruins virando um commit bom com mensagem clara*
## 25. o MR com trilha de auditoria
...

## 26. segregação de funções 
controle tecnico:
- ...
- ...
controle de processo: 
- ..
- ...

## 27. Atributos e trade-
## Rascunho e Anotações Rápidas
- 

## Questões e Exercícios da Aula
- **Pergunta:** 
  - *Resposta:* 

## Casos Reais / Exemplos Citados
-