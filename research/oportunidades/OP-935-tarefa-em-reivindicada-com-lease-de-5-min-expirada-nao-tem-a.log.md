---
id: research.historico.oportunidades-op-935-tarefa-em-reivindicada-com-lease-de-5-min-expirada-nao-tem-a
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-935-tarefa-em-reivindicada-com-lease-de-5-min-expirada-nao-tem-a.md
criado_em: 2026-10-14
atualizado_em: 2026-10-14
---

# Histórico — OP-935-tarefa-em-reivindicada-com-lease-de-5-min-expirada-nao-tem-a.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-14 | sistema | T-262 | criacao | achado em T-262: Tarefa em reivindicada com lease de 5 min expirada nao tem aresta de readquirir; executor sem token e travado | 6502ac2bb95d |
| 2 | 2026-10-14 | agente-cientifico | T-262 | correcao | corpo preenchido pelo autor (criar deixou o modelo): oportunidade, custo, criterio de morte, caminho que funcionou e busca de duplicata com busca-literal e controles; OP-937 como sobreposicao parcial | 34e0198a424c |
| 3 | 2026-12-10 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-277/outbox/resultado.md — sub-orq1210-g: node --test research/testes/operacao.test.js -> 204 pass/0 fail, incluindo 'T-277: a readquirida recusa quem nao e o dono, o julgador, lease viva, sem ator, lease ausente e a corrida' e 'o dono readquire a claim vencida' (criterio de morte de OP-935: nao-dono ou lease viva readquirindo; nenhum ocorreu); artefato produzido por sub-orq1210-e (T-277, concluida por mim apos parecer RC-T-277 de sub-orq1210-f) | 9d3d5bdd0f8b |
