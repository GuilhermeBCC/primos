---
id: OP-418
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-074 (montagem, agente-1)
papel_alvo: diretor
criado_em: 2026-08-25
medido_em:
  - research/ferramentas/montar-contexto.js@509e48ade793
  - research/ferramentas/tarefas.js@eefd17c22597
  - research/tarefas/T-053/outbox/tabelas/gate_orbitas_s1_311.csv@608d539d7573
atualizado_em: 2026-08-25
---

# OP-418 — sair de bloqueada nao checa a oportunidade que causou o bloqueio: T-074 voltou a fila com OP-372 aberta e o despertar a serviu de novo ao mesmo montador, que remediu o mesmo obstaculo 21h depois

## Oportunidade

`tarefas.js transition` **exige** `--oportunidade OP-NNN` para ENTRAR em `bloqueada`
(porta `BLOQUEIO_SEM_ACHADO`, `tarefas.js:781-783`) e **nao confere nada** para SAIR dela:
a tarefa volta a fila com o achado que a bloqueou ainda `aberta`, e o despertar a serve de
novo como se o obstaculo tivesse caido.

Medido em `T-074`, nos eventos da propria pasta:

| evento | quando (UTC) | ator | transicao | oportunidade |
|---|---|---|---|---|
| 000004 | 2026-08-25T01:10:58Z | `agente-1` | `montando_contexto` -> `bloqueada` | `OP-372` |
| 000005 | 2026-08-25T04:09:01Z | `codex-root` | `bloqueada` -> `contexto_pendente` | — |
| 000007 | 2026-08-25T04:09:01Z | `codex-root` | `montando_contexto` -> `bloqueada` | `OP-378` |
| 000008 | 2026-08-25T16:34:17Z | `arquiteto` | `bloqueada` -> `contexto_pendente` | — |
| 000009 | 2026-08-25T22:05:18Z | `agente-1` | `contexto_pendente` -> `montando_contexto` | — |

`OP-372` esta `aberta` (`grep "^estado:"` no arquivo dela, hoje). Ela nunca foi resolvida
nem retirada: as duas saidas de `bloqueada` citaram outra coisa. O evento 000008 e explicito
— *"Esta tarefa foi bloqueada pela restricao, nao pelo merito dela"* — e isso vale para o
bloqueio 000007 (`OP-378`, o congelamento de pesquisa nova, encerrado pelo criterio de morte
dele). Nao vale para o bloqueio 000004, que mediu outra coisa: a montagem e impossivel
porque 13 das 20 colunas de `T_O` nao existem em texto. Duas causas distintas, uma so
retirada, e a tarefa saiu inteira.

O efeito e o custo: **20h54min** depois de `agente-1` bloquear por `OP-372`, o despertar
serviu `T-074` ao **mesmo `agente-1`**, no **mesmo papel** `montador-contexto`, com o
**mesmo obstaculo** de pe. Uma rodada inteira gasta para remedir o que ja estava medido.

A assimetria e conferivel no codigo. A porta analoga para pareceres existe —
`PARECER_BLOQUEANTE_ABERTO` (`tarefas.js:825`) recusa avancar enquanto ha parecer bloqueante
aberto, e a mensagem dela diz a razao: *"por cima do bloqueio apagaria a medicao que o
parecer registrou"*. Para a oportunidade que causou o bloqueio nao ha equivalente: varredura
por `previous === "bloqueada"`, `estado_anterior.*bloqueada`, `BLOQUEIO_ABERTO` e
`oportunidadeAberta` em `tarefas.js` devolve **zero linhas**.

## Por que vale

O bloqueio existe para tirar a tarefa da fila ate que alguem possa decompo-la. Se sair de
`bloqueada` nao custa nada, o bloqueio vira anotacao, nao estado: a tarefa reentra na fila,
o despertar a serve, e o agente que a pega ou remede o mesmo obstaculo — uma rodada perdida,
que e o caso medido — ou nao remede e monta um bundle truncado, que e exatamente a "execucao
que parece completa e nao e" que `montador-contexto.md` §5 proibe. O segundo desfecho e o
caro: o defeito viaja para dentro da entrega em vez de morrer na fila.

