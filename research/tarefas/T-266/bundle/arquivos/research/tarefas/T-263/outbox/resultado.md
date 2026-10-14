---
id: RES-T-263
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-14
atualizado_em: 2026-10-14
tarefa_id: T-263
gerado_por: agente-cientifico
---

# RES-T-263 — os seis theta do psiE ORIGINAL ficam DENTRO de [p2,5;p97,5] do nulo com vies de sinal (P(+)=0.6017, |a_p| do original, M=4000); o criterio de morte nao dispara

## 0. Estado e rigor

- **Estado de execucao: `passou`**, rigor **R2**. `passou` = a execucao satisfez o criterio pre-registrado (controles G2, G3, G5 ok; criterio avaliado como escrito). Nao prova hipotese, nao promove claim e **nao afirma nada sobre GRH**.
- **Criterio de morte** (front matter de `T-263`): a leitura "o vies medio de sinal de a_p do original explica o theta publicado" seria abandonada se theta_psiE do original a 10^8 (1.5001) caisse FORA de [p2,5;p97,5] do nulo com vies. Medido: orig 1.5001; [p2,5;p97,5] do nulo FIXB = [1.4783;1.5417]; **dentro**; 2453 de 4000 replicas >= 1.5001 (`tabelas/stats_t263.txt`, linhas `FIXB 10^8 theta_psiE` e `CRITERIO DE MORTE`). **Nao dispara.**
- Linguagem: os theta do original sao **compativeis com o nulo de sinais independentes com P(+)=0.6017 e |a_p| do original**. Isso e afirmacao sobre esse nulo e esse criterio; "sobrevive" nao e "explica" (ver §6: o theta e um instrumento de baixa resolucao para a pergunta).
- Pre-registro: `tabelas/preregistro.txt`, sha256 (LF) = `e26d42faf92578510aad3a8a1bb27a0cb1492a42c3832ce2dbb6faf00bbbab58` (`tr -d '\r' < preregistro.txt | sha256sum`), gravado em `tabelas/congelamento.txt` (2026-10-14T17:04:09Z) **antes** da primeira compilacao e corrida, junto com `nulo-t263.cpp`, `gera-copias-t263.js`, `roda-t263.sh` e `stats-t263.js` (sha256 LF de cada um nesse arquivo; recalculados ao entregar: iguais, `sha256sum`). Duas anotacoes `[relato]` foram acrescentadas por `sed` ao pre-registro **antes** do calculo do hash (o hash e do arquivo ja anotado); nada depois.
- Autoria: a leitura e do Guilherme (T-259/proposta); aqui estao o teste computacional e o relato.

## 1. Montagem (etapa 0, mesmo ator)

Bundle: `totalBytes` 685214 de 1000000 (`bundle/prova-contexto.md`). Um primeiro `build` falhou com `CONTEXT_TOO_LARGE` (1142047 bytes) com `T-259/out_nulo.txt` (462748 bytes) dentro; ele foi movido para `Exclusoes` com o motivo, e a linha `G1b` que ele continha esta em `stats_t259.txt` (`grep ^G1b`, que o `build` ja hasheou). O `build` apontou um `HASH_MISMATCH` de `out_nulo.txt` antes disso: o `sha256sum` cru (CRLF) diferia do hash LF da ferramenta (`tr -d '\r' | sha256sum` = o `atual` reportado); `refresh` atualizou so a coluna sha256 depois dessa conferencia. Os tres `.cpp` do bundle (`m2_ec_psiE.cpp`, `nulo-t259.cpp`, `nulo-t258.cpp`; `find bundle -name *.cpp`) foram declarados no manifesto de montagem **antes** do `build` (OP-921); o `.cpp` desta tarefa, `nulo-t263.cpp`, nasceu na outbox depois. `## Referencias nao resolvidas` vazia. v2 e `cornacchia_v2` ficaram fora (Exclusoes).

## 2. Metodo

