---
tags:
  - materia
  - dev
aula_origem: "[[2026-12-09 - Introdução Java]]"
status:
---
---
title: "Tipos Primitivos, Referência, Precisão e Imutabilidade"
date: 2026-12-09
tags:
  - materia/java
  - java/tipos-de-dados
  - memoria
  - ieee-754
  - string
---

# Tipos Primitivos, Referência, Precisão e Imutabilidade

> **Aula de origem:** [[Aula - 2026-12-09 - Introdução ao Java]]  
> **Continua em:** [[Precisão Monetária, BigDecimal e Arredondamento em Java]]

## JShell: Testar uma linha de Java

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

## O que é uma Variável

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

## Tipos Primitivos Mais Usados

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
- **`BigDecimal` (Dinheiro e precisão exata):** Tipo padrão para **valores monetários**, taxas e cálculos financeiros (detalhado em [[Precisão Monetária, BigDecimal e Arredondamento em Java]]).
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
  - **Nunca use `double` para dinheiro:** Em sistemas financeiros, saldos, taxas e centavos exigem precisão decimal exata; para isso, use sempre a classe **`BigDecimal`** (veja [[Precisão Monetária, BigDecimal e Arredondamento em Java]]).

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