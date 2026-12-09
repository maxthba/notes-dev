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

## Bancos ficam na JVM por previsibilidade: codigos de 2014 roda hoje, e compilador barra erro de tipos antes do teste

- retrocompatibilidade: Um .class do java 8 
- JVM madura:
- Tipagem estática: 
- Concorrência: 
- Ecossistema:
## Rascunho e Anotações Rápidas
- 

## Questões e Exercícios da Aula
- **Pergunta:** 
  - *Resposta:* 

## Casos Reais / Exemplos Citados
-