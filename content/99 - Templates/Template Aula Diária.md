<%*
const modulos = ["Arquitetura de Software", "Git e GitLab", "Java", "IA e Claude Code"];
const tagsModulo = {"Arquitetura de Software": "arquitetura", "Git e GitLab": "git", "Java": "java", "IA e Claude Code": "ia"};
let tema = await tp.system.prompt("Tema da aula");
if (!tema) tema = tp.file.title.startsWith("Sem título") || tp.file.title.startsWith("Untitled") ? "Aula" : tp.file.title;
let modulo = await tp.system.suggester([...modulos, "Outro (digitar)"], [...modulos, "outro"]);
if (modulo === "outro") modulo = await tp.system.prompt("Nome do módulo");
modulo = modulo || "";
const tagModulo = tagsModulo[modulo] || "";
const hoje = tp.date.now("YYYY-MM-DD");
await tp.file.rename(hoje + " - " + tema);
-%>
---
tags: [aula<% tagModulo ? ", " + tagModulo : "" %>]
date: <% hoje %>
title: "Aula · <% tp.date.now("DD/MM/YYYY") %> — <% tema %>"
modulo: <% modulo %>
---
# Aula · <% tp.date.now("DD/MM/YYYY") %> — <% tema %>

> **Resumo do dia:** (1 frase sobre o foco da aula)

## Matérias abordadas hoje
- [[Nome da Matéria 1]]
- [[Nome da Matéria 2]]

## Rascunho e Anotações Rápidas
-

## Questões e Exercícios da Aula
- **Pergunta:**
  - *Resposta:*

## Casos Reais / Exemplos Citados
-

## Pendências / Completar depois
- [ ]
