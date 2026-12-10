---
tags:
  - aula
  - diario
  - java
  - java/controle-de-fluxo
  - condicionais
  - lacos-de-repeticao
  - depuracao
data: 2026-12-10
modulo:
---
---

# Aula · 10/12/2026 — Estruturas de Decisão, Laços de Repetição e Depuração

> **Resumo do dia:** Como controlar o fluxo de execução em Java usando expressões booleanas, estruturas condicionais (`if/else`, ternário e `switch` moderno), laços de repetição (`for`, `while`, `do-while`, `for-each`) e o depurador da IDE para investigar falhas em tempo de execução.

## Matérias abordadas hoje
- Expressões Booleanas, Operadores Relacionais e Lógicos (Curto-Circuito)
- Estruturas Condicionais (`if`, `else if`, `else`, Operador Ternário e `switch`)
- Laços de Repetição (`for`, `while`, `do-while`, `for-each`, `break` e `continue`)
- Depuração (*Debugger*) e Boas Práticas de Investigação de Bugs

---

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

## `if`, `else if` e `else`

- **`if`:** Executa o bloco de código apenas quando a condição entre parênteses for **`true`**.
- **`else if`:** Testa uma nova condição **somente se todas as condições anteriores falharam (`false`)**. Pode haver quantos `else if` forem necessários.
- **`else`:** Bloco final opcional que cobre **tudo o que sobrou** quando nenhuma condição anterior foi satisfeita.
- **Avaliação de cima para baixo:** As condições são testadas sequencialmente de cima para baixo; **a primeira que for `true` decide** qual bloco será executado, e todas as demais abaixo dela são ignoradas.

```mermaid
flowchart TD
    A["Início"] --> B{"idade menor que 12?"}
    B -->|Sim| C["Categoria: Criança"]
    B -->|Não| D{"idade menor que 18?"}
    D -->|Sim| E["Categoria: Adolescente"]
    D -->|Não| F{"idade menor que 60?"}
    F -->|Sim| G["Categoria: Adulto"]
    F -->|Não| H["Categoria: Idoso"]
    C --> I["Fim"]
    E --> I
    G --> I
    H --> I
```

```java
public class ClassificacaoIdade {
    public static void main(String[] args) {
        int idade = 16;

        if (idade < 0) {
            System.out.println("Idade inválida");
        } else if (idade < 12) {
            System.out.println("Criança");
        } else if (idade < 18) {
            System.out.println("Adolescente"); // Primeira condição true: executa aqui e sai!
        } else if (idade < 60) {
            System.out.println("Adulto");
        } else {
            System.out.println("Idoso");
        }
    }
}
```

> **Ideia-chave:** Em uma cadeia `if / else if / else`, a ordem das condições importa porque **a primeira condição verdadeira vence** e encerra o teste das demais.

## Sem chaves, o `if` vale só para a próxima linha: o mesmo descuido do *"goto fail"* da Apple

- **A armadilha da sintaxe:** Em Java, se você omitir as chaves `{ }` de um `if`, ele controla **exclusivamente a primeira instrução imediatamente abaixo** — mesmo que você indente várias linhas visualmente para a direita.
- **O caso histórico *"goto fail"* da Apple (2014):** Uma falha crítica de segurança no sistema de verificação de certificados SSL/TLS do iOS e macOS ocorreu exatamente por esse descuido: havia dois comandos `goto fail;` seguidos sem chaves após um `if`. O segundo `goto fail;` parecia pertencer ao `if` pela indentação, mas executava **sempre**, pulando a verificação de assinatura criptográfica e deixando conexões seguras vulneráveis.
- **Regra de ouro:** Sempre use chaves `{ }` em `if`, `else` e laços, mesmo quando houver apenas uma linha dentro do bloco.

```java
public class PerigoSemChaves {
    public static void main(String[] args) {
        boolean certificadoValido = true;

        // ARMADILHA: sem chaves, apenas a 1ª linha pertence ao if!
        if (!certificadoValido)
            System.out.println("Erro no certificado!");
            System.out.println("Conexão bloqueada!"); // EXECUTA SEMPRE, mesmo com certificado válido!

        // FORMA SEGURA: chaves delimitam explicitamente todo o bloco condicional
        if (!certificadoValido) {
            System.out.println("Erro no certificado!");
            System.out.println("Conexão bloqueada!");
        }
    }
}
```

