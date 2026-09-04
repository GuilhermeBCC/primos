---
id: Z-050
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: montar-contexto.js
origem: T-148, revisao de merito da reentrega por agente-1
ator_fechamento: agente-3
op: OP-601
criado_em: 2026-09-04
atualizado_em: 2026-09-04
---

# Z-050 — montar-contexto.js cunha um bundle_id novo a cada execucao e nada compara o id pinado com o que ficou no disco: RES-T-148 e o evento de congelamento de T-148 declaram bundle:eb1ca800, que nao existe em lugar nenhum, e o bundle no disco e bundle:77ee4c74

## O que esta errado

`research/ferramentas/montar-contexto.js:899` cunha `bundle:${crypto.randomUUID()}` a cada
invocacao e `:959` grava o bundle por diretorio temporario + rename, logo duas execucoes da
mesma montagem produzem dois ids e a segunda apaga a primeira — e nenhuma ferramenta compara
depois o `bundle_id` que a entrega e o evento de congelamento pinam com o que ficou no disco.

Medido em `T-148` em 2026-09-04, com o bundle intacto e commitado uma unica vez (`602fc8ff`):

- `research/tarefas/T-148/outbox/resultado.md:11` declara
  `bundle_id: bundle:eb1ca800-abd2-4a9b-aa3b-1b6af4bf3f8d`, e o evento de congelamento
  `eventos/000004-tarefa-transicao.md` repete o mesmo id (*"Bundle congelado (bundle:eb1ca800,
  977594 bytes de 1000000)"*);
- os **seis** arquivos do bundle no disco (`manifesto.md`, `prova-contexto.md`,
  `instrucoes.md`, `papel.md`, `contexto.md`, `outbox/MANIFESTO.md`) declaram
  `bundle:77ee4c74-4950-4b4a-aad3-cddfadcd3018`;
- `rg -l "eb1ca800"` no repositorio inteiro devolve **dois** arquivos, e nenhum e do bundle: a
  entrega e o evento. O id pinado nao existe como bundle;
- os bytes tambem nao fecham: o evento diz `977594`, o disco tem `989723`
  (`find bundle -type f -printf '%s\n' | awk`), e a propria `prova-contexto.md:98` declara
  `Total comparado ao teto (totalBytes): 539502` contra o mesmo limite de `1000000`. Tres
  numeros, dois deles contra o mesmo teto, nenhum par igual. Nao e CRLF: `bundle/` tem **zero**
  bytes `\r`.

O que se perde: o pino de proveniencia e o unico jeito de provar que a entrega leu o contexto
congelado, e aqui ele nao resolve. Em `T-148` nada caiu por isso — conferi que cada coordenada
congelada que a entrega cita (`bundle/tarefa.md:11`, `bundle/papel.md` §0.2, a tabela de
`Exclusoes` de `bundle/prova-contexto.md`) existe no bundle do disco. Mas a checagem foi minha e
manual; nenhuma ferramenta a faz, e num caso em que as duas montagens tivessem congelado fontes
diferentes o cabecalho apontaria para uma copia que contradiz o numero publicado ao lado.

Parente vivo, e distinto: `OP-496` (`encerrada`) mede o `bundle_id` **estagnado** entre rodadas
de execucao — cabecalho da rodada 1, medicao da rodada 2, os dois bundles existindo. Aqui o id
pinado nao existe em rodada nenhuma.

## O menor conserto

Um ato, na transicao que congela: `tarefas.js` (ou `montar-contexto.js` ao gravar) le o
`bundle_id` de `bundle/manifesto.md` e recusa `--reason` de congelamento que nomeie id diferente
— hoje o id vai no motivo digitado a mao e ninguem o confere. O mesmo portao serve `validar.js`:
`outbox/resultado.md` cujo `bundle_id` nao case com `bundle/manifesto.md` da erro, nao aviso.

Se isso nao couber num ato de zeladoria (o portao toca duas ferramentas), promova — o defeito e
de contrato de proveniencia, nao de texto.
