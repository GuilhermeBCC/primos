---
id: research.historico.oportunidades-op-277-o-portao-de-ground-truth-de-t-080-para-em-pi-10-7-e-a-medica
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-277-o-portao-de-ground-truth-de-t-080-para-em-pi-10-7-e-a-medica.md
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# Histórico — OP-277-o-portao-de-ground-truth-de-t-080-para-em-pi-10-7-e-a-medica.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-20 | sistema | T-080 (medido ao emitir RC-T-080) | criacao | achado em T-080 (medido ao emitir RC-T-080): o portao de ground truth de T-080 para em pi(10^7) e a medicao usa primos ate 10^8: 88 por cento dos primos percorridos ficam fora de toda tabela conferida | de9cc93d94e5 |
| 2 | 2026-08-20 | revisor-critico | T-080 (medido ao emitir RC-T-080) | extensao | corpo preenchido por agente-2 no mesmo ato da criacao, medido ao escrever RC-T-080: oportunidade, por que vale, custo, criterio de morte e busca de duplicata | a791c505347e |
| 3 | 2026-08-31 | planejador | OP-277, triagem em 2026-08-31 | reclassificacao | triagem: aceita, .c de T-080 nao esta no repo e outbox e imutavel; regenerar medicao e nova rodada | ac9f54ff12c0 |
| 4 | 2026-12-10 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-082/outbox/resultado.md — revisor-integrador-enc-1210-A: criterio de morte de OP-277 (gate de ground truth cobrindo o maior nk usado, 10^8, e medicoes regeneradas). Reconferido por mim: cd T-082/outbox; node codigo/contagem.js --previsao tabelas/previsao_pares_novos.json --extras tabelas/previsao_pares_extras.json --res-t080 ../bundle/arquivos/research/tarefas/T-080/outbox/resultado.md -> rc=0, 'pi(100000000) esperado=5761455 obtido=5761455 OK', 'linhas lidas da tabela publicada: 11' e as 11 linhas de T-080 3.3 (omega, logC/k, col3) reproduzidas; diff contra tabelas/contagem_saida.txt so no tempo de parede. Ressalva: o texto de T-080 3.2 (gate ate 10^7) nao foi editado; o que a OP pede, cobertura ate 10^8 e regeneracao das medicoes, existe em T-082. Artefato produzido por agente-3 (executor de T-082); encerrador distinto. | 50c95c9f5811 |
