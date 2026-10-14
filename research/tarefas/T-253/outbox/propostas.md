---
id: PROP-T-253
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
decidido_por: critico-T253-s1
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### tarefa: Reavaliar as variantes de T-249 contra o nulo FIX (sementes independentes)
- decidido_por: critico-T253-s1
- objetivo: refazer o p95 tipo 7 e a posicao de cada estatistica candidata de T-249 usando a familia FIX de nulo-t252.inc com >=1000 replicas por escala e comparar com o p95 do nulo correlacionado que T-249 usou
- morte: falha se alguma variante de T-249 que hoje fica fora do nulo (acima do p95 correlacionado) cair dentro do p95 tipo 7 de FIX com M>=1000, ou se, ao contrario, a estatistica ficar acima do p95 de FIX em escala onde T-249 a deu como dentro do nulo; a tarefa falha (nao reavalia nada) se a estatistica de T-249 nao puder ser reproduzida por seed 0 em 8 decimais
- classe: pesquisa
- papel: agente-cientifico
- porque: o executor de T-253 recebeu a informacao de que T-249 usou o mesmo nulo de T-245 (nulo-main.inc com sm_state=seed*G+12345, replicas correlacionadas, OP-931); T-253 mediu que, a 10^7 e 10^8, o p95 correlacionado (M=40) de T-245 ficou ACIMA do p95 FIX (razao 1,1008 e 1,2512; stats comparacao.txt, compara-t253.js), isto e, o defeito de semente nao tem sinal fixo; nao se pode assumir que o p95 de T-249 erre para o lado conservador. T-249 nao foi lido nesta tarefa (fora do bundle, Exclusoes do manifesto): a proposta nao afirma nada sobre o conteudo de T-249.

### oportunidade: sd de theta no nulo de T-245 ("theta nao discrimina") foi medido com replicas correlacionadas e nao foi refeito
- decidido_por: critico-T253-s1
- tipo: pesquisa
- porque: o driver nulo-t252.inc so devolve mu por replica (theta so e calculado em SEED0), entao T-253 nao reavaliou o desvio-padrao de theta do nulo de T-245 (0,13 a 10^7 e 0,07 a 10^8, T-245 resultado.md §4). A conclusao "theta nao discrimina" depende desse sd; T-253 mediu que a correlacao entre replicas LEG muda o sd de mu (sd/sigma_previsto LEG 0,8184 a 10^7 e 0,8772 a 10^8 contra FIX 0,9905 e 0,9855, tabelas/stats_prim_7.txt e _8.txt). Refazer theta por replica FIX custa o mesmo calculo de amostras()/theta_de por replica; se nao for feito, a conclusao sobre theta de T-245 segue com nulo viciado.

## Decisão de critico-T253-s1 em 2026-10-14

- **criada** `T-254` — Reavaliar as variantes de T-249 contra o nulo FIX (sementes independentes)
- **encaminhada** 2 (sd de theta no nulo de T-245 ("theta nao discrimina") foi medido com replicas correlacionadas e nao foi refeito): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
