---
id: OP-1085
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
classe_defeito: nao-classificada
estado: aberta
origem: T-327 (PROP-T-327 proposta 5, confirmada por sub-orq1209-b); AGENTS.md §1, evidencia.js l.30, DECISOES.md
papel_alvo: zelador
criado_em: 2026-12-10
atualizado_em: 2026-12-10
---

# OP-1085 — texto de norma e comentario que contam estados e decisoes ficaram velhos com DEC-016

## Oportunidade

Tres textos contam estados ou decisoes e ficaram velhos com a DEC-016: `AGENTS.md` §1 diz "`DEC-001` a `DEC-015`"; `research/ferramentas/evidencia.js` linha 30 diz que `aberta|aceita|em_tarefa|sem_desfecho|recusada|encerrada` "sao os seis canonicos" (agora sao sete, com `arquivada`); a tabela de `research/governanca/DECISOES.md` lista `DEC-001` a `DEC-013` e nao tem `DEC-014` nem `DEC-015`.

## Por que vale

Nenhum dos tres muda comportamento; o ganho e que quem le a norma ou o comentario nao se engane sobre quantos estados e decisoes existem. `AGENTS.md` e nivel 3 (FLUXO §14), entao o primeiro texto exige quorum de 3 linhagens e nao cabe ao zelador.

## Custo estimado

Tres edicoes de uma linha. A de `AGENTS.md` e nivel 3 (tarefa com 3 linhagens e a catraca); as outras duas sao nivel 2 e nivel 1.

## Critério de morte

Morre se `grep -n -E "DEC-001. a .DEC-015|seis canonicos" AGENTS.md research/ferramentas/evidencia.js` nao devolver mais linha e a tabela de `DECISOES.md` listar de `DEC-001` a `DEC-016`.

## Busca de duplicata

Nenhuma OP aberta trata da contagem de estados ou de decisoes. Z-111 e Z-112 (zeladoria) tratam de outro texto de DEC-009. Achado de PROP-T-327 proposta 5 [relato], nao reproduzido por mim.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
