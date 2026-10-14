---
id: RES-T-253
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
tarefa_id: T-253
gerado_por: agente-cientifico
---

# RES-T-253 — com sementes independentes (FIX, M=1000), mu(v2) fica abaixo do p95 nas tres escalas (ranks 26,1 / 73,4 / 39,2 por cento); a predicao "p95 de T-245 dentro do IC de FIX" falhou como escrita (p95 de T-245 acima do IC FIX a 10^7 e 10^8; isso nao demonstra vies do nulo correlacionado), e nenhuma conclusao de T-245 sobre a posicao de mu(v2) muda de sentido

## 0. Estado e rigor

- **Estado de execucao: `passou`** (criterio de morte pre-registrado nao disparou nas tres escalas; controles ok). Rigor R2. `passou` nao prova a hipotese sobre mu(v2): a posicao e indistinguivel do nulo (ranks abaixo), logo nem apoiada nem refutada por esta medida; nao promove claim nem retrata C-012/C-013.
- Pre-registro: `tabelas/preregistro.txt`, sha256 (LF) = `6ccb7e82be720fdda750c1f111eee84c6ca788a19659dded3a35ceaa264f9f30` (comando: `tr -d '\r' < tabelas/preregistro.txt | sha256sum`; calculado antes da primeira compilacao e corrida; reconferido ao entregar). O arquivo recebeu uma unica edicao ANTES de qualquer build (marcador `[juizo]` numa predicao aritmetica); o hash acima e o da versao final, congelada antes do build.
- Manifesto: os tres .cpp (T-211, T-239 com `origem_estado=falhou`, T-235) declarados em `manifesto-montagem.md` antes do primeiro build (OP-921); `find bundle -name '*.cpp'` -> 3 arquivos; `totalBytes` 667521 < 1000000. `montar-contexto.js refresh` foi usado uma vez, para 4 arquivos .txt cujo hash do manifesto era de bytes CRLF e o da ferramenta e de texto LF-normalizado (conferido: sha256 do texto LF-normalizado de `T-245/outbox/tabelas/out_nulo_7.txt` por `node -e` = `225b3497...`, o valor que a ferramenta passou a exigir); nenhum conteudo mudou.
- Instrumento: g++ 15.2.0 (MinGW-W64 ucrt), `-O3 -march=native -ffp-contract=off -std=c++17 -DMAXP_VAL=<10^k>LL`; `nulo.cpp` sha256(LF) `40ab25d646b36e6a4a51ecc1c742e0ddb63d67ec4c7e7c55fb62367d5c34d901`, **identico** ao de T-252 (`tabelas/gera-copias.log`; codigo de T-252 usado verbatim: `gera-copias-t252.js` 4cbb91b5..., `nulo-t252.inc` ffcd6491..., `stats-t252.js` 2f67d150...).
- Comando por escala: `nulo_k.exe cache_k.bin 40 10000 1000` (LEG 40, FIX 10000, MT 1000), lancado por `codigo/roda-t253.ps1`; estatistica por `node stats-t252.js` sobre `tabelas/out_nulo_k.txt` (primaria: FIX seeds 1..1000, filtro awk `/^FIX /{if($2<=1000)print;next}{print}`) -> `tabelas/stats_prim_k.txt`; secundaria (FIX 1..10000) -> `tabelas/stats_sec_k.txt`; comparacao com T-245 por `node codigo/compara-t253.js tabelas ../T-245/outbox/tabelas/stats.txt` -> `tabelas/comparacao.txt`.

## 1. Controles (todos passaram)

- Ground truth no output (`tabelas/out_nulo_k.txt`): `GT pi(1000000)=78498`, `GT pi(10000000)=664579`, `GT pi(100000000)=5761455`; Hasse violado 0 nas tres; zeros de v2 em p=1 mod 3: 3 (7 13 181) nas tres.
- Controle positivo (SEED0, sinais reais): 10^6 `0.00241328`, 10^7 `-0.00074189`, 10^8 `0.00013127` — iguais aos mu(v2) de T-245 (referencia pre-registrada) em 8 decimais.
- Controle da replicacao: LEG seeds 1..40 contra `SEED 1..40` de `T-245/outbox/tabelas/out_nulo_7.txt` e `_8.txt`: **40 de 40 iguais em 8 decimais** nas duas escalas (max |diff| 4.778e-9 e 4.980e-9; linha `CONTROLE LEG` de stats_prim_7.txt e stats_prim_8.txt). O driver reproduz o nulo de T-245. A 10^6 nao ha referencia: T-245 nao tem nulo a 10^6 (so existem `out_nulo_7.txt` e `out_nulo_8.txt` em T-245/outbox/tabelas, conferido por `ls | grep nulo`, contagem 2), entao o controle de replicacao e vazio ali.
- rho medio entre replicas LEG (saida do driver): 0.399126 (10^6), 0.400511 (10^7), 0.401249 (10^8), em linha com 0.404803 de T-252 a 10^9.
- Ancoramento: GT cobre a leitura de a_p (contagem de primos, Hasse, zeros) e SEED0 cobre mu e theta de v2; **nao exercitam o sorteio de sinais**, coberto so pelo controle LEG 40/40 (10^7 e 10^8). Uma perturbacao do sorteio de sinais moveria os p95 sem mexer em GT nem em SEED0.

