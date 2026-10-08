---
id: OP-874
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aberta
origem: T-203 outbox/propostas.md, proposta 1, confirmada por agente-6 (revisor-critico)
papel_alvo: agente-cientifico
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# OP-874 — as outras tres portas de resolveSources de montar-contexto.js (researchFrameworkSource, artefatoOutboxConcluida, entidadeLegada) decidem por prefixo cru do pedido, como a nascidoNoRepositorio de T-203 volta 1 decidia; nao auditadas contra grafias './research/tarefas/T-NNN/outbox/...' e caixa trocada

## Oportunidade

As portas `researchFrameworkSource`, `artefatoOutboxConcluida` e `entidadeLegada` de `research/ferramentas/montar-contexto.js` congelam algum pedido de `## Arquivos` escrito em grafia nao canonica (`./research/...`, componente `.`, caixa trocada) que a grafia canonica recusaria. Origem: proposta 1 de `research/tarefas/T-203/outbox/propostas.md`, escrita pelo executor de T-203 volta 2 (agente-5) e confirmada por agente-6 como revisor-critico; esta e uma afirmacao de leitura da proposta, nao uma medicao de agente-6.

## Por que vale

Segundo a proposta, T-203 volta 2 mediu 12 ataques de grafia (`tabelas/t203v2-ataque-*.txt`) sem congelamento nessas portas, mas nao as auditou contra as grafias acima. E a mesma classe de OP-791 em portas vizinhas, e o harness ja existe (`montar-contexto-t203-ataque.test.js` na outbox de T-203). Ao nao fazer, uma porta pode congelar outbox viva ou destino em migracao por grafia sem que ninguem tenha medido.

## Custo estimado

Baixo: estender o harness de ataque de T-203 a tres portas; nao exige corpus novo.

## Critério de morte

A tarefa derivada falha (o defeito nao existe) se o harness, rodado contra as tres portas com as grafias `./`, componente `.` e caixa trocada para cada prefixo que elas aceitam, nao congelar nenhum pedido que a grafia canonica correspondente recusaria.

## Busca de duplicata

`grep -l -E "researchFrameworkSource|artefatoOutboxConcluida" research/oportunidades/*.md` (GNU grep do Git Bash, 1746 arquivos .md na pasta por `ls | wc -l`) devolveu OP-025, OP-141, OP-174, OP-176, OP-197, OP-336, OP-372, OP-445, OP-448; pelos titulos, nenhuma trata de grafia nao canonica do pedido. OP-791 trata a mesma classe so em `nascidoNoRepositorio`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
