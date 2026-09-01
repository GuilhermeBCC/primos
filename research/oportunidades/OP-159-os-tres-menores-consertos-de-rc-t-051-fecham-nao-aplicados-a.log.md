---
id: research.historico.oportunidades-op-159-os-tres-menores-consertos-de-rc-t-051-fecham-nao-aplicados-a
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-159-os-tres-menores-consertos-de-rc-t-051-fecham-nao-aplicados-a.md
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# Histórico — OP-159-os-tres-menores-consertos-de-rc-t-051-fecham-nao-aplicados-a.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-18 | sistema | T-051 | criacao | achado em T-051: os tres menores consertos de RC-T-051 fecham nao aplicados: a auditoria integrada afirma que a linha 81 foi consumida e barrada pela mesma janela, e o 62 pre-registrado vira 63 sem reconciliacao no texto | d22e707ae15b |
| 2 | 2026-08-18 | revisor-integrador | T-051 | extensao | corpo preenchido pelo revisor-integrador de T-051: oportunidade, por que vale, custo estimado, criterio de morte e busca de duplicata | 476e1ef5f297 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 9947f058ae60 |
| 4 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | Fila de tarefas no teto (vagas=-10): a oportunidade passa nas seis perguntas, mas nao ha vaga para virar tarefa nesta rodada. Recomendo reabrir quando houver vaga. | 0ebf4ab23d56 |
| 5 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Aplicadas as 3 edicoes de texto prescritas por RC-T-051 (Menor conserto) em research/tarefas/T-051/outbox/auditoria-fidelidade-stv-s2.md: (1) 4.1 item3 -- removida linha 81 da lista de linhas barradas pela janela (81 foi consumida para resolver L78, nao barrada) e nota qualificando a frase do criterio 4 na secao 4; (2) secao 4 -- frase reconciliando 62 (pre-registrado) -> 63, nomeando status_global:PASSOU (L59) como a nova declaracao; (3) 4.1 -- acrescentado nivel_rigor:R3 (L58) como quarta prova medida, e item 2 (traco_cubico L99) reclassificado como caso de janela (113 linhas, L99 fora das 80 primeiras). Nenhuma reexecucao de preparar-linhagem.js, so texto. | 9c384319093c |
| 6 | 2026-08-31 | planejador | auditoria do dono, 2026-08-31: nao usar encerrar so pra tirar da fila, estado tem que dizer o mesmo que o motivo | correcao | secao Decisao reescrita: continha texto 'Recusada pelo planejador ... reversivel' (ou placeholder vazio) por baixo de estado encerrada, contradizendo o motivo real ja registrado no historico -- corrigido para o motivo real de encerramento, sem linguagem de recusa | 144336610fa8 |
