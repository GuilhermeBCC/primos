---
id: Z-082
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: revisao-critica.js
origem: npm run research:preflight rodado por agente-2 no rito de conformidade de T-195, 2026-09-24
ator_fechamento: agente-2
criado_em: 2026-09-24
atualizado_em: 2026-09-24
---

# Z-082 — preflight avisa que RC-T-195 mudou fora do protocolo: arquivo vivo tem sha256 4eb84d5ea50a (bruto e LF iguais) e o log tem uma unica entrada de criacao com digest_depois 5d3a4c8a6415; mesmo mecanismo de OP-744 (corpo preenchido apos revisao-critica.js criar sem entrada)

## O que esta errado

`research/revisoes/RC-T-195-fonte-integral-sustenta-duas-localizacoes-com-marca-de-domin.md` tem `sha256sum` 4eb84d5ea50a... (bruto e sem CR, iguais), mas a unica entrada do `.log.md` (criacao, agente-5, 2026-09-24T18:32:30-03:00) grava `digest_depois` 5d3a4c8a6415; `git log` do arquivo mostra so o autocommit 8bf71d0d (22:42), logo o corpo foi preenchido depois de `revisao-critica.js criar` sem entrada. O parecer sustentou a conformidade de T-195 (agente-2).

## O menor conserto

Acrescentar ao `.log.md` de RC-T-195 a entrada retrospectiva que falta (tipo `extensao`, motivo: corpo do parecer preenchido apos criar), como OP-744 fez para RC-T-158; nunca ajustar o digest da entrada 1.
