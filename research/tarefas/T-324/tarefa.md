---
id: T-324
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-324
estado_operacional: resultado_entregue
papel: agente-cientifico
lab: clique-maximo-espacos
classe: pesquisa
prioridade: 3
criterio_de_morte: A tarefa falha se ocorrer qualquer uma destas: (1) a reexecucao de cholesky-ieee-cota.js nao reproduzir folga/B >= 1 em algum dos niveis a=112 e a=113, ou algum controle de (E) acusar resultado fora do esperado; (2) em algum caso do teste exato do passo 3, choleskyOk devolver true e lambda_min(A~) < -B; (3) um passo da secao 3 do rascunho nao se deixar refazer, isto e, o executor exibir um passo cuja desigualdade escrita e falsa. Fonte primaria inacessivel nao e gatilho de morte desta tarefa: registra-se como vao de literatura. Escopo: este criterio mede a verificacao da rota IEEE; nao e o criterio de morte de OP-1066, que mede a leitura de Higham, e nao foi herdado verbatim.
criado_em: 2026-12-08T15:25:28.054Z
atualizado_em: 2026-12-08T15:49:57.764Z
---

# T-324 — OP-1066: conferir a prova propria de que a Cholesky IEEE do lab certifica sem H1 (rota IEEE) e ler as fontes abertas do teorema de erro retroativo

## Objetivo

Decidir se a prova do rascunho research/labs/clique-maximo-espacos/cholesky-ieee-sem-higham-2026-12-07.md (secoes 2 e 3) sustenta que choleskyOk=true implica lambda_min(A~) >= -B com B explicito, sem A definida positiva a priori, e se a folga contra B nos niveis a=112 e a=113 de C1000.9 se reproduz; e, onde a fonte for acessivel, comparar com o enunciado de Higham 10.3/10.7, Demmel LAWN 14, Rump-Jeannerod 2014 e Rump 2006.

## Instrucoes

ORIGEM: OP-1066 (aceita pelo planejador sub-plan-p em 2026-12-08). Delta servido: research/labs/clique-maximo-espacos/fronteira.md secao 4, marco 2 (omega(C1000.9) <= 114 certificado, prazo 2027-01-31); a tarefa so tira a condicao H1 do dossie C-114, nao move numero novo. ENTRADAS (referencie no bundle): research/labs/clique-maximo-espacos/cholesky-ieee-sem-higham-2026-12-07.md; research/labs/clique-maximo-espacos/experimentos/cholesky-ieee-cota.js; research/labs/clique-maximo-espacos/experimentos/theta-escala.js (choleskyOk, l. 135-142; tetoTheta); research/labs/clique-maximo-espacos/experimentos/arvore-c1000/ (cholesky-ieee-cota.saida.txt, rodada-alvo115.tsv); OP-1066 e OP-1065. PASSOS: (1) reexecutar cholesky-ieee-cota.js e citar comando, versao do Node, saida e sha256; (2) refazer a prova da secao 3 passo a passo, cada passo escrito, e apontar o primeiro passo que nao fecha, se houver; (3) teste independente de refutacao: em matrizes simetricas pequenas e adversariais (inclusive quase singulares e com escalas extremas) gerar casos em que choleskyOk devolve true e conferir em racional exato (BigInt) que lambda_min(A~) >= -B; declarar quantos casos e a semente; (4) conferir os controles de (E) (Math.sqrt e ausencia de contracao FMA) e declarar o que a amostra nao cobre; (5) tentar abrir por rota extraivel Demmel LAWN 14, Rump-Jeannerod 2014 (SIMAX) e Rump 2006; cada fonte com marcador de leitura (AGENTS.md 2.11); fonte nao aberta e vao de literatura, registre e nao conclua nada que dependa dela; (6) escrever outbox/resultado.md separando definicao, proposicao, prova, evidencia e o que segue condicional (hipotese E: o Node cumpre a ECMA-262). NAO FACA: nao emendar C-114 nem criar C-NNN, nao escrever em research/evidencias/ (isso e do integrador pelo rito da FLUXO secao 12); nao editar o rascunho do lab (so ler; achados vao no outbox); nao afirmar originalidade (AGENTS.md 2.12); nao chamar a proposicao de teorema nem declarar a prova correta (o merito e do revisor-critico); nao afirmar ausencia em fonte sem ter lido o corpo. Todo numero cita o comando que o produziu (AGENTS.md 2.4). Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu e o limite do que afirma, com a conta rederivada e os casos exatos regeneraveis.