## 2. Resultados (fonte: tabelas/stats_prim_k.txt e stats_sec_k.txt; M=1000 primaria)

| X | sigma_previsto | FIX n | media | sd/sigma_prev | media/EP | p95 tipo 7 | IC95 bootstrap do p95 | mu(v2) | mu(v2)>p95 | replicas com mu>mu(v2) | z |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 10^6 | 3.564681e-3 | 1000 | 1.21880e-4 | 0.9541 | 1.08 | **5.59929e-3** | [5.1503e-3 ; 6.0251e-3] | 0.00241328 | falso | 261 de 1000 (26.10 por cento) | 0.674 |
| 10^7 | 1.225880e-3 | 1000 | 5.31872e-5 | 0.9905 | 1.37 | **2.06718e-3** | [1.8979e-3 ; 2.2457e-3] | -0.00074189 | falso | 734 de 1000 (73.40 por cento) | -0.655 |
| 10^8 | 4.165445e-4 | 1000 | 1.16983e-6 | 0.9855 | 0.09 | **6.66908e-4** | [6.2651e-4 ; 7.3263e-4] | 0.00013127 | falso | 392 de 1000 (39.20 por cento) | 0.317 |

(mu = S2/pi(X), diferenca absoluta por primo; media/EP usa EP = sigma_previsto/sqrt(n). MT, robustez de gerador: sd/sigma_prev 1.0513, 1.0032, 1.0310 e p95 5.86475e-3, 1.91707e-3, 7.03553e-4 nas tres escalas.)

Secundaria, FIX seeds 1..10000 (so aperta o intervalo; nao e a base do criterio): p95 5.84625e-3 [5.6797e-3 ; 5.9790e-3] (10^6), 2.04320e-3 [1.9918e-3 ; 2.0881e-3] (10^7), 6.99617e-4 [6.7960e-4 ; 7.2109e-4] (10^8); ranks 25.34, 73.34 e 36.86 por cento.

**Posicao de mu(v2)**: abaixo do p95 e do limite superior do IC nas tres escalas; `|mu(v2)|` abaixo do p95 de `|mu|` nas tres (campo `|mu_v2| > p95_abs: false` em stats_prim_k.txt). Ranks e z indistinguiveis do nulo.

## 3. Criterio de morte (aplicado como escrito)

Falha se mu(v2) > p95 tipo 7 de FIX, M>=1000, em alguma escala. 10^6: 0.00241328 < 5.59929e-3; 10^7: -0.00074189 < 2.06718e-3; 10^8: 0.00013127 < 6.66908e-4. **Nao dispara** nas tres. Estado: `passou`.

Predicoes do pre-registro: p95 FIX dentro de 5 por cento de 1,645*sigma_previsto — 10^6: 5.59929e-3 contra 5.8634e-3 (-4,5 por cento, na borda), 10^7: +2,5 por cento, 10^8: -2,7 por cento [aritmetica sobre o campo `p95_normal_prev` de stats_prim_k.txt, juizo]; ranks previstos ~25 / ~73 / ~38 por cento, medidos 26,1 / 73,4 / 39,2. Hipotese de nulo (media dentro de 2 EP e sd/sigma_previsto em 0.95-1.05): satisfeita na primaria (sd/sigma_prev 0.9541, 0.9905, 0.9855; |media/EP| <= 1.37); na secundaria a 10^6 media/EP = 1.97, sob o limite por 0.03.

**Predicao refutada como foi escrita.** O pre-registro previa que o p95 de T-245 cairia DENTRO do IC95 bootstrap do p95 FIX. Nao caiu nas duas escalas comparaveis (secao 4). A refutacao e da predicao, nao demonstra vies: ver ressalva da secao 4.

## 4. Comparacao com o nulo correlacionado de T-245 (tabelas/comparacao.txt)

