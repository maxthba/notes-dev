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

## 11. Quick Actions
- **O que são:** Atalhos em formato de comando de texto que executam ações administrativas no GitLab automaticamente ao salvar uma descrição ou comentário em *Issues* e *Merge Requests*.
- **Regra de escrita:** Cada comando deve ser escrito **em uma linha própria e isolada**, começando com barra (`/`). Ao enviar o comentário, o GitLab executa a ação e oculta o comando do texto final.
- **Principais comandos usados no dia a dia:**
  - `/assign_reviewer @usuario`: Designa quem fará o *Code Review* do MR.
  - `/assign @usuario`: Define o responsável (*assignee*) pela entrega da tarefa.
  - `/label ~bug ~urgente`: Aplica etiquetas (*labels*) para categorizar a demanda.
  - `/draft`: Marca o MR como rascunho (*Work in Progress*), bloqueando o *merge* até ficar pronto.
  - `/approve`: Registra sua aprovação no *Merge Request* sem precisar clicar no botão da interface.
  - `/merge`: Agenda o *merge* automático assim que a *pipeline* terminar com sucesso.

```markdown
Código revisado e testes validados localmente.

/label ~revisado ~pronto-para-merge
/assign_reviewer @maria.silva
```

> **Ideia-chave:** As *Quick Actions* agilizam o fluxo de trabalho da equipe porque permitem revisar, etiquetar e encaminhar tarefas usando apenas o teclado, sem navegar por vários menus da interface.

## 12. Branch Protegida (*Protected Branch*)
- **O que é:** Uma camada de restrição aplicada pelo projeto sobre *branches* críticas (como `main`, `production` ou `release/*`) para impedir alterações acidentais ou sem revisão.
- **Regras de permissão que ela define:**
  - **Quem pode fazer *push* direto (`Allowed to push`):** Geralmente configurado como **No one** (*Ninguém*), obrigando que toda alteração entre exclusivamente via *Merge Request*.
  - **Quem pode fazer *merge* (`Allowed to merge`):** Restrito a papéis de maior responsabilidade, como **Maintainers** (ou *Developers + Maintainers* conforme a política do time).
- **Travas adicionais de segurança:**
  - **Bloqueio de histórico:** Impede `git push --force` (sobrescrita de histórico) e a exclusão da *branch*.
  - **Pré-requisitos de integração:** Pode exigir que a *pipeline* de CI/CD esteja verde e que exista um número mínimo de aprovações antes de liberar o botão de *Merge*.

> **Ideia-chave:** Proteger a `main` transforma o fluxo de revisão em regra técnica — mesmo que um desenvolvedor tente rodar `git push origin main` por engano no terminal, o GitLab recusa o envio.

## 13. O que procurar primeiro numa revisão (*Code Review*)
Ao revisar um *Merge Request*, avalie o código seguindo uma ordem de prioridade — do impacto estrutural mais alto até os detalhes visuais:

1. **Design e Arquitetura:** A mudança está no lugar certo do projeto? Ela segue os padrões da equipe e faz sentido dentro da estrutura atual sem criar complexidade desnecessária?
2. **Funcionalidade e Casos de Borda:** O código realmente resolve o que a *Issue* pediu? Ele trata cenários de erro, entradas inválidas e casos inesperados (*edge cases*) sem introduzir falhas de segurança?
3. **Testes:** Existem testes automatizados cobrindo o novo comportamento e os possíveis cenários de falha? Os testes são claros e legíveis?
4. **Legibilidade, Nomes e Estilo (por último):** Só depois de validar estrutura, lógica e testes, observe nomes de variáveis/funções, clareza de comentários e formatação. *(Em times maduros, regras de estilo e indentação já são verificadas automaticamente por ferramentas de Lint na pipeline).*

> **Ideia-chave:** Não comece apontando espaços ou nomes de variáveis se houver um problema de lógica ou arquitetura — se o design mudar, todo o código de detalhe será reescrito de qualquer forma.

