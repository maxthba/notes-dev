---
tags:
  - materia
  - ia
  - ia/claude-code
modulo: IA e Claude Code
aula_origem: "[[2026-12-15 - IA na Prática com Claude Code]]"
date: 2026-12-15
status: aprendendo
description: "O CLAUDE.md como memória do projeto, os modos normal, aceitar edições e plano, e os comandos principais (/clear, /compact, @arquivo, Esc)."
---

# Claude Code - CLAUDE.md, Modos e Comandos

> **Material de estudo · 15/12/2026**

## O CLAUDE.md é a memória do projeto
O que estiver lá, o Claude lê no começo de toda sessão.
- **`/init`:** gera o primeiro rascunho lendo o projeto.
- **Curto:** comandos, convenções e regras que não podem ser quebradas.
- **No Git:** a equipe toda trabalha com as mesmas regras.

Exemplo de `CLAUDE.md` para um projeto Java simples:

```markdown
# Projeto Loja (Java 21 + Maven)

## Comandos
- Compilar: `mvn compile`
- Rodar testes: `mvn test`
- Rodar um teste: `mvn test -Dtest=CarrinhoTest`

## Convenções
- Classes em PascalCase, métodos e variáveis em camelCase.
- Valores monetários sempre com `BigDecimal`, nunca `double`.
- Atributos `private`; acesso só por métodos (encapsulamento).
- Código e nomes em português; commits no padrão Conventional Commits.

## Regras que não podem ser quebradas
- Não alterar arquivos em `src/main/resources/db/migration` já aplicados.
- Todo código novo precisa de teste em `src/test/java`.
- Nunca fazer commit direto na `main`: sempre branch + MR.
```

> [!tip] Dica
> Mantenha curto: o arquivo inteiro vai para o contexto em toda sessão. Se uma regra só vale para uma pasta, dá para ter outro `CLAUDE.md` dentro dela.

## Modo plano
No modo plano, o Claude lê e propõe, mas não muda nenhum arquivo até você aprovar.

| Modo | O que o Claude faz | Quando usar |
|---|---|---|
| **Normal** (padrão) | Lê à vontade, mas **pede permissão** antes de editar cada arquivo ou rodar comandos. | Tarefas do dia a dia em que você quer revisar cada passo. |
| **Aceitar edições** (*accept edits*) | Edita arquivos **sem pedir confirmação**; comandos de terminal ainda podem pedir aprovação. | Quando o plano já está claro e você confia na direção; revise pelo `git diff` depois. |
| **Plano** (*plan mode*) | Só **lê e pesquisa**, monta um plano e **não altera nada** até você aprovar. | Tarefas grandes ou arriscadas, código que você ainda não conhece, refatorações. |

> [!note] Fluxo recomendado
> 1. Entrar no **modo plano** e descrever a tarefa.
> 2. Ler o plano, corrigir o que estiver errado (discernimento).
> 3. Aprovar e deixar executar (normal ou aceitar edições).
> 4. Conferir com testes e `git diff` antes do commit (diligência).

> [!tip] Como trocar de modo
> Aperte `Shift+Tab` no Claude Code do terminal para alternar entre os modos.

## Comandos principais do Claude
| Comando / atalho | Para que serve |
|---|---|
| `/init` | Gera o primeiro `CLAUDE.md` lendo o projeto. |
| `/clear` | Limpa a conversa e começa do zero (o `CLAUDE.md` continua valendo). |
| `/compact` | Resume a conversa para liberar contexto, mantendo o essencial. Aceita instruções: `/compact foque no carrinho`. |
| `/memory` | Abre o `CLAUDE.md` para editar a memória do projeto. |
| `/model` | Troca o modelo usado na sessão. |
| `/resume` | Retoma uma conversa anterior. |
| `/help` | Lista todos os comandos disponíveis. |
| `@Carrinho.java` | Menciona um arquivo: o conteúdo dele entra no contexto do pedido. |
| `Esc` | Interrompe o Claude no meio da resposta (sem perder o que já foi feito). |
| `Esc` `Esc` | Volta para uma mensagem anterior para editar o pedido ou desfazer (rewind). |
| `Shift+Tab` | Alterna entre modo normal, aceitar edições e plano. |
| `!comando` | Roda um comando do terminal direto, ex: `!mvn test`. |

> [!important] Regra
> Terminou uma tarefa? Dê `/clear` antes de começar outra.

Exemplo de uso do `/compact` no meio de uma tarefa longa:

```text
> @Carrinho.java adicione um método para aplicar cupom de desconto

  Claude: Li Carrinho.java. Vou criar aplicarCupom(Cupom c) usando
  BigDecimal e validar se o cupom está expirado... [edita 2 arquivos]

> agora crie os testes para esse método

  Claude: Criei CarrinhoTest com 4 casos (cupom válido, expirado,
  percentual acima de 100%, carrinho vazio). mvn test: 4 passaram.

  ... (muitas mensagens depois, contexto ficando cheio) ...

> /compact mantenha só as decisões sobre cupom e os testes criados

  Conversa resumida: método aplicarCupom em Carrinho.java (BigDecimal,
  arredondamento HALF_EVEN), validação de expiração, 4 testes em
  CarrinhoTest passando.

> agora adicione limite de um cupom por pedido
```

> [!tip] `/compact` vs `/clear`
> - `/compact`: **mesma tarefa**, conversa ficou longa → resume e continua.
> - `/clear`: **tarefa nova** → começa limpo, sem arrastar contexto antigo que pode confundir o Claude.

## Perguntas de Revisão
- **Quando usar /clear e quando usar /compact?** /clear ao começar uma tarefa nova; /compact quando a mesma tarefa deixou a conversa longa demais.
- **O que o modo plano garante?** Que o Claude só lê e propõe um plano, sem alterar nenhum arquivo até você aprovar.

## Veja também
- [[IA - Fluência em IA e os 4 D's]]
- [[Claude Code - Pedidos e Fluxos de Trabalho]]
- [[Claude Code - Subagentes, Hooks e MCP]]
