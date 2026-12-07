---
id: T-322
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-322
estado_operacional: resultado_entregue
papel: agente-cientifico
lab: clique-maximo-espacos
classe: pesquisa
prioridade: 3
criterio_de_morte: A tarefa falha se ocorrer qualquer uma destas: (1) o teorema, lido na fonte alem do abstract, nao cobre a forma de Cholesky do choleskyOk e a cota da T-320 nao puder ser refeita com o que a fonte prova, de modo que nem a forma condicional se sustenta como escrita; (2) o parecer critico mostrar que o enunciado excede o que T-320 e T-321 sustentam, por exemplo ao afirmar ausencia de precedente alem do zero de lista da T-321, ou ao afirmar R3 sem reproducao conforme a norma; (3) aparecer, ate a criacao do claim, parecer bloqueante aberto contra T-320, T-321 ou OP-1062 (node research/ferramentas/revisao-critica.js bloqueios); (4) o enunciado precisar mudar numero, escopo ou classificacao depois do parecer, caso em que volta para a tarefa e nao se conserta na criacao.
criado_em: 2026-12-07T16:32:23.962Z
atualizado_em: 2026-12-07T23:49:28.007Z
---

# T-322 — Rascunho de dossie de claim nativo para omega(C1000.9) <= 114, com a ressalva do teorema de Higham/Demmel fechada por leitura

## Objetivo

Entregar outbox/evidencia.md, com <N> no lugar do ID, no molde de research/evidencias/brain/C-113/evidencia.md (FLUXO.md §12), para o enunciado omega(C1000.9) <= 114, na forma incondicional se a fonte do teorema de erro retroativo da Cholesky em ponto flutuante for lida alem do abstract e cobrir a cota a priori usada nos 48438 nos theta, ou na forma condicional a esse teorema (afirmacao_condicional, como C-113) se a fonte nao for lida, com tipo_enunciado, estado_epistemico, rigor, modo_sustentacao e escopo justificados no rascunho.

## Instrucoes

ENTRADAS (referencie no bundle): research/labs/clique-maximo-espacos/arvore-c1000-2026-12-03.md (§2 a §5); research/labs/clique-maximo-espacos/fronteira.md; research/tarefas/T-320/outbox/resultado.md (§4 e a marca NAO LIDO); research/tarefas/T-320/outbox/codigo/ (cota-apriori-todos.js, reexecutar-cota.js, resumir-cota.js, conferencia-propria.js); research/tarefas/T-321/outbox/resultado.md; research/revisoes/RC-T-320-t-320-verificacao-independente-de-omega-c1000-9-114-sustenta.md; research/revisoes/RC-T-321-t-321-zero-de-busca-sustentado-so-como-zero-de-lista-control.md; research/evidencias/brain/C-113/evidencia.md; research/schemas/evidencia.schema.md; research/governanca/FLUXO.md §12; experimentos/theta-escala.js (choleskyOk). PASSOS: (1) tentar ler a fonte do teorema com marcador de leitura (AGENTS.md §2.11): Higham, Accuracy and Stability of Numerical Algorithms, Teorema 10.3 (e a nota de Cholesky), Demmel LAPACK Working Note 14 (1989), Higham 1990 (semi-definida); registre o que foi lido (abstract, secao, teorema) por afirmacao. Fonte paga ou nao extraivel e vao de literatura: registre por npm run research:oportunidade, adote a forma condicional e nao conclua alem disso. (2) Se lida, conferir que as hipoteses cobrem o caso (matriz simetrica, IEEE double com arredondamento ao mais proximo, a ordem de laco do choleskyOk) e refazer a cota da T-320 com o que a fonte prova, citando comando e saida. (3) Escrever outbox/evidencia.md com <N>, bloco de afirmacao, proveniencia, rigor R3 e modo_sustentacao justificados, e a ressalva da ausencia de precedente limitada ao zero de lista da T-321 (nao afirmar ausencia alem disso). Todo numero cita o comando que o produziu (AGENTS.md §2.4). NAO FACA: nao criar C-NNN nem pasta em research/evidencias/brain/ (so o integrador cria, apos conformidade); nao promover; nao rodar a arvore de novo nem alterar numero, escopo ou o enunciado 114 de T-320; nao afirmar originalidade; nao escrever em fontes-legadas/ nem em legacy/.
