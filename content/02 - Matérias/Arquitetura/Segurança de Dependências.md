---
tags:
  - materia
  - arquitetura
  - seguranca
modulo: Arquitetura de Software
aula_origem: "[[2026-11-25 - Arquitetura de Software]]"
date: 2026-11-25
status: aprendendo
description: "Riscos de bibliotecas de terceiros, casos como Log4Shell e xz utils, e como homologar uma dependência."
---

# Segurança de Dependências

> **Material de estudo · 26/11/2026**
## Conceito
1. **Bibliotecas:** código pronto que outra pessoa escreveu.
2. **Dependências:** bibliotecas que o seu projeto usa.
3. **Dependências transitivas:** as que as suas dependências usam.
4. Você pode usar uma biblioteca sem saber que ela está lá.

## Casos reais de segurança

### Log4Shell 
- Falha no Log4j (CVE-2021-44228, dez/2021), **versões 2.0-beta9 a 2.14.1**.
- Atacante sem autenticação executava código remotamente.
- Biblioteca de registro de logs usada em muitos sistemas.
- Falha acidental, não código malicioso.

### Backdoor do xz utils
- Parte do backdoor só nos tarballs das **versões 5.6.0 e 5.6.1**.
- O resto, ofuscado, em arquivos de teste do repositório (CVE-2024-3094, mar/2024).
- Ação intencional, não erro.
- Descoberto por Andres Freund: **logins SSH usando CPU demais e erros no valgrind**.
### event-stream (2018)
- Pacote do npm usado por muitos outros pacotes.
- Um novo mantenedor assumiu o pacote por engenharia social.
- Adicionou a dependência `flatmap-stream`, com código malicioso que mirava carteiras de bitcoin (Copay).

### Resolução CMN 4.893
- Resolução do Conselho Monetário Nacional (2021) para instituições autorizadas pelo Banco Central.
- Exige **política de segurança cibernética** aprovada pela diretoria, com **plano de ação e de resposta a incidentes**.
- Exige **relatório anual** sobre a implementação do plano e o registro dos incidentes relevantes.
- Define regras para contratar serviços de **processamento, armazenamento de dados e computação em nuvem**, incluindo avisar o Banco Central sobre contratações relevantes.
- Na prática, bibliotecas e fornecedores de terceiros entram na gestão de risco: o banco precisa saber o que usa e responder rápido quando surge uma falha.

## O que é homologar uma biblioteca

- Inventário de tudo o que o sistema usa (SBOM).
- Remover o que não se usa.
- Usar só fontes oficiais.
- Monitorar CVEs das versões em uso.
- Ferramentas de SCA ajudam a automatizar.

> **Ideia-chave:** Toda dependência, inclusive as transitivas, é código de terceiros rodando no seu sistema. Saiba o que usa, mantenha atualizado e monitore as falhas conhecidas (CVEs).

## Perguntas de Revisão
- **O que é uma dependência transitiva?** Uma biblioteca que entra no projeto porque uma das suas dependências precisa dela.
- **Qual a diferença entre o Log4Shell e o caso do xz utils?** O Log4Shell foi uma falha acidental; o xz foi um backdoor inserido de propósito.
- **O que uma ferramenta de SCA faz?** Lista as dependências do projeto e avisa quando alguma versão em uso tem vulnerabilidade conhecida.
