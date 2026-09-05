---
id: research.historico.oportunidades-op-577-nenhum-portao-executa-o-codigo-que-a-outbox-publica-como-reg
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-577-nenhum-portao-executa-o-codigo-que-a-outbox-publica-como-reg.md
criado_em: 2026-09-03
atualizado_em: 2026-09-03
---

# Histórico — OP-577-nenhum-portao-executa-o-codigo-que-a-outbox-publica-como-reg.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-03 | sistema | T-141 (PROP-T-141 n.4, confirmada por agente-3) | criacao | achado em T-141 (PROP-T-141 n.4, confirmada por agente-3): nenhum portao executa o codigo que a outbox publica como regeneravel: CODIGO_SEM_INTERFACE confere forma (module.exports e require.main) e nao que o programa roda, e T-141 atravessou em_revisao e em_conformidade com o comando publicado abortando em exit=1 | 53952d9c6f2b |
| 2 | 2026-09-03 | planejador | OP-577, triagem em 2026-09-03 | reclassificacao | reclassificada para aceita: achado real, mas o conserto exige decisao de sandbox/seguranca para executar codigo de agente dentro da transicao de estado -- decisao de arquitetura, nao ajuste local | 8820a8d985d9 |
| 3 | 2026-09-05 | sistema | OP-620 | correcao | evidencia nova (protocolo s7) vinda de OP-620, encerrada: instancias T-152 s2.5 e T-151 em que o numero esta na saida bruta e o erro e de valor/rotulo; presenca nao discrimina, reexecucao sim | c8ad5b6620f5 |
| 4 | 2026-09-05 | sistema | dono, sessao 2026-09-05 | correcao | decisao de sandbox do dono (delegada ao arquiteto): superficie regenerar.json, Node --permission com fs-read no repo e fs-write so em copia temporaria, sem rede e sem processo filho, teto 120 s, conferencia por sha256, so node em v1; papel_alvo de diretor para agente-cientifico para o planejador poder cortar a tarefa | 18b998909e2b |
