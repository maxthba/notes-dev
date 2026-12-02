---
tags:
  - materia
  - dev
  - cloud
  - aws
  - mensageria
aula_origem: "[[2026-11-27]]"
status:
---
# AWS SQS e Mensageria Assíncrona

> **Material de estudo · 27/11/2026**

## 1. Conceito
Serviço gerenciado de filas de mensagens da AWS (*Simple Queue Service*). Permite desacoplar etapas lentas de um sistema para que sejam processadas em segundo plano sem travar a resposta ao usuário.

## 2. Fluxo de Funcionamento Assíncrono
1. Gateway de pagamento confirma a transação via **Webhook**.
2. A API atualiza o status do pedido para `CONFIRMED` no banco (PostgreSQL).
3. A API publica uma mensagem na fila **AWS SQS** e responde imediatamente ao cliente.
4. Um **Worker** em segundo plano consome a mensagem da fila, gera o QR Code assinado, salva o ingresso e dispara o e-mail/notificação.

> **Ideia-chave:** Relacionado ao conceito de [[Componentes de um Sistema]] (Mensageria) — se o serviço gerador de PDF/QR Code cair, as mensagens ficam seguras na fila da SQS até ele voltar, sem perder nenhuma venda.

## 3. Perguntas de Revisão
- **Qual a vantagem de usar SQS após confirmar o pagamento?** Evita que o usuário fique esperando tarefas pesadas (gerar QR Code, enviar e-mail) terminarem para receber a confirmação da compra na tela.