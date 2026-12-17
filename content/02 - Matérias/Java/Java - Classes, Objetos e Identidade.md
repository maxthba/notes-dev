---
title: "Java - Classes, Objetos e Identidade"
description: "Origem da orientação a objetos, classe como molde e objeto como instância com estado próprio, e a diferença entre identidade (==) e igualdade (equals)."
tags:
  - materia
  - java
  - java/oo
modulo: Java
aula_origem: "[[2026-12-16 - Orientação a Objetos em Java]]"
date: 2026-12-16
status: aprendendo
---

# Java - Classes, Objetos e Identidade

> **Material de estudo · 16/12/2026**

## A orientação a objetos nasceu em 1967 para simular o mundo, e a turma já usa objetos desde a semana 3
```mermaid
flowchart LR
    A["1967 · Simula 67<br/>Dahl e Nygaard (Noruega)<br/>classes e objetos para simulação"] --> B["1972 · Smalltalk<br/>Alan Kay (Xerox PARC)<br/>tudo é objeto, troca de mensagens"]
    B --> C["1985 · C++<br/>Bjarne Stroustrup<br/>OO chega à indústria sobre o C"]
    C --> D["2026 · Java na turma<br/>String, Scanner, BigDecimal<br/>objetos desde a semana 3"]
```

| Ano | Linguagem | O que trouxe |
|-----|-----------|--------------|
| 1967 | Simula 67 | Criou os conceitos de **classe**, **objeto** e **herança** para simular sistemas do mundo real |
| 1972 | Smalltalk | Popularizou o termo "orientação a objetos": tudo é objeto e objetos conversam por **mensagens** |
| 1985 | C++ | Levou a OO para a indústria, adicionando classes ao C |
| 2026 | Java (hoje) | A turma já usa objetos (`String`, `Scanner`, `BigDecimal`) desde a semana 3 |

> [!info] Ideia central
> A OO nasceu para **modelar o mundo real**: cada coisa do sistema vira um objeto com dados (estado) e comportamentos (métodos).

## Classe é a receita e o objeto é o bolo: cada um com o próprio estado, os mesmos métodos
A **classe** é o molde (a receita): define quais dados e quais comportamentos os objetos terão. O **objeto** é uma instância criada a partir dela (o bolo): cada um guarda o **próprio estado**, mas todos compartilham os **mesmos métodos**.

**Java**
```java
public class Bolo {
    String sabor;          // estado (atributo)
    int fatias;

    Bolo(String sabor, int fatias) {
        this.sabor = sabor;
        this.fatias = fatias;
    }

    void comerFatia() {    // comportamento (método)
        fatias--;
    }

    public static void main(String[] args) {
        Bolo b1 = new Bolo("chocolate", 8);
        Bolo b2 = new Bolo("cenoura", 8);
        b1.comerFatia();
        System.out.println(b1.sabor + ": " + b1.fatias); // chocolate: 7
        System.out.println(b2.sabor + ": " + b2.fatias); // cenoura: 8
    }
}
```

**Python**
```python
class Bolo:
    def __init__(self, sabor, fatias):
        self.sabor = sabor      # estado
        self.fatias = fatias

    def comer_fatia(self):      # comportamento
        self.fatias -= 1

b1 = Bolo("chocolate", 8)
b2 = Bolo("cenoura", 8)
b1.comer_fatia()
print(b1.sabor, b1.fatias)  # chocolate 7
print(b2.sabor, b2.fatias)  # cenoura 8
```

> [!tip] Regra
> Mudar o estado de um objeto (`b1`) não afeta os outros (`b2`), porque cada `new` cria um objeto novo na memória.

## Dois objetos com os mesmos dados não são o mesmo objeto, e uma classe comum nem sabe que são iguais
```text
$ java Identidade.java
classe comum, a == b:      false
classe comum, a.equals(b): false
```

| Comparação | O que compara | Resultado aqui |
|------------|---------------|----------------|
| `a == b` | **Identidade**: se as duas variáveis apontam para o mesmo objeto na memória | `false` (são dois `new`) |
| `a.equals(b)` | **Igualdade**: na classe comum, herda de `Object`, que faz o mesmo que `==` | `false` (a classe não sabe comparar os dados) |

> [!warning] Regra
> Para dois objetos com os mesmos dados serem considerados iguais, a classe precisa **sobrescrever `equals()`** (e `hashCode()`). Desde o Java 16, um `record` já gera isso automaticamente.


## Perguntas de Revisão
- **Qual a diferença entre classe e objeto?** A classe é o molde que define dados e comportamentos; o objeto é uma instância criada com `new`, com o próprio estado.
- **Por que `a == b` dá `false` para dois objetos com os mesmos dados?** Porque `==` compara identidade: são dois objetos diferentes na memória.
- **Por que `a.equals(b)` também dá `false` numa classe comum?** Porque ela herda o `equals()` de `Object`, que compara identidade. É preciso sobrescrever `equals()` e `hashCode()`, ou usar `record`.

## Veja também
- [[Java - Construtores e static]]
- [[Java - Encapsulamento e os Quatro Pilares]]
- [[Java - Herança, Interfaces, Polimorfismo e Composição]]
- [[Java - Enum e Record]]
- [[Java - Exceções Personalizadas e Validação]]
- Aula de origem: [[2026-12-16 - Orientação a Objetos em Java]]
