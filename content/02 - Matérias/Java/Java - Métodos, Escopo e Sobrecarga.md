---
tags:
  - materia
  - java
  - java/metodos
modulo: Java
aula_origem: "[[2026-12-10 - Estruturas de Decisão, Laços de Repetição e Depuração]]"
date: 2026-12-10
status: aprendendo
description: "Como criar e chamar métodos, passagem por valor, retorno, escopo de variáveis e sobrecarga."
---

# Java - Métodos, Escopo e Sobrecarga

> **Material de estudo · 10/12/2026**

## O que é um método

- **Bloco de código com nome reutilizável:** Um método agrupa uma sequência de instruções sob um nome descritivo (`camelCase` com verbo, como `calcularDesconto`), permitindo chamar essa mesma lógica várias vezes sem duplicar código.
- **Parâmetros (dados de entrada):** São as variáveis declaradas entre parênteses na definição do método que recebem os dados necessários para ele trabalhar. *(Os valores reais enviados na hora da chamada são chamados de **argumentos**).*
- **Tipo de retorno (`return`):** Todo método declara o que devolve ao final — pode ser um tipo específico (`double`, `BigDecimal`, `String`, `boolean`) devolvido com a palavra-chave **`return`**, ou **`void`** quando o método apenas executa uma ação sem retornar valor.
- **Responsabilidade única:** Bons métodos são curtos, têm nome que explica o que fazem e resolvem uma tarefa bem definida.

```java
public class ExemploMetodo {
    public static void main(String[] args) {
        // Chamada do método passando argumentos (200.0 e 0.15)
        double precoFinal1 = aplicarDesconto(200.0, 0.15);
        double precoFinal2 = aplicarDesconto(80.0, 0.10);

        exibirResumo("Teclado", precoFinal1); // Chamada de método void
        exibirResumo("Mouse", precoFinal2);
    }

    // Declaração: recebe dois parâmetros (valor e percentual) e retorna um double
    public static double aplicarDesconto(double valor, double percentual) {
        double desconto = valor * percentual;
        return valor - desconto;
    }

    // Declaração void: apenas executa uma ação, sem devolver valor
    public static void exibirResumo(String produto, double precoFinal) {
        System.out.println(produto + " -> R$ " + precoFinal);
    }
}
```

> **Ideia-chave:** Um método funciona como uma pequena máquina: recebe **parâmetros** de entrada, processa uma regra com nome claro e devolve um resultado pelo **`return`** (ou executa uma ação se for **`void`**).

---

## O Java passa sempre uma cópia do valor; quando o valor é uma referência, o objeto pode mudar

Em Java, **toda passagem de argumento é feita por cópia de valor (*pass-by-value*)** — a diferença está no que a variável guarda:

- **Quando o tipo é primitivo (`int`, `double`, `boolean`):** A variável guarda o próprio número. O método recebe uma **cópia isolada** desse número; alterar o parâmetro lá dentro **nunca muda** a variável original fora do método.
- **Quando o tipo é uma referência (objetos e arrays):** A variável guarda o **endereço de memória** do objeto. O método recebe uma **cópia desse endereço**, apontando para o **mesmo objeto** na memória:
  - Se o método alterar o **conteúdo interno** do objeto (ex.: mudar uma posição de um *array* ou um atributo mutável), a mudança aparece fora do método.
  - Se o método **reatribuir o parâmetro** (`lista = new ...`), ele apenas faz a cópia local apontar para outro endereço — a variável original fora do método continua apontando para o objeto antigo.
  - *(Nota: objetos **imutáveis** como `String`, `Integer` e `BigDecimal` nunca têm seu conteúdo alterado).*

