---
id: research.historico.oportunidades-op-710-executor-de-segunda-volta-nao-tem-canal-de-proposta-propor-j
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-710-executor-de-segunda-volta-nao-tem-canal-de-proposta-propor-j.md
criado_em: 2026-09-09
atualizado_em: 2026-09-09
---

# Histórico — OP-710-executor-de-segunda-volta-nao-tem-canal-de-proposta-propor-j.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-09 | sistema | RC-T-128-r2 (T-128 segunda volta), achado que o executor declarou em RES-T-128 sec. 6.5 e nao conseguiu registrar | criacao | achado em RC-T-128-r2 (T-128 segunda volta), achado que o executor declarou em RES-T-128 sec. 6.5 e nao conseguiu registrar: executor de segunda volta nao tem canal de proposta: propor.js iniciar recusa com 'ja existe' quando outbox/propostas.md daquela pasta ja foi decidido, e o achado da montagem de T-128 (validarFechoDependencias exige em Arquivos ou Exclusoes dependencia que researchFrameworkSource nunca resolve, como lib/legado.js e lib/registry-parser.js) so chegou a fila por prosa na entrega | 60fa5e7ba92e |
| 2 | 2026-09-09 | revisor-critico | oportunidades.js encerrar | reclassificacao | artefato: medicao: node research/ferramentas/propor.js iniciar --task-dir research/tarefas/T-128 -> exit 0, saida 'ja existe: <caminho>' — premissa medida FALSA por quem a registrou, no mesmo ato. 'ja existe' e linha informativa com exit 0 (propor.js:500), nao recusa: o canal estava aberto e bastava acrescentar um bloco ao propostas.md existente, porque OP-432 ja trocou a marca de decisao global por decidido_por POR PROPOSTA (propor.js:326 e :462) exatamente para a segunda volta poder propor. O achado real que RES-T-128 sec. 6.5 carregava — o limite de fecho de dependencias para arquivos fora de research/ — segue vivo e vai para OP-711, com a moldura certa. | 229f7dddc956 |
