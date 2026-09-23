---
id: OP-683
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: RC-T-100-r2, revisao de merito de T-100 por agente-2 em 2026-09-09
papel_alvo: revisor-integrador
criado_em: 2026-09-09
atualizado_em: 2026-09-23
---

# OP-683 — T-100/outbox/resultado.md declara atualizado_em 2026-08-26 mas foi editado em 2026-09-01 e 2026-09-08 (26174 B -> 29097 B), e resultado.log.md tem uma unica entrada cujo digest_depois 3684aca30ecf e o da versao ANTERIOR ao conserto de 2026-09-08: quem reconstruir a versao corrente pelo historico recebe a pre-conserto

## Oportunidade

`research/tarefas/T-100/outbox/resultado.md` afirma sobre si mesmo uma data que nao e a sua,
e o historico append-only que deveria corrigir isso para na versao anterior:

| o que o arquivo diz | o que o disco mede |
|---|---|
| `atualizado_em: 2026-08-26` no front matter | mtime 2026-09-08, e o corpo carrega blocos rotulados *"Correcao datada de 2026-09-01"* e *"Correcao datada de 2026-09-08"* |
| `outbox/resultado.log.md` tem **1** entrada, de 2026-09-01, `digest_depois: 3684aca30ecf` | `3684aca30ecf...` e o `sha256` LF do arquivo de `26 174 B` **congelado no bundle** — a versao **anterior** ao conserto de 2026-09-08. O arquivo vivo tem `29 097 B` e `sha256` LF `991302d5d1c6...` |

Logo: a edicao de 2026-09-08 — os quatro consertos de `OP-623` — nao esta registrada em
nenhuma entrada do historico do proprio arquivo, e quem reconstruir a versao corrente pelo
`.log.md` recebe a pre-conserto.

**A causa nao e esquecimento de um agente, e e isso que faz a oportunidade valer:**
`research/ferramentas/validar.js:465` exclui `outbox` da varredura de digest —
`const excluded = new Set(["projecoes", "bundle", "lease", "outbox", "node_modules", "harness"])`.
Nenhuma entrega de tarefa e conferida contra o proprio historico. Por isso
`npm run research:preflight` roda verde sobre este arquivo e acusa `RC-T-159-r3` e
`propriedade.md`, que estao em diretorios cobertos.

## Por que vale

**Ganho concreto.** O `.log.md` de uma entrega e o unico lugar onde se le *que versao
respondeu a que achado*. Em `T-100` isso ja e carga real: `RC-T-100` foi fechado contra a
versao de 2026-09-01 e `OP-623` contra a de 2026-09-08, e as duas sao o mesmo caminho de
arquivo. Sem entrada, a unica forma de saber qual e qual e reconstruir por `sha256` a mao
contra o bundle — foi o que precisei fazer para conferir o braco *"nenhum digito muda"*
desta rodada.

**O que se perde ao nao fazer.** A garantia e assimetrica e do lado errado: documentos
normativos e pareceres tem digest conferido por codigo, e as **entregas** — o produto da
pesquisa, o que o acervo cita — nao tem nenhum. Um `resultado.md` pode ser editado em
qualquer rodada futura sem deixar rastro conferivel, e o portao que existe para pegar
exatamente isso esta configurado para nao olhar.

## Custo estimado

Duas partes, e so a segunda e de fato uma decisao.

1. **O conserto pontual em `T-100`**: baixo, minutos — uma entrada em
   `outbox/resultado.log.md` para a edicao de 2026-09-08 e `atualizado_em: 2026-09-08` no
   front matter. Nao toca em medicao.
2. **A cobertura**: media, e nao e mecanica. `outbox` foi excluida por razao provavel — a
   pasta tem CSV, `.py` e `.txt`, e exigir historico de artefato binario ou gerado seria
   ruido. A decisao a tomar e o recorte: cobrir so `resultado.md` e `propostas.md`, ou toda
   `outbox/*.md`. Quem decide isso e o `revisor-integrador`, nao quem escreve o parecer de
   merito — e e por isso que isto e oportunidade e nao achado.

## Critério de morte

Falha se, apos o conserto, qualquer uma der positivo:

1. `research/tarefas/T-100/outbox/resultado.md` ainda declarar `atualizado_em: 2026-08-26`;
2. a ultima entrada de `research/tarefas/T-100/outbox/resultado.log.md` ainda trazer
   `digest_depois: 3684aca30ecf`, ou o digest da ultima entrada nao bater com o `sha256` LF
   do arquivo vivo;
3. `validar.js` continuar excluindo `outbox` sem que a exclusao esteja **declarada e
   justificada por escrito** no proprio arquivo ou na norma — isto e, se a decisao de nao
   cobrir for tomada, ela vale, mas tem de ficar escrita; silencio nao e decisao.

Falha tambem se o conserto **alterar o corpo de `resultado.md`**: o escopo aqui e front
matter e historico, e nenhum digito de medicao pode mudar. Qualquer diferenca no texto entre
o `sha256` LF `991302d5d1c6...` de hoje e a versao pos-conserto, fora da linha
`atualizado_em`, e defeito.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` por `historico append-only`, `digest_depois` e
`mudou fora do protocolo`. Retornam nove, das quais cinco `encerrada` (`OP-068`, `OP-168`,
`OP-402`, `OP-414`, `OP-551`) e tres `aberta` alem desta:

- **`OP-636`** e **`OP-661`** / **`OP-678`** — sao o `preflight` vermelho por `C-020`
  (`hipotese confirmada exige R3 ou R4`). Outro portao, outro arquivo, outra causa;
- **`OP-644`** — `RC-T-159-r3...md` mudou fora do protocolo e **`validar.js` acusa**. E o
  caso complementar e nao o mesmo: ali o portao **funciona** e o arquivo esta em diretorio
  coberto; aqui o portao **nao olha**, por exclusao explicita de `outbox` em
  `validar.js:465`. `OP-644` pede consertar um arquivo; esta pede decidir uma cobertura;
- **`OP-628`** — `prepare-claim` acrescenta linha em `propriedade.md`. Diretorio coberto,
  ferramenta diferente.

Nenhuma cobre a exclusao de `outbox` da varredura de digest, que e o achado desta.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: o caso é de tarefa terminal e a parte geral é de `OP-705`.** `T-100` está `falhou`. A data declarada e o histórico parado em `3684aca30ecf` são sintomas de outbox editada sem histórico, e o ramo 3 da morte (a exclusão de `outbox` em `validar.js`, declarada ou não) é exatamente o objeto de `OP-705`, `aceita` nesta rodada. Consertar o front matter e o `.log.md` de `T-100` sozinho não fecha o buraco que produziu o sintoma.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
