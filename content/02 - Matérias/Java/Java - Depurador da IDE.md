---
tags:
  - materia
  - java
  - java/depuracao
modulo: Java
aula_origem: "[[2026-12-10 - Estruturas de Decisão, Laços de Repetição e Depuração]]"
date: 2026-12-10
status: aprendendo
description: "Como usar o depurador da IDE: breakpoints, o ciclo de depuração e a diferença entre Step Over e Step Into."
---

# Java - Depurador da IDE

> **Material de estudo · 10/12/2026**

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

## Perguntas de Revisão
- **Marquei um breakpoint e o programa não pausou. Qual o erro mais comum?** Ter iniciado pelo botão **Run**, que ignora os breakpoints, em vez de **Debug**.
- **Quando usar Step Into em vez de Step Over?** Quando a suspeita é que o erro está dentro do método chamado naquela linha.
