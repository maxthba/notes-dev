---
tags:
  - aula
  - java
date: 2026-12-10
modulo: Java
title: "Aula · 10/12/2026 — Estruturas de Decisão, Laços de Repetição e Depuração"
description: "Como controlar o fluxo de execução em Java com expressões booleanas, condicionais (if/else, ternário e switch moderno) e laços (for, while, do-while, for-each), como investigar falhas com o depurador da IDE e como organizar o código em métodos."
---

# Aula · 10/12/2026 — Estruturas de Decisão, Laços de Repetição e Depuração

> **Resumo do dia:** Como controlar o fluxo de execução em Java com expressões booleanas, condicionais (`if/else`, ternário e `switch` moderno) e laços (`for`, `while`, `do-while`, `for-each`), como investigar falhas com o depurador da IDE e como organizar o código em métodos.

## Matérias abordadas hoje
- [[Java - Expressões Booleanas e Operadores Lógicos]]
- [[Java - Estruturas Condicionais e switch]]
- [[Java - Laços de Repetição]]
- [[Java - Depurador da IDE]]
- [[Java - Métodos, Escopo e Sobrecarga]]

## O mesmo programa em Java 8 e em Java 21

Embora um código escrito em Java 8 continue rodando perfeitamente em uma JVM 21, o estilo de escrita evoluiu para reduzir repetição (*boilerplate*) e eliminar armadilhas comuns de sintaxe:

| Critério | Estilo Java 8 (2014) | Estilo Java 21 (2023) |
| :--- | :--- | :--- |
| **Escolher valor por caso** | `switch` clássico como instrução (`case X: ... break;`), declarando uma variável externa antes do bloco. | *Switch Expression* com seta (`case X ->`), devolvendo o valor diretamente para a variável. |
| **Declarar variável local** | Tipo explícito obrigatório nos dois lados (ex.: `BigDecimal valor = new BigDecimal("100.00");`). | Inferência local com **`var`** quando o tipo já fica óbvio à direita (`var valor = new BigDecimal("100.00");`). |
| **Rodar um arquivo único** | Sempre duas etapas no terminal: compilar (`javac Programa.java`) e depois executar (`java Programa`). | Execução direta em memória com **`java Programa.java`** (disponível desde o Java 11). |
| **Esquecer um `break`** | Provoca ***fall-through* silencioso**: o código invade e executa todos os casos abaixo. | **Impossível na sintaxe com `->`**: cada seta isola seu próprio bloco e sai automaticamente. |

### Estilo Java 8 (Clássico)

```java
import java.math.BigDecimal;
import java.math.RoundingMode;

public class CalculoTarifaJava8 {
    public static void main(String[] args) {
        String plano = "OURO";
        BigDecimal valorBase = new BigDecimal("250.00");
        BigDecimal percentualTaxa;

        // 1. Variável precisa ser declarada antes; cada caso exige 'break' manual
        switch (plano) {
            case "BASICO":
                percentualTaxa = new BigDecimal("0.05");
                break; // Se esquecer este break, cai no OURO em silêncio!
            case "OURO":
                percentualTaxa = new BigDecimal("0.02");
                break;
            default:
                percentualTaxa = new BigDecimal("0.10");
                break;
        }

        BigDecimal tarifaFinal = valorBase.multiply(percentualTaxa)
                                          .setScale(2, RoundingMode.HALF_EVEN);

        System.out.println("Tarifa (Java 8): R$ " + tarifaFinal);
    }
}
```
*(Terminal no Java 8: `javac CalculoTarifaJava8.java` e depois `java CalculoTarifaJava8`)*

### Estilo Java 21 (Moderno)

