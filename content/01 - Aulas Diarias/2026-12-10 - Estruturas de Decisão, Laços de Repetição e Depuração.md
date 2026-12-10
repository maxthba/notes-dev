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

Depurar (*debugging*) é um processo metódico de investigação: em vez de alterar linhas no escuro, você reproduz a falha, congela a execução no ponto suspeito, inspeciona o estado real da memória e só corrige depois de confirmar a causa.

```mermaid
flowchart LR
    A["1. Reproduzir o bug\nIdentificar entrada que falha"] --> B["2. Marcar Breakpoint\nClicar na margem da linha suspeita"]
    B --> C["3. Rodar em Debug\nIniciar com ícone de inseto"]
    C --> D["4. Inspecionar variáveis\nConferir valores reais na pausa"]
    D --> E["5. Avançar passo a passo\nStep Over / Step Into"]
    E --> F{"Achou a causa?"}
    F -->|Não| D
    F -->|Sim| G["6. Corrigir e testar\nValidar no modo normal"]
```

- **1. Reproduzir o problema:** Descubra qual entrada ou cenário faz o código falhar de forma previsível.
- **2. Marcar o *Breakpoint*:** Clique na margem esquerda da linha imediatamente anterior ao trecho onde o valor começa a divergir.
- **3. Executar em modo *Debug*:** Inicie a aplicação pelo botão **Debug** (nunca pelo *Run*), para que a JVM respeite os pontos de parada.
- **4. Inspecionar o painel de variáveis:** Observe os valores reais guardados na memória naquele exato instante.
- **5. Avançar linha a linha:** Acompanhe cada atribuição e desvio condicional até flagrar o momento exato em que o estado fica incorreto.
- **6. Corrigir e validar:** Ajuste a regra, remova os *breakpoints* desnecessários e rode os testes novamente.

> **Ideia-chave:** Depurar é um ciclo científico — **reproduzir**, **pausar**, **observar a memória** e **confirmar a causa** antes de editar o código.

---

## Step Over e Step Into

Quando a execução pausa em um *breakpoint* em cima de uma linha que chama outro método (por exemplo, `double multa = calcularMulta(valor);`), você escolhe como avançar:

| Ação | Atalho (IntelliJ / VS Code) | O que faz na chamada de um método | Quando usar |
| :--- | :---: | :--- | :--- |
| **Step Over** (*Passar por cima*) | `F8` / `F10` | Executa o método chamado **por inteiro de uma só vez** e para na **próxima linha** do método atual. | Quando você confia que aquele método auxiliar funciona e quer apenas ver o resultado final devolvido por ele. |
| **Step Into** (*Entrar no método*) | `F7` / `F11` | **Entra dentro do código** do método chamado e pausa na primeira linha interna dele. | Quando você suspeita que o erro está acontecendo **lá dentro** daquele método e precisa investigar linha a linha. |
| **Step Out** (*Sair do método*) | `Shift + F8` / `Shift + F11` | Termina de rodar o restante do método atual e volta para quem o chamou. | Quando você entrou em um método com *Step Into*, já viu o que precisava e quer voltar rápido ao fluxo principal. |

> **Ideia-chave:** Use **Step Over** para avançar rápido pelas linhas do método atual e **Step Into** quando precisar mergulhar dentro de um método chamado para investigar suas regras internas.

---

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

---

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