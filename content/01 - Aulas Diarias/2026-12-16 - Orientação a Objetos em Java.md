---
tags:
  - aula
  - java
date: 2026-12-16
modulo: Java
title: "Aula · 16/12/2026 — Orientação a Objetos em Java"
description: "Orientação a objetos em Java: classes e objetos, identidade, construtores, static, encapsulamento, os quatro pilares, herança, interfaces, composição, enum, record e exceções próprias."
---

# Aula · 16/12/2026 — Orientação a Objetos em Java

> **Resumo do dia:** Da origem da orientação a objetos até modelar um pedido de delivery que nunca fica inválido: classes, construtores, encapsulamento, herança, interfaces, enum, record e exceções próprias.

## Matérias abordadas hoje
- [[Java - Classes, Objetos e Identidade]]
- [[Java - Construtores e static]]
- [[Java - Encapsulamento e os Quatro Pilares]]
- [[Java - Herança, Interfaces, Polimorfismo e Composição]]
- [[Java - Enum e Record]]
- [[Java - Exceções Personalizadas e Validação]]

## Ideias-chave da aula

| Tema | O que levar |
|---|---|
| **Origem da OO** | Simula 67 (1967) → Smalltalk (1972) → C++ (1985) → Java na turma. A OO nasceu para modelar o mundo real. |
| **Classe × objeto** | Classe é a receita, objeto é o bolo: cada um com o próprio estado e os mesmos métodos. |
| **`==` × `equals()`** | `==` compara identidade. Numa classe comum, `equals()` também, até ser sobrescrito. |
| **Construtor** | Existe para que nenhum objeto nasça inválido: valide nele. `this(...)` reaproveita outro construtor. |
| **`static`** | Pertence à classe. `static final` para constantes é ótimo; `static` mutável é estado global. |
| **Encapsulamento** | Expor operações que guardam as regras, não getters e setters para tudo. |
| **Herança × composição** | `java.util.Stack` herda de `Vector` e deixa furar a pilha; prefira **ter** uma lista a **ser** uma lista. |
| **Interface × abstrata** | Interface é contrato (várias por classe); classe abstrata compartilha código e estado (só uma). |
| **Polimorfismo** | O `sort` ordena restaurantes só conhecendo o `Comparator`. |
| **Enum e record** | Enum é classe com campos e método por constante; record é dado imutável com construtor compacto. |
| **Exceções** | Exceção própria carrega motivo e dados. Valide tudo antes de mudar o estado. |

## Rascunho e Anotações Rápidas
-

## Questões e Exercícios da Aula
- **Pergunta:** Por que um setter público sem validação não protege o pedido?
  - *Resposta:* Porque qualquer parte do sistema ainda consegue deixá-lo inválido; é um campo público com mais passos.
- **Pergunta:** Quando escolher composição em vez de herança?
  - *Resposta:* Quando a classe nova não pode aceitar tudo o que a mãe permite, como a pilha que não pode aceitar inserções no meio.

## Casos Reais / Exemplos Citados
- **Domínio de delivery:** `Pedido`, `Entregador`, `Restaurante`, `Modalidade`/`Moto`, `Pagamento` e `Estoque` usados em todos os exemplos.
- **`java.util.Stack`:** herda de `Vector` desde o JDK 1.0, exemplo clássico de herança mal aplicada.
- **JDK da semana 3:** `List`/`ArrayList`, `BigDecimal`, `Integer`/`Double` e `Number` como exemplos dos quatro pilares.

## Pendências / Completar depois
- [ ] Rodar os exemplos de código da aula (foram escritos sem executar)
- [ ] Conferir as datas e autores da linha do tempo da OO
