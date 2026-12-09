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

- **Programa:** Uma sequência lógica e ordenada de instruções criadas para resolver um problema ou executar uma tarefa específica no computador.
- **Código-fonte:** O texto legível por humanos que a pessoa desenvolvedora escreve usando uma linguagem de programação (por exemplo, um arquivo `Main.java`).
- **Compilador:** A ferramenta responsável por ler o código-fonte, verificar se existem erros de escrita (*sintaxe*) ou de tipos, e traduzir esse texto para instruções que a máquina consiga executar (no Java, o compilador `javac` transforma o arquivo `.java` em *bytecode* `.class`).
- **Computador:** O equipamento físico (*hardware* — processador, memória RAM e armazenamento) que recebe as instruções já traduzidas em código de máquina (binário) e as executa em alta velocidade. *(No Java, a **JVM** faz essa ponte entre o bytecode e o sistema operacional do computador).*

```mermaid
flowchart LR
    A["<b>👨‍💻 Código-fonte</b><br>Texto escrito pelo dev<br>(ex: Main.java)"] --> B["<b>⚙️ Compilador</b><br>Valida erros e traduz<br>(ex: javac → .class)"]
    B --> C["<b>💻 Computador</b><br>Executa as instruções<br>(via JVM + Hardware)"]
```

> **Ideia-chave:** Nós escrevemos o **código-fonte** em uma linguagem próxima do raciocínio humano; o **compilador** valida e traduz essas regras para que o **computador** possa executá-las passo a passo.

## Compilado, Interpretado e o Lugar do Java

### Os dois extremos
- **Linguagem Compilada (ex: C, C++, Rust, Go):** Todo o código-fonte é traduzido de uma só vez para **código de máquina** (binário nativo) *antes* de o programa ser executado.
  - *Vantagem:* Execução extremamente rápida, pois o processador já recebe instruções prontas.
  - *Limitação:* O arquivo gerado fica preso ao sistema operacional e ao processador onde foi compilado (um executável compilado para Windows não roda diretamente no Linux ou macOS).
- **Linguagem Interpretada (ex: Python, JavaScript, Ruby):** Não gera um binário nativo antes de rodar; um programa chamado **interpretador** lê, traduz e executa o código **linha a linha** em tempo real.
  - *Vantagem:* Portabilidade imediata e ciclo rápido de desenvolvimento, bastando ter o interpretador instalado no sistema.
  - *Limitação:* Execução mais lenta em comparação ao código compilado, pois a tradução acontece enquanto o programa roda.

### Onde o Java fica: modelo híbrido
O Java combina o melhor dos dois mundos dividindo o processo em duas etapas — **compilação para *bytecode*** e **execução pela JVM**:

- **O compilador gera *bytecode* (`.class`):** Ao rodar `javac Programa.java`, o compilador valida sintaxe e tipos e traduz o código para um formato intermediário padronizado chamado **bytecode**, e **não** para código de máquina nativo.
- **A JVM executa o *bytecode*:** A **JVM (*Java Virtual Machine*)** funciona como uma máquina virtual que carrega o `.class` e o executa. Para ganhar velocidade próxima à de linguagens compiladas, a JVM utiliza o compilador **JIT (*Just-In-Time*)**, que identifica os trechos mais executados e os compila para código de máquina nativo em tempo de execução.
- **Cada sistema operacional tem sua própria JVM:** O código compilado em *bytecode* é idêntico em qualquer lugar; o que muda é a JVM instalada no Windows, Linux ou macOS, que faz a tradução final para aquele sistema (*"Write Once, Run Anywhere"* — Escreva uma vez, rode em qualquer lugar).

```mermaid
flowchart LR
    A["<b>📄 Programa.java</b><br>Código-fonte"] --> B["<b>⚙️ javac</b><br>Compilador"]
    B --> C["<b>📦 Programa.class</b><br>Bytecode (portável)"]
    C --> D["<b>🪟 JVM Windows</b><br>Código de máquina Windows"]
    C --> E["<b>🐧 JVM Linux</b><br>Código de máquina Linux"]
    C --> F["<b>🍎 JVM macOS</b><br>Código de máquina macOS"]
```

