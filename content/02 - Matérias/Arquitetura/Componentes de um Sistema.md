---
tags:
  - materia
  - arquitetura
  - arquitetura/componentes
modulo: Arquitetura de Software
aula_origem: "[[2026-11-25 - Arquitetura de Software]]"
date: 2026-11-25
status: aprendendo
description: "As camadas e os componentes de um sistema, com o exemplo integrado da confirmação de um pedido."
---

# Componentes de um Sistema

> **Material de estudo · 26/11/2026**
## Camadas e componentes de um sistema

### Visão geral

1. **Canal:** aplicativo, site ou loja; é onde a pessoa usa o sistema.
2. **API:** porta de entrada para as solicitações.
3. **Domínio:** contém as regras de negócio.
4. **Dados e cache:** armazenam informações e aceleram consultas.
5. **Mensageria:** permite a comunicação por eventos entre componentes.
6. **Observabilidade e CI/CD:** acompanham o sistema e o processo de entrega de forma transversal.

### O papel de cada componente

#### Canais
- São os pontos de contato com a pessoa usuária.
- Apresentam telas e coletam dados.
- Exemplos: aplicativo para celular, site, loja física e sistemas de parceiros.
- Enviam solicitações ao sistema e apresentam os resultados recebidos.

#### Gateway de API
- Funciona como uma porta única para as solicitações.
- Encaminha cada solicitação à API do serviço apropriado.
- Pode verificar autenticação e permissões.
- Pode limitar excesso de solicitações e rejeitar pedidos malformados.

#### Serviços e domínio
- Cada serviço cuida de um assunto ou área do sistema.
- É onde as regras de negócio são aplicadas.
- **Exemplos:** “O restaurante está aberto?”; “Há vagas na turma?”

#### Dados e cache
- **Banco de dados:** registro oficial das informações.
- **Cache:** cópia temporária e rápida de dados muito consultados.
- **Exemplo:** a vitrine da loja pode ficar no cache; o pedido, no banco de dados.

#### Mensageria
- Permite que um serviço avise outros sem esperar uma resposta imediata.
- **Exemplo:** “pedido confirmado” → estoque, e-mail e entrega.
- Se um serviço estiver indisponível, a mensagem pode aguardar na fila para ser processada depois.

#### Observabilidade e CI/CD
- **Observabilidade:** ajuda a entender o estado do sistema por meio de logs, métricas e rastreamentos (*traces*).
- **CI/CD:** automatiza etapas de integração, testes e entrega de alterações.
- São capacidades transversais, pois apoiam a operação e a entrega das diferentes partes do sistema.

## Exemplo integrado: confirmação de um pedido

1. A pessoa faz um pedido pelo **canal**, como o aplicativo ou o site.
2. O **gateway de API** valida a solicitação e a encaminha ao serviço adequado.
3. O serviço de **pedidos** aplica as regras de domínio, como verificar se o pedido pode ser aceito.
4. O pedido confirmado é gravado no **banco de dados**.
5. O serviço publica o evento “pedido confirmado” na **mensageria**.
6. Os serviços de estoque, e-mail e entrega reagem ao evento.
7. **Observabilidade** registra o fluxo para facilitar o acompanhamento e a investigação de problemas.
