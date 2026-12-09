---
tags:
  - aula
  - diario
data: 2026-12-09
modulo:
---
# Aula · 09/12/2026 — Introdução Java


> **Resumo do dia:** (1 frase sobre o foco da aula)

## Matérias abordadas hoje
## História do Java e Versões

```mermaid
flowchart LR
    A["<b>1995</b><br>Java 1.0 na Sun"] --> B["<b>2006</b><br>Código aberto<br>(OpenJDK)"]
    B --> C["<b>2010</b><br>Oracle compra<br>a Sun"]
    C --> D["<b>2014</b><br>Java 8 (LTS)<br>Lambdas e Streams"]
    D --> E["<b>2017</b><br>Novo ciclo:<br>1 versão a cada 6 meses"]
    E --> F["<b>2023</b><br>Java 21 (LTS)<br>Virtual Threads"]
    F --> G["<b>2025</b><br>Java 25 (LTS)"]

    style F fill:#1b4332,stroke:#2ecc71,color:#fff
```

- **1995 — Java 1.0 (Sun Microsystems):** Lançamento oficial da linguagem criada pela equipe de James Gosling na Sun, trazendo a proposta de portabilidade entre sistemas operacionais por meio da **JVM** (*Java Virtual Machine*).
- **2006 — Abertura do código (OpenJDK):** A Sun libera o código-fonte do Java sob licença livre, dando origem ao **OpenJDK**, que hoje é a implementação oficial de referência da plataforma.
- **2010 — Aquisição pela Oracle:** A Oracle compra a Sun Microsystems e assume a gestão e evolução do ecossistema Java.
- **2014 — Java 8:** Um dos maiores marcos da linguagem; introduziu recursos modernos de programação funcional, como **Expressões Lambda**, **Streams API**, `Optional` e a nova API de datas (`java.time`).
- **2017 — Novo ciclo de lançamentos (a cada 6 meses):** A partir do Java 9, a plataforma passou a ter entregas semestrais fixas (**março e setembro**), acelerando a chegada de novos recursos e separando versões de curto prazo das versões **LTS**.
- **2023 — Java 21:** Versão **LTS** que consolidou recursos modernos de produtividade e alta concorrência, com destaque para as **Virtual Threads** (*Projeto Loom*) e *Pattern Matching*.
- **2025 — Java 25:** Versão **LTS** seguinte dentro do ciclo bienal de suporte de longo prazo.

> **Ideia-chave:** O Java evoluiu de lançamentos espaçados e demorados para um ritmo previsível de atualizações a cada 6 meses, mantendo a compatibilidade e modernizando a linguagem sem quebrar sistemas antigos.

## Versões LTS (*Long-Term Support*)

- **O que significa LTS:** *Long-Term Support* (Suporte de Longo Prazo). Enquanto versões comuns recebem atualizações por apenas **6 meses** (até o lançamento seguinte), as versões **LTS** recebem correções de segurança e estabilidade por **vários anos**.
- **Por que usar uma LTS:** Em ambientes profissionais e projetos reais, equipes evitam atualizar a versão do Java a cada semestre; por isso, escolhem uma versão LTS como base estável.
- **Ritmo das versões LTS:** Atualmente, uma nova versão LTS é lançada a cada **2 anos**.

| Versão | Ano | Destaque / Papel no Ecossistema |
| :--- | :---: | :--- |
| **Java 8** | 2014 | Marco histórico (Lambdas e Streams); ainda presente em sistemas legados. |
| **Java 11** | 2018 | Primeira LTS do novo ciclo semestral; consolidou módulos e a nova API HTTP. |
| **Java 17** | 2021 | Versão mínima exigida por *frameworks* modernos como o **Spring Boot 3**. |
| **Java 21 (Turma)** | **2023** | **Padrão adotado na turma:** une estabilidade em produção com recursos modernos (*Virtual Threads*, *Records* e *Pattern Matching*). |
| **Java 25** | 2025 | Versão LTS sucessora do Java 21 no ciclo de 2 anos. |

> **Ideia-chave:** Sempre inicie projetos reais utilizando uma versão **LTS** — na turma trabalhamos com o **Java 21** por ser amplamente adotado no mercado e já contar com os recursos mais modernos da linguagem.

## Por que bancos ficam na JVM? (Previsibilidade e Estabilidade)

Instituições financeiras mantêm seus sistemas críticos na JVM porque priorizam **previsibilidade operacional**, **segurança** e **longevidade** — códigos escritos há mais de uma década continuam rodando hoje, e erros de tipo são barrados pelo compilador antes mesmo dos testes.

- **Retrocompatibilidade:** Um arquivo compilado (`.class`) no **Java 8 (2014)** roda normalmente em uma **JVM 21 ou 25** sem exigir reescrita do sistema. Como núcleos bancários (*core banking*) operam por décadas, essa garantia evita migrações arriscadas e caras.
- **JVM madura e gerenciamento de memória:** Coletores de lixo (*Garbage Collectors*) modernos como **G1** e **ZGC** gerenciam dezenas de gigabytes de memória com pausas inferiores a **1 ms** (no caso do ZGC), evitando travamentos durante picos de transações financeiras.
- **Tipagem estática (`javac`):** Erros de tipo, incompatibilidade de dados e contratos inválidos são detectados pelo compilador (`javac`) antes mesmo da execução dos testes ou do envio para produção.
- **Segurança e criptografia nativas:** A biblioteca padrão do Java (*JDK*) já oferece recursos nativos, auditados e padronizados para criptografia, certificados digitais (`KeyStore`) e protocolos seguros (TLS/SSL), reduzindo a dependência de bibliotecas externas em operações sensíveis.
- **Concorrência de alta escala:** Bancos processam milhares de transações simultâneas (como PIX, pagamentos e consultas de saldo). A JVM oferece suporte maduro a execução paralela (`java.util.concurrent`), estruturas seguras contra condições de corrida e **Virtual Threads** (Java 21+), garantindo alta vazão sem comprometer a consistência dos dados.
- **Ecossistema consolidado:** Conta com *frameworks* amplamente testados no mercado financeiro (como **Spring Boot** e **Quarkus**), integração nativa com sistemas de mensageria (**Apache Kafka**) e suporte corporativo de longo prazo (*LTS*) mantido por grandes fornecedores (Oracle, Red Hat, Amazon, Eclipse Temurin).

> **Ideia-chave:** Bancos escolhem a JVM não por modismo, mas pela **previsibilidade**: o compilador barra erros cedo, a máquina virtual sustenta cargas massivas sem engasgos e o código sobrevive por décadas sem quebrar.

## O que é um programa 
- Programa: sequencia de instruções para o computador
- Codigo-fonte: o texto que a pessoa escreve
- Compilador:
- Computador: 

## Compilado, interpretado e o lugaro do Java

### Dois extremos
- compilado: tradução completa antes de rodar
- Interpretado: lido e executado linha a linha
### Java fica no meio
- O compilador gera bytecode, não codigo de maquina
- A JVM executa o bytecode
- Cada sistema tem sua JVM

## Javac traduz uma vez; a JVM de cada sistema executa o mesmo .class
## Rascunho e Anotações Rápidas
- 

## Questões e Exercícios da Aula
- **Pergunta:** 
  - *Resposta:* 

## Casos Reais / Exemplos Citados
-