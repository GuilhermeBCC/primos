---
id: T-254
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-254
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: falha se alguma variante de T-249 que hoje fica fora do nulo (acima do p95 correlacionado) cair dentro do p95 tipo 7 de FIX com M>=1000, ou se, ao contrario, a estatistica ficar acima do p95 de FIX em escala onde T-249 a deu como dentro do nulo; a tarefa falha (nao reavalia nada) se a estatistica de T-249 nao puder ser reproduzida por seed 0 em 8 decimais
criado_em: 2026-10-14T03:57:26.889Z
atualizado_em: 2026-10-14T06:59:32.955Z
---

# T-254 — Reavaliar as variantes de T-249 contra o nulo FIX (sementes independentes)

## Objetivo

refazer o p95 tipo 7 e a posicao de cada estatistica candidata de T-249 usando a familia FIX de nulo-t252.inc com >=1000 replicas por escala e comparar com o p95 do nulo correlacionado que T-249 usou

## Instrucoes

Proposta pelo executor de T-253, confirmada por critico-T253-s1. Motivo declarado: o executor de T-253 recebeu a informacao de que T-249 usou o mesmo nulo de T-245 (nulo-main.inc com sm_state=seed*G+12345, replicas correlacionadas, OP-931); T-253 mediu que, a 10^7 e 10^8, o p95 correlacionado (M=40) de T-245 ficou ACIMA do p95 FIX (razao 1,1008 e 1,2512; stats comparacao.txt, compara-t253.js), isto e, o defeito de semente nao tem sinal fixo; nao se pode assumir que o p95 de T-249 erre para o lado conservador. T-249 nao foi lido nesta tarefa (fora do bundle, Exclusoes do manifesto): a proposta nao afirma nada sobre o conteudo de T-249. CRITERIO DE MORTE: falha se alguma variante de T-249 que hoje fica fora do nulo (acima do p95 correlacionado) cair dentro do p95 tipo 7 de FIX com M>=1000, ou se, ao contrario, a estatistica ficar acima do p95 de FIX em escala onde T-249 a deu como dentro do nulo; a tarefa falha (nao reavalia nada) se a estatistica de T-249 nao puder ser reproduzida por seed 0 em 8 decimais NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
