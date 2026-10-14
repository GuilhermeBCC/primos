---
id: RC-T-252
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-252
ator: critico-T252-s1
severidade: menor
estado: resolvida
origem: T-252
criado_em: 2026-10-13T23:48:02-03:00
atualizado_em: 2026-10-13T23:50:27-03:00
---

# RC-T-252 — Conclusao de T-252 sobrevive; escopo e redacao: passou nao e evidencia para mu(v2), e o defeito vale tambem para T-249

## Contrato e execução

Promete: com sementes independentes (FIX, 1000 replicas) mu(v2)=0,00013099 fica abaixo do p95 tipo 7, e o desvio de media/sd do nulo de T-250 vem do esquema de semente. Medido e reproduzido por este critico (motor: node; scripts `a.js` em tmpdir; V lido de `cache9.bin`, 50847534 valores):

- p95 tipo 7 de out_nulo_9.txt: FIX 2.3299884e-4, LEG 8.558911e-5, MT 2.1922422e-4; replicas com mu > 0,00013099: FIX 189, LEG 8, MT 65 (identico a stats_t252.txt). IC bootstrap FIX recomputado com PRNG proprio, B=4000: [2.1782e-4 ; 2.5659e-4] (entrega: [2.178e-4 ; 2.566e-4]).
- rho(d) recomputado de V: d=1 0.360723, d=2 0.397571, d=3 0.401452, d=10 0.404080, d=100 0.405082, d=399 0.405403 (iguais ao RHO do out_nulo_9.txt onde coincidem); (E|V|)^2/E[V^2] = 0.405289 com E|V| 0.636603 e E V^2 0.999937.
- Mecanismo: reimplementei sm_next em BigInt; os bits da semente 7 sao os da semente 0 deslocados 7 passos, em 1000 de 1000 posicoes. A leitura do codigo (`sm_state=seed*G+12345`, `sm_next` soma G) esta correta.
- Pre-registro: sha256(LF) a75c7fa8... confere com o blob do commit 1ed4c663 (22:43:07), anterior ao nulo-t252.inc (22:43:14) e as saidas (23:44). A familia primaria FIX e o criterio estao nele; a escolha nao foi feita depois de ver os dados.

## Achados

1. [menor] Redacao causal acima do que a medida estabelece. "Quem decide o criterio de T-250 era o defeito de semente, nao mu(v2)" (§3) e o titulo "vinham de sementes de fluxo deslocado" estao sustentados para a media e o sd (controle LEG 40 de 40, mecanismo conferido). Para o criterio de T-250 o que a medida estabelece e: o p95 do nulo de T-250 era subestimado (LEG p95 8.559e-5 contra FIX 2.330e-4), e com o nulo corrigido a perna 1 nao dispara. Nao e "causa unica"; e suficiente. Menor conserto: escrever "o nulo de T-250 era viciado; com nulo correto o criterio nao dispara".
2. [menor] `passou` nao e evidencia a favor de mu(v2): rank 18,9 por cento (z=0.914) e indistinguivel do nulo; a entrega diz isso em §0 ("passou nao prova"), mas o titulo soa como reabilitacao. Menor conserto: nota de que a hipotese segue nao apoiada nem refutada.
3. [menor] §7 sugere que o defeito "vale para qualquer nulo com seed*constante"; so foi conferido em T-245, T-249, T-250 (busca por `seed*0x9E3779B97F4A7C15` em .inc/.cpp/.js, motor grep -rlE, sem controle positivo publicado na entrega). Fica como hipotese, o que a entrega ja diz.
4. Observacao (vira OP, nao parecer): o mesmo padrao esta em T-249, em execucao agora; registrado em OP-931.

## Explicação rival

Rival 1: a aproximacao rho ~ (E|V|)^2/E[V^2] e artefato do cache. Excluida: rho recomputado direto do V, 0.405289 contra 0.404803 medio. Rival 2: FIX tem seu proprio vies (fluxos sobrepostos). Excluida por MT independente (sd/sigma 0.9504, diferenca de media 2.2e-6) e por sobreposicao negligivel (inicios dispersos em 2^64). Rival 3: sd de LEG baixo por V especifico. Excluida: o mesmo V em FIX da 1.0144.

## O que não caiu

Reproducao 40 de 40 de T-250; p95/IC/ranks; pre-registro anterior a corrida; T-250 permanece `falhou` e a entrega nao o reescreve (§0, §3, §6). Propostas confirmadas por propor.js (T-253 criada; OP-931 aberta).

## Oportunidades

OP-931 (defeito, T-245/T-249/T-250). T-253 (reavaliar T-245 com FIX). Nenhum achado bloqueante.
