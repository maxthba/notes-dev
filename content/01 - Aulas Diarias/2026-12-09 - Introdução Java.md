---
tags:
  - aula
  - diario
data: 2026-12-09
modulo:
---
# Aula · 09/12/2026 — Introdução ao Java

> **Resumo do dia:** Visão geral do ecossistema Java (JVM, JDK e versões LTS), estrutura básica de um programa e fundamentos de tipos primitivos, tipos de referência, precisão numérica (`double` vs. `BigDecimal`) e imutabilidade de `String`.

## Matérias abordadas hoje
- Introdução ao Ecossistema Java, JVM e JDK
- Estrutura Básica, Compilação e Convenções de Nomenclatura
- Tipos Primitivos, Tipos de Referência e Precisão Numérica
- Wrappers, Imutabilidade de `String` e Precisão Monetária com `BigDecimal`

---

## História do Java e Versões

```mermaid
flowchart LR
    A["1995\nJava 1.0 na Sun"] --> B["2006\nCódigo aberto - OpenJDK"]
    B --> C["2010\nOracle compra a Sun"]
    C --> D["2014\nJava 8 LTS\nLambdas e Streams"]
    D --> E["2017\nNovo ciclo\n1 versão a cada 6 meses"]
    E --> F["2023\nJava 21 LTS\nVirtual Threads"]
    F --> G["2025\nJava 25 LTS"]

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
    A["Código-fonte\nTexto escrito pelo dev\nEx - Main.java"] --> B["Compilador\nValida erros e traduz\nEx - javac gera .class"]
    B --> C["Computador\nExecuta as instruções\nvia JVM e Hardware"]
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
    A["Programa.java\nCódigo-fonte"] --> B["javac\nCompilador"]
    B --> C["Programa.class\nBytecode portável"]
    C --> D["JVM Windows\nCódigo nativo Windows"]
    C --> E["JVM Linux\nCódigo nativo Linux"]
    C --> F["JVM macOS\nCódigo nativo macOS"]
```

> **Ideia-chave:** O Java não é puramente compilado nem puramente interpretado — ele compila o código-fonte para **bytecode** (garantindo checagem de erros e portabilidade) e deixa a **JVM** otimizar e executar esse arquivo em qualquer sistema operacional.

## JDK, JVM e JRE

```mermaid
flowchart TB
    subgraph JDK
        A["JDK - Java Development Kit\nFerramentas - javac, jar, javadoc, jdb"]
        subgraph JRE
            B["JRE - Java Runtime Environment\nBibliotecas - java.lang, java.util, java.io"]
            subgraph JVM
                C["JVM - Java Virtual Machine\nExecuta bytecode .class, GC e JIT"]
            end
        end
    end

    style A fill:#1e293b,stroke:#3b82f6,color:#fff
    style B fill:#27272a,stroke:#f59e0b,color:#fff
    style C fill:#14532d,stroke:#22c55e,color:#fff
```

- **JVM (*Java Virtual Machine*):** É o motor central que **executa** o programa. Ela carrega o *bytecode* (`.class`), traduz as instruções para o sistema operacional, gerencia a memória automaticamente (*Garbage Collector*) e acelera trechos críticos em tempo de execução (*JIT*). Fica **dentro** do JRE.
- **JRE (*Java Runtime Environment*):** É o ambiente mínimo para **rodar** aplicações Java já compiladas. Ele reúne a **JVM** e as **bibliotecas padrão** da linguagem (pacotes como `java.lang`, `java.util`, `java.io`, etc.). Fica **dentro** do JDK.
- **JDK (*Java Development Kit*):** É o kit completo para **criar e compilar** programas em Java. Ele contém todo o **JRE** (JVM + bibliotecas) somado às **ferramentas de desenvolvimento**, como o compilador (`javac`), empacotador (`jar`), depurador (`jdb`) e gerador de documentação (`javadoc`).
- **Fim do JRE distribuído à parte:** A partir do **Java 11 (2018)**, deixou de existir um instalador oficial separado apenas para o JRE. Hoje, distribui-se o **JDK** completo (ou cria-se um runtime enxuto sob medida para produção usando a ferramenta `jlink`).
- **O que instalar para programar:** Quem vai escrever, compilar e testar código Java deve instalar sempre o **JDK** (na turma, utilizamos o **JDK 21**).

> **Ideia-chave:** Pense em caixas uma dentro da outra: a **JVM** executa o *bytecode*, o **JRE** soma a JVM às bibliotecas padrão para rodar programas, e o **JDK** engloba tudo isso junto com o compilador (`javac`) para você desenvolver.

## Vantagens do Modelo Java

O modelo híbrido do Java (compilação para *bytecode* + execução na JVM) reúne os pontos fortes das duas abordagens tradicionais e elimina suas principais desvantagens:

### Em relação a linguagens puramente compiladas (ex: C, C++)
- **Compila uma vez (*Write Once, Run Anywhere*):** Você compila o código-fonte (`.java`) apenas uma vez para gerar o *bytecode* (`.class`), e esse mesmo arquivo roda em qualquer máquina que tenha uma JVM instalada.
- **Não precisa de um executável por plataforma:** Em linguagens compiladas diretamente para código de máquina, é necessário gerar e distribuir um binário diferente para cada combinação de sistema operacional e processador (Windows, Linux, macOS, x86, ARM). No Java, o *bytecode* é único e universal.
- **Verificação de segurança antes de executar:** Antes de rodar qualquer instrução, a JVM passa o `.class` por um verificador (*Bytecode Verifier*) que garante que o código respeita os limites de memória e tipos — prevenindo falhas críticas como *buffer overflow*, comuns em executáveis nativos.

### Em relação a linguagens puramente interpretadas (ex: Python, JavaScript)
- **Mais rápido na execução (Compilação JIT):** Enquanto um interpretador puro traduz código linha por linha repetidamente, a JVM conta com o compilador **JIT (*Just-In-Time*)**, que identifica os trechos mais executados (*hotspots*) e os converte em código de máquina nativo em tempo de execução, alcançando desempenho próximo ao de C/C++.
- **Erros aparecem antes de rodar (no `javac`):** Erros de sintaxe, tipos incompatíveis ou métodos inexistentes são barrados pelo compilador `javac` antes mesmo da execução. Em linguagens interpretadas, muitos desses problemas só aparecem quando aquela linha específica é executada em produção.
- **O *bytecode* já chega pré-processado à JVM:** A JVM não precisa ler texto puro nem gastar tempo analisando a gramática do código enquanto o sistema roda; ela recebe o `.class` em formato binário compacto, já validado e otimizado para leitura rápida.

> **Ideia-chave:** O modelo do Java equilibra os dois mundos: oferece a **portabilidade** de uma linguagem interpretada junto com a **velocidade**, a **segurança** e a **detecção antecipada de erros** de uma linguagem compilada.

## Estrutura do Primeiro Programa

```java
public class Ola {
    public static void main(String[] args) {
        System.out.println("Olá, mundo!");
    }
}
```

- **`class` (`public class Ola`):** É a unidade básica que organiza e guarda o código em Java. Todo código da linguagem precisa estar declarado dentro de uma classe.
- **`main` (`public static void main(String[] args)`):** É o método principal que funciona como **ponto de entrada** (*entry point*) — é exatamente por aqui que a JVM começa a executar o programa.
- **`System.out.println(...)`:** Comando da biblioteca padrão que exibe uma mensagem no terminal (saída padrão) e pula para a linha de baixo ao final (`ln` = *line*).
- **Nome do arquivo (`Ola.java`):** O arquivo deve ter **exatamente o mesmo nome** da classe pública (`public class Ola` → `Ola.java`), respeitando letras maiúsculas e minúsculas (*case-sensitive*) e terminando com a extensão `.java`.

> **Ideia-chave:** Todo programa Java tradicional precisa de uma **classe** com o mesmo nome do arquivo `.java` e de um método **`main`** para indicar à JVM onde a execução deve começar.

## Compilar e Executar no Terminal

Existem duas formas de rodar um programa simples pelo terminal: o **fluxo tradicional em duas etapas** (gerando o arquivo `.class` no disco) e o **atalho direto** para arquivos únicos.

