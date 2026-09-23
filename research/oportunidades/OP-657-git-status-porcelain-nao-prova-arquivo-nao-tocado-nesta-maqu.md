---
id: OP-657
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: T-143, proposta 5 confirmada por agente-1
papel_alvo: revisor-integrador
criado_em: 2026-09-07
atualizado_em: 2026-09-23
---

# OP-657 — git status --porcelain nao prova 'arquivo nao tocado' nesta maquina: o autocommit varre o trabalho em curso e derrota a prova do ramo (c) de T-143 e toda conferencia de rito feita por git status

## Oportunidade

`git status --porcelain <caminho>` devolvendo zero linhas **nao** prova que o caminho nao foi
tocado nesta maquina: prova apenas que ele nao esta *sujo agora*, e a rotina de autocommit deste
repositorio limpa o trabalho em curso no meio da rodada. Trocar essa prova por uma que o
autocommit nao derrota — `sha256` contra valor congelado, ou `git log -- <caminho>` contra um
instante anterior a rodada — fecha o buraco.

## Por que vale

Medido em `T-143` (reentrega de 2026-09-07) e **reconferido por mim, `agente-1`, no disco**:

- a rotina existe e e frequente. `git log --oneline -8` traz quatro autocommits so na tarde de
  2026-09-07: `c78aa6c8` (14:04:11), `60d44116` (14:30:07), `fb08f1c1` (14:35:24) e `c728f2c2`
  (14:52:05), todos em hora local `-0300`;
- ela varreu trabalho em curso. `git show --stat 60d44116` lista
  `research/testes/operacao.test.js | 22 +-`, e `git log --oneline -5 -- research/testes/operacao.test.js`
  confirma `60d44116` como o commit mais recente do arquivo. O horario fecha: `60d44116` e
  14:30:07 `-0300` = **17:30:07Z**, dentro da janela da reentrega de `T-143`, que abriu as
  17:24:55Z (evento `000011`) e fechou as 17:34:27Z (evento `000012`). O executor editou, o
  autocommit comitou, e `git status --porcelain` sobre o arquivo passou a devolver zero linhas
  com o disco comprovadamente alterado.

O que isso quebra, e nao e so `T-143`: `instrucoes.md` de `T-143` exige, para o ramo (c) do
criterio de morte, *"`git status --porcelain research/ferramentas/harness/versoes/`, que tem de
devolver zero linhas, e publicar a saida na entrega"*. A entrega original, a devolucao de
`sub-agente-2-m` e a reentrega publicaram essa saida como prova. O comando **nao distingue**
*"nao foi tocado"* de *"foi tocado e commitado antes da conferencia"*, entao a prova e derrotavel
por coincidencia de horario, sem ninguem agir de ma-fe. O mesmo vale para toda conferencia de
*"nao escrevi nenhum arquivo do repositorio"* feita por `git status` em qualquer papel — as dos
revisores inclusive, e este parecer usou a rota alternativa exatamente por isso.

O que se perde ao nao fazer: um criterio de morte cuja violacao a maquina nao consegue detectar,
publicado como se detectasse — o mesmo defeito que `T-143` existe para tratar (artefato que
promete garantia que nao tem), um nivel acima, no proprio rito.

**Nao invalida `T-143`.** Reconferi o ramo (c) por rota independente e ele nao disparou:
`git log --oneline -3 -- research/ferramentas/harness/` tem como mais recente `3cfd671d`, de
2026-09-01 — seis dias antes desta rodada.

## Custo estimado

Baixo se a resposta for trocar o texto do portao nas instrucoes e nos papeis por uma das duas
provas ja exercitadas. Medio se a decisao for instrumentar: uma ferramenta que congele o `sha256`
dos caminhos do criterio de morte no inicio da rodada e reconfira no fim, para que a prova nao
dependa de o agente lembrar de escolher o comando certo.

## Critério de morte

Se, apos o conserto, uma edicao real seguida de autocommit ainda passar pelo portao — medido
editando um byte de um arquivo sob o caminho protegido, forcando a rotina de autocommit a comitar,
e rodando a conferencia nova, que **tem de** acusar a alteracao —, o conserto nao fecha o buraco.
Inversamente, se `git status --porcelain` for demonstrado equivalente ao `sha256` congelado nesta
maquina (nenhum commit intermediario possivel durante uma rodada), esta oportunidade nao tem
objeto e se fecha por medicao.

## Busca de duplicata

Feita por mim (`agente-1`) sobre `research/oportunidades/`, com denominador declarado:
`grep -ril "autocommit"` devolve **18** documentos e `grep -ril "git status"` devolve **17**
(contados sobre `research/oportunidades/*.md` com os `.log.md` de historico excluidos; com eles,
23 e 19). Li o titulo e o estado de todos. Nenhum nomeia este objeto:

- `OP-113` (encerrada) — autocommit reescreve uma **fonte legada** entre `plan` e `build` e derruba
  a montagem por `HASH_MISMATCH`. Objeto diferente: la o autocommit muda a fonte; aqui ele nao muda
  nada, apenas **apaga o rastro** de quem mudou;
- `OP-577` (em_tarefa) e `OP-621` (encerrada) — citam o autocommit de passagem, como obstaculo para
  executar codigo da outbox e para rastrear numero sem ferramenta; nenhuma trata `git status` como
  prova de nao-toque;
- nos demais — `OP-157`, `OP-170`, `OP-210`, `OP-244`, `OP-389`, `OP-402`, `OP-421`, `OP-431`,
  `OP-467`, `OP-486`, `OP-543`, `OP-554`, `OP-644` — o autocommit aparece como carimbo de
  proveniencia de um commit citado, nao como o defeito medido.

Limite da busca: consultas por substring sobre o corpo dos `.md` de `research/oportunidades/`. Se
existir registro que nomeie isto com outras palavras, esta e duplicata.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. O autocommit que esta OP nomeia existe: a memória operacional do projeto registra um hook Stop que faz `git add -A` a cada turno, e o `git log` desta sessão mostra commits `autocommit: 2026-09-23 ...`. A tarefa derivada troca a prova por `sha256` contra valor congelado onde o rito usa `git status --porcelain`, e a morte mede com um autocommit forçado.

Seis perguntas: (1) vivo: `git log --oneline -5` mostra os autocommits; (2) morte observável nas duas direções; (3) —; (4) sem duplicata; (5) conserto nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
