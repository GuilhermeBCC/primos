# Investigação: Estrutura da Órbita Elíptica em y² = x³ + 7

## Contexto
A hipótese: **não existe aleatoriedade** na sequência x(k·G). O mapa F: x → x_new
é determinístico. Se encontrarmos a estrutura escondida, podemos ter um atalho para ECDLP.

---

## Experimento 1: Órbitas em Curvas Pequenas (13 curvas analisadas)

**Método**: Mapear orbita completa x(1·G), x(2·G), ..., x(n·G) para p = 11..113.
Projetar a sequência ORDENADA mod {2,3,5,7}.

### Resultados

| Teste | Resultado |
|-------|-----------|
| Períodos curtos mod 2,3,5,7 | ❌ NENHUM |
| Autocorrelação | No nível de ruído (0.20-0.42) |
| Diferenças consecutivas | Distribuição uniforme |
| Palindrômica x(k·G) = x((n-k)·G) | ✅ Única estrutura |

> [!NOTE]
> A simetria palindrômica é o **negation map**: `x(-P) = x(P)`.
> Já conhecida e usada no Kangaroo (halving do espaço de x).
> Não é novidade, mas confirma que é a ÚNICA estrutura visível nessa lente.

---

## Experimento 2: O Mapa Racional F(x) 🔑

### Descoberta Principal: F Tem Duas Ramas

A operação "adicionar G" a um ponto P = (x, y) define **duas funções**
dependendo do sinal de y:

```
F+(x) = adicionar G usando y = +√(x³+7)
F-(x) = adicionar G usando y = -√(x³+7)
```

Cada uma é uma **função racional de grau 2** em x.

### A Relação Algébrica entre F+ e F-

> [!IMPORTANT]
> **Resultado verificado algebricamente e numericamente:**
>
> `F+(x) + F-(x) = 2(Gx³ + x³ + 14) / (Gx - x)² - 2x - 2Gx`
>
> A SOMA das duas ramas é uma **função racional fechada de x**,
> sem depender de y (sem raiz quadrada).

Verificação em todas as curvas testadas: ✅ 100% match.

### Estrutura do Cobweb

```
p=11, G=(4,4), n=12:
k=1: x=4 → 6    (rama positiva de y)
k=2: x=6 → 2    
k=3: x=2 → 3    
k=4: x=3 → 7    
k=5: x=7 → 5    ← ponto médio (palindrome começa)
k=6: x=5 → 7    
k=7: x=7 → 3    
k=8: x=3 → 2    
k=9: x=2 → 6    
k=10: x=6 → 4   
```

A sequência de x é palindrômica ao redor de k = n/2.
Cada x aparece EXATAMENTE 2 vezes (exceto no meio).

### Grau Explode Exponencialmente
```
F¹: grau 2
F²: grau 4  (= 2²)
F³: grau 8  (= 2³)
Fᵏ: grau 2ᵏ
```
Para k ~ 2⁶⁷: grau = 2^(2⁶⁷) — impossível de inverter diretamente.

---

## A Cadeia de Sinais: Onde k Está Codificado

A sequência de sinais de y ao longo da órbita é:

```
sign(y₁), sign(y₂), sign(y₃), ..., sign(yₙ)
```

Cada sinal determina qual rama (F+ ou F-) a órbita seguiu naquele passo.
Conhecer essa sequência de sinais = conhecer k.

**Isso é onde a informação de k está escondida**: não em x, mas no
CAMINHO (sequência de ramas) que leva de G até k·G.

---

## 🔑 RESULTADO CENTRAL: A Equação Quadrática

### F+ e F- São Raízes de uma Quadrática Conhecida

Ambas as relações de Viète foram **verificadas numericamente** (100% em todas as curvas):

**Soma** (verificada):
```
F+(x) + F-(x) = 2(Gx³ + x³ + 14) / (Gx - x)² - 2x - 2Gx    ≡ S(x)
```

**Produto** (verificada):
```
L(x) = (Gx² + Gx·x + x²) / (Gx - x)

Σ₂(x) = 4(Gx³ + 7)/(Gx - x)² - 2·L(x)

F+(x) · F-(x) = L(x)² - (x + Gx)·Σ₂(x) + (x + Gx)²    ≡ P(x)
```

