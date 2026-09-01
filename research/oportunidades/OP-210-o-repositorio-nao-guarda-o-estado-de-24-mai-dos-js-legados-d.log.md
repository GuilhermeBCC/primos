---
id: research.historico.oportunidades-op-210-o-repositorio-nao-guarda-o-estado-de-24-mai-dos-js-legados-d
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-210-o-repositorio-nao-guarda-o-estado-de-24-mai-dos-js-legados-d.md
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# Histórico — OP-210-o-repositorio-nao-guarda-o-estado-de-24-mai-dos-js-legados-d.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-19 | sistema | T-052, achado 2 de RC-T-052 (agente-1) | criacao | achado em T-052, achado 2 de RC-T-052 (agente-1): o repositorio nao guarda o estado de 24/mai dos .js legados de ramsey_paley_clique: entraram como insercao pura em 18/ago e o baseline e de 14/jul, entao datar artefato legado numa retratacao nao e excluivel | e045c613616d |
| 2 | 2026-08-19 | arquiteto | manual | correcao | corpo preenchido por agente-1 no ato de emitir RC-T-052 | 7013603afad6 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | da1c5904f1be |
| 4 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Consertado (opcao barata do custo estimado): adicionada secao 'O limite do baseline' em research/migracao/propriedade.md declarando que nada anterior a 14/jul/2026 (commit 91101954) e recuperavel do git, com o caso concreto dos dois .js de ramsey_paley_clique (citados por C-076/C-078/C-081, datados 24/mai) confirmado por git log --follow parando no baseline. Nao restaura o estado de 24/mai (impossivel, conforme a propria oportunidade preve) -- declara o limite para quem for datar artefato legado no futuro. Historico registrado. | 80060f10cccf |
| 5 | 2026-08-31 | planejador | auditoria do dono, 2026-08-31: nao usar encerrar so pra tirar da fila, estado tem que dizer o mesmo que o motivo | correcao | secao Decisao reescrita: continha texto 'Recusada pelo planejador ... reversivel' (ou placeholder vazio) por baixo de estado encerrada, contradizendo o motivo real ja registrado no historico -- corrigido para o motivo real de encerramento, sem linguagem de recusa | 275ecad2e6fb |
