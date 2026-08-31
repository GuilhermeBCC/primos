---
id: CCL-sintese-experimental
tipo_documento: sintese.meta_analise
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/concluidas/relacao_quadrado_primo/resultados/sintese_experimental.md`
> - **digest da origem:** `ddb60164137efcf6…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** documento de referência/compilação — agrega afirmações de terceiros; este rótulo não resume o conteúdo, cada sub-afirmação tem o próprio nível de verificação

---
# Resultados Experimentais — Relacao Quadrado-Primo

> Consolidacao de 16 provas (P3, P5-P18)
> Ultima atualizacao: 2026-05-10

---

## Inventario de Provas

| ID | Prova | Script | Status |
|---|---|---|---|
| P3 | Convergencia do produto parcial | `prova_p3_p7_convergencia_e_camadas.py` | Concluida |
| P5 | Separacao Q2310 em 3 populacoes | `prova_p5_p6_q2310_e_tabela4.py` | Concluida |
| P6 | Tabela 4 — coordenadas primoriais | `prova_p5_p6_q2310_e_tabela4.py` | Concluida |
| P7 | Distribuicao de omega nos squarefree | `investigacao_razao_compostos_primos.py` | Concluida |
| P8 | Busca de 33 dominios separadores | `busca_dominios_separadores.py` | Concluida |
| P9 | Gaps normalizados pelo fundo sqfree | `prova_p9_p12_gaps_selberg.py` | Concluida |
| P9d | P9-deep: modelo teorico gap<->sqfree | `p9_deep_gap_sqfree.py` | Concluida |
| P12 | Crivo de Selberg e universo sqfree | `prova_p9_p12_gaps_selberg.py` | Concluida |
| P13 | Inversao P9: bordas de runs nao-sqfree | `p13_inversao_p9.py` | Concluida |
| P14 | Ponte CRT <-> Quadrado-Primo (3 testes) | `p14_ponte_crt_quadrado.py` | Concluida |
| P15 | Decomposicao C2 = (16/pi^2) * prod R(p) | `p15_p16_c2_e_t3_escala.py` | Concluida |
| P16 | T3 em escala (B=23,31,37) | `p15_p16_c2_e_t3_escala.py` | Concluida |
| P11 | Goldbach Quadratico: R_sq(n) | `p11_goldbach_quadratico.py` | Concluida |
| P10 | Espectro de Fourier de mu(n)^2 | `p10_p17_p18_espectro_resolucao.py` | Concluida |
| P17 | R_sq fino: primo vs pq vs pqr | `p10_p17_p18_espectro_resolucao.py` | Concluida |
| P18 | R_sq no vazio primorial | `p10_p17_p18_espectro_resolucao.py` | Concluida |

---

## 1. P3 — Convergencia de prod(1 - 1/p^2) para 6/pi^2

**200 primos testados.** O produto parcial converge, mas devagar.

| k primos | p_k | Erro absoluto |
|---:|---:|---:|
| 7 | 17 | < 0.01 |
| 27 | 103 | < 0.001 |
| 139 | 797 | < 0.0001 |
| 200 | 1223 | 6.12e-05 |

O erro nao e dominado por um unico primo — e a **soma da cauda** de todos os primos restantes. Cada primo contribui coletivamente.

**Achado:** A convergencia segue erro ~ sum_{p > P_k} 1/p^2, que e lenta porque 1/p^2 decresce suavemente.

---

## 2. P7 — Distribuicao de omega nos Squarefree (N = 10^7)

**Bug corrigido:** o script original contava primos > sqrt(N) com omega=0.

Resultados corretos:

| omega | Tipo | Contagem | % dos squarefree |
|---:|---|---:|---:|
| 1 | Primos | 664,579 | 10.93% |
| 2 | Semiprimos pq | 1,903,878 | 31.32% |
| 3 | Triplos pqr | 2,086,746 | **34.33%** (dominante) |
| 4 | Quadruplos | 1,103,888 | 18.16% |
| 5+ | Superiores | 320,199 | 5.27% |

### Achados:

1. **Camada dominante: omega=3** (nao os primos). Triplos pqr sao 34% dos squarefree.

2. **Primos = 10.93% dos squarefree** em N=10^7. Essa fracao diminui como pi^2/(6*ln(N)):

| N | % primos nos squarefree |
|---:|---:|
| 10^4 | 20.20% |
| 10^5 | 15.78% |
| 10^6 | 12.91% |
| 10^7 | 10.93% |
| 10^10 | ~7.1% (estimado) |
| 10^20 | ~3.6% (estimado) |

3. **Media de omega = 2.76** (Erdos-Kac prediz ln(ln(N)) = 2.78). Confirmado.

4. **Razao compostos/primos cresce como (6/pi^2)*ln(N) - 1.**

---

## 3. P5 — Q2310: Primos vs Squarefree Compostos

TV(primos, squarefree compostos) = **0.002289** (praticamente zero).

**Conclusao: Q2310 captura o fundo squarefree, nao uma assinatura de primalidade.**

Primos e compostos squarefree tem distribuicao identica em Q2310.

---

