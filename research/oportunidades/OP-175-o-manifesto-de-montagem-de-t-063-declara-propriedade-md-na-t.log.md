---
id: research.historico.oportunidades-op-175-o-manifesto-de-montagem-de-t-063-declara-propriedade-md-na-t
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-175-o-manifesto-de-montagem-de-t-063-declara-propriedade-md-na-t.md
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# Histórico — OP-175-o-manifesto-de-montagem-de-t-063-declara-propriedade-md-na-t.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-18 | sistema | T-065 (agente-3, montador-contexto) | criacao | achado em T-065 (agente-3, montador-contexto): o manifesto de montagem de T-063 declara propriedade.md na tabela de Exclusoes e na de Arquivos ao mesmo tempo, e o arquivo foi congelado: 188.923 B, 44,5% do bundle, que o executor leu como ausente | 2c8af58cb6ff |
| 2 | 2026-08-18 | montador-contexto | T-065 | extensao | corpo preenchido na mesma rodada da criacao: as seis medicoes contra o bundle de T-063 (188.923 B congelados contra a linha de Exclusoes que os declara ausentes, 44,5% dos 424.935 B de arquivos/) foram feitas ao montar T-065 e sem elas o achado nao e falseavel | e06f8e6d1ae2 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 934210213922 |
| 4 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | Fila de tarefas no teto (vagas=-10): evidencia reconferida no disco, contradicao no manifesto de T-063 persiste, conserto pequeno, mas sem vaga nesta rodada. | e9009e3f3e43 |
| 5 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Instrumentado o invariante em research/ferramentas/montar-contexto.js (parseAssemblyManifest): recusa (INVALID_MANIFEST) qualquer manifesto novo cujo caminho apareca em Arquivos E Exclusoes ao mesmo tempo. Testado: dispara sobre o manifesto real de T-063 (propriedade.md), NAO dispara sobre manifesto sadio recem-planejado (smoke test), suite completa 242/0 antes e depois. Levantamento no acervo: o mesmo padrao ocorre em 4 manifestos (T-049,T-063,T-086,T-091), todos concluidos (sem risco de quebrar tarefa em andamento -- 0 tarefas abertas hoje) e em TODOS os 4 o arquivo dito 'excluido' de fato estava no bundle, confirmando o defeito como sistemico. Nota de clarificacao anexada em research/tarefas/T-063/manifesto-montagem.md (AGENTS.md 2.4, registro historico nao reescrito) explicando a contradicao real: propriedade.md chegou por Wikilink automatico e entrou no bundle apesar da linha de Exclusoes dizer o contrario. | 14dfa189ae82 |
| 6 | 2026-08-31 | planejador | auditoria do dono, 2026-08-31: nao usar encerrar so pra tirar da fila, estado tem que dizer o mesmo que o motivo | correcao | secao Decisao reescrita: continha texto 'Recusada pelo planejador ... reversivel' (ou placeholder vazio) por baixo de estado encerrada, contradizendo o motivo real ja registrado no historico -- corrigido para o motivo real de encerramento, sem linguagem de recusa | a417ee122f09 |