```bash
# 1. Compilar o código-fonte (.java) para bytecode (.class)
javac Ola.java

# 2. Executar o bytecode compilado na JVM (sem extensão!)
java Ola

# 3. Atalho moderno (Java 11+): compila em memória e executa direto
java Ola.java
```

- **`javac Ola.java` (Compilar):** Chama o compilador do JDK (`javac`), que valida a sintaxe e os tipos do código-fonte e cria o arquivo de *bytecode* **`Ola.class`** na mesma pasta.
- **`java Ola` (Executar):** Chama a **JVM** (`java`) para rodar o programa já compilado. **Atenção:** passa-se apenas o nome da classe (`Ola`), **sem** `.class` e **sem** `.java`.
- **`java Ola.java` (Execução direta — Java 11+):** Recurso prático para estudos e testes rápidos com um único arquivo. A JVM compila o código diretamente na memória RAM e já o executa na hora, sem deixar um arquivo `.class` salvo na pasta. *(Em projetos reais com vários arquivos, usa-se a compilação tradicional ou ferramentas como Maven e Gradle).*

> **Ideia-chave:** **`javac`** traduz o `.java` para `.class` (compilação), enquanto **`java`** inicia a JVM para rodar o programa — e, se você passar o `.java` direto para o comando `java`, ela faz os dois passos em memória automaticamente.

## A IDE (*Integrated Development Environment*)

- **O que é uma IDE:** Um ambiente completo de desenvolvimento que reúne, em um único programa, o **editor de código**, o **compilador**, o **ambiente de execução** e o **depurador (*debugger*)**. *(Exemplos populares no ecossistema Java: IntelliJ IDEA, Eclipse e VS Code).*
- **Criação de projetos e configuração do JDK 21:** Ao criar um projeto, a IDE já monta a estrutura de pastas padrão e vincula o **JDK 21** automaticamente, sem precisar configurar caminhos manualmente no terminal.
- **Execução com um botão:** Oferece um botão de **Run** (▶) que compila o código e inicia a JVM em segundo plano com um clique, exibindo o resultado no console integrado.
- **Erros sublinhados antes de compilar:** A IDE analisa o código continuamente enquanto você digita e **sublinha em vermelho** erros de sintaxe, variáveis inexistentes ou tipos incompatíveis antes mesmo de você rodar o programa, oferecendo sugestões rápidas de correção (*Quick Fixes*).
- **Depurador (*Debugger*):** Permite pausar o programa em linhas específicas (*breakpoints*) e acompanhar passo a passo o valor de cada variável para investigar falhas de lógica.

> **Ideia-chave:** Enquanto o terminal ensina como o `javac` e a JVM funcionam por baixo dos panos, a **IDE** acelera o dia a dia ao integrar edição, JDK 21, execução e detecção imediata de erros em uma única tela.

## Como ler um erro de compilação

Quando o compilador (`javac`) encontra um problema de sintaxe ou de tipos, ele interrompe a geração do `.class` e exibe um relatório estruturado no terminal ou no console da IDE:

```text
Ola.java:4: error: ')' or ',' expected
        System.out.println("Mundo");
        ^
1 error
```

1. **Arquivo e número da linha (`Ola.java:4`):** Mostra o nome do arquivo e o número exato da linha onde o compilador parou ao encontrar algo inválido.
2. **Mensagem curta do problema (`error: ')' or ',' expected`):** Descreve de forma direta o que o compilador esperava encontrar ou qual regra foi violada (ex: `;` faltando, tipo incompatível, variável não declarada).
3. **Linha de código e seta na posição (`^`):** Reproduz a linha em questão e coloca uma seta (`^`) logo abaixo do caractere exato onde a leitura travou.
4. **A causa pode estar na linha de cima:** O número exibido indica onde o compilador *percebeu* o erro, mas a origem real muitas vezes está na instrução anterior — por exemplo, um parêntese `)`, chave `}` ou ponto e vírgula `;` esquecido na linha 3 faz o compilador acusar erro só ao ler a linha 4.
5. **Leia e corrija a primeira mensagem antes de tudo:** Um único erro no início do código pode confundir o compilador e gerar dezenas de erros em cascata logo abaixo. Sempre resolva **o primeiro erro da lista** e recompile antes de tentar corrigir os seguintes.

> **Ideia-chave:** Não tente corrigir todos os erros de baixo para cima — leia a **primeira mensagem**, observe a linha e a seta (`^`), confira a linha anterior se necessário e recompile após cada ajuste.

## Convenções de Nome (Nomenclatura em Java)

Em Java, seguir os padrões de nomenclatura (*Naming Conventions*) permite que qualquer pessoa desenvolvedora identifique imediatamente o papel de cada elemento no código apenas pelo formato da escrita.

- **Classes e Interfaces (`PascalCase`):** A primeira letra de cada palavra começa em maiúscula, utilizando geralmente substantivos claros (`ContaCorrente`, `Cliente`, `PedidoService`).
- **Métodos e Variáveis (`camelCase`):** A primeira palavra começa em minúscula e as seguintes iniciam em maiúscula. Variáveis usam substantivos (`saldoAtual`, `nomeTitular`), enquanto métodos usam verbos que indicam ação (`calcularJuros()`, `realizarSaque()`).
- **Constantes (`UPPER_SNAKE_CASE`):** Todas as letras em maiúscula separadas por sublinhado (`_`), usadas para valores fixos declarados com `static final` (`LIMITE_DIARIO`, `TAXA_ADMIN`).
- **Pacotes (`lowercase`):** Sempre em letras minúsculas, sem espaços ou acentos (`com.banco.sistema.contas`).
- **O nome diz a regra (evite abreviações):** Escolha nomes descritivos que revelem a intenção do dado — escreva `taxaDeJuros` em vez de `t`, e `diasDeAtraso` em vez de `da`. *(Letras únicas como `i` ou `j` só são aceitas em contadores curtos de laços `for`).*

```java
public class ContaCorrente { // PascalCase → Classe

    public static final double LIMITE_DIARIO = 1000.0; // UPPER_SNAKE_CASE → Constante

    private double saldoAtual; // camelCase → Variável (atributo)

    public double calcularTaxaDeJuros(int diasDeAtraso) { // camelCase → Método e parâmetro
        double taxaDeJuros = 0.02; // Nome claro que explica a regra (nunca apenas "t")
        return saldoAtual * taxaDeJuros * diasDeAtraso;
    }
}
```

> **Ideia-chave:** O compilador não exige `PascalCase` ou `camelCase` para executar o programa, mas a comunidade Java segue essas convenções como padrão universal para deixar o código legível e autodocumentado.

---

## Tipos de Dados do Zero

### JShell: Testar uma linha de Java
- **O que é o JShell:** É o terminal interativo (*REPL — Read-Eval-Print Loop*) incluído no JDK (desde o Java 9) que permite testar expressões, variáveis e trechos rápidos de código **sem precisar criar uma `class` ou o método `main`**.
- **Como usar:** Basta digitar `jshell` no terminal, escrever as instruções e usar `/exit` para sair.

```bash
$ jshell
|  Welcome to JShell -- Version 21
|  For an introduction type: /help intro

jshell> int x = 7 / 2;
x ==> 3

jshell> x
x ==> 3

jshell> /exit
|  Goodbye
```

- **Detalhe importante no exemplo (`7 / 2`):** Como `7` e `2` são números inteiros (`int`), o Java realiza uma **divisão inteira** e descarta a parte decimal (resultando em `3`, e não `3.5`). Para obter `3.5`, pelo menos um dos números precisa ser decimal (`7.0 / 2`).

> **Ideia-chave:** O **JShell** é o laboratório rápido do Java — ideal para testar cálculos, regras de tipos e pequenos comandos na hora, sem montar a estrutura completa de um arquivo `.java`.

