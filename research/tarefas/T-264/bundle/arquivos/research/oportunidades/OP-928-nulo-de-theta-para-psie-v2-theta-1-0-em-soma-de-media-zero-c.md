---
id: OP-928
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: RC-T-248
criado_em: 2026-10-13
atualizado_em: 2026-10-14
---

# OP-928 — Nulo de theta para psiE v2: theta ~1.0 em soma de media zero com R2 0.83 nao tem modelo nulo (como T-245 fez para mu)

## Oportunidade

A 10^8, theta de psi_E com v2 (1.0032, R2 0.8301, tabelas/resumo.tsv de T-248) e a regressao log-log de uma soma que, pelo tamanho do valor final (-1,7e7 contra 7,2e10 do original), nao tem drift; um nulo de 20+ realizacoes (a_p simetrico aleatorio de mesmas normas) dara a distribuicao de theta e dira se 1.0 e o esperado da regressao ou um efeito.

## Por que vale

RES-T-248 §4 item 2 declara nao ter verificado por que theta v2 nao cai a 0.5; sem nulo, nao se pode dizer se 'nao mede nada' (juizo) e fato. T-245 fez isso para mu e mostrou desvio-padrao do theta de 0,13 e 0,07.

## Custo estimado

Baixo a medio: reaproveita psie_v2 e o gerador de nulo de T-245; 20 realizacoes a 10^7 custam ~25 s cada.

## Critério de morte

Falha se o theta de ψ_E v2 a 10^8 cair dentro de +-2 sigma do nulo e o nulo tiver theta proximo de 1.0: entao e artefato da regressao, e a conclusao 'nao mede nada' fica confirmada sem nova tarefa.

## Busca de duplicata

Medido por: node research/ferramentas/busca-literal.js nao rodado; leitura de RES-T-245 §4 e RES-T-248 §4 apenas. Nao e afirmacao de ausencia.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
