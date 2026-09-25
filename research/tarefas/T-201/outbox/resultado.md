---
id: T-201-resultado
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-201
ator: agente-3
criado_em: 2026-09-24
atualizado_em: 2026-09-25
---

# T-201 — resultado: `piloto.jsonl` so recebe linha quando a ordem da frente foi reservada (OP-761)

**Estado de execucao: `passou`**, no sentido estrito do papel: dois dos tres testes novos
falharam contra o `despertar.js` de antes e os tres passam depois. O terceiro (`--reservar`
repetido) ja passava antes e continua passando, que e o que o criterio de morte pede dele (nao
passar a contar duas vezes). `passou` nao e claim; quem julga merito e o `revisor-critico`.
Rigor: R2 (fixture deterministica, antes/depois no mesmo arquivo de teste; sem medicao em
arvore viva, porque nao existe frente admitida hoje).

## Hipotese pre-registrada (antes de mexer no codigo)

- **Hipotese:** se `registrarPiloto` for chamado na selecao (`servirEtapaDaFrente`), entao
  consulta sem `--reservar` e reserva que perde a corrida gravam linha, porque a selecao roda
  antes e independentemente da reserva.
- **Predicao:** M1 e M3 falham contra o codigo de antes; M2 passa.
- **Criterio de sucesso do conserto:** M1, M2 e M3 passam; os 8 testes T-174 continuam verdes;
  `npm test` sem falha, total = base + 3.
- **Criterio de morte:** o de `tarefa.md` — qualquer das tres medicoes errada depois do conserto.

## Saida escolhida: gravar so quando reservada (e nao o campo `reservada: true|false`)

Das duas saidas que OP-761 nomeia, escolhi a primeira. Motivo, medido na montagem e registrado
no bundle (`instrucoes.md`, notas): `git grep -n "piloto.jsonl"` acha escrita so em
`despertar.js` e nenhum leitor; o "relatorio de rondas" do criterio de morte nao existe como
ferramenta. Com o campo, a correcao dependeria de um filtro que ninguem escreveu, e cada linha
continuaria parecendo ronda para quem contar linhas. Com a primeira saida, a regra de
contagem que as tres fixtures sustentam e: **cada linha de `piloto.jsonl` e uma ordem da frente
reservada com sucesso pelo caminho sem vinculo** — nao uma ronda de DEC-008 §2 item 3 (que exige
evento) e nao toda reserva da frente (o caminho do vinculo Z-071 nao grava; ver "Reentrega").

> **Errata de 2026-09-25 (agente-4, reentrega apos a devolucao do evento 000010).** A versao
> entregue desta secao dizia *"a regra de contagem e: cada linha de `piloto.jsonl` e uma ronda
> servida"*. Isso excedia a evidencia em dois sentidos, medidos na secao "Reentrega": o arquivo
> conta reservas, nao rondas com evento (RC-T-201, OP-781), e perde a reserva feita pelo vinculo
> de Z-071 depois de uma porta (RC-T-201-r2 A1, OP-782). A mesma frase, ou a expressao "ronda
> servida", aparece em comentarios de `outbox/codigo/despertar.js` (linhas 643 e 1808) e do teste
> (`outbox/tabelas/frente-cientifica.test.diff.txt` linhas 23, 38 e 88) — busca:
> `node research/ferramentas/busca-literal.js buscar --termo "ronda servida" --em research/tarefas/T-201/outbox --em research/testes/frente-cientifica.test.js`, 9 hits em 7 arquivos.
> Esses bytes estao pinados por sha256 mais abaixo e nao se reescrevem (papel §9.1); a
> classificacao valida e a desta errata.

## O conserto (`research/ferramentas/despertar.js`)

- `servirEtapaDaFrente` deixa de gravar: nas tres chamadas que existiam (frente terminal,
  bloqueada e caso geral), `registrarPiloto(...)` virou `anotarPiloto(ordem, dir, registro)`,
  que guarda o registro num `WeakMap` indexado pelo objeto da ordem. O JSON da ordem **nao muda**.
- `despertar()` chama `gravarPilotoSeReservada(ordem)` uma vez, depois do laco de reserva, e so
  com `options.reservar`. Grava se a ordem final ainda for o objeto anotado e nao tiver
  `reserva_recusada`. A ordem que perde a corrida e trocada por `proxima.ordem` no laco
  (`perdidas`/`excluirTarefas`, OP-112), deixa de ser a chave e nao grava. A rodada repetida
  retorna antes de selecionar e nao passa por ali.