```java
import java.util.Arrays;

public class PassagemPorCopia {
    public static void main(String[] args) {
        // 1. Tipo primitivo: passa cópia do valor (100)
        double saldo = 100.0;
        tentarDobrarPrimitivo(saldo);
        System.out.println("Saldo após método: " + saldo); // Continua 100.0!

        // 2. Tipo de referência: passa cópia do endereço (aponta para o mesmo array)
        double[] parcelas = {50.0, 50.0};
        alterarConteudoDoObjeto(parcelas);
        System.out.println("Parcelas após alterar conteúdo: " + Arrays.toString(parcelas)); // [99.0, 50.0]

        // 3. Reatribuir o parâmetro não altera a variável original fora do método
        reatribuirReferencia(parcelas);
        System.out.println("Parcelas após reatribuir parâmetro: " + Arrays.toString(parcelas)); // Continua [99.0, 50.0]
    }

    public static void tentarDobrarPrimitivo(double valorCopia) {
        valorCopia = valorCopia * 2; // Altera apenas a cópia local
    }

    public static void alterarConteudoDoObjeto(double[] referenciaCopia) {
        referenciaCopia[0] = 99.0; // Modifica o objeto real compartilhado na memória
    }

    public static void reatribuirReferencia(double[] referenciaCopia) {
        referenciaCopia = new double[]{0.0, 0.0}; // Apenas a cópia passa a apontar para outro array
    }
}
```

> **Ideia-chave:** O Java **sempre** passa uma cópia do que está dentro da variável: para primitivos, copia o número (a original fica intacta); para objetos, copia o endereço (o estado interno do objeto compartilhado pode ser modificado, mas reatribuir o parâmetro não troca o objeto original).

---

## Chamada de métodos e retorno

Quando um método chama outro, a JVM empilha as chamadas (*Call Stack*): o método chamador fica **aguardando** até que o método chamado conclua seu cálculo e devolva o resultado via `return`.

```mermaid
flowchart TD
    M1["1. main inicia\nvalor = 100.055"] --> M2["2. main chama calcularMulta(100.055)\ne aguarda retorno"]
    M2 --> C1["3. calcularMulta calcula bruto\n100.055 * 0.02 = 2.0011"]
    C1 --> C2["4. calcularMulta chama arredondar(2.0011)\ne aguarda retorno"]
    C2 --> A1["5. arredondar ajusta 2 casas\nreturn 2.00"]
    A1 --> C3["6. calcularMulta recebe 2.00\ne executa return 2.00"]
    C3 --> M3["7. main recebe multa = 2.00\ne imprime resultado final"]
```

```java
import java.math.BigDecimal;
import java.math.RoundingMode;

public class FluxoChamadaRetorno {
    public static void main(String[] args) {
        BigDecimal valorFatura = new BigDecimal("100.055");
        BigDecimal multa = calcularMulta(valorFatura);
        System.out.println("Multa cobrada: R$ " + multa); // R$ 2.00
    }

    public static BigDecimal calcularMulta(BigDecimal valor) {
        BigDecimal percentual = new BigDecimal("0.02");
        BigDecimal multaBruta = valor.multiply(percentual); // 2.00110
        return arredondar(multaBruta); // Delega o arredondamento e devolve o resultado
    }

    public static BigDecimal arredondar(BigDecimal valorBruto) {
        return valorBruto.setScale(2, RoundingMode.HALF_EVEN); // 2.00
    }
}
```

> **Ideia-chave:** Cada chamada de método pausa quem chamou até que o **`return`** devolva o valor calculado para a etapa anterior da pilha.

---

## Escopo de bloco

- **O que é escopo:** É a região do código onde uma variável existe, pode ser lida e pode ser modificada.
- **Bloco delimitado por chaves `{ }`:** Em Java, todo par de chaves cria um bloco — o corpo de um método, um `if`, um `else`, um `for`, um `while` ou até um bloco isolado.
- **Vida limitada ao bloco:** Uma variável só existe **dentro do bloco onde foi declarada** (da linha em que nasce até o fechamento `}` daquele bloco). Fora dali, o nome deixa de existir e tentar usá-lo gera erro de compilação (`cannot find symbol`).
- **Variável de laço morre ao fim do laço:** A variável contadora declarada no cabeçalho do `for` (`for (int i = 0; ...)`) não é visível depois que o laço termina.