```java
import java.math.BigDecimal;
import java.math.RoundingMode;

public class CalculoTarifaJava21 {
    public static void main(String[] args) {
        var plano = "OURO";                         // Inferência de tipo estático (String)
        var valorBase = new BigDecimal("250.00");   // Inferência de tipo estático (BigDecimal)

        // Switch Expression com seta (->): devolve o valor direto, sem break e sem fall-through
        var percentualTaxa = switch (plano) {
            case "BASICO" -> new BigDecimal("0.05");
            case "OURO"   -> new BigDecimal("0.02");
            default       -> new BigDecimal("0.10");
        };

        var tarifaFinal = valorBase.multiply(percentualTaxa)
                                   .setScale(2, RoundingMode.HALF_EVEN);

        System.out.println("Tarifa (Java 21): R$ " + tarifaFinal);
    }
}
```
*(Terminal no Java 21: `java CalculoTarifaJava21.java`)*

> **Ideia-chave:** O Java 21 mantém toda a segurança de tipos e compatibilidade do Java 8, mas troca declarações repetitivas e o perigoso `switch` com `break` por **`var`**, **setas (`->`)** e **execução direta**.

## Questões e Exercícios da Aula

### Perguntas de Revisão
- **Pergunta:** Por que `if (nome != null && nome.length() > 3)` é seguro quando `nome` é `null`, mas inverter a ordem lança `NullPointerException`?
  - *Resposta:* Porque o operador `&&` usa curto-circuito: quando o lado esquerdo (`nome != null`) avalia para `false`, a JVM nem executa o lado direito (`nome.length() > 3`).
- **Pergunta:** Qual a vantagem de usar uma *Switch Expression* sobre um `enum` **sem** o bloco `default`?
  - *Resposta:* O compilador verifica exaustividade; se um novo valor for adicionado ao `enum` no futuro e esquecido no `switch`, o código falha na compilação antes de chegar em produção.
- **Pergunta:** Qual a diferença prática entre `while` e `do-while`?
  - *Resposta:* O `while` testa a condição antes de executar (pode rodar `0` vezes), enquanto o `do-while` executa o bloco primeiro e testa a condição só no final (garante pelo menos `1` execução).

### Desafio: Tabela-Verdade
Considere os seguintes valores iniciais:
- **`a = true`**
- **`b = false`**
- **`c = true`**

Antes de testar no **JShell** ou na IDE, preencha manualmente a coluna **Sua Previsão** aplicando a precedência (`!` primeiro, depois `&&`, depois `||`) e o curto-circuito:

| # | Expressão Booleana | Passo a passo lógico | Sua Previsão | Resultado |
| :---: | :--- | :--- | :---: | :---: |
| **1** | `a && b` | `true && false` | `[   ]` | `false` |
| **2** | `a \|\| b` | `true \|\| false` | `[   ]` | `true` |
| **3** | `!b` | `!false` | `[   ]` | `true` |
| **4** | `!a \|\| b` | `false \|\| false` | `[   ]` | `false` |
| **5** | `a && !b` | `true && true` | `[   ]` | `true` |
| **6** | `(a && b) \|\| c` | `false \|\| true` | `[   ]` | `true` |
| **7** | `a && (b \|\| !c)` | `true && (false \|\| false)` | `[   ]` | `false` |
| **8** | `!(a \|\| b) && c` | `!(true) && true` | `[   ]` | `false` |

> **Ideia-chave:** Na precedência dos operadores lógicos em Java, o **`!`** é avaliado primeiro, seguido pelo **`&&`** e por último pelo **`||`** — na dúvida, use parênteses para deixar a intenção explícita.

---

## Casos Reais / Exemplos Citados
- **Bug *"goto fail"* da Apple (2014 — CVE-2014-1266):** Falha grave na validação de certificados SSL/TLS causada por um bloco `if` sem chaves `{ }` com duas linhas identadas abaixo dele, fazendo a segunda instrução executar incondicionalmente e anular a verificação de segurança. Ver [[Java - Estruturas Condicionais e switch]].
- **Evolução de planos/pacotes em bancos (`enum` + `switch`):** Uso da checagem de exaustividade do compilador Java para impedir que novos produtos financeiros sejam lançados sem regra de tarifa ou limite definida.
