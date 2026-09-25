---
id: OP-780
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: RC-T-196 (agente-3, revisor-critico de T-196)
papel_alvo: agente-cientifico
criado_em: 2026-09-24
atualizado_em: 2026-09-25
---

# OP-780 — A metade janela-da-primeira-entrada do conserto de T-196 nao e exercida por nenhum teste: trocar janela.desde de volta pela ultima entrada em executando mantem os 3 testes T-196 verdes

## Oportunidade

Reverter só a metade (2) do conserto de `T-196` (`janelaNivel3`) não faz nenhum teste falhar.
Medido por `agente-3` em `RC-T-196`, achado 1, em cópia do repositório no scratchpad: com o
primeiro argumento de `arquivosNivel3Tocados` em `exigirQuorumNivel3` trocado de `janela.desde`
para `ultimaTransicaoPara(eventos, "executando")?.at`, `node --test --test-name-pattern "T-196"
research/testes/catraca-normativa.test.js` (2026-09-25T01:51:24Z) deu `pass 3 fail 0`. Controle
(fotografia desligada, janela nova, 01:51:14Z): rota A falha, rota B passa — a rota B é fechada
por qualquer das duas metades, e com fotografia o digest basta.

## Por que vale

A janela-da-primeira-entrada só decide em tarefa cuja primeira entrada **não** gravou
`ancorados_sha256` (anterior a `T-196`: a própria `T-196`, `T-192`, `T-194`). É para elas que o
resultado de `T-196` afirma que a rota B fecha, e hoje isso é leitura do código sem teste que
segure uma reversão.

## Custo estimado

Um teste: rota B com os eventos de entrada sem `ancorados_sha256`, que falhe com a janela antiga
e passe com a nova.

## Critério de morte

A tarefa derivada falha se o teste novo não falhar contra `tarefas.js` com a janela revertida, ou
se passar a exigir fotografia em tarefa antiga.

## Busca de duplicata

`ls research/oportunidades | grep -iE "janela.*primeira|janelanivel3"`: nada.

## Decisão

**Aceita pelo planejador em 2026-09-25 por `planejador-g1`.** O dono pode reverter.

Aceita, **sem tarefa nesta rodada**. Classe 2: teste que falta para uma metade de conserto já instalado (mutação medida em `RC-T-196` achado 1: `pass 3 fail 0` com a janela revertida). Conserto nomeado (um teste de rota B com eventos de entrada sem `ancorados_sha256`), barato, e pode ir na mesma tarefa que `OP-778` — os dois tocam `arquivosNivel3Tocados`/`janelaNivel3` e o mesmo arquivo de teste; o planejador que criar a tarefa decide se junta.

Seis perguntas: (1) vivo, medido; (2) morte observável; (3) —; (4) sem duplicata; (5) nomeado; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
