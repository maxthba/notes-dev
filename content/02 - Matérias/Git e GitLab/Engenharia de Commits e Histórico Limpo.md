---
tags:
  - materia
  - git
  - git/commits
modulo: Git e GitLab
aula_origem: "[[2026-12-02 - Fluxo de Trabalho Issues e Merge Requests]]"
date: 2026-12-02
status: aprendendo
description: "Para que serve a mensagem de commit, sua anatomia, Conventional Commits, e como reorganizar e fazer squash antes de publicar."
---

# Engenharia de Commits e Histórico Limpo

> **Material de estudo · 02/12/2026**

## Para que serve a mensagem de commit
* **Diff vs. Mensagem (`O quê` vs. `Por quê`):** O *diff* já mostra **o que** mudou no código; a mensagem de commit é a única explicação do **porquê** aquela linha precisou ser alterada.
* **Preservação de contexto (`git log` / `git blame`):** Registra as decisões e o cenário do momento em que o código foi escrito para quem consultar o histórico meses ou anos depois (inclusive você mesmo).
* **Apoio à revisão no MR:** Ajuda o revisor a entender a intenção da mudança antes mesmo de ler o código linha por linha.
* **Manutenção e reversão segura:** Facilita encontrar a origem de um bug (`git bisect`) ou desfazer uma alteração específica (`git revert`) com segurança.
* **Automação de versões:** Mensagens bem escritas e padronizadas (ex.: *Conventional Commits* como `feat:`, `fix:`, `docs:`) servem de base para gerar *changelogs* e notas de lançamento automaticamente.
## Estrutura da Mensagem de Commit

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
## Anatomia da Mensagem de Commit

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
## Conventional Commits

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

## Reorganizar Commits antes de Publicar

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

## Squash de Commits de Trabalho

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
