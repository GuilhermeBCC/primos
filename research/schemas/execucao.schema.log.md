---
id: research.historico.schemas-execucao-schema
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/schemas/execucao.schema.md
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Histórico — execucao.schema.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-26 | arquiteto | instalacao da classe investigacao.execucao | criacao | classe nova para o registro de corrida do motor de grafo de solucao congelado em research/ferramentas/harness; nasce com gatilho e status fechados e com par_de_controle e revisor_da_entrada obrigatorios porque a modelagem decide o veredito e o auditor independente nao pega isso | 4bbb160b51e4 |
| 2 | 2026-09-01 | executor | OP-526, conserto real em 2026-09-01 | correcao | OP-526: registrada a terceira cautela (citation: nao e conferida pelo motor) ao lado das duas ja escritas | 80dfb527d454 |
| 3 | 2026-09-01 | executor | OP-528, conserto real em 2026-09-01 | correcao | OP-528: registrada a cautela sobre invariancia do veredito a verdade do efeito declarado (comparacao de strings) | eeb10bc64a68 |
| 4 | 2026-09-01 | executor | OP-537, conserto real em 2026-09-01 | correcao | OP-537: schema nao declarava a forma citation:<caminho>#L<a>-L<b> nem o que conferir_citacoes/conferir_numeros passaram a checar desde T-135; secao reescrita com a gramatica e os limites reais | ddc591d02b12 |
| 5 | 2026-09-10 | agente-cientifico | T-181 | reclassificacao | T-181 removeu o driver e o motor que produziam o registro descrito por este schema; estado_documental passa a arquivado, corpo intacto | aff0a0688395 |
| 6 | 2026-09-10 | agente-cientifico | T-181 | correcao | T-181: os tres wikilinks do corpo para arquivos removidos viraram caminho em codigo, para o validador nao acusar link morto; texto preservado | b9eb0107d2ab |
