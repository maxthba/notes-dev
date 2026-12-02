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

| Parte | Obrigatório? | Regra / Padrão | Função e Exemplo |
| :--- | :---: | :--- | :--- |
| **1. Assunto** | Sim | Máx. **50 caracteres**, verbo no imperativo, sem ponto final | Resume **o que** foi feito (`Adiciona validação de CPF`) |
| **2. Linha em branco** | Condicional* | 1 linha totalmente vazia | Separa o título do corpo para o Git e interfaces web |
| **3. Corpo** | Não | Quebra de linha em **~72 caracteres** | Explica o **porquê** e o contexto da mudança |
| **4. Linha em branco** | Condicional* | 1 linha totalmente vazia | Separa o texto descritivo dos metadados finais |
| **5. Rodapé** | Não | Palavras-chave / referências | Fecha issues (`Closes #15`) ou indica `BREAKING CHANGE:` |

*\*As linhas em branco são obrigatórias sempre que houver uma seção logo abaixo delas.*

**Exemplo completo:**

```text
Adiciona validação de CPF no cadastro

Evita o envio de formulários com dígitos verificadores inválidos
antes de chamar a API de criação de usuários.

Closes #15
```
## 22. Conventional Commits

Especificação que padroniza as mensagens de commit para torná-las legíveis tanto para pessoas quanto para ferramentas automatizadas.

**Formato padrão:**
```text
tipo(escopo)!: descrição curta no imperativo
```
* **`tipo` (obrigatório):** Categoria da alteração realizada.
* **`escopo` (opcional):** Módulo, componente ou parte do sistema afetada (ex.: `auth`, `carrinho`, `api`).
* **`!` (opcional):** Sinaliza uma quebra de compatibilidade (*Breaking Change*).
* **`descrição` (obrigatório):** Resumo direto da mudança (verbo no imperativo, sem ponto final).

### Principais Tipos

| Tipo | Significado | Impacto no SemVer | Exemplo |
| :--- | :--- | :---: | :--- |
| **`feat`** | Nova funcionalidade | `MINOR` (`0.X.0`) | `feat(login): adiciona autenticação com Google` |
| **`fix`** | Correção de um bug | `PATCH` (`0.0.X`) | `fix(carrinho): corrige cálculo de frete grátis` |
| **`docs`** | Alterações apenas na documentação | — | `docs(readme): atualiza passos de instalação` |
| **`style`** | Formatação e estilo de código (sem mudar lógica) | — | `style: ajusta indentação conforme linter` |
| **`refactor`** | Reestruturação de código sem criar feature ou corrigir bug | — | `refactor(api): extrai validação de token` |
| **`test`** | Criação ou ajuste de testes automatizados | — | `test(usuario): adiciona testes unitários de CPF` |
| **`perf`** | Melhoria de desempenho | `PATCH` (`0.0.X`) | `perf(busca): otimiza consulta SQL de produtos` |
| **`ci`** | Ajustes em pipelines e scripts de integração contínua | — | `ci(gitlab): adiciona etapa de lint no pipeline` |
| **`chore`** | Tarefas de manutenção, build ou atualização de dependências | — | `chore: atualiza dependências do projeto` |

### Por que usar?
* **Versionamento Semântico (SemVer) automático:** Ferramentas identificam se a próxima versão deve incrementar `MAJOR` (`!` ou `BREAKING CHANGE:`), `MINOR` (`feat`) ou `PATCH` (`fix`).
* **Geração automática de `CHANGELOG`:** Permite gerar notas de lançamento (*Release Notes*) organizadas por novidades e correções.
* **Histórico fácil de filtrar:** Facilita buscas no `git log` e permite disparar regras condicionais no pipeline de CI/CD.

## 23. Reorganizar Commits antes de Publicar

* **Por que limpar o histórico?** Commits intermediários de trabalho (como `"wip"`, `"agora vai"`, `"ajuste rápido"`) poluem o histórico do projeto, dificultam a revisão do MR e atrapalham futuras buscas no `git log`.
* **Regra de ouro:** Só reescreva commits que ainda estão **locais** (ou apenas na sua *branch* individual). Nunca altere o histórico de *branches* compartilhadas como a `main`.