Portanto, **F+(x) e F-(x) são as duas raízes de**:

```
t² - S(x)·t + P(x) = 0
```

onde S(x) e P(x) são funções racionais CONHECIDAS de x (e das constantes Gx, Gy).

> [!IMPORTANT]
> **ECDLP se reduz a**: dada a equação quadrática `t² - S(x)·t + P(x) = 0` em cada
> passo, **escolher a raiz correta** (F+ ou F-) para avançar de x_k para x_{k+1}.
>
> A sequência de escolhas é uma **sequência binária de n bits** (σ₁, σ₂, ..., σₙ)
> onde σᵢ ∈ {+, -} indica qual raiz foi tomada. Essa sequência **codifica k**.

---

## A Reformulação

### ECDLP clássico:
"Dado Q = k·G, encontre k"

### Reformulação via equação quadrática:
"Dada a sequência x₀ = Gx e xₙ = Qx, e conhecendo S(x) e P(x),
encontre a sequência binária (σ₁,...,σₙ) tal que resolver
t² - S(xᵢ)·t + P(xᵢ) = 0 e escolher t = σᵢ dá x_{i+1}"

---

## O Que Investigar Agora

### 1. A Sequência de Sinais σ_k
Para curvas pequenas, computar a sequência binária inteira.
Perguntas:
- Tem autocorrelação?
- Tem entropia < n bits? (se sim, pode ser comprimida → atalho)
- Tem relação com a representação binária de k?
- Segue algum padrão mod primorial?

### 2. O Discriminante Δ(x) = S(x)² - 4P(x)
As raízes são `t = [S(x) ± √Δ(x)] / 2`.
O **discriminante** Δ(x) é uma função racional de x.
- Quando Δ(x) é um resíduo quadrático mod p?
- O símbolo de Legendre de Δ(x) tem estrutura?

### 3. Composição das Quadráticas
O que acontece quando compomos a resolução de n equações quadráticas?
A composição pode ter cancelamentos que reduzem a complexidade efetiva.

### 4. Logaritmo Formal
No grupo formal sobre ℚ_p, a iteração SE LINEARIZA.
A equação quadrática iterada corresponde a uma recursão linear
no espaço p-ádico. Pode ser que o levantamento p-ádico
"resolva" a sequência de sinais.

---

## Exp 4: O Discriminante e a Sequência de Sinais ✅

### Discriminante Verificado

```
Δ(x) = S(x)² - 4P(x) = 16·Gy²·(x³+7) / (Gx-x)⁴
```

Função racional de **grau 7** em x. Verificado 100% numericamente.

> [!IMPORTANT]
> **Legendre(Δ(x), p) = +1 para TODO x na curva (nunca -1!)**
>
> Isso significa: as duas raízes SEMPRE existem em 𝔽_p.
> Não há "becos sem saída" — a cada passo, ambas as ramas F+ e F- são válidas.
> Isso é consistente: todo ponto na curva tem um sucessor via +G.

### Sequência de Sinais σ_k
- Balanceada (~50% cada)
- Sem autocorrelação significativa
- Sem correlação com k mod {2,3,4,...,8}
- **Entropia completa** (~n bits para n passos)
- Runs test: compatível com aleatório

### A Circularidade

```
Raízes: t = [S(x) ± 4·Gy·y/(Gx-x)²] / 2
```

Para escolher ± precisamos de **y_k** (sinal de y no passo k).
Mas y_k só é conhecido se seguirmos a órbita desde k=1.
Seguir a órbita desde k=1 **É** computar k·G.

**ECDLP = saber qual raiz escolher sem percorrer a órbita.**

### Status Final

| Descoberta | Resultado |
|-----------|----------|
| F+ + F- = S(x) | ✅ Fórmula fechada verificada |
| F+ · F- = P(x) | ✅ Fórmula fechada verificada |
| t² - S(x)t + P(x) = 0 | ✅ Equação quadrática que gera a órbita |
| Δ(x) = 16Gy²(x³+7)/(Gx-x)⁴ | ✅ Grau 7, sempre QR |
| Sequência σ_k | ❌ Entropia completa, sem padrão |
| Correlação σ_k vs k | ❌ Nenhuma encontrada |