- `outbox/codigo/gera-copias-t263.js` gera `psie_nulo.cpp` = `m2_ec_psiE.cpp` **verbatim** ate antes de `main` + driver `outbox/codigo/nulo-t263.cpp`. sha256 (LF) de `psie_nulo.cpp` = `9b01288916c06609bb3c47f2e460abb3b2101131d3c001b807af2775c8373d54` (`tabelas/gera-copias.log`). Motor: g++ 15.2.0 (MinGW-W64 ucrt-posix-seh), `-O3 -march=native -ffp-contract=off -std=c++17`.
- `nulo-t263.cpp` e a adaptacao de `nulo-t259.cpp`: o sinal sai de **uma palavra de 64 bits por primo** (inclusive a_p=0) comparada com um limiar, `+` se `r < P*2^64`, em vez do bit baixo. Famílias: **FIXB** (primaria, splitmix64 mixado como em T-259, sementes 1..4000, P=pos/(pos+neg)); **MTB** (mt19937_64, 1..1000, mesmo P); **CTRL** (P=1/2 exato pelo mesmo codigo, sementes 100001..102000); **FIXW** (P_w=(1+Σa/Σ|a|)/2, sementes 200001..202000; sensibilidade, fora do criterio). Seed 0 = sinais reais. Resto igual a T-259 (snapshots como `report_snap`, `regress`, filtros, ordem das somas).
- Fase a_p: 40 pedacos de [5, 10^8], 8 processos por vez (`roda-t263.sh`). Fase nulo: um processo, 9000 replicas + seed 0.
- **P medido pelo programa** (`out_nulo.txt`, linha `G1c`): P_cnt = pos/(pos+neg) = 0.601738522 (confere com o 0.601739 pre-registrado); P_w = 0.624087908; Σ|a_p| = 1.918305e10; Σa_p = 4.760770e9. Contadores `G1b`: pos 1440485, neg 953387, zero 3367581; zeros em p=1 mod 3: 486645 (= 486644 falhas do sentinela + p=7); soma de `fail` dos 40 pedacos = 486644 (`awk` sobre `tabelas/ap_chunks.txt`).
- Estatistica: `codigo/stats-t263.js` (quantis tipo 7, bootstrap percentil B=10000, xorshift64, semente 20261014, definicao arbitraria do pre-registro).
- Maquina (OP-440, `tabelas/carga.txt`, `tabelas/tempos.txt`): `LoadPercentage` 94 antes, 100 depois da fase a_p, 100 depois do nulo; memoria livre 14678532 KB antes. Fase a_p: parede 56 s, CPU somada 256.28 s = 4.58 nucleos efetivos de 8 pedidos (`256.28/56`, `node -p`); fase nulo: parede 211 s no shell, CPU 168.1 s e parede 207.3 s dentro do processo (`Tempo total`; CPU/parede = 0.81). Total 267 s. T-262/T-264 podiam rodar em paralelo: tempos de parede com carga 100% nao servem de base de custo para outra tarefa.

## 3. Ground truth e controles (fonte: `tabelas/out_nulo.txt`, `tabelas/stats_t263.txt`)

- **G1**: pi(10^7)=664579, pi(10^8)=5761455 (linha `GT`); a_p lidos = 5761453 primos >=5; p=2 mod 3 com a_p diferente de 0: 0; Hasse: 0 violacoes; 4p-a_p^2=3b^2: 0 violacoes. (Confere forma CM e Hasse; **nao** e oraculo do sinal.)
- **G2 (controle positivo)**: seed 0 reproduz os seis theta e os dois R2 de psi_E do original de T-248 em 4 decimais (`stats_t263.txt`, `G2 RESULTADO`: 10^7: 1.4180, 1.5025, 0.9113; 10^8: 1.4225, 1.5001, 0.9175).
- **G3 (momentos de S1 final, por familia, esperado sob P: media=(2P-1)Σ|a|, var=(1-(2P-1)^2)Σa^2)**: FIXB z_media -0.133, razao var 0.952798; MTB z 0.060, razao 1.036711; CTRL z -0.632, razao 1.054460; FIXW z 0.517, razao 0.958787 (`out_nulo.txt`, linhas `G3`). Limites pre-registrados |z|<3 e razao 1±0.08: **todas passam** (FIXB com 0.953, a mais proxima do limite inferior 0.92).
- **G4 (FIXB x MTB)**: diferenca das medianas / sd(FIXB) entre 0.021 e 0.057 nas seis celulas (`stats_t263.txt`, linhas `G4`).
- **G5 (CTRL reproduz T-259)**: 10^8 psi_E: mediana 1.0377 (T-259 1.0428), p2,5 0.8452 (0.8403), p97,5 1.2381 (1.2395), sd 0.1008; tolerancia 0.5·sd: **OK**. Com P=1/2 pelo mesmo codigo, as seis celulas do original ficam fora do nulo (`CTRL 10^7/10^8`, `FORA[p2,5;p97,5]=true`) — o resultado de T-259 reaparece, e so o vies de sinal separa as duas leituras.
- Replicas invalidas (n<3 pontos): 0 de 4000 (FIXB) em cada escala.

