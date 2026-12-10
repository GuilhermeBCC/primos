---
id: Z-101
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: tarefas.js
origem: T-272 (revisao critica, critico-T272-s1)
ator_fechamento: sub-orq1210-d
criado_em: 2026-10-26
atualizado_em: 2026-12-10
---

# Z-101 — Frequencia do descompasso entre OP aceita e tarefa criada por tarefas.js create (completa Z-100)

## O que esta errado

`tarefas.js create --origem OP-NNN` nao move a OP de `aceita` para `em_tarefa` (nem recusa OP `aberta`), e a frequencia que Z-100 diz nao ter medido esta em RES-T-272 sec. 4.D (outbox/codigo/medir_poshoc_t272.js, chave P10_D_v4_aceite, reproduzida por mim): em 43 tarefas com OP de origem, 26 passaram por `planejar.js`, 16 tiveram o `em_tarefa` replicado a mao pelo planejador (todas desde 2026-09-08) e 1 ficou sem registro de aceite (T-268 -> OP-941). Z-100 deve citar 16 em 43 de replica manual e 1 em 43 sem decisao.

## O menor conserto

Em `createTask` (`research/ferramentas/tarefas.js`), quando `--origem OP-NNN` apontar OP `aceita`, gravar a passagem para `em_tarefa` no mesmo ato; recusar OP `aberta` (a decisao de aceitar e do planejador, `planejador.md` sec. 3). Morre se a verificacao em copia do repositorio mostrar que a OP ja fica em `em_tarefa` apos `create`, ou se `medir_poshoc_t272.js` nao reproduzir 26/16/1. Ganho em passos: 17 de 43 (< 18 do limiar de T-272), logo e correcao de consistencia, nao simplificacao medida.
