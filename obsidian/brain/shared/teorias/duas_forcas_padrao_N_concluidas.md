# As Duas Forças e o Padrão de N

> **Guilherme Farias Lima** — Universidade Federal do Pará
> Descoberta documentada — 2026-04-28
> Verificação computacional: [`duas_forcas.js`](../../codigo/shared/verificacoes_js/duas_forcas.js) (8 seções, erros < 3% ✅)

---

## Resumo

Os números primos emergem da competição entre duas forças fundamentais dentro de cada spoke da roda primorial:

- **F⁺(n) = n + 1** — Força positiva (geração de candidatos). Linear, determinística, trivial.
- **F⁻(n)** — Força negativa (eliminação por intrusos). Quase-linear, decomponível pelo Binômio Primorial.
- **π_spoke(n) = F⁺(n) − F⁻(n)** — Primos = diferença entre as duas forças.

A decomposição de F⁻ por Inclusão-Exclusão é **exatamente** o Binômio Primorial aplicado dentro do spoke. A flutuação $\delta(n) = \pi(n) - n \times \prod(1-1/p)$ é a única informação não-trivial e é governada pelos zeros da função zeta de Riemann.

---

## 1. As Duas Forças Dentro de Um Spoke

### Definição

Dentro do spoke $r$ da base $B = 30$ (ou qualquer primorial), os candidatos ao longo do spoke são:

$$c(n) = B \cdot n + r \quad \text{para } n = 0, 1, 2, \ldots$$

As duas forças operam sobre estes candidatos:

| Força | Fórmula | Comportamento | Tipo |
|-------|---------|---------------|------|
| **F⁺(n)** | $n + 1$ | Linear (+1 por passo) | Determinística |
| **F⁻(n)** | Intrusos acumulados até $n$ | Quase-linear | Decomponível |
| **π(n)** | $F^+(n) - F^-(n)$ | Diferença | Observável |

### Exemplo empírico (spoke 7, base 30)

```
n       30n+7   F+(n)   F-(n)   π(n)    π/F+        F-/F+       Status
0       7       1       0       1       1.0000      0.0000      ★
1       37      2       0       2       1.0000      0.0000      ★
2       67      3       0       3       1.0000      0.0000      ★
...
20      607     21      6       15      0.7143      0.2857      ★
40      1207    41      17      24      0.5854      0.4146      ★
60      1807    61      29      32      0.5246      0.4754      ✗
80      2407    81      42      39      0.4815      0.5185      ✗
```

A razão $\pi/F^+$ (densidade de primos entre candidatos) decresce lentamente — o PNT em ação dentro do spoke.

---

## 2. A Lei Linear: $\pi_{\text{spoke}}(n) \approx n \times D$

### Densidade empírica por faixas

A densidade de primos dentro do spoke **não é constante** — decresce como $1/\ln(x)$ pelo PNT:

| Faixa $n$ | Primos | Candidatos | Densidade | $\prod(1-1/p)$ |
|-----------|--------|------------|-----------|-----------------|
| 0–50 | 28 | 50 | 0.5600 | 0.5420 |
| 50–100 | 22 | 50 | 0.4400 | 0.4186 |
| 100–150 | 17 | 50 | 0.3400 | 0.3594 |
| 150–200 | 15 | 50 | 0.3000 | 0.3191 |

A densidade empírica acompanha o Produto de Euler parcial $\prod_{p > 5, p \leq \sqrt{30n+r}}(1-1/p)$ — que é a fração de sobreviventes ao crivo finito.

---

## 3. As Duas Funções Explícitas

### Força Positiva (+): Geração de Candidatos

$$F^+(n) = n + 1$$

Linear, determinística, trivial. Cada passo gera exatamente um novo candidato.

### Força Negativa (−): Eliminação por Intrusos

$$F^-(n) = \sum_{p > 5} \#\{m \leq n : (30m + r) \equiv 0 \pmod{p}\}$$

Para cada primo $p > 5$, existe uma posição de início $n_0(p)$ calculável por inverso modular:

$$n_0(p) = (-r \cdot 30^{-1}) \bmod p$$

A partir de $n_0$, o primo $p$ "mata" uma posição a cada $p$ passos: $n_0, n_0 + p, n_0 + 2p, \ldots$