| X | p95 T-245 (LEG, M=40) | p95 FIX (M=1000) | IC95 FIX | razao T-245/FIX | T-245 dentro do IC |
|---|---|---|---|---|---|
| 10^6 | nao existe (T-245 sem nulo a 10^6) | 5.59929e-3 | [5.1503e-3 ; 6.0251e-3] | — | — |
| 10^7 | 2.27564e-3 | 2.06718e-3 | [1.8979e-3 ; 2.2457e-3] | 1.1008 | falso |
| 10^8 | 8.34463e-4 | 6.66908e-4 | [6.2651e-4 ; 7.3263e-4] | 1.2512 | falso |

(p95 de T-245 lido de `T-245/outbox/tabelas/stats.txt` por `compara-t253.js`; o LEG recalculado aqui sobre as mesmas 40 sementes da 8.34466e-4 a 10^8, diferenca na ordem dos 8 decimais impressos.)

Direcao do desvio: a 10^9 (T-252, nao rerrodado aqui) o p95 correlacionado ficou ABAIXO do FIX (8.559e-5 contra 2.330e-4, RES-T-252 §2); a 10^7 e 10^8 (mesmas 40 sementes de T-245) ficou ACIMA. A direcao do desvio diferiu entre escalas.

**Ressalva.** Comparar o IC95 de um p95 com M=1000 contra um p95 pontual com M=40 nao demonstra vies: o IC do proprio LEG (M=40) contem o p95 FIX a 10^8 ([6.3963e-4 ; 1.1013e-3] contem 6.66908e-4) e quase o contem a 10^7 (limite inferior 2.1479e-3 contra FIX 2.06718e-3; stats_prim_7.txt e _8.txt). O que fica estabelecido e que o p95 de M=40 nao cai no IC de M=1000, nao que o nulo correlacionado seja enviesado nesse sentido. Medido: LEG tem media deslocada (media/EP_prev 5.78 a 10^7 e 3.76 a 10^8, contra FIX 1.37 e 0.09; stats_prim_k.txt). **A direcao (p95 correlacionado maior que o FIX a 10^7 e 10^8) e medida; o mecanismo (media deslocada somada ao ruido de M=40 na interpolacao do tipo 7) e leitura, nao testado.**

## 5. Alguma conclusao de T-245 muda?

Conclusoes de T-245 que dependem do nulo de mu, conferidas contra FIX:

1. **"mu(v2) < p95 a 10^7 e 10^8; criterio de morte nao dispara"** — NAO muda: o p95 FIX e menor que o de T-245 e mu(v2) continua abaixo (10^7: -0.00074189 < 2.06718e-3; 10^8: 0.00013127 < 6.66908e-4). A conclusao passa a valer tambem a 10^6, onde T-245 nao tinha nulo (0.00241328 < 5.59929e-3).
2. **z de mu(v2) = -1.86 (10^7) e -0.32 (10^8), T-245 §4** — **muda de valor**: com FIX, z = -0.655 e **+0.317** (o sinal a 10^8 inverte). Origem: media e sd do nulo correlacionado estavam deslocados/comprimidos (LEG: media 1.12029e-3 e sd 1.00322e-3 a 10^7; media 2.47908e-4 a 10^8); com FIX a media e ~0 (5.3e-5 e 1.2e-6). O z de T-245 media a distancia a uma media deslocada, nao ao zero. Nao altera a leitura "dentro do nulo".
3. **"<mu> do nulo positivo e nao nulo a 10^7 (1,1 sigma); compativel com flutuacao", T-245 §4** — **a explicacao era incompleta**: com replicas independentes a media a 10^7 e 5.31872e-5 (1.37 EP); o desvio de T-245 acompanha a correlacao entre replicas LEG (T-252 mediu o mecanismo), nao flutuacao de 40 replicas independentes. Nao foi testado como vies, e continua assim.
4. **"mu(original) ~0.126 fica a ~100+ sigma do nulo"** — NAO muda: 0.12569862 / 1.225880e-3 = 102.5 a 10^7 e 0.12655748 / 4.165445e-4 = 303.8 a 10^8 [juizo, divisao a mao com valores de T-245 §4 e de stats_prim_k.txt].
5. **"theta nao discrimina" (sd de theta no nulo)** — **NAO reavaliada**: `replica()` so devolve mu; theta so e calculado em SEED0. A conclusao de T-245 fica com o nulo antigo e foi registrada como oportunidade (propostas.md).

Resumo: nenhuma conclusao de T-245 sobre a posicao de mu(v2) em relacao ao nulo muda de sentido; mudam os numeros auxiliares (p95, z, media do nulo) e a explicacao da media deslocada.

## 6. Anomalias (§7 do papel)

