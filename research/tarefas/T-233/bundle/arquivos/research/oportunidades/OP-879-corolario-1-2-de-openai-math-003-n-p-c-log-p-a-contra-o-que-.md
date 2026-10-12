---
id: OP-879
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: T-225
criado_em: 2026-10-09
atualizado_em: 2026-10-10
---

# OP-879 — Corolario 1.2 de openai/math 003 (n(p) <= C (log p)^A) contra o que o projeto tem sobre menor nao-residuo, incluindo F-03/C-081 onde n(p) e cota inferior de omega

## Oportunidade

O Corolario 1.2 de openai/math 003 (n(p) <= C (log p)^A; raiz quadrada deterministica mod p em tempo polinomial; 003a excerto l.285-308) supera, contradiz ou tira precedencia de alguma afirmacao do projeto sobre menor nao-residuo, incluindo F-03/C-081, onde n(p) entra como cota inferior de omega(P_p).

## Por que vale

Proposta 4 de T-225, aceita em RC-T-225. O bundle de T-225 nao cobria o tema (fora dos Obj 1/5/6); research/evidencias/n-menor-nao-residuo.js foi visto no disco sem ser lido.

## Custo estimado

Uma tarefa de literatura do mesmo porte de T-225, com 003a ja congelado em fontes-t225/.

## Critério de morte

Morre se nenhuma afirmacao do projeto sobre n(p) existir alem de citacao de literatura (Graham-Ringrose em C-081), medido com controle positivo.

## Busca de duplicata

grep -l -i -E "nao.residuo|não.resíduo|nonresidue" em research/oportunidades/OP-*.md (sem .log): OP-014, OP-105, OP-106, OP-206, OP-279, OP-641, OP-644 (familia C-081/MED-C081, n(p) como cota inferior). Nenhuma trata cota SUPERIOR de n(p) nem 003; vizinhas, nao duplicatas.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
