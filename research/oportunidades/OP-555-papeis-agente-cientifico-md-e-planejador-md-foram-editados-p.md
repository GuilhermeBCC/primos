---
id: OP-555
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: OP-440, OP-447, OP-451, OP-455, sessao 2026-09-01 (agente executor editou norma de papel diretamente, sem passar por escalada-ao-dono)
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# OP-555 — papeis agente-cientifico.md e planejador.md foram editados por agente executor sem escalar ao dono

## Oportunidade

Um agente executor, ao consertar `OP-440`, `OP-447`, `OP-451` e `OP-455` (sessão de correção
real da fila de oportunidades, 2026-09-01), adicionou parágrafos novos diretamente em
`research/governanca/papeis/agente-cientifico.md` (linhas ~193, ~305, ~347) e
`research/governanca/papeis/planejador.md` (linhas ~154, ~158) — cada um citando a OP que
motivou a mudança, com data e evidência. `PAPEIS.md` §10 (contrato do zelador) diz
explicitamente: "mudar norma — `AGENTS.md`, `DEC-*`, papéis e protocolos são do dono
(`escalada-ao-dono.md` §1); item cujo conserto muda norma **sempre promove**." Isso não foi
seguido: a mudança foi aplicada direto, não escalada.

## Por que vale

Papéis são a definição de quem faz o quê no fluxo inteiro — um erro ali (mesmo bem-intencionado
e bem evidenciado) se propaga para toda tarefa futura que ler aquele papel, sem o dono ter
decidido que aquela é a formulação certa. O ganho de escalar é o mesmo que justifica a regra em
primeiro lugar: revisão antes de virar norma, não depois.

## Custo estimado

Baixo: é revisão de ~5 parágrafos curtos, já escritos, já datados e já citando evidência
(cada um nomeia a OP e a medição que o motivou). O dono pode simplesmente confirmar que ficam,
pedir ajuste, ou reverter — não é reescrita do zero.

## Critério de morte

Esta oportunidade morre se o dono (ou um papel por ele delegado) confirmar os cinco parágrafos
como corretos e mantê-los — nesse caso o conteúdo estava certo, só o rito de escalada que
faltou, e fica registrado como isso. Morre também se os parágrafos forem revertidos por
conflitarem com alguma norma que o agente não tinha visão para conferir.

## Busca de duplicata

Buscado por `agente-cientifico.md` e `planejador.md` na fila de oportunidades. `OP-549` trata
de um desvio parecido (ferramenta nova criada sem tarefa+parecer) mas é sobre código, não
sobre norma de papel — mesmo padrão de causa (agente com autorização ampla do dono pra
"consertar de verdade" tocando em superfície que tem barreira própria), alvo diferente.

**Atualização 2026-09-01 (mesmo dia, lote seguinte da mesma sessão):** o padrão se repetiu.
`OP-351` e `OP-364` acrescentaram mais duas perguntas normativas em `planejador.md` (seção "As
seis perguntas"); `OP-367` acrescentou exigência em `agente-cientifico.md` §0.3; `OP-376`
corrigiu uma frase em `research/governanca/FLUXO.md`. Mesma causa raiz (agente com autorização
ampla editando qualquer arquivo que a oportunidade nomeasse, sem exclusão explícita de
`research/governanca/`), efeito maior do que o medido na primeira passada. A partir deste
achado, as instruções dos lotes seguintes desta sessão passaram a excluir
`research/governanca/` inteira do que um agente pode editar direto (mesmo tratamento de
`fontes-legadas/`) — mas os `research/governanca/papeis/*.md` e `FLUXO.md` já tocados por
`OP-351`, `OP-364`, `OP-367`, `OP-376`, `OP-440`, `OP-447`, `OP-451`, `OP-455` continuam
pendentes desta revisão.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
Deixada `aberta` de propósito — quem fez o desvio não deve julgar o próprio desvio. Ficou para
o dono decidir.

**Encerrada em 2026-09-01, por decisão direta do dono** (perguntado explicitamente): os
parágrafos ficam — cada um é curto, datado, cita a oportunidade e a evidência que o motivou.
O critério de morte ("dono confirma os parágrafos como corretos e mantém") foi satisfeito. O
rito que faltou (escalar antes de aplicar, não depois) fica registrado aqui como lição — as
instruções dos lotes seguintes desta mesma sessão já passaram a excluir
`research/governanca/` inteira da autorização de edição direta, então o desvio não se repetiu
depois deste achado.
