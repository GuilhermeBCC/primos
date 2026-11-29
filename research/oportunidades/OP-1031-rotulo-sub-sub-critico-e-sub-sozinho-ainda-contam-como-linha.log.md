---
id: research.historico.oportunidades-op-1031-rotulo-sub-sub-critico-e-sub-sozinho-ainda-contam-como-linha
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-1031-rotulo-sub-sub-critico-e-sub-sozinho-ainda-contam-como-linha.md
criado_em: 2026-11-29
atualizado_em: 2026-11-29
---

# Histórico — OP-1031-rotulo-sub-sub-critico-e-sub-sozinho-ainda-contam-como-linha.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-11-29 | sistema | RC-T-313 achado 1 (menor), integrador sub-orq-h | criacao | achado em RC-T-313 achado 1 (menor), integrador sub-orq-h: rotulo sub-sub-critico e sub- sozinho ainda contam como linhagem no quorum (regex ^sub- tira uma vez so) | 12b9fe0c1e76 |
| 2 | 2026-11-29 | planejador | oportunidades.js aceitar | reclassificacao | Criterio: defeito de rastreabilidade do filtro de quorum de nivel 3 (DEC-014), conserto nomeado de uma linha (/^sub-/ para /^(?:sub-)+/ so em ehNomeDePapel, nunca em rotuloDe), cabe num ciclo, tem criterio de morte. Decisao sobre sub- sozinho: e rotulo vazio, nao nome de papel; um rotulo sem raiz nao identifica contexto de subagente algum e nao pode comprar linhagem, entao tambem nao conta (vai para nomeDePapel). Aceito sob regra do vazio nao aplicavel; sem pausa vigente. | cfd45896469e |
| 3 | 2026-11-29 | planejador | planejar.js | reclassificacao | triada por sub-orq-i; aceita pelo planejador e encaminhada para T-314; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | 69103a9f3d09 |
| 4 | 2026-11-29 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-314/outbox/resultado.md — sub-orq-l: node --test research/testes/linhagem-rotulo.test.js -> ver abaixo; artefato produzido por sub-orq-j; T-314 concluida; criterio de aceitacao (declara o que mediu, o que nao mediu, limite) cumprido em resultado.md secoes Limites | 8417813e841a |
| 5 | 2026-11-29 | arquiteto | T-314, relato do integrador sub-orq-l | correcao | Corrige o motivo do encerrar gravado por sub-orq-l, que dizia ver abaixo no lugar da saida. A reconferencia foi node --test research/testes/linhagem-rotulo.test.js com 8 testes, 8 pass e 0 fail, rodada depois do ato; o quorum de T-314 deu ATINGIDO com sub-orq-j, sub-orq-k e sub-orq-l. | 8417813e841a |
