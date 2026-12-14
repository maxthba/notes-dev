---
tags:
  - materia
  - gitlab
  - gitlab/plataforma
modulo: Git e GitLab
aula_origem: "[[2026-12-01 - GitLab]]"
date: 2026-12-01
status: aprendendo
description: "O que uma plataforma como o GitLab oferece, repositório local e remoto, e onde o GitLab pode rodar."
---

# GitLab - Plataforma e Hospedagem

> **Material de estudo · 01/12/2026**

## O que é uma plataforma como o GitLab
É um serviço de hospedagem de repositórios Git com funcionalidades integradas para colaboração e automação do ciclo de desenvolvimento:
- **Issues:** Planejar e registrar demandas.
- **Merge Requests:** Revisar e aprovar alterações no código.
- **CI/CD:** Testar e validar o código automaticamente a cada *push*.
- **Papéis:** Definir quem pode acessar e fazer o quê no projeto.

## Repositório Local e Remoto no GitLab

```mermaid
flowchart TD
    Remote[(Repositório Remoto - GitLab)] -->|1. git clone: baixa cópia completa| DevA[Repositório Local - Dev A]
    DevA -->|2. git commit: salva no local| DevA
    DevA -->|3. git push: envia para o remoto| Remote
    Remote -->|4. git pull: baixa commits novos| DevB[Repositório Local - Dev B]
```

## Recursos do GitLab

| Recurso | Para que serve |
| :--- | :--- |
| 📁 **Grupos e Projetos** | Organizam os repositórios e controlam quem tem acesso a cada projeto. |
| 🐛 **Issues** | Registram tarefas, *bugs*, melhorias e pedidos de funcionalidades. |
| 🔀 **Merge Requests (MR)** | Propõem, discutem e revisam alterações antes de integrá-las ao código principal. |
| ⚙️ **Pipelines (`CI/CD`)** | Executam testes e verificações automáticas a cada alteração enviada. |
| 🔒 **Branches Protegidas** | Impedem alterações diretas ou exclusão em *branches* críticas (ex: `main`). |
| 🛡️ **Papéis (*Roles*)** | Definem o nível de permissão de cada membro no projeto (ex: `Developer`, `Maintainer`). |

## Os mesmos conceitos com outro nome

| GitLab | GitHub |
| :--- | :--- |
| 🔀 **Merge Request (MR)** | **Pull Request (PR)** |
| ⚙️ **GitLab CI/CD** | **GitHub Actions** |
| 📄 **`.gitlab-ci.yml`** | **`.github/workflows/*.yml`** |
| 🏢 **Groups** *(Grupos)* | **Organizations** *(Organizações)* |
| 👥 **Subgroups** *(Subgrupos)* | **Teams** *(Times)* |
| 📋 **Issue Boards** | **GitHub Projects** |
| ✂️ **Snippets** | **Gists** |
| 📦 **Package Registry** | **GitHub Packages** |
| 💻 **Web IDE** | **Codespaces** *(ou `github.dev`)* |
| 🤖 **GitLab Duo** | **GitHub Copilot** |

## Onde o GitLab roda e onde mora o repositório

| Modelo | Quem opera | Onde o código fica | Características e *Trade-offs* |
| :--- | :--- | :--- | :--- |
| ☁️ **GitLab.com (SaaS)** | O próprio GitLab | Nuvem compartilhada do GitLab | Menor custo operacional e manutenção zero, mas menor controle sobre onde o código fica hospedado. |
| 🏢 **Self-Managed** | A própria empresa (ex: o banco) | Infraestrutura própria ou nuvem privada da empresa | Máximo controle sobre segurança, rede e dados, mas exige equipe para instalar, atualizar e operar a plataforma. |
| 🛡️ **GitLab Dedicated** | O próprio GitLab | Instância exclusiva e isolada (*single-tenant*) | Une a baixa carga operacional do SaaS com o isolamento e conformidade exigidos por setores regulados. |

> **Ideia-chave:** A escolha entre os modelos depende de três fatores: **quem opera** a infraestrutura, **onde o código fica** armazenado e o **custo** de manutenção.