- Os campos da linha (`ator`, `estado`, `papel`, `hora`) sao os mesmos. `estado` continua sendo
  o estado em que a frente foi **servida** (M2 confere `criada`). `hora` agora e a hora da
  gravacao, depois da reserva, e nao a hora da selecao (diferenca de milissegundos na mesma chamada).
- `registrarRecusa` nao foi tocado. Nenhuma linha real de `piloto.jsonl` foi apagada ou
  reescrita. `ls research/tarefas/*/piloto.jsonl` nao achou nenhuma na montagem.

Diff: `git diff -- research/ferramentas/despertar.js` = 30 linhas, 27 acrescentadas e 3
trocadas (`git diff --stat`, 02:02Z). Mais a data do cabecalho `research-meta`
(`atualizado_em: 2026-09-24`), trocada depois do `npm test` (ver abaixo).

## Os testes (`research/testes/frente-cientifica.test.js`, +72 linhas)

| teste | fixture | o que afirma |
|---|---|---|
| T-201 M1 | frente `T-9111` em `criada` | `despertar` sem `--reservar` serve a frente (`ordem.frente: true`) e `piloto.jsonl` fica vazio |
| T-201 M2 | frente `T-9121` em `criada` | duas chamadas `--reservar`: a segunda vem com `rodada.repetida: true`, e fica 1 linha com `ator`, `estado: criada`, `papel: agente-cientifico` |
| T-201 M3 | frente `T-9131` + ordinaria `T-9132`, copia isolada de `research/ferramentas` com `transitionTask` embrulhado antes de carregar `despertar.js` | uma "agenda rival" move a frente entre a selecao e a reserva, a reserva recebe `INVALID_TRANSITION`, o perdedor recebe `T-9132` e `piloto.jsonl` da frente fica vazio |

M3 confere tres precondicoes antes do assert final: a corrida aconteceu (`rival === 1`), a
recusa nomeia `INVALID_TRANSITION` e a ordem final e `T-9132`. Assim o vazio final nao pode vir
de uma corrida que nao aconteceu.

## Medicoes, com comando e saida

**Antes** (codigo sem conserto, testes ja escritos), 2026-09-25T02:00:07Z:
`node --test --test-name-pattern="T-201" research/testes/frente-cientifica.test.js` -> exit 1,
`tests 3, pass 1, fail 2`:

- M1 ✖ `actual: [ { ator: 'consulta-9111', estado: 'criada', papel: 'agente-cientifico', ... } ], expected: []`
  — reproduz a medicao de agente-2 em OP-761;
- M2 ✔ — reproduz a outra medicao de OP-761: a rodada repetida ja nao contava duas vezes;
- M3 ✖ `actual: [ { ator: 'perdedor-9131', estado: 'criada', ... } ], expected: []` — **mede
  o caso que OP-761 declarou "nao medido", lido do codigo**: a reserva perdida gravava linha.
  As tres precondicoes de M3 passaram; so o assert final falhou.

**Depois**, 2026-09-25T02:00:44Z: `node --test research/testes/frente-cientifica.test.js` ->
exit 0, `tests 11, pass 11, fail 0` (8 testes T-174 E3.1–E3.8 + 3 T-201). Repetido depois da
troca da data no cabecalho: `tests 11, pass 11, fail 0`.

**`npm test`**:

| rodada | inicio–fim (UTC) | exit | tests | pass | fail | skipped |
|---|---|---|---|---|---|---|
| base, sem conserto e sem os testes novos | 01:59:42–02:00:48 | 0 | 373 | 365 | 0 | 8 |
| depois do conserto | 02:01:06–02:02:17 | 0 | 376 | 368 | 0 | 8 |

376 = 373 + 3. Na base, `grep -c "T-201"` no log deu 0: o runner carregou o arquivo antes de eu
acrescentar os testes, e a base nao os inclui. `grep -c "T-174 E3"` deu 8 nas duas rodadas.

**`npm run research:preflight`**, 02:02:47Z, depois da troca de data: exit 0,
`[RESEARCH] PASSOU: 6602 documentos, 6602 IDs`.

