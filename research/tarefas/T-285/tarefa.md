---
id: T-285
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-285
estado_operacional: resultado_entregue
papel: agente-cientifico
lab: research/labs/clique-maximo-espacos
classe: pesquisa
prioridade: 5
criterio_de_morte: Morre se o revisor-critico achar falha nao reparavel na prova de V, V' ou V'' (contagem de cliques em grafos de blocos, 2-conexidade) ou no contraexemplo da (★); nesse caso o item volta a aberto no consolidado.
criado_em: 2026-11-10T02:58:56.803Z
atualizado_em: 2026-11-10T03:03:07.247Z
---

# T-285 — Revisao das Proposicoes V, V' e V'' (hipotese Ck tem grafo, conexo e 2-conexo) e da refutacao da (★)

## Objetivo

Empacotar como resultado de tarefa, para o revisor-critico tentar refutar: (1) as Proposicoes V, V' e V'' do §6o do consolidado research/labs/clique-maximo-espacos/polinomio-de-cliques-consolidado-2026-11-09.md (a hipotese do Teorema Ck tem grafo para todo k>=3, inclusive conexo e 2-conexo); (2) a refutacao da (★) no fim do §6m (K_{19,19,3,1} cumpre C4, esta na janela e viola a (★)). Hipoteses e provas sao de Guilherme Farias Lima.

## Instrucoes

Oportunidade de origem: OP-972. Tarefa anterior da mesma linha: T-284 (C4 e Ck, concluida, parecer RC-T-284). Scripts: research/labs/clique-maximo-espacos/experimentos/omega-geral-uniao-cliques.js (flags construcao, moinho, anel, forca) e omega4-estrela-multipartido.js. Comandos no §8 do consolidado: omega-geral-uniao-cliques.js 3 12 0 construcao; 6 8 8; 3 12 0 construcao moinho; 6 8 8 moinho; 6 6 20 moinho; 3 2 0 forca; 3 12 0 construcao anel; 5 5 20 anel; 6 6 20 anel; omega4-estrela-multipartido.js 150. Etapa 0: congelar bundle com o consolidado, os 2 scripts e a OP-972. Execucao: rodar os comandos, conferir que os numeros citados batem e entregar resultado com provas e saidas. Nao estender a matematica.
