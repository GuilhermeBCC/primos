---
id: T-331
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-331
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 2
criterio_de_morte: Morre se, reproduzida a corrida em raiz sintetica com 3 atores ineditos sobre uma bloqueada de causa viva, a segunda faixa em diante ja deixar de servir a mesma tarefa (freio existente que a leitura nao viu), ou se OP-632/T-189 entregarem freio que cubra a faixa. Vale para o escopo desta tarefa, que e o conserto (nao so a medicao).
criado_em: 2026-12-20T20:34:28.744Z
atualizado_em: 2026-12-20T20:47:53.866Z
---

# T-331 — Freio na faixa de bloqueadas de causa viva de despertar.js para visitas sem efeito

## Objetivo

Fazer a faixa de bloqueada de causa viva de despertar.js (linha 1502, bloqueadas[0] servida por servirBloqueada) deixar de servir a mesma tarefa a mais de ATORES_ANTES_DE_ESCALAR (=2) diretores ineditos sem transicao e sem mudanca da OP de bloqueio, de modo que T-215 e as tarefas abaixo na escada deixem de ser esfomeadas por T-220/OP-849. Entrega: freio no codigo, condicao de retorno registrada, teste em raiz sintetica com 3 atores ineditos sobre uma bloqueada de causa viva, e descricao da escada em FLUXO.md se mudar. Fusao com OP-632: o executor pode fundir ou cobrir so esta faixa, e registra no historico qual caminho tomou e por que.

## Instrucoes

Entradas: research/ferramentas/despertar.js (linhas 342, 805-850, 1015, 1224-1230, 1390, 1502), research/tarefas/T-220/tentativas.jsonl, OP-1096, OP-632, OP-581. Passos: (1) reproduzir a corrida em raiz sintetica com 3 atores ineditos sobre uma bloqueada de causa viva e registrar a saida; (2) implementar o freio reaproveitando atoresQueBateram(dir,'bloqueada') como em pareceresQueTravam/freioDoParecer; (3) escolher N, a condicao de retorno (mudanca de estado da OP de bloqueio exige gravar o estado da OP na visita; hoje tentativas.jsonl guarda so ator e estado) e o destino da tarefa retirada da faixa, e escrever o criterio no historico; (4) teste automatizado do freio; (5) rodar npm run research:preflight. Nao fazer: nao tocar T-325 nem T-328; nao editar AGENTS.md nem catraca-normativa.js; nao resolver OP-849 nem destravar T-220 a mao; nao mudar outras faixas da escada alem do necessario; nao declarar o conserto promovido (promocao e do integrador). Mudanca em FLUXO.md e nivel 2.