```java
public class EscopoDeBloco {
    public static void main(String[] args) {
        int taxaBase = 10; // Nasce no bloco do main (vale em todo o método)

        if (taxaBase > 5) {
            int bonus = 20; // Nasce dentro do bloco do if
            System.out.println(taxaBase + bonus); // OK: 30
        }
        // System.out.println(bonus); // ERRO DE COMPILAÇÃO: 'bonus' não existe fora do if!

        for (int i = 0; i < 3; i++) {
            System.out.println("Volta " + i); // 'i' existe apenas aqui dentro
        }
        // System.out.println(i); // ERRO DE COMPILAÇÃO: 'i' deixou de existir após o laço!
    }
}
```

> **Ideia-chave:** Em Java, **as chaves `{ }` definem o tempo de vida de uma variável** — declarou dentro de um `if` ou `for`, ao fechar a chave ela desaparece.

---

## Escopo: blocos dentro do outro

Quando existem blocos aninhados (um bloco dentro de outro), a visibilidade funciona **apenas de fora para dentro**:

- **De fora para dentro (permitido):** Um bloco interno enxerga e usa livremente todas as variáveis declaradas nos blocos externos que o envolvem.
- **De dentro para fora (proibido):** Um bloco externo nunca enxerga variáveis declaradas dentro de um bloco interno.
- **Nomes repetidos no mesmo escopo (proibido):** Em Java, você **não pode** declarar uma variável local com o mesmo nome de outra variável local que ainda esteja ativa em um bloco externo envolvente (gera erro de compilação `variable is already defined`).

```java
public class BlocosAninhados {
    public static void main(String[] args) {
        // BLOCO EXTERNO (método main)
        double saldo = 500.0;

        if (saldo > 0) {
            // BLOCO INTERMEDIÁRIO (if) — enxerga 'saldo'
            double limite = 100.0;

            for (int i = 1; i <= 2; i++) {
                // BLOCO MAIS INTERNO (for) — enxerga 'saldo', 'limite' e 'i'
                double parcela = (saldo + limite) / i;
                System.out.println("Parcela " + i + ": " + parcela);
            }

            // Aqui no 'if', 'saldo' e 'limite' existem, mas 'i' e 'parcela' já morreram!
            // double limite = 200.0; // ERRO: 'limite' já está declarada neste escopo!
        }

        // Aqui no 'main', apenas 'saldo' existe!
    }
}
```

> **Ideia-chave:** Blocos internos enxergam variáveis dos blocos externos que os cercam, mas variáveis criadas nos blocos internos nunca vazam para fora.

---

## Sobrecarga: o mesmo nome, parâmetros diferentes; o compilador escolhe pelo tipo do argumento

- **O que é Sobrecarga (*Overload*):** É a capacidade de declarar **vários métodos com o mesmo nome** dentro da mesma classe, desde que possuam **listas de parâmetros diferentes** (seja na **quantidade**, nos **tipos** ou na **ordem dos tipos**).
- **Decisão em tempo de compilação:** Quem escolhe qual versão chamar é o **compilador (`javac`)**, comparando os tipos dos argumentos passados na chamada com as assinaturas disponíveis.
- **Retorno sozinho não diferencia:** Alterar apenas o tipo de retorno mantendo exatamente os mesmos parâmetros **não** é sobrecarga válida e causa erro de compilação.

```java
import java.math.BigDecimal;

public class SobrecargaMetodos {
    public static void main(String[] args) {
        // O compilador escolhe automaticamente a versão certa pelos tipos dos argumentos:
        System.out.println(calcularTarifa(100.0));                          // Chama versão 1 (double)
        System.out.println(calcularTarifa(100.0, 5.0));                     // Chama versão 2 (double, double)
        System.out.println(calcularTarifa(new BigDecimal("100.00")));       // Chama versão 3 (BigDecimal)
    }

    // Versão 1: 1 parâmetro double
    public static double calcularTarifa(double valor) {
        return valor * 0.02;
    }

    // Versão 2: 2 parâmetros double (quantidade diferente)
    public static double calcularTarifa(double valor, double taxaFixa) {
        return (valor * 0.02) + taxaFixa;
    }

    // Versão 3: 1 parâmetro BigDecimal (tipo diferente)
    public static BigDecimal calcularTarifa(BigDecimal valor) {
        return valor.multiply(new BigDecimal("0.02"));
    }
}
```

