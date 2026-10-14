---
id: RES-T-259
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
tarefa_id: T-259
gerado_por: agente-cientifico
---

# RES-T-259 — os seis theta do psiE ORIGINAL (S1, psi_E, S3 a 10^7 e 10^8) ficam fora de [p2,5;p97,5] do nulo de sinais sorteados com |a_p| do original (FIX, M=2000); o criterio de morte nao dispara

## 0. Estado e rigor

- **Estado de execucao: `passou`**, rigor **R2**. `passou` = a execucao satisfez o criterio pre-registrado (controle positivo reproduz T-248; criterio avaliado como escrito). Nao prova hipotese, nao promove claim e **nao afirma nada sobre GRH**.
- **Criterio de morte** (front matter de `T-259`): a leitura "o theta 1,500 publicado e efeito de a_p com sinal/magnitude defeituosos, nao de soma de media zero" seria abandonada se theta_psiE do original a 10^8 (1.5001) caisse dentro de [p2,5;p97,5] do nulo FIX. Medido: theta_psiE orig 10^8 = 1.5001; [p2,5;p97,5] do nulo = [0.8403;1.2395]; 0 de 2000 replicas do nulo >= 1.5001 (`tabelas/stats_t259.txt`, linhas `FIX 10^8 theta_psiE` e `CRITERIO DE MORTE`). **Nao dispara.**
- Linguagem: os theta do original sao **incompativeis com o nulo de sinais independentes e simetricos com |a_p| do original**. Isso e afirmacao sobre esse nulo e esse criterio; ver limites (§6): o nulo nao separa censura de erro de sinal de erro de magnitude.
- Pre-registro: `tabelas/preregistro.txt`, sha256 (LF) = `435eac5a6de76909a64b2457eb3b789b3dc1327a3fd5ed34e3790b57df46212f` (`tr -d '\r' < preregistro.txt | sha256sum`), gravado em `tabelas/congelamento.txt` (2026-10-14T12:55:28Z) **antes** da primeira compilacao e corrida, junto com `nulo-t259.cpp`, `gera-copias-t259.js`, `roda-t259.sh` e `stats-t259.js` (sha256 LF de cada um nesse arquivo). O pre-registro recebeu duas anotacoes `[relato]` por `sed` antes do calculo do hash; nada depois.
- Autoria: a leitura e do Guilherme (T-259/proposta de T-256); aqui estao o teste computacional e o relato.

## 1. Montagem (etapa 0, mesmo ator)

Bundle: `totalBytes` 663066 de 1000000 (`bundle/prova-contexto.md`, saida de `montar-contexto.js build`). Os dois `.cpp` necessarios (`m2_ec_psiE.cpp`, fonte legada sem `origem_estado`; `nulo-t256.cpp`, `origem_estado=concluida`) foram declarados em `## Arquivos` do manifesto **antes** do `build` (OP-921); `find bundle -name '*.cpp'` lista exatamente esses dois. `## Referencias nao resolvidas` vazia; o `build` nao pediu `refresh`. v2 e `cornacchia_v2` ficaram fora (Exclusoes): esta tarefa mede o original.

## 2. Metodo

