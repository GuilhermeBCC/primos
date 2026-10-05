---
id: OP-818
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: Z-091 (zeladoria, agente-3, 2026-10-02), promovido por mudar norma de papel (nivel 2)
papel_alvo: planejador
criado_em: 2026-10-02
atualizado_em: 2026-10-05
---

# OP-818 — nenhum papel autoriza por escrito encerrar oportunidade aceita que nao e origem de tarefa: o papel do curador proibe concluir, o do planejador nao nomeia encerrar, e a pratica grava 106 encerramentos como planejador (Z-091)

## Oportunidade

Escrever num papel quem encerra oportunidade `aceita` que nao e origem de tarefa; hoje nenhum papel autoriza o ato por escrito. Lendo `research/governanca/papeis/curador.md` linha 75 (`sed -n 75p`, 2026-10-04), o curador nunca *conclui*; `grep -c encerr research/governanca/papeis/planejador.md` devolve `0`; `grep -n -i encerr research/governanca/papeis/*.md research/governanca/PAPEIS.md` so acha `oportunidades.js encerrar` em `revisor-integrador.md` linha 89, no contexto da origem da tarefa que ele conclui. A pratica diverge: `grep -h "oportunidades.js encerrar" research/oportunidades/*.log.md | awk -F"|" "{print $4}"` agrupado devolve 106 `planejador`, 51 `arquiteto`, 41 `sistema`, 24 `revisor-integrador`, 9 `agente-cientifico` e 0 `curador`. Medicao detalhada e o que o curador ja conferiu por oportunidade: [[research/zeladoria/Z-091-research-governanca-papeis-curador-md-proibe-o-curador-de-co.md]].

## Por que vale

Sem papel que autorize, oportunidades com criterio ja conferido ficam `aceita` e seguram tarefas: medido em 2026-10-04 por `grep -m1 "^estado:"`, `OP-276`, `OP-281`, `OP-313`, `OP-371`, `OP-408` e `OP-810` estao `aceita` e `OP-817` `aberta`; Z-091 registra que `OP-313` e a unica causa viva do bloqueio de `T-066`. O que se perde ao nao fazer: ou o fluxo continua encerrando sem autorizacao escrita (a pratica de 106 linhas), ou para de encerrar e a fila acumula.

## Custo estimado

Pequeno no texto (uma a tres linhas em um papel e em `research/governanca/protocolos/oportunidades.md` §5), mas e mudanca de norma de nivel 2 (`DEC-010`): exige tarefa com tres atores distintos. Caro so na escolha entre as tres saidas listadas em Z-091 (planejador, revisor-integrador fora da origem, ou curador).

## Critério de morte

Morre se um `grep -n -i "encerr"` em `research/governanca/papeis/*.md`, `PAPEIS.md` ou `protocolos/oportunidades.md` achar texto ja vigente que atribua a um papel o encerramento de oportunidade `aceita` fora da origem de tarefa — entao a lacuna era de leitura, nao de norma.

## Busca de duplicata

`grep -l Z-091 research/oportunidades/*.md` (2026-10-02) vazio antes desta. `grep -il "quem encerra\|encerrar oportunidade aceita" research/oportunidades/*.md` (2026-10-04) acha `OP-065`, `OP-371`, `OP-441`, `OP-810`, `OP-817`: as quatro ultimas sao casos concretos que esbarram na lacuna, nenhuma pede a decisao de norma; `OP-065` e encerramento de lab. Sem duplicata.

## Decisão

**Aceita pelo planejador em 2026-10-04 por `planejador-g1`.** Encaminhada para `T-217`.

Seis perguntas: (1) criterio de morte da OP conferido e NAO disparou: `grep -n -i "encerr" research/governanca/papeis/*.md research/governanca/PAPEIS.md research/governanca/protocolos/oportunidades.md` em 2026-10-04 so acha `oportunidades.js encerrar` em revisor-integrador.md linhas 89-91 (origem da tarefa) e encerramento de lab nos demais; oportunidades.md secao 5 nao tem aresta `aceita -> encerrada`. (2) criterio de morte reescrito no escopo da tarefa (escrever norma), com a prova de aplicacao as seis OPs travadas. (3) artefato existe: os arquivos de papel e Z-091. (4) duplicata: nao, OP-371, OP-441, OP-810 e OP-817 sao casos, nenhuma pede a norma (busca da propria OP, aceita como esta). (5) menor conserto: a OP lista tres saidas sem escolher; o planejador nomeia no contrato a saida 2 (estender o ato do revisor-integrador) com a razao por leitura (planejador.md secao 1 proibe o planejador de ler resultado; curador.md linha 75 proibe concluir), e deixa a escolha final ao rito: executor escreve, critico refuta, integrador confere. O planejador NAO decide a norma. (6) cabe num ciclo: tres arquivos de norma.

Norma de nivel 2 (DEC-010, esquema de T-176): quorum do fluxo normal, tres atores distintos. A tarefa proibe executar os encerramentos; eles vem depois da integracao, por quem o texto designar.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
