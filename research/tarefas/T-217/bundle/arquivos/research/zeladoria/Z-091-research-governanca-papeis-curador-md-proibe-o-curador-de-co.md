---
id: Z-091
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: research/governanca/papeis/curador.md
origem: curadoria de curador-g1, rodada 2026-10-02 (OP-817, OP-810, OP-408, OP-371)
ator_fechamento: agente-3
op: OP-818
criado_em: 2026-10-02
atualizado_em: 2026-10-04
---

# Z-091 — research/governanca/papeis/curador.md proibe o curador de concluir, e planejador e revisor-integrador apontam o curador como quem encerra oportunidade aceita que nao e origem de tarefa: o ato de encerrar OP-817, OP-810, OP-408, OP-371, OP-276 e OP-281 nao tem papel que o autorize por escrito

## O que esta errado

`research/governanca/papeis/curador.md`, linha 75: o curador nunca *"executa, promove, classifica
ou conclui"*, e a linha 18 diz *"Este arquivo é tudo que você precisa. Não procure norma fora
dele"*. O unico ato de escrita em oportunidade que o papel da ao curador e marcar a origem como
`em_tarefa` apontando o lab (linha 65). Encerrar nao esta la.

Tres documentos vivos apontam o curador como quem encerra, e nenhum deles e norma:

- `grep -n "curador" research/oportunidades/OP-810-*.md` (sem o `.log.md`): a Decisao de
  `planejador-g1` diz que sobra *"o encerramento formal de `OP-408` e desta, por quem encerra
  (`curador`, `papel_alvo`)"*;
- mesmo `grep` em `OP-371` e `OP-408`: *"`revisor-integrador` ou `curador`"* e
  *"`revisor-integrador`/`curador`"*, com a razao *"o protocolo só lhe dá `aceita` e
  `recusada`"* para o planejador nao encerrar;
- `OP-817` nasceu com `papel_alvo: curador` e diz que o ato *"nao e do revisor-integrador porque
  nenhuma das duas e origem em_tarefa de T-082"*.

O que a norma escrita da, medido por
`grep -n -i "encerr" research/governanca/papeis/*.md research/governanca/PAPEIS.md` em
2026-10-02: so `revisor-integrador.md` (linhas 89 a 91) nomeia `oportunidades.js encerrar`, e
no contexto da oportunidade de **origem** da tarefa que ele conclui. `grep -c "encerr"
research/governanca/papeis/planejador.md` devolve `0`. `research/governanca/protocolos/oportunidades.md`
§5 diz que `encerrada` *"exige apontar o que a resolveu"* e nao diz quem. A ferramenta nao
confere papel: lendo `encerrarOportunidade` em `research/ferramentas/oportunidades.js`, `--papel`
so vai para a coluna do historico.

A pratica, medida por
`grep -h "oportunidades.js encerrar" research/oportunidades/*.log.md | awk -F'|' '{print $4}' | sort | uniq -c`:
106 encerramentos gravados como `planejador`, 51 `arquiteto`, 41 `sistema`, 23
`revisor-integrador`, e **nenhum** como `curador`. Ou seja: o papel que mais encerrou hoje se
declara sem autorizacao, e o papel apontado no lugar dele nunca encerrou e esta proibido.

Consequencia nesta rodada: sete oportunidades cujo criterio o curador conferiu por comando e
nao encerrou, por nao ter o ato. O que foi conferido, para quem tiver o ato nao refazer do zero
(tudo em 2026-10-02):

- **`OP-276`** — `grep -o "calculo que apenas reproduz a coluna 3 nao atravessa este criterio (OP-276)"`
  casa em `research/tarefas/T-082/bundle/tarefa.md` e em `research/tarefas/T-082/tarefa.md`
  (ramo 3 do criterio de morte); `ls research/tarefas/T-082/eventos/` lista
  `000011-tarefa-reescopo.md`, e o `motivo` dele mantem a pergunta da taxa. Criterio da
  oportunidade satisfeito; artefato: esse evento de reescopo;
