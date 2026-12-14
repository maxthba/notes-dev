---
tags:
  - materia
  - arquitetura
  - arquitetura/estilos
modulo: Arquitetura de Software
aula_origem: "[[2026-11-25 - Arquitetura de Software]]"
date: 2026-11-25
status: aprendendo
description: "Monólito, camadas, microsserviços e orientação a eventos: o que cada estilo ganha e o que custa."
---

# Estilos de Arquitetura

> **Material de estudo · 26/11/2026**

| Estilo                  | Como funciona                                                    | Vantagem                                     | Desvantagem                                                                     |
| ----------------------- | ---------------------------------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------------- |
| **Monólito**            | Um aplicativo, normalmente publicado em um único deploy.         | Simples para começar.                        | Os times podem esbarrar no mesmo código; mudanças podem ficar interdependentes. |
| **Em camadas**          | Separa responsabilidades, como telas, regras de negócio e dados. | Vocabulário e responsabilidades mais claros. | Uma mudança pode atravessar várias camadas.                                     |
| **Microsserviços**      | Divide o sistema em serviços menores, com deploy próprio.        | Times e escala podem ser mais independentes. | Aumenta a complexidade de rede, operação e distribuição dos dados.              |
| **Orientada a eventos** | Um componente publica fatos; outros reagem a eles.               | Baixo acoplamento entre componentes.         | O fluxo pode ser difícil de rastrear.                                           |

**Exemplos e associações**
- **Monólito:** o Prime Video foi citado como exemplo nas anotações.
- **Eventos:** “pedido confirmado” pode avisar estoque, e-mail e entrega.

> **Ideia-chave:** Não existe estilo "melhor": cada um troca simplicidade por independência. Comece simples (monólito bem organizado em camadas) e só divida quando o custo de coordenar times ou escalar partes diferentes justificar a complexidade extra.

## Exemplos Práticos e Casos Reais
- **Prime Video (2023):** o time de monitoramento de qualidade de vídeo trocou uma arquitetura distribuída (microsserviços e funções *serverless*) por um monólito e relatou redução de cerca de 90% no custo de infraestrutura. Mostra que microsserviços não são sempre a escolha certa.
- **Orientada a eventos:** no [[Componentes de um Sistema#Mensageria|fluxo de mensageria]], o evento "pedido confirmado" é publicado uma vez e cada serviço interessado reage no seu tempo.

## Perguntas de Revisão
- **Qual a principal desvantagem dos microsserviços?** Mais complexidade de rede, operação e consistência de dados distribuídos.
- **Por que a arquitetura orientada a eventos tem baixo acoplamento?** Quem publica o evento não conhece quem vai reagir a ele; novos consumidores entram sem mudar o produtor.
- **Quando um monólito é uma boa escolha?** No começo do produto ou com times pequenos, quando a simplicidade de um único deploy vale mais que a independência.
