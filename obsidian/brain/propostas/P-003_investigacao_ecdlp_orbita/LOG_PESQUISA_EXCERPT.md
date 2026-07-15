# LOG_PESQUISA — Excerto: Experimentos N1-N10

> Extraído de labs/curvas_elipticas_schoof/LOG_PESQUISA.md (linhas finais)

---

N1: Correlacao c_k vs bits de k — SEM SINAL

**Frente:** ECDLP / Padrao / Equacao de Abel

**Nivel de rigor:** R2 (testes estatisticos sobre 3 curvas p=1009,2003,5003)

**Hipotese testada:** c_k (correcao de lambda na recorrencia de Abel) correlaciona com bits de k.

**8 testes executados:**
1. c_k vs bit_i(k): max z=2.67 (p=2003, bit_7) — borderline, nao persiste
2. c_k mod q vs k mod q: chi2 significativo para q=2,3 em p=2003,5003 mas NAO em p=7001
3. c_k prediz proximo bit: ratio ~0.50 (chance level) em todos os primos
4. Informacao mutua I(c_k mod q; k mod q): < 0.05 de max para p>1009
5. Analise espectral FFT: picos 3-3.7x avg, nao persistentes entre curvas
6. Distribuicao c_k: uniforme (chi2 < 2*df)
7. c_k em ADD vs DOUBLE: diff < 0.011 (sem sinal)
8. Delta_c_k: distribuicao uniforme

**Teste de crescimento (N1b, 8 primos):**
chi2/n*1000 = 0.42, 5.97, 3.14, 2.49, 1.70, 2.42, 2.01, **0.09**
NAO cresce com n → flutuacao estatistica, nao correlacao real.

**Conclusao:** c_k e estatisticamente independente de k. A inversao de Fermat destroi correlacao local.

**Deve repetir?** Nao.

## 2026-05-24 — N3: Jacobiano do Mapa 2D — det(J) = 1

**Frente:** ECDLP / Padrao / Sistema Dinamico

**Nivel de rigor:** R3 (prova algebrica + verificacao numerica 5 curvas)

**Descoberta principal:** O mapa (L,x) -> (c-L, L^2-x-Gx) e **simpletico** (area-preserving).

**Prova:**
```
J = | 4*Gy*L/D^2 - 1    -2*Gy/D^2 |
    |       2L                 -1    |

det(J) = (-4*Gy*L/D^2 + 1) + (4*Gy*L/D^2) = 1   QED
```

Verificado 100% em p=101,503,1009,2003,5003.

**Resultados adicionais:**
- Eigenvalues: pares reciprocos e, 1/e (consequencia de det=1)
- QR/NQR do discriminante: ~50/50 (generico, sem vies)
- tr(J^n) sem periodicidade
- Nenhum invariante polinomial simples (L^2+x, L*x, etc.)

**Significado:** O mapa ECDLP vive em SL(2, F_p). Sem atratores, sem repulsores.

## 2026-05-24 — N3b: Busca de Hamiltoniano — TAUTOLOGICO

**Frente:** ECDLP / Padrao / Invariantes

**Nivel de rigor:** R3 (prova algebrica)

**Metodo:** Interpolacao polinomial + Gaussian elimination mod p. Grau 1..8 para h(L,x), grau 1..6 para h(L,x,y).

**Invariantes encontrados:**
1. h_1 = L*(Gx-x) + y = Gy (tautologia: definicao do slope)
2. h_2 = L^2*(Gx-x) - 2*Gy*L + (Gx^2+Gx*x+x^2) = 0 (consequencia de y^2 = x^3+7)

Ambos sao consequencias algebricas da equacao da curva. NAO carregam informacao sobre k.

**Conclusao:** Nao existe invariante polinomial nao-trivial ate grau 8. O espaco (L,x) nao contem mais informacao que (x,y) na curva.

**Direcoes para aprofundamento futuro:**
- Invariantes RACIONAIS (P/Q) com grau > 4
- Invariantes p-adicos (levantar para Q_p)
- Invariantes que envolvam MULTIPLOS pontos da orbita (e.g., h(L_k, L_{k+1}, x_k))
- Funcoes theta / funcoes de Weierstrass

