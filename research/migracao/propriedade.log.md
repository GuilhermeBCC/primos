---
id: research.historico.migracao-propriedade
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/migracao/propriedade.md
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Histórico — propriedade.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-04 | arquiteto | DEC-001 | criacao | criado no lote inicial da camada research/, conforme a decisao DEC-001 de convivencia controlada | 2db70a51d7bc |
| 2 | 2026-08-05 | arquiteto | adicao-arquitetural-05ago | correcao | hash em fase legado era tratado como invariante vivo e derrubava o preflight a cada escrita legitima no ROADMAP | f261c2360c60 |
| 3 | 2026-08-05 | arquiteto | piloto de migracao da linhagem CTB, 05/ago | migracao | cinco entidades da linhagem crivo_tensorial_bridge registradas na fase preparada, com destino e digest da origem | 5d5d5c3e3a7b |
| 4 | 2026-08-05 | arquiteto | piloto de migracao CTB, 05/ago | migracao | cinco entidades da linhagem CTB passam de preparada para validada apos auditoria de fidelidade AUD-MIG-2026-08-05-002 | 99d6e0738c4f |
| 5 | 2026-08-05 | arquiteto | piloto de migracao IPR, 05/ago | migracao | 28 entidades da linhagem inevitabilidade registradas e promovidas a validada apos auditoria AUD-MIG-2026-08-05-003 | 29cec0584172 |
| 6 | 2026-08-05 | arquiteto | piloto de migracao MER, 05/ago | migracao | 7 entidades da linhagem mertens registradas e promovidas a validada apos auditoria AUD-MIG-2026-08-05-004 | 2baaf31199c6 |
| 7 | 2026-08-10 | arquiteto | correcao de datas, 10/ago | correcao | data corrigida de 2026-08-05 para 2026-08-10: os artefatos foram datados pela ultima atividade do loop legado em vez do relogio, e o gerador de claims expos a divergencia ao gravar a data real | d866a3325b58 |
| 8 | 2026-08-10 | arquiteto | migracao da espinha, 10/ago | migracao | 23 claims do lote 1 registrados na fase preparada pelo prepare-claim, com classificacao revisada adversarialmente | d866a3325b58 |
| 9 | 2026-08-11 | arquiteto | migracao da espinha, 11/ago | migracao | 24 claims do lote 2 registrados na fase preparada apos revisao adversarial que corrigiu quatro atribuicoes | c8cb9340cf1a |
| 10 | 2026-08-11 | arquiteto | migracao da espinha, 11/ago | migracao | 23 claims do lote 3 registrados na fase preparada; espinha elegivel fechada em 70 de 79 | 8f7c46bb8fab |
| 11 | 2026-08-11 | arquiteto | fase 1 do plano do brain, 11/ago | migracao | 13 retratacoes registradas na fase preparada, com classe transcrita da triagem do Artigo 46.6 | 36f8355bd3d5 |
| 12 | 2026-08-11 | arquiteto | fase 2 do plano do brain | correcao | registra 334 entidades das linhagens PSQ, SHD, PRP e CCL na fase preparada, geradas por preparar-linhagem.js com corpo verbatim | 29824bb3000f |
| 13 | 2026-08-11 | arquiteto | fase 2 do plano do brain | correcao | transicao de 334 entidades de PSQ, SHD, PRP e CCL para validada, fundamentada na AUDITORIA-FASE-2: 334/334 verbatim, 334/334 digest, zero campo epistemologico atribuido | 31eef0040d1a |
| 14 | 2026-08-12 | arquiteto | OP-026 | correcao | renormalizacao de fim de linha em 12/ago: o digest anterior foi gravado quando o arquivo carregava CRLF herdado da origem legada, e o repositorio passou a guardar LF por .gitattributes; conteudo inalterado, so os bytes de quebra de linha | d2a3867f4140 |
| 15 | 2026-08-14 | arquiteto | rodadas automaticas de 13-14/ago | extensao | as rotinas integraram as linhagens CES, ICG e LGB pelo segundo ato de preparar-linhagem.js e acrescentaram as linhas de propriedade correspondentes, sem que o ato registrasse o historico | f0ffdb56739b |
| 16 | 2026-08-14 | revisor-integrador | T-024, preparar-linhagem.js aplicar por agente-1 | migracao | linhagem KUM integrada na fase 'preparada' por ato 2 do revisor-integrador (T-024): 2 entidades, KUM-01-TOPOLOGIA-P-ADICA-KUMMER e KUM-LOG-PESQUISA, com proveniencia reverificada contra o legado vivo antes de mover | f0ffdb56739b |
| 17 | 2026-08-14 | arquiteto | preparar-linhagem.js aplicar (T-021, T-022, T-023) | criacao | integracao de 24 entidades das linhagens CES, ICG e LGB na fase preparada | e29371097107 |
| 18 | undefined | arquiteto | recertificar.js obsidian/brain/REGISTRY.md | correcao | recertificacao de 84 entidade(s) apos edicao em obsidian/brain/REGISTRY.md: cabecalho corrigido: Retracoes 9->13 (a secao 3 lista R-01..R-13 e o rodape ja dizia 13), Claims 77+->79, data 30/mai->20/jul (ultima alteracao real, por git) | 6da1173dcb46 |
| 19 | undefined | arquiteto | recertificar.js obsidian/brain/REGISTRY.md | correcao | recertificacao de 84 entidade(s) apos edicao em obsidian/brain/REGISTRY.md: C-012 recebeu a convencao de retratacao (riscado, X, R-09): estava marcado confirmado enquanto o resumo do mesmo arquivo e a R-09 o declaravam retratado | b079eb2df8ba |
| 20 | undefined | agente-3 | preparar-linhagem.js aplicar --outbox research/tarefas/T-035/outbox | criacao | integracao de 1 entidade(s) na fase preparada: GEA-01-HIPOTESE-ESPECTRAL-ANEIS | 09b3b9ca7dae |
| 21 | undefined | agente-3 | preparar-linhagem.js aplicar --outbox research/tarefas/T-036/outbox | criacao | integracao de 1 entidade(s) na fase preparada: GRC-01-MODELO-RUIDO-K-CENTRAL | 5fca8b6a5d60 |
| 22 | undefined | agente-3 | preparar-linhagem.js aplicar --outbox research/tarefas/T-037/outbox | criacao | integracao de 4 entidade(s) na fase preparada: STV-PROVA-COMPOSICAO-J-2U-V1, STV-PROVA-FIBRAS-DISCRIMINANTE-AB-V1, STV-PROVA-MONOMIOS-T5-G1-G2-V1, STV-PROVA-MONOMIOS-T5-G3-V1 | aa5f84af16cc |