- **`OP-281`** — `grep -c "particao de (10)"` devolve `0` em `T-082/bundle/tarefa.md`,
  `T-082/bundle/instrucoes.md` e `T-082/tarefa.md`; `grep -o` casa *"condicao de carry de
  Kummer/Legendre"* e *"nao usar como entrada a particao (a(i), b(i)]"*. E a saida (a) da
  oportunidade; mesmo artefato;
- **`OP-817`** — fecha junto com as duas acima, apontando os dois encerramentos;
- **`OP-371`** — `grep -n gargalo-espera-recente research/ferramentas/retrospectiva.js`: a
  definicao esta na linha 724 com `severidade: "baixa"`; `grep -n "const EMITEM"`: linha 794,
  `new Set(["alta", "media"])`. Saida 2 aplicada no vivo. Nao rodei `emitir()` sobre uma janela
  com lote de destravamento, entao o segundo ponto do criterio de morte esta coberto por leitura
  de `EMITEM`, nao por execucao. A saida 1 (condicao de forma) nao foi feita. Artefato:
  `research/zeladoria/Z-090-o-conserto-de-op-371-foi-entregue-como-copia-e-diff-na-outbo.md`;
- **`OP-408`** — a nota do planejador na Decisao dela le o criterio de morte pela letra
  (*abandonada*: o diff toca a definicao do achado). O protocolo nao tem aresta
  `aceita -> recusada`, e `encerrada` afirma que algo a **resolveu**, o que a leitura pela letra
  nega para a saida cara. Sobra decidir qual rotulo diz a verdade, e isso tambem e norma;
- **`OP-810`** — o criterio de morte dela (`OP-408` ja fora de `aceita` ao ser triada) nao
  disparou: `grep -m1 "^estado:"` em `OP-408` devolve `aceita`. A leitura que ela pedia esta
  feita; artefato: a nota datada na Decisao de `OP-408`;
- **`OP-313`** — o `motivo` do evento `research/tarefas/T-066/eventos/000015-*.md` e a secao 0
  de `research/tarefas/T-066/outbox/resultado.md` trazem a recontagem sob uma regra unica (nivel
  da passagem): 2 de 8 e 3 de 8, abaixo de 6, entao o criterio de morte da oportunidade nao
  disparou; `pareceresEm(research, "T-066")` devolve `RC-T-066 resolvida bloqueante`. A
  recontagem **nao foi julgada**: `T-066` segue `bloqueada`. A propria entrega diz, na linha 756,
  *"`OP-313` (aceita) não foi movida: cabe ao integrador"*. Efeito de deixa-la `aceita`:
  `grep -h "^oportunidade:" research/tarefas/T-066/eventos/*.md` lista `OP-313`, `OP-405` e
  `OP-798`, e so `OP-313` nao esta `encerrada` — e a unica causa viva que impede o despertar de
  ler o bloqueio de `T-066` como caido.

## O menor conserto

Nao cabe num ato de zelador: e escolher **quem** encerra oportunidade `aceita` que nao e origem
de tarefa, e escrever isso num papel. Tres saidas, e escolher entre elas e decisao de norma:

1. dar o ato ao `planejador` em `research/governanca/papeis/planejador.md` e em
   `research/governanca/protocolos/oportunidades.md` §5 — e o que a pratica ja faz (106 das 240
   linhas que `grep -h "oportunidades.js encerrar" research/oportunidades/*.log.md | wc -l`
   devolve);
2. dar o ato ao `revisor-integrador` tambem fora da tarefa de origem;
3. dar o ato ao `curador`, o que exige reescrever a linha 75 de `curador.md`, cuja postura hoje e
   de excecao e de um ato so — `grep -n "Z-044" research/ferramentas/retrospectiva.js` acha o
   comentario que ja registrou isso: *"`curador.md` tem um ato so (`labs.js criar`) e postura de
   excecao"*.

Promova: muda norma. Enquanto nao houver decisao, as sete oportunidades acima ficam como estao e
o curador nao as encerra.