- `outbox/codigo/gera-copias-t259.js` gera `psie_nulo.cpp` = `m2_ec_psiE.cpp` **verbatim** ate antes de `main` + driver `outbox/codigo/nulo-t259.cpp`; o `compute_ap_fast` original ja esta na parte verbatim. sha256 (LF) de `psie_nulo.cpp` = `563b1fb53b173daf6f3d4ab44c428978d1ad15fc1b20f9c60bb442cfba05234b` (`tabelas/gera-copias.log`); `m2_ec_psiE.cpp` (LF) = `56570a3d...` igual ao de T-248. Motor: g++ 15.2.0 (MinGW-W64 ucrt-posix-seh), `-O3 -march=native -ffp-contract=off -std=c++17`.
- `nulo-t259.cpp` e a adaptacao de `nulo-t256.cpp`: troca `compute_ap_fast_v2` por `compute_ap_fast`, checa a faixa int16 e imprime por pedaco `fail` (= `g_ap_fail_count`), zeros em p=1 mod 3, pos e neg; o `G1` ganhou `G1b` (pos/neg/zero). O resto (snapshots como `report_snap`, `regress` e filtros do original, FIX = splitmix64 mixado, MT, ordem das somas) e o de T-256.
- Fase a_p: 40 pedacos de [5, 10^8], 8 processos por vez (`roda-t259.sh`). Fase nulo (um processo): FIX seeds 1..2000 (primaria), MT seeds 1..1000 (sensibilidade), seed 0 = sinais reais do original (controle positivo). Escala 10^7 = os 31 snapshots com p<=10^7; escala 10^8 = os 40 (`SNAPS` em `tabelas/out_nulo.txt`).
- **|a_p| do original inclui zeros, e o nulo os preserva.** Zeros: 3367581 de 5761453 primos >=5 = 0.5845 (`G1b`, divisao por `node -p`). Composicao: p=2 mod 3 (guarda inicial, correto): 5761453-2880517 = 2880936; p=1 mod 3: 486645 = 486644 falhas do sentinela + p=7 (guarda `27*D*D % p`). O "~17%" do enunciado e a fracao de falhas **entre os primos split**: 486644/2880517 = 0.1689 (T-248 relata 0,169); entre todos os primos >=5 sao 0.0845. Soma de `fail` dos 40 pedacos = 486644 = o sentinela de T-248 a 10^8 (`awk` sobre `tabelas/ap_chunks.txt`). Sinal sorteado sobre a_p=0 nao tem efeito.
- Estatistica: `codigo/stats-t259.js` (quantis tipo 7, bootstrap percentil B=10000, xorshift64, semente 20261014, definicao arbitraria do pre-registro).
- Maquina (OP-440, `tabelas/carga.txt`, `tabelas/tempos.txt`): `LoadPercentage` **100** antes, depois da fase a_p e depois do nulo (a maquina estava saturada por outras sessoes); memoria livre 11513496 KB antes. Fase a_p: parede 96 s, CPU somada 320.68 s = 3.34 nucleos efetivos de 8 pedidos (`320.68/96`, `node -p`); fase nulo: parede 114 s no shell, CPU 75.9 s e parede 104.7 s dentro do processo (`Tempo total`). Total 210 s de parede. Tempos de parede com carga 100% nao servem de base de custo para outra tarefa.

## 3. Ground truth e controles (fonte: `tabelas/out_nulo.txt`, `tabelas/stats_t259.txt`)

- **G1**: pi(10^7)=664579 e pi(10^8)=5761455 (linha `GT`; 5761453 primos >=5 mais 2 e 3); a_p lidos = 5761453. p=2 mod 3 com a_p diferente de 0: 0; violacoes de Hasse: 0; violacoes de 4p-a_p^2=3b^2: 0. (Confere a_p contra a forma CM e Hasse; **nao** e oraculo do sinal.) **G1b**: a_p>0: 1440485, a_p<0: 953387, a_p=0: 3367581.
- **G2 (controle positivo)**: seed 0 reproduz os seis theta do original de T-248 (`resumo.tsv`) em 4 decimais e os dois R2 de psi_E: 10^7: 1.4180, 1.5025, 0.9113, R2 0.9997; 10^8: 1.4225, 1.5001, 0.9175, R2 0.9999 (`G2 RESULTADO` em `stats_t259.txt`). Soma de `fail` = 486644 = sentinela de T-248.
- **G3**: FIX: razao var(S1 final)/Sum a_p^2 = 1.000971, |media|/sqrt(Sum a_p^2/M) = 0.0080 (limites pre-registrados 1+-0,08 e <3). MT: 1.093222 (fora de 1+-0,08, informativo, familia nao primaria) e 1.3633. Passam para FIX.
- **G4 (FIX x MT)**: diferenca das medianas / sd(FIX) entre 0.021 e 0.114 nas seis celulas (`stats_t259.txt`, linhas `G4`).
- Replicas invalidas (n<3 pontos): 0 de 2000 em cada escala.

