---
id: research.historico.oportunidades-op-558-propor-js-confirmar-nao-consegue-registrar-recusa-de-propost
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-558-propor-js-confirmar-nao-consegue-registrar-recusa-de-propost.md
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Histórico — OP-558-propor-js-confirmar-nao-consegue-registrar-recusa-de-propost.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-01 | sistema | T-120 | criacao | achado em T-120: propor.js confirmar nao consegue registrar recusa de proposta do tipo oportunidade: em T-120 agente-1 recusou as propostas 2 e 5 com motivo escrito em RC-T-120, nenhuma OP foi criada, e outbox/propostas.md grava as duas como 'encaminhada' com o comando de criacao ao lado — a reentrega de 2026-09-01 leu esse registro e escreveu na secao 12.1 que a proposta 2 'sobrevive' | 36625de73802 |
| 2 | 2026-09-01 | revisor-critico | T-120 | correcao | corpo da oportunidade preenchido apos a criacao do esqueleto: a medicao em propor.js linhas 348-365, o caso de T-120 com as propostas 2 e 5, o custo, o criterio de morte e a busca de duplicata contra OP-150 e OP-215 | b9d9029b50e5 |
| 3 | 2026-09-01 | sistema | oportunidades.js encerrar | reclassificacao | OP-558 corrigida: --aceitar agora governa tarefas e oportunidades; oportunidade selecionada permanece encaminhada pelo alocador canonico, e oportunidade nao selecionada fica recusada com motivo duravel. Regressao de lote somente de oportunidades adicionada; suite operacional 165/165 passou | 8a9d416a6c58 |