## 4. Resultado principal — theta do original contra o nulo com vies FIXB (M=4000)

Quantidade: theta = expoente da regressao log-log do programa, adimensional. Quantis tipo 7 sobre 4000 replicas; colchetes = bootstrap percentil (B=10000) do quantil. `n>=` = replicas do nulo com theta >= o do original. Fonte: `tabelas/stats_t263.txt`.

| escala | S | theta orig | media nulo (sd) | mediana | p2,5 [boot] | p97,5 [boot] | n>= de 4000 | p bilateral emp. | z | fora de [p2,5;p97,5] |
|---|---|---|---|---|---|---|---|---|---|---|
| 10^7 | S1 | 1.4180 | 1.4252 (0.0257) | 1.4230 | 1.3817 [1.3801;1.3830] | 1.4831 [1.4796;1.4856] | 2337 | 0.8315 | -0.282 | nao |
| 10^7 | psi_E | 1.5025 | 1.5098 (0.0262) | 1.5074 | 1.4662 [1.4644;1.4677] | 1.5676 [1.5640;1.5699] | 2330 | 0.8355 | -0.276 | nao |
| 10^7 | S3 | 0.9113 | 0.9226 (0.0278) | 0.9196 | 0.8753 [0.8738;0.8772] | 0.9824 [0.9796;0.9856] | 2514 | 0.7430 | -0.404 | nao |
| 10^8 | S1 | 1.4225 | 1.4281 (0.0161) | 1.4269 | 1.4005 [1.3997;1.4013] | 1.4637 [1.4618;1.4654] | 2449 | 0.7755 | -0.347 | nao |
| 10^8 | psi_E | 1.5001 | 1.5057 (0.0163) | 1.5044 | 1.4783 [1.4773;1.4790] | 1.5417 [1.5395;1.5430] | 2453 | 0.7740 | -0.340 | nao |
| 10^8 | S3 | 0.9175 | 0.9258 (0.0179) | 0.9243 | 0.8951 [0.8940;0.8967] | 0.9643 [0.9624;0.9659] | 2615 | 0.6925 | -0.465 | nao |

- Os seis theta do original ficam **abaixo da media** do nulo com vies por 0.0056 a 0.0113 (10^8: 1.4225-1.4281 e 1.5001-1.5057, ambos -0.0056, `node -p`), isto e 0.3 a 0.5 desvios do nulo. Nao ha celula perto da borda.
- `p bilateral emp.` = 2·min(f,1-f), f = fracao do nulo <= orig. Falso alarme conjunto das 6 celulas dentro da amostra FIXB: 0.0793 de 4000 (`stats_t263.txt`).
- **Sensibilidade (fora do criterio)**: MTB e FIXW dao a mesma leitura — as seis celulas dentro em ambas (`stats_t263.txt`, linhas `MTB 10^*` e `FIXW 10^*`; FIXW 10^8 psi_E: p2,5 1.4826, p97,5 1.5317, orig 1.5001, z -0.362). A escolha entre vies por contagem (P=0.6017) e por massa (P_w=0.6241) nao muda a posicao do original em nenhuma das seis celulas; a diferenca P_w-P_cnt e 0.0223 (`node -p`).

## 5. Predicoes pre-registradas contra o medido