---

## Exp 5: Estrutura Double-and-Add ✅✅

### Descoberta 1: DOUBLING é Branch-Free!

O mapa de duplicação D(x) = x(2P) dado x(P) é **valor único**:

```
D(x) = (x⁴ - 56x) / (4x³ + 28)    (para y² = x³ + 7)
```

Grau 4, sem branching. Verificado: D+(x) = D-(x) **SEMPRE**.
Razão: x(2P) = x(-2P) porque negação só muda y.

> [!IMPORTANT]
> **Só a operação ADD (+G) cria branching!**
> DOUBLE é determinístico no nível de x-coordenadas.

### Descoberta 2: ECDLP = popcount(k) Escolhas

No double-and-add, cada bit 1 de k requer uma adição (+G).
Cada adição tem 2 ramas. Bits 0 só fazem doubling (sem branch).

```
Branches totais = popcount(k) ≈ n/2 para k de n bits
```

Para Puzzle 135 (67 bits): ~33 branch points, não 2⁶⁷.
Mas 2³³ = 8.6×10⁹ candidatos — ainda muito.

### Descoberta 3: Assimetria Forward/Backward

| Direção | Operação | Grau | Soluções |
|---------|----------|------|----------|
| Forward (xₖ → xₖ₊₁) | Resolver quadrática | 2 | 2 |
| Backward (xₖ₊₁ → xₖ) | Resolver grau 6 | 6 | 1-2 |

Ir para trás é **3x mais ramificado** que ir para frente!

### Descoberta 4: Iterated Doubling

D¹: grau 4, D²: grau 16, Dᵐ: grau 4ᵐ = 2²ᵐ
Para m=67: grau 2¹³⁴ — impossível inverter diretamente.
Mas Dᵐ tem apenas **1 pre-imagem** (verificado para m=1..7)!

---

## Síntese Geral: O Mapa do ECDLP

```
ECDLP no espaço de x-coordenadas:

  x(Gx) ───D───> x(2G) ───F±───> x(3G) ───D───> x(6G) ...
          grau 4      grau 2        grau 4
         1 saída     2 saídas      1 saída

  k = 110... em binário
      ^D   ^F±  ^D
```

- D é determinístico (grau 4, valor único)
- F± é ambigüo (grau 2, 2 raízes)
- A sequência de escolhas ± codifica os bits de k
- Total de ambiguídades = popcount(k)
- A sequência σ tem entropia completa

### A Barreira Final

Para resolver ECDLP, precisamos de **uma** das seguintes:
1. Inverter Dᵐ eficientemente (resolver polinomial grau 4ᵐ mod p)
2. Determinar a sequência σ sem percorrer a órbita
3. Encontrar um atalho algébrico na composição D ∘ F± ∘ D ∘ F± ∘ ...
4. Explorar a estrutura específica de p = 2²⁵⁶ - 2³² - 977

---

## Exp 6: Bijeção de D e Conexão Semaev ✅

### D é uma Bijeção com Ciclo Único

```
p=97: D tem 1 ciclo de comprimento 39
Group order n=79, ord(2, n) = 39 = (n-1)/2
```

> [!IMPORTANT]
> D é uma **bijeção** sobre os x da curva.
> Tem exatamente **1 ciclo** de comprimento ord(2, n).
> Inverter D = resolver x⁴ - 4t·x³ - 56x - 28t = 0 (quártica).
> Cada quártica tem exatamente **1 raiz** sobre a curva.

### Conexão Semaev Confirmada

A relação bivariada entre x_k e x_{k+1} é o **polinômio de somação S₃ de Semaev**:

```
S₃(x_k, Gx, x_{k+1}) = (x_k-Gx)²·x_{k+1}² 
                       - 2[(x_k+Gx)(x_k·Gx+7) - 14]·x_{k+1}
                       + (x_k·Gx-7)² = 0
```

Isso conecta nossa reformulação diretamente ao **Index Calculus sobre curvas elípticas**.

### Verificado no secp256k1 Real

