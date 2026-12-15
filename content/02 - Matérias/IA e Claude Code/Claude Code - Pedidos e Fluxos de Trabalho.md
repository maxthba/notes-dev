---
tags:
  - materia
  - ia
  - ia/fluxos
modulo: IA e Claude Code
aula_origem: "[[2026-12-15 - IA na Prática com Claude Code]]"
date: 2026-12-15
status: aprendendo
description: "Como montar um bom pedido (contexto, regras, o que quer e o que não quer), a espinha de toda tarefa e os seis fluxos do dia a dia."
---

# Claude Code - Pedidos e Fluxos de Trabalho

> **Material de estudo · 15/12/2026**

## Um bom pedido de revisão

Um pedido bem descrito tem quatro partes: **contexto**, **regras**, **o que você quer** e **o que você não quer**.

Exemplo de pedido de revisão:

```text
Contexto: sou estudante de Java, semana 4 (POO). Estou na prática
"encapsular Pedido".

Objetivo da classe: Pedido guarda os itens comprados por um cliente,
calcula o total e só permite mudanças por métodos (nada de atributo
público).

Regras:
- Atributos private; acesso só por getters e métodos de negócio.
- Sem setters para total e itens: o total é sempre calculado.
- Valores em BigDecimal, nunca double.
- Não é permitido adicionar item com quantidade <= 0.

O que eu quero: revise a classe Pedido abaixo e aponte onde o
encapsulamento está quebrado, explicando o porquê de cada ponto.

O que eu NÃO quero: não reescreva a classe inteira e não me dê o
código pronto. Quero só os apontamentos para eu mesmo corrigir.

@Pedido.java
```

> [!tip] Por que funciona
> - **Contexto** diz o nível do aluno → a explicação vem no nível certo.
> - **Regras** viram critérios objetivos de revisão.
> - **O que não quero** mantém a autoria com você (*revisão sim, autoria não*).

## Fluxos de trabalho

### Toda tarefa segue a mesma espinha
Contexto, plano, um passo pequeno e verificação **fora da IA** (testes, build, `git diff`).

```mermaid
flowchart LR
    A[Contexto] --> B[Plano]
    B --> C[Um passo pequeno]
    C --> D{Verificação<br/>testes / build / diff}
    D -- passou --> E[Commit]
    D -- falhou --> B
    E -. próximo passo .-> C
```

> [!note] Por que "fora da IA"?
> Quem diz se está certo é o teste, o compilador ou você lendo o diff, não o Claude dizendo "pronto, funciona". Se a verificação falhar, volte ao **plano**, não fique pedindo "conserta" em cima do erro.

### Seis fluxos cobrem quase todo o dia a dia
E cada um começa com um pedido que **não altera nada**.

| Fluxo | Pedido inicial |
|---|---|
| **Entender o código** | "Explique como o desconto chega ao total. Cite os arquivos. Não altere nada." |
| **Feature com plano** | Modo plano: "Proponha promoções exclusivas sem `instanceof` e sem mexer em `src/test`." |
| **Testes primeiro** | "Rode meu teste e mostre que ele falha. Depois implemente sem alterar os testes." |
| **Depurar** | "Dê 3 hipóteses para a causa e como testar cada uma. Não corrija ainda." |
| **Refatorar** | "Liste os 5 maiores problemas de design, com o custo de cada um. Não altere nada." |
| **Revisar antes do MR** | "Use o subagente `revisor-java` no diff desta branch contra a `main`." |

## Perguntas de Revisão
- **Quais as quatro partes de um bom pedido?** Contexto, regras, o que você quer e o que você não quer.
- **Por que a verificação deve ser feita fora da IA?** Porque quem confirma que está certo é o teste, o compilador ou o diff, não o Claude dizendo que funcionou.

## Veja também
- [[IA - Fluência em IA e os 4 D's]]
- [[Claude Code - CLAUDE.md, Modos e Comandos]]
- [[Claude Code - Subagentes, Hooks e MCP]]
