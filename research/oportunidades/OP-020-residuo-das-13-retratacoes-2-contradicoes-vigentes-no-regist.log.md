---
id: research.historico.oportunidades-op-020-residuo-das-13-retratacoes-2-contradicoes-vigentes-no-regist
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-020-residuo-das-13-retratacoes-2-contradicoes-vigentes-no-regist.md
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# Histórico — OP-020-residuo-das-13-retratacoes-2-contradicoes-vigentes-no-regist.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-12 | sistema | T-014 (entrega concluida), reaberto na avaliacao do quadro geral | criacao | T-014 concluiu com dois residuos declarados abertos — (c) contradicao vigente e (g) quatro sem explicacao — e nenhum deles tinha oportunidade propria; sem isso o achado morria na entrega | cf8903ff9f2f |
| 2 | 2026-08-12 | arquiteto | alinhamento triagem/criacao | extensao | faltava criterio de morte, que a triagem so exigia de tipo pesquisa e a criacao exige de todos: a candidata passava na triagem e era recusada na criacao, e nunca virava tarefa | a723b4405316 |
| 3 | 2026-08-12 | planejador | planejar.js | reclassificacao | aceita pelo planejador e encaminhada para T-033; sem esta marca a oportunidade voltaria a ser candidata na proxima rodada | cfa34a581f0c |
| 4 | undefined | arquiteto | reparo do defeito de marcarEmTarefa | correcao | a entrada anterior foi gravada com tipo_mudanca invalido ('undefined') por marcarEmTarefa nao passar o tipo; o campo foi reparado para 'reclassificacao' e a ferramenta corrigida — o ato registrado na entrada anterior continua valendo | cfa34a581f0c |
| 5 | undefined | arquiteto | conserto 1 — classe de defeito | extensao | classe_defeito atribuida no backfill das 9 vivas: o REGISTRY afirma os dois estados para C-012 e C-013 — prosa contra tabela, e o parser le uma sem avisar | 9945891f408b |
| 6 | 2026-08-21 | arquiteto | ordem do dono: destravar os pareceres bloqueantes abertos, 2026-08-21; achado 2.1 de RC-T-033 | correcao | o criterio de morte (1) mandava declarar residuo irrecuperavel quando a origem nao permitisse reconstruir, e RC-T-033 mediu que ausencia de campo de artefato nao e perda de artefato; alem disso o estado em_tarefa apontava para T-033, encerrada em 14/ago sem fechar a oportunidade | 96af25ea9b62 |
| 7 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 66016926ad48 |
| 8 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | Fila de tarefas no teto (22/12); oportunidade passa nas seis perguntas mas sem vaga nesta rodada, recomendo reabrir | 56844e26ace1 |
| 9 | 2026-08-31 | planejador | conferencia externa da varredura de 2026-08-31, achado do estado recusada usado para vaga | reclassificacao | reclassificacao de recusada para aceita: recusa desta manha foi por falta de vaga na fila de tarefas, nao por merito, e recusada tira a oportunidade do aferir e da fila triavel | f892d322641f |