> **Ideia-chave:** O compilador Java ignora espaços e indentação — sem chaves `{ }`, o `if` vale apenas para a **próxima instrução**, abrindo margem para bugs silenciosos e graves como o *"goto fail"* da Apple.

## Operador Ternário

- **Forma:** `condicao ? valorSeTrue : valorSeFalse`
- **O que é:** É um atalho compacto de `if/else` que funciona como uma **expressão** — ou seja, ele **devolve um valor** que pode ser guardado em uma variável ou retornado diretamente.
- **Quando cabe bem:** Quando você precisa escolher **entre dois valores simples** com base em uma única condição clara.
- **Quando NÃO serve:** Não serve para executar ações sem retorno (`void`), chamar vários comandos ou representar regras complexas com muitos ramos.

```java
public class ExemploTernario {
    public static void main(String[] args) {
        int idade = 20;

        // Com if/else tradicional (5 linhas)
        String statusIf;
        if (idade >= 18) {
            statusIf = "Maior de idade";
        } else {
            statusIf = "Menor de idade";
        }

        // Com operador ternário (1 linha clara e direta)
        String status = (idade >= 18) ? "Maior de idade" : "Menor de idade";
        System.out.println(status); // Maior de idade
    }
}
```

> **Ideia-chave:** Use o operador ternário (`condicao ? a : b`) apenas para **escolher entre dois valores simples** — se houver ações múltiplas ou regras complexas, prefira `if/else`.

## Ternário Aninhado e Legibilidade

- **O problema do aninhamento:** Colocar um operador ternário dentro de outro esconde qual condição vale primeiro e obriga quem lê o código a simular parênteses mentalmente.
- **Três níveis já obrigam a refatorar:** A partir de dois ou três níveis encadeados, o código perde clareza e aumenta o risco de erro em manutenção — nesses casos, substitua imediatamente por `if / else if / else` ou `switch`.

```java
public class TernarioAninhado {
    public static void main(String[] args) {
        int pontos = 750;

        // RUIM: ternário aninhado esconde a precedência e dificulta a leitura
        String nivelRuim = pontos >= 900 ? "Ouro" : pontos >= 600 ? "Prata" : pontos >= 300 ? "Bronze" : "Comum";

        // BOM: legível, explícito e fácil de manter
        String nivelBom;
        if (pontos >= 900) {
            nivelBom = "Ouro";
        } else if (pontos >= 600) {
            nivelBom = "Prata";
        } else if (pontos >= 300) {
            nivelBom = "Bronze";
        } else {
            nivelBom = "Comum";
        }

        System.out.println(nivelBom);
    }
}
```

> **Ideia-chave:** Código é lido muito mais vezes do que é escrito — nunca aninhe operadores ternários; a partir de duas ou três condições, use **`if / else if / else`** ou **`switch`**.

## `switch` Clássico

- **Para que serve:** Escolhe um bloco de execução comparando o valor exato de uma única variável (como `int`, `String` ou `enum`) contra uma lista de opções.
- **`case` e `default`:** Cada `case` marca um valor esperado; o `default` (opcional) captura qualquer valor que não tenha correspondido aos casos anteriores.
- **`break`:** Encerra o `case` atual e faz a execução sair imediatamente do `switch`.
- **O perigo sem `break` (*Fall-Through*):** Se você esquecer o `break`, o Java não para ao terminar o `case` correspondente — ele **continua executando todos os blocos abaixo em sequência** até encontrar um `break` ou o fim do `switch`.

```java
public class SwitchClassico {
    public static void main(String[] args) {
        int opcao = 2;

        // 1. Switch clássico com break (comportamento esperado)
        switch (opcao) {
            case 1:
                System.out.println("Consultar saldo");
                break;
            case 2:
                System.out.println("Realizar PIX");
                break;
            case 3:
                System.out.println("Pagar boleto");
                break;
            default:
                System.out.println("Opção inválida");
        }

        // 2. Armadilha do Fall-Through (sem break): executa o case 2, o 3 e o default!
        switch (opcao) {
            case 1:
                System.out.println("Passo 1");
            case 2:
                System.out.println("Passo 2"); // Entra aqui...
            case 3:
                System.out.println("Passo 3"); // ...e vaza para cá por falta de break!
            default:
                System.out.println("Fim");     // ...e também executa o default!
        }
    }
}
```

