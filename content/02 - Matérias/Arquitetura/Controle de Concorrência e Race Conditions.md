---
tags:
  - materia
  - arquitetura
  - arquitetura/concorrencia
  - banco-de-dados
modulo: Arquitetura de Software
aula_origem: "[[2026-11-27 - Arquitetura de Compra de Ingressos]]"
date: 2026-11-27
status: aprendendo
description: "O que é uma race condition e como reserva temporária e controle de concorrência evitam vender o mesmo ingresso duas vezes."
---

# Controle de Concorrência e Race Conditions

> **Material de estudo · 27/11/2026**

## Conceito
**Race Condition (Condição de Corrida)** ocorre quando múltiplos usuários ou processos tentam ler e alterar o mesmo recurso simultaneamente, gerando inconsistência nos dados (como vender o mesmo ingresso duas vezes — *overselling*).

## Comparativo de Abordagens
| Abordagem | Como funciona | Vantagem | Desvantagem |
| :--- | :--- | :--- | :--- |
| **Consulta Direta (`SELECT` + `UPDATE`)** | Verifica disponibilidade no banco e atualiza na sequência. | Simples de implementar em baixo tráfego. | Falha em picos de acesso; duas requisições leem "disponível" no mesmo milissegundo. |
| **Reserva Temporária + Confirmação** | Trava o item na memória (ex: [[Redis]]) por tempo limitado antes de efetivar no banco. | Evita *overselling* e protege o banco principal contra sobrecarga. | Exige gerenciamento de expiração (TTL) e limpeza de carrinhos abandonados. |

> **Ideia-chave:** Em sistemas de alta concorrência, separe o fluxo em **Reserva Temporária** (garante a vaga) e **Confirmação de Pagamento** (efetiva a venda).

## Exemplos Práticos e Casos Reais
- **Caso Real (Ticketmaster):** Uso de fila virtual (*Waiting Room*) e reserva temporária com cronômetro no checkout para impedir que dois compradores disputem o mesmo assento.

## Perguntas de Revisão
- **Por que `SELECT` seguido de `UPDATE` falha em picos de venda?** Porque entre a leitura e a escrita de uma requisição, outra requisição paralela pode ler o mesmo saldo antigo e aprovar uma venda duplicada.
