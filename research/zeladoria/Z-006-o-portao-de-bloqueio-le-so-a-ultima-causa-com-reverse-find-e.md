---
id: Z-006
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/tarefas.js
origem: OP-422
ator_fechamento: zelador
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Z-006 — o portao de bloqueio le so a ultima causa com reverse().find e nao cobre tarefa com varias causas abertas

## O que esta errado

O portao usa `.reverse().find` e enxerga apenas o bloqueio mais recente. Tarefa com duas ou
mais causas de bloqueio ainda abertas passa pelo portao depois de superar so a ultima — foi o
caso que encerrou `OP-418`.

## O menor conserto

Varrer **todas** as causas de bloqueio ainda `abertas` e exigir `--superar-bloqueio`
nomeando cada uma. A parte do ledger (quem fecha oportunidade declarada encerrada so em prosa de
evento) NAO e deste item: se aparecer, promova.

## Procedencia

Migrado de [[research/oportunidades/OP-422-o-portao-que-encerrou-op-418-le-so-o-ultimo-bloqueio-e-nao-c.md]] por regra do dono de 2026-08-26: a fila de oportunidades passa a ser
so ciencia, e ferramenta do fluxo, norma, processo e texto vem para esta fila.
