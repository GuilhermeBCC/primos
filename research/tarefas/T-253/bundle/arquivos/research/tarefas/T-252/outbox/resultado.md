---
id: RES-T-252
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-13
atualizado_em: 2026-10-14
tarefa_id: T-252
gerado_por: agente-cientifico
---

# RES-T-252 — nulo de 10^9 com 1000 replicas independentes: p95 tipo 7 = 2,330e-4 [IC 2,178e-4 ; 2,566e-4]; mu(v2)=0,00013099 fica no rank 18,9% (z=0,914), indistinguivel do nulo (hipotese nem apoiada nem refutada); a media e o sd anomalos de T-250 vinham de sementes de fluxo deslocado

## 0. Estado e rigor

- **Estado de execucao: `passou`** (criterio de morte pre-registrado nao disparou na familia primaria FIX; controle positivo reproduziu). Rigor R2. `passou` nao prova a hipotese: o rank de 18,9% (z=0,914) e indistinguivel do nulo, logo a hipotese fica nem apoiada nem refutada por esta medida; T-250 permanece `falhou` (criterio dele nao e reescrito).
- Pre-registro: `tabelas/preregistro.txt`, sha256 (LF) = `a75c7fa883ea0b7047127bcd0a0955359ac146ce68c44df4c97a1a2426205fc2` (comando: `tr -d '\r' < tabelas/preregistro.txt | sha256sum`; calculado antes da primeira compilacao e corrida; reconferido ao entregar, mesmo valor).
- Manifesto: os tres .cpp (T-211, T-239 com `origem_estado=falhou`, T-235) declarados em `manifesto-montagem.md` antes do primeiro build (OP-921). Os numeros abaixo vem de `tabelas/out_nulo_9.txt` por `node codigo/stats-t252.js tabelas/out_nulo_9.txt 0.00013099 <out_nulo_9 de T-250>` -> `tabelas/stats_t252.txt`.
- Instrumento: g++ 15.2.0 (MinGW-W64 ucrt), `-O3 -march=native -ffp-contract=off -std=c++17 -DMAXP_VAL=1000000000LL`; `nulo.cpp` sha256(LF) `40ab25d646b36e6a4a51ecc1c742e0ddb63d67ec4c7e7c55fb62367d5c34d901` (`tabelas/gera-copias.log`).

## 1. Controles

- Ground truth: `GT pi(1000000000)=50847534`; Hasse violado 0; zeros de v2 em p=1 mod 3: 3 (7, 13, 181) (out_nulo_9.txt).
- Controle positivo (criterio de morte, perna 2): seed 0 = `mu 0.00013099, theta_lin 0.8839`, igual ao logd_v2 de T-250. Passa.
- Controle da replicacao: LEG seeds 1..40 contra `out_nulo_9.txt` de T-250: **40 de 40 iguais em 8 decimais** (max |diff| 4.974e-9), ou seja o driver novo reproduz o nulo antigo.
- Calibracao a 10^7 (so piloto, `tabelas/out7.txt`): seed 0 = -0.00074189 / theta 1.0165, igual ao piloto de T-250.
- Ancoramento: a tabela de ground truth cobre a leitura de a_p (contagem de primos, Hasse, zeros); NAO exercita o sorteio de sinais, que so e conferido pelo controle LEG 40/40.

## 2. Resultados a 10^9 (stats_t252.txt)

| familia | n | media | sd | sd/sigma_prev | media/EP | p95 tipo 7 | IC95 bootstrap do p95 | replicas com mu > mu(v2) |
|---|---|---|---|---|---|---|---|---|
| LEG (semente de T-250, seeds 1..400) | 400 | -7.89e-5 | 1.059e-4 | 0.7551 | -14.91 (EP ingenuo) | 8.559e-5 | [6.78e-5 ; 1.053e-4] | 8 de 400 |
| **FIX (primaria), seeds 1..1000** | 1000 | 9.45e-7 | 1.4226e-4 | 1.0144 | 0.21 | **2.3300e-4** | **[2.178e-4 ; 2.566e-4]** | 189 de 1000 (18,9 por cento) |
| MT (mt19937_64), seeds 1..400 | 400 | -1.25e-6 | 1.333e-4 | 0.9504 | -0.19 | 2.192e-4 | [1.916e-4 ; 2.459e-4] | 65 de 400 |

sigma_previsto = 1.402333e-4 (E[a_p^2/p]=0.999937; saida do nulo). mu e S2/pi(X) (diferenca absoluta por primo). EP = sd/sqrt(n). Bootstrap: B=10000, percentil, xorshift64 semente 20261013.

Posicao de mu(v2)=0,00013099 na familia primaria: z=0,914, mu(v2)/sigma_previsto=0,934, abaixo do p95 e abaixo do limite superior do IC; |mu(v2)| abaixo do p95 de |mu| (2.768e-4). FIX x MT concordam (diff de medias 2.200e-6; razao de sd 1.0674).