> **Ideia-chave:** No `switch` clássico, esquecer o **`break`** provoca o *fall-through* — o código executa o caso certo e continua invadindo todos os casos de baixo.

## `switch` Expression com Seta (Java 14+)

Introduzida de forma definitiva no **Java 14** (e padrão no **Java 21**), a *Switch Expression* modernizou o `switch` eliminando o risco de *fall-through* e permitindo devolver valores diretamente.

- **Sintaxe com seta (`->`):** Executa apenas o bloco à direita da seta correspondente e **sai automaticamente**, sem precisar escrever `break`.
- **Múltiplos valores no mesmo `case`:** Permite agrupar casos separados por vírgula (`case SABADO, DOMINGO ->`).
- **Devolução de valor e `yield`:** Pode ser atribuída diretamente a uma variável; se um caso precisar de um bloco com várias linhas `{ ... }`, usa-se a palavra-chave **`yield`** para devolver o resultado daquele ramo.

```java
public class SwitchExpressionModerna {
    public static void main(String[] args) {
        String dia = "SABADO";

        // Retorna o valor direto para a variável, sem break e sem fall-through
        String tipoDia = switch (dia) {
            case "SEGUNDA", "TERCA", "QUARTA", "QUINTA", "SEXTA" -> "Dia útil";
            case "SABADO", "DOMINGO" -> {
                System.out.println("Calculando tarifa de fim de semana...");
                yield "Fim de semana"; // 'yield' retorna o valor de um bloco multi-linha
            }
            default -> "Dia inválido";
        };

        System.out.println(tipoDia); // Fim de semana
    }
}
```

> **Ideia-chave:** Prefira sempre o **`switch` com seta (`->`)** do Java moderno — ele elimina os bugs de esquecimento de `break`, agrupa casos com vírgula e devolve valores de forma limpa.

## `switch` sobre `enum`

- **Domínio fechado e seguro:** Um `enum` representa um conjunto fixo e conhecido de constantes do negócio (por exemplo, os planos de uma conta: `BASICO`, `OURO`, `PLATINUM`).
- **Combinação ideal:** Usar `switch` sobre um `enum` garante que você só lida com opções válidas definidas no sistema, sem erros de digitação de `String`.

```java
enum PlanoConta {
    BASICO, OURO, PLATINUM
}

public class SwitchEnum {
    public static void main(String[] args) {
        PlanoConta plano = PlanoConta.OURO;

        double limitePix = switch (plano) {
            case BASICO -> 1000.0;
            case OURO -> 5000.0;
            case PLATINUM -> 20000.0;
        };

        System.out.println("Limite PIX: R$ " + limitePix);
    }
}
```

> **Ideia-chave:** Combinar `enum` com `switch` substitui textos soltos por constantes tipadas e seguras, tornando as regras de negócio explícitas.

## Com `enum` e `switch` sem `default`, o compilador avisa quando alguém cria um pacote novo e esquece uma regra

- **Verificação de exaustividade (*Exhaustiveness*):** Quando você usa uma *Switch Expression* sobre um `enum` **sem colocar `default`**, o compilador exige que **todas** as constantes daquele `enum` estejam cobertas.
- **Proteção na evolução do sistema:** Se amanhã alguém adicionar um novo pacote ao `enum` (ex.: `BLACK`) e esquecer de atualizar o cálculo de tarifas ou limites no `switch`, **o código nem compila** (`error: the switch expression does not cover all possible input values`).
- **Por que evitar o `default` aqui:** Se você tivesse colocado um `default -> 1000.0;`, o novo cliente `BLACK` cairia silenciosamente na regra genérica em produção sem nenhum alerta do compilador.

```java
enum PacoteConta {
    ESSENCIAL,
    UNIVERSITARIO,
    PREMIUM
    // Se alguém adicionar ", BLACK" aqui amanhã, o switch abaixo gera ERRO DE COMPILAÇÃO
    // obrigando o time a definir a regra do pacote BLACK antes de publicar!
}

public class ExaustividadeEnum {
    public static double obterTarifaMensal(PacoteConta pacote) {
        return switch (pacote) {
            case ESSENCIAL -> 19.90;
            case UNIVERSITARIO -> 0.00;
            case PREMIUM -> 49.90;
        };
    }
}
```

