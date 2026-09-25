---
id: research.tarefas.T-199.outbox.resultado
tipo_documento: evidencia.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-09-25
---

# Resultado — T-199

Executor: `agente-2` (etapa 0 e etapa 1). Bundle `bundle:d02d6f53-8021-4216-8f34-51d4fc5ca4f4`
(`montar-contexto.js build`: `totalBytes` 637207, `unresolvedReferences` `[]`).
Estado de execucao: **passou** — os dois ramos do criterio de morte foram medidos numa copia
isolada do repositorio e nenhum disparou. Isso **nao instala** nada no repositorio vivo: o papel
nao escreve fora da outbox (escopo declarado na montagem, `bundle/instrucoes.md`, padrao de
`T-161`). A copia dos dois arquivos para `research/ferramentas/` e `research/testes/` e ato de
plataforma de quem integra; os comandos que geram os bytes exatos estao abaixo. Quem julga o
merito e o `revisor-critico`.

## Hipotese

**Hipotese:** se `research/ferramentas/propriedade.js` e `research/testes/nucleo.test.js` forem
trocados pelas versoes instalaveis derivadas de `T-186`, entao o preflight continua passando sem
issue de `propriedade.md` e a suite muda de estado em exatamente um teste (o novo `T-186: ...`),
**porque** `RES-T-186` mediu 0 linhas do ledger sem as duas colunas e ajustou as duas fixtures do
nucleo que dependiam da ausencia delas.

**Predicao:** (1) preflight tratado: `PASSOU`, zero linhas com "obrigatorios em toda fase";
(2) comparacao teste a teste controle x tratamento no mesmo commit: uma unica mudanca,
`ausente -> pass` no teste `T-186`.

**Criterio de morte (da tarefa):** falha se o preflight acusar qualquer linha de
`propriedade.md` com "obrigatorios em toda fase", ou se algum teste alem do novo mudar de estado
contra a corrida de controle do mesmo commit. **Rigor pretendido:** R3 (codigo deterministico,
controle e tratamento sobre o mesmo commit, controle positivo do portao).

## Instrumento

- Commit: `abb9a7c5099e10daf6ec0f1c8f18e2aba58b5467` (`git rev-parse HEAD` no instante da copia).
  Duas copias por `git archive <sha> | tar -x` em `<scratchpad>/agente-2-T-199/ctl` e `.../trt`.
  `sha256sum` na copia: `propriedade.js` `e57af4eb…`, `nucleo.test.js` `d23d6814…`,
  `propriedade.md` `00803c02…` — iguais aos congelados no bundle e aos que `RES-T-186` publicou.
  Nenhum teste nem preflight rodou no diretorio real.
- `propriedade.js` instalavel: `node outbox/codigo/gerar-propriedade-instalavel.js <saida>`
  (de `research/tarefas/T-199`). Le a copia congelada `propriedade-corrigido.js` (sha256 LF
  `9459d71e…`, conferido pela saida do script), devolve a linha `id:` a
  `research.ferramentas.propriedade` e retira o comentario de instalacao de tres linhas, cada
  troca exigindo exatamente uma ocorrencia. Saida: sha256 LF
  `593f4e70f4c22b0b7d051baca2fc342333c492022b8560a5bbcbfb32488b4f08`. O instalavel nao fica na
  outbox porque carregaria o mesmo `id` do arquivo vivo (mesma razao de `T-186`).
- `nucleo.test.js` instalavel: `gerar-nucleo-corrigido.js --instalar` de `T-186` (sha256
  `64a1e5eb…`, copiado do bundle para `<scratchpad>/agente-2-T-199/gen/outbox/codigo/`, ao lado
  de `gen/bundle/arquivos/research/testes/nucleo.test.js`, porque o gerador resolve o congelado
  relativo a propria pasta). Saida `--instalar`: sha256 LF
  `d5fbc963fd47c4f6755ae5797868c2c56a7316318a003d74e1bb643689165fdf`. **Ground truth do
  gerador:** a mesma invocacao sem `--instalar` deu `584175069fec…`, o valor que `RES-T-186`
  publicou; `diff` entre as duas saidas: so a linha `id:` e as duas linhas de comentario.
- `diff <(tr -d '\r' < ctl/research/ferramentas/propriedade.js) trt/research/ferramentas/propriedade.js`:
  `atualizado_em` (2026-08-31 -> 2026-09-23), o bloco da paridade trocado pela exigencia das duas
  colunas (linhas 134–141), e o bloco `require.main` final de `T-186`. **Decisao registrada:** o
  bloco `require.main` foi mantido porque o objetivo manda remover so o comentario de instalacao e
  devolver o `id`; `RES-T-186` diz que quem instala "pode manter ou retirar". Ele nao muda a
  interface importada.
- Comparacao teste a teste: `node outbox/codigo/comparar-suites.js <controle> <tratamento>`
  (parser do reporter spec: `✔` pass, `✖` fail, `﹣` skip; para no bloco "failing tests").
  Conferido contra o proprio runner: 378/368/2/8 e 379/369/2/8 batem com as linhas `ℹ tests`,
  `ℹ pass`, `ℹ fail`, `ℹ skipped` das duas saidas.

