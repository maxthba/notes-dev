---
tags:
  - materia
  - dev
aula_origem: "[[2026-11-25 - Arquitetura de Software]]"
status:
---
# Segurança de Dependências

> **Material de estudo · 26/11/2026**
## Casos reais de segurança 
1. **bibliotecas:** codigo pronto que outra pessoa escreve.
2. **dependencias:** biblioteca que o seu projeto usa.
3. **dependencias transitiva:** a que a sua dependencia usa.
4. você pode usar uma biblioteca sem saber que ela esta lá.

### Log4Shell 
- falha no Log4j, **versão 2.0-beta9 a 2.14.1**.
- atacante sem autenticação executava codigo remoto.
- Biblioteca de registro de logs usada em muito sistemas.
- Falha acidental, não código malicioso.

### Backdoor do xz utils
- Parte do backdoor só nos tarballs das **versões 5.6.0 e 5.6.1**.
- O resto, ofuscado, em arquivos de teste de repositorio
- Ação intencional, não erro.
- Descoberto por Andres Freund: **logins SSH com muitas CPU e erros do valgrind**.
### event-stream (2018)
- Pacote do npm usado por outros pacotes
- Novo mantenedor assumiu o pacote por engenharia social
- Adicionou a dependencia flatmap-stream


### Resolução CMN 4.893
- Exige politica de segurança cibernetica
...

## O que é homologar uma biblioteca

- Inventratio de tudo o que o sistema usa.
- Remover o que não se usa.
- Usar só fones oficiais.
- Monitorar CVEs das versões em uso.
- Ferramentas de SCA ajudam a automatizar.