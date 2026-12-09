---
id: research.historico.labs-clique-maximo-espacos-cholesky-ieee-sem-higham-2026-12-07
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/labs/clique-maximo-espacos/cholesky-ieee-sem-higham-2026-12-07.md
criado_em: 2026-12-07
atualizado_em: 2026-12-07
---

# Histórico — cholesky-ieee-sem-higham-2026-12-07.md

Append-only. Protocolo: `research/governanca/FLUXO.md` §9.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-12-07 | arquiteto | chat-2026-12-07 | criacao | Pedido do Guilherme 'Sim, fechar H1': prova propria, so pelo modelo IEEE e pela ECMA-262, de que a Cholesky de choleskyOk que completa certifica lambda_max(M) sem supor definida positiva; tira a dependencia do Higham nao lido (OP-1066). Rascunho sem parecer; script de cota e barra pendentes (limite de uso). | d92d7415179c |
| 2 | 2026-12-08 | arquiteto | chat-2026-12-08 | extensao | Fecha os itens 1 e 2 do que faltava: script cholesky-ieee-cota.js confere em racional exato que a folga cobre a cota nos dois niveis theta (razao minima 1.3850e+4, raiz tolera ate 2^-31), com controles de sqrt e de FMA; leitura dos operadores da ECMA-262 fecha a contracao pela norma. Sobra (E) como hipotese de ambiente; falta a barra. | f0c3224cede5 |
| 3 | 2026-12-08 | arquiteto | T-324 | correcao | Correcao do enunciado apontada por T-324 (sub-cient-q, hipotese-finito.js) e confirmada em RC-T-324 achado 2 (menor): sem diagonal finita a Proposicao e falsa, pois choleskyOk([+Inf]) devolve true. Acrescenta 'com diagonal finita' a Proposicao e ao passo (a); fora da diagonal o argumento ja cobria. No lab a diagonal e d-chapeu ~112-113, entao o corolario nao muda. | 6691a2acac6b |
| 4 | 2026-12-09 | arquiteto | T-325 | extensao | Registra o desfecho de 'Sim, fechar H1': T-324 (prova conferida) e T-325 (44/44 nos reais true, emenda aceita apos devolucao) levaram o integrador sub-integ-x a emendar C-114, trocando H1 (Higham nao lido) pela Proposicao propria mais (E); OP-1076 encerrada, OP-1066 sem_desfecho. | 83a16fda7519 |
