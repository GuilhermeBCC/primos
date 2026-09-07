---
id: research.historico.oportunidades-op-015-auditoria-conclui-que-ambos-os-ajustes-contradizem-o-claim-m
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-015-auditoria-conclui-que-ambos-os-ajustes-contradizem-o-claim-m.md
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Histórico — OP-015-auditoria-conclui-que-ambos-os-ajustes-contradizem-o-claim-m.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-11 | revisor-critico | parecer RC-C-043 | criacao | registra defeito na conclusao da auditoria, achado ao reproduzir os dois ajustes fora do C++ | 15fedd7fb031 |
| 2 | undefined | arquiteto | conserto 1 — classe de defeito | extensao | classe_defeito atribuida no backfill das 9 vivas: a auditoria conclui que ambos os ajustes contradizem o claim medindo menos do que a conclusao afirma | 72147294d8aa |
| 3 | 2026-09-07 | revisor-integrador | oportunidades.js encerrar | reclassificacao | T-008 reproduziu os dois ajustes e propos a redacao das linhas 105-108, sem aplicar; quem aplicou foi a rodada de 2026-08-21 do arquiteto pelo achado 2 de RC-C-043 (hoje resolvida). Isso resolve o enunciado porque a linha de conclusao errada deixou de existir, e o conserto esta provado por git e nao por prosa: o commit fe76a62d troca o printf AMBOS contradizem por duas linhas que dizem que so o ajuste de 10 pontos contradiz, e que o de 9 pontos NAO contradiz o sinal, em legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp; RC-C-043 registra recompilacao e reexecucao reproduzindo +0,0341 e -0,028887. Registro uma divergencia que nao conserto: a celula de C-043 em fontes-legadas/brain/REGISTRY.md linha 166 ainda afirma em prosa que a linha esta errada e nomeia OP-015, texto escrito no mesmo dia e nunca atualizado, e o proprio .cpp saiu da arvore com legacy/ em 2026-08-25, entao a prosa do REGISTRY aponta para arquivo que ja nao existe. | 65b9f861cb33 |