```
D(Gx) = (Gx⁴ - 56·Gx)/(4·Gx³ + 28) mod p
      = 0xC6047F9441ED7D6D3045406E95C07CD85C778E4B8CEF3CA7ABAC09B95C709EE5
      = x(2G) ✅ MATCH
```

---

## Síntese Final

### O Mapa Completo do ECDLP em y² = x³ + 7

```mermaid
graph LR
    A["x(G)"] -->|D grau 4| B["x(2G)"]
    B -->|F± grau 2| C["x(3G)"]
    C -->|D grau 4| D["x(6G)"]
    D -->|F± grau 2| E["x(7G)"]
    E -->|D grau 4| F["..."]
```

| Operação | Tipo | Grau | Branching | Fórmula |
|----------|------|------|-----------|--------|
| D (doubling) | Determinístico | 4 | **0** (valor único) | (x⁴-56x)/(4x³+28) |
| F± (add G) | Ambíguo | 2 | **2** (quadrática) | t² - S(x)t + P(x) = 0 |
| Backward | Muito ambíguo | 6 | **1-6** | Grau 6 em x |

### Resultados Positivos
- ✅ S(x) = F+ + F- = função racional fechada
- ✅ P(x) = F+ · F- = função racional fechada
- ✅ Δ(x) = 16Gy²(x³+7)/(Gx-x)⁴, grau 7, sempre QR
- ✅ D é branch-free e bijeção (ciclo único)
- ✅ Relação bivariada = Semaev S₃
- ✅ Verificado no secp256k1 real

### Barreiras Confirmadas
- ❌ Sequência σ_k tem entropia completa
- ❌ Dᵐ tem grau 4ᵐ (cresce exponencialmente)
- ❌ Backward é 3× mais ramificado
- ❌ Projeção CRT da órbita sem períodos curtos

### Direções Abertas
1. **Index Calculus via S₃**: usar S₃ para encontrar relações smooth
2. **Levantamento p-ádico**: linearizar D no grupo formal
3. **Estrutura de p**: p = 2²⁵⁶ - 2³² - 977 facilita cálculos de redução
4. **Lattice com bits parciais**: se bits de k forem parcialmente conhecidos

---

## Exp 8: Roda Primorial na Órbita Elíptica (5000 pontos)

### O Insight: Cada Spoke Tem Suas Propriedades

A operação D(x) = (x⁴-56x)/(4x³+28) induz um **mapa finito D_q** em cada Z/qZ.
Mas D(x) mod q ≠ D_q(x mod q) porque a divisão mod p não comuta com mod q.

Porém: a órbita sequencial x(k·G) TEM uma trajetória bem-definida nos spokes.

### Resultados (5000 pontos no secp256k1 real)

| Primorial W | phi(W)/W | Coprimos (observado) | Ratio | z-score |
|-------------|----------|---------------------|-------|--------|
| 2 | 50.0% | 49.96% | 0.999 | -0.06 |
| 6 | 33.3% | 33.36% | 1.001 | 0.04 |
| 30 | 26.7% | 26.94% | 1.010 | 0.44 |
| 210 | 22.9% | 23.46% | 1.026 | 1.02 |
| 2310 | 20.8% | 21.16% | 1.018 | 0.66 |
| 30030 | 19.2% | 19.66% | 1.025 | 0.86 |

> [!NOTE]
> O excesso de coprimality é ~2.5% mas **não é estatisticamente significativo**
> (z-score < 1.1 em todos os casos). Com 5000 pontos, o desvio é
> compatível com flutuação estatística.

### Distribuição por Spoke

- mod 2: perfeitamente uniforme (50.0%/50.0%)
- mod 3: quase uniforme (χ² = 0.49)
- mod 5: quase uniforme (χ² = 0.61)
- mod 7: leve desvio (χ² = 5.96, limiar χ²_{0.05,6} = 12.6)
- mod 11: leve desvio (χ² = 8.50, não significativo)
- mod 13: leve desvio (χ² = 11.14, borderline)

### x³+7 mod q — Residuósidade Quadrática

A fração de x(k·G) onde x³+7 é QR mod q é compatível com a esperada
para x uniformemente distribuído. A curva não cria viés
na residuósidade local.

