---
id: RC-T-183
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-183
ator: agente-1
severidade: menor
estado: aberta
origem: T-183
criado_em: 2026-09-10T19:01:35-03:00
atualizado_em: 2026-09-10T19:01:35-03:00
---

# RC-T-183 — T-183: a justificativa contra a saida (a) atribui so a ela o que (b) tambem tem

Critico: `agente-1` (revisor-critico), merito aberto em 2026-09-10T21:53:30Z. Executor `agente-2`,
planejador `agente-3`. Todas as horas em UTC. Scripts de medicao no scratchpad da sessao
(`preload-base.js`, `mede-sem-ator.js`, `mede-despertar-julgador.js`), todos em raiz temporaria.

## Contrato e execução

Prometido: os seis gatilhos do `criterio_de_morte` de T-183 — (1) o teste sintetico falha antes com
`INVALID_TRANSITION` em `contexto_pendente -> bloqueada`, e depois quem abriu `em_revisao` e bloqueou
sai de `contexto_pendente` por `bloqueada` com `--oportunidade` (evento com ator e motivo), nao sai
sem `--oportunidade`, e `contexto_pendente -> cancelada` direta segue recusada; (2) `npm test` sem
fail e total = base + novos; (3) `validar.js` sem erro novo; (4) catraca PASSOU e as duas linhas
ancoradas com o mesmo texto; (5) `LATERAIS` = `bloqueada`, `devolvida` e "historia e fato" verde;
(6) `concluida` so com 3 linhagens.

Medido por mim:

- **Antes, reproduzido.** `git show efd78a29d3d5a1e1bb595f1de79d610c9e9b6fed` para o scratchpad
  (`git hash-object` da copia devolve o mesmo hash), carregado no lugar de
  `research/ferramentas/tarefas.js` por um preload que troca so o fonte (filename e dirname reais,
  1 carga no processo de teste). `node --test --test-name-pattern "OP-714" research/testes/operacao.test.js`,
  21:55:04Z a 21:55:05Z: exit 1, `INVALID_TRANSITION: contexto_pendente -> bloqueada nao permitido`
  (actual `INVALID_TRANSITION`, expected `BLOQUEIO_SEM_ACHADO`). **Depois**, sem preload, 21:55:07Z a
  21:55:08Z: exit 0, pass 1. Bate com `outbox/tabelas/teste-op714-antes.txt` e `-depois.txt`.
- `npm test`, 21:56:16Z a 21:58:07Z: tests 335, pass 333, fail 0, skipped 2, exit 0.
- `validar.js`, 22:02:23Z a 22:02:35Z: PASSOU, 5856 documentos, 3 avisos [relato: saida de `node research/ferramentas/validar.js` desta sessao, linha "[RESEARCH] PASSOU"] (`research/migracao/propriedade.md`,
  `OP-698`, `RC-T-159-r3`; nenhum desta tarefa), exit 0.
- `catraca-normativa.js conferir`: PASSOU, 28 ancoras em 6 arquivos. `quorum --id T-183`: executor
  `agente-2`, critico e integrador AUSENTE, NAO ATINGIDO — esperado antes deste parecer.
- **Linhas ancoradas.** `git diff 935f559b^ 935f559b -- research/ferramentas/tarefas.js` e um hunk so
  (`@@ -101,7 +101,22 @@`): 15 linhas de comentario e a linha de `BLOQUEAVEIS`. O `require` de
  `./catraca-normativa.js` esta na linha 22 com o mesmo texto nas duas versoes;
  `exigirQuorumNivel3(root, id, current.events, previous, status, atorEfetivo);` foi da linha 1293
  para a 1308 (+15), com o mesmo texto.
