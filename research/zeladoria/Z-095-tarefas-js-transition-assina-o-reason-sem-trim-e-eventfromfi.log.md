---
id: research.historico.zeladoria-z-095-tarefas-js-transition-assina-o-reason-sem-trim-e-eventfromfi
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-095-tarefas-js-transition-assina-o-reason-sem-trim-e-eventfromfi.md
criado_em: 2026-10-06
atualizado_em: 2026-10-06
---

# Histórico — Z-095-tarefas-js-transition-assina-o-reason-sem-trim-e-eventfromfi.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-06 | sistema | T-178 | criacao | achado em T-178: tarefas.js transition assina o --reason sem trim e eventFromFile apara o motivo ao reler: reason terminado em espaco grava evento cujo hash nao reconfere, e T-178 (evento 000011, resultado_entregue) responde EVENT_CHAIN_CORRUPT em show e some do despertar | bb6799e7c309 |
| 2 | 2026-10-06 | agente-cientifico | T-178 | correcao | corpo preenchido com a medicao do hash do evento 000011 de T-178 (gravado x aparado x aparado+espaco) e o menor conserto em dois atos | bf5c1bb13026 |
| 3 | 2026-10-06 | zelador | zeladoria.js resolver | reclassificacao | resolvido por agente-3: research/ferramentas/tarefas.js consertado nos dois atos de Z-095, sem tocar o ledger de T-178: (1) transitionTask apara o --reason antes de assinar (String(reason).trim() \|\| 'Transicao operacional.'); (2) eventFromFile guarda, fora do payload e do hash (propriedade nao enumeravel motivoBruto), o texto exato do motivo que renderEvent gravou (corpo menos a quebra final), e verifyEvents o confere quando o aparado nao reconfere; a tolerancia e so ao texto exato do arquivo, adulteracao continua falhando. Regressao em research/testes/operacao.test.js (2 testes Z-095): antes 'tests 2 pass 0 fail 2', depois 'pass 2'; suite node --test research/testes/operacao.test.js 197/197; catraca-normativa.test.js 21/21 e catraca-normativa.js PASSOU; research:preflight PASSOU 7307 docs. T-178 volta a ser legivel: tarefas.js show --id T-178 devolve status resultado_entregue, verifyEvents count 11 head eb2f7842...71c7. | 9dacaaec4762 |