- **Predicao do p95 de T-245 dentro do IC FIX: refutada como foi escrita** (secao 4; nao demonstra vies, pois o IC do LEG M=40 contem o p95 FIX a 10^8 e quase a 10^7). Esperado: dentro, com ate ~20 por cento de desvio. Observado: +10,08 por cento (10^7) e +25,12 por cento (10^8) e fora do IC. O controle LEG 40/40 mostra que o driver reproduz o nulo de T-245 nos 8 decimais impressos, logo nao ha erro de implementacao do driver; a diferenca vem do conjunto de replicas. Ressalva: o p95 de M=40 e muito ruidoso (IC LEG a 10^8 de 6.3963e-4 a 1.1013e-3), entao a diferenca nao e atribuivel a vies com esta medida.
- **FIX x MT a 10^6**: razao de sd 0.9076 (M=1000 contra M=1000; stats_prim_6.txt) e sd/sigma_prev de MT 1.0513, fora da faixa 0.95-1.05 por 0.0013; com FIX M=10000 a razao FIX x MT e 0.9389 (stats_sec_6.txt). Com M=1000 o erro-padrao relativo do sd e ~2,2 por cento por familia [juizo, 1/sqrt(2(n-1))], logo 0.9076 fica a ~2,9 EP de 1 e o MT a ~2,3 EP de 1,0. Sem explicacao testada; a familia primaria (FIX) esta dentro da faixa e MT e so robustez. A 10^7 e 10^8 as razoes sao 0.9874 e 0.9560. Registrado, nao investigado.
- **Ancoramento do sorteio de sinais a 10^6**: sem referencia de T-245 (secao 1).

## 7. Custo e carga (OP-440)

Tres processos monothread em paralelo na mesma maquina (12 nucleos: `nproc`), lancados juntos. Carga antes: `LoadPercentage=23`, memoria livre 12172980 KB (`tabelas/carga_k.txt`). Parede do lancador (`tabelas/tempos_k.txt`): 11.2 s (10^6), 72.5 s (10^7), 623.8 s (10^8). `Tempo total` impresso pelo driver: 617.0 s a 10^8, dos quais a_p de v2 307.9 s (`APV2 tempo_s`); LEG 40 termina em 309.4 s, FIX 10000 em 597.3 s, MT 1000 em 617.0 s. `APV2 tempo_s`: 2.4 s (10^6), 28.1 s (10^7). CPU somada lida DURANTE a execucao: 10^8, 576.5 s aos 613.8 s de parede (razao 0.939, `carga_8.txt`); 10^7, 57.2 s aos ~62 s (razao ~0.92, `carga_7.txt`). A leitura final gravou `cpu_s=0` e `exit` vazio em `tempos_k.txt` (Refresh depois do fim falhou, mesmo defeito de T-250/T-252): a razao e a da ultima leitura em execucao, nao do total. LoadPercentage amostrado durante a corrida de 10^8 oscilou de 2 a 71. Parede de uma sessao so; nao e denominador de custo para outra tarefa.

## 8. Limites

Um unico modelo nulo (sinais independentes, |a_p| preservado); v2 inteiro, nao ablacao da guarda (OP-925); mu(original) nao foi re-medido (valores de T-245 citados); theta nao reavaliado; M=1000 resolve o p95 com IC bootstrap de largura de 15 a 17 por cento do p95 (tabela da secao 2, largura/p95) e a secundaria M=10000 aperta para 5 a 6 por cento [juizo, aritmetica sobre os ICs impressos]; criterio unilateral em p95; um unico X por escala. A comparacao com T-245 a 10^6 e impossivel (sem nulo la). T-249 nao foi lido nem reavaliado (fora do escopo, proposta feita). `passou` nao promove claim. A ancora do pre-registro e so interna: o hash e fixado pelo proprio resultado.md, entao "antes do build" nao e verificavel por terceiros.

## 9. Transferencia

Sim, em estrutura (hipotese, nao prova): quando um p95 sai de poucas replicas (M=40) de um gerador cujas replicas sao deslocamentos do mesmo fluxo, a direcao do desvio diferiu entre escalas (aqui acima do FIX a 10^7 e 10^8, abaixo a 10^9, ponto de T-252 nao rerrodado), e a correcao nao pode ser inferida pelo sinal. Frente candidata: T-249 e T-250 (mesmo driver); custo de testar: a_p de v2 uma vez por escala mais replicas de ms a segundos (aqui 623.8 s a 10^8 incluindo 10000 replicas FIX). Risco de falsa analogia: o sinal depende de M, da escala e da estatistica lida (p95 contra media); nao se generaliza a outras estatisticas sem medir.