Nao e hipotetico nem raro por construcao: qualquer `bloqueada -> contexto_pendente` feito
por outro motivo que nao a resolucao do achado reproduz. `T-074` acumulou duas dessas em
15 horas.

O conserto tem duas formas, e a escolha e do `diretor`: (a) portao em `tarefas.js` que
recuse sair de `bloqueada` enquanto a oportunidade citada no ultimo evento de bloqueio
estiver `aberta`, com a mesma saida de escape que `PARECER_BLOQUEANTE_ABERTO` da — resolver,
retirar, ou declarar explicitamente que se sai por cima; ou (b) portao mais fraco, so no
`despertar.js`, que nao serve a ordem e a lista em `recusadas` com o `OP-NNN` aberto. (b) e
mais barato e nao mexe na maquina de estados; (a) e o que fecha, porque a fila nao e a unica
porta de entrada.

## Custo estimado

Baixo. A porta `PARECER_BLOQUEANTE_ABERTO` ja e o molde: ler o ultimo evento de bloqueio da
tarefa, extrair `payload.oportunidade`, ler `estado:` do arquivo da oportunidade, recusar se
`aberta`. Todas as quatro leituras ja existem no repositorio (`tarefas.js` le eventos,
`oportunidades.js:listOpportunities` le o front matter). O que a encarece e decidir a saida
de escape — sem ela o portao prende tarefa cuja oportunidade e cara de fechar, e troca um
defeito por outro.

## Critério de morte

Falha se `tarefas.js transition --status contexto_pendente` sobre tarefa em `bloqueada` cujo
ultimo evento de bloqueio cita oportunidade `aberta` **ja recusar** com erro nomeado —
porque entao o portao existe e a varredura acima leu errado. Falha tambem se
`despertar.js` **nao** servir `T-074` (ou tarefa em situacao equivalente) enquanto `OP-372`
estiver `aberta`, porque ai a rota ja filtra e o custo medido nao reproduz.

## Busca de duplicata

Buscado: `sair de bloqueada`, `desbloque`, `bloqueada.*reabre`, `volta a fila` no corpo das
oportunidades, e todos os titulos `# OP-` contendo `bloque`.

`OP-100` e a mais proxima em forma e mede a **direcao oposta**: parecer bloqueante que
continua de pe depois de a causa cair fora da tarefa. Esta mede o achado que continua de pe
depois de o bloqueio cair — e mede oportunidade, nao parecer, que e onde nao ha portao.
`OP-221` e `OP-241` tocam a **mesma transicao** `bloqueada -> contexto_pendente` e um defeito
diferente: a separacao de atores nao e conferida na reentrada. Sao complementares, nao
duplicatas — as duas descrevem quem recebe a ordem, esta descreve se a ordem devia existir.
`OP-081`, `OP-195` e `OP-354` medem arestas **ausentes** para `bloqueada`; esta mede a aresta
de saida que existe e nao confere nada.

## Decisão

Encerrada em 2026-08-25 pelo portão forte com escape explícito. Ao sair de `bloqueada` para
`contexto_pendente`, `tarefas.js` localiza a oportunidade do último bloqueio e recusa com
`BLOQUEIO_AINDA_ABERTO` se ela permanece aberta. O diretor pode deliberadamente reescopar por
cima com `--superar-bloqueio true`, mas somente com ator e motivo; o evento grava também
`superou_bloqueio: OP-NNN`. A regressão `OP-418: oportunidade aberta prende a saida de
bloqueada salvo superacao explicita` passou pelo comando
`node --test --test-name-pattern "OP-418" research/testes/operacao.test.js` (1 teste, 0
falhas). `OP-100` permanece aberta porque mede a direção oposta, relativa a parecer.