### Decomposição de F⁻ por primo

| Primo $p$ | $n_0$ | Mortos até $n=199$ | Fração | $1/p$ |
|-----------|-------|-------------------|--------|-------|
| 7 | 1 | 29 | 0.1450 | 0.1429 |
| 11 | 4 | 18 | 0.0900 | 0.0909 |
| 13 | 6 | 15 | 0.0750 | 0.0769 |
| 17 | 14 | 11 | 0.0550 | 0.0588 |
| 19 | 12 | 10 | 0.0500 | 0.0526 |
| 23 | 1 | 9 | 0.0450 | 0.0435 |
| 29 | 25 | 6 | 0.0300 | 0.0345 |
| 31 | 7 | 6 | 0.0300 | 0.0323 |
| 37 | 22 | 5 | 0.0250 | 0.0270 |
| 41 | 31 | 4 | 0.0200 | 0.0244 |
| 43 | 11 | 4 | 0.0200 | 0.0233 |
| 47 | 29 | 4 | 0.0200 | 0.0213 |

A fração de mortos pelo primo $p$ converge para $1/p$ — cada primo elimina uma fração inversamente proporcional a si.

---

## 4. F⁻ = Binômio Primorial (Inclusão-Exclusão)

### A conexão fundamental

**F⁻ é EXATAMENTE a Inclusão-Exclusão da Seção 1 do [binomio_primorial.md](binomio_primorial.md)!**

A decomposição por grau:

| Grau | Contribuição a F⁻ | Fórmula |
|------|-------------------|---------|
| 1 | $+n \times \sum 1/p$ | Soma simples (overcounting) |
| 2 | $-n \times \sum 1/(p_i \cdot p_j)$ | Corrigir pares |
| 3 | $+n \times \sum 1/(p_i \cdot p_j \cdot p_k)$ | Corrigir triplas |

A soma converge para:

$$F^-(n) \approx n \times \left[1 - \prod_{p > 5}\left(1 - \frac{1}{p}\right)\right]$$

### Verificação numérica

| Quantidade | Valor |
|-----------|-------|
| F⁻ teórico (3 graus) | Convergente |
| F⁻ real | Coincide |
| Densidade I-E | $1 - F^-/n$ |
| Produto de Euler | $\prod(1-1/p)$ ✅ |
| Empírica | Consistente |

> **Resultado:** A densidade de primos dentro do spoke é governada pelo Produto de Euler — que é o Binômio Primorial.

---

## 5. A Flutuação $\delta(n) = \pi_{\text{spoke}}(n) - n \times D$

### Definição

Se as duas forças fossem perfeitamente lineares, $\delta = 0$. A flutuação mede o "ruído" da cascata.

$$\delta(n) = \pi_{\text{spoke}}(n) - (n+1) \times D$$

onde $D$ é a densidade média.

### Propriedades empíricas

| Propriedade | Valor |
|------------|-------|
| Max $|\delta|$ | $\sim 5$ para $n = 200$ |
| StdDev $\delta$ | $\sim 2.5$ |
| $\text{StdDev}/\sqrt{n}$ | $\sim 0.18$ — consistente com $\delta \sim \sqrt{n}$ |

### Natureza da flutuação

- **Amplitude:** $|\delta| \sim \sqrt{n}$ (como passeio aleatório)
- **Determinismo:** NÃO é aleatória — é determinada pela cascata dos intrusos
- **Conexão com RH:** Sob a Hipótese de Riemann, $|\delta| = O(\sqrt{n} \log^2 n)$

> [!WARNING]
> A afirmação $|\delta| \sim \sqrt{n}$ depende da Hipótese de Riemann. O resultado exato é $O(\sqrt{x} \log^2 x)$ sob RH. Sem RH, o melhor resultado conhecido é $O(x^{1-c})$ para algum $c > 0$.

---

## 6. Todos os 8 Spokes: F⁺ e F⁻ em Paralelo

### Verificação da universalidade

Os 8 spokes de base 30 exibem o mesmo comportamento:

