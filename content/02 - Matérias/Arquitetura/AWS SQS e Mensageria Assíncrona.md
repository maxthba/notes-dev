---
tags:
  - materia
  - arquitetura
  - arquitetura/mensageria
  - cloud/aws
modulo: Arquitetura de Software
aula_origem: "[[2026-11-27 - Arquitetura de Compra de Ingressos]]"
date: 2026-11-27
status: aprendendo
description: "Filas do AWS SQS para desacoplar etapas lentas e processá-las em segundo plano, sem travar a resposta ao usuário."
---

# AWS SQS e Mensageria Assíncrona

> **Material de estudo · 27/11/2026**

## Conceito
Serviço gerenciado de filas de mensagens da AWS (*Simple Queue Service*). Permite desacoplar etapas lentas de um sistema para que sejam processadas em segundo plano sem travar a resposta ao usuário.

## Fluxo de Funcionamento Assíncrono
1. Gateway de pagamento confirma a transação via **Webhook**.
2. A API atualiza o status do pedido para `CONFIRMED` no banco (PostgreSQL).
3. A API publica uma mensagem na fila **AWS SQS** e responde imediatamente ao cliente.
4. Um **Worker** em segundo plano consome a mensagem da fila, gera o QR Code assinado, salva o ingresso e dispara o e-mail/notificação.

> **Ideia-chave:** Relacionado ao conceito de [[Componentes de um Sistema]] (Mensageria) — se o serviço gerador de PDF/QR Code cair, as mensagens ficam seguras na fila da SQS até ele voltar, sem perder nenhuma venda.

## Perguntas de Revisão
- **Qual a vantagem de usar SQS após confirmar o pagamento?** Evita que o usuário fique esperando tarefas pesadas (gerar QR Code, enviar e-mail) terminarem para receber a confirmação da compra na tela.

## Exemplos Práticos e Casos Reais
- **Emissão de ingressos:** depois do pagamento confirmado, a geração do QR Code e o envio do e-mail saem do caminho da requisição e vão para a fila (ver [[2026-11-27 - Arquitetura de Compra de Ingressos]]).
- **Dead-Letter Queue (DLQ):** mensagens que falham várias vezes seguidas são movidas para uma fila separada, para investigação, em vez de travar o processamento das demais.

## Perguntas de Revisão (complemento)
- **O que acontece com a mensagem se o worker cair no meio do processamento?** Ela não é apagada da fila; depois do tempo de visibilidade (*visibility timeout*) volta a ficar disponível para outro worker.