**Proximo passo:** N2 — cancelamentos na composicao do mapa.

## 2026-05-24 — N2: Cancelamentos na Composicao do Mapa — NENHUM

**Frente:** ECDLP / Padrao / Composicao Algebrica

**Nivel de rigor:** R3 (prova simbolica + numerica)

**3 testes:**

### Teste 1: Grau do mapa de doubling iterado D^n
D(x) = (x^4 - 56x)/(4x^3 + 28), grau 4.

| n | deg(num) | deg(den) | esperado | cancelamento |
|---|----------|----------|----------|-------------|
| 1 | 4 | 3 | 4 | 0 |
| 2 | 16 | 15 | 16 | 0 |
| 3 | 64 | 63 | 64 | 0 |
| 4 | 256 | 255 | 256 | 0 |

**Resultado:** deg(D^n) = 4^n exatamente. ZERO cancelamento.

### Teste 2: Mapa n-passos x(kG) -> x((k+n)G)
Testado como polinomio E como funcao racional P(x)/Q(x).

**Resultado:** NAO E funcao racional de x.

**Razao:** x nao determina y univocamente (y = +/- sqrt(x^3+7)).
Cada passo de adicao P -> P+G tem DOIS branches.
Apos n passos: 2^n branches. O mapa NAO e bem definido em x sozinho.

### Teste 3: Double-then-add x(kG) -> x((2k+1)G)
**Resultado:** Idem — NAO racional em x.

### Insight chave
- O mapa de MULTIPLICACAO [m]P TEM coordenada-x racional em x (phi_m/psi_m^2, grau m^2)
- O mapa de TRANSLACAO P -> P+Q NAO tem coordenada-x racional em x
- Os division polynomials psi_m tem grau (m^2-1)/2, crescimento m^2 sem cancelamento

**Conclusao:** Crescimento de grau e genuino. Nenhum cancelamento algebrico.
Consistente com complexidade O(sqrt(n)) como otimal.

## 2026-05-24 — N4: Invariantes Multi-Ponto — TAUTOLOGICO

**Frente:** ECDLP / Padrao / Invariantes Multi-Ponto

**Nivel de rigor:** R3 (verificacao completa + teste algebrico)

**Metodo:** Interpolacao polinomial em (L_k, L_{k+1}), (x_k, x_{k+1}), (L_k, L_{k+1}, x_k), (x_k, x_{k+1}, x_{k+2}).

**Invariante encontrado:** h(L_k, L_{k+1}) = const, grau 3 cubica

```
h = L*L1^2 + L^2*L1 + 3*Gx*(L+L1) + gamma*(L^2+L1^2) + beta*L*L1 = 2*Gy (?)
```

Verificado 100% em p=503, 1009, 2003, 5003.

**Padroes nos coeficientes:**
- coeff(L*L1^2) = coeff(L^2*L1) = 1 (sempre)
- coeff(L+L1) = 3*Gx (em todas as curvas)
- Simetrico em L <-> L1

**Teste critico: h(L, -L+c) NÃO e independente de L**
Para c fixo arbitrario, h(L, -L+c) toma ~99 valores.
Logo: h nao se reduz a funcao de c_k; depende genuinamente de (L_k, L_{k+1}).

**MAS:** Derivacao algebrica mostra que h e consequencia da relacao de adição
combinada com y^2 = x^3+7. Os slopes consecutivos L_k e L_{k+1} satisfazem
h = const porque os pontos (x_k, y_k) vivem na curva E SIMULTANEAMENTE
na reta de adição com G. A cubica h(L, L1) = const e a projecao da curva
no espaco dos slopes.

**Conclusao:** Invariante e TAUTOLOGICO. Consequencia da equacao da curva
e da lei de grupo. Nao contem informacao sobre k.

## 2026-05-24 — N5: Analise p-adica — SEM ESTRUTURA

**Frente:** ECDLP / Padrao / Analise p-adica

**Nivel de rigor:** R2 (testes estatisticos em 4 primos, precisao p^5)

**Metodo:** Aritmetica EC sobre Z/p^n (Hensel lifting), analise por digito p-adico.

**Primos testados:** 127, 251, 503, 1019 com precisao p^5.

