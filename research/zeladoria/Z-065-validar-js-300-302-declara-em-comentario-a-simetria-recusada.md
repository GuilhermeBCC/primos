---
id: Z-065
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: research/ferramentas/validar.js
origem: revisao adversarial da migracao do passivo de DEC-006 7.3, achado 3; conferido por zelador em 2026-09-07
ator_fechamento: agente-1
op: OP-671
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Z-065 — validar.js:300-302 declara em comentario a simetria recusada/encerrada/sem_desfecho e so recusada e sem_desfecho tem verificacao: encerrada nao tem nenhuma, e oportunidades.js encerrar nao pede artefato

## O que esta errado

`research/ferramentas/validar.js:296-329` comenta que `recusada`, `encerrada` e `sem_desfecho`
sao simetricas, mas so `recusada` (linha 296) e `sem_desfecho` (linha 322) tem verificacao:
`encerrada` nao tem nenhuma, e `oportunidades.js encerrar`
(`research/ferramentas/oportunidades.js:364`) exige `--motivo` sem exigir artefato — apesar de
`research/schemas/oportunidade.schema.md` linha 47 pedir o artefato que a resolveu.

## O menor conserto

Nao cabe num ato: promovido em OP-671. A guarda simetrica reprovaria **218 das 398**
oportunidades `encerrada` (medido em 2026-09-07; comando reproduzivel no `## Custo estimado` de
OP-671), entao instala-la quebra o `preflight` na mesma rodada. Decidir o destino desse passivo
— retroagir, anistiar por data, ou redefinir o que a linha 47 do schema cobra — e decisao de
escopo e de norma, e o zelador nao a toma (`papeis/zelador.md` secao 5).
