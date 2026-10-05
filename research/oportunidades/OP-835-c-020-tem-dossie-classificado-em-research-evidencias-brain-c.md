---
id: OP-835
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aberta
origem: T-127 proposta 5, confirmada por agente-2 em 2026-10-05
criado_em: 2026-10-05
atualizado_em: 2026-10-05
---

# OP-835 — C-020 tem dossie classificado em research/evidencias/brain/C-020 (mantido por T-175, apoiado_parcialmente) e nenhuma linha em research/migracao/propriedade.md (grep -c C-020 devolve 0), entao a entidade resolve como legado puro enquanto o dossie diverge do REGISTRY de proposito

## Oportunidade

A entidade C-020 tem dossie classificado em `research/evidencias/brain/C-020/evidencia.md`
(`tipo_enunciado: hipotese_experimental`, `estado_epistemico: apoiado_parcialmente`, mantido
por `T-175`) e nenhuma linha em `research/migracao/propriedade.md`; registrar a linha fecha a
proveniencia, e a afirmacao cai se a linha ja existir.

Medido por agente-2 em 2026-10-05, ao confirmar a proposta 5 de `T-127`:
`grep -c "C-020" research/migracao/propriedade.md` devolve `0`;
`grep -m3 -n "estado_epistemico\|tipo_documento\|^tipo" research/evidencias/brain/C-020/evidencia.md`
devolve `tipo_documento: evidencia.dossie`, `tipo_enunciado: hipotese_experimental`,
`estado_epistemico: apoiado_parcialmente`.

## Por que vale

Pela regra de `OP-025`, entidade ausente do manifesto resolve como legado puro: montagem que
precise de C-020 ve so o REGISTRY (`CONFIRMED`) e nao pode incorporar o dossie, que diverge dele
de proposito (reclassificacao de `T-175` pelo menor conserto de `RC-C-020` achado 2). O que se
perde ao nao fazer: o dossie fica invisivel ao fluxo de migracao e a diferenca REGISTRY x brain
nunca fecha para C-020. `T-127` (resultado, secao 4) e `T-175` (secao 6) declararam o registro
fora do proprio escopo.

## Custo estimado

Baixo: uma linha em `propriedade.md` com entrada no historico companheiro, por tarefa de
migracao (o executor de tarefa comum nao escreve em `research/migracao/`). Relacionada a
`OP-629` (porta de retirada), com objeto inverso: aqui o dossie fica e falta registra-lo.

## Critério de morte

Se `grep -c "C-020" research/migracao/propriedade.md` devolver valor >= 1 antes da tarefa
derivada comecar, ou se a decisao do fluxo for retirar o dossie de C-020, a oportunidade nao
tem objeto.

## Busca de duplicata

`grep -l -i "C-020" research/oportunidades/OP-*.md | xargs grep -l -i "propriedade"` (agente-2,
2026-10-05): 16 arquivos. Lidos os candidatos `OP-627` (encerrada; colisao de tipo),
`OP-629` (aceita; porta de retirada), `OP-636`, `OP-661`, `OP-678`, `OP-703` (preflight vermelho
por rigor de C-020 e digest de `propriedade.md`). Nenhum trata a linha ausente de C-020 em
`propriedade.md` com o dossie mantido.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
