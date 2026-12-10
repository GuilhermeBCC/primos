---
id: research.historico.oportunidades-op-292-o-criterio-de-morte-de-t-083-e-satisfeito-na-letra-por-mutan
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-292-o-criterio-de-morte-de-t-083-e-satisfeito-na-letra-por-mutan.md
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# Histórico — OP-292-o-criterio-de-morte-de-t-083-e-satisfeito-na-letra-por-mutan.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-20 | sistema | T-083 (montagem) | criacao | achado em T-083 (montagem): o criterio de morte de T-083 e satisfeito na letra por mutante equivalente: dos 49 mutantes de uma edicao medidos na montagem, 10 tem taxa exatamente 0 nos cinco primos e portanto abaixo de 1%, e nenhum com taxa > 0 fica abaixo de 1% nos cinco (piso medido: max 0,404 em p=2 por if val == p) | 05c02b86651c |
| 2 | 2026-08-20 | montador-contexto | T-083 (montagem) | correcao | corpo preenchido na mesma rodada da criacao: tabela dos 10 mutantes equivalentes com a marca de quais sao triviais, tabela do piso entre os que acusam, causa estrutural em p=2, custo medido, criterio de morte da tarefa derivada, e busca de duplicata refeita com os greps realmente rodados (a primeira versao da secao declarava 9 e 3 arquivos sem ter rodado os comandos; os numeros corretos sao 254 e 21, e a correcao esta declarada no proprio documento) | a2a93017f5d6 |
| 3 | 2026-08-31 | planejador | OP-292, triagem em 2026-08-31 | reclassificacao | triagem E1: T-083 concluida, criterio ja superado por reescopo, nada vivo a corrigir | 043e8d1d1dec |
| 4 | 2026-12-10 | revisor-integrador | oportunidades.js encerrar | reclassificacao | artefato: research/tarefas/T-083/outbox/resultado.md — revisor-integrador-enc-1210-A: criterio de morte de OP-292 (com taxa estritamente positiva exigida, existir mutante com 0<taxa<1% nos cinco primos refuta a OP; enumeracao dos 49 deve reproduzir). Reconferido por mim: python T-083/outbox/enumeracao-mutantes.py (66 mutantes, n 201..2000) -> '[5] apto-LITERAL 13 (= conjunto dos EQUIVALENTES True)', 'apto-DETECTAVEL (0 < taxa < 1% nos cinco) 0', PISO if val == p max=0.696592; script proprio importando o CATALOGO na faixa 201..400 -> 'if val == p' taxas [0.4037, 0.5504, 0.5269, 0.5314, 0.5673], identicas as da OP, 13 mutantes de taxa zero, 0 aptos. Ressalva: a etapa [2] do programa aborta hoje por faltarem bundle/arquivos/montagem/sonda-saida*.txt (afericao cruzada False); substitui-la foi a minha rodada na faixa 201..400. Artefato produzido por agente-2 (executor de T-083); encerrador distinto. | ace43714a4ef |
