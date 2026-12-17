---
title: "Java - Construtores e static"
description: "Construtor como garantia de objeto válido (this, this(...), final) e a diferença entre membros static da classe e membros de cada objeto."
tags:
  - materia
  - java
  - java/construtores
modulo: Java
aula_origem: "[[2026-12-16 - Orientação a Objetos em Java]]"
date: 2026-12-16
status: aprendendo
---

# Java - Construtores e static

> **Material de estudo · 16/12/2026**

## O construtor existe para que nenhum objeto nasça inválido
```java
// Pedido.java
public class Pedido {
    private final String cliente;   // final: recebe valor uma vez só
    private final int quantidade;
    private final double precoUnitario;

    public Pedido(String cliente, int quantidade, double precoUnitario) {
        if (quantidade <= 0) {
            throw new IllegalArgumentException("quantidade deve ser positiva");
        }
        this.cliente = cliente;           // this.cliente = campo do objeto
        this.quantidade = quantidade;     // quantidade   = parâmetro
        this.precoUnitario = precoUnitario;
    }

    public Pedido(String cliente) {
        this(cliente, 1, 49.90);          // this(...) chama o outro construtor
    }

    public static void main(String[] args) {
        Pedido p1 = new Pedido("Ana", 2, 49.90);
        Pedido p2 = new Pedido("Bruno");          // usa os valores padrão
        // Pedido p3 = new Pedido();              // não compila: o vazio deixou de existir
        // new Pedido("Caio", -3, 49.90);         // lança IllegalArgumentException
    }
}
```

| Conceito | O que faz |
|----------|-----------|
| Sem construtor | O Java cria um construtor **padrão** vazio, sem parâmetros |
| Com um construtor declarado | O construtor vazio **deixa de existir** (só volta se for escrito) |
| `this.campo` | Referência ao **campo do objeto**, não ao parâmetro de mesmo nome |
| `this(...)` | Chama **outro construtor** da mesma classe (precisa ser a primeira linha) |
| `final` | O campo recebe valor **uma única vez** e não muda mais |

> [!tip] Regra
> O construtor é a porta de entrada do objeto: valide tudo nele, e nenhum objeto nasce inválido.

## Static pertence à classe, uma vez só; o resto pertence a cada objeto

```java
// Entregador.java
public class Entregador {
    static final double TAXA_POR_KM = 1.50;   // constante: da classe, igual para todos
    String nome;                               // de cada objeto
    double kmRodados;                          // de cada objeto

    Entregador(String nome) { this.nome = nome; }

    double calcularRepasse() {
        return kmRodados * TAXA_POR_KM;
    }
}
```

```java
// ContadorDeInstancia.java
public class ContadorDeInstancia {
    static class Entregador {
        static int totalCriados = 0;   // um só para a classe inteira
        String nome;                   // um para cada objeto

        Entregador(String nome) {
            this.nome = nome;
            totalCriados++;
        }
    }

    public static void main(String[] args) {
        new Entregador("Ana");
        new Entregador("Bruno");
        new Entregador("Caio");
        System.out.println("entregadores criados: " + Entregador.totalCriados);
    }
}
```

```text
$ java ContadorDeInstancia.java
entregadores criados: 3
```

| Uso de `static` | Avaliação |
|-----------------|-----------|
| `static final` para constantes | Ótimo: valor fixo e compartilhado |
| `static` que muda | **Estado global**: qualquer parte do código altera, e os testes passam a depender da ordem de execução |

> [!warning] Regra
> Use `static` para o que é da classe (constantes, contadores bem controlados) e evite `static` mutável para estado de negócio.


## Perguntas de Revisão
- **O que acontece com o construtor padrão quando você declara um construtor?** Ele deixa de existir; `new Classe()` só compila se você o escrever.
- **Qual a diferença entre `this.campo` e `this(...)`?** `this.campo` acessa o campo do objeto; `this(...)` chama outro construtor da mesma classe, na primeira linha.
- **Por que `static` mutável é perigoso?** Vira estado global: qualquer parte do código altera e os testes passam a depender da ordem de execução.

## Veja também
- [[Java - Classes, Objetos e Identidade]]
- [[Java - Encapsulamento e os Quatro Pilares]]
- [[Java - Herança, Interfaces, Polimorfismo e Composição]]
- [[Java - Enum e Record]]
- [[Java - Exceções Personalizadas e Validação]]
- Aula de origem: [[2026-12-16 - Orientação a Objetos em Java]]