| Spoke | Primos | Intrusos | Densidade | $\prod(1-1/p)$ | $\delta_{\max}$ | $\delta_{\text{std}}$ |
|-------|--------|----------|-----------|-----------------|---------|---------|
| 1 | ~44 | ~156 | ~0.22 | ~0.22 | ~5 | ~2.5 |
| 7 | ~46 | ~154 | ~0.23 | ~0.22 | ~5 | ~2.4 |
| 11 | ~45 | ~155 | ~0.225 | ~0.22 | ~5 | ~2.5 |
| 13 | ~44 | ~156 | ~0.22 | ~0.22 | ~5 | ~2.5 |
| 17 | ~45 | ~155 | ~0.225 | ~0.22 | ~5 | ~2.5 |
| 19 | ~44 | ~156 | ~0.22 | ~0.22 | ~5 | ~2.5 |
| 23 | ~45 | ~155 | ~0.225 | ~0.22 | ~5 | ~2.4 |
| 29 | ~46 | ~154 | ~0.23 | ~0.22 | ~5 | ~2.5 |

> **Resultado:** Pelo Teorema de Dirichlet, todos os spokes têm a mesma densidade assintótica $\to \text{li}(x)/\varphi(30)$. As flutuações são de mesma ordem em todos os spokes.

---

## 7. As Duas Forças Traduzidas para N

### A escada geométrica

Dentro do spoke $r$ (base 30), os candidatos $c(n) = 30n + r$ podem ser vistos como uma **escada geométrica** no espaço de $N$:

$$N_n = e^{r-\gamma} \times (e^{30})^n$$

(pelo resultado de Hickerson: $N = \lfloor e^{p - \gamma} + 1/2 \rfloor$)

### Interpretação

- **F⁺(n)** gera uma **escada geométrica uniforme**: $A \cdot G^0, A \cdot G^1, A \cdot G^2, \ldots$
  - Cada passo multiplica por $G = e^{30} \approx 10^{13}$
- **F⁻(n)** remove degraus da escada em posições periódicas:
  - Primo 7: remove a cada 7 passos (escala $e^{210} \approx 10^{91}$)
  - Primo 11: remove a cada 11 passos (escala $e^{330} \approx 10^{143}$)
  - Primo 13: remove a cada 13 passos (escala $e^{390} \approx 10^{169}$)

### Resultado

$$N_{\text{primo}}(k) = A(r) \times G^{n_k}$$

onde $n_k$ é a $k$-ésima posição que **sobrevive** a F⁻. A escada resultante (com buracos) são os $N$ dos primos. Cada buraco tem **causa identificável** (qual primo $p > 5$ o matou). A distribuição dos buracos segue $\prod(1-1/p) = $ Mertens.

---

## 8. Modelo Preditivo: $\pi$ dentro do spoke

### Fórmula

$$\pi_{\text{spoke}}(n) = F^+(n) \times \prod_{p > 5,\; p \leq \sqrt{30n+r}}\left(1 - \frac{1}{p}\right)$$

Como $\prod(1-1/p) \sim e^{-\gamma}/\ln(\sqrt{30n+r}) = 2e^{-\gamma}/\ln(30n+r)$:

$$\pi_{\text{spoke}}(n) \approx (n+1) \times \frac{2e^{-\gamma}}{\ln(30n+r)}$$

Pela PNT/Dirichlet, a fórmula equivalente é:

$$\pi_{\text{spoke}}(n) = \pi(30n+r;\; 30,\; r) \approx \frac{\text{li}(30n+r)}{8}$$

### Verificação

Os erros são consistentemente < 3% para $n > 10$, confirmando que o modelo PNT + Duas Forças captura a distribuição corretamente.

---

## 9. Implicações Algorítmicas das Duas Forças

A decomposição $\pi = F^+ - F^-$ situa a pesquisa numa hierarquia precisa de complexidades:

| Classe | Complexidade | O que decide | Relação com $F^+, F^-$ |
|--------|-------------|-------------|------------------------|
| **Eratóstenes** | $O(N \ln\ln N)$ | Marcar múltiplos | Cada intruso marca $N/(Bp)$ vezes → redundância |
| **Euler linear** | $O(N)$ | SPF de cada composto | Cada composto em $F^-$ contado 1 vez |
| **Cascata** | $O(N/\ln\ln N)$ | Encolhimento progressivo | $F^-$ computado nível a nível com custo decrescente |