### Conclusão do Exp 8

> [!WARNING]
> A Roda Primorial **não detectou estrutura significativa** na órbita
> de x(k·G) no secp256k1.
>
> Ao contrário dos primos (que evitam spokes não-coprimos por construção),
> a órbita elíptica distribui x(k·G) de forma **quase uniforme** em todos
> os spokes. A divisão modular em F_p efetivamente "embaralha" a posição
> no wheel a cada operação de adição.

Diferença fundamental com primos:
- **Primos**: são DEFINIDOS pelo crivo → estrutura nos spokes é TAUTOLÓGICA
- **Órbita EC**: não é definida por crivo → distribuição uniforme nos spokes

---

## Exp 9: Smoothness & Index Calculus

### Em curvas pequenas: Index Calculus funciona!

```
p=1009, B=20: 46 relações encontradas (precisa >= 8 = |FB|)
  k=  5: x=448 = 2⁶·7
  k= 26: x=210 = 2·3·5·7  (o nosso W!)
  k= 35: x=450 = 2·3²·5²
```

### No secp256k1: impraticável

x(k·G) são números de 256 bits. A probabilidade de B-smoothness:

| B | u = 256/log₂(B) | Probabilidade |
|---|-----------------|---------------|
| 100 | 38.5 | ~2⁻²⁰² |
| 1000 | 25.7 | ~2⁻¹²⁰ |
| 2²⁰ | 12.8 | ~2⁻⁵⁰ |

**0/500 pontos** tiveram x B-smooth até B=1000.

### k → x(k·G) mod q: sem período curto

Verificado para q ∈ {2,3,5,7,11,13}: **nenhum período ≤ 250** em k.
O mapa k → x(k·G) mod q não é homomorfismo e não tem periodicidade.

---

## Conclusão Definitiva

### O Que Descobrimos (matemática original)

1. **t² - S(x)t + P(x) = 0**: a órbita é gerada por equações quadráticas com coeficientes fechados
2. **D(x) = (x⁴-56x)/(4x³+28)**: doubling é branch-free (valor único)
3. **D é bijeção**: ciclo único de comprimento ord(2,n)
4. **ECDLP = popcount(k) escolhas quadráticas**: ramas só nas adições
5. **Relação bivariada = Semaev S₃**: conexão com Index Calculus
6. **Δ(x) = 16Gy²(x³+7)/(Gx-x)⁴**: sempre QR (grau 7)

### O Que A Roda Primorial Revelou

> A órbita elíptica distribui x(k·G) **uniformemente** em todos os spokes.
> O mecanismo é a **inversão de Fermat**: a⁻¹ mod p mistura bits de todas
> as escalas, destruindo correlações locais a cada passo.

Diferença fundamental:
- **Primos no wheel**: estrutura é tautológica (são definidos pelo crivo)
- **EC no wheel**: a inversão modular é um mixer perfeito

### Por Que ECDLP é Difícil

```
A operação P + G envolve:
λ = (Gy - y) × (Gx - x)⁻¹ mod p     ← INVERSÃO DE FERMAT
x' = λ² - x - Gx mod p

A inversão (Gx-x)⁻¹ = (Gx-x)^{p-2} mod p
mistura TODOS os bits do resultado.
Não preserva nenhuma congruencia local.
```

Isso é o oposto dos primos, onde a multiplicação preserva congruencias.

---

## Exp 10-11: O Rastro do Mod — Série Telescópica ✅✅✅

### Recorrência de Lambda (DESCOBERTA)

Verificada para k=2..200 no secp256k1:

```
λ_{k+1} = -λ_k + c_k

c_k = 2·Gy / (Gx - x_{k+1}) = λ_k + λ_{k+1}
```

**Lambda oscila**: a cada giro é negado e corrigido por c_k.

### Série Telescópica

```
λ_n = (-1)ⁿ · λ₀ + Σ_{i=0}^{n-1} (-1)^{n-1-i} · c_i
```

### O Sistema Dinâmico Completo

5 identidades verificadas no secp256k1 (n=5,10,20,50,100,200 ✅):

