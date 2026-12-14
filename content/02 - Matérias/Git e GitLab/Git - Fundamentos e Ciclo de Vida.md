---
tags:
  - materia
  - git
  - git/fundamentos
modulo: Git e GitLab
aula_origem: "[[2026-11-30 - Git]]"
date: 2026-11-30
status: aprendendo
description: "O que é o Git, centralizado vs. distribuído, snapshots, os três estados dos arquivos e os objetos internos."
---

# Git - Fundamentos e Ciclo de Vida

> **Material de estudo · 30/11/2026 a 01/12/2026**

## Conceito e Objetivos
O **Git** é um sistema de controle de versão distribuído usado para guardar o histórico de cada arquivo, comparar versões, identificar quem mudou o quê e quando, voltar a estados anteriores e permitir que várias pessoas trabalhem no mesmo código simultaneamente.

- **Objetivos de projeto:** Velocidade, design simples, suporte a milhares de branches paralelas e arquitetura 100% distribuída (cada clone tem o histórico inteiro, quase tudo funciona sem rede e qualquer repositório sincroniza com qualquer outro).

## Centralizado vs. Distribuído
| Modelo | Onde fica o histórico | Trabalho Offline | Resiliência |
| :--- | :--- | :--- | :--- |
| **Centralizado** | Apenas no servidor central. | Sem rede não trabalha. | Se o servidor cair, a equipe toda para. |
| **Distribuído (Git)** | Em cada cópia (clone) local. | Funciona normalmente offline. | Alta; cada clone possui o histórico completo. |

## Snapshots, Não Diferenças
Em vez de salvar apenas listas de linhas modificadas, o Git registra uma "foto" (**snapshot**) de todos os arquivos a cada commit:
- Se um arquivo não mudou em relação ao commit anterior, o Git não o duplica — guarda apenas uma referência ao mesmo conteúdo.
- O `diff` é calculado na hora comparando duas fotos, o que torna muito rápido voltar a um commit antigo.

## Os Três Estados e o Fluxo dos Arquivos
```text
[Árvore de Trabalho (Working Directory)] -> Arquivos no disco (Modificados)
       │
       ├──► git add
       ▼
[Área de Preparação (Staging Area / Index)] -> Arquivos preparados
       │
       ├──► git commit
       ▼
[Repositório Local (.git)] -> Histórico consolidado na máquina
       │
       ├──► git push
       ▼
[Repositório Remoto (GitHub / GitLab)] -> Código compartilhado na nuvem
```

## Arquitetura Interna: SHA-1 e Objetos

### Hash SHA-1 e Integridade
- O Git calcula um código único de **40 caracteres** a partir do conteúdo do objeto; o mesmo conteúdo sempre gera o mesmo código, que funciona como o nome do objeto no banco interno (`git log --oneline` mostra apenas os primeiros caracteres).
- **Integridade do histórico:** Como o SHA-1 é calculado sobre tudo o que o commit guarda (incluindo o commit pai), qualquer alteração antiga muda o hash e é detectada imediatamente.

### Os Três Objetos (`objects/`)
| Objeto | O que guarda |
| :--- | :--- |
| **Blob** | O conteúdo bruto de um arquivo. |
| **Tree** | Representa uma pasta, com nomes de arquivos e referências a **Blobs** e outras **Trees**. |
| **Commit** | Aponta para a **Tree** raiz do snapshot, além de guardar autor, data, mensagem e o hash do commit pai. |

## Estrutura de Pastas de um Repositório
```text
meu-projeto/
├── .git/              # Histórico e configuração do repositório
│   ├── HEAD           # Aponta para a branch atual
│   ├── index          # Área de preparação (staging)
│   ├── objects/       # Conteúdo guardado pelo Git (blobs, trees e commits)
│   └── refs/heads/    # Os nomes das branches
├── .gitignore         # Padrões de arquivos/pastas que o Git deve ignorar
└── README.md          # Documentação inicial do projeto
```

> **Ideia-chave:** O `.gitignore` é um arquivo de texto na raiz do projeto (opcional) onde cada linha define um padrão de arquivo ou pasta para não rastrear arquivos pessoais ou gerados — mas o próprio `.gitignore` vai para o histórico como qualquer outro arquivo.