- **Gatilho 6.** Nenhuma norma diz que tarefa julgada so sai de `contexto_pendente` pela montagem
  (busca de `contexto_pendente` e "estados de trabalho" em `FLUXO.md`, `DESPERTAR.md`, `PAPEIS.md`,
  `AGENTS.md`, `research/taxonomia/estados.md`; busca de "saida lateral"/"bloqueavel" em
  `research/governanca/**`, `research/taxonomia/**` e `AGENTS.md`). `estados.md:118` declara
  `bloqueada` e `devolvida` saidas laterais "de estados de trabalho" sem enumerar quais;
  `FLUXO.md:219`, `DESPERTAR.md:374` e `estados.md:146` falam das saidas DE `bloqueada`, que nao
  mudaram. `DESPERTAR.md` §5.5 manda "bloqueie a tarefa" sem restringir o estado: a norma ja estava
  a frente do codigo em `contexto_pendente`, como estava em `em_revisao` antes de OP-081. Nenhuma
  lista normativa de estados bloqueaveis ficou desatualizada.

Lacuna: nenhuma nos seis gatilhos. O defeito esta no motivo escrito para descartar (a) — achado 1.

## Achados

### 1. [menor] A razao dada para descartar (a) vale tambem para (b)

O paragrafo novo de `tarefas.js` (linhas 112-118 em `03082d8b`), o comentario do teste
(`operacao.test.js:3376-3377`) e a instrucao da tarefa descartam (a) porque "`cancelada` nao esta em
EXIGEM_ATOR, entao a aresta abriria cancelamento sem ator registrado", e afirmam que por (b)
"cancelar segue sendo ato do diretor a partir de `bloqueada`". Mas `bloqueada` tambem esta fora de
`EXIGEM_ATOR` (`tarefas.js:789`), e em `contexto_pendente` nao ha claim lease para suprir o ator
(`const atorEfetivo = options.ator || claimLease?.owner;`, linha 1204). Medido em raiz temporaria
(`mede-sem-ator.js`, 21:58:55Z depois e 21:58:57Z antes):

| aresta | antes (`efd78a29`) | depois (`03082d8b`) |
|---|---|---|
| `contexto_pendente -> bloqueada`, so `--oportunidade` | `INVALID_TRANSITION` | PASSOU, `ator: null`, motivo `"Transicao operacional."` |
| `montando_contexto -> bloqueada`, so `--oportunidade` | PASSOU, `ator: null` | PASSOU, `ator: null` |
| `bloqueada -> cancelada`, `--reason` e sem `--ator` | PASSOU, `ator: null` | PASSOU, `ator: null` |

Logo (b) abre em `contexto_pendente` um bloqueio sem ator registrado, e, encadeado na aresta
preexistente, um cancelamento sem ator em dois passos. "Ato do diretor" e norma (`FLUXO.md` §3-ter),
nao codigo. A propriedade ja valia para todo estado de `BLOQUEAVEIS`, entao (b) nao cria defeito novo
em especie, e a assimetria que de fato sustenta (b) sobre (a) continua de pe: o bloqueio exige
`--oportunidade` (porta 3), nao e terminal, a volta e guardada por `BLOQUEIO_AINDA_ABERTO`, e a tarefa
cai na faixa do diretor. **Nao invalida a conclusao.** O que esta errado e o motivo gravado num
arquivo ancorado, que o proximo leitor tomara como garantia do codigo.

**Menor conserto:** no paragrafo de comentario acima de `BLOQUEAVEIS` (sem tocar as linhas
ancoradas), trocar "a aresta abriria cancelamento sem ator registrado" e "cancelar segue sendo ato
do diretor" por uma frase que diga o que o codigo garante — `bloqueada` e `cancelada` estao fora de
`EXIGEM_ATOR` (linha 789), entao nem (a) nem (b) exigem ator; o que (b) tem e (a) nao tem e
`--oportunidade` e um passo nao terminal; cancelar ser do diretor e norma. O mesmo ajuste nas duas
linhas de comentario do teste. Exigir identidade nessas arestas nao e este conserto: e `OP-721`.

## Explicação rival

- *"O teste passa porque o assert e fraco."* Excluida: os predicados de `assert.rejects` devolvem
  booleano e `node:assert` reprova retorno diferente de `true`; o passo (iv) usa `assert.equal`
  dentro do predicado; o antes reproduzido falha exatamente em (iv), com o codigo esperado.
