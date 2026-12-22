---
id: research.historico.oportunidades-op-1098-o-driver-arvore-c1000-js-e-a-variante-arvore-c500-js-guarda-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-1098-o-driver-arvore-c1000-js-e-a-variante-arvore-c500-js-guarda-.md
criado_em: 2026-12-21
atualizado_em: 2026-12-21
---

# Histórico — OP-1098-o-driver-arvore-c1000-js-e-a-variante-arvore-c500-js-guarda-.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-21 | sistema | T-332 outbox/propostas.md, confirmada por sub-wf1221-16; comando do piloto: EST0=41.77 EST1=0.0925 ITMAX=3000 WORKERS=11 timeout 1500 node arvore-c500.js rodar 73 ../tabelas/piloto-alvo73.tsv; saida em outbox/tabelas/piloto-alvo73.saida.txt termina com fila 1013544 e 17421 nos feitos; projecao de 4,7 a 11,6 milhoes de nos theta em outbox/tabelas/projecao.saida.txt; tamanho da fila em C1000.9 nao medido; corrigir (profundidade ou filhos preguicosos) antes de rodada de dezenas de horas | criacao | achado em T-332 outbox/propostas.md, confirmada por sub-wf1221-16; comando do piloto: EST0=41.77 EST1=0.0925 ITMAX=3000 WORKERS=11 timeout 1500 node arvore-c500.js rodar 73 ../tabelas/piloto-alvo73.tsv; saida em outbox/tabelas/piloto-alvo73.saida.txt termina com fila 1013544 e 17421 nos feitos; projecao de 4,7 a 11,6 milhoes de nos theta em outbox/tabelas/projecao.saida.txt; tamanho da fila em C1000.9 nao medido; corrigir (profundidade ou filhos preguicosos) antes de rodada de dezenas de horas: o driver arvore-c1000.js (e a variante arvore-c500.js) guarda a fila inteira em memoria e anda em largura; em C500.9 a fila passou de 1,0 milhao de nos em 1500 s (T-332) | d9808ebb6cd6 |
