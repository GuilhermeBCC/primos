---
id: research.historico.oportunidades-op-343-pulso-conta-atividade-de-lab-pela-ultima-data-do-lab-log-md-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-343-pulso-conta-atividade-de-lab-pela-ultima-data-do-lab-log-md-.md
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# Histórico — OP-343-pulso-conta-atividade-de-lab-pela-ultima-data-do-lab-log-md-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-21 | sistema | ordem do dono: empurrar o carro-chefe, 2026-08-21; falso positivo produzido pela propria correcao de caminhos desta sessao | criacao | achado em ordem do dono: empurrar o carro-chefe, 2026-08-21; falso positivo produzido pela propria correcao de caminhos desta sessao: pulso conta atividade de lab pela ultima data do lab.log.md e nao distingue pesquisa de conserto: um ajuste de caminho levou a metrica de 0 de 18 para 18 de 18 no mesmo dia | b955ef1631d5 |
| 2 | 2026-08-21 | arquiteto | ordem do dono: empurrar o carro-chefe, 2026-08-21 | extensao | o template nasce vazio e o criterio de morte precisa proibir a saida errada: reusar o mesmo portador com outro nome faria o numero mudar sem que a metrica passasse a medir pesquisa | b5f58bb10616 |
| 3 | 2026-08-21 | arquiteto | ordem do dono: empurrar o carro-chefe, 2026-08-21 | extensao | a fonte proposta (campo lab de tarefa.md) tem buraco medido: T-050 e trabalho do carro-chefe e nao declara lab, e o campo so existe na projecao e nao nos eventos — propor a fonte sem registrar o buraco entregaria uma metrica nova com o mesmo tipo de cegueira | 4ed788f08706 |
| 4 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | d2905ece8f84 |
| 5 | 2026-09-01 | planejador | oportunidades.js encerrar | reclassificacao | retrospectiva.js agora mede atividade de lab por tarefa.md (campo lab/classe) com tarefa nao-terminal ou terminal no periodo, reportando labs com tarefa de pesquisa e labs com tarefa de qualquer classe separadamente, em vez da ultima data de lab.log.md; tarefas.js grava lab no evento tarefa.criada (aditivo, so para tarefas novas) para a proxima tarefa ter superficie canonica de vinculo; suite completa (246 testes) passou | cb78760bc901 |
| 6 | 2026-09-01 | planejador | OP-343, conserto real em 2026-08-31, historico completado em 2026-09-01 | correcao | conserto real aplicado, ver secao Decisao do proprio arquivo para detalhe -- registro de historico que faltou por watchdog do agente ter parado a rodada | 35d3c38a7b7d |
