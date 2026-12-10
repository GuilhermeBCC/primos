---
id: research.historico.oportunidades-op-662-o-bundle-de-t-077-aponta-a-retratacao-r-13-para-registry-md-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-662-o-bundle-de-t-077-aponta-a-retratacao-r-13-para-registry-md-.md
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Histórico — OP-662-o-bundle-de-t-077-aponta-a-retratacao-r-13-para-registry-md-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-07 | sistema | T-077 (parecer RC-T-077-r3, 2026-09-07) | criacao | achado em T-077 (parecer RC-T-077-r3, 2026-09-07): o bundle de T-077 aponta a retratacao R-13 para REGISTRY.md linha 232, que e a linha de R-12: R-13 esta na 233, e os dois caminhos citados usam o prefixo legacy/ que nao existe mais | a567f9dc8d4d |
| 2 | 2026-09-07 | revisor-critico | T-077 | extensao | a oportunidade nasceu so com o esqueleto; o corpo com a medicao (grep -n rbita no REGISTRY congelado devolve 65, 136 e 233, e a linha 232 e R-12), o criterio de morte e a busca de duplicata contra OP-093, OP-137 e outras sete foi escrito em seguida | c84594aa54dd |
| 3 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; aceita pelo planejador: coordenada R-13 errada no bundle e na entrega de T-077; conserto na reentrega | c1eaab6828d3 |
| 4 | 2026-12-10 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-077/outbox/resultado.md — revisor-integrador-enc-1210-B: criterio de morte nao disparou: sed -n 232p e 233p na copia congelada research/tarefas/T-077/bundle/arquivos/fontes-legadas/brain/REGISTRY.md -> 232 = '\| R-12 \|', 233 = '\| R-13 \|'; grep -n rbita no mesmo arquivo -> 65, 136, 233 (a coordenada 232 do bundle estava errada). Conserto conferido por leitura e grep: resultado.md §7 (l.1248-1252) cita 'fontes-legadas/brain/REGISTRY.md linha 233'; grep -n legacy/ resultado.md -> l.140, 1117 e 1126 so como citacao da redacao antiga em errata datada; bundle/instrucoes.md l.53 e l.186 trazem a correcao por nota datada ('a linha de R-13 e a 233; a 232 e R-12 - OP-662') e bundle/prova-contexto.md l.109 diz 'fontes-legadas/.../REGISTRY.md linha 233 (corrigido em 2026-10-05... OP-662)'. T-077 esta concluida (evento 000072, conformidade sub-agente-1-ar), conforme a Decisao do planejador ('quem concluir a reentrega encerra esta OP'). RESSALVA: no bundle o conserto e nota datada ao lado do texto antigo (instrucoes.md l.186 ainda contem a string 'linha 232' com a nota), nao troca do texto; o bundle e congelado e a OP admite errata. Artefato produzido por agente-2 (executor de T-077); encerrador distinto. | 39082db986e1 |
