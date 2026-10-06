---
id: T-221
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-221
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 3
criterio_de_morte: falha se `npm test` cair (em especial o teste "retrospectiva: 'nao aplicado' acha achado antigo cuja tarefa ja morreu" de research/testes/operacao.test.js, cuja fixture usa so o sentido TAREFA -> OP), ou se alguma OP passar a apontar para tarefa diferente da que o carimbo na `## Decisão` nomeia
criado_em: 2026-10-06T16:52:05.007Z
atualizado_em: 2026-10-06T20:35:51.817Z
---

# T-221 — ligar retrospectiva.js (medirNaoAplicado) ao modulo de vinculo de T-191

## Objetivo

depois de instalado `vinculo-oportunidade-tarefa.js`, fazer `medirNaoAplicado` usar o carimbo OP -> tarefa do modulo (modo "decisao") quando a OP tem carimbo, mantendo `tarefa.md` citando `OP-NNN` como segundo sinal, e medir quantas situacoes do relatorio "Nao aplicado" mudam sobre o acervo vivo do dia

## Instrucoes

Proposta pelo executor de T-191, confirmada por agente-3. Motivo declarado: RES-T-191 entrega o modulo como candidato isolado; o consumidor le hoje o sentido inverso (`corpo.includes(o.id)` sobre `tarefa.md`), e trocar o sentido muda o que a retrospectiva imprime, entao e medicao propria e nao ajuste desta entrega CRITERIO DE MORTE: falha se `npm test` cair (em especial o teste "retrospectiva: 'nao aplicado' acha achado antigo cuja tarefa ja morreu" de research/testes/operacao.test.js, cuja fixture usa so o sentido TAREFA -> OP), ou se alguma OP passar a apontar para tarefa diferente da que o carimbo na `## Decisão` nomeia NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
