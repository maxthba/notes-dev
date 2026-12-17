---
title: "Java - Enum e Record"
description: "Enum como classe com campos, construtor e método por constante, e record como classe de dados imutável com construtor compacto."
tags:
  - materia
  - java
  - java/enum-record
modulo: Java
aula_origem: "[[2026-12-16 - Orientação a Objetos em Java]]"
date: 2026-12-16
status: aprendendo
---

# Java - Enum e Record

> **Material de estudo · 16/12/2026**

## Enum em Java é uma classe: tem campos, construtor e um método diferente por constante
```java
public enum Tamanho {
    P(50) {
        @Override double acrescimo() { return 0.0; }
    },
    M(55) {
        @Override double acrescimo() { return 0.0; }
    },
    G(60) {
        @Override double acrescimo() { return 5.0; }
    },
    GG(66) {
        @Override double acrescimo() { return 10.0; }
    };

    private final int larguraCm;               // campo

    Tamanho(int larguraCm) {                   // construtor (sempre privado)
        this.larguraCm = larguraCm;
    }

    public int getLarguraCm() { return larguraCm; }

    abstract double acrescimo();               // cada constante implementa o seu
}

// uso
Tamanho t = Tamanho.valueOf("GG");
System.out.println(t + " - " + t.getLarguraCm() + " cm, acréscimo R$ " + t.acrescimo());
// GG - 66 cm, acréscimo R$ 10.0
```

## Record é uma classe de dados imutável em uma linha, e o construtor compacto impede que nasça inválida
```java
import java.math.BigDecimal;
import java.util.Objects;

public record Pagamento(BigDecimal valor, String metodo) {
    public Pagamento {                                  // construtor compacto: sem parâmetros repetidos
        Objects.requireNonNull(metodo, "método é obrigatório");
        if (valor == null || valor.signum() <= 0) {
            throw new IllegalArgumentException("valor deve ser positivo");
        }
    }                                                   // os campos são atribuídos automaticamente no fim
}

Pagamento ok = new Pagamento(new BigDecimal("49.90"), "PIX");
System.out.println(ok);            // Pagamento[valor=49.90, metodo=PIX]
System.out.println(ok.valor());    // acessor sem "get"
new Pagamento(new BigDecimal("-1"), "PIX");   // IllegalArgumentException
```

| | Quando |
|---|--------|
| ✅ **Use para** | Valores: pagamento, entrega, avaliação |
| ❌ **Não use para** | Objetos que mudam de estado (ex.: pedido que é aberto, fechado e cancelado) |

> [!info] O record gera sozinho
> Campos `private final`, construtor, acessores, `equals()`, `hashCode()` e `toString()`.


## Perguntas de Revisão
- **O que um enum pode ter além das constantes?** Campos, construtor (sempre privado) e métodos, inclusive um corpo diferente por constante.
- **O que o record gera automaticamente?** Campos `private final`, construtor, acessores, `equals()`, `hashCode()` e `toString()`.
- **Para que serve o construtor compacto?** Para validar os dados antes de o record ser criado, sem repetir os parâmetros.

## Veja também
- [[Java - Classes, Objetos e Identidade]]
- [[Java - Construtores e static]]
- [[Java - Encapsulamento e os Quatro Pilares]]
- [[Java - Herança, Interfaces, Polimorfismo e Composição]]
- [[Java - Exceções Personalizadas e Validação]]
- Aula de origem: [[2026-12-16 - Orientação a Objetos em Java]]