## 4. Resultado principal — theta do original contra o nulo FIX (M=2000)

Quantidade: theta = expoente da regressao log-log do programa, adimensional. Quantis tipo 7 sobre 2000 replicas; colchetes = bootstrap percentil (B=10000) do quantil. `n>=` = replicas do nulo com theta >= o do original. Fonte: `tabelas/stats_t259.txt`.

| escala | S | theta orig (publicado) | mediana nulo | p2,5 [boot] | p97,5 [boot] | n>= de 2000 | p bilateral emp. | z | fora de [p2,5;p97,5] |
|---|---|---|---|---|---|---|---|---|---|
| 10^7 | S1 | 1.4180 | 0.9682 | 0.6713 [0.6544;0.6819] | 1.2610 [1.2422;1.2756] | 2 | 0.0020 | 2.896 | sim |
| 10^7 | psi_E | 1.5025 | 1.0512 | 0.7555 [0.7411;0.7738] | 1.3466 [1.3307;1.3570] | 2 | 0.0020 | 2.955 | sim |
| 10^7 | S3 | 0.9113 | 0.4646 | 0.0894 [0.0693;0.1076] | 0.8456 [0.8269;0.8666] | 19 | 0.0190 | 2.295 | sim |
| 10^8 | S1 | 1.4225 (1.423) | 0.9666 | 0.7605 [0.7466;0.7741] | 1.1658 [1.1583;1.1770] | 0 | 0.0000 | 4.254 | sim |
| 10^8 | psi_E | 1.5001 (1.500) | 1.0428 | 0.8403 [0.8308;0.8552] | 1.2395 [1.2276;1.2513] | 0 | 0.0000 | 4.358 | sim |
| 10^8 | S3 | 0.9175 (0.918) | 0.4631 | 0.2120 [0.1911;0.2249] | 0.7256 [0.7088;0.7427] | 0 | 0.0000 | 3.402 | sim |

- "p bilateral emp." = 2*min(f,1-f) com f = fracao do nulo <= orig; com M=2000 o piso resolvivel e 1/2000; 0.0000 significa "nenhuma replica >=", nao probabilidade zero.
- Os theta publicados (1.423, 1.500, 0.918, `resumo.tsv` linha `publicado`) coincidem com os do original a 10^8 a 4 decimais de T-248 (desvio nao recomputado aqui); as tres celulas de 10^8 ficam fora tambem de [p0,5;p99,5] (`FORA[p0,5;p99,5]=true`); a 10^7, S3 fica fora de [p2,5;p97,5] mas **dentro** de [p0,5;p99,5].
- **Multiplicidade**: seis celulas; dentro da amostra FIX, a fracao de replicas com >=1 das 6 celulas fora de [p2,5;p97,5] e 0.1540 de 2000 (`stats_t259.txt`). Isto pesa sobre as celulas a 10^7 (n>= de 2 a 19); o criterio de morte e uma celula so (10^8 psi_E), com 0 de 2000.
- R2 (informativo): R2 do original 0.9997 a 0.9999; mediana do R2 do nulo em psi_E 0.8302 (10^7) e 0.8881 (10^8), p2,5 0.5943 e 0.7525.
- MT (sensibilidade): mesmas conclusoes (`stats_t259.txt`, blocos `MT`; G4 acima).

## 5. Predicoes pre-registradas contra o medido