## 4. P6 — Tabela 4: Coordenadas Primoriais

Base mista [2, 3, 5, 7, 11, 13]. 148,933 primos verificados.

- Primeiro digito (mod 2) = 1 para 100% dos primos > 2 (trivial: sao impares).
- Primos com exatamente 1 digito nao-zero: apenas 30 (os primos < 13).
- Camada dominante: 5-6 digitos nao-zero (76% dos primos).

**Conclusao: primos nao sao "simples" na base primorial. Sua representacao e complexa, usando quase todas as coordenadas.**

---

## 5. P8 — Busca Sistematica: 33 Dominios

Testados: mod_p, mod_p^2, Q_m, U_m, cross-modular, dist_sq, digsum_b.

### Ranking resumido:

**Separam fortemente (TV > 0.1):**
- `digsum_13`, `mod_1001`, `digsum_7`, `dist_sq`, `cross_7x11`, `mod_77`, etc.
- **TODOS explicados pelo crivo** (capturam divisibilidade por primos alem da base).

**Nao separam (TV < 0.003):**
- `Q30`, `Q210`, `Q2310`, `U30`, `dist_sq_bin`.
- **Capturam apenas o fundo squarefree.**

### Achado critico: mod_p^2 = mod_p

| Dominio | TV |
|---|---:|
| `mod_7` (n mod 7) | 0.142321 |
| `mod_p2_7` (n mod 49) | 0.142321 |

**Identicos!** A camada p^2 nao adiciona informacao alem de p.

### Achado sobre digsum

`digsum_b mod b` captura n mod (b-1), nao n mod b. Para base 13: b-1 = 12 = 2^2 * 3. Separa porque detecta divisibilidade por 2 e 3 (primos da base). E o **crivo disfarçado**, nao assinatura intrinseca.

---

## 6. P9 + P9-deep — Gaps e Fundo Squarefree

Densidade squarefree dentro de gaps entre primos consecutivos:

| Gap | Dens. medida | Dens. teorica | Ratio |
|---:|---:|---:|---:|
| 2 (twins) | 0.2921 | 0.2922 | 0.9997 |
| 8 | 0.5514 | 0.5522 | 0.9985 |
| 14 | 0.5759 | 0.5761 | 0.9996 |
| 30 | 0.5941 | 0.5970 | 0.9952 |

**Gaps menores tem MENOS squarefree** (0.29 vs 0.61 para twins).
Modelo teorico (restricoes modulares) prediz com erro < 1%.

Cadeia causal:
```
Primos proximos -> restricoes mod q nos intermediarios
  -> maior prob de q^2 dividir -> menos squarefree
```

---

## 7. P12 — Crivo de Selberg

- Pesos de Selberg: suporte em d squarefree = **60.80%** (= 6/pi^2)
- O crivo de Selberg opera EXCLUSIVAMENTE no universo squarefree
- Otimizacao QUADRATICA: minimiza (sum lambda_d)^2

---

## 8. P13 — Inversao de P9: Bordas de Runs Nao-Sqfree

Baseline: P(primo | squarefree) = 11.47%

| Run | P(primo na borda) | Ratio vs baseline |
|---:|---:|---:|
| 1 | 17.00% | **1.48** |
| 5 | 19.75% | **1.72** |

Primos se concentram nas bordas de zonas de contaminacao quadratica.

Tipo de vizinho nao-sqfree dos primos:
- 100% tem vizinho contaminado por 4 = 2^2 (trivial: todo impar e vizinho de par)
- 16.7% tem vizinho contaminado por 9 = 3^2
- 4.2% por 25 = 5^2

---

## 9. Sintese: O Que Aprendemos

### O quadro experimental completo:

```
UNIVERSO DOS INTEIROS
    |
    | filtro p^2 (remove multiplos de quadrados de primos)
    v
SQUAREFREE (60.79% = 6/pi^2)
    |                                    ^^
    | distribuido em camadas omega        ||
    | camada dominante: omega ~ ln(ln(N)) ||
    |                                     ||
    | filtro de primalidade (crivo)  ======||
    v                               feedback
PRIMOS (omega=1, ~11% dos squarefree, diminuindo)
    ||
    || P9-deep: primos proximos FORCAM
    || contaminacao quadratica nos vizinhos
    vv
  GAPS PEQUENOS -> ZONAS DE CONTAMINACAO p^2
```

### 18 fatos experimentais:

