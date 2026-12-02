---
tags:
  - materia
  - dev
aula_origem: "[[2026-11-25 - Arquitetura de Software]]"
status:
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