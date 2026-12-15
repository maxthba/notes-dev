<%*
const modulos = ["Arquitetura de Software", "Git e GitLab", "Java", "IA e Claude Code"];
const pastas = {"Arquitetura": "Arquitetura de Software", "Git e GitLab": "Git e GitLab", "Java": "Java", "IA e Claude Code": "IA e Claude Code"};
const tagsModulo = {"Arquitetura de Software": "arquitetura", "Git e GitLab": "git", "Java": "java", "IA e Claude Code": "ia"};
let modulo = pastas[tp.file.folder(false)];
if (!modulo) modulo = await tp.system.suggester(modulos, modulos) || "";
const tagModulo = tagsModulo[modulo] || "";
const aulas = app.vault.getMarkdownFiles()
  .filter(f => f.path.startsWith("01 - Aulas Diarias/"))
  .map(f => f.basename).sort().reverse();
const aula = await tp.system.suggester(aulas, aulas, false, "Aula de origem (Esc para pular)");
-%>
---
tags: [materia<% tagModulo ? ", " + tagModulo : "" %>]
modulo: <% modulo %>
aula_origem: <% aula ? '"[[' + aula + ']]"' : "" %>
date: <% tp.date.now("YYYY-MM-DD") %>
status: aprendendo
---
# <% tp.file.title %>

> **Material de estudo · <% tp.date.now("DD/MM/YYYY") %>**

## Conceito
(Definição clara e direta do assunto)

## Comparativo / Estrutura
*(opcional: apague se não fizer sentido para o tema)*

| Item | Como funciona | Vantagem / Uso | Desvantagem / Cuidado |
| :--- | :--- | :--- | :--- |
| **Exemplo 1** | | | |
| **Exemplo 2** | | | |

> **Ideia-chave:** (A regra de ouro que não pode ser esquecida sobre esse tema)

## Exemplos Práticos e Casos Reais
- **Exemplo 1:**
- **Caso Real / Incidente:**

## Perguntas de Revisão
- **Pergunta 1?** Resposta curta.

<!-- status: aprendendo | revisar | dominado -->
