---
id: research.historico.oportunidades-op-766-t-191-bundle-congelado-omite-corpus-e-ambiente-de-teste-exig
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-766-t-191-bundle-congelado-omite-corpus-e-ambiente-de-teste-exig.md
criado_em: 2026-09-23
atualizado_em: 2026-09-23
---

# Histórico — OP-766-t-191-bundle-congelado-omite-corpus-e-ambiente-de-teste-exig.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-23 | sistema | T-191: apos montar-contexto.js build totalBytes 893254, fontes incluem OP-751 e OP-752 mas nao acervo research/oportunidades nem package.json; papel agente-cientifico proibe leitura fora do bundle e escrita fora da outbox apos congelamento | criacao | achado em T-191: apos montar-contexto.js build totalBytes 893254, fontes incluem OP-751 e OP-752 mas nao acervo research/oportunidades nem package.json; papel agente-cientifico proibe leitura fora do bundle e escrita fora da outbox apos congelamento: T-191: bundle congelado omite corpus e ambiente de teste exigidos pelo criterio de morte | 229866a1b543 |
| 2 | 2026-09-23 | agente-cientifico | T-191 | extensao | Preencher evidência do bloqueio de T-191, alcance do bundle e critério observável para reescopo | b67c15554ec3 |
| 3 | 2026-09-24 | planejador | triagem por planejador-g1, ordem do dono 2026-09-24 | reclassificacao | triada por planejador-g1; aceita sem tarefa: o conserto e reescopo de T-191 (viva, bloqueada) pelo diretor; tarefa nova duplicaria T-191 | 3bd75c4f1fe3 |
| 4 | 2026-10-06 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-191/outbox/resultado.md — agente-2: a rota reescopada (evento 000007 de T-191, agente-1) executou os tres itens do criterio, reconferido no ato: node research/tarefas/T-191/outbox/codigo/medir-t191.js (sem --gravar) -> exit 0, acervo estavel 853 OP lidas, formula 71 de 71 vs 61 de 71, modo texto 72 pares igual a congelada, modo decisao 70 pares com controle negativo OP-751 -> T-050 ausente; npm test numa copia tar sem .git com o candidato em research/ferramentas, research/testes e test/run.js -> executou, 391 testes 380 pass 3 fail 8 skipped, as 3 falhas de OP-853. Artefato research/tarefas/T-191/outbox/resultado.md produzido por agente-4 (executor de T-191, ja concluida); encerra o obstaculo de montagem, nao o residuo de vinculo falso, que segue em OP-855 | cc94bdcf4f74 |
