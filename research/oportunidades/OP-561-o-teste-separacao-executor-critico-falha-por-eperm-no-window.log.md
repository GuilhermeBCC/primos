---
id: research.historico.oportunidades-op-561-o-teste-separacao-executor-critico-falha-por-eperm-no-window
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-561-o-teste-separacao-executor-critico-falha-por-eperm-no-window.md
criado_em: 2026-09-01
atualizado_em: 2026-09-01
---

# Histórico — OP-561-o-teste-separacao-executor-critico-falha-por-eperm-no-window.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-01 | sistema | revisao da varredura de triagem, 2026-09-01 | criacao | achado em revisao da varredura de triagem, 2026-09-01: o teste separacao executor critico falha por EPERM no Windows: renewLease renomeia por cima do arquivo que acabou de ler, e portao instavel vira portao ignorado | 55dd1710876d |
| 2 | 2026-09-01 | auditoria-externa | revisao da varredura de triagem | extensao | corpo preenchido e medido_em gravado no mesmo turno: diagnostico do EPERM em renewLease (le o destino em lease.js:160, renomeia por cima em :164) e as cinco outras ocorrencias do padrao, nao medidas | 232cb4e0b302 |
| 3 | 2026-09-01 | auditoria-externa | varredura de cinco execucoes, 2026-09-01 | correcao | medicao refeita e o achado cresceu: a primeira redacao dizia uma execucao e um teste, e sete execucoes mostraram quatro falhando, com oito testes distintos atingidos. Das 13 falhas, 12 sao EPERM no rename e 1 e Missing expected exception na expiracao da lease, causa diferente e nao diagnosticada. O criterio de morte original ja foi respondido pela propria medicao e foi substituido pelo criterio do conserto | 453f0e4fc866 |
| 4 | 2026-09-01 | planejador | oportunidades.js encerrar | reclassificacao | renewLease raiz real e replace-rename sobre arquivo ex-hardlink (createAtomic), nao a leitura de verificacao; corrigido com rename-sem-substituicao em dois passos | ef100b9889c4 |
| 5 | 2026-09-01 | planejador | OP-561, conserto real em 2026-09-01 | extensao | Decisao detalhada apos o encerramento, com a causa real medida e o conserto de dois passos | 1ea3c1a1b040 |
| 6 | 2026-09-02 | auditoria-externa | auditoria externa do sistema, 2026-09-01 | extensao | medicao pos-conserto, 2026-09-01: 11 execucoes de node test/run.js na mesma arvore depois do rename em dois passos, 0 falhas (5 seguidas em lote mais 6 avulsas ao longo da sessao). O 4-em-7 desta OP descreve o estado ANTERIOR ao conserto e nao deve ser citado como taxa atual; uma revisao adversarial desta sessao o repetiu como se fosse vigente | 1ea3c1a1b040 |