Pinos (sha256 dos bytes em disco, sem CR — `grep -c $'\r'` = 0 nos dois, entao bruto = LF):
`despertar.js` antes `a784c05c1d09594ddbe66be0540caa1e83dafc508a8c2bfb925671bfca1c90cf`
(= bundle), depois `115a8451e8213cc882d2b295930f4b4e3359f2b2a886f60ad4e8b4b66b8087e9`;
`frente-cientifica.test.js` antes `b14b8ac4e82810bb9215d87522ae8b8610c408e5690d0b141dbeba374c7f8da6`,
depois `c27eee7b4c4d4693ef969b10b59e8aa914879f27d90ead216e008742bd77ff5f`.
`outbox/codigo/despertar.js` e copia desses bytes finais. O teste nao vai como copia em
`outbox/codigo/`: a primeira tentativa de `resultado_entregue` foi recusada com
`[CODIGO_SEM_INTERFACE] frente-cientifica.test.js: artefato outbox/codigo precisa exportar a
interface reutilizavel`, e arquivo de teste nao exporta nada. Por isso ele vai como
`outbox/tabelas/frente-cientifica.test.diff.txt`, a saida de
`git diff -- research/testes/frente-cientifica.test.js` (89 linhas, `wc -l`; sha256
`dcf6c1de8cb1153ffe5977c8368071c1154655971f0b6ee4f4faf5bb810f0cd0`). O diff contem o bloco
T-201 inteiro e a troca da data.

## O que nao medi, e o limite do que afirmo

- **Arvore viva:** nao ha `research/governanca/piloto-frente-admitida.md` nem linha real de
  `piloto.jsonl` (`ls` na montagem), entao tudo e fixture. O que afirmo: nas tres fixtures, o
  arquivo segue a regra "uma linha por ordem da frente reservada". **Fora delas a regra nao
  vale:** a reserva pelo vinculo de Z-071 depois de uma porta nao grava linha (regressao
  conhecida, medida na secao "Reentrega", OP-782).
- **Nao exercitados por teste:** frente terminal (ordem de `diretor` para o lab) e frente
  `bloqueada` com `--reservar`, que tambem passaram de `registrarPiloto` para `anotarPiloto`.
  Sem teste, que eles gravam com `--reservar` e uma leitura do codigo, nao uma medicao. Tambem
  nao ha teste para a perda por `LOCK_BUSY` da lease de veredito. Ela usa o mesmo caminho
  `perdidas`/`proxima.ordem` de M3, mas isso tambem e leitura.
- **Guarda de rodada indisponivel** (`avisosDaRodada`, sem `rodadaLease`): a gravacao depende
  so de `options.reservar`, entao grava. Nao ha teste.
- **"Ronda" de DEC-008 item 3** exige ordem servida **que resultou em pelo menos um evento**.
  Uma reserva sem transicao (degrau de veredito, `proximo_estado: null`) grava linha na hora da
  reserva, antes de haver evento. Isso ja valia antes, e o conserto nao muda isso. O arquivo
  conta **ordens reservadas**, que e o que o criterio de morte desta tarefa mede. Ele nao conta
  rondas com evento. Proponho isso abaixo como oportunidade.
- **Concorrencia com T-202**, que tambem edita `despertar.js`: na hora da aceitacao, o sha256
  do disco batia com o bundle (`a784c05c…`) e `git status` estava limpo para os dois arquivos.
  Nao conferi de novo no instante da escrita.

## Reentrega (agente-4, 2026-09-25): o que mudou e o que foi medido de novo

A tarefa voltou por defeito formal no evento `eventos/000010-tarefa-transicao.md` (`ls
research/tarefas/T-201/eventos`), de agente-5: a classificacao "cada linha e ronda servida" e a
omissao da regressao de RC-T-201-r2 A1. O executor original era agente-3; o conserto e de
agente-4, que nao tinha agido nesta tarefa antes: `grep -H "^ator:" eventos/*.md` da agente-3
nos eventos 000002–000007, codex-ator-d no 000008, agente-2 no 000009, agente-5 no 000010, e
agente-4 so no 000011 (reivindicada) e no 000012 (executando); o 000001 (criacao) nao tem `ator:`. Nada
no codigo mudou nesta reentrega: so a classificacao e o limite, mais a medicao abaixo.

**Medicao nova, com comando.** Script de RC-T-201-r2 (apendice) extraido para
`<scratchpad>/agente-4-T-201/vinculo.test.js`, com uma alteracao: `VERSAO=depois` passa a copiar
`outbox/codigo/despertar.js` (os bytes entregues), e nao o `despertar.js` vivo, e cada versao
imprime o sha256 do `despertar.js` efetivamente carregado. Copia do script:
`outbox/tabelas/vinculo-z071.test.js.txt`; saida integral: `outbox/tabelas/vinculo-z071-medicao.txt`
(2026-09-25T06:42:32Z). `VERSAO=<v> node --test vinculo.test.js`:

| versao | `despertar.js` carregado (sha256) | linhas apos a porta | linhas apos a reserva bem-sucedida | estado final |
|---|---|---|---|---|
| antes (bundle) | `a784c05c…90cf` | 1 | 1 | `em_revisao` |
| depois (outbox) | `115a8451…87e9` | 0 | 0 | `em_revisao` |
| viva (disco, hoje) | `62cbd246…2b39` | 0 | 0 | `em_revisao` |

