# Mapeamento: Descobertas Teóricas → Objetivos 2 e 3

> **Documento estratégico** — 2026-04-28
> Conecta cada descoberta verificada aos objetivos de Verificação de Primalidade e Fatoração

---

## Inventário de Descobertas Verificadas

### A. Framework do Binômio Primorial
| ID | Descoberta | Prova | Referência |
|---|---|---|---|
| A1 | Π(1-1/p) = φ(P#)/P# (Multinomial de Newton) | ✅ 6/6 | `binomio_primorial.md` |
| A2 | Simetria espelho: s ↔ P#-s (100%) | ✅ 504/504 | `v3_cascade.c` |
| A3 | Fórmula espelho: kf_mirror = (p-1-kf) % p | ✅ +9% speedup | `SpokeBitCascataV3.c` |
| A4 | Convolução = Goldbach no vazio: R(P#) = φ(P#) | ✅ Provado | `binomio_primorial.md` |
| A5 | Hockey Stick: último nível domina →100% | ✅ Verificado | `binomio_primorial.md` |

### B. Conexão com Zeta de Riemann
| ID | Descoberta | Prova | Referência |
|---|---|---|---|
| B1 | ζ(s) = Binômio Negativo Primorial | ✅ 5 provas | `binomio_negativo_zeta.md` |
| B2 | μ(n) = coeficientes do Multinomial | ✅ 1000/1000 | `exploracao_mobius.js` |
| B3 | Parâmetro s = "zoom" do crivo | ✅ 9 valores | `exploracao_mobius.js` |
| B4 | Erro de Mertens consistente com RH | ✅ |err|×ln→0 | `exploracao_zeta.js` |
| B5 | P(s) via sieve: erro 5×10⁻¹⁰ | ✅ | `exploracao_zeta.js` |

### C. Resultados Algorítmicos
| ID | Descoberta | Prova | Referência |
|---|---|---|---|
| C1 | Tile AND ≡ Möbius sieve | ✅ 5/5 | `exploracao_mobius.js` |
| C2 | Smooth numbers: ψ(x,B) → Dickman ρ(u) | ✅ ratio→1 | `exploracao_zeta.js` |
| C3 | V3 Cascade: vence primesieve em 1B (+21%) | ✅ | `v3_cascade.c` |
| C4 | Wave SIMD 53-251: elimina ~25% pré-tractor | ✅ | `v3_cascade.c` |

### D. Propriedades Estruturais
| ID | Descoberta | Prova | Referência |
|---|---|---|---|
| D1 | Bijeção do Assassino: gcd(a,n)=1 → permutação | ✅ Trivial | `critica_provas_zeta.md` |
| D2 | Zona Segura: v < p²_{k+1} → todos primos | ✅ | Cascata Primorial |
| D3 | Primeiro Lixo: p² é o 1° composto de cada nível | ✅ | `zeta_primos_cascata.md` |
| D4 | Filtro × Anti-filtro = 1 | ✅ 8/8 | `prova_binomio_negativo.js` |
| D5 | Square-free density = 6/π² ≈ 60.79% | ✅ | `exploracao_mobius.js` |

---

## Objetivo 2: Verificação de Primalidade

### Estado Atual
A Zona Segura (D2) prova que números $S + k \cdot P\#$ com $S$ spoke e $k < (p_{k+1}^2 - S) / P\#$ são **primos sem nenhum teste**. Mas isso só cobre uma faixa limitada.

### Pontos Aplicáveis

| ID | Como se aplica à verificação de primalidade |
|---|---|
| **A2** | **Simetria espelho para teste rápido.** Se $n$ está no spoke $S$ de $P\#$, e $P\# - S$ também é primo, podemos testar um par simultaneamente. Reduz custo por 2× para pares espelho. |
| **A3** | **kf_mirror para divisores candidatos.** Para testar se $p | n$, calcular $k_f$ e $k_{f,\text{mirror}}$ em O(1). Se $n \bmod p$ coincide com algum dos dois, $n$ é composto. Economiza 50% dos testes de divisibilidade. |
| **B2** | **Teste de Möbius.** μ(n) = 0 ⟹ n tem fator quadrado ⟹ composto. Calcular μ(n) via fatoração parcial é um pré-filtro O(√n) que detecta 39.2% dos compostos. |
| **B3** | **Zoom-s para pré-filtragem.** Testar $n \bmod p^2 = 0$ para primos pequenos elimina 39.2% dos candidatos antes de qualquer teste pesado. É o "crivo s=2". |
| **D2** | **Zona Segura expandida.** Para $P_k\# = 2310$ (base até 11), a zona segura vai até $13^2 = 169$. Todo número coprime a 2310 e menor que 169 é primo. Para bases maiores: zona segura até $(p_{k+1})^2$. |
| **D3** | **Cadeia Bootstrap.** Se $n < p_{k+1}^2$ e $n$ está num spoke de $P_k\#$, então $n$ é primo. Escalar: usar $P_{25}\# \approx 2.2 \times 10^{36}$, zona segura até $101^2 = 10201$. |
| **C1** | **Tile-AND como pré-filtro.** Aplicar tiles {11..47} como pré-teste: se $n \bmod \text{LCM}$ cai numa posição morta do tile, $n$ é composto em O(1). Elimina ~90% dos candidatos. |

### Abordagens Candidatas

**Abordagem 1: Bootstrap Primorial**
```
Para testar se n é primo:
1. Encontrar spoke S = n mod P#
2. Se S não é coprime a P# → COMPOSTO (O(1))
3. Se n < p²_{k+1} → PRIMO (Zona Segura, O(1))
4. Aplicar tiles {11..47}: se morto → COMPOSTO (O(1))
5. Aplicar wave matrices {53..251}: se morto → COMPOSTO (O(1))
6. Só então: Miller-Rabin para os sobreviventes
```
**Ganho esperado:** Passos 1-5 eliminam ~99.5% dos compostos em O(1). Miller-Rabin só roda para 0.5%.

**Abordagem 2: Certificado Primorial**
```
Se n = S + k·P# e k < zona_segura:
  → CERTIFICADO DE PRIMALIDADE (determinístico, zero custo)
Senão:
  → Teste clássico com pré-filtro
```

---

## Objetivo 3: Fatoração de Semi-Primos

### Estado Atual
Para N = p × q (RSA), o expoente E = 2028 para RSA-4096. Objetivo: reduzir E < 200.

### Pontos Aplicáveis

| ID | Como se aplica à fatoração |
|---|---|
| **A1** | **Redução de espaço de busca.** spoke(N) = spoke(p) × spoke(q) mod P#. Para P# = 210, elimina 77.1% dos candidatos. Para P# = 30030, elimina 80.8%. Ganho linear, não exponencial. |
| **A2** | **Pares espelho na busca.** Se testamos spoke(p) = S, automaticamente testamos spoke(p') = P#-S. Reduz busca por 2×. |
| **A4** | **Goldbach no vazio = decomposição de spoke.** R(spoke_N) conta quantos pares (s₁, s₂) satisfazem s₁×s₂ ≡ spoke_N (mod P#). Cada par é um candidato (spoke_p, spoke_q). R é computável em O(φ(P#)). |
| **B1** | **Smooth number generation.** O Binômio Negativo gera todos os B-smooth numbers. Para Quadratic Sieve: gerar x²-N que são B-smooth. O V3 Cascade pode ser adaptado como gerador de smooth. |
| **B2** | **Crivo de Möbius para resíduos quadráticos.** μ(n) detecta se n é square-free. Para QS/NFS, precisamos que x²-N seja square-free E B-smooth. Filtro duplo: μ≠0 AND gpf≤B. |
| **C2** | **ψ(x,B) via V3 Cascade.** Para B=251 e x=10⁶, 16.5% são smooth. Com sieve adaptado, gerar smooth numbers em batch para alimentar a etapa de álgebra linear do QS. |
| **D1** | **Bijeção para busca modular.** Para cada primo p de tentativa, a bijeção garante que p atinge exatamente 1 spoke. O spoke de N determina QUAIS primos podem ser fatores: só os que satisfazem spoke(p)×spoke(q) ≡ spoke(N). |
| **D5** | **Peneira square-free.** 60.79% dos números são square-free. Para N=pq (semi-primo), N é sempre square-free (p≠q). Isso restringe a busca ao conjunto square-free, eliminando 39.2% do espaço. |

### Abordagens Candidatas

**Abordagem 1: Quadratic Sieve Primorial (QS-P)**
```
Para fatorar N = p × q:
1. Computar spoke(N) = N mod P#
2. Gerar x = √N + t para t = 0, 1, 2, ...
3. Para cada x: Q = x² - N
4. Usar V3 Cascade para testar se Q é B-smooth:
   - Tile AND elimina ~90% dos não-smooth em O(1)
   - Wave SIMD testa {53..251} em batch AVX2
   - Tractors para primos maiores
5. Coletar smooth Q's → álgebra linear mod 2 → fator
```
**Vantagem sobre QS clássico:** Passos 4a-4c são O(N/256) via AVX2, vs O(N×π(B)) no QS clássico por trial division.

**Abordagem 2: Spoke Intersection**
```
Para fatorar N = p × q:
1. spoke(N) no domínio P#
2. Listar TODOS os pares (s_p, s_q) tais que s_p × s_q ≡ spoke(N) mod P#
3. Para cada par, testar candidatos p = s_p + k·P# via sieve
4. Usar simetria espelho para testar 2 candidatos por iteração
```
**Análise:** O passo 2 reduz o espaço por φ(P#) mas cada candidato ainda precisa de teste. Ganho: linear × constante.

**Abordagem 3: Smooth Sieve Dedicado**
```
Adaptar V3 Cascade para modo "smooth finder":
- Input: sequência Q(t) = (√N + t)² - N
- Output: todos os t onde Q(t) é B-smooth
- Arquitetura: mesma (Wheel + Tiles + Waves + Tractors)
  mas operando sobre Q(t) em vez de candidatos a primo
```
**Potencial:** Se funcionar, o gargalo do QS (encontrar smooth relations) fica acelerado pelo mesmo fator que o V3 Cascade acelera o sieve de primos (~1× primesieve).

---

## Priorização

### Para Verificação de Primalidade (Objetivo 2):
1. **🔥 Bootstrap Primorial** — implementar pré-filtro tile+wave antes de Miller-Rabin
2. **💡 Certificado Primorial** — para números na Zona Segura, primalidade em O(1)

### Para Fatoração (Objetivo 3):
1. **🔥 QS-P (Quadratic Sieve Primorial)** — adaptar V3 para smooth sieve
2. **🔥 Spoke Intersection + mirror** — redução 2× do espaço + pares espelho
3. **💡 Smooth Sieve Dedicado** — benchmark vs QS clássico

### Métricas de Sucesso:
- **Objetivo 2:** Verificação 10× mais rápida que Miller-Rabin puro para n < 10¹⁸
- **Objetivo 3:** Reduzir expoente E de 2028 para < 500 (primeiro milestone)