### O que é uma Variável
- **Variável:** É um espaço reservado na memória RAM, identificado por um nome, para guardar um dado que pode ser lido ou alterado durante a execução do programa.
- **Os três pilares (Tipo, Nome e Valor):** Como o Java possui **tipagem estática**, toda variável precisa ter um **tipo** definido antes de guardar qualquer dado, além de um **nome** (`camelCase`) e um **valor**.
- **Declaração:** É o ato de criar a variável informando seu tipo e seu nome (`int quantidade;`).
- **Atribuição:** É o ato de guardar ou atualizar um valor dentro da variável usando o sinal de igual `=` (`quantidade = 10;`).
- **Inicialização:** Quando declaração e primeira atribuição acontecem juntas na mesma linha (`int quantidade = 10;`).

```java
int idade;            // 1. Declaração (reserva o espaço na memória)
idade = 18;           // 2. Atribuição (guarda o valor 18)
idade = 19;           // Reatribuição (substitui o valor anterior por 19)

double preco = 49.90; // 3. Inicialização (declaração + atribuição juntas)
```

> **Ideia-chave:** Em Java, você **declara** o tipo e o nome da variável uma única vez, e depois pode **atribuir** novos valores a ela — desde que respeitem o tipo escolhido.

### Tipos Primitivos Mais Usados

Os **tipos primitivos** são os blocos básicos da linguagem Java (sempre escritos em **letras minúsculas**) que armazenam valores simples diretamente na memória.

| Tipo | Categoria | O que armazena | Exemplo de uso | Observação importante |
| :--- | :--- | :--- | :--- | :--- |
| **`int`** | Número inteiro | Números sem casa decimal (até ~2 bilhões) | `int idade = 25;` | É o tipo padrão para números inteiros em Java. |
| **`long`** | Número inteiro grande | Números inteiros muito grandes (IDs, populações, bytes) | `long populacao = 8000000000L;` | Exige a letra **`L`** maiúscula no final do número literal. |
| **`double`** | Número decimal | Números com ponto flutuante (casas decimais) | `double salario = 3500.50;` | Usa **ponto** (`.`) como separador decimal, nunca vírgula. |
| **`boolean`** | Lógico | Apenas dois estados: verdadeiro ou falso | `boolean ativo = true;` | Aceita exclusivamente `true` ou `false` (não aceita `1` ou `0`). |
| **`char`** | Caractere único | Um único caractere Unicode (letra, número ou símbolo) | `char inicial = 'A';` | Escrito sempre entre **aspas simples** (`' '`). |

- **Atenção (`char` vs. `String`):** Enquanto o `char` guarda **apenas um caractere** entre aspas simples (`'J'`), textos com vários caracteres usam **`String`** (escrito com `S` maiúsculo e **aspas duplas**, como `"Java"`), que não é um tipo primitivo, mas sim uma classe.

> **Ideia-chave:** No dia a dia em Java, você resolverá quase todos os problemas básicos combinando **`int`** (inteiros), **`long`** (inteiros grandes com `L`), **`double`** (decimais com `.`), **`boolean`** (`true`/`false`) e **`char`** (um caractere com `' '`).

## Tipos Primitivos e Tipos de Referência

Em Java, todo dado pertence a um de dois grandes grupos: **tipos primitivos** (valores simples e diretos) ou **tipos de referência** (objetos criados a partir de classes).

### A diferença na prática
- **Tipos Primitivos (`int`, `long`, `double`, `boolean`, `char`):**
  - Começam sempre com **letra minúscula**.
  - Guardam o **valor real** diretamente na memória.
  - **Não aceitam `null`** (sempre possuem um valor padrão, como `0` ou `false`).
  - Não possuem métodos próprios (apenas armazenam o dado).
- **Tipos de Referência (`String`, `Integer`, `BigDecimal`, `LocalDate`, etc.):**
  - Começam sempre com **letra maiúscula** (pois são **classes**).
  - A variável guarda apenas uma **referência** (o endereço de memória onde o objeto está armazenado).
  - **Aceitam `null`**, indicando que a variável ainda não aponta para nenhum objeto.
  - Possuem **métodos** embutidos para manipular ou consultar o dado (ex: `texto.toUpperCase()`, `data.plusDays(5)`).

| Característica | Tipos Primitivos | Tipos de Referência |
| :--- | :--- | :--- |
| **Escrita do tipo** | Letra minúscula (`int`, `double`) | Letra maiúscula (`String`, `BigDecimal`) |
| **O que guarda** | O próprio valor | O endereço (referência) do objeto |
| **Aceita `null`?** | Não | Sim |
| **Tem métodos?** | Não | Sim |

### Principais Tipos de Referência do Dia a Dia
- **`String` (Textos):** Representa uma sequência de caracteres escrita entre **aspas duplas** (`"Olá, Java"`). É **imutável** (toda alteração gera uma nova `String`) e oferece métodos como `.length()`, `.toLowerCase()` e `.contains()`.
- **`Integer` (*Wrapper* de `int`):** É a versão em classe (*Wrapper* / empacotadora) do tipo primitivo `int`. É obrigatória quando você precisa guardar números inteiros em listas (`List<Integer>`), permitir valores nulos (`null`) ou converter texto em número (`Integer.parseInt("42")`). *(Outros primitivos também têm wrappers: `Long`, `Double`, `Boolean`).*
- **`BigDecimal` (Dinheiro e precisão exata):** Tipo padrão para **valores monetários**, taxas e cálculos financeiros. Diferente do `double` (que pode gerar imprecisões decimais em operações financeiras), o `BigDecimal` garante precisão exata nos centavos.
- **`LocalDate` (Datas):** Classe moderna (do pacote `java.time`) que representa uma data pura no formato **ano-mês-dia** (`2026-12-09`), sem horas ou fuso horário — ideal para data de nascimento, vencimento de faturas e agendamentos.

```java
import java.math.BigDecimal;
import java.time.LocalDate;

public class ExemploTipos {
    public static void main(String[] args) {
        // Tipos primitivos (valor direto)
        int idade = 25;
        boolean ativo = true;

        // Tipos de referência (objetos com métodos e suporte a null)
        String nome = "Ana Silva";
        Integer numeroApartamento = null; // Primitivo int não aceitaria null
        BigDecimal saldo = new BigDecimal("1500.75");
        LocalDate vencimento = LocalDate.of(2026, 12, 15);

        System.out.println(nome.toUpperCase());        // ANA SILVA
        System.out.println(vencimento.plusDays(5));    // 2026-12-20
    }
}
```

> **Ideia-chave:** Tipos **primitivos** (minúsculos) guardam valores simples diretamente e nunca são `null`; tipos de **referência** (maiúsculos) são objetos completos com métodos próprios — use `String` para textos, `BigDecimal` para dinheiro e `LocalDate` para datas.

## Faixa dos Tipos e Overflow

Todo tipo numérico inteiro em Java ocupa um espaço fixo na memória e, por isso, possui um **limite mínimo e máximo** de valores que consegue representar.

| Tipo | Tamanho | Valor Mínimo | Valor Máximo | Constantes no Java |
| :--- | :---: | :---: | :---: | :--- |
| **`int`** | 32 bits (4 bytes) | `-2.147.483.648` (~ -2,1 bilhões) | `2.147.483.647` (~ +2,1 bilhões) | `Integer.MIN_VALUE` / `Integer.MAX_VALUE` |
| **`long`** | 64 bits (8 bytes) | `-9.223.372.036.854.775.808` (~ -9,2 quintilhões) | `9.223.372.036.854.775.807` (~ +9,2 quintilhões) | `Long.MIN_VALUE` / `Long.MAX_VALUE` |

- **`int` (até ~2,1 bilhões):** Atende contadores, idades, quantidades e índices do dia a dia, mas estoura facilmente ao lidar com populações mundiais, visualizações em grande escala, saldos em centavos ou cálculos de tempo em milissegundos.
- **`long` (números muito maiores):** Usa o dobro de bits (`64 bits`) e resolve a maioria dos casos de números gigantes — como IDs de banco de dados, timestamps e grandes volumes financeiros. *(Lembre-se de usar `L` no final do número literal, ex: `3_000_000_000L`).*
- **O que é *Overflow* (Estouro de limite):** Quando uma conta ultrapassa o valor máximo suportado pelo tipo, o valor **dá a volta para o extremo oposto** (o menor número negativo possível) — funcionando como o hodômetro de um carro antigo que zera ao passar de `999999`.
- **O Java não avisa (erro silencioso):** Usando operadores comuns (`+`, `-`, `*`), a JVM **não lança erro** nem exibe alerta quando ocorre *overflow*. O programa continua rodando normalmente com um número errado (negativo), o que pode gerar falhas graves de regra de negócio.
- **`Math.addExact(...)` (Proteção contra *overflow*):** Para operações críticas onde estourar o limite deve interromper o fluxo em vez de corromper dados, usa-se `Math.addExact` (além de `subtractExact` e `multiplyExact`), que lança uma exceção **`ArithmeticException`** imediatamente se o resultado não couber no tipo.