## Ramo 1 — preflight

`npm run research:preflight` nas duas copias (`outbox/tabelas/preflight-controle.txt`,
`preflight-tratamento.txt`):

| copia | resultado | exit | avisos | linhas "obrigatorios em toda fase" |
|---|---|--:|--:|--:|
| controle | `PASSOU: 6756 documentos, 6756 IDs, 233 aviso(s)` | 0 | 233 | 0 |
| tratamento | `PASSOU: 6756 documentos, 6756 IDs, 233 aviso(s)` | 0 | 233 | 0 |

(`grep -c "obrigatorios em toda fase"`; `sha256sum` das duas saidas e identico, `8bddb1a1…`.)
**O ramo 1 nao disparou.** Os 233 avisos sao iguais nas duas e nenhum cita `propriedade`
(`grep -ci propriedade` = 0 em ambas).

**Controle positivo — o preflight de fato exercita o portao.** Um zero so vale se o instrumento
seria capaz de acusar. Nas duas copias, apaguei `Origem legada` e `Hash legado` da linha 72 de
`propriedade.md` (`SRC-BRAIN-STATE`, fase `preparada`), rodei `node research/ferramentas/validar.js`
e restaurei o arquivo (sha256 `00803c02…` conferido depois):

| copia | resultado |
|---|---|
| controle | `PASSOU … 234 aviso(s)`, exit 0 — o buraco que `T-186` fecha |
| tratamento | `FALHOU (1 erro(s))`, exit 1: `propriedade.md:72: origem_legada e hash_legado ausente(s); origem_legada e hash_legado sao obrigatorios em toda fase (fase preparada)` |

(`outbox/tabelas/controle-positivo-controle.txt`, `controle-positivo-tratamento.txt`.)

## Ramo 2 — suite

`npm test` nas duas copias (`outbox/tabelas/suite-controle.txt`, `suite-tratamento.txt`);
comparacao em `outbox/tabelas/suite-comparacao.json`:

| corrida | tests | pass | fail | skipped |
|---|--:|--:|--:|--:|
| controle | 378 | 368 | 2 | 8 |
| tratamento | 379 | 369 | 2 | 8 |

Mudancas de estado: **uma** — `T-186: origem_legada e hash_legado sao obrigatorios em toda fase`,
`ausente -> pass`. **O ramo 2 nao disparou.**

As 2 falhas sao as mesmas nas duas corridas: `T-174 E3.7` e `T-174 E3.8` (saida identica de
`selecionar()`/modo `--tarefa`). Nao sao objeto desta tarefa e nao foram investigadas.

## Anomalias e limites

- **Numero diferente de `RES-T-186`.** La a suite final deu 370 tests, 3 fail (um deles
  `OP-755`); aqui 378/379 tests e 2 fail, nenhum deles `OP-755`. O commit e outro (`HEAD` andou de
  `5bae0982…` para `abb9a7c5…`), entao a suite mudou; a comparacao valida e controle x tratamento
  **no mesmo commit**, como o criterio pede. Nao investiguei por que o teste de `OP-755` deixou de
  falhar.
- **Nao instalado no vivo.** O que foi medido e a copia isolada. Se `propriedade.js`,
  `nucleo.test.js` ou `propriedade.md` vivos mudarem antes da instalacao, os geradores abortam
  (troca exige exatamente uma ocorrencia) ou os sha256 acima deixam de bater — reconfira antes de
  copiar.
- **Colaboradores** (`validar.js`, `metadata.js`, `test/run.js`, etc.) foram exercitados por
  execucao, nao lidos (Exclusoes do bundle).
- Tempo: `npm test` levou `real 2m22s` nas duas copias, rodando em paralelo numa maquina
  compartilhada; numero informativo, nao criterio.

## Como instalar (para quem integra)

```bash
cd research/tarefas/T-199
node outbox/codigo/gerar-propriedade-instalavel.js ../../ferramentas/propriedade.js
# nucleo: gerar-nucleo-corrigido.js de T-186 com --instalar, a partir da pasta de T-186
cd ../T-186 && node outbox/codigo/gerar-nucleo-corrigido.js ../../testes/nucleo.test.js --instalar
```

Conferir depois: sha256 LF `593f4e70…` e `d5fbc963…`; `npm test` com uma unica mudanca de
estado; `npm run research:preflight` passando. Nenhum dos dois tem `.log.md` companheiro hoje
(`ls research/ferramentas/propriedade.log.md research/testes/nucleo.test.log.md`: ambos ausentes).

Fonte dos numeros de suite: `grep -E "^ℹ (tests|pass|fail|skipped)" outbox/tabelas/suite-*.txt`
(378 e 379 tests); `totalBytes` 637207 de `grep totalBytes` na saida do `build`. Os 370 de
`RES-T-186` sao [relato: `research/tarefas/T-186/outbox/resultado.md`, secao Instrumento].

## Transferencia

A estrutura abstrata deste resultado se aplica a outra frente? **Nao** — e instalacao de um
conserto de ferramenta ja medido; o unico padrao reaproveitavel (controle positivo do portao antes
de aceitar um zero do preflight) ja e norma do papel.
