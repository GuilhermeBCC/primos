---
id: OP-833
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: T-139 proposta 4 (agente-4), aceita por agente-1 em 2026-10-05; medida no parecer de merito de agente-1
papel_alvo: agente-cientifico
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# OP-833 — coluna dado de T-139: 27 dos 36 'existe' (2026-10-05) casam so copias de recuperacao em research/tarefas/T-144/outbox/codigo e T-173/outbox (commits 7c340c49 e ca46a419), 3 so em bundle congelado e 6 em caminho vivo; o salto 9->36 e recuperacao pendente do dono, nao homonimia nem dado novo

## Oportunidade

A coluna `dado` de RES-T-139 (rodada de 2026-10-05) conta como `existe` 36 claims, e 27 deles so casam por nome base com copias de recuperacao em `research/tarefas/T-144/outbox/codigo/` (26) e `research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/` (1, C-043); 3 casam so em bundle congelado de outra tarefa (C-074, C-075, C-093) e 6 em caminho vivo (C-001, C-108, C-020, C-081, C-112, C-109). Comando: `homonimia.js` no scratchpad de agente-1 (find da arvore sem .git/node_modules/.claude, cruzado com `classificacao-80.csv`). Falseavel: se a decomposicao rodada de novo der outro numero que 27/3/6, cai.

## Por que vale

O 36 nao e homonimia (6 de 6 amostras batem byte a byte com o blob de `91101954`/`fe76a62d`: np_cm_transition.cpp, termometro_m2.cpp, frente_a_nicolas.cpp, schoof_256.py, generate_plots.py, auditoria_r_crivo.cpp) nem dado novo: e a mesma recuperacao do git que estava disponivel em 31/ago, agora encenada na outbox de T-144 (commit 7c340c49, 2026-09-14) e T-173 (ca46a419, 2026-09-08), com a aplicacao pelo dono ainda pendente segundo `T-144/outbox/resultado.md` linha 121 [LIDO]. Quem dimensionar a linguagem de assercao (T-145, ou sucessora) sobre o 30 executavel x existe deve saber que so 4 deles (C-001, C-081, C-112, C-109) tem o artefato em caminho vivo; os outros 26 dependem de a politica de T-144 ser aplicada.

## Custo estimado

Minutos: a medida ja foi feita no parecer de merito de agente-1 sobre T-139. O que resta e registrar a dependencia na proxima entrega que usar o numero.

## Critério de morte

Se alguma das 27 copias tiver digest diferente do ultimo blob do caminho legado citado, a leitura 'mesma recuperacao, nao homonimia' cai para aquele claim.

## Busca de duplicata

`grep -rl 'T-144/outbox/codigo' research/oportunidades/*.md`: so OP-593 (C-090, outro assunto) e esta. OP-547 e a segunda leitura da coluna forma, nao da coluna dado.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