## 3. Criterio de morte (aplicado como escrito)

- Perna 1 (mu(v2) > p95 de FIX): 0,00013099 < 0,000233 -> **nao dispara**.
- Perna 2 (controle positivo): reproduz -> nao dispara.
- Estado: `passou`. A previsao de pre-registro (p95 FIX ~1,645 sigma = 2,3e-4; rank ~17%) confirmou: 2,330e-4, rank 18,9%.
- Anomalia que decide o contraste com T-250: na familia LEG (a de T-250) mu(v2) fica acima do p95 (8,559e-5) e do limite superior do IC. O nulo de T-250 era viciado (p95 LEG 8,559e-5 contra p95 FIX 2,330e-4); com nulo correto o criterio nao dispara. O vicio de semente explica a media e o sd anomalos (controle LEG 40 de 40), nao se estende ao estimador mu. O criterio literal de T-250 continua `falhou`; esta tarefa nao o reescreve.

## 4. OP-929: origem da media e do sd

- H1 confirmada nas tres predicoes: (i) rho medio entre replicas LEG = 0.404803 (RHO_MEDIO_PARES_LEG, dentro de [0,35 ; 0,46]; rho(d) vai de 0.360723 em d=1 a 0.4053 em d=350); (ii) sd/sigma_prev de LEG 0.7551 contra sqrt(1-rho)=0.771490, diferenca 0,016 (<0,06); (iii) 40 de 40 identicos a T-250.
- Mecanismo (leitura confirmada por medida): `sm_state=seed*G+12345` e `sm_next` soma G, de modo que o estado do passo i da semente s depende so de s+i; as replicas sao o mesmo fluxo de bits deslocado e a covariancia entre s e s' e a soma de |V_i||V_{i+d}|. Como E|V|=0.636603 (saida), rho ~ (E|V|)^2/E[V^2] = 0,405.
- Media: a media de n replicas correlacionadas tem sd ~ sigma*sqrt(rho + (1-rho)/n) = ~0,64 sigma, nao sigma/sqrt(n). O "-3,9 EP" de RC-T-250 usava EP ingenuo; em unidades de sigma a media LEG-400 e -7.89e-5/1.402e-4 = -0,56 sigma (cerca de 0,9 desvio de uma media tao dispersa) [juizo aritmetico, dos valores da tabela]. Com sementes independentes: media 0,21 EP.
- Criterio de morte de OP-929 (aplicado a LEG-400, como escrito): media a menos de 2 EP de zero E sd a menos de 10% de sigma_prev. Medido -14.91 EP e 0.7551: **nao morre**; o desvio e real mas e da semente, nao do estimador. Em FIX (media 0.21 EP, sd 1.0144) o desvio some.

## 5. Custo e carga (OP-440)

Parede do lancador 3550.8 s (`tabelas/tempos_9.txt`); `Tempo total` impresso 3548.0 s, dos quais a_p de v2 3141.3 s; 400 LEG ~110 s (inclui o calculo de rho), 1000 FIX 231.2 s, 400 MT 65.6 s (de FIM_FAMILIA). CPU somada lida DURANTE a execucao: 2945.9 s aos ~3006 s de parede (`tabelas/carga_9.txt`; razao 0,98, processo monothread sem disputa visivel); a leitura final gravou 0 e `exit` vazio no tempos_9.txt (Refresh apos o fim falhou, mesmo defeito de T-250), entao a razao e a da ultima leitura em execucao, nao do total. Carga da maquina: LoadPercentage 85, 48, 44, 2, 20, 13 nas amostras de 10 min (a primeira "antes" veio vazia); memoria livre ~12 GB. T-249 em paralelo.

## 6. Limites

Um unico modelo nulo (sinais independentes, |a_p| preservado); v2 inteiro, nao ablacao da guarda (OP-925); um unico X; `passou` nao promove claim nem retrata C-012/C-013; o p95 de FIX com M=1000 resolve ate p99,9 mas o criterio e unilateral p95. A conclusao "o defeito da semente explica o desvio" cobre este driver; nao reaudita T-245 (proposta feita).

## 7. Transferencia

Sim, em estrutura: replicas geradas com semente = deslocamento do mesmo fluxo de contador (state=f(seed)+i*G) sao dependentes quando o consumo ultrapassa a distancia entre sementes. Frentes candidatas: qualquer nulo/Monte Carlo do repositorio que use splitmix64 com seed*constante (custo de testar: um grep pelo padrao `seed*0x9E37` e uma replica com mistura; minutos). Risco de falsa analogia: so vale quando o consumo por replica e >= a diferenca entre sementes e o gerador e de contador; a dependencia so aparece onde |a_p|-pesos se correlacionam. Gera hipotese, nao prova.
