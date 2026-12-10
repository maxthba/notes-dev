---
tags:
  - materia
  - dev
  - java
  - java/sintaxe
  - compilacao
  - boas-praticas
aula_origem: "[[2026-12-09 - Introdução Java]]"
status:
---
---
title: "Estrutura Básica, Compilação e Convenções em Java"
date: 2026-12-09
tags:
  - materia/java
  - java/sintaxe
  - compilacao
  - boas-praticas
---

# Estrutura Básica, Compilação e Convenções em Java

> **Aula de origem:** [[Aula - 2026-12-09 - Introdução ao Java]]  
> **Pré-requisito:** [[Ecossistema Java, JVM, JDK e Versões LTS]]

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