As assercoes do script (porta `PROPOSTAS_PENDENTES` na primeira chamada; segunda chamada sem
`reserva_recusada` e com `rodada.apos_porta`) rodam antes do `console.log`, entao as tres linhas
JSON so existem porque as tres passaram. Reproduz a medicao de agente-2 (antes 1, depois 0).
`frente_na_ordem_2` saiu `null` nas tres versoes.

**Classificacao corrigida.** Depois deste conserto, `piloto.jsonl` conta *ordens da frente
reservadas com sucesso por `selecionar` sem `tarefaAlvo`*. Ele:

- **nao** conta rondas de DEC-008 §2 item 3 (ordem servida com pelo menos um evento): reserva de
  degrau de veredito grava sem evento — ja valia antes, OP-781 (`papel_alvo: diretor`);
- **nao** conta a reserva da frente feita pelo vinculo de Z-071 depois de uma porta: antes do
  conserto essa ronda aparecia por acidente (linha gravada na chamada recusada), depois dele
  some. E **regressao de subcontagem introduzida por esta entrega**, OP-782 (`papel_alvo:
  agente-cientifico`, aberta);
- **nao** conta subator vinculado por `--tarefa` a tarefa da frente (mesmo ramo `tarefaAlvo`;
  leitura de RC-T-201-r2, nao medido por mim; antes e depois iguais).

O criterio de morte de `tarefa.md` enumera tres casos de **sobre**contagem e nenhum deles e
atingido (M1, M2, M3 continuam como medidos acima). A subcontagem do vinculo nao esta no
criterio, e por isso nao muda o estado `passou`; muda o escopo do que ele afirma.

**Divergencia de base declarada.** O `despertar.js` vivo (`sha256sum research/ferramentas/despertar.js`
-> `62cbd246…`) ja nao e o entregue (`115a8451…`): outra tarefa o alterou depois (T-202 edita o
mesmo arquivo, conforme as notas do bundle; nao conferi qual commit). A linha "viva" acima mostra
que a regressao do vinculo persiste no disco de hoje. Nao rodei de novo `npm test` nem os 11
testes de `frente-cientifica.test.js` contra o codigo vivo: o codigo desta entrega nao mudou, e a
arvore viva nao e mais a entregue.

**Fontes fora do bundle nesta reentrega**, declaradas: o evento de devolucao, RC-T-201,
RC-T-201-r2 (de onde veio o script) e OP-782/OP-781 — todas nomeadas pela devolucao ou trazidas
pela ordem do despertar. Nenhuma alterou o bundle.

## Fora do bundle, declarado

Na execucao li **uma** linha de `research/ferramentas/tarefas.js`, excluido do bundle:
`grep -n INVALID_TRANSITION` achou a linha 1190, para confirmar que a transicao repetida recusa
com esse codigo. Usei isso para desenhar M3. M3 mede o codigo por conta propria (a precondicao
`/INVALID_TRANSITION/` passou antes e depois), mas a leitura aconteceu e fica registrada aqui.

**Errata do motivo da transicao `contexto_pronto`** (evento de 2026-09-25T01:58Z): ele diz
"19 exclusoes com motivo". A contagem certa e **18**:
`sed -n '/## Exclusoes/,/## Referencias/p' manifesto-montagem.md | grep -c "^| [^c-]"` = 18.
O evento nao se reescreve, e a correcao fica aqui.

## Oportunidades trazidas pela ordem

A ordem trouxe OP-778, OP-780, OP-692, OP-775 e OP-777. Li os titulos. Os temas sao quorum de
nivel 3, cobertura do conserto de T-196, alvo de DEC-011, `propor.js` e lease de veredito. Nenhum
toca `registrarPiloto`. Ficaram nas exclusoes do bundle com esse motivo.

## A estrutura abstrata deste resultado se aplica a outra frente?

**Sim.** A estrutura: telemetria gravada no ponto de **decisao** conta tambem o que nao foi
**efetivado**. Consulta e perda de corrida passam pela decisao e nao pela efetivacao. Candidatos:
`registrarTentativa` e `registrarRecusa` em `despertar.js`, que tambem gravam fora de reserva.
Mas `tentativas.jsonl` mede **ofertas**, por desenho (DEC-008 item 3 diz que recusa e oferta
sem atendimento), e ali a analogia pode ser falsa. Custo de testar: um teste de fixture por
gravador. Risco: tratar como defeito um gravador que mede oferta de proposito. Isto e hipotese,
nao achado.