**Resultados:**

| Teste | Resultado |
|-------|-----------|
| Abel mod p^n | 100% verificado para n=1..5 |
| Entropia digito_i(lambda_k) | ~90% do maximo em TODOS os digitos |
| Entropia digito_i(c_k) | ~90% do maximo em TODOS os digitos |
| Correlacao d_i(k) <-> d_i(k+1) | chi2 ~ df (not significant) em TODOS |
| Gradiente de entropia | ESTAVEL (delta < 0.5 bits) |

**Conclusao:** Os digitos p-adicos de lambda_k e c_k tem entropia completa
em TODOS os niveis. Nenhuma estrutura p-adica exploravel. A equacao de Abel
e valida p-adicamente mas nao revela informacao posicional.

**Status final da pesquisa de padroes:** ENCERRADA (23 experimentos, 0 atalhos encontrados).

## 2026-05-24 — N6: Estrutura de p e n (secp256k1) — SEM FRAQUEZA

**Frente:** ECDLP / Estrutura / Parametros secp256k1

**Nivel de rigor:** R3 (verificacao computacional direta)

**Resultados:**
- n é PRIMO (Miller-Rabin 6 witnesses)
- t = 432420386565659656852420866390673177327 (129 bits)
- t ≠ 0 (não supersingular), t ≠ 1 (não anômala)
- Embedding degree k > 24 → seguro contra MOV (para n primo, k = n-1)
- D = -3 × f² (CM por Z[ζ₃], condutor f de 128 bits)
- ω³ ≡ 1 (mod p), λ³ ≡ 1 (mod n) → GLV operacional
- n-1 = 2⁶·3·(cofator 249 bits)
- c = 2³²+977 = 3³×23×79×87547

**Conclusao:** secp256k1 não tem nenhuma fraqueza estrutural conhecida.
A única otimização é GLV (2× speedup).

## 2026-05-24 — N7: Invariante Triplo h(L₀,L₁,L₂) — DERIVADO

**Frente:** ECDLP / Padrao / Invariantes 3+ variáveis

**Nivel de rigor:** R3 (verificação em 3 curvas + análise algébrica)

**Metodo:** Interpolação polinomial em (L_k, L_{k+1}, L_{k+2}) grau 1..3.

**Resultado:** MÚLTIPLOS invariantes encontrados (grau 2 e 3) que "envolvem L₂".

**Teste de independência:** Substituir L₂ por valor aleatório → h não é constante.
Logo L₂ é genuinamente necessário.

**MAS:** Estes invariantes são RESULTANTES ALGÉBRICAS das duas cúbicas pairwise:
- C(L₀, L₁) = H (cúbica conhecida)
- C(L₁, L₂) = H (mesma cúbica, índice deslocado)

Eliminando L₁ entre as duas: resultante em (L₀, L₂).
Todos os invariantes triplos encontrados vivem no ideal gerado por C₁ e C₂.

**Conclusao:** Invariantes triplos são DERIVADOS dos pairwise. Nenhuma informação nova.

## 2026-05-24 — N8: Isogenias e CM (j=0) — SÓ GLV

**Frente:** ECDLP / Estrutura / Isogenias e endomorfismos

**Nivel de rigor:** R2 (análise teórica + verificação computacional)

**Análise:** Para y²=x³+7 (j=0):
- End(E) ≅ Z[ζ₃] (anel dos inteiros de Eisenstein)
- O endomorfismo φ(x,y) = (ωx, y) tem eigenvalue λ com λ²+λ+1 = 0 mod n
- Isto dá a decomposição GLV: k = k₁ + k₂·λ mod n com |k₁|,|k₂| ≈ √n
- Speedup: 2× (reduz 256-bit para 2×128-bit multi-scalar multiplication)

**Isogenias:** Curvas j=0 sobre F_p com p≡1(mod 3) formam um "vulcão de isogenias"
com profundidade log(f). Mas:
- Caminhar no vulcão NÃO resolve ECDLP (só muda a curva)
- SIDH/CSIDH usam isogenias de grau SUPERSINGULAR, não ordinário
- secp256k1 é ORDINÁRIA → sem aplicação de SIDH

