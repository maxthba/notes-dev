---
tags:
  - materia
  - arquitetura
  - arquitetura/cache
  - banco-de-dados
modulo: Arquitetura de Software
aula_origem: "[[2026-11-27 - Arquitetura de Compra de Ingressos]]"
date: 2026-11-27
status: aprendendo
description: "Banco de dados em memória: estruturas, comandos e TTL para reservas que expiram sozinhas."
---

# Redis

> **Material de estudo · 27/11/2026**

## Conceito
Banco de dados em memória (RAM) de altíssima velocidade. Como processa comandos de forma sequencial (*single-threaded*), garante operações atômicas sem conflitos no mesmo milissegundo.

## Estruturas e Comandos Aplicados
| Recurso | Como funciona | Caso de Uso (Ingressos) |
| :--- | :--- | :--- |
| **`SET NX` + `TTL`** | Cria a chave apenas se ela não existir (*Set if Not Exists*) com tempo de expiração automático. | **Lugar Marcado:** Trava o assento por 10 min; se não pagar, a chave expira e libera o lugar sozinha. |
| **Scripts Lua + `DECRBY`** | Executa leitura e decremento de estoque como uma operação única e indivisível. | **Pista / Lotes:** Garante que o contador de ingressos não fique negativo em acessos simultâneos. |
| **Sorted Sets (`ZSET`)** | Estrutura ordenada por pontuação/timestamp. | **Fila Virtual:** Ordena usuários por ordem exata de chegada antes de liberar o checkout. |

> **Ideia-chave:** O **TTL (Time to Live)** elimina a necessidade de criar rotinas manuais para liberar reservas abandonadas — o próprio Redis apaga a trava quando o tempo acaba.

## Exemplos Práticos e Casos Reais
- **Checkout de Ingressos:** Trava de 10 minutos no assento selecionado usando `SET assento:A12 usuario:99 NX EX 600`.

## Perguntas de Revisão
- **Por que o Redis evita a venda duplicada de um assento?** O `SET ... NX` só cria a chave se ela não existir, e como o Redis executa um comando por vez, só uma requisição consegue a trava.
- **O que acontece se o cliente não pagar dentro do prazo?** O TTL expira, a chave some e o assento volta a ficar disponível sem nenhuma rotina extra.
- **Por que usar Script Lua no controle de estoque de pista?** Para que a leitura e o decremento aconteçam como uma operação única, sem que outra requisição leia o valor no meio.