### Principais Ferramentas

* **`git commit --amend`:** Substitui o **último commit** por um novo (gerando um novo *hash*). Útil para:
  * Corrigir a mensagem do último commit: `git commit --amend -m "nova mensagem"`
  * Incluir um arquivo esquecido sem criar um commit extra: `git add arquivo` ➔ `git commit --amend --no-edit`
* **Rebase Interativo (`git rebase -i HEAD~N`):** Abre um editor para reorganizar, juntar, renomear ou apagar os últimos `N` commits antes de enviar ao repositório remoto.

| Ação no Rebase | O que faz | Quando usar |
| :--- | :--- | :--- |
| **`pick`** | Mantém o commit como está | O commit já está claro e bem dividido |
| **`reword`** | Altera apenas a mensagem | O código está certo, mas o texto precisa seguir o padrão |
| **`squash`** | Une ao commit anterior (combinando mensagens) | Juntar vários commits relacionados em uma entrega única |
| **`fixup`** | Une ao commit anterior (descartando a mensagem) | Absorver commits de `"wip"` ou correção de digitação |
| **`drop`** | Remove o commit | Apagar commits de teste ou alterações descartadas |

### Publicando após reorganizar
* **Ainda não deu `push`:** Basta enviar normalmente com `git push`.
* **Já havia dado `push` na sua branch:** Como o histórico local foi reescrito, atualize a branch remota com `git push --force-with-lease` (mais seguro que `--force`, pois verifica antes se ninguém enviou commits novos para aquela branch).

## 24. Squash de Commits de Trabalho

O **Squash** consiste em **unir vários commits intermediários** (feitos durante o desenvolvimento e testes) em **um único commit limpo** com uma mensagem clara e padronizada antes de integrar o código na branch principal.

* **Quando fazer:** Localmente antes do *push* (via `git rebase -i`) ou automaticamente ao finalizar o Merge Request (opção *Squash commits when merge request is accepted* no GitLab).

```mermaid
flowchart TD
    subgraph Antes ["1. Antes: Commits de Trabalho (Poluído)"]
        C1["a1b2c3d — wip"]
        C2["e4f5g6h — tenta arrumar login"]
        C3["i7j8k9l — agora vai"]
        C4["m0n1o2p — tira console.log"]
        C1 --> C2 --> C3 --> C4
    end

    subgraph Processo ["2. Ação: Squash"]
        S["git rebase -i HEAD~4<br/>(ou Squash no Merge do GitLab)"]
    end

    subgraph Depois ["3. Depois: Histórico Limpo"]
        F["x9y8z7w — feat(auth): adiciona validação de e-mail no login<br/><br/>Garante que apenas e-mails válidos sejam enviados à API.<br/>Closes #28"]
    end

    C4 --> S
    S --> F
```
## 25. O MR como Trilha de Auditoria

Além de integrar código, o Merge Request funciona como um **registro histórico completo e rastreável** (*audit trail*) de todo o ciclo de vida de uma alteração, garantindo governança, transparência e conformidade (*compliance*).

### O que fica registrado no MR

| Pergunta de Auditoria | Evidência registrada no MR |
| :--- | :--- |
| **Por que a mudança foi feita?** | Vínculo com a **Issue** original (`Closes #N`) e sua justificativa de demanda. |
| **Quem escreveu e o que mudou?** | Autoria dos **commits**, datas e o **diff** exato de cada linha alterada. |
| **O código passou nos testes?** | Resultado e logs do **pipeline de CI/CD** (testes automatizados, *lint* e segurança) antes da integração. |
| **O que foi questionado ou ajustado?** | Histórico de **threads** da revisão, sugestões aplicadas/recusadas e justificativas na conversa. |
| **Quem autorizou a mudança?** | Registro formal de **aprovação** (`Approved by`) conforme as regras de proteção da branch. |
| **Quem integrou e quando?** | Identificação do **Maintainer** que executou o merge, data/hora e o *hash* integrado na `main`. |

