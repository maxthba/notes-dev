---
tags:
  - materia
  - dev
  - java-time
  - arredondamento
  - arquitetura-financeira
aula_origem: "[[2026-12-10]]"
status:
---
---
title: "Precisão Monetária, BigDecimal e Arredondamento em Java"
date: 2026-12-09
tags:
  - materia/java
  - java/bigdecimal
  - arquitetura-financeira
  - arredondamento
  - java-time
---

# Precisão Monetária, BigDecimal e Arredondamento em Java

> **Aula de origem:** [[Aula - 2026-12-09 - Introdução ao Java]]  
> **Pré-requisito:** [[Tipos Primitivos, Referência, Precisão e Imutabilidade]]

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

```java
import java.math.BigDecimal;
import java.math.RoundingMode;

public class RegrasLegaisArredondamento {
    public static void main(String[] args) {
        // Caso de empate exato na 3ª casa decimal: 10.125
        BigDecimal resultadoExato = new BigDecimal("20.25").divide(new BigDecimal("2")); // 10.125

        // 1. Brasil — ABNT NBR 5891 (HALF_EVEN): anterior ao 5 é par (2), então mantém 10.12
        BigDecimal padraoAbnt = resultadoExato.setScale(2, RoundingMode.HALF_EVEN);

        // 2. Conversão para Euro — Lei UE (HALF_UP): na metade exata (5), arredonda para cima (10.13)
        BigDecimal padraoEuro = resultadoExato.setScale(2, RoundingMode.HALF_UP);

        System.out.println("ABNT NBR 5891 (HALF_EVEN): " + padraoAbnt); // 10.12
        System.out.println("Conversão Euro (HALF_UP):  " + padraoEuro); // 10.13
    }
}
```

> **Ideia-chave:** Antes de escrever `.setScale(...)`, confira qual norma rege o domínio do sistema — no Brasil a **ABNT NBR 5891** pede **`HALF_EVEN`**, enquanto a legislação de **conversão para o euro** exige **`HALF_UP`**.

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

### `BigDecimal` é o padrão; centavos em `long` aparecem onde cada microssegundo e cada objeto contam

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