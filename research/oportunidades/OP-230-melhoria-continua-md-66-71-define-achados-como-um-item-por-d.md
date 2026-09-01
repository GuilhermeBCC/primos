---
id: OP-230
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-073 (parecer de agente-3)
papel_alvo: revisor-critico
criado_em: 2026-08-19
medido_em:
  - research/ferramentas/retrospectiva.js@9df35661cbb0
  - research/tarefas/T-073/bundle/arquivos/research/ferramentas/retrospectiva.js@a0f8f83fa3dd
  - research/tarefas/T-073/bundle/arquivos/research/governanca/protocolos/melhoria-continua.md@2d7584ef7c63
atualizado_em: 2026-08-31
---

# OP-230 — melhoria-continua.md:66,71 define '## Achados' como um item por defeito de processo e diz que cada achado vira oportunidade tipada, e o codigo ja diverge: 3 dos 10 achados de retrospectiva.js sao tipo registro e 2 tem severidade fora de EMITEM

## Oportunidade

`melhoria-continua.md` define `## Achados` como "um item por defeito de processo" e diz que
"cada achado vira oportunidade tipada ... tipo `defeito`", e `retrospectiva.js` ja emite
achados que nao sao nem uma coisa nem outra.

## Por que vale

Medido no parecer RC-T-073, no fonte vivo de `research/ferramentas/retrospectiva.js`:

| medida | valor | linhas |
|---|---|---|
| achados totais em `achados()` | 10 | 376-455 |
| com `tipo: "registro"` (nao `defeito`) | 3 | 400, 433, 439 |
| com severidade fora de `EMITEM` = {alta, media} | 2 (`baixa`) | 433, 439 |

`melhoria-continua.md:66` diz `## Achados` — um item por **defeito de processo**; a linha 71
diz que **cada** achado vira oportunidade tipada `defeito`. Os dois enunciados sao falsos
no codigo de hoje: `labs-sem-objeto`, `gargalo-por-estado` e `op-para-lab` sao `registro`, e
os dois ultimos nunca chegam a `emitir()` porque a linha 484 filtra por `EMITEM`.

**A divergencia e ANTERIOR a T-073** — `op-para-lab` e `labs-sem-objeto` ja eram assim — e
por isso foi registrada como oportunidade e nao como achado contra aquela entrega. T-073 so
tornou a divergencia visivel ao acrescentar deliberadamente um terceiro `registro`/`baixa`.

O que se perde ao nao fazer: o protocolo continua descrevendo uma secao que o codigo nao
produz, e quem le "cada achado vira oportunidade" conclui que nomear algo em `## Achados`
basta para po-lo na fila — conclusao que T-073 e OP-229 acabaram de medir como falsa.

## Custo estimado

Baixo, e a decisao e que e cara: ou o protocolo passa a reconhecer `registro` como classe
legitima de achado que NAO vira fila, ou o codigo para de emitir achado que nao vira fila.
Sao caminhos opostos e a escolha e do dono do protocolo, nao do executor.

## Critério de morte

Se, depois da mudanca, `melhoria-continua.md` e `retrospectiva.js` ainda divergirem — isto
e, se a contagem de achados com `tipo != "defeito"` OU com severidade fora de `EMITEM`
continuar > 0 enquanto o protocolo mantiver "um item por defeito de processo" e "cada achado
vira oportunidade tipada" — a tarefa derivada falhou.

## Busca de duplicata

Buscado por termo exato `EMITEM`, `melhoria-continua`, `oportunidade tipada` e `registro`
em `research/oportunidades/`. OP-229, aberta no mesmo parecer, mede a diferenca entre corpo
de projecao e achado; esta mede a diferenca entre o que o protocolo diz que `## Achados` e
e o que o codigo poe la. Nao encontrada duplicata.

## Decisão

Conferido em 2026-08-31: a divergência ainda existe. `melhoria-continua.md` linhas 65-71
ainda dizem "um item por defeito de processo" e "cada achado vira oportunidade tipada ...
tipo `defeito`". `retrospectiva.js` ainda emite 3 achados `tipo: "registro"`
(`labs-sem-objeto` linha 470, `gargalo-por-estado` linha 503, `op-para-lab` linha 538) e 2 com
`severidade: "baixa"` fora de `EMITEM = {"alta","media"}` (linha 572): `gargalo-por-estado` e
`op-para-lab`. A própria oportunidade já identifica que consertar isto é escolher entre dois
caminhos opostos — o protocolo passar a reconhecer `registro`/`baixa` como classe legítima de
achado que não vira fila, ou o código parar de emitir achado que o protocolo não prevê — e
que "a escolha é do dono do protocolo, não do executor". Não é conserto textual isolado: é
decisão de mérito sobre o que `melhoria-continua.md` (norma protegida) define como achado,
cruzando a barra de `AGENTS.md` §2.5. Estado: aceita — bloqueio real de mérito, não falta de
tempo.