> **Ideia-chave:** O Java não é puramente compilado nem puramente interpretado — ele compila o código-fonte para **bytecode** (garantindo checagem de erros e portabilidade) e deixa a **JVM** otimizar e executar esse arquivo em qualquer sistema operacional.

## JDK, JVM e JRE

```mermaid
flowchart TB
    subgraph JDK["🛠️ JDK (Java Development Kit) — Para Desenvolver"]
        direction TB
        TOOLS["⚙️ Ferramentas de Desenvolvimento<br>(javac, jar, javadoc, jdb)"]
        subgraph JRE["📦 JRE (Java Runtime Environment) — Para Executar"]
            direction TB
            LIBS["📚 Bibliotecas Padrão (API Java)<br>(java.lang, java.util, java.io, java.net...)"]
            subgraph JVM["🧠 JVM (Java Virtual Machine) — Motor de Execução"]
                EXEC["Executa o bytecode (.class)<br>Gerencia memória (GC) e compilação JIT"]
            end
        end
    end

    style JDK fill:#1e293b,stroke:#3b82f6,stroke-width:2px,color:#fff
    style JRE fill:#27272a,stroke:#f59e0b,stroke-width:2px,color:#fff
    style JVM fill:#14532d,stroke:#22c55e,stroke-width:2px,color:#fff
    style TOOLS fill:#334155,stroke:#60a5fa,color:#fff
    style LIBS fill:#3f3f46,stroke:#fbbf24,color:#fff
    style EXEC fill:#166534,stroke:#4ade80,color:#fff
```

- **JVM (*Java Virtual Machine*):** É o motor central que **executa** o programa. Ela carrega o *bytecode* (`.class`), traduz as instruções para o sistema operacional, gerencia a memória automaticamente (*Garbage Collector*) e acelera trechos críticos em tempo de execução (*JIT*). Fica **dentro** do JRE.
- **JRE (*Java Runtime Environment*):** É o ambiente mínimo para **rodar** aplicações Java já compiladas. Ele reúne a **JVM** e as **bibliotecas padrão** da linguagem (pacotes como `java.lang`, `java.util`, `java.io`, etc.). Fica **dentro** do JDK.
- **JDK (*Java Development Kit*):** É o kit completo para **criar e compilar** programas em Java. Ele contém todo o **JRE** (JVM + bibliotecas) somado às **ferramentas de desenvolvimento**, como o compilador (`javac`), empacotador (`jar`), depurador (`jdb`) e gerador de documentação (`javadoc`).
- **Fim do JRE distribuído à parte:** A partir do **Java 11 (2018)**, deixou de existir um instalador oficial separado apenas para o JRE. Hoje, distribui-se o **JDK** completo (ou cria-se um runtime enxuto sob medida para produção usando a ferramenta `jlink`).
- **O que instalar para programar:** Quem vai escrever, compilar e testar código Java deve instalar sempre o **JDK** (na turma, utilizamos o **JDK 21**).

> **Ideia-chave:** Pense em caixas uma dentro da outra: a **JVM** executa o *bytecode*, o **JRE** soma a JVM às bibliotecas padrão para rodar programas, e o **JDK** engloba tudo isso junto com o compilador (`javac`) para você desenvolver.

## Vantagens do modelo java

### em relação a um compilador 
- Compila uma vez
- não precisa de um executavel por plataforma
- A JVM verifica o bytecode antes de executar

### em relação ao interpretador
- Mais rapido: o JIT gera codigo de maquina
- Erros aparecem antes de rodar, no javac
- O bytecode ja chega pre-processado a JVM
## Rascunho e Anotações Rápidas
- 

## Questões e Exercícios da Aula
- **Pergunta:** 
  - *Resposta:* 

## Casos Reais / Exemplos Citados
-