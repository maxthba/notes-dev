---
tags:
  - aula
  - arquitetura
date: 2026-11-27
modulo: Arquitetura de Software
title: "Aula · 27/11/2026 — Arquitetura de Sistema de Compra de Ingressos"
description: "Montando a arquitetura de um sistema de compra de ingressos do zero, focando em concorrência, reserva temporária e mensageria assíncrona para evitar *overselling* (venda acima do estoque)."
---

# Aula · 27/11/2026 — Arquitetura de Sistema de Compra de Ingressos

> **Resumo do dia:** Montando a arquitetura de um sistema de compra de ingressos do zero, focando em concorrência, reserva temporária e mensageria assíncrona para evitar *overselling* (venda acima do estoque).

## Matérias abordadas hoje
- [[Controle de Concorrência e Race Conditions]]
- [[Redis]]
- [[AWS SQS e Mensageria Assíncrona]]
- *Relacionado à aula anterior:* [[Componentes de um Sistema]] ([[2026-11-25 - Arquitetura de Software]])

## Fluxo Simplificado da Arquitetura
`Cliente` ➔ `Fila Virtual` ➔ `API` ➔ `Redis (Reserva + TTL)` ➔ `Banco (PostgreSQL)` ➔ `Pagamento` ➔ `AWS SQS` ➔ `Worker (Emissão do Ingresso)`

## Casos Reais / Exemplos Citados
- **Ticketmaster:** Estudo de caso de alta concorrência, picos de acesso simultâneos e uso de fila virtual (*Waiting Room*).