### Por que isso importa na prática?
* **Rastreabilidade de ponta a ponta:** Conecta o pedido inicial (Issue) até o código final em um único lugar consultável.
* **Investigação de incidentes (*Post-mortem*):** Se um bug surge em produção, basta encontrar o commit (`git log` / `git blame`) e abrir o MR vinculado para entender o contexto da decisão.
* **Segregação de funções:** Impede alterações unilaterais em branches críticas, comprovando que o código passou por revisão independente antes de ir para produção.
## 26. Segregação de Funções

Princípio de governança e segurança (*Separation of Duties — SoD*) que divide etapas críticas entre pessoas diferentes, impedindo que um único integrante crie, aprove e integre código sozinho em produção.

### Controles Técnicos (configurados no GitLab)
Para que a regra não dependa apenas de combinados informais, a plataforma aplica travas automáticas:

* **Branches protegidas (`Protected Branches`):** Bloqueiam `git push` direto na `main` ou em branches de produção, obrigando toda mudança a passar por um Merge Request.
* **Proibição de autoaprovação:** Impede que o autor do MR — ou qualquer pessoa que tenha enviado commits naquela branch — aprove o próprio pedido.
* **Mínimo de aprovações obrigatórias:** Trava o botão de *Merge* até que um número mínimo de revisores independentes registre aprovação (`Approve`).
* **Reset de aprovações em novos commits:** Revoga automaticamente as aprovações já concedidas caso o autor envie novas alterações após a revisão, exigindo nova conferência.
* **Separação entre quem revisa e quem integra:** Restringe a permissão de executar o *Merge* apenas a papéis específicos (como `Maintainer`), separando os papéis de **Autor** (`Developer`), **Revisor** e **Integrador**.
* **Aprovação por `CODEOWNERS`:** Exige a validação obrigatória dos responsáveis técnicos designados quando arquivos ou diretórios sensíveis são modificados (ex.: infraestrutura, autenticação, pagamentos).
* **Bloqueio por falha de pipeline:** Impede a integração se os testes automatizados, *linters* ou análises de segurança não passarem.

### Divisão de Responsabilidades na Prática

| Etapa | Responsável | O que NÃO pode fazer |
| :--- | :--- | :--- |
| **1. Desenvolvimento** | Autor (`Developer`) | Aprovar o próprio MR ou dar *push* direto na `main` |
| **2. Revisão** | Revisor independente | Alterar o código silenciosamente sem nova validação |
| **3. Integração** | `Maintainer` | Fazer o merge sem as aprovações e o pipeline verde |


## 27. Atributos e Trade-offs do Portão de Revisão

O **portão de revisão** (*review gate* / *quality gate*) é o conjunto de critérios técnicos e humanos exigidos antes que um Merge Request possa ser integrado à branch de destino.

### Atributos de um Bom Portão de Revisão
* **Divisão entre máquina e humano:**
  * **Verificações automatizadas (Pipeline):** Validam tudo o que é objetivo e repetitivo (*lint*, testes unitários, cobertura de código, *build* e varredura de segurança).
  * **Revisão humana:** Foca no que exige julgamento (*design* da solução, regra de negócio, legibilidade e clareza dos testes).
* **Nível de rigor (Bloqueante vs. Informativo):**
  * **Hard gate (bloqueante):** Impede o *merge* se falhar (ex.: testes quebrados, falta de aprovação obrigatória, *threads* não resolvidas).
  * **Soft gate (informativo):** Exibe um alerta, mas não trava a integração (ex.: queda leve na cobertura de testes ou aviso de estilo).
* **Proporcionalidade ao risco:** Exige mais rigor em áreas críticas (ex.: pagamentos, autenticação, infraestrutura via `CODEOWNERS`) e menos burocracia em mudanças de baixo risco (ex.: ajustes de documentação).
* **Critérios objetivos e transparentes:** O autor sabe exatamente o que precisa cumprir para o MR ser aprovado, evitando bloqueios arbitrários.

### Principais Trade-offs

| Dimensão em Conflito | Excesso de Rigor (Portão Pesado) | Falta de Rigor (Portão Frouxo) | Ponto de Equilíbrio |
| :--- | :--- | :--- | :--- |
| **Qualidade e Segurança vs. Velocidade (*Lead Time*)** | Muitas etapas e revisores aumentam a segurança, mas criam filas, atrasam entregas e geram troca de contexto. | *Merges* muito rápidos, porém com alto risco de bugs e regressões em
