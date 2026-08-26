---
id: research.historico.oportunidades-op-467-legacy-artigos-e-o-unico-bloco-do-legado-sem-copia-fora-dele
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-467-legacy-artigos-e-o-unico-bloco-do-legado-sem-copia-fora-dele.md
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Histórico — OP-467-legacy-artigos-e-o-unico-bloco-do-legado-sem-copia-fora-dele.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-26 | sistema | auditoria de 2026-08-26 a pedido do dono: conferir se o README dos 6 objetivos sobrevive a exclusao de legacy/ | criacao | achado em auditoria de 2026-08-26 a pedido do dono: conferir se o README dos 6 objetivos sobrevive a exclusao de legacy/: legacy/artigos/ e o unico bloco do legado sem copia fora dele: 10 diretorios de preprint mais INDEX.md saem da arvore de trabalho na exclusao e so voltam por git show, e nenhum registro diz se algum ainda esta em redacao ativa | c1d3b3c77c4c |
| 2 | 2026-08-26 | arquiteto | manual | correcao | corpo preenchido na mesma auditoria que o criou: 72 arquivos/53 rastreados medidos com find e git ls-files, ultimo commit 425706c de 2026-08-18 obtido com git log, e busca de duplicata com git grep sobre research/oportunidades | e00f28e35e18 |
| 3 | 2026-08-26 | sistema | oportunidades.js encerrar | reclassificacao | resolvida pela acao, nao pela investigacao: em 2026-08-26 o dono escolheu copiar em vez de aceitar a perda. O acervo foi copiado byte a byte para artigos/ na raiz (53 arquivos de legacy/artigos + 19 de texto autoral que moravam fora dela, entre eles paper_primorial_dilation.md e as 4 copias de preprint_cm_resonance), conferidos com cmp: 72 de 72 identicos. A pergunta que a OP levantava - se algum preprint estava em redacao ativa - deixou de ser caminho critico, e o INDEX.md ja a responde em parte: 01 a 05 constam como Rascunho. Fica de fora, como decisao separada do dono, a biblioteca de 110 referencias externas do lab sato_tate_vertical_cliques | 47c643d1229e |
