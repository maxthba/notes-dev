---
tags:
  - materia
  - arquitetura
  - arquitetura/qualidade
modulo: Arquitetura de Software
aula_origem: "[[2026-11-25 - Arquitetura de Software]]"
date: 2026-11-25
status: aprendendo
description: "Atributos de qualidade verificáveis, trade-offs entre eles, escalabilidade, resiliência e o teorema CAP."
---

# Atributos de Qualidade e Trade-offs

> **Material de estudo · 26/11/2026**
## Atributos de qualidade

| Atributo             | O que representa                                                                 |
| -------------------- | -------------------------------------------------------------------------------- |
| **Desempenho**       | Rapidez de resposta do sistema.                                                  |
| **Disponibilidade**  | Capacidade de permanecer acessível quando necessário.                            |
| **Segurança**        | Proteção de dados, recursos e transações.                                        |
| **Manutenibilidade** | Facilidade para compreender, corrigir e modificar o sistema; documentação ajuda. |
| **Auditabilidade**   | Capacidade de comprovar e rastrear o que aconteceu.                              |

> **Ideia-chave:** nenhum sistema maximiza todos os atributos de qualidade ao mesmo tempo. As decisões envolvem escolhas e compromissos. As anotações relacionam esse tema à norma **ISO/IEC 25010**.

### Tornando os requisitos mensuráveis

Requisitos de qualidade ficam mais claros quando descrevem uma condição que pode ser verificada. Em vez de “o sistema deve ser rápido”, por exemplo:

- **Desempenho:** “95% das respostas devem ocorrer em menos de 300 ms” — um exemplo de meta, que deve ser ajustado ao contexto.
- **Disponibilidade:** definir uma meta para o período, como uma porcentagem mensal, e explicar como será medida.

## Trade-off

Um **trade-off** ocorre quando uma escolha favorece determinado atributo ou objetivo, enquanto outro pode pagar o preço.

**Pergunta para análise:** qual atributo a decisão prioriza e qual pode ser prejudicado?

**Exemplo:** replicar dados em várias regiões pode melhorar disponibilidade e velocidade de leitura, mas torna mais complexa a manutenção da consistência entre as cópias.

## Escalabilidade e resiliência

### Escalabilidade

É a capacidade de atender ao aumento de carga ou de usuários.

- **Escalabilidade vertical:** aumentar os recursos de uma máquina, como memória e processamento.
- **Escalabilidade horizontal:** adicionar máquinas ou instâncias para dividir o trabalho.

### Resiliência

É a capacidade de continuar funcionando ou se recuperar diante de falhas.

- **Timeout:** limita quanto tempo se espera por uma resposta.
- **Retry:** tenta novamente uma operação que falhou; deve ser usado com limites e cuidado para não duplicar operações.
- **Fila:** guarda mensagens para processamento posterior, inclusive quando um serviço está temporariamente indisponível.

## Teorema CAP

O teorema CAP descreve um compromisso que se torna relevante quando há uma **partição de rede**, ou seja, quando partes de um sistema distribuído não conseguem se comunicar. Nesse cenário, o sistema precisa priorizar consistência ou disponibilidade:

- **Consistência:** uma leitura recebe o dado mais recente confirmado, conforme o modelo de consistência adotado.
- **Disponibilidade:** cada solicitação dirigida a um nó que não falhou recebe uma resposta, embora ela possa não conter o dado mais recente.
- **Tolerância a partições:** o sistema continua operando apesar de falhas de comunicação entre nós.

> **Resumo:** o compromisso entre consistência e disponibilidade é especificamente diante de uma partição de rede. A tolerância a partições é a capacidade de lidar com essa falha de comunicação.

## Registrando decisões arquiteturais

Uma decisão arquitetural pode ser registrada em um **ADR** (*Architecture Decision Record*). Um ADR costuma documentar:

1. **Contexto:** qual problema ou necessidade motivou a decisão.
2. **Decisão:** o que foi escolhido.
3. **Alternativas:** quais opções foram consideradas.
4. **Consequências:** benefícios, custos e trade-offs esperados.

Esse registro ajuda outras pessoas a entenderem não só o que foi decidido, mas também por que a decisão foi tomada.