```java
public class ExemploOverflow {
    public static void main(String[] args) {
        int maximo = Integer.MAX_VALUE; // 2.147.483.647

        // 1. Overflow silencioso: dá a volta para o mínimo negativo sem avisar!
        int estouro = maximo + 1;
        System.out.println(estouro); // -2147483648

        // 2. Proteção explícita: lança ArithmeticException ("integer overflow")
        int seguro = Math.addExact(maximo, 1);
    }
}
```

> **Ideia-chave:** O operador `+` comum nunca avisa quando um `int` ou `long` ultrapassa o limite — o número vira negativo em silêncio. Escolha `long` quando houver risco de valores altos e use **`Math.addExact`** quando precisar garantir que um estouro interrompa o cálculo com erro.

## Conversão e Divisão Inteira

### Divisão entre inteiros
- **Descarte da parte decimal:** Quando os dois números de uma divisão são inteiros (`int` ou `long`), o Java realiza uma **divisão inteira** — ele simplesmente **corta (trunca)** as casas decimais, sem arredondar.
- **Exemplos práticos:**
  - `7 / 2` resulta em **`3`** (o `.5` é descartado).
  - `7 / 2.0` (ou `7.0 / 2`) resulta em **`3.5`**, pois basta que **um** dos operandos seja decimal (`double`) para que o cálculo preserve as frações.
- **Cuidado com a ordem da operação:** Mesmo se você guardar o resultado em uma variável `double` (`double r = 7 / 2;`), o valor final será **`3.0`**, porque o Java resolve primeiro a divisão entre os dois inteiros (`3`) e só depois converte para decimal.

### Conversão de tipos (*Casting*)
- **Conversão implícita (do menor para o maior):** Passar um valor de `int` para `long` ou `double` acontece automaticamente, pois o tipo de destino comporta o valor inteiro sem risco de perda.
- **Conversão explícita / *Casting* (do maior para o menor):** Passar de `long` para `int` ou de `double` para `int` exige escrever o tipo desejado entre parênteses — ex: `(int) valor` — para confirmar ao compilador que você aceita o risco de perder informação.
- **Perda silenciosa de valor:** O *casting* explícito **não avisa e não lança erro** quando corta dados:
  - De `double` para `int`, as casas decimais somem (`(int) 9.99` vira `9`).
  - De `long` para `int`, se o número ultrapassar ~2,1 bilhões, os bits extras são cortados e o valor vira um número negativo errado em silêncio. *(Para converter `long` para `int` com proteção contra estouro, use `Math.toIntExact(...)`, que lança `ArithmeticException` se não couber).*

```java
public class ConversaoEDivisao {
    public static void main(String[] args) {
        // 1. Divisão inteira vs. divisão decimal
        int inteira = 7 / 2;              // 3 (descarta o .5)
        double armadilha = 7 / 2;         // 3.0 (divide inteiros primeiro, vira double depois)
        double decimal = 7 / 2.0;         // 3.5 (basta um operando ser decimal)
        double comCast = (double) 7 / 2;  // 3.5 (converte 7 para 7.0 antes de dividir)

        // 2. Conversão implícita (segura e automática)
        int quantidade = 50;
        long total = quantidade;          // 50L (cabe sem perda)

        // 3. Casting explícito (corta informações sem avisar)
        double nota = 8.95;
        int notaInteira = (int) nota;     // 8 (trunca os decimais, não arredonda)

        long populacao = 3_000_000_000L;
        int estouro = (int) populacao;    // -1294967296 (perdeu valor em silêncio!)
    }
}
```

> **Ideia-chave:** Divisão entre inteiros sempre descarta as casas decimais (use `.0` ou `(double)` quando precisar de frações), e conversões explícitas (`(int)`) cortam informações em silêncio se o valor ultrapassar a capacidade do tipo de destino.

## `double` e a Norma IEEE 754

- **Representação aproximada em binário:** O tipo `double` segue o padrão internacional **IEEE 754** (*ponto flutuante de precisão dupla*), armazenando números decimais em **base 2** (binário) por meio de aproximação matemática.
- **Por que `0,1` não cabe exatamente:** Assim como a fração `1/3` vira uma dízima infinita na base 10 (`0,333333...`), números decimais simples como **`0,1`** e **`0,2`** viram **dízimas periódicas infinitas em binário** (`0,0001100110011...₂`). Como a memória do computador é finita, o número precisa ser cortado.
- **O clássico `0.1 + 0.2 != 0.3`:** Por causa desse pequeno arredondamento binário, somar `0.1 + 0.2` em Java não resulta em `0.3` exato, mas em `0.30000000000000004` — o que também faz comparações diretas com <code>&#61;&#61;</code> falharem.
- **Quando usar (e quando NÃO usar):**
  - **Use `double`:** Medidas físicas (peso, temperatura, distância), cálculos científicos, gráficos, estatísticas e estimativas onde frações microscópicas não afetam o resultado.
  - **Nunca use `double` para dinheiro:** Em sistemas financeiros, saldos, taxas e centavos exigem precisão decimal exata; para isso, use sempre a classe **`BigDecimal`** (criada a partir de `String`).

```java
import java.math.BigDecimal;

public class PrecisaoDecimal {
    public static void main(String[] args) {
        // 1. double (IEEE 754): aproximação binária
        double a = 0.1;
        double b = 0.2;
        System.out.println(a + b);          // 0.30000000000000004
        System.out.println((a + b) == 0.3); // false!

        // 2. BigDecimal: precisão exata na base 10 (ideal para dinheiro)
        BigDecimal valor1 = new BigDecimal("0.1");
        BigDecimal valor2 = new BigDecimal("0.2");
        System.out.println(valor1.add(valor2)); // 0.3
    }
}
```

> **Ideia-chave:** O `double` troca precisão decimal absoluta por velocidade e alcance de cálculo — ótimo para medidas e engenharia, mas proibido para dinheiro (onde **`BigDecimal`** é obrigatório).

### Anatomia de um `double` (64 bits)

Todo valor `double` ocupa exatos **64 bits (8 bytes)** na memória, divididos em três partes definidas pela norma **IEEE 754**:

```text
[ S ] [   Expoente   ] [                     Mantissa                     ]
1 bit     11 bits                            52 bits
```

| Parte | Tamanho | O que define | Papel no exemplo do `0,1` |
| :--- | :---: | :--- | :--- |
| **Sinal** | **1 bit** | Se o número é positivo (`0`) ou negativo (`1`). | Guarda `0` (positivo). |
| **Expoente** | **11 bits** | A escala / ordem de grandeza do número (desloca a vírgula binária para valores muito grandes ou muito pequenos). | Posiciona a vírgula na escala de `0,1` ($2^{-4}$). |
| **Mantissa** | **52 bits** | Os dígitos significativos do número (a precisão propriamente dita). | **É aqui que o `0,1` é cortado:** a dízima binária infinita é truncada no 52º bit, gerando o erro de aproximação. |

> **Ideia-chave:** Dos **64 bits** de um `double`, **1** guarda o sinal, **11** controlam a escala (expoente) e **52** armazenam a precisão (mantissa) — como os dígitos binários de `0,1` são infinitos, eles são cortados ao atingir o limite de 52 bits.

## Wrapper, Autoboxing e Comparação

