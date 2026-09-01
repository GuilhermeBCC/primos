---
id: research.historico.oportunidades-op-097-entrega-de-t-012-afirma-na-linha-60-e-nega-na-linha-70-que-3
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-097-entrega-de-t-012-afirma-na-linha-60-e-nega-na-linha-70-que-3.md
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# Histórico — OP-097-entrega-de-t-012-afirma-na-linha-60-e-nega-na-linha-70-que-3.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-15 | sistema | painel de refutadores da OP-023 | criacao | achado em painel de refutadores da OP-023: entrega de T-012 afirma na linha 60 e nega na linha 70 que 34 features foram medidas, e rotula como outro conjunto um conjunto identico | c172af0a8af9 |
| 2 | 2026-08-15 | arquiteto | OP-023 | correcao | corpo preenchido com os quatro achados do painel sobre a entrega de T-012, com as saidas e o criterio de morte | 23744cf1b313 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 0c94e5f13943 |
| 4 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | Fila de tarefas no teto (22/12); oportunidade forte e barata, recomendo reabrir com vaga | 4f3c8791de3b |
| 5 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Corrigida a contradicao interna em research/entregas/T-012-w3.md: linha 60 agora diz que 34 features nunca foi medido (refutacao apoia-se no ponto de 1 feature); cross_validate_W3 deixa de ser rotulado 'outro conjunto' e passa a dizer que selected_fnames e identico ao de cross_validate_7feat, diferindo so o split 7/3 vs 14/5; o limiar '<10,0 dos proprios scripts' foi substituido pela declaracao de que os 5 scripts divergem entre print e decisao; e a alegacao de regime testado de 1 a 34 features foi restrita aos 5 pontos efetivamente medidos (1,4,7,12,15). | 763c8b1cc970 |
| 6 | 2026-08-31 | planejador | auditoria do dono, 2026-08-31: nao usar encerrar so pra tirar da fila, estado tem que dizer o mesmo que o motivo | correcao | secao Decisao reescrita: continha texto 'Recusada pelo planejador ... reversivel' (ou placeholder vazio) por baixo de estado encerrada, contradizendo o motivo real ja registrado no historico -- corrigido para o motivo real de encerramento, sem linguagem de recusa | d5ad1a950341 |