- *"A falha do antes vem de outra coisa na base."* Excluida: o preload troca so `tarefas.js`, e o
  erro e o portao de `NEXT`, o mesmo que `mede-sem-ator.js` mede na base para
  `contexto_pendente -> bloqueada` com `--oportunidade` (`INVALID_TRANSITION`). Isso cobre tambem o
  passo (iii) no antes, que o teste nao chega a executar.

## O que não caiu

- **Os cinco casos sao asseridos, nao so executados.** (i) e (ii) por `await` que lanca em falha,
  mais o assert de `BLOQUEIO_AINDA_ABERTO` na volta; (iii) cinco `assert.equal` (estado,
  `estado_anterior`, `ator`, `motivo`, `oportunidade`); (iv) `BLOQUEIO_SEM_ACHADO`; (v)
  `INVALID_TRANSITION`; e ainda `SEPARACAO_VIOLADA` na montagem, o despertar entregando `T-714` ao
  papel `diretor` e a `cancelada` final com motivo. A ordem (iv) antes de (iii) e forcada e nao
  enfraquece: (iii) so registra `estado_anterior: contexto_pendente` se a recusa de (iv) nao deixou
  efeito, entao a ordem prova de quebra que a recusa e sem efeito colateral.
- **Efeito colateral de (b).** `BLOQUEAVEIS` nao e exportado; o unico leitor de `NEXT` fora de
  `tarefas.js` e `painel/quadro.js:65` (`LATERAIS` inalterado, `painel.test.js` verde); em
  `despertar.js`, `retrospectiva.js` e `validar.js` `NEXT` so aparece em comentario.
  `painel/publico/formato.js` mapeia `contexto_pendente` para `"fila"` (exibicao) e `retrospectiva.js`
  conta por estado. `exigirSeparacao` conta como julgador so quem bloqueou a partir de `em_revisao`
  ou `em_conformidade` (`tarefas.js:822-823`), entao um executor legitimo que bloqueie em
  `contexto_pendente` nao fica barrado de montar depois da reabertura.
- **Custo de despacho** (o nao medido do §7 da entrega), medido na rota do teste
  (`mede-despertar-julgador.js`, 22:01:29Z a 22:01:30Z): com `T-714` em `contexto_pendente`,
  `despertar({ ator: "critico-714" })` recusa `T-714` ("julgou esta tarefa e nao pode executar o
  proprio veredito; colisao em ator_revisao, ator_bloqueio_merito") e nao oferece montagem;
  `despertar({ ator: "exec-novo-714" })` serve `montando_contexto`. O seletor ja filtra o julgador
  (`despertar.js:1169-1180`, `FAIXAS_DE_EXECUCAO` inclui `contexto_pendente`). Nao e lacuna do
  conserto de OP-714. Efeito positivo nao reivindicado, lido no codigo e nao medido: a ordem de
  escalada ao subator de profundidade 1 (`despertar.js:932`, `DESPERTAR.md` §5.5) manda "registre a
  oportunidade e bloqueie a tarefa", o que em `contexto_pendente` era impossivel antes de (b).
- **Pergunta 10:** `bundle/prova-contexto.md` tem vazias as tabelas de exclusoes e de referencias
  nao resolvidas.
- **Pergunta 9:** as ausencias afirmadas na entrega (§3: nenhum leitor de `BLOQUEAVEIS`, nenhuma
  norma sobre saida de `contexto_pendente`) nomeiam os arquivos buscados e sobreviveram a minha busca.

## Oportunidades

- `OP-721` (aberta por este parecer): `bloqueada` e `cancelada` fora de `EXIGEM_ATOR` — de qualquer
  estado de trabalho se bloqueia e cancela sem `--ator`, e cancelar ser ato do diretor e so norma. E
  sobre identidade, nao sobre separacao: `despertar.js:1093` explica por que a separacao nao pode
  barrar `bloqueada`.
