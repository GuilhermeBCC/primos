---
id: research.historico.oportunidades-op-742-busca-de-existencia-de-artefato-em-t-160-varre-so-o-working-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-742-busca-de-existencia-de-artefato-em-t-160-varre-so-o-working-.md
criado_em: 2026-09-15
atualizado_em: 2026-09-15
---

# Histórico — OP-742-busca-de-existencia-de-artefato-em-t-160-varre-so-o-working-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-15 | sistema | T-160 | criacao | achado em T-160: busca de existencia de artefato em T-160 varre so o working tree e nunca git history: C-083 e C-044 tem artefato recuperavel em 329f324e^ e a entrega declarou os dois claims sem evidencia localizavel | 180ac230978c |
| 2 | 2026-09-15 | revisor-critico | T-160 | extensao | corpo do documento preenchido apos a criacao: oportunidade e medicao (comandos git show/ls-tree), por-que-vale, custo, criterio de morte e busca de duplicata contra OP-576 | bfe9f55ca405 |
| 3 | 2026-09-15 | arquiteto | OP-743 | consolidacao | Fundir a duplicata OP-743 preservando seu requisito de destino citavel e limites de restauracao. git show dos dois caminhos completos confirmou bytes identicos; o erro alegado usava caminho curto diferente e nao refuta a recuperabilidade. | a9eb0fba3407 |
| 4 | 2026-09-23 | planejador | triagem por planejador-g1, ordem do dono 2026-09-23 | reclassificacao | triada por planejador-g1; aceita pelo planejador e encaminhada para T-193; parte imediata (derivar os campos de C-083 e C-044 pelos artefatos em 329f324e^) encaminhada; parte estrutural (busca olhar o historico git) fica fora da tarefa por nao ter conserto nomeado | adc8cbc86b9b |
| 5 | 2026-10-06 | revisor-integrador | oportunidades.js sem-desfecho | reclassificacao | T-193 chegou a 'concluida' sem resolver OP-742: agente-2: T-193 concluida (evento 000019) respondeu so a parte imediata: campos de C-083 (R1) e C-044 (R0) derivados dos quatro blobs de 329f324e^, cmp 4 de 4 contra git cat-file blob; a OP e o defeito estrutural (busca de existencia nao consulta git log --all --diff-filter=ADR) mais o destino citavel absorvido de OP-743, que o planejador deixou fora de T-193 e que nao foram resolvidos; o resto segue por OP-860 | fb100e230a4a |
