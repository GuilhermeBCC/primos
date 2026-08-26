---
id: OP-327
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-091 (montagem), medido no proprio despertar de agente-3 em 2026-08-21
papel_alvo: montador-contexto
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# OP-327 — a faixa 'criada' do despertar consome uma rodada inteira sem produzir trabalho e ainda precede a fila por prioridade: --reservar de agente-3 flipou T-091 (prioridade 3) para contexto_pendente enquanto T-052 (prioridade 0) esperava montagem

## Oportunidade

`despertar.js` tem duas faixas de `montador-contexto`. A de `estado: "criada"`
(`despertar.js:181-186`, `proximo: "contexto_pendente"`) **nao tem trabalho nenhum atras
dela**: `--reservar` executa a transicao e a ordem acaba ali. A de
`estado: "contexto_pendente"` (`:187-192`, `proximo: "montando_contexto"`) e a que realmente
monta. Como `criada` vem ANTES na lista `FAIXAS`, ela precede a fila inteira
**independentemente de prioridade** — e o agente que a recebe gasta a rodada num flip de
campo.

## Por que vale

Medido no proprio despertar desta rodada, 2026-08-21T04:49Z:

1. `npm run research:despertar -- --ator agente-3 --reservar` serviu **T-091**, prioridade 3,
   estado `criada`. A reserva escreveu o evento `000002` (`criada -> contexto_pendente`,
   motivo *"despertar de agente-3: tarefa nova, sem contexto"*) e nada mais mudou no
   repositorio: `git status` acusou exatamente dois caminhos, `T-091/tarefa.md` e o evento;
2. a chamada seguinte, **sem** `--reservar`, serviu **T-052** — prioridade **0**, estado
   `contexto_pendente`, com ordem direta do dono e furando o teto de 12 tarefas vivas. T-052
   estava servivel nas duas chamadas e perdeu para T-091 nas duas por posicao de faixa.

O `DESPERTAR.md` §2 justifica o avanco por `--reservar` dizendo que *"o estado destino diz que
o trabalho comecou"*. Para esta faixa isso e falso: `contexto_pendente` significa
literalmente que o contexto **ainda esta pendente**. A faixa avanca um estado que nao afirma
trabalho nenhum.

O que se perde ao nao consertar: por §7 do `DESPERTAR.md` a rodada acaba na primeira ordem, e
a leitura literal produz um agente que flipa um campo e para — indistinguivel, no relato, de
agenda quebrada (§8). A leitura que produz trabalho e a que continua ate `contexto_pronto`, e
essa **excede a ordem servida**. Nenhuma das duas e boa, e a norma nao distingue: a escolha
fica com o agente, silenciosa, e o teto de uma ordem por rodada deixa de medir o que promete.
Foi a segunda que esta rodada tomou, e ela esta declarada na saida.

Efeito colateral do mesmo eixo: o triado nao e o montador. Depois do flip, o despertar
seguinte do MESMO ator serve outra tarefa (aqui, T-052), entao quem acabou de olhar a tarefa
nova nao e quem a monta.

## Custo estimado

Baixo. As duas saidas plausiveis sao de poucas linhas em `despertar.js`:

- **fundir as faixas** — servir `criada` com `proximo: "montando_contexto"`, de modo que a
  reserva ja entregue a ordem de montar de verdade e a rodada produza bundle; ou
- **mover `criada` para o fim de `FAIXAS`**, de modo que a fila com trabalho real preceda o
  flip de triagem.

O que a encarece nao e a mudanca, e a decisao: a faixa `criada` foi posta na frente **de
proposito** (comentario em `despertar.js:346`, sobre tarefas em `criada` ficarem servveis
atras da fila), entao invertê-la reabre o que aquele conserto fechou. Quem decidir precisa
dizer qual dos dois problemas prefere.

## Critério de morte

Morre se, servindo o mesmo repositorio com a mesma fila, a faixa `criada` deixar de preceder
uma tarefa `contexto_pendente` de prioridade estritamente menor — nesse caso o que se mediu
foi um empate de prioridade e nao uma inversao, e a queixa cai.

Morre tambem se `--reservar` na faixa `criada` produzir, alem da transicao, qualquer artefato
no repositorio (bundle, manifesto, lease com trabalho) — nesse caso a faixa nao e um flip e a
premissa esta errada.

Morre ainda se `DESPERTAR.md` ou `montador-contexto.md` ja disserem, em texto, que uma ordem
da faixa `criada` autoriza continuar ate `contexto_pronto` na mesma rodada: ai a ambiguidade
que esta oportunidade mede nao existe, e o achado e so a inversao de prioridade.

## Busca de duplicata

Buscado em `research/oportunidades/` por `grep -rl 'criada.*contexto_pendente'` e por titulo
com `despertar|reservar|ordem|rodada`. Cinco arquivos casaram o primeiro padrao e nenhum e
esta:

- `OP-227` e `OP-267` medem que `--reservar` **nao e idempotente por ator e rodada** — duas
  chamadas seguidas servem duas ordens. E o eixo vizinho e nao este: ali o defeito e uma
  chamada a mais; aqui o defeito e que **uma** chamada, na faixa certa, nao entrega trabalho.
  As duas seguem `aberta`;
- `OP-037` e `OP-030` medem que `--reservar` avanca estado como efeito colateral, com o caso
  de T-033 fechada em 2,9 s. Mesmo mecanismo, outro dano: la o avanco pulava um **julgamento**;
  aqui ele consome uma rodada de **montagem**;
- `OP-222` mede que a faixa `montando_contexto` nao tem lease nem filtro de ator — outra faixa;
- `OP-029` e `OP-140` sao orfandade de `reivindicada` e contagem de vivas.

Nao e duplicata de nenhuma: o objeto e a faixa `criada` de `despertar.js:181-186`, que
nenhuma delas nomeia.

## Decisão

**Encerrada em 2026-08-26 no mesmo conserto de `OP-227`.** `contexto_pendente` passou a
preceder `criada` nas faixas do despertar: trabalho de montagem já aberto é retomado antes
de um novo flip administrativo, inclusive quando a tarefa nova tem prioridade numérica
menos urgente.

A regressão compartilhada usa `T-227` em prioridade 0 e `T-228` em prioridade 3 e confirma
que duas reservas consecutivas continuam a primeira pasta sem tocar a segunda.