> **Ideia-chave:** Em `switch` sobre `enum`, **omita o `default`** sempre que todos os casos tiverem regras próprias — assim, o compilador transforma o esquecimento de um novo item em erro imediato antes de ir para produção.

## Como um `switch` Escolhe um Caso

```mermaid
flowchart TD
    A["Avalia a expressão do switch\nEx - plano ou opcao"] --> B{"Corresponde ao case 1?"}
    B -->|Sim| C["Executa bloco do case 1"]
    B -->|Não| D{"Corresponde ao case 2?"}
    D -->|Sim| E["Executa bloco do case 2"]
    D -->|Não| F["Executa default\nse existir"]
    C --> G["Sai do switch\ncom seta ou break"]
    E --> G
    F --> G
```

> **Ideia-chave:** O `switch` avalia a variável uma única vez, salta diretamente para o `case` correspondente (ou para o `default`) e encerra o bloco ao encontrar `->` ou `break`.

---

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

---

## Depurador da IDE (*Debugger*)

Quando um laço dá uma volta a mais ou uma condição entra no ramo errado, tentar adivinhar olhando apenas o texto estático é lento e falho — o **depurador (*debugger*)** permite assistir ao programa rodando em câmera lenta.

- **`Breakpoint` (Ponto de parada):** É uma marcação vermelha colocada na margem esquerda de uma linha de código onde você quer que a execução **pause** antes de rodar aquela instrução.
- **Modo Debug vs. Modo Run:**
  - O botão **Run** (▶) executa o programa normalmente e **ignora todos os breakpoints**.
  - Para pausar nos pontos marcados, você deve iniciar o programa pelo botão **Debug** (ícone do inseto 🐞).
- **Painel de Variáveis (*Variables*):** Durante a pausa, a IDE exibe em tempo real o **valor exato** guardado em cada variável naquele instante, permitindo avançar linha a linha (*Step Over*) e ver exatamente onde o cálculo desviou do esperado.
- **Mentalidade de depuração:** Para encontrar um defeito real, **observe o programa em execução** (os valores reais na memória e o caminho percorrido), e não apenas o código parado na tela.

> **Ideia-chave:** Não tente adivinhar onde o código errou — marque um **breakpoint**, clique em **Debug** (nunca em Run) e inspecione o **painel de variáveis** passo a passo.

## Ciclo de uso de depurador
*colocar fluxo aqui*


## Step over e Step into
*colocar comparativo*

## o que é um metodo
- bloco de odigo com nome que pode ser chamado arias vezes
- parametros os dados que o metodo recebe
- ...
*colocar exemplo* de declaracao e chamada de um metodo

## O java passa sempre uma copia do valor; quando o valor é uma referencia o objeto pode mudar
*colocar exemplos aqui com funções e como a variavel fica*


## Chamada de metodos e retorno 
*colocar fluxograma usando main calcularMulta e arredondar*

## Escopo de bloco
- Variavel existe so dentro do bloco em que foi declarada
- bloco é o trecho entre chaves: metodo, if, laço
- fora do bloco, o nome deixa de existir 
- variavel de laço nao é visivel depois do laço

## Escopo blocos dentro do outro
*mostrar exemplo de blocos dentro do outro*

## Sobrecarga: o mesmo nome, parametros diferentes o compilador escolhe pelo tipo do argumento 
*colocar aqui exemplo*

## final e variavel sem valor
*colocar exemplo*
variável local precisa de valor antes do uso.

## Var mantem o tipo estatico
*colocar exemplo*
var (java 10) deixa o compilador deduzir o tipo; o tipo nao muda depois.


---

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
- **Bug *"goto fail"* da Apple (2014 — CVE-2014-1266):** Falha grave na validação de certificados SSL/TLS causada por um bloco `if` sem chaves `{ }` com duas linhas identadas abaixo dele, fazendo a segunda instrução executar incondicionalmente e anular a verificação de segurança.
- **Evolução de planos/pacotes em bancos (`enum` + `switch`):** Uso da checagem de exaustividade do compilador Java para impedir que novos produtos financeiros sejam lançados sem regra de tarifa ou limite definida.