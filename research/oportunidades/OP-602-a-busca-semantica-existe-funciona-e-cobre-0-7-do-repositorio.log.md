---
id: research.historico.oportunidades-op-602-a-busca-semantica-existe-funciona-e-cobre-0-7-do-repositorio
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-602-a-busca-semantica-existe-funciona-e-cobre-0-7-do-repositorio.md
criado_em: 2026-09-04
atualizado_em: 2026-09-04
---

# Histórico — OP-602-a-busca-semantica-existe-funciona-e-cobre-0-7-do-repositorio.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-04 | sistema | dono | criacao | achado em dono: a busca semantica existe, funciona e cobre 0,7% do repositorio: o indice RAG aponta para a norma (80 arquivos) e deixa fora os 10.842 onde mora a precedencia, incluindo evidencias, artigos e fontes-legadas | 5c83f9ca9067 |
| 2 | 2026-09-04 | dono | manual | correcao | preenchimento do corpo pelo dono: cobertura de 80 contra 10.842 arquivos medida lendo .rag/index.json, as duas fontes de precedencia que OP-591 perdeu estao fora do indice, projecao de escala (1,55 GB e 60 h para o corpus inteiro, 0,33 GB e 13 h so para precedencia), as duas paredes de engenharia (formato JSON e ruido de research/tarefas), e a declaracao de que nao li os cinco benchmarks existentes e de que sou parte interessada | 31a9047bb75c |
| 3 | 2026-09-04 | dono | manual | correcao | dono leu dois dos cinco benchmarks de .rag/ e substituiu a declaracao de ignorancia pelo que eles medem: RAG vence ao localizar (hit@1 0,667 contra 0,333) e perde ao extrair (1/6 contra 6/6 tarefas), e o metodo vencedor entre nove e o hibrido RAG+grep — logo o conserto de OP-598 e o desta sao um sistema so, nao dois. Registrado tambem que os benchmarks declaram nao cobrir bundles cientificos, e portanto nao decidem o escopo de corpus | 144a9486dc10 |
| 4 | 2026-09-04 | planejador | planejar.js | reclassificacao | aceita pelo planejador e encaminhada para T-151; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | 6cbb8eb56f80 |
| 5 | 2026-09-07 | revisor-integrador | oportunidades.js sem-desfecho | reclassificacao | T-151 chegou a 'concluida' sem resolver OP-602: mediu a cobertura, contestou os dois argumentos de engenharia do dono, entregou indexar-corpus.js, buscar-corpus.js, hibrido.js e calibrar-e-testar.js na propria outbox, e gerou o indice largo — .rag/corpus-meta.json declara 1.733 arquivos e 18.624 chunks, gerado em 2026-09-05. Nao resolve o enunciado porque a busca semantica de prateleira continua sendo a que a OP nomeia. Continua de pe, medido por mim em 2026-09-07: research/ferramentas/rag-piloto.js ainda le .rag/index.json, cujo corpus declarado e a norma, e nenhum arquivo de research/ferramentas/, nem AGENTS.md, nem research/governanca/ menciona corpus-meta, corpus-lexico ou buscar-corpus — o gerador e o buscador vivem so em research/tarefas/T-151/outbox/codigo/, fora da superficie de ferramentas, e o indice largo e projecao ignorada pelo .gitignore. Quem chamar a busca semantica pelo caminho documentado continua recebendo o corpus da norma. | f088f78e98bd |