- **Wrapper (*Classe Empacotadora*):** É a versão em objeto (tipo de referência) de cada tipo primitivo (`int` → `Integer`, `long` → `Long`, `double` → `Double`, `boolean` → `Boolean`). Existe porque estruturas como listas (`List<Integer>`) e bancos de dados precisam lidar com objetos e valores nulos (`null`).
- **Autoboxing e Unboxing:**
  - **Autoboxing:** Conversão automática feita pelo compilador de um tipo primitivo para o seu *Wrapper* (`Integer x = 10;`).
  - **Unboxing:** Conversão automática inversa, de um *Wrapper* para o tipo primitivo (`int y = x;`). *(Cuidado: se a variável `Integer` estiver `null`, o unboxing lança `NullPointerException` em tempo de execução).*
- **Comparação (<code>&#61;&#61;</code> vs. `.equals()`):**
  - **<code>&#61;&#61;</code> (Identidade de referência):** Em objetos *Wrapper*, verifica se as duas variáveis apontam para o **mesmo endereço de memória** (mesma instância), e **não** se os números são iguais.
  - **`.equals()` (Igualdade de valor):** Compara o **conteúdo numérico** guardado dentro dos objetos. *(Para evitar erro caso um dos lados seja `null`, prefira `Objects.equals(a, b)`).*
- **O *Integer Cache* (`-128` a `127`):** Para economizar memória, a JVM mantém um *cache* interno reutilizando sempre os mesmos objetos `Integer` para números entre **`-128` e `127`**. Dentro dessa faixa, dois `Integer` com o mesmo número apontam para o mesmo objeto; fora dela (`128` em diante), cada atribuição cria um objeto diferente na memória.
- **Por que o teste passa e a produção falha:** Nos testes unitários ou locais, é comum usar IDs e valores pequenos (`1`, `10`, `50`), que caem dentro do *cache* (`-128` a `127`) e fazem `id1 == id2` retornar `true` por acidente. Quando o sistema vai para produção e os IDs passam de `127` (`128`, `500`, `10420`), os objetos deixam de vir do *cache* e a mesma comparação `id1 == id2` passa a retornar `false`.

```java
import java.util.Objects;

public class WrapperComparacao {
    public static void main(String[] args) {
        // Autoboxing: int convertido automaticamente para Integer
        Integer idTeste1 = 100;
        Integer idTeste2 = 100;

        // Dentro do cache (-128 a 127): apontam para o mesmo objeto
        System.out.println(idTeste1 == idTeste2);      // true (armadilha!)

        // Fora do cache (> 127): cria dois objetos distintos na memória
        Integer idProd1 = 200;
        Integer idProd2 = 200;

        System.out.println(idProd1 == idProd2);        // false (bug em produção!)
        System.out.println(idProd1.equals(idProd2));   // true (forma correta)
        System.out.println(Objects.equals(idProd1, idProd2)); // true (seguro contra null)
    }
}
```

> **Ideia-chave:** Nunca use <code>&#61;&#61;</code> para comparar objetos *Wrapper* (`Integer`, `Long`, `Double`) — o *cache* de `-128` a `127` mascara o erro nos testes com números pequenos e quebra a aplicação em produção com valores maiores. Use sempre `.equals()` ou `Objects.equals()`.

## `String` é Imutável

- **Tipo de referência:** `String` é uma classe (começa com `S` maiúsculo) que representa sequências de texto escritas sempre entre **aspas duplas** (`"Java"`).
- **Imutabilidade:** Uma vez criada na memória, uma `String` **nunca pode ser alterada**. Qualquer operação aparentemente modificadora (como `.toUpperCase()`, `.replace()` ou concatenação com `+`) na verdade cria e devolve um **novo objeto `String`** na memória.
- **Comparação com `.equals()` (e nunca <code>&#61;&#61;</code>):** Assim como nos *Wrappers*, o operador <code>&#61;&#61;</code> compara se duas variáveis apontam para o mesmo endereço de memória (o que falha quando textos vêm de entradas do usuário, arquivos ou bancos de dados). Para comparar o conteúdo do texto, use sempre `.equals()` (ou `.equalsIgnoreCase()` para ignorar maiúsculas/minúsculas).

```java
public class ExemploString {
    public static void main(String[] args) {
        String curso = "java";
        curso.toUpperCase(); // Não altera 'curso'; o retorno foi descartado!
        System.out.println(curso); // java

        String cursoMaiusculo = curso.toUpperCase(); // Guarda a nova String gerada
        System.out.println(cursoMaiusculo); // JAVA

        String entradaUsuario = new String("JAVA");
        System.out.println(cursoMaiusculo == entradaUsuario);      // false (referências diferentes)
        System.out.println(cursoMaiusculo.equals(entradaUsuario)); // true (conteúdo igual)
    }
}
```

> **Ideia-chave:** Toda alteração em uma `String` gera um novo objeto na memória, e a comparação de textos em Java deve ser feita sempre com **`.equals()`**, nunca com <code>&#61;&#61;</code>.

## Cena do Dia: Centavo a Mais nos Juros

- **O problema:** Um cliente entra em contato reclamando que foram cobrados centavos a mais no cálculo de juros de uma fatura ou empréstimo.
- **Inconsistência entre telas:** O aplicativo mostra um valor na simulação, enquanto o extrato bancário ou o boleto registra outro com diferença de `R$ 0,01`.
- **Impacto no negócio:** No sistema financeiro, não existe "erro pequeno" — uma diferença de **um único centavo** quebra a confiança do cliente, gera divergência contábil e vira reclamação formal na **ouvidoria** (e até no Banco Central).

> **Ideia-chave:** Em sistemas financeiros, cada centavo é auditado; divergências entre o aplicativo, o boleto e o extrato geram problemas jurídicos, contábeis e de reputação.

## Por que dinheiro não usa `double`

- **Aproximação silenciosa:** Como segue a norma binária **IEEE 754**, o `double` aproxima decimais da base 10 e **não avisa** quando perde ou ganha frações microscópicas.
- **Efeito bola de neve nas contas:** Um desvio imperceptível no meio de um cálculo intermediário (como juros diários, impostos ou parcelamentos) se acumula nas etapas seguintes e aparece distorcido no valor total.
- **Unicidade entre sistemas:** O aplicativo, o motor de cobrança, a contabilidade e o extrato precisam chegar exatamente ao **mesmo número**, independentemente de onde a conta seja executada.
- **`BigDecimal` guarda o decimal exato:** Diferente do `double`, a classe `java.math.BigDecimal` armazena o número exatamente como o escrevemos na base 10 (sem dízimas binárias) e obriga a definir explicitamente a regra de arredondamento (`RoundingMode`) quando necessário.

```java
import java.math.BigDecimal;

public class DinheiroPrecisao {
    public static void main(String[] args) {
        // 1. Com double: erro silencioso acumula no total
        double saldoDouble = 100.00;
        double jurosDouble = saldoDouble * 0.1 + saldoDouble * 0.2; // Deveria ser 30.00
        System.out.println("Com double: " + jurosDouble); // 30.000000000000004

        // 2. Com BigDecimal (passando String): decimal exato na base 10
        BigDecimal saldo = new BigDecimal("100.00");
        BigDecimal parcela1 = saldo.multiply(new BigDecimal("0.1"));
        BigDecimal parcela2 = saldo.multiply(new BigDecimal("0.2"));
        BigDecimal jurosExatos = parcela1.add(parcela2);

        System.out.println("Com BigDecimal: " + jurosExatos); // 30.000
    }
}
```

> **Ideia-chave:** Nunca use `double` para representar valores monetários — o erro binário se esconde nos cálculos intermediários e estoura no total. Use sempre **`BigDecimal`** (criado a partir de `String`) para garantir que aplicativo, cobrança e extrato exibam o mesmo centavo.

## Escala e `RoundingMode`

- **`setScale(casas, modo)` (Fixar casas decimais):** Define o número exato de casas decimais (a *escala*) de um `BigDecimal` — por exemplo, `2` casas para valores em reais e centavos. Como o `BigDecimal` também é **imutável**, o método não altera o objeto original, mas devolve um **novo `BigDecimal`** ajustado.
- **`RoundingMode` (Regra de arredondamento):** É um `enum` (`java.math.RoundingMode`) que instrui o Java sobre qual critério matemático aplicar quando existem mais casas decimais do que a escala escolhida.
- **Principais modos de arredondamento:**
  - **`RoundingMode.HALF_UP`:** Arredondamento comercial clássico — se o dígito seguinte for **5 ou maior**, arredonda para cima; se for menor que 5, mantém (`10.555` → `10.56`).
  - **`RoundingMode.DOWN`:** Apenas **trunca** (corta) as casas excedentes em direção a zero, sem arredondar (`10.559` → `10.55`).
  - **`RoundingMode.HALF_EVEN`:** Conhecido como *arredondamento bancário* — arredonda para o vizinho par mais próximo quando o dígito é 5, evitando viés acumulado em grandes volumes de transações.
- **Sempre declare escala e modo juntos:** Chamar `setScale(2)` **sem** o `RoundingMode` só funciona se o número já couber exatamente em 2 casas decimais. Se houver dígitos extras diferentes de zero (como `10.555`), o Java lança **`ArithmeticException` (`Rounding necessary`)**. Por isso, informe sempre os dois parâmetros.
- **Arredonde só no momento que a regra manda:** Nunca arredonde resultados intermediários no meio de uma fórmula (como juros compostos, impostos ou rateios), pois cada arredondamento antecipado distorce o resultado seguinte. Mantenha toda a precisão durante os cálculos e aplique `.setScale(...)` apenas no momento exigido pela regra de negócio (fechamento da fatura, cobrança ou exibição).

```java
import java.math.BigDecimal;
import java.math.RoundingMode;

public class EscalaEArredondamento {
    public static void main(String[] args) {
        BigDecimal valorBruto = new BigDecimal("10.555");

        // 1. HALF_UP: de 5 para cima arredonda (10.56)
        BigDecimal comercial = valorBruto.setScale(2, RoundingMode.HALF_UP);

        // 2. DOWN: apenas trunca as casas extras (10.55)
        BigDecimal truncado = valorBruto.setScale(2, RoundingMode.DOWN);

        System.out.println("HALF_UP: " + comercial); // 10.56
        System.out.println("DOWN:    " + truncado);  // 10.55

        // 3. Armadilha: chamar setScale sem RoundingMode quando há sobra decimal
        // BigDecimal erro = valorBruto.setScale(2); // Lança ArithmeticException!

        // 4. Regra de ouro: calcular com precisão total e arredondar só no final
        BigDecimal principal = new BigDecimal("1000.00");
        BigDecimal taxaDiaria = new BigDecimal("0.0003333");
        BigDecimal jurosAcumulados = principal.multiply(taxaDiaria).multiply(new BigDecimal("30"));

        BigDecimal valorFinalFatura = jurosAcumulados.setScale(2, RoundingMode.HALF_UP);
        System.out.println("Juros finais: " + valorFinalFatura); // 10.00
    }
}
```

> **Ideia-chave:** Sempre informe a escala e o **`RoundingMode`** juntos no `.setScale(casas, modo)` para evitar `ArithmeticException`, e aplique o arredondamento **apenas no momento final** determinado pela regra de negócio — nunca no meio das contas.


## `equals`, `compareTo` e `divide`

- **`.equals()` compara valor e escala:** No `BigDecimal`, o método `.equals()` só retorna `true` se o número **e** a quantidade de casas decimais (*escala*) forem idênticos. Por isso, `new BigDecimal("10.0").equals(new BigDecimal("10.00"))` retorna **`false`** — o primeiro tem escala `1` e o segundo tem escala `2`.
- **`.compareTo()` compara apenas o valor numérico:** Ignora a quantidade de zeros à direita (escala) e avalia exclusivamente a grandeza matemática. Para o `.compareTo()`, `10.0` e `10.00` são iguais. *(É sempre a forma correta de comparar valores monetários).*
- **O retorno de `a.compareTo(b)` (negativo, zero ou positivo):** Em vez de `true` ou `false`, o método devolve um número inteiro indicando a ordem entre os valores:
  - **Negativo (`-1`):** `a` é **menor** que `b`.
  - **Zero (`0`):** `a` e `b` possuem o **mesmo valor numérico**.
  - **Positivo (`1`):** `a` é **maior** que `b`.
- **`.divide()` sem escala lança `ArithmeticException`:** Como o `BigDecimal` não aceita aproximações silenciosas, dividir dois números cujo resultado seja uma dízima infinita (como `10 / 3 = 3.333333...`) sem informar quantas casas decimais manter e como arredondar dispara **`ArithmeticException` (`Non-terminating decimal expansion`)**. Sempre passe a escala e o `RoundingMode` na divisão.

```java
import java.math.BigDecimal;
import java.math.RoundingMode;

public class ComparacaoEDivisaoBigDecimal {
    public static void main(String[] args) {
        BigDecimal v1 = new BigDecimal("10.0");
        BigDecimal v2 = new BigDecimal("10.00");
        BigDecimal v3 = new BigDecimal("25.00");

        // 1. equals() exige mesma escala (10.0 != 10.00)
        System.out.println(v1.equals(v2));          // false (armadilha!)

        // 2. compareTo() compara apenas o valor numérico
        System.out.println(v1.compareTo(v2) == 0);  // true (mesmo valor: 10)
        System.out.println(v1.compareTo(v3));       // -1 (v1 é menor que v3)
        System.out.println(v3.compareTo(v1));       // 1  (v3 é maior que v1)

        // 3. divide() sem escala/arredondamento falha em dízimas periódicas
        BigDecimal dez = new BigDecimal("10.00");
        BigDecimal tres = new BigDecimal("3");

        // BigDecimal erro = dez.divide(tres); // Lança ArithmeticException!
        BigDecimal parcela = dez.divide(tres, 2, RoundingMode.HALF_UP);
        System.out.println("Parcela: " + parcela);  // 3.33
    }
}
```

> **Ideia-chave:** Nunca use `.equals()` para comparar dinheiro no `BigDecimal` (pois `10.0` difere de `10.00`) — use sempre **`.compareTo(...) == 0`**, e nunca chame **`.divide()`** sem declarar a escala e o **`RoundingMode`**.


## Escolha do Tipo para um Valor Numérico

```mermaid
flowchart TD
    Q1["O valor representa dinheiro\nou exige exatidão decimal?"]
    Q2["O número tem casas decimais\ncomo peso, média ou temperatura?"]
    Q3["O valor pode ultrapassar\n2,1 bilhões?"]

    R1["Use BigDecimal\nSempre com String e RoundingMode"]
    R2["Use double\nAproximação rápida IEEE 754"]
    R3["Use long\nSufixo L - até 9,2 quintilhões"]
    R4["Use int\nPadrão para inteiros comuns"]

    Q1 -->|Sim| R1
    Q1 -->|Não| Q2
    Q2 -->|Sim| R2
    Q2 -->|Não| Q3
    Q3 -->|Sim| R3
    Q3 -->|Não| R4

    style R1 fill:#14532d,stroke:#22c55e,color:#fff
    style R2 fill:#1e293b,stroke:#3b82f6,color:#fff
    style R3 fill:#27272a,stroke:#f59e0b,color:#fff
    style R4 fill:#334155,stroke:#60a5fa,color:#fff
```

- **Passo 1 — Envolve dinheiro ou regra contábil?** Escolha **`BigDecimal`** imediatamente (nunca `double`).
- **Passo 2 — Possui casas decimais sem exigir exatidão financeira?** Escolha **`double`** (medidas físicas, notas, estatísticas).
- **Passo 3 — É um número inteiro que pode passar de ~2,1 bilhões?** Escolha **`long`** (IDs de banco de dados, timestamps, grandes volumes).
- **Passo 4 — É um inteiro dentro do limite comum?** Escolha **`int`** (idades, quantidades, contadores).

> **Ideia-chave:** Antes de declarar uma variável numérica, faça três perguntas nesta ordem: **é dinheiro?** (`BigDecimal`), **tem vírgula?** (`double`) e **passa de 2 bilhões?** (`long` ou `int`).

## Cadastro do Cliente: Datas e a Escolha do Tipo

- **Data de nascimento é `LocalDate` (a idade se calcula):** Nunca guarde a idade como um `int` fixo no banco de dados ou na classe, pois esse número envelhece e fica errado todo ano. Armazene a **data de nascimento** com `java.time.LocalDate` e calcule a idade dinamicamente no momento em que ela for consultada.
- **Cada dado pede o tipo que reflete sua natureza:** Escolher o tipo certo evita bugs silenciosos e deixa as regras de negócio claras no código:
  - **`CPF`, `CEP` e `Telefone` → `String`:** Apesar de compostos por dígitos, não são números para fazer contas — podem começar com zero (`"012..."`) e possuem formatação.
  - **`dataNascimento` → `LocalDate`:** Representa apenas dia, mês e ano (`1998-05-20`), sem horário ou fuso.
  - **`limiteCredito` → `BigDecimal`:** Valor monetário que exige precisão nos centavos.
  - **`quantidadeDependentes` → `int`:** Número inteiro pequeno usado para contagem.

```java
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.Period;

public class CadastroCliente {
    public static void main(String[] args) {
        String cpf = "04512398700"; // String preserva o zero à esquerda
        LocalDate dataNascimento = LocalDate.of(2000, 5, 15);
        BigDecimal limiteCredito = new BigDecimal("2500.00");

        // Idade calculada dinamicamente a partir da data atual
        int idadeAtual = Period.between(dataNascimento, LocalDate.now()).getYears();

        System.out.println("CPF: " + cpf);
        System.out.println("Idade calculada: " + idadeAtual + " anos");
        System.out.println("Limite: R$ " + limiteCredito);
    }
}
```

> **Ideia-chave:** Não armazene dados derivados que mudam com o tempo (como idade) nem trate documentos como números — use **`LocalDate`** para datas, **`String`** para identificadores e **`BigDecimal`** para valores financeiros.

## Arquitetura: O Tipo do Dinheiro e Seus Trade-offs

- **Camadas (`dominio_contas`):** O tipo escolhido para representar dinheiro não é apenas um detalhe técnico — ele define como a regra de negócio funciona dentro da camada de domínio (`dominio_contas`), protegendo o saldo, os juros e as tarifas da conta contra inconsistências desde a raiz.
- **Atributos de qualidade (corretude e conformidade):** Na arquitetura de software, escolhas técnicas existem para garantir atributos críticos do negócio: a **corretude do centavo** (nenhum valor perdido ou inventado) e a **conformidade regulatória** (garantir que o cálculo nunca ultrapasse o teto legal de juros).
- **Ambiente padronizado (`JDK 21` igual em todas as máquinas):** Manter exatamente a mesma versão da plataforma (**JDK 21**) nas máquinas de desenvolvimento, nos testes automatizados e nos servidores de produção elimina diferenças de comportamento entre ambientes.
- **Trade-off (`double` vs. `BigDecimal`):** Toda decisão de arquitetura envolve avaliar o que se ganha e o que se abre mão:
  - **`double`:** Traz **simplicidade** de código (operadores diretos `+`, `-`, `*`) e alta velocidade, mas sacrifica a exatidão decimal.
  - **`BigDecimal`:** Exige escrita mais verbosa (`.add()`, `.multiply()`, `.setScale()`) e um pouco mais de memória, mas entrega **exatidão absoluta** — no domínio financeiro, a corretude sempre vence a simplicidade.
- **Evolução consistente entre canais:** Quando o modelo de domínio centraliza o tipo exato e as regras de arredondamento em um único lugar, o **extrato**, o sistema de **cobrança** e o **aplicativo** aplicam exatamente a mesma regra e evoluem juntos sem divergência de valores.

> **Ideia-chave:** Escolher `BigDecimal` no domínio (`dominio_contas`) é uma decisão arquitetural: aceita-se um pouco mais de verbosidade no código em troca de **corretude nos centavos**, **conformidade com o teto de juros** e **consistência** entre aplicativo, cobrança e extrato.

## Escolha de Tipo de Dinheiro e Trade-offs

- **`double` (Simples e rápido, mas perigoso):** Usa operadores matemáticos diretos (`+`, `-`, `*`) e executa em altíssima velocidade no processador, porém trabalha com aproximação binária (IEEE 754) e **erra centavos em silêncio**. Nunca deve ser usado para dinheiro.
- **`BigDecimal` (Exato e seguro — o padrão de mercado):** Armazena o número decimal exato na base 10 e obriga a declarar explicitamente a escala e o critério de arredondamento (`RoundingMode`). Traz legibilidade e segurança jurídica/contábil para regras financeiras.
- **Centavos em `long` (Velocidade máxima sem objetos):** Converte o valor monetário para a menor unidade inteira da moeda (ex.: `R$ 19,90` vira `1990L`). Evita os erros de ponto flutuante do `double` usando apenas matemática inteira nativa na CPU, sem alocar objetos na memória — mas transfere para a equipe a responsabilidade de controlar escalas, arredondamentos e risco de *overflow*.

## `BigDecimal` é o padrão; centavos em `long` aparecem onde cada microssegundo e cada objeto contam

Na grande maioria dos sistemas corporativos e bancários, o **`BigDecimal`** é a escolha certa porque prioriza clareza e segurança. Já a estratégia de guardar **centavos em `long`** entra em cena em arquiteturas de altíssima vazão e baixíssima latência, onde criar milhares de objetos por segundo pressionaria o *Garbage Collector*.

| Critério | `BigDecimal` | Centavos em `long` |
| :--- | :--- | :--- |
| **Como guardar** | Objeto imutável criado a partir de `String`: `new BigDecimal("19.90")`. | Número inteiro primitivo na menor unidade: `long valor = 1990L;` (`R$ 19,90`). |
| **Divisão e percentual** | Suporte nativo e seguro com escala e regra explícita: `.divide(divisor, 2, RoundingMode.HALF_UP)`. | Exige cálculo manual com inteiros (multiplicar antes de dividir, tratar restos e implementar arredondamento na mão). |
| **Custo (CPU e memória)** | Mais alto: aloca objetos na memória (*Heap*), gera trabalho para o *Garbage Collector* e é mais lento. | Mínimo: ocupa apenas 8 bytes, zero alocação de objetos e roda em nanossegundos direto na CPU. |
| **Limite** | Praticamente ilimitado (restrito apenas à memória RAM disponível). | Até `9.223.372.036.854.775.807` centavos (~R$ 92 quatrilhões), mas exige cuidado com *overflow* em multiplicações. |
| **Onde aparece** | Padrão em bancos, *fintechs*, ERPs, APIs, e-commerce e colunas `DECIMAL`/`NUMERIC` no banco de dados. | Bolsas de valores (*High-Frequency Trading*), autorizadores de cartão em tempo real, maquininhas (POS) e *gateways* críticos. |

```java
import java.math.BigDecimal;
import java.math.RoundingMode;

public class ComparacaoDinheiro {
    public static void main(String[] args) {
        // 1. Abordagem Padrão: BigDecimal (clara, segura e autoexplicativa)
        BigDecimal preco = new BigDecimal("19.90");
        BigDecimal desconto10PorCento = preco.multiply(new BigDecimal("0.10"))
                                             .setScale(2, RoundingMode.HALF_UP);
        System.out.println("Desconto BigDecimal: R$ " + desconto10PorCento); // 1.99

        // 2. Abordagem de Baixa Latência: Centavos em long (sem alocar objetos)
        long precoCentavos = 1990L; // R$ 19,90
        // Multiplica primeiro e soma metade do divisor (50) para arredondar HALF_UP
        long descontoCentavos = (precoCentavos * 10 + 50) / 100;
        System.out.println("Desconto em centavos: " + descontoCentavos + " centavos"); // 199
    }
}
```

> **Ideia-chave:** Comece sempre com **`BigDecimal`** para garantir legibilidade, arredondamento seguro e baixa chance de erro; só migre para **centavos em `long`** quando métricas reais provarem que a alocação de objetos é um gargalo de desempenho.

## O Java 8 tem 8 modos de arredondamento, e só modos `HALF` olham se o descarte passou da metade

O `enum` **`java.math.RoundingMode`** (consolidado desde o Java 5/8 e mantido no Java 21) oferece exatamente **8 modos de arredondamento**. A diferença fundamental entre eles está em **como tratam a fração descartada**:

- **Modos direcionais (`UP`, `DOWN`, `CEILING`, `FLOOR`):** **Não olham** se o dígito descartado passou de `5` (`0,5`). Havendo qualquer casa diferente de zero, eles sempre empurram o número na direção definida (para longe do zero, para o zero, para $+\infty$ ou para $-\infty$).
- **Modos `HALF` (`HALF_UP`, `HALF_DOWN`, `HALF_EVEN`):** São os únicos que **olham para a metade (`0,5`)** — arredondam para o vizinho mais próximo e aplicam uma regra de desempate apenas quando a parte descartada é exatamente `5`.
- **Modo estrito (`UNNECESSARY`):** Não arredonda; exige que o número já seja exato na escala pedida e lança `ArithmeticException` se houver qualquer resto diferente de zero.

| Modo (`RoundingMode`) | Regra de funcionamento | `2.1` | `2.5` | `-2.1` | `-2.5` |
| :--- | :--- | :---: | :---: | :---: | :---: |
| **`UP`** | Afasta sempre do **zero** (qualquer resto aumenta a magnitude). | `3` | `3` | `-3` | `-3` |
| **`DOWN`** | Aproxima sempre do **zero** (trunca / corta o resto sem arredondar). | `2` | `2` | `-2` | `-2` |
| **`CEILING`** | Arredonda em direção ao **infinito positivo** ($+\infty$). | `3` | `3` | `-2` | `-2` |
| **`FLOOR`** | Arredonda em direção ao **infinito negativo** ($-\infty$). | `2` | `2` | `-3` | `-3` |
| **`HALF_UP`** | Vizinho mais próximo; na **metade (`5`)**, afasta do zero (padrão comercial). | `2` | `3` | `-2` | `-3` |
| **`HALF_DOWN`** | Vizinho mais próximo; na **metade (`5`)**, aproxima do zero (só sobe se passar de `5`). | `2` | `2` | `-2` | `-2` |
| **`HALF_EVEN`** | Vizinho mais próximo; na **metade (`5`)**, escolhe o vizinho **par** (padrão bancário). | `2` | `2` | `-2` | `-2` |
| **`UNNECESSARY`** | Exige resultado exato; lança **`ArithmeticException`** se precisar descartar algo. | *Erro* | *Erro* | *Erro* | *Erro* |

*(Nota sobre `HALF_EVEN`: para `2.5` o vizinho par é `2`, mas para `3.5` o vizinho par é `4` — alternando entre cima e baixo para equilibrar somas em grandes volumes financeiros).*

```java
import java.math.BigDecimal;
import java.math.RoundingMode;

public class OitoModosArredondamento {
    public static void main(String[] args) {
        BigDecimal doisEUm = new BigDecimal("2.1");
        BigDecimal doisEMeio = new BigDecimal("2.5");
        BigDecimal tresEMeio = new BigDecimal("3.5");

        // 1. Direcionais: ignoram a metade e olham apenas a direção
        System.out.println("UP (2.1):        " + doisEUm.setScale(0, RoundingMode.UP));         // 3
        System.out.println("DOWN (2.5):      " + doisEMeio.setScale(0, RoundingMode.DOWN));     // 2

        // 2. Modos HALF: olham se passou da metade (0.5) e aplicam critério no empate
        System.out.println("HALF_UP (2.5):   " + doisEMeio.setScale(0, RoundingMode.HALF_UP));  // 3
        System.out.println("HALF_DOWN (2.5): " + doisEMeio.setScale(0, RoundingMode.HALF_DOWN));// 2
        System.out.println("HALF_EVEN (2.5): " + doisEMeio.setScale(0, RoundingMode.HALF_EVEN));// 2 (par)
        System.out.println("HALF_EVEN (3.5): " + tresEMeio.setScale(0, RoundingMode.HALF_EVEN));// 4 (par)

        // 3. Estrito: só aceita se não houver nada para arredondar
        BigDecimal exato = new BigDecimal("2.00");
        System.out.println("UNNECESSARY:     " + exato.setScale(0, RoundingMode.UNNECESSARY)); // 2
    }
}
```

> **Ideia-chave:** Apenas os três modos **`HALF_*`** (`HALF_UP`, `HALF_DOWN` e `HALF_EVEN`) avaliam se o descarte passou da metade (`0,5`) — os demais ou empurram o número sempre na mesma direção (`UP`, `DOWN`, `CEILING`, `FLOOR`) ou exigem exatidão absoluta (`UNNECESSARY`).

## No Brasil, vale a ABNT NBR 5891; na conversão para euro, a lei manda `HALF_UP`

Arredondamento não é apenas uma escolha matemática — em muitos contextos, ele é **definido por norma técnica ou por lei**, e usar o modo errado gera divergência fiscal, contábil ou contratual:

- **Brasil (ABNT NBR 5891):** É a norma brasileira oficial para arredondamento na numeração decimal. Quando o dígito a ser descartado for exatamente **`5`** (seguido apenas de zeros), observa-se o algarismo anterior: se for **ímpar**, arredonda para cima; se for **par**, mantém como está — regra equivalente ao **`RoundingMode.HALF_EVEN`**.
- **União Europeia (Conversão para o Euro — Regulamento CE n.º 1103/97):** A legislação europeia que rege a conversão de moedas para o euro determina expressamente que, quando o cálculo resultar exatamente na metade de um centavo (**`5`**), o valor deve ser arredondado **sempre para cima** — regra equivalente ao **`RoundingMode.HALF_UP`**.

| Onde | Regra | Modo em Java |
| :--- | :--- | :--- |
| **Brasil (ABNT NBR 5891)** | Na metade exata (`5`), arredonda para o **vizinho par** mais próximo (sobe se o dígito anterior for ímpar; mantém se for par). | `RoundingMode.HALF_EVEN` |
| **Zona do Euro (Lei de Conversão — Reg. CE 1103/97)** | Arredonda para o centavo mais próximo; se o resultado ficar exatamente na **metade (`5`)**, arredonda **para cima**. | `RoundingMode.HALF_UP` |

> **Ideia-chave:** Antes de escrever `.setScale(...)`, confira qual norma rege o domínio do sistema — no Brasil a **ABNT NBR 5891** pede **`HALF_EVEN`**, enquanto a legislação de **conversão para o euro** exige **`HALF_UP`**.


## Como a IA entra a partir desta semana
- Nivel 2: a IA ajuda a entender, não entregar a solução
- A etapa manual vem sempre antes
- Planejar: hipoteses de onde o proprio codigo pode errar
- monitorar: classificar cada resposta da IA
- refletir: reescrever a regra com as suas palavras
## Questões e Exercícios da Aula
- **Pergunta:** Por que `double resultado = 7 / 2;` resulta em `3.0` e não `3.5`?
  - *Resposta:* Porque `7` e `2` são literais inteiros (`int`); o Java executa primeiro a divisão inteira (truncando o `.5` e gerando `3`) para só depois atribuir o valor à variável `double` (`3.0`).
- **Pergunta:** Por que comparar dois `Integer` com <code>&#61;&#61;</code> funciona nos testes com o valor `100`, mas falha em produção com o valor `200`?
  - *Resposta:* Porque a JVM faz cache de objetos `Integer` entre `-128` e `127` (reutilizando a mesma referência). Acima de `127`, cria objetos separados na memória, fazendo <code>&#61;&#61;</code> retornar `false`.

## Casos Reais / Exemplos Citados
- **Núcleos bancários (*Core Banking*):** Sistemas financeiros que rodam há décadas na JVM aproveitando a retrocompatibilidade (arquivos `.class` do Java 8 rodando em JVMs 21/25) e pausas menores que 1 ms com o *Garbage Collector* **ZGC**.
- **Bug de precisão financeira com `double`:** Soma `0.1 + 0.2` resultando em `0.30000000000000004` pela limitação dos 52 bits da mantissa no padrão IEEE 754 e o caso real de divergência de centavos nos juros entre app e extrato.