## 14. Quando aprovar um Merge Request
- **Critério principal (Saúde do código):** Aprove o *Merge Request* sempre que a alteração **melhorar a saúde geral do código** em relação ao estado anterior, atendendo aos requisitos da demanda sem introduzir *bugs*.
- **Progresso acima de perfeição:** Não bloqueie uma entrega útil exigindo um código "perfeito" ou reescrevendo tudo do seu jeito pessoal. Se o código está limpo, testado, seguro e melhor do que estava antes, ele está pronto para avançar.
- **Sugestões não bloqueantes (*Nitpicks*):** Quando quiser apontar melhorias pequenas e opcionais (como um nome alternativo ou um ajuste estético), deixe claro no comentário que não é um impedimento (ex: usando o prefixo `nit:` ou `sugestão:`) e **aprove o MR mesmo assim** para não travar o fluxo do autor.

> **Ideia-chave:** O objetivo do *Code Review* é garantir melhoria contínua e segurança na base de código, não impor preferências pessoais que atrasam a entrega de valor.
## 15. Como comentar numa linha (*Inline Comment*)
- **Onde acessar:** Abra o *Merge Request* (MR) e entre na aba **Changes** (*Alterações*), onde o GitLab exibe o *diff* com as linhas adicionadas (verde) e removidas (vermelho).
- **Comentário em uma linha:** Passe o mouse sobre o número da linha desejada e clique no **ícone de balão de fala** que aparece na margem esquerda.
- **Comentário em várias linhas:** Clique no balão da primeira linha do trecho e **arraste até a última linha** para vincular o comentário a um bloco inteiro de código.
- **Sugestão direta de código (*Suggestion*):** Na barra do comentário, clique no ícone **Insert suggestion** para escrever o código corrigido; o autor poderá aplicar sua mudança com um clique no botão **Apply suggestion**.
- **Discussões resolvíveis (*Threads*):** Todo comentário em linha abre uma *thread* rastreável. Após o ajuste ou resposta, o revisor ou autor marca **Resolve thread** (projetos protegidos costumam bloquear o *merge* enquanto existirem *threads* abertas).
- **Boas práticas de comunicação:** Critique o **código** e nunca a pessoa, explique o motivo técnico do apontamento e prefira perguntas construtivas (ex: *"O que acha de tratar o caso nulo aqui para evitar erro em produção?"*).

> **Ideia-chave:** Comentar diretamente na linha do *diff* prende a discussão ao trecho exato de código e transforma cada ponto de melhoria em uma *thread* rastreável até a aprovação do MR.
## 16. Sugestões no MR
* **Bloco de sugestão:** O revisor escreve a correção já pronta diretamente no comentário da revisão.
* **Aplicação:** O autor pode aceitar e aplicar uma sugestão isolada ou várias de uma vez (**em lote**).
* **Recusa:** O autor também pode recusar a alteração, explicando o motivo na conversa.
* **Créditos no commit:** Ao aplicar a sugestão, o commit gerado fica creditado a quem a propôs.
## 17. Fluxo: Autor, Revisor e Aprovação (GitLab)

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

## 18. MRs Pequenos e Focados
* **Escopo único:** Cada MR deve resolver apenas um problema ou tarefa específica.
* **Revisão mais eficiente:** *Diffs* menores tornam a análise mais rápida e cuidadosa, evitando que erros passem despercebidos.
* **Separação de contexto:** Refatorações devem ir em um MR dedicado, separadas de alterações na regra de negócio.
* **Preferência por granularidade:** É melhor dividir a entrega em vários MRs pequenos do que acumular tudo em um único MR gigante.

