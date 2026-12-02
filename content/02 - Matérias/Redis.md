---
tags:
  - materia
  - dev
  - backend
  - cache
aula_origem: "[[2026-11-27 - Apresentação arquitetura de compra de ingressoSem título]]"
status:
---

# Redis

> **Material de estudo · 27/11/2026**

## 1. Conceito
Banco de dados em memória (RAM) de altíssima velocidade. Como processa comandos de forma sequencial (*single-threaded*), garante operações atômicas sem conflitos no mesmo milissegundo.

## 2. Estruturas e Comandos Aplicados
| Recurso | Como funciona | Caso de Uso (Ingressos) |
| :--- | :--- | :--- |
| **`SET NX` + `TTL`** | Cria a chave apenas se ela não existir (*Set if Not Exists*) com tempo de expiração automático. | **Lugar Marcado:** Trava o assento por 10 min; se não pagar, a chave expira e libera o lugar sozinha. |
| **Scripts Lua + `DECRBY`** | Executa leitura e decremento de estoque como uma operação única e indivisível. | **Pista / Lotes:** Garante que o contador de ingressos não fique negativo em acessos simultâneos. |
| **Sorted Sets (`ZSET`)** | Estrutura ordenada por pontuação/timestamp. | **Fila Virtual:** Ordena usuários por ordem exata de chegada antes de liberar o checkout. |

> **Ideia-chave:** O **TTL (Time to Live)** elimina a necessidade de criar rotinas manuais para liberar reservas abandonadas — o próprio Redis apaga a trava quando o tempo acaba.

## 3. Exemplos Práticos e Casos Reais
- **Checkout de Ingressos:** Trava de 10 minutos no assento selecionado usando `SET assento:A12 usuario:99 NX EX 600`.