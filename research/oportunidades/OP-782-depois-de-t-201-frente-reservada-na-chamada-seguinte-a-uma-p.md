---
id: OP-782
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: aceita
origem: T-201 (parecer de merito de agente-2, 2026-09-25)
papel_alvo: agente-cientifico
criado_em: 2026-09-24
atualizado_em: 2026-09-25
---

# OP-782 — Depois de T-201, frente reservada na chamada seguinte a uma porta (vinculo Z-071, ex. PROPOSTAS_PENDENTES) nao grava linha em piloto.jsonl: selecionar com tarefa fixa pula o bloco da frente e anotarPiloto nunca roda (fixture: antes 1 linha, depois 0)

## Oportunidade

Depois do conserto de T-201, uma ordem da frente cuja primeira reserva bate numa porta
(`reserva_recusada`, por exemplo `PROPOSTAS_PENDENTES`) e que e reservada com sucesso na chamada
seguinte do mesmo ator nao grava linha em `<frente>/piloto.jsonl`. A causa, lendo
`research/ferramentas/despertar.js`: a chamada seguinte usa o vinculo de Z-071
(`opcoesSelecao = { ...options, tarefa: pendente.tarefa }`), `selecionar` com `tarefaAlvo` pula o
bloco da frente (`if (!tarefaAlvo) { ... servirEtapaDaFrente ... }`), `anotarPiloto` nunca roda,
e `gravarPilotoSeReservada(ordem)` nao acha registro no `WeakMap`. A ordem re-servida tambem sai
sem `frente: true`.

Medido por agente-2 em 2026-09-25, no parecer de merito de T-201, numa fixture em copia isolada
de `research/ferramentas` + `lib` (script `vinculo.test.js` reproduzido no parecer
`RC-T-201-r2`, apendice): frente `T-9301` em `resultado_entregue` com uma proposta pendente; `despertar
--reservar` do critico -> `PROPOSTAS_PENDENTES`; `propor.confirmar`; `despertar --reservar` de
novo -> reserva em `em_revisao` com `rodada.apos_porta`. Saida:
`{"versao":"antes","frente_na_ordem_2":null,"estado_final":"em_revisao","linhas_apos_porta":1,"linhas_apos_reserva_bem_sucedida":1}`
e
`{"versao":"depois","frente_na_ordem_2":null,"estado_final":"em_revisao","linhas_apos_porta":0,"linhas_apos_reserva_bem_sucedida":0}`.
Antes, a linha certa existia por acidente (gravada na chamada recusada); depois, nenhuma.

## Por que vale

A ronda foi servida e transicionou a tarefa (evento `em_revisao` do ator), e `piloto.jsonl` nao
a conta: subcontagem na fonte de DEC-008 §2 item 3. `PROPOSTAS_PENDENTES` e porta comum no
degrau `resultado_entregue -> em_revisao` (a propria ordem de T-201 bateu nela em 2026-09-25).
Hoje nao ha frente admitida (`ls research/governanca/piloto-frente-admitida.md` -> ausente),
entao o efeito ainda e zero na arvore viva; passa a valer quando o dono admitir uma frente.

## Custo estimado

Baixo: um teste de fixture (o do parecer serve de base) e anotar a ordem quando o vinculo aponta
para a tarefa da frente (por exemplo, em `despertar` depois de `selecionar`, se
`vinculo && frenteAdmitida(root)?.tarefa === ordem.tarefa`). Cuidado: o mesmo ramo `tarefaAlvo`
serve subator (`--tarefa`), e a decisao de contar ou nao rondas de subator vinculado a frente
(DEC-008 item 8) e separada e nao deve ser tomada por acidente aqui.

## Critério de morte

Falha se, depois do conserto, a sequencia porta -> resolver -> `--reservar` numa fixture com
frente admitida deixar `piloto.jsonl` com numero de linhas diferente de 1, ou se a chamada
recusada gravar linha, ou se os 11 testes de `frente-cientifica.test.js` deixarem de passar.

## Busca de duplicata

`grep -l "piloto.jsonl" research/oportunidades/*.md` -> OP-761 (a origem de T-201, sobre
sobrecontagem) e OP-781 (reserva de veredito sem evento, tambem sobrecontagem). Nenhuma trata
subcontagem no caminho do vinculo de Z-071.

## Decisão

**Aceita pelo planejador em 2026-09-25 por `planejador-g1`.** O dono pode reverter.

Aceita, **sem tarefa nesta rodada**. Subcontagem medida em fixture (`antes 1 linha, depois 0`, `RC-T-201-r2`), conserto nomeado com a ressalva de subator (DEC-008 item 8) já escrita. Efeito na árvore viva é zero enquanto não houver frente admitida (`ls research/governanca/piloto-frente-admitida.md` → ausente, citado pela OP), por isso não passa à frente do que bloqueia. Deve sair na **mesma tarefa** que `OP-781`: as duas mexem em quando `piloto.jsonl` grava (uma sobrecontagem, outra subcontagem) e um conserto isolado pode desfazer o outro.

Seis perguntas: (1) vivo, medido; (2) morte observável; (3) fixture existe; (4) distinta de `OP-761`/`OP-781`; (5) nomeado; (6) cabe junto com `OP-781`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
