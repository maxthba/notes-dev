---
tags:
  - materia
  - gitlab
  - gitlab/governanca
  - seguranca
modulo: Git e GitLab
aula_origem: "[[2026-12-02 - Fluxo de Trabalho Issues e Merge Requests]]"
date: 2026-12-02
status: aprendendo
description: "Branch protegida, histórico como registro, o MR como trilha de auditoria e segregação de funções."
---

# Governança, Segurança e Auditoria

> **Material de estudo · 02/12/2026**

## Branch Protegida (*Protected Branch*)
- **O que é:** Uma camada de restrição aplicada pelo projeto sobre *branches* críticas (como `main`, `production` ou `release/*`) para impedir alterações acidentais ou sem revisão.
- **Regras de permissão que ela define:**
  - **Quem pode fazer *push* direto (`Allowed to push`):** Geralmente configurado como **No one** (*Ninguém*), obrigando que toda alteração entre exclusivamente via *Merge Request*.
  - **Quem pode fazer *merge* (`Allowed to merge`):** Restrito a papéis de maior responsabilidade, como **Maintainers** (ou *Developers + Maintainers* conforme a política do time).
- **Travas adicionais de segurança:**
  - **Bloqueio de histórico:** Impede `git push --force` (sobrescrita de histórico) e a exclusão da *branch*.
  - **Pré-requisitos de integração:** Pode exigir que a *pipeline* de CI/CD esteja verde e que exista um número mínimo de aprovações antes de liberar o botão de *Merge*.

> **Ideia-chave:** Proteger a `main` transforma o fluxo de revisão em regra técnica — mesmo que um desenvolvedor tente rodar `git push origin main` por engano no terminal, o GitLab recusa o envio.

## Mensagens de Commit e Histórico

O conteúdo sobre mensagem de commit, Conventional Commits, reorganização e *squash* de commits está em [[Engenharia de Commits e Histórico Limpo]].

## O MR como Trilha de Auditoria

Além de integrar código, o Merge Request funciona como um **registro histórico completo e rastreável** (*audit trail*) de todo o ciclo de vida de uma alteração, garantindo governança, transparência e conformidade (*compliance*).

### O que fica registrado no MR

| Pergunta de Auditoria | Evidência registrada no MR |
| :--- | :--- |
| **Por que a mudança foi feita?** | Vínculo com a **Issue** original (`Closes #N`) e sua justificativa de demanda. |
| **Quem escreveu e o que mudou?** | Autoria dos **commits**, datas e o **diff** exato de cada linha alterada. |
| **O código passou nos testes?** | Resultado e logs do **pipeline de CI/CD** (testes automatizados, *lint* e segurança) antes da integração. |
| **O que foi questionado ou ajustado?** | Histórico de **threads** da revisão, sugestões aplicadas/recusadas e justificativas na conversa. |
| **Quem autorizou a mudança?** | Registro formal de **aprovação** (`Approved by`) conforme as regras de proteção da branch. |
| **Quem integrou e quando?** | Identificação do **Maintainer** que executou o merge, data/hora e o *hash* integrado na `main`. |

### Por que isso importa na prática?
* **Rastreabilidade de ponta a ponta:** Conecta o pedido inicial (Issue) até o código final em um único lugar consultável.
* **Investigação de incidentes (*Post-mortem*):** Se um bug surge em produção, basta encontrar o commit (`git log` / `git blame`) e abrir o MR vinculado para entender o contexto da decisão.
* **Segregação de funções:** Impede alterações unilaterais em branches críticas, comprovando que o código passou por revisão independente antes de ir para produção.
## Segregação de Funções

Princípio de governança e segurança (*Separation of Duties — SoD*) que divide etapas críticas entre pessoas diferentes, impedindo que um único integrante crie, aprove e integre código sozinho em produção.

### Controles Técnicos (configurados no GitLab)
Para que a regra não dependa apenas de combinados informais, a plataforma aplica travas automáticas:

* **Branches protegidas (`Protected Branches`):** Bloqueiam `git push` direto na `main` ou em branches de produção, obrigando toda mudança a passar por um Merge Request.
* **Proibição de autoaprovação:** Impede que o autor do MR — ou qualquer pessoa que tenha enviado commits naquela branch — aprove o próprio pedido.
* **Mínimo de aprovações obrigatórias:** Trava o botão de *Merge* até que um número mínimo de revisores independentes registre aprovação (`Approve`).
* **Reset de aprovações em novos commits:** Revoga automaticamente as aprovações já concedidas caso o autor envie novas alterações após a revisão, exigindo nova conferência.
* **Separação entre quem revisa e quem integra:** Restringe a permissão de executar o *Merge* apenas a papéis específicos (como `Maintainer`), separando os papéis de **Autor** (`Developer`), **Revisor** e **Integrador**.
* **Aprovação por `CODEOWNERS`:** Exige a validação obrigatória dos responsáveis técnicos designados quando arquivos ou diretórios sensíveis são modificados (ex.: infraestrutura, autenticação, pagamentos).
* **Bloqueio por falha de pipeline:** Impede a integração se os testes automatizados, *linters* ou análises de segurança não passarem.

### Divisão de Responsabilidades na Prática

| Etapa | Responsável | O que NÃO pode fazer |
| :--- | :--- | :--- |
| **1. Desenvolvimento** | Autor (`Developer`) | Aprovar o próprio MR ou dar *push* direto na `main` |
| **2. Revisão** | Revisor independente | Alterar o código silenciosamente sem nova validação |
| **3. Integração** | `Maintainer` | Fazer o merge sem as aprovações e o pipeline verde |

## Atributos e Trade-offs do Portão de Revisão

O **portão de revisão** (*review gate* / *quality gate*) é o conjunto de critérios técnicos e humanos exigidos antes que um Merge Request possa ser integrado à branch de destino.

### Atributos de um Bom Portão de Revisão
* **Divisão entre máquina e humano:**
  * **Verificações automatizadas (Pipeline):** Validam tudo o que é objetivo e repetitivo (*lint*, testes unitários, cobertura de código, *build* e varredura de segurança).
  * **Revisão humana:** Foca no que exige julgamento (*design* da solução, regra de negócio, legibilidade e clareza dos testes).
* **Nível de rigor (Bloqueante vs. Informativo):**
  * **Hard gate (bloqueante):** Impede o *merge* se falhar (ex.: testes quebrados, falta de aprovação obrigatória, *threads* não resolvidas).
  * **Soft gate (informativo):** Exibe um alerta, mas não trava a integração (ex.: queda leve na cobertura de testes ou aviso de estilo).
* **Proporcionalidade ao risco:** Exige mais rigor em áreas críticas (ex.: pagamentos, autenticação, infraestrutura via `CODEOWNERS`) e menos burocracia em mudanças de baixo risco (ex.: ajustes de documentação).
* **Critérios objetivos e transparentes:** O autor sabe exatamente o que precisa cumprir para o MR ser aprovado, evitando bloqueios arbitrários.

### Principais Trade-offs

| Dimensão em Conflito | Excesso de Rigor (Portão Pesado) | Falta de Rigor (Portão Frouxo) | Ponto de Equilíbrio |
| :--- | :--- | :--- | :--- |
| **Qualidade e Segurança vs. Velocidade (*Lead Time*)** | Muitas etapas e revisores aumentam a segurança, mas criam filas, atrasam entregas e geram troca de contexto. | *Merges* muito rápidos, porém com alto risco de bugs e regressões em