- P1 ("posicao do original decidida por diferencas pequenas; e plausivel que caia fora por pouco; sem predicao firme do lado"): **a posicao foi decidida por diferencas pequenas** (ordem de 0.006 em theta) **e o original caiu dentro**, a 0.34 sd da media; a parte "plausivel fora por pouco" **nao se realizou**. A estimativa a mao de que o nulo seria quase deterministico (sd 0.01-0.03) **acertou** (sd 0.016 a 0.028).
- P2 (FIXW desloca o nulo para cima de FIXB): **nao acertou na forma esperada** — as medianas de FIXW e FIXB diferem em centesimos nas mesmas celulas e na mesma direcao pequena (10^8 psi_E: 1.5039 vs 1.5044, `stats_t263.txt`); o efeito de P_w e reduzir o sd (0.0126 vs 0.0163), nao mover o centro. P_w>P_cnt se confirmou (0.6241 > 0.6017, `G1c`).
- P3 (CTRL reproduz T-259): **acertou** (G5).

## 6. Anomalias (papel §7) e limites

1. **O theta e instrumento de baixa resolucao para esta pergunta.** Um nulo de sinais independentes com qualquer vies positivo e |a_p| ~ √p tem soma dominada pelo termo de media (media de S1 final ~ (2P-1)·Σ|a|), e o expoente log-log passa a ler o crescimento de |a_p| e de Σ|a_p|, nao a estrutura de sinal. Nao varri P: nao sei a partir de que P o original sairia do nulo; so sei que 0.6017 e 0.6241 o contem. [juizo, nao medido: poder do teste em funcao de P; proposta 1.]
2. **O nivel da soma bruta nao e reproduzido pelo nulo por contagem.** S1 final real = 4760770089 (`S1_FINAL_REAL`) contra media do nulo FIXB 3.903280e9 e sd sqrt(2.050880e14)=1.43e7: o real esta a 59.9 sd (`node -p (4760770089-3.903280e9)/Math.sqrt(2.050880e14)`), razao real/esperado 1.2197 (`node -p 4760770089/3.903311e9`). Em FIXW, que iguala a massa assinada por construcao, z_media = 0.517 (G3), o que e esperado e nao confirma nada: P_w foi calculado a partir de Σa. Ou seja: o **expoente** do original e compativel com um vies independente; o **nivel** exige um vies maior que o de contagem, o que significa que os a_p positivos tem modulo maior que os negativos (P_w=0.6241 > P_cnt=0.6017). Esta e uma estrutura de sinal-com-magnitude, que o nulo FIXB nao tem e o theta nao ve.
3. O criterio de morte e uma celula so (10^8 psi_E); as demais sao informativas. A 10^7 e a 10^8 vem das mesmas replicas (10^7 e prefixo).
4. P e estimado do proprio original: o teste nao e independente da amostra que avalia. Isto nao foi quantificado aqui [juizo].
5. Um unico modelo de vies (Bernoulli independente por primo, sem correlacao de sinal entre primos vizinhos nem com classe de resto); so psiE; 10^9 nao medido; sem oraculo de a_p a 10^8 — o sinal do original e, aqui, dado, nao verificado.
6. Maquina saturada (`LoadPercentage` 100); tempos de parede nao sao denominador (OP-440).
7. Binarios, pedacos de a_p e copia gerada ficam em tmpdir fora do repositorio; regeneraveis por `gera-copias-t263.js` + g++ + `roda-t263.sh <dir> 8 4000 1000 2000 2000`. Nada rodando ao entregar.

## 7. A estrutura abstrata aplica-se a outra frente?

**Sim.** Estrutura: "expoente log-log de uma soma com sinal e pouco discriminante quando o nulo carrega um vies medio nao nulo; separar vies de estrutura exige uma estatistica que nao seja dominada pelo termo de media (soma bruta, correlacao sinal-modulo, autocorrelacao de sinal)". Frentes candidatas: `m2_ec_fast` (theta 1.10/0.894, OP-926), logdetrend (T-255). Custo real de testar: o nulo de 9000 replicas levou 207 s de parede dentro do processo, mais 56 s para os a_p do original (`tempos.txt`, carga 100%). Risco de falsa analogia: o nulo com vies foi calibrado em contadores do psiE original; em outra frente o vies tem outra origem e outro P.
