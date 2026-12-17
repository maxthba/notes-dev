---
title: "Java - Herança, Interfaces, Polimorfismo e Composição"
description: "extends, super e @Override, interface × classe abstrata, polimorfismo com Comparator e por que preferir composição (o caso java.util.Stack)."
tags:
  - materia
  - java
  - java/heranca
modulo: Java
aula_origem: "[[2026-12-16 - Orientação a Objetos em Java]]"
date: 2026-12-16
status: aprendendo
---

# Java - Herança, Interfaces, Polimorfismo e Composição

> **Material de estudo · 16/12/2026**

> [!info] Interface
> O **contrato** primeiro, a implementação depois.

## Herança em Java usa extends, super e @Override
```java
// Modalidade.java
public abstract class Modalidade {
    private String nome;                       // privado: a filha não acessa direto

    protected Modalidade(String nome) {
        this.nome = nome;
    }

    public String getNome() { return nome; }

    public abstract double calcularFrete(double km);   // cada filha implementa

    public String descrever() {
        return getNome() + ": R$ " + calcularFrete(5);
    }
}

// Moto.java
public class Moto extends Modalidade {            // extends: Moto É uma Modalidade
    public Moto() {
        super("Moto");                            // super(...): chama o construtor da mãe
    }

    @Override                                     // garante que sobrescreve um método da mãe
    public double calcularFrete(double km) {
        return 3.0 + km * 1.2;
    }
}
```

| Palavra | Para que serve |
|---------|----------------|
| `abstract` | Classe que não pode ser instanciada; pode ter métodos sem corpo que as filhas são obrigadas a implementar |
| `extends` | Declara a herança (só uma classe mãe por classe) |
| `super(...)` | Chama o construtor da mãe (primeira linha do construtor) |
| `@Override` | O compilador confere que o método realmente sobrescreve um da mãe; erro de digitação vira erro de compilação |

## Interface diz o que um tipo sabe fazer; classe abstrata também compartilha código e estado

| | Interface | Classe abstrata |
|---|-----------|-----------------|
| **Para que** | Definir um contrato: o que o tipo sabe fazer | Compartilhar código e estado entre classes parecidas |
| **Quantas por classe** | Várias (`implements A, B, C`) | Só uma (`extends`) |
| **Campos de instância** | Não (só constantes `static final`) | Sim |
| **Métodos com corpo** | Só `default`, `static` (Java 8+) e `private` (Java 9+) | Sim, quantos quiser |
| **No JDK** | `Comparable`, `Comparator`, `List`, `Runnable` | `Number`, `AbstractList`, `InputStream` |

## Polimorfismo é o sort ordenar restaurantes sem saber o que é um restaurante
```java
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

record Restaurante(String nome, int minutos, double nota) {}

List<Restaurante> lista = new ArrayList<>(List.of(
    new Restaurante("Pizzaria", 40, 4.5),
    new Restaurante("Sushi", 25, 4.8),
    new Restaurante("Lanches", 15, 4.1)
));

lista.sort(Comparator.comparing(Restaurante::minutos));              // mais rápido primeiro
lista.sort(Comparator.comparing(Restaurante::nota).reversed());      // melhor nota primeiro
```

> [!tip] Regra
> O `sort` só conhece o contrato `Comparator` e chama `compare(a, b)`. Quem decide **como** comparar é o objeto passado: a mesma chamada, comportamentos diferentes.
## O java.util.Stack herda de Vector desde 1996, e por isso deixa furar a fila da pilha

**Herança: a pilha É uma lista** (problema)
```java
import java.util.Stack;

Stack<String> pilha = new Stack<>();
pilha.push("A");
pilha.push("B");
pilha.add(0, "FURA-FILA");      // herdado de Vector: insere no fundo da pilha
pilha.remove(1);                // e remove do meio
System.out.println(pilha);      // [FURA-FILA, B]: a regra LIFO foi quebrada
```

**Composição: a pilha TEM uma lista** (solução)
```java
import java.util.ArrayDeque;
import java.util.Deque;

public class Pilha<T> {
    private final Deque<T> itens = new ArrayDeque<>();   // escondido

    public void empilhar(T item) { itens.push(item); }
    public T desempilhar()       { return itens.pop(); }
    public T topo()              { return itens.peek(); }
    public boolean vazia()       { return itens.isEmpty(); }
}
// só existem as operações de pilha: não dá para furar a fila
```

> [!warning] Regra
> Prefira **composição** a herança quando a classe filha não pode aceitar tudo o que a mãe permite. O próprio JDK recomenda usar `Deque`/`ArrayDeque` no lugar de `Stack`.


## Perguntas de Revisão
- **Para que serve `@Override`?** Para o compilador conferir que o método realmente sobrescreve um da mãe.
- **Quando usar interface e quando usar classe abstrata?** Interface para definir um contrato (uma classe pode ter várias); classe abstrata para compartilhar código e estado (só uma por classe).
- **Por que `java.util.Stack` é um mau exemplo de herança?** Herda de `Vector` e expõe operações de lista (`add(0, x)`, `remove(i)`) que quebram a regra LIFO. Composição com `Deque` resolve.

## Veja também
- [[Java - Classes, Objetos e Identidade]]
- [[Java - Construtores e static]]
- [[Java - Encapsulamento e os Quatro Pilares]]
- [[Java - Enum e Record]]
- [[Java - Exceções Personalizadas e Validação]]
- Aula de origem: [[2026-12-16 - Orientação a Objetos em Java]]
