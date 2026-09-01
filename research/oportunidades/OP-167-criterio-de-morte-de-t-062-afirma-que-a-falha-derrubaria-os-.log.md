---
id: research.historico.oportunidades-op-167-criterio-de-morte-de-t-062-afirma-que-a-falha-derrubaria-os-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-167-criterio-de-morte-de-t-062-afirma-que-a-falha-derrubaria-os-.md
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# Histórico — OP-167-criterio-de-morte-de-t-062-afirma-que-a-falha-derrubaria-os-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-18 | sistema | T-062 | criacao | achado em T-062: criterio de morte de T-062 afirma que a falha derrubaria os cinco vereditos de sustenta de T-060, e RES-T-060 linha 358 afirma o contrario | ac9e7a63206f |
| 2 | 2026-08-18 | arquiteto | manual | correcao | corpo preenchido por agente-3 na revisao critica de T-062 (RC-T-062): medicao, criterio de morte e busca de duplicata | 862037c695de |
| 3 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | Fila de tarefas no teto (vagas=-10): correcao pequena e bem nomeada no criterio_de_morte de T-062, sem vaga nesta rodada. | b43fe925df65 |
| 4 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Defeito ja nao existe no documento vivo: research/tarefas/T-062/tarefa.md foi reescopado em 2026-08-19/24 (decisao do arquiteto sobre OP-169/RC-T-062) e o campo criterio_de_morte foi INTEIRAMENTE substituido -- a clausula falsa 'porque isso derrubaria o lado medido dos cinco vereditos de sustenta de T-060' so sobrevive no evento imutavel research/tarefas/T-062/eventos/000001-tarefa-criada.md, que por AGENTS.md 2.4 nao se reescreve (registro historico datado). Varredura do criterio de morte proposta pela propria OP (grep por 'porque isso derrubaria/invalidaria/refutaria' em todos os tarefa.md vivos) -- 0 ocorrencias: T-062 era caso unico e ja nao existe mais no vivo. Nada a consertar hoje. | f388b164ed0a |
| 5 | 2026-08-31 | planejador | auditoria do dono, 2026-08-31: nao usar encerrar so pra tirar da fila, estado tem que dizer o mesmo que o motivo | correcao | secao Decisao reescrita: continha texto 'Recusada pelo planejador ... reversivel' (ou placeholder vazio) por baixo de estado encerrada, contradizendo o motivo real ja registrado no historico -- corrigido para o motivo real de encerramento, sem linguagem de recusa | da7d6d6a4c20 |
