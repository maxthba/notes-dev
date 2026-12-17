---
title: "Java - Encapsulamento e os Quatro Pilares"
description: "Por que campos públicos e getters/setters para tudo não protegem o objeto, operações que guardam as regras e os quatro pilares da OO no JDK."
tags:
  - materia
  - java
  - java/encapsulamento
modulo: Java
aula_origem: "[[2026-12-16 - Orientação a Objetos em Java]]"
date: 2026-12-16
status: aprendendo
---

# Java - Encapsulamento e os Quatro Pilares

> **Material de estudo · 16/12/2026**

## Com campos públicos, qualquer parte do sistema deixa o pedido inválido e ninguém percebe
```java
// ObjetoSemProtecao.java
public class ObjetoSemProtecao {
    static class Pedido {
        public int quantidade;     // campos públicos: qualquer um altera
        public double total;
        public String status;
    }

    public static void main(String[] args) {
        Pedido p = new Pedido();
        p.quantidade = -3;         // ninguém impede
        p.total = -149.7;
        p.status = "ENTREGUE";     // pulou pagamento e envio
        System.out.println("quantidade: " + p.quantidade);
        System.out.println("total:      " + p.total);
        System.out.println("status:     " + p.status);
    }
}
```

```text
$ java ObjetoSemProtecao.java
quantidade: -3
total:      -149.7
status:     ENTREGUE
```
> [!info] Encapsular
> É expor **operações que mantêm as regras** (adicionar, fechar, cancelar). Um `set` público sem validação é só um campo público com mais passos.

**Getter e setter para tudo (falso encapsulamento)**
```java
public class Pedido {
    private int quantidade;
    private String status;

    public int getQuantidade() { return quantidade; }
    public void setQuantidade(int quantidade) { this.quantidade = quantidade; } // aceita -3

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }              // aceita "ENTREGUE" a qualquer hora
}

// o problema continua o mesmo de antes:
pedido.setQuantidade(-3);
pedido.setStatus("ENTREGUE");
```

**Operações que guardam as regras**
```java
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

public class Pedido {
    private final List<String> itens = new ArrayList<>();
    private BigDecimal total = BigDecimal.ZERO;
    private boolean fechado = false;

    public void adicionar(String produto, BigDecimal preco, int quantidade) {
        if (fechado) {
            throw new IllegalStateException("pedido fechado não aceita itens");
        }
        if (quantidade <= 0) {
            throw new IllegalArgumentException("quantidade deve ser positiva");
        }
        itens.add(quantidade + "x " + produto);
        total = total.add(preco.multiply(BigDecimal.valueOf(quantidade)));
    }

    public void fechar() {
        if (itens.isEmpty()) {
            throw new IllegalStateException("pedido vazio não pode ser fechado");
        }
        fechado = true;
    }

    public BigDecimal getTotal() { return total; }   // só leitura: sem setTotal
}
```

> [!tip] Regra
> Quem usa a classe só consegue mudar o estado pelas operações, e cada operação valida a regra antes de mudar. O preço usa `BigDecimal` (no pedido original estava `String`), como visto na aula de precisão monetária.

## Os quatro pilares já estavam no JDK que vocês usaram na semana 3

| Pilar              | Ideia em uma linha                                              | Onde já usamos                                                                                                                    |
| ------------------ | --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **Abstração**      | Mostrar o que o objeto faz e esconder como ele faz              | `List<String> l = new ArrayList<>();`: usamos a `List` sem saber como o `ArrayList` guarda os itens por dentro                    |
| **Encapsulamento** | O estado interno só muda por operações que garantem as regras   | `BigDecimal`: guarda valor e escala por dentro, e só mexemos neles pelos métodos                                                  |
| **Herança**        | Uma classe reaproveita e especializa o comportamento de outra   | `Integer` e `Double` herdam de `Number`                                                                                           |
| **Polimorfismo**   | A mesma chamada se comporta de acordo com o tipo real do objeto | `System.out.println(x)` chama o `toString()` de cada tipo; `equals()` de `String` compara texto, o de `Object` compara identidade |


## Perguntas de Revisão
- **Por que um setter público sem validação não é encapsulamento?** Porque qualquer um ainda deixa o objeto inválido; é um campo público com mais passos.
- **O que é encapsular de verdade?** Expor operações que mantêm as regras (adicionar, fechar, cancelar) e validar antes de mudar o estado.
- **Cite um exemplo do JDK para cada pilar.** Abstração: `List`/`ArrayList`; encapsulamento: `BigDecimal`; herança: `Integer` e `Double` herdam de `Number`; polimorfismo: `println` chamando o `toString()` de cada tipo.

## Veja também
- [[Java - Classes, Objetos e Identidade]]
- [[Java - Construtores e static]]
- [[Java - Herança, Interfaces, Polimorfismo e Composição]]
- [[Java - Enum e Record]]
- [[Java - Exceções Personalizadas e Validação]]
- Aula de origem: [[2026-12-16 - Orientação a Objetos em Java]]
