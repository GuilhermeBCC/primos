---
id: research.historico.oportunidades-op-1030-rotulode-nao-normaliza-acento-critico-com-acento-e-sub-criti
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-1030-rotulode-nao-normaliza-acento-critico-com-acento-e-sub-criti.md
criado_em: 2026-11-28
atualizado_em: 2026-11-28
---

# Histórico — OP-1030-rotulode-nao-normaliza-acento-critico-com-acento-e-sub-criti.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-28 | sistema | sub-orq-c integrador T-312; parecer RC-T-312 achado 1, medido por sub-orq-b com linhagensDaTarefa | criacao | achado em sub-orq-c integrador T-312; parecer RC-T-312 achado 1, medido por sub-orq-b com linhagensDaTarefa: rotuloDe nao normaliza acento: Critico com acento e sub-critico contam como linhagem no quorum de nivel 3 | c3f8a4a93e11 |
| 2 | 2026-11-28 | planejador | oportunidades.js aceitar | reclassificacao | Aceita em 2026-11-28 pelo planejador sub-orq-e. Criterio: defeito de rastreabilidade de rito (classe 2), menor conserto nomeado e cabe num ciclo. Medido por node mede-op1030.js no scratchpad: com os rotulos Critico (com acento), sub-critico e sub-orq-a, linhagensDaTarefa devolve linhagens de 3 e nomeDePapel vazio, entao o criterio de morte da OP (ja dar nomeDePapel) nao se cumpriu e a brecha reproduz. Escopo decidido: rotuloDe passa a aplicar o mesmo normalize NFD e remocao de diacriticos de linhagemDe; o filtro de nome de papel compara tambem sem o prefixo sub-, SO no filtro, nao na chave de linhagem, de modo que sub-orq-a e orq-a seguem distintos (DEC-014) e sub-critico deixa de contar. Rotulo como critico-T311-s1 segue contando. Brecha menor porque a independencia de contexto nenhum codigo confere, mas barata de fechar. | 2e1bee1c7d92 |
| 3 | 2026-11-28 | planejador | planejar.js | reclassificacao | triada por sub-orq-e; aceita pelo planejador e encaminhada para T-313; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | ef023e0f73d9 |
| 4 | 2026-11-28 | planejador | sub-orq-e planejador OP-1030 | reclassificacao | Planejador sub-orq-e escreveu a secao Decisao (criterio e escopo) e a busca de duplicata com denominador e controle positivo apos o aceitar, e vinculou T-313 | 1f2c936a9ad5 |
| 5 | 2026-11-29 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-313/outbox/resultado.md — sub-orq-h: node --test research/testes/linhagem-rotulo.test.js -> tests 7 pass 7 fail 0; node research/ferramentas/catraca-normativa.js -> PASSOU 29 ancoras; artefato produzido por sub-orq-f; T-313 concluida | 4f313ba5dc11 |
