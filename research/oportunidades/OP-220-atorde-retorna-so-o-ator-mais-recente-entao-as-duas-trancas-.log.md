---
id: research.historico.oportunidades-op-220-atorde-retorna-so-o-ator-mais-recente-entao-as-duas-trancas-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-220-atorde-retorna-so-o-ator-mais-recente-entao-as-duas-trancas-.md
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# Histórico — OP-220-atorde-retorna-so-o-ator-mais-recente-entao-as-duas-trancas-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-19 | sistema | T-070 (parecer de merito RC-T-070, agente-1; rota decidida pelo integrador agente-2) | criacao | achado em T-070 (parecer de merito RC-T-070, agente-1; rota decidida pelo integrador agente-2): atorDe retorna so o ator mais recente, entao as duas trancas da excecao devolvida -> reivindicada valem so na volta corrente: da 2a devolucao em diante o critico e o integrador da volta 1 recebem a ordem de conserto e a transicao passa | 2190342ee0c8 |
| 2 | 2026-08-19 | revisor-integrador | T-070 (integracao, agente-2) | extensao | o esqueleto nasceu so com titulo e a fila e triada pelo corpo: escritos oportunidade, por que vale, custo, criterio de morte e busca de duplicata. A conferencia das linhas citadas no parecer corrigiu o escopo do achado — as trancas estao em tarefas.js:460 e :464 (RC-T-070 dizia :456 e :461) e as leituras singulares sao seis e nao quatro, porque :488, :489 e :524 tem a mesma cegueira entre voltas | 6f1eaaa7cf8a |
| 3 | 2026-08-25 | arquiteto | triagem de causas-raiz solicitada pelo dono | consolidacao | Consolidacao das ocorrencias OP-385, OP-386, OP-388, OP-398 e OP-405 sob a causa-raiz atorDe singular, preservando OP-404 como risco complementar de deadlock. | d2f57f9f448c |
| 4 | 2026-08-25 | arquiteto | OP-406 | consolidacao | OP-406 surgiu durante a triagem declarando a mesma leitura singular ja consolidada; sua ocorrencia executor x integrador de T-085 foi incorporada a causa-raiz. | f6f94e2d28ce |
| 5 | 2026-08-25 | arquiteto | OP-354 | consolidacao | A condicionante de deadlock antes citada como OP-404 passou a ser representada pela causa-raiz anterior OP-354 que absorveu aquela ocorrencia. | 13fdfa5865b1 |
| 6 | 2026-08-25 | arquiteto | OP-354 | correcao | A condicionante OP-354 foi resolvida; a saida lateral contra deadlock agora existe antes da futura pluralizacao da memoria de atores. | eb3001d58d50 |
| 7 | 2026-08-22 | sistema | conserto da OP-220, 2026-08-22 | extensao | defeito consertado: atoresDe plural nas seis leituras de separacao, executor mantido singular para nao reintroduzir o livelock de T-070, despertar.js com envolve() porque comparava === contra array. Quatro itens do criterio de morte aferidos; suite de 69/69 para 71/71. | 9d4592482435 |
| 8 | 2026-08-22 | sistema | conserto do eixo executor, 2026-08-22 | correcao | eixo executor fechado: atoresDe nos dois sitios de exigirSeparacao e ator_entrega plural na projecao, com os dois consumidores do despertar convertidos. A justificativa anterior (livelock de T-070) era falsa -- a excecao retorna antes das guardas. Suite 72/72; T-085 perde a unica saida, que era o proprio vicio. | 985c22c05884 |
| 9 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 8547e528a3b0 |
| 10 | 2026-08-25 | diretor | OP-412, varredura de envelhecimento | consolidacao | encerrada: atoresDe e as sete leituras de conjunto entregues e aferidas (128/128); buraco aberto pelo conserto registrado em OP-410 | b2bdcb7b1231 |
