---
id: research.historico.taxonomia-estados
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/taxonomia/estados.md
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Histórico — estados.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-04 | arquiteto | DEC-001 | criacao | criado no lote inicial da camada research/, conforme a decisao DEC-001 de convivencia controlada | aa84fbfed8e6 |
| 2 | 2026-08-12 | arquiteto | avaliacao do quadro geral, achados 02-09 | correcao | estado_operacional nao listava em_conformidade nem bloqueada, ambos vivos em tarefas.js; validacao que tome a taxonomia como fonte recusaria estado valido | b274433a52fa |
| 3 | 2026-08-19 | arquiteto | T-071 (OP-111 peca 1, OP-155, OP-169); estado devolvida instalado por T-070 | correcao | a maquina ganhou o estado lateral devolvida (T-070) e a taxonomia continuava listando so bloqueada como saida lateral: validacao que tome esta secao como fonte recusaria estado vivo em tarefas.js | 559cfac9635d |
| 4 | 2026-08-19 | arquiteto | OP-219, medido em T-069 | correcao | em_conformidade e descrito como o parecer fechado esperando o rito, mas nao dizia que fechar o degrau tambem e ato de merito e por isso exclui do rito | 559cfac9635d |
| 5 | 2026-08-19 | arquiteto | OP-219; correcao da entrada 4 deste mesmo historico | correcao | a entrada 4 foi registrada antes de o texto entrar no arquivo e gravou o digest anterior; esta entrada carrega o digest do texto que descreve os dois degraus de merito | c0eae04d9ac7 |
| 6 | 2026-08-31 | arquiteto | OP-417 | correcao | OP-417: a taxonomia publicava duas fases de propriedade sem semantica normativa; consolidada na maquina legado, preparada, validada e migrada | 62510c74bd87 |
| 7 | 2026-08-31 | executor | OP-270, conserto real em 2026-08-31 | correcao | OP-270: dois documentos do par MED-C093/PREC-C093 usavam originalidade com referentes diferentes; declarado que o campo classifica o documento, nao o objeto de que ele trata | af9cbfbd5f4f |
