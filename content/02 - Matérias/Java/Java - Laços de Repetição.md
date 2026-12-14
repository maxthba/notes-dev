---
tags:
  - materia
  - java
  - java/lacos
modulo: Java
aula_origem: "[[2026-12-10 - Estruturas de Decisão, Laços de Repetição e Depuração]]"
date: 2026-12-10
status: aprendendo
description: "for, while, do-while e for-each, quando usar cada um, e break e continue."
---

# Java - Laços de Repetição

> **Material de estudo · 10/12/2026**

## Para que servem os laços

- **Repetição controlada:** Laços (*loops*) servem para repetir automaticamente um bloco de instruções **enquanto uma condição booleana permanecer `true`**, evitando copiar e colar o mesmo código dezenas ou milhares de vezes.

### `for` como contador

- **Quando usar:** Ideal quando você sabe **quantas vezes** quer repetir ou precisa controlar um índice numérico passo a passo.
- **As três partes do cabeçalho:** `for (inicialização; condição; atualização)`
  1. **Inicialização (`int i = 0`):** Executada apenas uma vez antes de o laço começar.
  2. **Condição (`i < 5`):** Testada **antes** de cada volta; se for `true`, entra no bloco; se for `false`, encerra o laço.
  3. **Atualização (`i++`):** Executada ao final de cada volta para avançar o contador.

```mermaid
flowchart TD
    A["1. Inicialização\nint i = 0"] --> B{"2. Condição\ni menor que 5?"}
    B -->|Sim| C["Executa bloco do laço"]
    C --> D["3. Atualização\ni++"]
    D --> B
    B -->|Não| E["Sai do laço"]
```

```java
public class LacoForContador {
    public static void main(String[] args) {
        // Imprime as parcelas de 1 a 3
        for (int parcela = 1; parcela <= 3; parcela++) {
            System.out.println("Gerando parcela " + parcela + " de 3");
        }
    }
}
```

> **Ideia-chave:** Use o **`for` tradicional** quando a repetição depender de uma contagem numérica com início, condição de parada e passo bem definidos.

### `while` e `do-while`

- **`while` (Testa antes de executar):** Verifica a condição no início. Se ela já começar `false`, o bloco **não executa nenhuma vez** (`0` ou mais vezes). Ideal quando não sabemos quantas repetições serão necessárias (ex.: ler dados até chegar ao fim).
- **`do-while` (Executa antes, testa depois):** Garante que o bloco seja executado **pelo menos uma vez** antes de avaliar a condição ao final (termina obrigatoriamente com ponto e vírgula `;`). Ideal para menus interativos ou validação de entrada do usuário.

```mermaid
flowchart LR
    subgraph WHILE["while - testa antes"]
        W1{"Condição?"} -->|true| W2["Executa bloco"]
        W2 --> W1
        W1 -->|false| W3["Fim"]
    end

    subgraph DOWHILE["do-while - executa antes"]
        D1["Executa bloco"] --> D2{"Condição?"}
        D2 -->|true| D1
        D2 -->|false| D3["Fim"]
    end
```

```java
public class LacosWhile {
    public static void main(String[] args) {
        // 1. while: pode rodar 0 vezes se a condição já iniciar false
        int tentativas = 3;
        while (tentativas > 0) {
            System.out.println("Tentativas restantes: " + tentativas);
            tentativas--;
        }

        // 2. do-while: executa pelo menos 1 vez antes de checar a condição
        int numero;
        do {
            numero = 10; // Simula leitura de entrada
            System.out.println("Processando valor: " + numero);
        } while (numero < 5); // Condição false, mas já executou 1 vez!
    }
}
```

> **Ideia-chave:** Use **`while`** quando a repetição puder ocorrer zero vezes e **`do-while`** quando a ação precisar acontecer **pelo menos uma vez** antes do teste.

### `for-each` para percorrer dados

