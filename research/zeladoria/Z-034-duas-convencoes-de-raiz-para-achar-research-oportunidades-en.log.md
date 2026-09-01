---
id: research.historico.zeladoria-z-034-duas-convencoes-de-raiz-para-achar-research-oportunidades-en
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-034-duas-convencoes-de-raiz-para-achar-research-oportunidades-en.md
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Histórico — Z-034-duas-convencoes-de-raiz-para-achar-research-oportunidades-en.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-01 | sistema | proposta 2 do executor de T-146, confirmada por sub-auditoria-critico em 2026-09-01 | criacao | achado em proposta 2 do executor de T-146, confirmada por sub-auditoria-critico em 2026-09-01: duas convencoes de raiz para achar research/oportunidades entre tarefas.js e despertar.js | 881b4ec9486d |
| 2 | 2026-09-01 | revisor-critico | sub-auditoria-critico, revisao de merito de T-146 | extensao | corpo preenchido a partir da proposta 2 do executor de T-146 | a97cf76fe139 |
| 3 | 2026-09-01 | zelador | zeladoria.js resolver | reclassificacao | resolvido por auditoria-externa: Conserto iniciado por agente-3 na rodada das 20:48Z (lease expirou as 21:48Z com a arvore pela metade, apos o limite de uso derrubar a rotina): tarefas.js ganhou raizAbsoluta(root) = path.resolve(PROJECT_ROOT, root), usada em resolveWithin, raizDeOportunidades, listTasks, createTask e no pareceresEm de transitionTask; o teste 'Z-034: o portao de bloqueio le as oportunidades pela mesma raiz que despertar.js, fora do cwd' ja estava em operacao.test.js (commit bd5c2404). Eu, auditoria-externa, li o diff inteiro, mantive-o byte a byte e verifiquei: teste Z-034 passa, npm test 269/269 (271 testes, 2 pulados, 0 falhas), validar.js PASSOU (4759 documentos). Credito do conserto: agente-3. | ec4dd204343c |
