---
id: IPR-exp05
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp05_pressao_exclusao_resultado.md`
> - **digest da origem:** `e45d1f0077398add…`
> - **o original declara:** *"status: INCONCLUSIVO"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: exp05_pressao_exclusao.js

---
# Exp05 — Pressão de exclusão: o déficit δ_graus(k,n) colapsa sob reescala?

## Autor

Guilherme Farias Lima

## Status

Resultado experimental — sinal parcial de colapso (abaixo do critério de sucesso)

## Nível de Rigor

R1

## Validação

```txt
[VALIDACAO]
hipotese: O deficit delta_graus(k,n) tem funcao de escala universal (pressao de exclusao) sob reescala k/omega(n) ou k/k*_delta(n).
arquivo_teorico: hipoteses/H5c_pressao_exclusao_colapso_beta.md
arquivo_teste: codigo/exp05_pressao_exclusao.js
metodo: null grau-preservado (double-edge swap, alvo 20*m aceitos), 20 realizacoes; filtros: N_k>=5, sigma/mu<0.5; grade de 21 pontos na faixa comum
entrada: n=30,35,40,45,50,55,60; seeds=20
ground_truth: PASSOU; graus_preservados=true; delta2_exato=true
resultado_esperado: alguma combinacao {P1,P2}x{k/omega,k/kstar} com CV<0.15 e reducao>=2x (sucesso) ou CV<0.25 e reducao>=1.5x (sinal minimo).
resultado_obtido: SINAL PARCIAL: melhor combinacao P1 vs k/kstar com CV 0.067 (reducao 1.6x) — cruza o sinal minimo mas nao o criterio de sucesso.
status: INCONCLUSIVO
nivel_rigor: R1
node: v22.20.0; runtime: 74.6s
```

## Colapso — CV médio por combinação (menor = melhor)

> Todas as combinações declaradas na H5c são reportadas (sem seleção a posteriori).
> P1 = −ln δ / k (por elemento); P2 = −ln δ / C(k,2) (por par). Linha de base: x=k (sem reescala).

| observável | reescala | CV médio | redução vs x=k | faixa comum de x | pontos de grade |
|---|---|---:|---:|---|---:|
| P1 | k | 0.104 | — | [3.00, 11.00] | 19 |
| P1 | k/omega | 0.238 | 0.4x | [0.27, 0.83] | 19 |
| P1 | k/kstar | 0.067 | 1.6x | [0.48, 1.68] | 19 |
| P2 | k | 0.104 | — | [3.00, 11.00] | 19 |
| P2 | k/omega | 0.091 | 1.1x | [0.27, 0.83] | 19 |
| P2 | k/kstar | 0.090 | 1.2x | [0.48, 1.68] | 19 |

## Escalas características

| n | m | ω(n) | k*_δ (δ=0.5) | k*/ω | δ(3) | total TCG | ⟨total null⟩ | t (s) |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | 277 | 11 | 6.55 | 0.596 | 0.952 | 31231 | 68809 | 0.4 |
| 35 | 383 | 12 | 6.35 | 0.529 | 0.943 | 89855 | 261999 | 0.4 |
| 40 | 489 | 13 | 6.28 | 0.483 | 0.938 | 214271 | 784732 | 0.6 |
| 45 | 627 | 15 | 6.82 | 0.455 | 0.947 | 939519 | 3663257 | 1.6 |
| 50 | 773 | 16 | 6.72 | 0.420 | 0.947 | 2815999 | 16742578 | 5.5 |
| 55 | 939 | 17 | 6.61 | 0.389 | 0.944 | 7056383 | 57388799 | 17.1 |
| 60 | 1101 | 18 | 6.63 | 0.368 | 0.943 | 16162815 | 156764773 | 49.2 |

## δ_graus(k,n) — dados brutos (regeneráveis pelo script, §43)

### n=30

| k | N_k(TCG) | ⟨N_k(null)⟩ ± σ | δ = N/⟨N⟩ | P1=−lnδ/k | P2=−lnδ/C(k,2) | usado no colapso |
|---:|---:|---:|---:|---:|---:|:---:|
| 2 | 277 | 277.0 ± 0.0 | 1.000 | NA | NA | — |
| 3 | 1285 | 1349.8 ± 4.2 | 0.952 | 0.0164 | 0.0164 | ✓ |
| 4 | 3571 | 4156.4 ± 44.6 | 0.859 | 0.0379 | 0.0253 | ✓ |
| 5 | 6449 | 8806.4 ± 213.5 | 0.732 | 0.0623 | 0.0312 | ✓ |
| 6 | 7859 | 13435.7 ± 608.8 | 0.585 | 0.0894 | 0.0358 | ✓ |
| 7 | 6527 | 15119.3 ± 1147.9 | 0.432 | 0.1200 | 0.0400 | ✓ |
| 8 | 3640 | 12671.9 ± 1501.2 | 0.287 | 0.1559 | 0.0446 | ✓ |
| 9 | 1301 | 7894.9 ± 1388.5 | 0.165 | 0.2003 | 0.0501 | ✓ |
| 10 | 268 | 3605.1 ± 908.1 | 0.074 | 0.2599 | 0.0578 | ✓ |
| 11 | 24 | 1171.0 ± 411.6 | 0.020 | 0.3534 | 0.0707 | ✓ |
| 12 | 0 | 255.8 ± 123.2 | 0.000 | NA | NA | — |
| 13 | 0 | 33.6 ± 22.0 | 0.000 | NA | NA | — |
| 14 | 0 | 2.0 ± 1.8 | 0.000 | NA | NA | — |

### n=35

| k | N_k(TCG) | ⟨N_k(null)⟩ ± σ | δ = N/⟨N⟩ | P1=−lnδ/k | P2=−lnδ/C(k,2) | usado no colapso |
|---:|---:|---:|---:|---:|---:|:---:|
| 2 | 383 | 383.0 ± 0.0 | 1.000 | NA | NA | — |
| 3 | 2088 | 2214.8 ± 6.1 | 0.943 | 0.0197 | 0.0197 | ✓ |
| 4 | 6795 | 8112.6 ± 73.4 | 0.838 | 0.0443 | 0.0295 | ✓ |
| 5 | 14417 | 20552.5 ± 403.0 | 0.701 | 0.0709 | 0.0355 | ✓ |
| 6 | 20865 | 37821.6 ± 1339.9 | 0.552 | 0.0991 | 0.0397 | ✓ |
| 7 | 21003 | 52013.5 ± 3003.0 | 0.404 | 0.1295 | 0.0432 | ✓ |
| 8 | 14698 | 54285.1 ± 4787.9 | 0.271 | 0.1633 | 0.0467 | ✓ |
| 9 | 7000 | 43246.0 ± 5585.3 | 0.162 | 0.2023 | 0.0506 | ✓ |
| 10 | 2156 | 26227.3 ± 4825.9 | 0.082 | 0.2499 | 0.0555 | ✓ |
| 11 | 385 | 11969.6 ± 3087.8 | 0.032 | 0.3124 | 0.0625 | ✓ |
| 12 | 30 | 4018.8 ± 1444.5 | 0.007 | 0.4081 | 0.0742 | ✓ |
| 13 | 0 | 954.8 ± 479.9 | 0.000 | NA | NA | — |
| 14 | 0 | 150.2 ± 107.1 | 0.000 | NA | NA | — |
| 15 | 0 | 13.8 ± 14.4 | 0.000 | NA | NA | — |
| 16 | 0 | 0.6 ± 0.9 | 0.000 | NA | NA | — |

### n=40

| k | N_k(TCG) | ⟨N_k(null)⟩ ± σ | δ = N/⟨N⟩ | P1=−lnδ/k | P2=−lnδ/C(k,2) | usado no colapso |
|---:|---:|---:|---:|---:|---:|:---:|
| 2 | 489 | 489.0 ± 0.0 | 1.000 | NA | NA | — |
| 3 | 2968 | 3163.2 ± 8.2 | 0.938 | 0.0212 | 0.0212 | ✓ |
| 4 | 10800 | 13042.8 ± 106.6 | 0.828 | 0.0472 | 0.0314 | ✓ |
| 5 | 25860 | 37530.8 ± 647.7 | 0.689 | 0.0745 | 0.0372 | ✓ |
| 6 | 42828 | 79309.6 ± 2409.1 | 0.540 | 0.1027 | 0.0411 | ✓ |
| 7 | 50310 | 126882.6 ± 6104.6 | 0.397 | 0.1322 | 0.0441 | ✓ |
| 8 | 42243 | 156447.2 ± 11130.4 | 0.270 | 0.1637 | 0.0468 | ✓ |
| 9 | 25150 | 150009.8 ± 15045.0 | 0.168 | 0.1984 | 0.0496 | ✓ |
| 10 | 10339 | 112049.9 ± 15300.7 | 0.092 | 0.2383 | 0.0530 | ✓ |
| 11 | 2778 | 64863.5 ± 11748.3 | 0.043 | 0.2864 | 0.0573 | ✓ |
| 12 | 436 | 28726.5 ± 6764.0 | 0.015 | 0.3490 | 0.0635 | ✓ |
| 13 | 30 | 9511.5 ± 2867.3 | 0.003 | 0.4430 | 0.0738 | ✓ |
| 14 | 0 | 2265.8 ± 865.7 | 0.000 | NA | NA | — |
| 15 | 0 | 363.6 ± 176.0 | 0.000 | NA | NA | — |
| 16 | 0 | 34.7 ± 21.7 | 0.000 | NA | NA | — |
| 17 | 0 | 1.4 ± 1.3 | 0.000 | NA | NA | — |

### n=45

| k | N_k(TCG) | ⟨N_k(null)⟩ ± σ | δ = N/⟨N⟩ | P1=−lnδ/k | P2=−lnδ/C(k,2) | usado no colapso |
|---:|---:|---:|---:|---:|---:|:---:|
| 2 | 627 | 627.0 ± 0.0 | 1.000 | NA | NA | — |
| 3 | 4431 | 4678.3 ± 10.2 | 0.947 | 0.0181 | 0.0181 | ✓ |
| 4 | 19210 | 22508.7 ± 159.7 | 0.853 | 0.0396 | 0.0264 | ✓ |
| 5 | 56199 | 76474.7 ± 1161.7 | 0.735 | 0.0616 | 0.0308 | ✓ |
| 6 | 117033 | 193267.0 ± 5219.2 | 0.606 | 0.0836 | 0.0334 | ✓ |
| 7 | 178896 | 375145.2 ± 16198.9 | 0.477 | 0.1058 | 0.0353 | ✓ |
| 8 | 203985 | 570760.3 ± 36831.4 | 0.357 | 0.1286 | 0.0367 | ✓ |
| 9 | 174367 | 689167.6 ± 63492.7 | 0.253 | 0.1527 | 0.0382 | ✓ |
| 10 | 111153 | 664809.1 ± 84725.1 | 0.167 | 0.1789 | 0.0397 | ✓ |
| 11 | 51963 | 513316.3 ± 88566.9 | 0.101 | 0.2082 | 0.0416 | ✓ |
| 12 | 17244 | 316456.1 ± 72926.5 | 0.054 | 0.2425 | 0.0441 | ✓ |
| 13 | 3829 | 154699.9 ± 47304.3 | 0.025 | 0.2845 | 0.0474 | ✓ |
| 14 | 507 | 59263.6 ± 24051.6 | 0.009 | 0.3401 | 0.0523 | ✓ |
| 15 | 30 | 17478.0 ± 9484.4 | 0.002 | NA | NA | — |
| 16 | 0 | 3868.2 ± 2849.6 | 0.000 | NA | NA | — |
| 17 | 0 | 619.2 ± 633.9 | 0.000 | NA | NA | — |
| 18 | 0 | 67.8 ± 99.4 | 0.000 | NA | NA | — |
| 19 | 0 | 4.6 ± 10.0 | 0.000 | NA | NA | — |
| 20 | 0 | 0.1 ± 0.5 | 0.000 | NA | NA | — |

### n=50

| k | N_k(TCG) | ⟨N_k(null)⟩ ± σ | δ = N/⟨N⟩ | P1=−lnδ/k | P2=−lnδ/C(k,2) | usado no colapso |
|---:|---:|---:|---:|---:|---:|:---:|
| 2 | 773 | 773.0 ± 0.0 | 1.000 | NA | NA | — |
| 3 | 6106 | 6447.9 ± 14.2 | 0.947 | 0.0182 | 0.0182 | ✓ |
| 4 | 29816 | 35026.0 ± 247.7 | 0.851 | 0.0403 | 0.0268 | ✓ |
| 5 | 99071 | 135919.3 ± 2020.9 | 0.729 | 0.0632 | 0.0316 | ✓ |
| 6 | 236610 | 397548.0 ± 10284.6 | 0.595 | 0.0865 | 0.0346 | ✓ |
| 7 | 419661 | 906678.7 ± 36612.3 | 0.463 | 0.1100 | 0.0367 | ✓ |
| 8 | 563277 | 1648965.1 ± 96895.3 | 0.342 | 0.1343 | 0.0384 | ✓ |
| 9 | 577192 | 2427531.4 ± 197718.7 | 0.238 | 0.1596 | 0.0399 | ✓ |
| 10 | 451649 | 2920934.5 ± 318313.2 | 0.155 | 0.1867 | 0.0415 | ✓ |
| 11 | 267620 | 2888836.8 ± 410224.2 | 0.093 | 0.2163 | 0.0433 | ✓ |
| 12 | 117838 | 2353535.6 ± 426798.2 | 0.050 | 0.2495 | 0.0454 | ✓ |
| 13 | 37271 | 1577937.8 ± 359795.5 | 0.024 | 0.2881 | 0.0480 | ✓ |
| 14 | 7976 | 866954.0 ± 245629.3 | 0.009 | 0.3349 | 0.0515 | ✓ |
| 15 | 1029 | 387267.2 ± 135158.2 | 0.003 | 0.3954 | 0.0565 | ✓ |
| 16 | 60 | 138904.3 ± 59387.7 | 0.000 | 0.4842 | 0.0646 | ✓ |
| 17 | 0 | 39261.4 ± 20528.7 | 0.000 | NA | NA | — |
| 18 | 0 | 8501.9 ± 5458.0 | 0.000 | NA | NA | — |
| 19 | 0 | 1349.8 ± 1078.3 | 0.000 | NA | NA | — |
| 20 | 0 | 146.0 ± 149.6 | 0.000 | NA | NA | — |
| 21 | 0 | 9.3 ± 13.1 | 0.000 | NA | NA | — |
| 22 | 0 | 0.3 ± 0.6 | 0.000 | NA | NA | — |

### n=55

| k | N_k(TCG) | ⟨N_k(null)⟩ ± σ | δ = N/⟨N⟩ | P1=−lnδ/k | P2=−lnδ/C(k,2) | usado no colapso |
|---:|---:|---:|---:|---:|---:|:---:|
| 2 | 939 | 939.0 ± 0.0 | 1.000 | NA | NA | — |
| 3 | 8166 | 8653.5 ± 14.5 | 0.944 | 0.0193 | 0.0193 | ✓ |
| 4 | 43849 | 52009.6 ± 304.2 | 0.843 | 0.0427 | 0.0284 | ✓ |
| 5 | 160373 | 223869.6 ± 2953.3 | 0.716 | 0.0667 | 0.0334 | ✓ |
| 6 | 422830 | 728851.0 ± 17713.5 | 0.580 | 0.0907 | 0.0363 | ✓ |
| 7 | 831978 | 1858357.9 ± 73867.4 | 0.448 | 0.1148 | 0.0383 | ✓ |
| 8 | 1247682 | 3798287.0 ± 228314.9 | 0.328 | 0.1392 | 0.0398 | ✓ |
| 9 | 1442533 | 6323147.2 ± 543941.3 | 0.228 | 0.1642 | 0.0411 | ✓ |
| 10 | 1290703 | 8666875.2 ± 1024649.8 | 0.149 | 0.1904 | 0.0423 | ✓ |
| 11 | 890730 | 9849479.4 ± 1552282.5 | 0.090 | 0.2185 | 0.0437 | ✓ |
| 12 | 468849 | 9317355.9 ± 1912310.1 | 0.050 | 0.2491 | 0.0453 | ✓ |
| 13 | 184291 | 7346093.8 ± 1928626.7 | 0.025 | 0.2835 | 0.0472 | ✓ |
| 14 | 52184 | 4821464.3 ± 1597292.1 | 0.011 | 0.3233 | 0.0497 | ✓ |
| 15 | 10006 | 2624382.6 ± 1086173.3 | 0.004 | 0.3713 | 0.0530 | ✓ |
| 16 | 1155 | 1176873.9 ± 604386.1 | 0.001 | NA | NA | — |
| 17 | 60 | 430434.7 ± 273264.5 | 0.000 | NA | NA | — |
| 18 | 0 | 126526.8 ± 99246.8 | 0.000 | NA | NA | — |
| 19 | 0 | 29263.0 ± 28448.9 | 0.000 | NA | NA | — |
| 20 | 0 | 5159.8 ± 6265.7 | 0.000 | NA | NA | — |
| 21 | 0 | 660.5 ± 1016.5 | 0.000 | NA | NA | — |
| 22 | 0 | 56.5 ± 113.2 | 0.000 | NA | NA | — |
| 23 | 0 | 2.8 ± 7.6 | 0.000 | NA | NA | — |
| 24 | 0 | 0.1 ± 0.2 | 0.000 | NA | NA | — |

### n=60

| k | N_k(TCG) | ⟨N_k(null)⟩ ± σ | δ = N/⟨N⟩ | P1=−lnδ/k | P2=−lnδ/C(k,2) | usado no colapso |
|---:|---:|---:|---:|---:|---:|:---:|
| 2 | 1101 | 1101.0 ± 0.0 | 1.000 | NA | NA | — |
| 3 | 10287 | 10913.6 ± 21.3 | 0.943 | 0.0197 | 0.0197 | ✓ |
| 4 | 59502 | 70716.1 ± 465.4 | 0.841 | 0.0432 | 0.0288 | ✓ |
| 5 | 235389 | 329017.3 ± 4724.9 | 0.715 | 0.0670 | 0.0335 | ✓ |
| 6 | 674893 | 1161121.4 ± 29821.6 | 0.581 | 0.0904 | 0.0362 | ✓ |
| 7 | 1453765 | 3219194.6 ± 131779.7 | 0.452 | 0.1136 | 0.0379 | ✓ |
| 8 | 2406404 | 7180283.2 ± 434771.6 | 0.335 | 0.1367 | 0.0390 | ✓ |
| 9 | 3102319 | 13098742.8 ± 1114198.6 | 0.237 | 0.1600 | 0.0400 | ✓ |
| 10 | 3134835 | 19770437.8 ± 2276676.1 | 0.159 | 0.1842 | 0.0409 | ✓ |
| 11 | 2483361 | 24883614.7 ± 3776091.4 | 0.100 | 0.2095 | 0.0419 | ✓ |
| 12 | 1533042 | 26247271.8 ± 5147071.1 | 0.058 | 0.2367 | 0.0430 | ✓ |
| 13 | 727827 | 23262207.1 ± 5814611.6 | 0.031 | 0.2665 | 0.0444 | ✓ |
| 14 | 259767 | 17330747.8 ± 5473950.2 | 0.015 | 0.3000 | 0.0462 | ✓ |
| 15 | 67147 | 10837560.1 ± 4307780.4 | 0.006 | 0.3389 | 0.0484 | ✓ |
| 16 | 11803 | 5669080.7 ± 2837140.0 | 0.002 | NA | NA | — |
| 17 | 1253 | 2467522.0 ± 1562924.8 | 0.001 | NA | NA | — |
| 18 | 60 | 887331.6 ± 718565.1 | 0.000 | NA | NA | — |
| 19 | 0 | 261342.0 ± 274596.8 | 0.000 | NA | NA | — |
| 20 | 0 | 62437.6 ± 86634.3 | 0.000 | NA | NA | — |
| 21 | 0 | 11988.6 ± 22309.3 | 0.000 | NA | NA | — |
| 22 | 0 | 1836.5 ± 4596.2 | 0.000 | NA | NA | — |
| 23 | 0 | 222.8 ± 731.2 | 0.000 | NA | NA | — |
| 24 | 0 | 20.9 ± 84.4 | 0.000 | NA | NA | — |
| 25 | 0 | 1.4 ± 6.3 | 0.000 | NA | NA | — |
| 26 | 0 | 0.1 ± 0.2 | 0.000 | NA | NA | — |

## Red Team

- **Colapso trivial?** A linha de base x=k é reportada por observável; o critério exige *redução* de CV, não CV baixo isolado. Faixas comuns de x reportadas por combinação.
- **Seleção a posteriori?** As 4 combinações reescaladas e as 2 linhas de base foram declaradas na H5c ANTES da execução; todas reportadas.
- **k/ω como efeito de suporte?** Comparar na tabela com k/k*, que não é imposto pelo suporte do grafo.
- **Estatística:** 20 realizações do null por escala (§28); filtros anti-ruído declarados antes.

## Limitações

- n <= 60 (enumeracao exata dos nulls); 7 pontos de escala — colapso sugestivo, nao prova de limite universal.
- Faixa comum de x pode ser estreita; reportada por combinacao para julgamento honesto.
- k*_delta interpolado linearmente entre inteiros.

## Próximo Teste

Refinar: mais escalas (n intermediários), reescalas alternativas (k/√n, k/ln n) SOMENTE mediante nova hipótese registrada antes; ou pivotar para o DP por suporte primo.