- **Para que serve:** O *Enhanced For* (`for (Tipo item : colecao)`) percorre todos os elementos de um *array* ou lista (`List`) do início ao fim **sem precisar criar variável de índice (`i`)**.
- **Vantagens:** Código mais limpo, legível e completamente imune a erros de índice fora dos limites.

```java
import java.util.List;

public class LacoForEach {
    public static void main(String[] args) {
        List<String> clientes = List.of("Ana", "Bruno", "Carla");

        for (String cliente : clientes) {
            System.out.println("Enviando fatura para: " + cliente);
        }
    }
}
```

> **Ideia-chave:** Sempre que precisar percorrer todos os itens de uma lista ou *array* sem precisar do número do índice, prefira o **`for-each`**.

### `break` e `continue`

- **`break`:** Interrompe e **sai imediatamente** do laço inteiro, descartando todas as voltas restantes.
- **`continue`:** **Pula apenas a volta atual** (ignorando o restante do código abaixo dele dentro do bloco) e avança direto para a próxima iteração do laço.

```java
public class BreakEContinue {
    public static void main(String[] args) {
        for (int i = 1; i <= 6; i++) {
            if (i == 2) {
                continue; // Pula o número 2 e vai direto para o 3
            }
            if (i == 5) {
                break;    // Encerra o laço inteiro ao chegar no 5
            }
            System.out.println("Processando item: " + i); // Imprime apenas: 1, 3, 4
        }
    }
}
```

> **Ideia-chave:** **`break`** aborta o laço por completo; **`continue`** apenas salta a volta atual e segue para a próxima.

### Laço infinito e erro de posição (*Off-by-One*)

- **Laço infinito:** Ocorre quando a condição de parada **nunca se torna `false`**, fazendo o programa travar ou consumir 100% de CPU indefinidamente.
  - *Causa mais comum:* Esquecer de atualizar a variável de controle dentro de um `while` (ex.: esquecer `contador++`) ou atualizar na direção errada (`contador--` quando a parada exige crescer).
- **Erro de uma posição (*Off-by-One*):** É o clássico bug em que o laço dá **uma volta a mais ou uma volta a menos** do que deveria.
- **Compare <code>&lt;</code> com <code>&lt;&#61;</code> e comece a contar do `0`:** Em Java, índices de *arrays* e listas começam sempre em **`0`** e vão até **`tamanho - 1`**.
  - Começando em `int i = 0`, use **`i < tamanho`** (executa exatamente `tamanho` vezes: `0, 1, ..., tamanho - 1`).
  - Se você usar **`i <= tamanho`** começando do `0`, o laço dá **uma volta a mais** e estoura **`ArrayIndexOutOfBoundsException`** (ou `IndexOutOfBoundsException`).

```java
public class ErrosDeLaco {
    public static void main(String[] args) {
        String[] notas = {"N1", "N2", "N3"}; // Tamanho = 3 (índices válidos: 0, 1 e 2)

        // CORRETO: começa em 0 e usa '<' (roda índices 0, 1 e 2 → 3 voltas)
        for (int i = 0; i < notas.length; i++) {
            System.out.println(notas[i]);
        }

        // ERRADO (Off-by-One): '<=' tenta acessar notas[3] e lança ArrayIndexOutOfBoundsException!
        // for (int i = 0; i <= notas.length; i++) { ... }
    }
}
```

> **Ideia-chave:** Ao percorrer estruturas indexadas a partir do **`0`**, use sempre **<code>&lt;</code>** (e nunca <code>&lt;&#61;</code>) para evitar o erro de uma posição a mais, e sempre verifique se a variável de controle do `while` está sendo atualizada.

## Perguntas de Revisão
- **Qual a diferença prática entre `while` e `do-while`?** O `while` testa antes e pode rodar 0 vezes; o `do-while` executa primeiro e testa no final, então roda pelo menos 1 vez.
- **Por que usar `<` e não `<=` ao percorrer um array a partir do índice 0?** O último índice é `tamanho - 1`; com `<=` o laço dá uma volta a mais e estoura o limite (*off-by-one*).
