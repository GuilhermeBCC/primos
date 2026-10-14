---
id: OP-936
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: aberta
origem: T-261 via RC-T-261
papel_alvo: planejador
criado_em: 2026-10-14
atualizado_em: 2026-10-14
---

# OP-936 — montar-contexto build hasheia saida txt em LF e o sha256sum do arquivo de origem em CRLF difere; falta nota no papel agente-cientifico

## Oportunidade

Registro: quem declara no manifesto de montagem o `sha256` de saida bruta `.txt` com CRLF (`research/tarefas/T-245/outbox/tabelas/out_logd_v2_8.txt`) com `sha256sum` do arquivo de origem tem o `build` de `montar-contexto.js` recusando o digest, que so confere sobre o texto normalizado em LF; a correcao e `montar-contexto.js refresh` (uma volta perdida por tarefa). Medicao do executor [relato: `research/tarefas/T-261/outbox/propostas.md`, decidida por critico-T261-s1; `sha256sum` da origem 4477047370df..., 8576 bytes, 176 CR; copia congelada cba8e418c43b..., 8400 bytes].

## Por que vale

O papel `agente-cientifico` (secao de digest, `grep -n "Digest de artefato textual novo usa LF"`) cobre artefato versionado novo, mas nao diz que o pino de **fonte de bundle em CRLF** no manifesto deve ser o da copia LF. Uma linha no papel evita a volta de refresh. Alteracao de papel exige o rito de norma (nivel 2): isto e so o registro.

## Custo estimado

Uma linha de texto no papel, ou nada se a decisao for manter o `refresh` como rito.

## Critério de morte

Morre se `montar-contexto.js plan` ja imprime o digest LF correto da fonte CRLF (entao o executor nao precisaria calcular a mao), medido rodando `plan` sobre `out_logd_v2_8.txt`: nao medido pelo integrador.

## Busca de duplicata

`ls research/oportunidades | grep -E "montar|sha|hash|lf|crlf"` (integrador-T261-s1, motor GNU grep do Git Bash, sem `-i -F`) deu candidatas proximas: OP-437 (encerrada: normaliza CRLF para LF em saidas de programa sob outbox, antes de plano/refresh/hash), OP-590 (fonte `.md` pinada em CRLF), OP-437 explica o comportamento mas nao a nota no papel. Nao e duplicata de nenhuma lida pelo titulo; o corpo de OP-590 nao foi lido por mim. Sem controle positivo formal alem de as proprias OP-437/590 terem sido achadas.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