- P1 (medianas do nulo ~0,96/1,04/0,46; seis theta do original acima de p97,5; 0 de 2000 >=): medianas **acertaram** (S1 0.9666, psi_E 1.0428, S3 0.4631 a 10^8); seis acima de p97,5 **acertou**; "0 de 2000 >=" **acertou a 10^8 e errou a 10^7** (2, 2 e 19 replicas >=).
- P2 ("neg muito menor que pos; R2 do original ~0,9997"): R2 **acertou**; "neg muito menor que pos" **errou**: neg/pos = 953387/1440485 = 0.66; vies liquido (pos-neg)/(pos+neg) = 0.2035 (`node -p`). O mecanismo "quase todos os a_p >=0" que eu anotei no pre-registro como [juizo] **nao e sustentado**: o original tem 40% de a_p negativos entre os nao nulos. Fica o que foi medido: media de a_p entre os nao nulos = 4760770089/2393872 = 1988.7 contra RMS 9685.0 (S1 final real e Sum a_p^2 de `out_nulo.txt`, `node -p`).
- P3 (insensibilidade a FIX x MT): **acertou** (G4).

## 6. Anomalias (papel §7) e limites

1. **O theta e instrumento fraco frente a soma bruta a 10^7.** A 10^7, 2 de 2000 replicas do nulo ficam >= theta_psiE do original (z 2.955), mas o S1 final real = 4760770089.0 esta a 317.7 desvios de sqrt(Sum a_p^2) = 1.4985e7 (`out_nulo.txt` + `node -p`). A regressao sobre 28 snapshots de passeio aleatorio tem ruido (sd do nulo 0.15 a 10^7) que a soma bruta nao tem. Para um "compativel/incompativel com sinais aleatorios" sobre o original, o z da soma bruta e a medida mais dura; o theta so concorda no sentido. [juizo, nao medido: nao rodei o teste de soma bruta por replica; so o S1 final do nulo, G3.]
2. **O nulo nao separa a origem do afastamento.** Sinal sorteado sobre |a_p| destroi o vies de sinal (0.2035) e qualquer correlacao de sinal; o que cai fora do nulo e "o sinal e a magnitude do original, em conjunto". Nao se distingue censura de sinal (negativos zerados), guarda errada (`c[i]==-c[0]`), vies medio de sinal e erro de magnitude. Tentativa de separar: proposta 1.
3. **A formulacao "o original zera ~17% dos a_p (os negativos censurados)" precisa de correcao de denominador**: 0.1689 e a fracao de falhas entre os primos split (sentinela, `g_ap_fail_count`), 0.0845 entre todos os primos >=5, e o sentinela devolve 0 por **falha de calculo**, nao por "negativo censurado" (comentario OP-152 no cabecalho de `m2_ec_psiE.cpp`: as tres saidas `return 0` de falha). Que as falhas sejam enviesadas para sinal negativo nao foi medido aqui (nao ha oraculo de sinal a 10^8).
4. Um unico modelo nulo; so psiE; 10^9 nao medido; sem oraculo de a_p a 10^8; as duas escalas vem das mesmas replicas (a 10^7 e prefixo); uma tentativa por escala.
5. Maquina saturada (`LoadPercentage` 100); tempos de parede nao sao denominador (OP-440).
6. Binarios, pedacos de a_p e copia gerada ficam em tmpdir fora do repositorio; regeneraveis por `gera-copias-t259.js` + g++ + `roda-t259.sh <dir> 8 2000 1000`. Nada rodando ao entregar.

## 7. A estrutura abstrata aplica-se a outra frente?

**Sim.** Estrutura: "expoente de regressao log-log de uma soma com sinal contra nulo de sinais sorteados com as normas preservadas, mais o z da soma final bruta". Frentes candidatas: `m2_ec_fast` (theta 1.10/0.894, OP-926), logdetrend (T-255). Custo real: a_p do original a 10^8 em 96 s de parede com 8 processos sob carga 100% e o nulo de 3000 replicas em ~105 s (`tempos.txt`). Risco de falsa analogia: o nulo apaga tambem a estrutura real de sinal; so vale para a estatistica medida.