> **Ideia-chave:** A sobrecarga permite oferecer versões convenientes da mesma operação sob um único nome — o compilador decide qual executar olhando para a **quantidade e o tipo dos argumentos**.

---

## `final` e variável sem valor

- **Variável local precisa de valor antes do uso:** Diferente de atributos de uma classe (que ganham valores padrão como `0` ou `null`), variáveis declaradas dentro de métodos **não são inicializadas automaticamente**. Se você tentar ler uma variável local sem antes atribuir um valor, o compilador barra com erro (`variable might not have been initialized`).
- **`final` (atribuição única):** Marcar uma variável local com `final` transforma-a em uma constante local — depois que recebe um valor, **não pode mais ser alterada**.
- **`final` declarada sem valor inicial (*Blank final*):** Você pode declarar `final double taxa;` sem valor na primeira linha e atribuí-la depois (inclusive dentro de um `if/else`), desde que o compilador consiga provar que **todos os caminhos possíveis** atribuem o valor exatamente uma vez antes do uso.

```java
public class FinalEInicializacao {
    public static void main(String[] args) {
        // 1. Variável local sem valor inicial: não pode ser lida antes de receber dado
        int quantidade;
        // System.out.println(quantidade); // ERRO DE COMPILAÇÃO: variável não inicializada!
        quantidade = 5;
        System.out.println(quantidade);    // OK: 5

        // 2. Variável final: recebe valor uma única vez
        final double taxaJuros;
        boolean clienteVip = true;

        if (clienteVip) {
            taxaJuros = 0.01; // Primeira e única atribuição neste caminho
        } else {
            taxaJuros = 0.03; // Primeira e única atribuição no caminho alternativo
        }

        // taxaJuros = 0.02; // ERRO DE COMPILAÇÃO: variável final não pode ser reatribuída!
        System.out.println("Taxa aplicada: " + taxaJuros);
    }
}
```

> **Ideia-chave:** Variáveis locais nunca têm valor padrão (precisam receber valor antes de serem lidas), e o modificador **`final`** garante que esse valor seja atribuído **uma única vez**.

---

## `var` mantém o tipo estático

- **Inferência de tipo local (Java 10+):** A palavra-chave `var` permite omitir o nome do tipo na declaração de uma variável local, deixando o **compilador deduzir o tipo** automaticamente a partir do valor à direita do `=`.
- **O tipo continua estático e imutável:** Usar `var` **não** transforma o Java em uma linguagem dinamicamente tipada (como Python ou JavaScript). Depois que o compilador deduz o tipo naquela linha, a variável fica presa àquele tipo para sempre.
- **Regras obrigatórias:**
  - Só pode ser usada em **variáveis locais** (dentro de métodos e laços; não vale para parâmetros nem atributos de classe).
  - Exige **inicialização imediata** na mesma linha (`var x;` sem valor ou `var x = null;` não compila, pois o compilador não tem como adivinhar o tipo).

```java
import java.math.BigDecimal;

public class ExemploVar {
    public static void main(String[] args) {
        var nome = "Carla";                       // Compilador infere: String
        var idade = 28;                           // Compilador infere: int
        var saldo = new BigDecimal("1500.00");    // Compilador infere: BigDecimal

        nome = "Carla Souza";                     // OK: continua sendo String
        // nome = 123;                            // ERRO DE COMPILAÇÃO: 'nome' é String, não aceita int!
        // var semValor;                          // ERRO DE COMPILAÇÃO: var exige inicialização imediata!

        System.out.println(nome + " - R$ " + saldo);
    }
}
```

> **Ideia-chave:** **`var`** apenas economiza digitação repetitiva na declaração local — o tipo continua **100% estático**, verificado pelo compilador e impossível de mudar depois.

## Perguntas de Revisão
- **Um método recebe um array e muda a posição 0. Quem chamou vê a mudança?** Sim. O método recebeu uma cópia do endereço, que aponta para o mesmo array.
- **E se o método fizer `array = new double[]{...}`?** Quem chamou não vê nada; só a cópia local passou a apontar para outro array.
- **`var` deixa a variável com tipo dinâmico?** Não. O compilador deduz o tipo uma vez e ele não muda mais.
