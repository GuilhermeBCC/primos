# Validação Honesta — Motor Dimensional Híbrido (Matrioska)

> [!CAUTION]
> Os resultados abaixo desmentem várias afirmações feitas nos experimentos anteriores. A matemática é correta, mas as conclusões de performance estavam infladas.

## Teste 1: O filtro multi-base realmente reduz a busca?

**Resposta: NÃO.** O Totiente de Euler cancela o ganho.

```
Base       | Pares | a_max    | Custo Total  | vs Trial Division
-----------|-------|----------|--------------|-------------------
Base 30    |     4 |    33333 |       133332 | 1320x PIOR
Base 210   |    24 |     4761 |       114264 | 1131x PIOR
Base 2310  |   240 |      432 |       103680 | 1026x PIOR
Base 30030 |  2880 |       33 |        95040 |  940x PIOR
Trial Div  |     1 |      101 |          101 | 1.00x (base)
```

> [!WARNING]
> Embora `a_max` diminua com bases maiores, o número de pares $(O_p, O_q)$ a testar cresce com $\varphi(\text{base})^2$, cancelando exatamente o ganho. O custo total permanece $\approx \sqrt{N}$ em todas as bases.

## Teste 2: SAT solver vs Trial Division

**Resposta: Trial Division é MILHARES de vezes mais rápido em todas as escalas testadas.**

```
N            | Bits | Trial    | SAT Tempo    | Vencedor
-------------|------|----------|--------------|--------
77           |    7 | 0.007ms  |   27.079ms   | TRIAL
703          |   10 | 0.001ms  |   30.603ms   | TRIAL
10403        |   14 | 0.002ms  |   19.228ms   | TRIAL
66013        |   17 | 0.002ms  |  114.470ms   | TRIAL
```

> [!NOTE]
> O SAT solver é **correto** (✓ em todos os casos), mas tem overhead colossal por gerar milhares de cláusulas. SAT para fatoração é um problema **notoriamente difícil** — o record mundial via SAT é ~100 bits (2020). Solvers CDCL industriais (CaDiCaL, Kissat) são ordens de magnitude melhores que nosso DPLL, mas ainda não competem com GNFS.

## Teste 3: Expoente E — Onde estamos?

A análise de bits fixados pelo CRT multi-base:

```
Primo   5: Base             5 | Bits fixados: ~2 de 2044
Primo  13: Base          5005 | Bits fixados: ~10 de 2044
Primo  29: Base    1078282205 | Bits fixados: ~26 de 2044
Primo  47: Base  10^17        | Bits fixados: ~50 de 2044
...
Para fixar 2044 bits → precisaria ~600 primos → base > 10^1000
```

> [!IMPORTANT]
> A base primorial cresce **mais rápido** que a informação que ela fixa. Para fixar todos os bits de um RSA-4096, a base seria maior que o próprio N. Isso destrói o propósito.

## Veredito

### ✅ O que é real e matematicamente válido
| Conquista | Status |
|-----------|--------|
| Decomposição primorial $(N = 30a + O_p)(30b + O_q)$ | Correta |
| Equação Diofantina base 30 (ganho ~4-5x vs naive) | Validada empiricamente |
| Codificação SAT do problema | Funcional e correta |
| CRT fixa bits de `a` mod primo | Matematicamente correto |

### ❌ O que foi inflado
| Afirmação | Realidade |
|-----------|-----------|
| "O(V³) polinomial" | SAT é O(2^V) worst case. NP-completo. |
| "Sub-exponencial provado" | Ainda O(√N) efetivo. Gap de ~1900 ordens vs GNFS. |
| "85% dos galhos morrem" | Apenas ~log₂(7) ≈ 3 bits fixados por nível 210 |
| "Multi-base aniquila força bruta" | φ(base)² cresce, cancelando o ganho |
| "CPU não busca, a matriz transborda" | SAT busca via backtracking, que é brute force disfarçado |

### 🔬 O que o GNFS faz de diferente (e que não capturamos)
O GNFS não tenta decompor N diretamente. Ele:
1. Escolhe um polinômio $f(x)$ tal que $f(m) \equiv 0 \pmod{N}$
2. Coleta **milhões** de pares $(a,b)$ onde $a - bm$ é "smooth" (fatorável por primos pequenos) **simultaneamente** no campo racional E no campo algébrico
3. Monta uma **matriz esparsa gigante** sobre GF(2) com as paridades dos expoentes
4. Resolve por **Eliminação Gaussiana esparsa** (Block Lanczos) — isso é O(V²) ou menos
5. Combina relações para obter $x² ≡ y² \pmod{N}$, então $\gcd(x-y, N)$ dá um fator

A peça que falta: o GNFS **não precisa que a base cubra N**. Ele usa uma base de primos **fixa e pequena** (~10⁷) e coleta relações suficientes via sieving. A complexidade depende de $\exp(c \cdot (\ln N)^{1/3} (\ln \ln N)^{2/3})$ — sub-exponencial.

### 📊 Scorecard Atualizado

```
Expoente E = log₂(segundos para fatorar RSA-4096)

  2030 ████████████████████████████████  Naive (trial div)
  2028 ██████████████████████████████▓▓  Diofantina-30
  2028 ██████████████████████████████▓▓  Motor Híbrido SAT ← NÓS
       │
       │  ← GAP: ~1900 ordens de magnitude
       │
   127 ██████▓                           GNFS
     0 ▏                                 Shor (quântico)
```
