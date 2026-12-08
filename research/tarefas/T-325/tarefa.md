---
id: T-325
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-325
estado_operacional: resultado_entregue
papel: agente-cientifico
lab: clique-maximo-espacos
classe: pesquisa
prioridade: 3
criterio_de_morte: A tarefa falha se ocorrer qualquer uma destas: (1) em algum no da amostra declarada, a reexecucao no ambiente da epoca devolver certificado false ou Cholesky refeita false (gatilho observavel apenas; a interpretacao causal fica na leitura da entrega); (2) a cota B recalculada sobre o m e o a reais do TSV nao der folga/B >= 1 em algum nivel (a=112 ou a=113); (3) o revisor-critico refutar um passo da Proposicao ou da substituicao de H1 por (E) mais proveniencia. Escopo: mede a emenda de C-114, nao a leitura de Higham (OP-1066, sem_desfecho) nem a prova de T-324; nao herda verbatim o criterio da OP. Tempo, se medido, e tempo de parede com maquina quiescente declarada.
criado_em: 2026-12-08T16:05:06.726Z
atualizado_em: 2026-12-08T20:50:40.395Z
---

# T-325 — OP-1076: rascunho da emenda de C-114 trocando H1 por (E) e proveniencia do true, com reexecucao de choleskyOk em nos reais

## Objetivo

Decidir, por reexecucao de choleskyOk em nos theta reais de rodada-alvo115.tsv e por releitura da Proposicao, se o dossie C-114 pode trocar H1 (teorema de Higham, fonte primaria nao lida) por (E) conformidade do Node a ECMA-262 mais a proveniencia do true de cada no, e entregar o rascunho da emenda de C-114 (outbox/evidencia-emenda.md), sem alterar o enunciado omega(C1000.9) <= 114.

## Instrucoes

ORIGEM: OP-1076 (origem T-324 concluida, RC-T-324 achado 1 maior, e pedido do Guilherme em chat 2026-12-07). Delta servido: research/labs/clique-maximo-espacos/fronteira.md secao 4, marco 2 (omega(C1000.9) <= 114 certificado, prazo 2027-01-31); a tarefa nao move numero, so troca a condicao H1 por condicoes conferiveis. ENTRADAS (referencie no bundle): research/evidencias/brain/C-114/evidencia.md; research/labs/clique-maximo-espacos/cholesky-ieee-sem-higham-2026-12-07.md; research/tarefas/T-324/outbox/resultado.md e outbox/codigo/; research/revisoes/RC-T-324-a-prova-resiste-e-a-cota-folga-1e4-mas-a-ponte-entre-os-nos-.md; research/labs/clique-maximo-espacos/experimentos/arvore-c1000-reexecutar.js, theta-escala.js, arvore-c1000/rodada-alvo115.tsv e seu .meta.md; research/tarefas/T-322/outbox/ (molde de rascunho); research/schemas/evidencia.schema.md; FLUXO.md secao 12. PASSOS: (1) ANTES de rodar, declarar no outbox a semente e o script que sorteia a amostra; amostra de no minimo 40 nos theta reais, estratificada: pelo menos 15 do nivel a=113, pelo menos 5 das 96 primeiras linhas do TSV (epoca do codigo denso, ambiente DENSO=1 REORT=2 JACOBI=1 ITMAX=1500 conforme o cabecalho de arvore-c1000-reexecutar.js), os 2 nos de maior m de cada nivel, e o restante sorteado; declarar quantos coincidem com os 72 nos ja reexecutados em C-114 (nao exigir disjuncao, so declarar). (2) Para cada no: node arvore-c1000-reexecutar.js <chave> no ambiente da epoca; registrar certificado, Cholesky refeita, lambda e iteracoes contra o TSV, versao do Node, CPU e sha256 do script e do TSV. Declarar o numero de nos cuja epoca de codigo nao esta no git (RC-T-324 achado 1(i)) e nao afirmar identidade de codigo para eles. (3) Refazer a conta de B sobre o m e o a reais do TSV (nao o sintetico) e citar o comando; folga/B ja foi medida por RC-T-324 e nao e gatilho de morte. (4) Redigir outbox/evidencia-emenda.md: dossie completo de C-114 com <N> = 114, H1 substituida por (E) e pela condicao de proveniencia do true, com a Proposicao escrita com a hipotese A-til finita explicita (RC-T-324 achado 2: choleskyOk([+Inf]) devolve true), H2/H3 inalteradas, e o campo tipo_mudanca proposto. Classificacao (tipo_enunciado, estado_epistemico, rigor) e proposta com justificativa, nao decidida; a emenda declara o que a amostra nao cobre (a amostra nao e taxa). (5) Registrar em outbox/resultado.md o que foi medido, o que nao foi e o limite do que se afirma. Todo numero cita o comando que o produziu (AGENTS.md 2.4). NAO FACA: nao escrever em research/evidencias/ nem editar C-114 (a emenda e do integrador pelo rito da FLUXO secao 12, apos parecer); nao criar C-NNN; nao editar o rascunho do lab; nao rodar a arvore inteira nem alterar numero, escopo ou o enunciado 114; nao afirmar que a Proposicao e teorema nem que a prova esta correta (merito e do revisor-critico); nao afirmar originalidade (AGENTS.md 2.12); nao escolher a amostra depois de ver resultado; nao concluir H1 lido nem ausente de fonte nao aberta (AGENTS.md 2.11); nao escrever em fontes-legadas/ nem legacy/. Criterio de aceitacao: outbox com a amostra declarada antes, uma linha por no reexecutado com comando e saida, a emenda redigida com H1 substituida e cada condicao restante nomeada e classificada como conferida por reexecucao, por leitura ou nao conferida.
