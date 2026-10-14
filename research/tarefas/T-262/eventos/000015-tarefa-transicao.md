---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-14T17:33:31.568Z
atualizado_em: 2026-10-14T17:33:31.568Z
id: 21ca81db-8aa4-4988-96ee-bec6883f7cc8
evento_id: 21ca81db-8aa4-4988-96ee-bec6883f7cc8
tarefa_id: T-262
sequencia: 15
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-14T17:33:31.568Z
hash_anterior: 29d8b41ec3275b3258c832afa80300768e943ebdd18807907206d73d40807802
hash: 19ac3aa627c941d6fc263c07a854c3cda55a0a1450906d65ec49e4b31f222c96
estado_anterior: em_conformidade
estado_destino: falhou
motivo: record_scientific_failure. Conformidade: pre-registro sha256 LF f7c0e7b1...074e recomputado (tr -d CR | sha256sum) = igual ao preregistro.sha256.txt e ao blob de git 1add020a (10:06:59 -03), anterior as saidas (mtime 14:21 -03 e commit 21cf990f 14:23); hashes LF de gera-copias, roda e stats = os do evento 000012; RC-T-262 (menor, 3 achados, nenhum bloqueante) existe, ator critico-T262-s1 distinto do executor; ramo (ii) do criterio de morte dispara como escrito (absorcao algebrica, F=0 em 10000 pares por escala, reproduzido pelo critico), ramo (i) nao; resultado.md rotula R2, nao promove claim. Falha cientifica, nao formal. Rito de lease (corrida com a tarefa em reivindicada/bloqueada, OP-935; executando registrado depois, evento 000011): conforme COM RESSALVA, nao devolvido, como o integrador de T-258: o defeito nao esta na outbox (devolver nao conserta), esta declarado nos eventos 000006, 000007 e 000012; a ordem pre-registro antes da corrida se prova fora da maquina pelo git; a cadeia 000005 a 000006 so tem o executor; o que a lease vencida deixou de garantir e exclusividade e nada indica outro ator. Tabelas out_* (3,8 MB, du -sh) sem sidecar: cabecalho.schema.md s.2 so exige sidecar para .csv/.json/.png/.pdf/.tex; .txt nao esta na lista, T-255 segue o mesmo padrao sem sidecar e research:validate passa; nao e defeito. Nulo-t262.inc sem bloco research-meta: extensao fora da lista, validate passa; menor. Consequencia para T-245/T-255 e as 3 ressalvas de RC-T-262 em OP-940 (corpo preenchido; escopo deriva constante por primo, mu a parte); grep sem -i -F nas raizes linhagens, objetivos, artigos, labs, evidencias: nenhum overlay afirma 'theta nao discrimina' como evidencia. OP-933 e OP-935 permanecem abertas (OP-935 com corpo ainda no template). Tarefa nao nasceu de oportunidade (proposta do executor de T-255, confirmada por critico-T255-s1), logo item 10 nao se aplica; oportunidades.js sem-desfecho recusaria tarefa falhou (DEC-006 6b) de qualquer modo. Nada entra na superficie canonica. Rigor R2.
ator: integrador-T262-s1
por_criterio_de_morte: sim
---

# Evento 000015 — tarefa.transicao

## Motivo

record_scientific_failure. Conformidade: pre-registro sha256 LF f7c0e7b1...074e recomputado (tr -d CR | sha256sum) = igual ao preregistro.sha256.txt e ao blob de git 1add020a (10:06:59 -03), anterior as saidas (mtime 14:21 -03 e commit 21cf990f 14:23); hashes LF de gera-copias, roda e stats = os do evento 000012; RC-T-262 (menor, 3 achados, nenhum bloqueante) existe, ator critico-T262-s1 distinto do executor; ramo (ii) do criterio de morte dispara como escrito (absorcao algebrica, F=0 em 10000 pares por escala, reproduzido pelo critico), ramo (i) nao; resultado.md rotula R2, nao promove claim. Falha cientifica, nao formal. Rito de lease (corrida com a tarefa em reivindicada/bloqueada, OP-935; executando registrado depois, evento 000011): conforme COM RESSALVA, nao devolvido, como o integrador de T-258: o defeito nao esta na outbox (devolver nao conserta), esta declarado nos eventos 000006, 000007 e 000012; a ordem pre-registro antes da corrida se prova fora da maquina pelo git; a cadeia 000005 a 000006 so tem o executor; o que a lease vencida deixou de garantir e exclusividade e nada indica outro ator. Tabelas out_* (3,8 MB, du -sh) sem sidecar: cabecalho.schema.md s.2 so exige sidecar para .csv/.json/.png/.pdf/.tex; .txt nao esta na lista, T-255 segue o mesmo padrao sem sidecar e research:validate passa; nao e defeito. Nulo-t262.inc sem bloco research-meta: extensao fora da lista, validate passa; menor. Consequencia para T-245/T-255 e as 3 ressalvas de RC-T-262 em OP-940 (corpo preenchido; escopo deriva constante por primo, mu a parte); grep sem -i -F nas raizes linhagens, objetivos, artigos, labs, evidencias: nenhum overlay afirma 'theta nao discrimina' como evidencia. OP-933 e OP-935 permanecem abertas (OP-935 com corpo ainda no template). Tarefa nao nasceu de oportunidade (proposta do executor de T-255, confirmada por critico-T255-s1), logo item 10 nao se aplica; oportunidades.js sem-desfecho recusaria tarefa falhou (DEC-006 6b) de qualquer modo. Nada entra na superficie canonica. Rigor R2.
