---
tags:
  - materia
  - java
  - java/operadores
modulo: Java
aula_origem: "[[2026-12-10 - Estruturas de Decisão, Laços de Repetição e Depuração]]"
date: 2026-12-10
status: aprendendo
description: "Expressões booleanas, operadores relacionais e os operadores lógicos &&, || e ! em Java."
---

# Java - Expressões Booleanas e Operadores Lógicos

> **Material de estudo · 10/12/2026**

## Expressões Booleanas

- **O que é uma expressão booleana:** É qualquer expressão ou pergunta lógica cuja avaliação resulta obrigatoriamente em apenas um de dois valores do tipo **`boolean`**: **`true`** (verdadeiro) ou **`false`** (falso).
- **Onde aparece:** É o motor por trás de toda tomada de decisão (`if`, `switch` com *guards*, operador ternário) e de toda repetição (`while`, `for`) em um programa.
- **Exemplos diretos:** `idade >= 18`, `saldo.compareTo(BigDecimal.ZERO) > 0` ou `ativo && !bloqueado`.

> **Ideia-chave:** Toda decisão em Java se reduz a uma **expressão booleana** que responde `true` ou `false` — o programa não "interpreta intenções", apenas avalia condições lógicas.

## Operadores Relacionais

Os **operadores relacionais** comparam dois valores e devolvem sempre um resultado `boolean` (`true` ou `false`).

| Operador | Significado | Exemplo | Resultado |
| :---: | :--- | :--- | :---: |
| <code>&#61;&#61;</code> | Igual a | `10 == 10` | `true` |
| <code>!&#61;</code> | Diferente de | `10 != 5` | `true` |
| <code>&lt;</code> | Menor que | `7 < 3` | `false` |
| <code>&lt;&#61;</code> | Menor ou igual a | `5 <= 5` | `true` |
| <code>&gt;</code> | Maior que | `8 > 12` | `false` |
| <code>&gt;&#61;</code> | Maior ou igual a | `18 >= 18` | `true` |

- **Atenção aos tipos:** Use operadores relacionais diretamente para **tipos primitivos** (`int`, `long`, `double`, `char`). Para comparar objetos como `String`, `Integer` ou `BigDecimal`, use `.equals()` ou `.compareTo()`.

> **Ideia-chave:** Operadores relacionais comparam grandezas primitivas e produzem um `boolean` (`true` ou `false`) — nunca confunda atribuição (`=`) com comparação de igualdade (<code>&#61;&#61;</code>).

## Operadores Lógicos

Os **operadores lógicos** combinam ou invertem expressões booleanas para formar regras de negócio mais completas.

| Operador | Nome | Regra de funcionamento | Exemplo |
| :---: | :--- | :--- | :--- |
| **`&&`** | **E** (*AND*) | Só retorna `true` se **ambos** os lados forem `true`. | `temSaldo && contaAtiva` |
| **`\|\|`** | **OU** (*OR*) | Retorna `true` se **pelo menos um** dos lados for `true`. | `ehAdmin \|\| ehGerente` |
| **`!`** | **NÃO** (*NOT*) | Inverte o valor lógico (`!true` vira `false`; `!false` vira `true`). | `!clienteBloqueado` |

> **Ideia-chave:** Use **`&&`** quando todas as exigências precisarem ser atendidas ao mesmo tempo, **`||`** quando bastar uma alternativa válida e **`!`** para negar uma condição.

## Características dos Operadores Lógicos `&&` e `||` (Curto-Circuito)

Os operadores `&&` e `||` em Java trabalham com **avaliação em curto-circuito (*short-circuit*)**: a JVM para de avaliar a expressão assim que o resultado final já estiver garantido.

- **No `&&` (*AND*):** Se o lado esquerdo for **`false`**, o resultado inteiro já será `false` — portanto, **o lado direito nem é avaliado**.
- **No `||` (*OR*):** Se o lado esquerdo for **`true`**, o resultado inteiro já será `true` — portanto, **o lado direito nem é avaliado**.
- **A ordem das condições importa:** Como a leitura acontece sempre da esquerda para a direita, verificações de segurança (como checar se um objeto não é `null` ou se um índice está dentro do limite) devem vir **sempre à esquerda**.

```java
public class CurtoCircuitoExemplo {
    public static void main(String[] args) {
        String nome = null;

        // ERRADO: tenta chamar .length() antes de verificar null → lança NullPointerException!
        // if (nome.length() > 3 && nome != null) { ... }

        // CORRETO: como 'nome != null' é false, o curto-circuito impede o lado direito de rodar
        if (nome != null && nome.length() > 3) {
            System.out.println("Nome válido: " + nome);
        } else {
            System.out.println("Nome nulo ou muito curto.");
        }
    }
}
```

> **Ideia-chave:** Coloque sempre a validação de segurança (`objeto != null`) **à esquerda** no `&&` — o curto-circuito impede que a JVM execute o lado direito e evita `NullPointerException`.

## Perguntas de Revisão
- **Por que `if (nome != null && nome.length() > 3)` é seguro quando `nome` é `null`, mas inverter a ordem lança `NullPointerException`?** Porque o `&&` usa curto-circuito: se o lado esquerdo é `false`, o lado direito nem é executado.
- **Qual a ordem de precedência entre `!`, `&&` e `||`?** Primeiro `!`, depois `&&`, por último `||`. Na dúvida, use parênteses.
