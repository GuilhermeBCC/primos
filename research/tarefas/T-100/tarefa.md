---
id: T-100
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-100
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: falha se o speedup medido ficar abaixo de 2x com 12 processos (o custo sequencial da recorrencia aditiva de Pascal domina e a alavanca do bundle de T-068 secao 4.1 nao existe na pratica), e falha tambem se qualquer rodada paralela devolver T diferente do T serial 150 070 250, caso em que o resultado e o T divergente e o numero de processos que o produziu
criado_em: 2026-08-21T22:33:39.785Z
atualizado_em: 2026-09-09T19:33:11.084Z
---

# T-100 — medir o ganho real do paralelismo por linha no nivel A, que o proprio acervo registra como nunca medido

## Objetivo

o speedup de parede do nivel A ao distribuir a extracao de v_p das n+1 entradas de uma linha ja montada entre 12 processos, em p=11 m=4, e de pelo menos 2x contra a rodada serial de 362,057 s medida em T-068, mantendo T identico

## Instrucoes

Proposta pelo executor de T-068, confirmada por agente-2. Motivo declarado: RES-T-067 secao 10.3 registra que o paralelismo por linha "e real e daria no maximo 12x nesta maquina" e que nunca foi medido, o nivel A rodou em 1 thread nas tres entregas (T-065, T-067 e T-068), e T-068 declarou no pre-registro que deixava essa alavanca de fora para nao fazer as duas leituras do braco 2 divergirem — a afirmacao de 12x segue sendo a unica linha do acervo sobre custo paralelo do nivel A e segue sem lastro medido CRITERIO DE MORTE: falha se o speedup medido ficar abaixo de 2x com 12 processos (o custo sequencial da recorrencia aditiva de Pascal domina e a alavanca do bundle de T-068 secao 4.1 nao existe na pratica), e falha tambem se qualquer rodada paralela devolver T diferente do T serial 150 070 250, caso em que o resultado e o T divergente e o numero de processos que o produziu NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