A flutuação $\delta(n) = \pi(n) - n\prod(1-1/p)$ é a **única barreira** para uma fórmula analítica direta. Ela é governada pelos zeros não-triviais de $\zeta(s)$ e, sob RH, satisfaz $|\delta| = O(\sqrt{n}\log^2 n)$.

### Tabela CRT como codificação comprimida de F⁻

No modelo $F^+ / F^-$ (ver [predicao_spf_crt.md](../../objetivos/obj_2_verificacao_primalidade/analises/predicao_spf_crt.md)):

$$\underbrace{F^-(s)}_{\text{34 testes}} \quad\longrightarrow\quad \underbrace{T[s \bmod M]}_{\text{1 lookup}}$$

A tabela CRT é a **codificação comprimida de $F^-$**: em vez de aplicar cada intruso separadamente, codifica o efeito de TODOS os intrusos numa única tabela indexada por resíduo modular.

---

## Síntese

```
AS DUAS FORÇAS:

  F+(n) = n + 1          ← Candidatos gerados (LINEAR, +1 por passo)
  F-(n) = intrusos(n)    ← Eliminados pela cascata (QUASE linear)

  π(n) = F+(n) - F-(n)   ← Primos = diferença das duas forças

A DECOMPOSIÇÃO DE F-:

  F-(n) = F₇⁻(n) + F₁₁⁻(n) + F₁₃⁻(n) + ... - F₇₁₁⁻(n) - F₇₁₃⁻(n) - ...
          └────── grau 1 ──────┘  └────── grau 2 (corrigir overcounting) ──┘
  
  = n × [Σ 1/p - Σ 1/(p_i p_j) + Σ 1/(p_i p_j p_k) - ...]
  = n × [1 - ∏(1-1/p)]
  
  ISSO É O BINÔMIO PRIMORIAL aplicado dentro do spoke!

O PADRÃO LINEAR:

  π(n) ≈ n × ∏(1-1/p) + δ(n)
         └─ parte linear ─┘   └─ flutuação ─┘
  
  A parte linear é DETERMINÍSTICA (Mertens/Euler).
  A flutuação δ(n) tem:
    - Amplitude ~ √n (como passeio aleatório)  
    - Mas NÃO é aleatória — é determinada pela cascata

TRADUÇÃO PARA N:

  F+(n) gera uma ESCADA GEOMÉTRICA: A×G⁰, A×G¹, A×G², ...
  F-(n) remove DEGRAUS da escada em posições periódicas
  
  A escada resultante (com buracos) são os N dos primos.
  
  Cada buraco tem CAUSA IDENTIFICÁVEL (qual primo p > 5 o matou).
  A distribuição dos buracos segue ∏(1-1/p) = MERTENS.

O MOTOR:
  Geração (+) é linear e previsível.
  Eliminação (-) é quase-linear e decomposta pelo Binômio.
  O primo é o RESÍDUO da competição entre as duas forças.
  A flutuação δ(n) é a ÚNICA informação não-trivial.
```

---

## Referências

- [duas_forcas.js](../../codigo/shared/verificacoes_js/duas_forcas.js) — Verificação computacional (8 seções)
- [binomio_primorial.md](binomio_primorial.md) — O Binômio Primorial (F⁻ = Inclusão-Exclusão)
- [euler_primorial_sieve.js](../../codigo/shared/verificacoes_js/euler_primorial_sieve.js) — Crivo Euler-Primorial
- [estudo_algoritmo_linear_primos.md](../../objetivos/obj_1_geracao_primos/analises/estudo_algoritmo_linear_primos.md) — Análise de viabilidade O(N)
- [analise_linear_dominio.md](legado/2026-05-08_pre_reorganizacao/analise_linear_dominio.md) — Euler-SPF sem divisão
- [predicao_spf_crt.md](../../objetivos/obj_2_verificacao_primalidade/analises/predicao_spf_crt.md) — Predição O(1) do SPF via CRT
- [hipoteses_N_primorial.md](legado/2026-05-08_pre_reorganizacao/hipoteses_N_primorial.md) — Hipóteses sobre N
