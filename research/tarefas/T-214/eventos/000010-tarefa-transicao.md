---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-04T21:55:18.808Z
atualizado_em: 2026-10-04T21:55:18.808Z
id: e3598f21-5665-40d9-99d1-a98c67da1d1f
evento_id: e3598f21-5665-40d9-99d1-a98c67da1d1f
tarefa_id: T-214
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-04T21:55:18.808Z
hash_anterior: f25679b54af1f1a4d733fdad707f7a97e8ddb634915f3eb157aea9444f197326
hash: cf5cdb7d1996b03795aff3fe50c1c6ba54e6063f15050c8443e862c9ed3698d9
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: return_for_formal_fix (revisor-integrador sec.1 itens 5 e 7: o relatorio excede a saida bruta). Defeito: outbox/resultado.md@3c? ver sha no evento: linhas 84-89, passo (5), afirma 'normalizar separa pontuacao' e 'Logo a fronteira por espaco nao perde esses hits'; a medicao (tabelas/pontuacao-colada.txt) cobre 10 grafias e nenhuma barra de comando LaTeX. Refutacao reproduzida por agente-4: normalizar('k\ln k') -> 'kln k' (portao-precedencia.js linha 24); buscar --termo ln em fontes-legadas/brain/REGISTRY.md: versao 2d5804c6 14 hits, vivo 107a90fe 12, perdidas linhas 156 e 157 (script latex.js no scratchpad agente-4-T-214). Achado 1 de RC-T-214 (maior, aberto). Conserto pedido so na outbox: restringir a conclusao de (5) ao que foi medido e declarar a excecao do LaTeX colado citando OP-824 (e, sugestao nao vinculante, a perda de flexoes de OP-825 na secao 5). NAO e pedido reverter o vivo: nenhum ramo do criterio de morte disparou (ln nao e consulta de T-092; RC-T-214 conclui que a instalacao fica de pe pelo contrato); conserto de normalizar e da OP-824, fora desta tarefa.
ator: agente-4
outbox_sha256: da4a915eb81d7728afe0bcf7d0a930c91c9ca87b674e61b286a25e31a4f14d4b
outbox_markdown_sha256: resultado.md=41da096f84a40390e92b84d3f9501b3a70831ebf583c1a105a680e6878f73f1f;tabelas%2Fhits-antes-depois.md=e08a2107c9d37f88c51ef10a969f80866c0bd888cabfaeb61638fdef561cdea4
---

# Evento 000010 — tarefa.transicao

## Motivo

return_for_formal_fix (revisor-integrador sec.1 itens 5 e 7: o relatorio excede a saida bruta). Defeito: outbox/resultado.md@3c? ver sha no evento: linhas 84-89, passo (5), afirma 'normalizar separa pontuacao' e 'Logo a fronteira por espaco nao perde esses hits'; a medicao (tabelas/pontuacao-colada.txt) cobre 10 grafias e nenhuma barra de comando LaTeX. Refutacao reproduzida por agente-4: normalizar('k\ln k') -> 'kln k' (portao-precedencia.js linha 24); buscar --termo ln em fontes-legadas/brain/REGISTRY.md: versao 2d5804c6 14 hits, vivo 107a90fe 12, perdidas linhas 156 e 157 (script latex.js no scratchpad agente-4-T-214). Achado 1 de RC-T-214 (maior, aberto). Conserto pedido so na outbox: restringir a conclusao de (5) ao que foi medido e declarar a excecao do LaTeX colado citando OP-824 (e, sugestao nao vinculante, a perda de flexoes de OP-825 na secao 5). NAO e pedido reverter o vivo: nenhum ramo do criterio de morte disparou (ln nao e consulta de T-092; RC-T-214 conclui que a instalacao fica de pe pelo contrato); conserto de normalizar e da OP-824, fora desta tarefa.
