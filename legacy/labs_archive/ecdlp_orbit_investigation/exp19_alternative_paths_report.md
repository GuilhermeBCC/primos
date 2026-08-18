# 🔬 Relatório: Caminhos Alternativos para PROD→SUM — Exp 19
# Status: 22 Maio 2026

> Investigação de 5 direções alternativas para contornar a barreira PROD→SUM no ECDLP.

---

## Contexto

Sabemos que:
- **PROD** `c_k` é computável em **O(log M)** via telescoping de `ψ_m`
- **SUM** `c_k` = `2Gy · Σ ψ_j²/(ψ_{j-1}·ψ_{j+1})` = `2Gy · Σ 1/(Gx - x(j·G))`
- A soma **não telescopa diretamente** (Exp 18)

**Pergunta**: existem caminhos alternativos?

---

## 5 Direções Investigadas

### Direção A: Doubling Formula — S(2M) = f(S(M), ψ window)

> Se existisse uma relação `S(2M) = f(S(M), ψ_M, ψ_{2M}, ...)`, poderíamos computar S em O(log² M) via doubling ladder.

**Resultado**: ❌ Sem padrão encontrado.

O "chunk" `S(2M) - S(M)` não tem relação simples com as janelas ψ em M e 2M. A razão: o chunk envolve ψ_j para j=M+1..2M (termos intermediários que o doubling ladder PULA).

---

### Direção B: Chunk Sum — F(ψ_a, ψ_b) para [a,b] arbitrário

> Se `Σ_{j=a}^{b} t_j = F(ψ_{a-1}, ψ_a, ψ_b, ψ_{b+1})`, binary splitting daria O(log M).

**Resultado**: ❌ Zero conflitos → F existe **em princípio** mas é de grau alto.

Na curva p=97 (n=79): cada par de boundaries (ψ_{a-1}, ψ_a, ψ_b, ψ_{b+1}) é ÚNICO, então não há contra-exemplo, mas também não há redundância para inferir F. O "grau" efetivo de F cresce com b-a.

---

### Direção C: Somas Alternativas que Telescopam

Testadas:
| Soma | Telescopa? |
|------|-----------|
| `Σ t_j` (o que queremos) | ❌ |
| `Σ 1/t_j = Σ (Gx - x_j)` | ✅ Trivial (= M·Gx - Σx_j) |
| `PROD t_j` | ✅ Via ψ |
| `Σ (t_j - 1)` | ❌ |
| `Σ 1/t_j` | ❌ (não telescopa per se) |

**Insight**: `Σ 1/t_j = Σ d_j = e₁` (soma dos valores) e `PROD t_j⁻¹ = PROD d_j = e_{M-1}` (produto). Conhecemos o **produto** em O(log M) mas precisamos da **soma de reciprocals**. Newton's identities ligam ambos mas requerem TODOS os `p_k = Σ d_j^k`.

---

### Direção D: Identidades EDS (Somos)

A identidade fundamental das EDS:
```
ψ_{m+n}·ψ_{m-n} = ψ_{m+1}·ψ_{m-1}·ψ_n² - ψ_{n+1}·ψ_{n-1}·ψ_m²
```

**Verificada**: ✅ para todos m,n testados.

Permite computar `ψ_{m+n}` a partir de janelas em m e n. MAS: `d_{m+n}` (a diferença) NÃO é uma função simples de `d_m, d_n`:
```
d_{m+n}/(d_m · d_n) varia com m,n — não é constante
```

---

### Direção E: Decomposição via Endomorfismo ω³=1

Para `y² = x³ + b`, o endomorfismo `φ(x,y) = (ωx, y)` com `ω³ = 1 mod p` particiona a soma:
```
S = S₀ + S₁ + S₂   (por j mod 3)
```

**Resultado parcial**: S₀ = S₁ na curva p=97, mas NÃO universalmente.

**Identidade algébrica verificada** (para cada ponto individual):
```
1/(a-x) + 1/(a-ωx) + 1/(a-ω²x) = 3a²/(a³ - ax² - x³)
```
Usando `x³ = y² - b`:
```
= 3a²/(a³ + b - ax² - y²)
= 3Gx²/(Gy² - Gx·x² - y²)
```

Esta reduz 3 termos a 1, mas o resultado depende de `(x,y)` — NÃO elimina a iteração.

---

## Descoberta Bônus: S_total = 0 (Grupo Completo)

Para `Σ_{j=2}^{n-2} 1/(Gx-x_j)` sobre o grupo completo:

| p | n | S_total |
|---|---|---------|
| 53 | 54 | **0** |
| 199 | 189 | **0** |
| 503 | 504 | **0** |
| 97 | 79 | 28 |
| 997 | 1057 | 891 |

**Padrão**: S_total = 0 ocorre frequentemente mas NÃO universalmente. Depende da relação entre o gerador G e a estrutura do grupo. Quando G gera um subgrupo de ordem divisível por 3, a simetria ω tende a cancelar a soma.

---

## Conclusão

| Direção | Resultado | Próximo Passo |
|---------|----------|---------------|
| A. Doubling formula | ❌ Sem atalho | Descartada |
| B. Chunk sum F(ψ) | ❌ F existe mas grau alto | Descartada |
| C. Somas alternativas | ❌ Nenhuma telescopa | Descartada |
| D. EDS/Somos | ❌ d_{m+n} ≠ f(d_m, d_n) | Descartada |
| E. Endomorfismo ω | 🔶 Reduz 3→1 mas mantém iteração | Marginal |

> [!IMPORTANT]
> **Nenhuma das 5 direções produz um atalho sub-linear para SUM.**
> 
> A barreira é **algébrica**: somar reciprocals de uma sequência não-linear (EDS)
> é fundamentalmente diferente de multiplicá-los. A multiplicação telescopa;
> a adição não — e não há transformação conhecida que contorne isso em F_p.

---

## Caminhos Restantes (Teóricos)

Estes NÃO foram testados e requerem matemática avançada:

1. **Multipoint evaluation** em O(M log² M) — mais rápido que O(M) mas não O(log M)
2. **Sumcheck via pairings** — Weil/Tate pairings acumulam PRODUTO (Miller), não SOMA
3. **p-adic integration** — integral de Teitelbaum/Coleman; funciona sobre Q_p, não F_p
4. **Motivic cohomology** — conexão entre S(M) e L-functions da curva (Birch/Swinnerton-Dyer)
5. **Spectral methods** — Fourier sobre E(F_p) via caracteres do grupo; requer O(n) ou FFT

Todos estes ou são O(M) ou requerem maquinaria que não se aplica a F_p.
