---
id: T-315-resultado
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-315
---

# Resultado T-315 (executor sub-orq-n)

Estado de execucao: `passou`. Rigor: R1 (conserto de codigo, teste de regressao, texto de norma). Nao e claim nem promocao. Nenhuma OP real foi encerrada ou movida (OP-681 e as demais ficam para o integrador).

## Decisao declarada

`encerrar` aceita a origem `sem_desfecho`: uma palavra a mais em `ORIGENS_QUE_ENCERRAM` (`research/ferramentas/oportunidades.js:382`; antes, linha 372: `["aberta","aceita","em_tarefa"]`, conferido por `git show HEAD:research/ferramentas/oportunidades.js | grep -n "^const ORIGENS_QUE_ENCERRAM"`). As guardas ja existentes de `encerrarOportunidade` valem sem mudanca: `--papel revisor-integrador` (outro papel ou ausente recusa), `--artefato` minimo 3 caracteres e diferente de `true`, `--motivo` minimo 20. O rastro e a linha de historico `oportunidades.js encerrar`, agora com o marcador `[saida de sem_desfecho]` depois de `artefato: ...`, para a saida nao se confundir com encerrar a partir de `aberta`. Nenhuma aresta nova para `aberta` ou `aceita`: `aceitarOportunidade` nao foi tocada e segue saindo so de `aberta`; `marcarSemDesfecho` segue saindo so de `em_tarefa`.

## Teste vermelho antes, verde depois

Teste novo: `research/testes/oportunidades-saida-sem-desfecho.test.js` (3 casos), escrito antes do conserto e registrado em `test/run.js`.
- Contra `oportunidades.js` sem alteracao (sha256 `a9dfa111...5db1`, conferido por `sha256sum` antes de editar): `node --test` deu `tests 3, pass 1, fail 2`. Saida em `outbox/tabelas/teste-vermelho.txt`; os dois vermelhos morrem em `OP-960: aresta sem_desfecho -> encerrada nao existe em ... secao 7`.
- Depois do conserto: `node --test research/testes/oportunidades-saida-sem-desfecho.test.js` -> `tests 3, pass 3, fail 0`.
- Limite: o caso 2 (recusas por papel, artefato e motivo) passa tambem antes, pois a recusa pelas guardas anteriores a origem ja existia. Ele trava que a saida nova nao as afrouxa; nao prova a aresta. Os dois casos que provam a aresta sao o 1 e o 3.

## Testes existentes que mudaram, e por que

- `research/testes/operacao.test.js` (teste de T-307): travava `sem_desfecho -> encerrada` como recusa. Agora `sem_desfecho` entra no laco das origens aceitas; `recusada` segue recusada.
- `research/testes/oportunidades-faixa-falhou-cancelada.test.js` (T-311): exigia o texto `nao tem saida por ferramenta` em FLUXO.md. Agora exige `tem **uma** saida por ferramenta` e proibe a frase antiga.

## npm test (saidas em `outbox/tabelas/npm-test-antes-depois.txt`)

Antes: `tests 574, pass 566, fail 0, skipped 8`. Depois: `tests 577, pass 569, fail 0, skipped 8` (+3 do teste novo).

## Norma atualizada, cada uma com entrada de `.log.md` (`historico.js registrar`)

- `research/governanca/FLUXO.md` §7: lista de estados, linha `encerrar` da tabela, paragrafo de `sem_desfecho` e o paragrafo "Na duvida, `difere`" (entrada 26 do log).
- `research/governanca/papeis/revisor-integrador.md`: item 10 e a secao de OP nao-origem de tarefa (entrada 24).
- `research/governanca/DECISOES.md`, nota de `DEC-006` (entrada 8).
- `retrospectiva.js:1030` ja sugeria "encerrar apontando o que resolveu" para OP `sem_desfecho`; passa a ser ato que a ferramenta aceita. Nao foi editada.

## Gates

- `node research/ferramentas/catraca-normativa.js conferir`: `PASSOU: 29 ancoras de nivel 3 intactas em 4 arquivos`, antes e depois. `git diff --stat -- AGENTS.md` vazio; `ANCORAS` nao tocadas.
- `npm run research:preflight`: `[RESEARCH] PASSOU: 9597 documentos ... 3 aviso(s)` (os tres avisos sao OP-1014, OP-1015 e um arquivo de lab, de outras sessoes, nao tocados aqui) e `[SUPERFICIES] PASSOU`.

## Criterio de morte

Nenhum disparou: o teste falhou antes (2 de 3); a saida so passa com `revisor-integrador`, `--artefato` e `--motivo`; nao ha aresta nova para `aberta` ou `aceita`; AGENTS.md 2.5/2.12 e ancoras intactos; `grep -c "sem_desfecho.*encerrada" research/ferramentas/tarefas.js` -> `0` e nao havia outra origem em `oportunidades.js` (so a constante acima).

## O que nao foi medido

Nenhuma OP real foi encerrada: o caminho foi exercitado so em fixtures temporarias. Nao medi que o artefato apontado resolve de fato a OP; a ferramenta confere so que ele foi nomeado, como em `encerrar` de sempre, e a conferencia de mérito e do integrador. `--papel` segue rotulo declarado e nao autenticado (FLUXO §7).

## Transferencia

Nao: a estrutura (estado terminal parcial sem saida declarada) ja esta coberta pela mesma aresta; nenhuma outra frente tem o mesmo desenho.
