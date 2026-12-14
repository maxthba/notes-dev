---
tags:
  - aula
  - java
date: 2026-12-09
modulo: Java
title: "Aula · 09/12/2026 — Introdução ao Java"
description: "Visão geral do ecossistema Java (JVM, JDK e versões LTS), estrutura básica de um programa, tipos primitivos e de referência, armadilhas de precisão binária (double) e modelagem financeira exata com BigDecimal."
---

# Aula · 09/12/2026 — Introdução ao Java

> **Resumo do dia:** Visão geral do ecossistema Java (JVM, JDK e versões LTS), estrutura básica de um programa, tipos primitivos e de referência, armadilhas de precisão binária (`double`) e modelagem financeira exata com `BigDecimal`.

## Matérias abordadas hoje
- [[Ecossistema Java, JVM, JDK e Versões LTS]] 
- [[Estrutura Básica, Compilação e Convenções em Java]]
- [[Tipos Primitivos, Referência, Precisão e Imutabilidade]] 
- [[Precisão Monetária, BigDecimal e Arredondamento em Java]] 

---

## Como a IA entra a partir desta semana

- **Nível 2 (A IA ajuda a entender, não a entregar a solução):** O papel da inteligência artificial muda de "geradora de código pronto" para **tutora técnica**. Em vez de pedir que ela resolva o exercício por você, use-a para esclarecer conceitos, comparar abordagens e entender o *porquê* de um comportamento da linguagem.
- **A etapa manual vem sempre antes:** Nunca comece um problema abrindo o chat da IA. Leia o requisito, desenhe a lógica no papel ou no editor e escreva a sua própria tentativa primeiro — o aprendizado só acontece quando você enfrenta a dúvida antes de buscar apoio.
- **Planejar (Formular hipóteses de onde o código pode errar):** Antes de pedir ajuda ou rodar testes, analise o seu código e levante hipóteses sobre possíveis falhas (ex.: *"Será que aqui ocorre divisão inteira?"*, *"Esse cálculo pode gerar overflow?"* ou *"Faltou definir o `RoundingMode`?"*). Perguntas específicas geram respostas muito melhores.
- **Monitorar (Classificar cada resposta da IA):** Avalie criticamente tudo o que a IA devolver, sem aceitar sugestões no piloto automático. Classifique cada resposta recebida (por exemplo: **correta e alinhada à regra**, **incompleta / precisa de ajuste** ou **incorreta / inventada**) e valide sempre compilando e testando no JDK 21.
- **Refletir (Reescrever a regra com as suas palavras):** Ao concluir o estudo ou exercício, feche a IA e registre a regra de negócio ou o conceito técnico com **as suas próprias palavras** nas suas anotações. Se você consegue explicar a solução sem consultar o chat, o conhecimento foi consolidado.

> **Ideia-chave:** A partir desta semana, a IA opera no **Nível 2** — ela entra **depois** do seu esforço manual para ajudar você a **planejar** hipóteses de erro, **monitorar** criticamente as respostas e **refletir** reescrevendo cada regra com as suas próprias palavras.

---

## Questões e Exercícios da Aula
- **Pergunta:** Por que `double resultado = 7 / 2;` resulta em `3.0` e não `3.5`?
  - *Resposta:* Porque `7` e `2` são literais inteiros (`int`); o Java executa primeiro a divisão inteira (truncando o `.5` e gerando `3`) para só depois atribuir o valor à variável `double` (`3.0`). Veja em [[Tipos Primitivos, Referência, Precisão e Imutabilidade#Conversão e Divisão Inteira]].
- **Pergunta:** Por que comparar dois `Integer` com <code>&#61;&#61;</code> funciona nos testes com o valor `100`, mas falha em produção com o valor `200`?
  - *Resposta:* Porque a JVM faz cache de objetos `Integer` entre `-128` e `127` (reutilizando a mesma referência). Acima de `127`, cria objetos separados na memória, fazendo <code>&#61;&#61;</code> retornar `false`. Veja em [[Tipos Primitivos, Referência, Precisão e Imutabilidade#Wrapper, Autoboxing e Comparação]].

## Casos Reais / Exemplos Citados
- **Núcleos bancários (*Core Banking*):** Sistemas financeiros que rodam há décadas na JVM aproveitando a retrocompatibilidade (arquivos `.class` do Java 8 rodando em JVMs 21/25) e pausas menores que 1 ms com o *Garbage Collector* **ZGC** ([[Ecossistema Java, JVM, JDK e Versões LTS]]).
- **Bug de precisão financeira com `double`:** Soma `0.1 + 0.2` resultando em `0.30000000000000004` pela limitação dos 52 bits da mantissa no padrão IEEE 754 e divergência de centavos nos juros entre app e extrato ([[Precisão Monetária, BigDecimal e Arredondamento em Java]]).