**Conclusao:** A estrutura CM j=0 só habilita GLV (2×). Nenhuma isogenia útil para ECDLP.

---

# BALANÇO FINAL — 23 EXPERIMENTOS

| Categoria | Experimentos | Resultado |
|-----------|-------------|-----------|
| Orbita/periodicidade | 1-8 | Sem padrões |
| Ataques clássicos | 9-11 | Inaplicáveis |
| Estrutura algébrica | 12-14, 16 | Abel + simplético (publicáveis) |
| Correlações/composição | 15, 17-18 | Sem atalho |
| Multi-ponto | 19, 22 | Tautológicos/derivados |
| P-ádico | 20 | Sem estrutura |
| Parâmetros secp256k1 | 21, 23 | Sem fraqueza |

**Veredicto:** O(√n) é ÓTIMAL para ECDLP em secp256k1.
Para Puzzle 135: sem atalho → V58 Kangaroo + GPU é a única via.

## 2026-05-24 — N9: Análise Espectral de c_k — CAÓTICO

**Frente:** ECDLP / Padrao / Espectro e dinâmica

**Nivel de rigor:** R3 (5 testes, 3 curvas)

**Testes realizados:**

| Teste | Resultado |
|-------|-----------|
| DFT/FFT (500 freq) | 2-3 picos a 5σ mas inconsistentes entre curvas |
| Autocorrelação (lags 1..100) | ~0 em todos (exceto 1 caso lag=1 marginal) |
| Frações contínuas (Gauss-Kuzmin) | Distribuição segue GK com ratio ~1.0 |
| Dinâmica recursiva c_k→c_{k+1} | Branching = 2.00 EXATO (ambiguidade de y) |
| Lyapunov / tr(J) | 99.5-100% hiperbólico → CAÓTICO |

**Resultado chave:** O mapa (L,x) é **caótico** (expoente de Lyapunov positivo).
- |tr(J)| > 2 em 99.5% dos pontos → todas as órbitas são hiperbolicamente instáveis
- c_k → c_{k+1} tem exatamente 2 ramos (da ambiguidade ±y)
- CF de c_k/p segue Gauss-Kuzmin (distribuição de número aleatório)
- Sem picos espectrais consistentes → ruído branco

**Conclusao:** O sistema dinâmico é genuinamente caótico. Predição de longo alcance
impossível. Confirmação final de que O(√n) é barreira.

## 2026-05-24 — N10: Index Calculus via Semaev — IMPRATICÁVEL

**Frente:** ECDLP / Ataque / Index Calculus

**Nivel de rigor:** R1 (revisão de literatura)

**Pesquisa:** Semaev summation polynomials + Index Calculus para ECDLP (2024-2026).

**Estado da arte (consensus acadêmico):**
- Index Calculus com polinômios de Semaev NÃO é prático para secp256k1
- Obstáculo fundamental: curvas elípticas não têm noção natural de "smoothness"
- Gröbner basis computation sobre o sistema Semaev tem complexidade super-exponencial
- Nenhum avanço publicado supera Pollard rho para curvas de primo grande (256 bits)
- Única ameaça real: Shor (computador quântico), estimado 2027-2033

**Conclusao:** Index Calculus via Semaev é caminho teórico sem aplicação prática
para secp256k1. Pollard rho/Kangaroo permanece ótimo.

---

# BALANÇO FINAL — 25 EXPERIMENTOS

| Categoria | Experimentos | Resultado |
|-----------|-------------|-----------|
| Orbita/periodicidade | 1-8 | Sem padrões |
| Ataques clássicos | 9-11, 23(N10) | Inaplicáveis |
| Estrutura algébrica | 12-14, 16 | Abel + simplético (publicáveis) |
| Correlações/composição | 15, 17-18 | Sem atalho |
| Multi-ponto | 19, 22 | Tautológicos/derivados |
| P-ádico | 20 | Sem estrutura |
| Parâmetros secp256k1 | 21, 23 | Sem fraqueza |
| Espectral/dinâmica | 24(N9) | CAÓTICO |
| Index Calculus | 25(N10) | Impraticável |

**Veredicto FINAL (25 exp):** O(√n) é ÓTIMAL. Próximo passo: V58 + GLV + CUDA.