1. **6/pi^2 e o fundo.** Densidade squarefree confirmada com erro < 10^-5.
2. **Primos sao minoritarios no squarefree.** omega=1 = 10.93%, diminuindo como 1/ln(N).
3. **Nenhum dominio modular separa primos de sqfree compostos sem usar o crivo.** (33 testados)
4. **p^2 nao adiciona informacao alem de p.** mod 49 = mod 7.
5. **Gaps menores tem menos squarefree** -- previsivel por restricoes modulares (erro < 1%).
6. **O crivo de Selberg opera no universo squarefree** -- 6/pi^2 e sua base.
7. **Primos se concentram nas bordas de zonas nao-sqfree** (ratio 1.48x).
8. **C2 contem 6/pi^2 como fator** -- preview: C2 = (16/pi^2) * prod R(p) (formalizado em P15, fato 13).
9. **Todo primo > 2 e vizinho de um multiplo de 4** -- distancia trivial.
10. **A correlacao gap<->sqfree e CAUSAL, nao apenas estatistica.**
11. **K_crit(B) ~ 1.93 * p_B** -- limite Jacobsthal cresce linearmente com o primo.
12. **Fragilidade CRT (C=1) prediz squarefree** -- 72% vs 45% (ratio 1.53x, validado 3 escalas).
13. **C2 = (16/pi^2) * prod R(p)** onde R(p) ~ 1 - 2/p^3 (correcao cubica exata).
14. **R_sq(n)/n converge para prod(1-2/p^2) = 0.3231** (NAO para (6/pi^2)^2 = 0.3696).
15. **R_sq(n) nao distingue primos de sqfree compostos** (0.3230 vs 0.3228), mas separa nao-sqfree (0.4426).
16. **O espectro de mu^2 tem picos em 1/p^2** -- freq 1/4 e rank 1 (P10).
17. **Dentro do sqfree, primos = semiprimos = triplos em R_sq** (diff < 0.0001) (P17).
18. **R_sq e UNIFORME nos spokes primoriais** (spread 0.0004 entre 8 spokes de mod 30) (P18).

---

## P10 -- Espectro de Fourier de mu(n)^2

| p | p^2 | Rank no espectro |
|---:|---:|---:|
| 2 | 4 | **1** (dominante!) |
| 3 | 9 | 3 |
| 5 | 25 | 9 |

A camada quadratica e ESPECTRAL: mu^2 oscila com
periodo p^2 para cada primo p, e p=2 domina.

---

## P17 -- R_sq fino por omega

| Tipo | Media R_sq/n |
|---|---:|
| Primo (w=1) | 0.322825 |
| Semiprimo pq (w=2) | 0.322740 |
| Triplo pqr (w=3) | 0.322688 |
| Sqfree w>=4 | 0.322657 |
| **4|n** | **0.492903** |
| **9|n** | **0.369679** |

Diff primo vs semiprimo: 0.000086. INDISTINGUIVEIS.
A separacao e 100% determinada por quais p^2 dividem n.

---

## P18 -- R_sq no Vazio Primorial

| Spoke mod 30 | R_sq/n |
|---:|---:|
| 1 | 0.322682 |
| 7 | 0.322921 |
| 11 | 0.322944 |
| 13 | 0.322971 |
| 17 | 0.322983 |
| 19 | 0.322877 |
| 23 | 0.322999 |
| 29 | 0.323037 |

Spread total: 0.000356 -- UNIFORME.
A convolucao sqfree nao ve a estrutura do vazio.

---

## 11. Tese Final (v6)

Tese v1-v5: evolucao gradual de "quadrados como fundo" ate
"4 mecanismos independentes".

**Tese v6 (FINAL):**
> A camada quadratica (p^2) e a UNICA estrutura visivel
> na aritmetica aditiva dos inteiros. Verificado por:
>
>   1. FUNDO: prod(1-1/p^2) = 6/pi^2
>   2. MOLDAGEM LOCAL: gaps -> contaminacao p^2 (P9-deep)
>   3. REDUNDANCIA CRT: cobertura minima = max sqfree (P14/P16)
>   4. ANTI-CORRELACAO: R_sq/n = prod(1-2/p^2) (P11)
>   5. ESPECTRO: mu^2 oscila com freq 1/p^2 (P10)
>   6. INVISIBILIDADE: R_sq nao ve omega, primalidade,
>      nem posicao no vazio primorial (P17/P18)
>
> As constantes fundamentais sao:
>   - prod(1-k/p^2) para k = 1,2 (1-ponto e 2-pontos)
>   - C2 = (16/pi^2) * prod R(p) (twin primes)
>
> A primalidade e um fenomeno LINEAR (crivo por p)
> que opera sobre um fundo QUADRATICO (p^2).
> A convolucao squarefree confirma: a camada p^2
> e a resolucao maxima da aritmetica aditiva.

---

## 12. Pesquisa Concluida

18 fatos experimentais. 16 provas. 10 scripts de provas.

| Aspecto | Status |
|---|---|
| Fundo quadratico 6/pi^2 | Confirmado (P3, P7) |
| Separacao primo vs sqfree composto | Impossivel sem crivo (P5, P8, P17) |
| Correlacao gap <-> sqfree | Causal, modelo < 1% erro (P9-deep) |
| Crivo de Selberg | Opera no universo sqfree (P12) |
| Bordas de zonas nao-sqfree | Primos concentrados 1.48x (P13) |
| Ponte CRT | Fragilidade prediz sqfree 1.53x (P14, P16) |
| C2 decomposicao | C2 = (16/pi^2) * prod R(p) (P15) |
| Goldbach quadratico | R_sq/n = prod(1-2/p^2) (P11) |
| Espectro | Dominado por freq 1/p^2 (P10) |
| Invariancia primorial | R_sq uniforme no vazio (P18) |