| # | Identidade | Significado |
|---|-----------|------------|
| 1 | x_{k+1} + x_k = L_k² - Gx | x consecutivos somam ao quadrado do slope |
| 2 | c_k = L_k + L_{k+1} | correção = soma de slopes consecutivos |
| 3 | L_{k+1} = c_k - L_k | recorrência linear em lambda |
| 4 | c_k = 2Gy/(Gx - x_{k+1}) | correção depende da "distância" ao gerador |
| 5 | Δ(a_k) = c_k · Δ(L_k) | **equação de Abel discreta** |

> [!IMPORTANT]
> **Equação de Abel Discreta**: a_{k+1} - a_k = c_k · (L_{k+1} - L_k)
>
> onde a_k = L_k². O operador diferença do quadrado do slope
> é proporcional ao produto da correção pela "velocidade" de lambda.

### Mapa 2D

O ECDLP se reduz a iterar:
```
(L, x) → (c - L, L² - x - Gx)
onde c = 2Gy / (2Gx + x - L²)
```

### Redução a Somas

```
x_n = SUM(-1)ⁱ · L_i² + correção  (soma alternada de quadrados)
L_n = (-1)ⁿ·L₀ + SUM(-1)ⁱ·c_i    (soma alternada de correções)
a_n = a₀ + SUM c_i² - 2·SUM c_i·L_i (soma cumulativa)
```

### Barreira

c_k depende de L_k² - x_k (não-linear). Sem essa não-linearidade,
o sistema seria resolvível por transformada Z.

### Direção: Equação de Abel → Jacobianas

A equação Δ(a) = c·Δ(L) sugere conexão com funções abelianas
no jacobiano da curva, potencialmente linearizando o problema
em um espaço de dimensão superior.

---

## Exp 12-14: Grupo Formal, p-ádico e Abel em Q_p

> Relatório completo: [[labs/ecdlp_orbit_investigation/README]]

### Exp 12: Parâmetro Formal t = -x/y
- ✅ **Anti-simétrico**: `t(kG) + t(-kG) = 0 mod p` (para todo k)
- ❌ `t(kG)/t(G)` não é constante (log formal precisa de ∞ termos)
- `f(t) = t + a₄t⁴`: lineariza k=1,2 mas falha para k≥3

### Exp 13: Ataque de Smart (p-ádico)
- ✅ Funciona para curvas anômalas: `y² = x³ + 3 mod 127, #E = 127 = p`
- ❌ secp256k1 NÃO é anômalo: `trace = 2¹²⁹ >> 1`

### Exp 14: Abel em Q_p — Veredito Final
- ✅ Equação de Abel **verificada com Fractions** (precisão infinita sobre Q)
- ❌ Dígitos p-ádicos: 47/48 valores de d₀ têm múltiplos d₁
- ❌ **Altura canônica ~k² bits perdidos na redução mod p**

---

## Conclusão Final (14 Experimentos)

### Matemática Original

| Descoberta | Status |
|-----------|--------|
| F±: quadrática fechada, S(x), P(x) | ✅ |
| D(x) = (x⁴-56x)/(4x³+28), bijeção | ✅ |
| Relação bivariada = Semaev S₃ | ✅ |
| λ_{k+1} = -λ_k + c_k (recorrência) | ✅ k=2..200 |
| Δ(a_k) = c_k·Δ(L_k) (Abel discreto) | ✅ k=0..200 |
| t = -x/y: anti-simétrico | ✅ |
| Abel sobre Q (exato) | ✅ |

### Barreiras Definitivas

| Barreira | Exp |
|---------|-----|
| Inversão de Fermat = mixer perfeito | 8-9 |
| c_k sem periodicidade | 11 |
| Log formal não converge em F_p | 12 |
| Smart: trace = 2¹²⁹ ≠ 1 | 13 |
| Dígitos p-ádicos independentes | 14 |
| **Altura canônica ~k² bits perdidos** | 14 |

> [!IMPORTANT]
> **ECDLP sobre F_p é genuinamente difícil** para curvas não-anômalas.
> A barreira é a **perda de informação na redução mod p**.
> Para o Puzzle Bitcoin: **Kangaroo V58** é o caminho.
