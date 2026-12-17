---
title: "Java - Exceções Personalizadas e Validação"
description: "Hierarquia de exceções próprias que carregam motivo e dados, e a regra de validar tudo antes de mudar o estado do objeto."
tags:
  - materia
  - java
  - java/excecoes
modulo: Java
aula_origem: "[[2026-12-16 - Orientação a Objetos em Java]]"
date: 2026-12-16
status: aprendendo
---

# Java - Exceções Personalizadas e Validação

> **Material de estudo · 16/12/2026**

## Uma exceção própria carrega o motivo e os dados, para quem chama poder responder ao cliente

```mermaid
flowchart BT
    A[ProdutoNaoEncontradoException] --> C[EstoqueException]
    B[EstoqueInsuficienteException] --> C
    C --> D[RuntimeException]
```

```java
public class EstoqueException extends RuntimeException {
    public EstoqueException(String mensagem) { super(mensagem); }
}

public class ProdutoNaoEncontradoException extends EstoqueException {
    public ProdutoNaoEncontradoException(String produto) {
        super("produto não encontrado: " + produto);
    }
}

public class EstoqueInsuficienteException extends EstoqueException {
    private final String produto;
    private final int pedido;
    private final int disponivel;

    public EstoqueInsuficienteException(String produto, int pedido, int disponivel) {
        super("estoque insuficiente de " + produto + ": pedido " + pedido + ", disponível " + disponivel);
        this.produto = produto;
        this.pedido = pedido;
        this.disponivel = disponivel;
    }

    public int getDisponivel() { return disponivel; }
}
```

```java
import java.util.HashMap;
import java.util.Map;

public class Estoque {
    private final Map<String, Integer> quantidades = new HashMap<>();

    public void repor(String produto, int qtd) {
        quantidades.merge(produto, qtd, Integer::sum);
    }

    public void retirar(String produto, int qtd) {
        Integer disponivel = quantidades.get(produto);
        if (disponivel == null) {
            throw new ProdutoNaoEncontradoException(produto);
        }
        if (qtd > disponivel) {
            throw new EstoqueInsuficienteException(produto, qtd, disponivel);
        }
        quantidades.put(produto, disponivel - qtd);
    }
}

// quem chama decide como responder ao cliente
try {
    estoque.retirar("pizza", 5);
} catch (EstoqueInsuficienteException e) {
    System.out.println("Só temos " + e.getDisponivel() + " unidades.");
} catch (EstoqueException e) {
    System.out.println(e.getMessage());
}
```

## Falhar sem deixar rastro: valide tudo antes de mudar o estado

**❌ Muda antes, confere depois**
```java
public void adicionar(String produto, int qtd) {
    itens.add(produto);                     // 1. já mudou a lista
    total = total.add(preco(produto, qtd)); // 2. já mudou o total
    estoque.retirar(produto, qtd);          // 3. lança exceção aqui...
}
// ...e o pedido fica com um item e um total que nunca foram pagos nem separados
```

**✅ Confere tudo, muda depois**
```java
public void adicionar(String produto, int qtd) {
    if (fechado) throw new IllegalStateException("pedido fechado");
    if (qtd <= 0) throw new IllegalArgumentException("quantidade inválida");
    estoque.retirar(produto, qtd);          // se falhar, nada no pedido mudou

    itens.add(produto);                     // só chega aqui se tudo deu certo
    total = total.add(preco(produto, qtd));
}
```

> [!warning] Regra
> Valide primeiro, mude o estado por último. Se der exceção, o objeto continua exatamente como estava.


## Perguntas de Revisão
- **Por que criar uma exceção própria em vez de lançar `RuntimeException`?** Para carregar o motivo e os dados (ex.: quantidade disponível) e deixar quem chama responder ao cliente de forma específica.
- **Por que `EstoqueInsuficienteException` estende `EstoqueException`?** Para permitir tratar o caso específico ou capturar toda a família de erros de estoque de uma vez.
- **O que significa falhar sem deixar rastro?** Validar tudo antes de mudar o estado: se der exceção, o objeto continua exatamente como estava.

## Veja também
- [[Java - Classes, Objetos e Identidade]]
- [[Java - Construtores e static]]
- [[Java - Encapsulamento e os Quatro Pilares]]
- [[Java - Herança, Interfaces, Polimorfismo e Composição]]
- [[Java - Enum e Record]]
- Aula de origem: [[2026-12-16 - Orientação a Objetos em Java]]
