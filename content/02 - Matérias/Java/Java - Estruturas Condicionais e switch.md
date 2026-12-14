---
tags:
  - materia
  - java
  - java/condicionais
modulo: Java
aula_origem: "[[2026-12-10 - Estruturas de Decisão, Laços de Repetição e Depuração]]"
date: 2026-12-10
status: aprendendo
description: "if, else if e else, o perigo do if sem chaves, o operador ternário e o switch."
---

# Java - Estruturas Condicionais e switch

> **Material de estudo · 10/12/2026**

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

## Perguntas de Revisão
- **Qual a vantagem de usar uma *Switch Expression* sobre um `enum` sem o bloco `default`?** O compilador verifica se todos os valores foram tratados; se alguém criar um valor novo no `enum` e esquecer o `switch`, o erro aparece na compilação.
- **Por que um `if` sem chaves é perigoso?** Ele só controla a linha seguinte; uma segunda linha indentada roda sempre, como no bug *"goto fail"* da Apple.