## 19. Para que serve a mensagem de commit
* **Diff vs. Mensagem (`O quê` vs. `Por quê`):** O *diff* já mostra **o que** mudou no código; a mensagem de commit é a única explicação do **porquê** aquela linha precisou ser alterada.
* **Preservação de contexto (`git log` / `git blame`):** Registra as decisões e o cenário do momento em que o código foi escrito para quem consultar o histórico meses ou anos depois (inclusive você mesmo).
* **Apoio à revisão no MR:** Ajuda o revisor a entender a intenção da mudança antes mesmo de ler o código linha por linha.
* **Manutenção e reversão segura:** Facilita encontrar a origem de um bug (`git bisect`) ou desfazer uma alteração específica (`git revert`) com segurança.
* **Automação de versões:** Mensagens bem escritas e padronizadas (ex.: *Conventional Commits* como `feat:`, `fix:`, `docs:`) servem de base para gerar *changelogs* e notas de lançamento automaticamente.
## 20. Estrutura da Mensagem de Commit

* **Assunto (título):**
  * Curto, com até **50 caracteres** (evita cortes na interface do GitLab/GitHub e no `git log --oneline`).
  * Escrito com **verbo no imperativo** (ex.: *Adiciona*, *Corrige*, *Remove* — como se completasse a frase *"Este commit vai..."*).
  * **Sem ponto final** no término da linha.
* **Linha em branco:** Obrigatória logo após o assunto para o Git separar o título do restante da descrição.
* **Corpo (opcional, mas recomendado):**
  * Explica o **motivo** e o **contexto** da mudança (o *porquê*, não o *como*).
  * Quebra de linha recomendada em torno de **72 caracteres** para facilitar a leitura no terminal.
  * Pode usar tópicos (`-`) se houver mais de um ponto importante.
* **Rodapé (opcional):** Referências a issues ou avisos críticos (ex.: `Closes #12`, `Related to #8` ou `BREAKING CHANGE:`).

**Exemplo prático:**

```text
Corrige cálculo de desconto no carrinho

O valor final estava aplicando o cupom duas vezes quando o usuário
atualizava a quantidade de itens antes de fechar o pedido.

- Garante que o desconto seja aplicado apenas sobre o subtotal
- Adiciona teste unitário para atualização de quantidade

Closes #42
```
## 21. Anatomia da Mensagem de Commit

Uma mensagem de commit completa é dividida em **quatro partes**, separadas por linhas em branco:

```text
┌──────────────────────────────────────────────────────────┐
│ [1. ASSUNTO]  Adiciona validação de CPF no cadastro      │ ➔ Máx. 50 caracteres | Imperativo
├──────────────────────────────────────────────────────────┤
│ [2. LINHA EM BRANCO]                                     │ ➔ Separa o título do conteúdo
├──────────────────────────────────────────────────────────┤
│ [3. CORPO]    Evita o envio de formulários com dígitos   │ ➔ Explica o "porquê" e o contexto
│               verificadores inválidos antes de chamar    │   (quebra recomendada em 72 chars)
│               a API de criação de usuários.              │
├──────────────────────────────────────────────────────────┤
│ [4. LINHA EM BRANCO]                                     │ ➔ Separa o corpo dos metadados
├──────────────────────────────────────────────────────────┤
│ [5. RODAPÉ]   Closes #15                                 │ ➔ Vínculo com issues / Breaking changes
└──────────────────────────────────────────────────────────┘
```

* **1. Assunto:** Resumo direto da alteração em uma única linha (obrigatório).
* **2. Linha em branco:** Delimitador que permite ao Git e às interfaces web identificarem onde termina o título.
* **3. Corpo:** Detalhamento do problema resolvido e das decisões tomadas (opcional para mudanças triviais).
* **4. Rodapé:** Metadados para automação, como fechamento de issues (`Closes #N`, `Related to #N`), coautoria (`Co-authored-by:`) ou quebras de compatibilidade (`BREAKING CHANGE:`).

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

## 27. Atributos e trade-offs do portão de revisão


## Rascunho e Anotações Rápidas
- 

## Questões e Exercícios da Aula
- **Pergunta:** 
  - *Resposta:* 

## Casos Reais / Exemplos Citados
-