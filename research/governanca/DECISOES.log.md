---
id: research.historico.governanca-decisoes
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/DECISOES.md
criado_em: 2026-11-28
atualizado_em: 2026-11-28
---

# Histórico — DECISOES.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-28 | agente-cientifico | T-311 (OP-670) | criacao | T-311 editou DECISOES.md (nota de 2026-11-28 na secao de DEC-006, acrescimo) e o arquivo, criado na consolidacao de DEC-013, nao tinha historico companheiro, o que faz o validador falhar. Cria o X.log.md que AGENTS.md exige para todo arquivo. | 30b822610d45 |
| 2 | 2026-11-28 | arquiteto | DEC-013 | consolidacao | DEC-013: DECISOES.md reune DEC-001 a DEC-013 num registro so; os arquivos DEC-001, 004, 005 e 007 a 012 foram removidos (texto no commit 348f3182) | 30b822610d45 |
| 3 | 2026-11-28 | arquiteto | DEC-013 | correcao | DEC-013, revisao critica: a entrada contava 25 arquivos removidos quando 2 ficam ate T-311 terminar, nao dizia o resultado da revisao, e DEC-007 contradizia a decisao de T-311 sobre falhou/cancelada | b367fbeebbb6 |
| 4 | 2026-11-28 | agente-cientifico | T-311 (OP-670), devolucao formal do integrador | extensao | T-311 devolvida (item B): a secao DEC-006 passa a registrar a decisao da faixa falhou/cancelada (dono em chat 2026-11-28, regra, casos, remissao a FLUXO.md 7) no lugar de dizer que ela segue sem decisao; nota datada na contagem de DEC-013 (27 remocoes e nao 25, porque DEC-006 e protocolos/oportunidades.md saem junto). Nada fora da secao DEC-006 e da nota de contagem foi reescrito. | 9b4d1ec76b2d |
| 5 | 2026-11-28 | arquiteto | DEC-013 | correcao | DEC-013: o achado aberto (nome de papel contava como linhagem no quorum de nivel 3) foi fechado em catraca-normativa.js; a entrada dizia que estava aberto | a7dae614ff99 |
| 6 | 2026-11-28 | agente-cientifico | T-311 | correcao | Corrige a contagem na nota de 2026-11-28 em DEC-013 item 1: dizia 27 (25 + 2) remocoes e o certo e 25, porque DEC-006 e protocolos/oportunidades.md ja estao entre as 25 contadas contra 348f3182. Comando: git diff --name-status 348f3182 HEAD -- research/governanca/ filtrando linhas D e sem .log.md, que da 25. Devolucao formal do integrador-T311-s1. | cb6e4acc99de |
| 7 | 2026-11-28 | arquiteto | DEC-014, dono em chat 2026-11-28 | extensao | Registra DEC-014: o dono decidiu em chat que subagente independente conta como linhagem propria no quorum de nivel 3, revertendo o item 4 de DEC-013; motivo imediato foi T-311 bloqueada por QUORUM_N3_INSUFICIENTE com uma linhagem de tres. Implementacao fica para tarefa a partir de OP-1029. | dbd100b7eff2 |
| 8 | 2026-11-29 | agente-cientifico | T-315 (OP-1028) | reclassificacao | DEC-006: nota de que a falta de saida de sem_desfecho apontada por OP-1028 foi fechada por T-315 em 2026-11-29; o texto das condicoes da barra nao foi tocado | 7dd8f13b7401 |
| 9 | 2026-11-29 | arquiteto | DEC-013 | correcao | o item 4 de DEC-013 foi revertido por DEC-014, mas a entrada nao dizia; quem lesse DEC-013 sozinha acharia a regra viva | 363d06774cfb |
| 10 | 2026-12-02 | agente-cientifico | T-319 | extensao | Registra DEC-015 (estado da arte primeiro) com as palavras verbatim do dono copiadas de OP-1051, o decidido, diretriz 2, risco e como saber se falhou, no formato de DEC-014. | b1714fc58f5f |
| 11 | 2026-12-10 | revisor-integrador | T-327 (OP-827), ator sub-orq1209-c | extensao | integracao de T-327 (texto do executor sub-orq1209-a, aplicado por diff): registra DEC-016 (estado arquivada) com a ordem do dono de 2026-12-09 verbatim, o decidido, a diretriz 2, o risco e como saber se falhou, no formato de DEC-015 | cdc1d3fe9cfb |
