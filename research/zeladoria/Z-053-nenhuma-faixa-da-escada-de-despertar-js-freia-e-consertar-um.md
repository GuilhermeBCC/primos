---
id: Z-053
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: despertar.js
origem: T-159
ator_fechamento: agente-2
op: OP-632
criado_em: 2026-09-06
atualizado_em: 2026-09-06
---

# Z-053 — nenhuma faixa da escada de despertar.js freia, e consertar uma so muda o gargalo de lugar: medidas tres faixas, 160/160, 113/120 e 6/6 rodadas servindo a mesma ordem a atores ineditos

## O que esta errado

Em `research/ferramentas/despertar.js`, uma ordem que nao muda estado e nao grava telemetria
volta para todo ator inedito, indefinidamente, e isso NAO e propriedade de uma faixa: e o
desenho de varias. Medido em 2026-09-06 por `research/tarefas/T-159/outbox/codigo/medir-rodadas.js`:

1. `resultado_entregue` com porta `PROPOSTAS_PENDENTES` — **160 de 160** rodadas serviram
   `T-127 | revisor-critico | resultado_entregue`, motor vivo, zero linhas em `tentativas.jsonl`.
   Causa em `despertar.js:1460` (o ramo que grava `ordem.reserva_recusada` e faz `break`) contra
   `despertar.js:1432` (`registrarTentativa`, chamada so quando `!ordem.proximo_estado`);
2. escalada por esgotamento (`tipo_ordem: escalada_esgotamento`, papel `diretor`) — **113 de 120**
   rodadas serviram `T-128 | diretor | montando_contexto`, com `proximo: null` em todas.
   ATENCAO, e limite conhecido deste item: esta corrida (V2b) rodou sobre o **prototipo com freio**,
   nao sobre o motor vivo, e T-159 declara que nao mediu se o proprio freio alimenta essa escalada.
   Nao ha medicao de motor vivo para esta faixa;
3. lab parado — **6 de 6** rodadas serviram `LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES | diretor | aberta`,
   motor vivo, sobre raiz sintetica de 3 pastas.

Cada conserto de faixa promove o proximo degrau sem freio a gargalo, e a medicao que o justifica
so aparece depois de o anterior ser consertado — foi o que aconteceu entre `OP-581` e `OP-626`.

<!-- uma frase, com arquivo e linha -->

## O menor conserto

**Nao cabe num ato de zeladoria: promover.** Este item muda **norma** — o que cada degrau da
escada deve fazer quando a ordem servida nao produz progresso —, e `zelador.md` secao 5 manda
promover em vez de consertar. A decisao e do `diretor` ou do dono, nao de um executor, e nao de
um zelador.

O que ja esta enfileirado e NAO substitui isto: `T-161` instala o freio apenas na faixa 1.

<!-- o ato exato que resolve; se nao couber num ato, promova -->
