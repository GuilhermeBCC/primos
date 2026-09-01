---
id: research.historico.oportunidades-op-166-separar-rota-a-rota-entre-16-e-21-quais-erros-zero-tem-conte
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-166-separar-rota-a-rota-entre-16-e-21-quais-erros-zero-tem-conte.md
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# Histórico — OP-166-separar-rota-a-rota-entre-16-e-21-quais-erros-zero-tem-conte.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-18 | sistema | T-062 | criacao | achado em T-062: separar Rota a Rota entre 16 e 21 quais erros zero tem conteudo empirico e quais eram garantidos de antemao por circularidade | 28cb386a80d2 |
| 2 | 2026-08-18 | arquiteto | manual | correcao | corpo preenchido por agente-3 na revisao critica de T-062 (RC-T-062): medicao, criterio de morte e busca de duplicata | 123a38ca0c44 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | 3a64759e3d2b |
| 4 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | Fila de tarefas no teto (vagas=-10): oportunidade falseavel, nao duplicada, criterio de morte nomeado, mas sem vaga nesta rodada. | b8a64ab8c763 |
| 5 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Gate de tautologia aplicado Rota a Rota (16-20; 19 e 21 ja resolvidas por RES-T-060/OP-149) em research/evidencias/gate-tautologia-rotas-16-20.py, testando as formas fechadas contra a contagem direta de carries em p COMPOSTO (4,6,8,9,10). Resultado medido: as 4 formas fechadas (Rotas 16,17,18,20) tambem NAO falham em p composto -- sao identidades combinatorias de digitos em base generica, nao usam primalidade em nenhum passo da demonstracao (conferido linha a linha nos .md originais). Adicionada secao 10.1 em research/tarefas/T-060/outbox/resultado.md corrigindo a leitura da secao 9: das 6 Rotas, NENHUMA sobrevive ao gate com conteudo empirico genuino -- 16/17/18/19/20 sao tautologias (por motivos distintos) e 21 nao mede nada. Nenhum claim C-NNN promovido ou retratado; nenhuma das 6 Rotas e citada como fonte de claim medido nesta tarefa. | fcdf76444cf6 |
| 6 | 2026-08-31 | planejador | auditoria do dono, 2026-08-31: nao usar encerrar so pra tirar da fila, estado tem que dizer o mesmo que o motivo | correcao | secao Decisao reescrita: continha texto 'Recusada pelo planejador ... reversivel' (ou placeholder vazio) por baixo de estado encerrada, contradizendo o motivo real ja registrado no historico -- corrigido para o motivo real de encerramento, sem linguagem de recusa | ca243c5cb3c4 |
