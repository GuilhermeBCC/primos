---
id: research.historico.oportunidades-op-827-op-408-esta-aceita-com-o-criterio-de-morte-disparado-pela-le
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-827-op-408-esta-aceita-com-o-criterio-de-morte-disparado-pela-le.md
criado_em: 2026-10-04
atualizado_em: 2026-10-04
---

# Histórico — OP-827-op-408-esta-aceita-com-o-criterio-de-morte-disparado-pela-le.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-10-04 | sistema | T-217 (agente-3, zelador, 2026-10-04), passo (3) das Instrucoes; Z-091 item OP-408 | criacao | achado em T-217 (agente-3, zelador, 2026-10-04), passo (3) das Instrucoes; Z-091 item OP-408: OP-408 esta aceita com o criterio de morte disparado pela letra (nota de planejador-g1 de 2026-10-02) e nao tem rotulo verdadeiro: o protocolo de oportunidades secao 5 nao tem aresta aceita -> recusada, e encerrada afirma que algo a resolveu; o texto de T-217 (aceita -> encerrada pelo revisor-integrador) nao resolve este caso e o veda | 4386e4919684 |
| 2 | 2026-10-04 | zelador | T-217 | extensao | corpo preenchido no mesmo turno da criacao: frase falseavel, ganho, custo, criterio de morte e busca de duplicata, com os comandos que os sustentam | 0092bfca2497 |
| 3 | 2026-10-04 | zelador | T-217 | correcao | o criterio de morte usava um grep que casa 4 linhas que NAO dao o rotulo (medido no mesmo turno); sem a lista, quem conferisse leria o grep nao vazio como criterio disparado | a09e0ca972a3 |
| 4 | 2026-12-09 | planejador | tarefas.js create | reclassificacao | triada por planejador-orq1209; aceita pelo planejador e encaminhada para T-327; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | 653a57497005 |
| 5 | 2026-12-10 | sub-orq1209-c | oportunidades.js sem-desfecho | reclassificacao | T-327 chegou a 'concluida' sem resolver OP-827: T-327 (concluida, executor sub-orq1209-a) instalou o estado arquivada e a aresta aceita -> arquivada (FLUXO 7, DEC-016) e nao rotulou OP-408, o caso concreto da OP-827; o rotulo de OP-408 depende de arquivar com comando que prove a obsolescencia, o que cabe a T-329 do planejador. Nao afirma resolucao: encerrar fica para quando OP-408 sair de aceita. | a554446a0a77 |
