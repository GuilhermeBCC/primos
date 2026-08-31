---
id: CCL-log-pesquisa
tipo_documento: operacao.log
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/LOG_PESQUISA.md`
> - **digest da origem:** `19c1dccab7435cfc…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** documento processual/de governança — não carrega afirmação científica testável; classificação aqui é só para consistência de schema

---
# Contadores Primoriais — Log de Pesquisa

> **Início:** 2026-05-09
> **Objetivo:** Estudar as posições dos primos dentro das bases primoriais usando contadores cíclicos (odômetros)

---

## 1. Contexto — O Que Já Sabíamos

Esta pesquisa se apoia em descobertas de **6 pesquisas anteriores**. Cada uma contribuiu uma peça:

### 1.1. DNA Primorial — Tabela 4 (→ `dna_primorial_tabela4.md`)

A decomposição em base primorial mista:
```
N = seed + c₁×2 + c₂×6 + c₃×30 + c₄×210 + ...
```

Descobertas prévias:
- **Semente = 1** para todo primo > 2
- **c₁ ∈ {0, 2}** (nunca 1, pois c₁=1 → 3|N)
- **K_max = p_{next} - 1** (base mista com dígitos de 0 a p-1)
- **6 Portais de Conjugação**: compostos no spoke 1 mod 30 só entram por 6 pares (s₁,s₂) específicos

### 1.2. Teoria do Vazio (→ `teoria_do_vazio.md`)

O framework teórico fundamental:
- **Vazio** = sobreviventes após eliminar múltiplos da base. Fração = φ(P#)/P#
- **Fertilidade → e^{-γ}**: ~56% do vazio é primo, independente da base
- **Zona Segura**: todo coprimo < p²_{k+1} é primo (zero divisões!)
- **Resíduos Proibidos**: `h(p,s) = -s × (P#)⁻¹ mod p` — fórmula exata para intrusos
- **Fórmula Exata**: primo(k,s) = ∏(1 - δ_{k mod p, h(p,s)}) — produto finito, zero erros

### 1.3. Cascata Primorial (→ `cascata_primorial.md`)

O crivo construtivo:
- **Eliminação por ausência**: spokes mortos nunca nascem na árvore
- **Encolhimento progressivo**: cada nível opera sobre C_{j-1} × (1-1/p_j)
- **Identidade telescópica**: Σ(1/p_j × ∏(1-1/p_i)) = 1 - ∏(1-1/p_j)
- **Assintótica**: W_cascata = Θ(N/ln ln N) vs W_Eratóstenes = Θ(N × ln ln N)
- **A árvore "vê o futuro"**: exclui múltiplos de p_{k+1} sem saber que é primo

### 1.4. Domínios Primoriais (→ `dominios_primoriais.md`)

Estrutura dos domínios:
- **Construção recursiva**: P = Q + prev_P#, filtrar ÷ novo primo
- **Cadeia de bootstrap**: cada nível fornece os intrusos do próximo
- **Filtro por razão**: P × (prev_P#/P#) inteiro → LIXO
- **Ponte**: zona segura + intrusos conhecidos = 92-95% economia

### 1.5. Série Geométrica Primorial (→ `serie_geometrica_primorial.md`)

A isomorfia fundamental:
- Cascata (filtro) × Série Geométrica (anti-filtro) = 1
- Cada coluna da Tabela 4 ↔ um fator do Produto de Euler
- P#/φ(P#) = ∏ p/(p-1) = ∏ Σ p^{-a} → ζ(1)
- **A Tabela 4 é a versão combinatória, finita e construtiva da ζ(s)**

### 1.6. Fórmulas das Bases Primoriais (→ `formulas_bases_primoriais.md`)

O gerador auto-referencial:
```
P₁ = 2
P_{k+1} = Pₖ × min{m > 1 : gcd(m, Pₖ) = 1}
```
- Os primorials **criam** os primos como subproduto, não o contrário
- p_{k+1} emerge como o menor coprimo de P_k#

### 1.7. Ponte Mat↔CS (→ `ponte_mat_cs/revisao_completa.md`)

Verificações computacionais:
- **Nicolas**: zero violações em 50M primos
- **Robin**: zero violações acima de 5040
- **ψ(x)**: bounded e oscilante até 10¹¹
- **100K zeros**: λ₁ converge a 99.9% do exato
- **Lição**: propriedades locais ≠ globais (CLT→RH falhou)

### 1.8. Relação Quadrado-Primo (→ `relacao_quadrado_primo/`)

A constante 6/π²:
- Densidade squarefree = 6/π² ≈ 0.6079 — "fundo quadrático" universal
- Estável em domínios intrínsecos (Q30, Q210, Q2310)
- Primos são a camada primária de uma hierarquia squarefree

---

## 2. Descobertas Desta Pesquisa (2026-05-09)

### 2.1. Duplo Papel dos Contadores: Endereço + Odômetro

Os primeiros contadores servem como **endereço hierárquico do spoke**, e o primeiro "livre" inicia o odômetro:

| Roda | Endereço do spoke | 1ª volta do odômetro |
|------|------------------|---------------------|
| Roda 6 (2 spokes) | c₁ | c₂ |
| Roda 30 (8 spokes) | (c₁, c₂) | c₃ |
| Roda 210 (48 spokes) | (c₁, c₂, c₃) | c₄ |
| Roda P_k# (φ(P_k#) spokes) | (c₁...c_{k-1}) | cₖ |

**Conexão com pesquisa anterior**: confirma a decomposição da Tabela 4 (1.1) e mostra que os "dígitos" da base mista têm significado funcional diferente.

### 2.2. c₁ Como Seletor de Família

c₁ divide os 8 spokes de mod 30 em **2 famílias de 4**:

| c₁ | N mod 6 | Spokes (≡ mod 6) |
|----|---------|-------------------|
| 0 | 1 | {1, 7, 13, 19} |
| 1 | 3 | **MORTO** (3\|N) |
| 2 | 5 | {11, 17, 23, 29} |

c₂ refina o spoke dentro da família. Exemplo: c₁=0, c₂=2 → spoke 13 (pois 1+0×2+2×6=13).

**Conexão**: os Portais de Conjugação (1.1) operam dentro dessas famílias — explica por que o portal 7×13 é cruzado entre c₁=0 e c₁=0.

### 2.3. Mapa Spoke × c₃ — Posições Mortas Determinísticas

Cada spoke mod 30 tem **exatamente 1 posição morta** em c₃:

```
c₃ morto = (-spoke × 30⁻¹) mod 7
```

Verificação: 8 de 8 spokes corretos. Exemplo: spoke 19, c₃=1 → 19+30=49=7². ✅

**Conexão com Teoria do Vazio (1.2)**: esta é a fórmula dos Resíduos Proibidos `h(p,s)` aplicada ao nível c₃!

### 2.4. 48 Tuplas Vivas = φ(210)

De 105 tuplas (c₁,c₂,c₃) possíveis (3×5×7):
- **48 vivas** = φ(210) = 105 × (2/3)(4/5)(6/7)
- Distribuição **uniforme**: CV = 1.6%, ~375 primos/tupla

**Conexão com Vazio (1.2)**: as 48 tuplas vivas SÃO os 48 spokes de mod 210. O Euler-Totiente se manifesta combinatoriamente nos contadores.

### 2.5. A Fórmula da Cascata nos Contadores

```
N = 30 × giro + spoke

N é PRIMO ⟺ para todo primo p ≤ √N:
  giro ≢ g₀(spoke, p)  (mod p)

onde: g₀(spoke, p) = (-spoke × 30⁻¹) mod p
```

Verificada no spoke 7, giros 0-49: **28 sobreviventes = 28 primos, ZERO falsos positivos**. ✅

**Conexão com Cascata (1.3)**: esta é EXATAMENTE a cascata primorial traduzida para coordenadas do odômetro! A fórmula `h(p,s) = -s × (P#)⁻¹ mod p` da Teoria do Vazio é o mesmo que `g₀(spoke, p) = (-spoke × 30⁻¹) mod p`.

### 2.6. Cada Primo é um Ponteiro no Odômetro

Visualização: cada primo p > 5 tem um "ponteiro" que gira no odômetro c₃ com ciclo exato p. Quando ponteiros se acumulam num giro (ex: giro 17 recebe ptr(7)+ptr(11)+ptr(13)+ptr(17) = 6 mortes), poucos primos sobrevivem → gap grande.

**Conexão com Ondas (serie_geometrica, 1.5)**: os ponteiros são as "ondas" do crivo. Sua sobreposição é análoga à sobreposição de harmônicos na fórmula explícita ψ(x) = x - Σ x^ρ/ρ.

### 2.7. Cascata vs Trial Division: 23.9% Menos Testes

| Método | Testes (até 10K) |
|--------|-----------------|
| Trial Division | 33.423 |
| Cascata | 25.435 |
| **Economia** | **23.9%** |

**Conexão com Cascata (1.3)**: confirma computacionalmente a vantagem assintótica W = Θ(N/ln ln N).

### 2.8. Tentativa de Previsão do Próximo Primo

Cruzar spoke × c₃ para prever gaps: MAE = 7.00 vs naive = 10.05 (30% melhor). Mas ainda longe de exato.

**Conexão com Ponte Mat↔CS (1.7)**: confirma a lição "propriedades locais ≠ globais". Os contadores eliminam candidatos (local), mas não preveem a posição exata (global requer informação de todos os primos ≤ √N).

### 2.9. C1: Cascata Acelerada — Bitmap Ativo (N até 10⁶)

Implementação com bitmap: marcar posições vivas, pular para g₀, g₀+p, g₀+2p... em vez de testar cada candidato.

| Métrica | Valor |
|---------|-------|
| Cascata vs Trial Division | **98.2% menos ops** |
| Cascata vs Eratóstenes | **0.13× o trabalho** (7.6× mais rápido) |
| Ops por primo | **3.7** |
| Falsos positivos | **0** |

Escala: Ops/N decresce (0.110 → 0.179 → 0.240 → 0.290 para N=1K..1M) → confirma Θ(N/ln ln N).

CRT batch: melhoria marginal (~1%) em ops, mas potencial ganho de cache.

**Conexão com Cascata (1.3)**: a implementação ativa confirma a vantagem assintótica e a supera na prática.

### 2.10. C2: Entropia do Odômetro (N até 2×10⁶)

Análise de Shannon: quanta informação os contadores carregam sobre primalidade?

| Condição | H (bits) | Info capturada |
|----------|---------|----------------|
| Nenhuma | 0.8544 | 0% |
| giro mod 7 | 0.8537 | 0.1% |
| giro mod 77 (7×11) | 0.8501 | 0.5% |
| giro mod 1001 (7×11×13) | 0.8472 | 0.8% |
| giro mod 17017 (7×11×13×17) | 0.8272 | 3.2% |
| Todos primos ≤ √N | 0.0000 | 100% |

Descobertas:
- **Spoke é irrelevante**: I(spoke; primo) ≈ 0 bits. Todos os spokes igualmente férteis.
- **Decaimento harmônico**: cada primo p contribui ~H₀/p de informação.
- **Nunca chega a zero**: precisa de Σ(1/p) → ∞, i.e., TODOS os primos.
- **Entropia binária sobe com roda maior**: 0.77 (roda 6) → 0.94 (roda 2310) bits/posição.

**Conexão com Série Geométrica (1.5)**: o decaimento harmônico 1/p espelha exatamente os termos da série geométrica p/(p-1).

### 2.11. C3: Geometria dos Gaps — Ponteiros e Colisões (N até 5×10⁵)

Cada primo p > 5 é um "ponteiro" girando com ciclo p. Convergência de ponteiros prevê desertos de primos.

| Métrica | Valor |
|---------|-------|
| Pearson(#ponteiros, #primos/giro) | **-0.662** (FORTE) |
| Cohen’s d (desertos vs férteis) | **3.35** (GRANDE efeito) |
| R² modelo preditivo | **0.438** (43.8% da variância) |
| MAE modelo vs naive | 0.74 vs 1.02 (**27% melhor**) |
| Pearson(#ptrs, gap entre primos) | **0.307** (moderada) |

Descobertas:
- Giros desertos (0 primos): ~12 ponteiros em média
- Giros férteis (≥6 primos): ~3 ponteiros em média
- Gaps crescem com ponteiros: 4.5 (1 ptr) → 16.5 (11 ptrs)
- O modelo de produtório ∀(1-1/p) não bate o modelo de contagem de ponteiros

**Conexão**: ponteiros são a **visualização geométrica** da cascata. A fórmula exata (2.5) é o modelo correto; ponteiros são a metáfora.

### 2.12. C4: Motor Cascata — Análise de Viabilidade

Comparou cascata com bitmap vs Eratóstenes vs SpokeBit:

| Comparação | Razão |
|-----------|-------|
| Cascata / Eratóstenes clássico | 0.22× (teor.) |
| Cascata / SpokeBit (roda 30) | **0.82×** (quase igual!) |
| Cascata JS / Crivo JS (N=10M) | **0.11×** (9× mais rápido) |
| modInv overhead (N=10⁹) | **0.006%** (despr.) |

**Descoberta crucial**: a cascata é **isomorfa ao Eratóstenes com roda 30**.
- Eratóstenes: para cada p, marcar múltiplos de p
- Cascata: para cada p × spoke, marcar giros ≡ g₀ (mod p)
- São o MESMO trabalho visto de lados opostos (dual).

**Veredicto**: NÃO implementar em C++ — seria clonar o primesieve.

**Conexão com KI Motor Primorial**: confirma a Regra Anti-Clone: se opera mod 30 com marcação periódica, é território do primesieve.

### 2.13. C5: Ponte Zeta-Odômetro (N até 2×10⁶)

DFT da sequência primo/composto buscando picos nos zeros da zeta:

| Fonte | Potência vs ruído |
|-------|-------------------|
| Primos (f=1/p): p=7 | **890×** (domína tudo) |
| Primos: p=11 | **308×** |
| Zero ρ₃ (Im=25.01) | **23×** (detectado na escala log!) |
| Zero ρ₄ (Im=30.42) | **22×** |
| Zero ρ₁ (Im=14.13) | **1.0×** (não detectado) |
| ψ por spoke | desvio < 0.5% (uniforme) |

Descobertas:
- Primos DOMINAM o espectro (é o crivo, não a zeta que controla)
- Alguns zeros apareceram na escala log (>3× ruído), mas ρ₁ não
- N = 2M é PEQUENO demais para separar zeros de crivo
- Resultado **NEUTRO** — ponte existe teoricamente, não detectável aqui

**Conexão com Ponte Mat↔CS (1.7)**: a fórmula explícita com 100K zeros reproduz ψ(x) com 0.3% erro; aqui precisaríamos N>10⁸ para ver os zeros no odômetro.

### 2.14. C6: Predição Probabilística (N até 5×10⁵)

10+ modelos testados para prever gaps entre primos usando features dos contadores:

| Modelo | MAE | vs naive |
|--------|-----|----------|
| M0: Média global | 7.13 | — |
| F4: #ponteiros (linear) | 6.87 | 3.6% |
| MC1: spoke × #ponteiros | 6.72 | 5.7% |
| **MC5: histograma 3D** | **6.65** | **6.8%** |
| Limite teórico heurístico | ~4.80 | ~33% |

Descobertas:
- **#Ponteiros é a melhor feature** (confirma C3). Spoke e c₃ são irrelevantes (confirma C2).
- Melhoria máxima: **6.8%** — modesta. Gaps têm CV=80%, H=3.8 bits.
- **Previsão exata de gaps é impossível** com informação local — requer cascata completa.
- Classificação binária (gap > média?): 64% acuácia vs 50% acaso.

**Conexão com C2 (Entropia)**: H=3.8 bits dos gaps confirma que a incerteza é intrínseca. Os contadores eliminam onde o primo NÃO está, não preveem GAPS.

### 2.15. C7: Lógica dos Coeficientes — 8 Hipóteses (N até 30000)

Investigação profunda da estrutura dos coeficientes (c₁,c₂,c₃) dos primos:

| Hipótese | Resultado |
|----------|----------|
| H1: Template (c₁,c₂) repete por c₃ | ❌ Parcial — 28 templates únicos de 31 |
| **H2: Mortos formam grade** | **✅ Hiperplanos lineares mod p** |
| H3: Vocabulário finito dos deltas | ✅ Parcial — top 5 = 62%, top 10 = 82% |
| H4: c₂ tem periodicidade | ❌ Autocorrelação ~0 |
| **H5: Rotação linear por giro** | **✅ Spoke morto caminha mod p** |
| **H6: Intrusos previsíveis** | **✅ Todos p₁×p₂ com p₁,p₂ ≥ 7** |
| H7: Constelações proibidas | ❌ Só c₁=1 é proibido |
| **H8: Independência CRT** | **✅ Resíduos mod p independentes** |

Descobertas:
- Mortos por p são soluções de **1+2c₁+6c₂+30c₃ ≡ 0 (mod p)** — hiperplanos lineares
- Top 5 vetores delta: (0,1,0)=22%, (2,0,0)=14%, (-2,1,0)=10%, (2,1,0)=9%, (-2,-3,1)=6%
- c₁=0,c₂=4 e c₁=2,c₂=0 são "raros mas não proibidos"

**Insight principal**: H2+H5+H8 = primos são o **complemento de uma união de hiperplanos lineares rotativos** com resíduos independentes. É a inclusão-exclusão do crivo na base primorial.

### 2.16. C8: Ponte Binômio Primorial ↔ Coeficientes

Conexão entre a teoria do Binômio Primorial e a geometria dos coeficientes:

| Perspectiva | Pergunta | Ferramenta |
|-------------|----------|------------|
| **Binômio** | "Quantos primos existem?" | ∑(-1)ʲ × C(k,j) (escalar) |
| **Coeficientes** | "ONDE estão?" | Complemento de hiperplanos (geométrico) |
| **Goldbach** | "Como se combinam?" | R(n) convolução (algébrico) |

Descobertas:
- Grau j do binômio = posições mortas por exatamente j hiperplanos
- R(210) = φ(210) = 48 ✔ (Identidade do Espelho confirmada)
- ΣR(n) = 48² = 2304 ✔
- **Carries na soma mixed-radix** conectam níveis (25% dos pares)

**Insight**: binômio = contagem, coeficientes = geometria, Goldbach = álgebra. A chave que falta: entender os **carries** da base mista.

### 2.17. C9: Carries na Base Mista Primorial (N até 10000)

Análise profunda dos carries na soma mixed-radix (radixes 2,3,5,7,11):

| Métrica | Valor |
|---------|-------|
| Gaps sem carry | 60.9% (gap ≤ fronteira atual) |
| Carry no c₁ (cruza mod 6) | 12.8% |
| Carry no c₂ (cruza mod 30) | 22.4% |
| Carry no c₃ (cruza mod 210) | 3.5% |
| Carry no c₄ (cruza mod 2310) | 0.3% |
| Primos consecutivos em spoke diferente | **99.1%** |

Descobertas:
- **Carry = cruzamento de fronteira**. Gap que cruza mod 30 gera carry em c₂.
- O carry propaga informação entre níveis — é o **acoplamento da cascata**.
- Gap médio: sem carry = 7.8, carry c₂ = 11.0, carry c₃ = 13.8
- **99.1% dos primos consecutivos estão em spokes DIFERENTES** (mod 30)
- Top transições: 23→29 e 29→1 (gap mod 30 = 6 e 2)

**Insight profundo**: o carry é o mecanismo que **propaga informação entre níveis**. Sem carry, cada nível seria independente. Com carry, os níveis se **acoplam** — e é esse acoplamento que torna a previsão local impossível.

### 2.18. Descobertas Estruturais da Roda 2

Três insights fundamentais identificados na análise da roda comprimida:

#### 2.18.1. Fórmula da posição morta

Na roda 2 (1 spoke), a posição morta do primo $p$ no odômetro é:

$$g_0(p) = \frac{p-1}{2}$$

**Verificação:** $N = 2 \times g_0 + 1 = 2 \times \frac{p-1}{2} + 1 = p$. A posição morta do primo p é o próprio p. ✅

Generalização: na roda $W$, a posição morta é $g_0(p, r) = (-r \cdot W^{-1}) \bmod p$ (Corolário 2.2, Doc 1).

#### 2.18.2. Padrões de Moiré na cascata

Os filtros de primos 3, 5, 7 criam ondas periódicas que se sobrepõem:

```
g:  01234567890123456789...
3:  .X..X..X..X..X..X..    ← período 3
5:  ..X....X....X....X..    ← período 5
7:  ...X......X......X..    ← período 7
P:   ███ ██ ██ █  ██  █    ← primos = onde NENHUM X cai
```

Três ondas de períodos 3, 5, 7 geram interferência de Moiré com período lcm(3,5,7) = 105. Sobrevivem 48 posições = $\varphi(210)$. ✅

#### 2.18.3. A roda É a cascata congelada

| Perspectiva | O que vê | Resultado |
|-------------|----------|-----------|
| Roda 2 + filtros {3,5,7} | 1 spoke × 105 giros | 48 sobreviventes |
| Roda 30 + filtro {7} | 8 spokes × 7 giros | 56 − 8 = 48 |
| Roda 210 | 48 spokes × 1 giro | 48 |

São o **MESMO objeto** em diferentes estágios de "cristalização". Cada roda maior é a roda 2 com mais camadas da cascata já embutidas. Não existe diferença fundamental entre rodas — apenas diferentes níveis de zoom na mesma estrutura.

**Insight**: a roda não é uma otimização separada do crivo — ela É o crivo, com as primeiras camadas já "congeladas" na estrutura.

### 2.19. C10: P_k# × c + 1 — Semente + 1 é sempre primo?

Investigação: se c é um coeficiente do odômetro, $P_k\# \times c + 1$ é sempre primo?

**Resposta: NÃO.** Cada primo $q > p_k$ "mata" exatamente 1 em cada q valores de c, via:

$$c \equiv -(P_k\#)^{-1} \pmod{q}$$

que é **exatamente o hiperplano do Teorema 2** (Doc 1) para o spoke $r = 1$.

| Roda | Exemplo c morto | Resultado | Assassino |
|:----:|:---:|:---:|:---:|
| 30 | c=3 | 91 = 7 × 13 | $H_7$ |
| 30 | c=4 | 121 = 11² | $H_{11}$ |
| 210 | c=4 | 841 = 29² | $H_{29}$ |
| 2310 | c=3 | 6931 = 29 × 239 | $H_{29}$ |

**Números de Euclides** ($P_k\# + 1$, c=1):

| k | $P_k\# + 1$ | Primo? |
|:---:|:---:|:---:|
| 1–5 | 3, 7, 31, 211, 2311 | ✅ todos primos |
| 6 | 30031 = 59 × 509 | ❌ |
| 7 | 510511 = 19 × 97 × 277 | ❌ |

Euclides provou $\gcd(P_k\#+1, P_k\#) = 1$, mas isso não garante primalidade.

**Densidade**: primos em $P_k\# \times c + 1$ são ~3-5× mais frequentes que a média ($1/\ln N$), porque já passaram pelo filtro dos primos $\leq p_k$. É exatamente o efeito do spoke 1.

**Conexão com Teorema 2**: esta investigação é uma aplicação direta — confirma que o framework explica completamente quais $c$ sobrevivem e quais são mortos.

### 2.20. C11: Dança dos Hiperplanos + Teste Poisson (J2)

Mapeamento completo de quais spokes são mortos por quais primos em cada giro da roda 30.

**Visualização** (giros 0-19): cada primo q > 5 mata 1 spoke por giro, rodando com período q.

| Primo q | Período | Padrão (quais spokes morrem por giro) |
|:---:|:---:|:---|
| 7 | 7 | {7}, {19}, {17}, {1,29}, {13}, {11}, {23} |
| 11 | 11 | {11}, –, {17}, –, {1,23}, –, {7,29}, –, {13}, –, {19} |
| 13 | 13 | {13}, –, –, {1}, {23}, {19}, –, {11}, {7}, {29}, –, –, {17} |

**Teste de Poisson (J2):**

| Métrica | Valor | Poisson puro |
|---------|------:|:---:|
| Hits médios/giro | 10.53 | λ = 10.53 |
| Variância | 7.92 | σ² = λ = 10.53 |
| Dispersão (var/média) | **0.752** | 1.000 |
| χ² | 10166 | — |
| z normalizado | 65.9 | — |

**Resultado: J2 REFUTADA.** A distribuição é **subdispersa** (menos variável que Poisson). Isso faz sentido: os hiperplanos têm períodos fixos (3, 5, 7, 11...), então seus padrões de hits são **quasi-periódicos**, não independentes como exige Poisson.

**Distribuição de primos por giro** (N até 10⁷):

| Primos/giro | Fração |
|:-----------:|:------:|
| 0 (desertos) | 8.9% |
| 1 | 26.7% |
| 2 | **32.8%** (moda) |
| 3 | 21.6% |
| 4-5 | 9.8% |
| 6+ | 0.2% |

**Correlação**: Pearson(hits, primos/giro) = **−0.617** (confirma C3, agora a 10⁷).

**Insight**: os hiperplanos são ondas periódicas que criam **interferência de Moiré**. A superposição construtiva (muitos hiperplanos convergindo) cria desertos; a superposição destrutiva cria zonas férteis. A distribuição resultante é **mais regular que Poisson** — a estrutura determinística dos períodos primos impõe regularidade.

---

## 3. Mapa de Conexões

```
Fórmulas Bases (1.6)                    Série Geométrica (1.5)
  P_{k+1} = Pₖ × min coprimo             ∏ p/(p-1) = P#/φ(P#)
        ↓                                       ↓
DNA Primorial (1.1)                      Produto de Euler → ζ(s)
  N = seed + Σ cₖ × Pₖ#                        ↓
        ↓                                Ponte Mat↔CS (1.7)
Contadores (ESTA PESQUISA)                ψ(x), Nicolas, Robin
  c₁,c₂ = endereço spoke                       ↓
  c₃... = volta odômetro               Relação Quadrado (1.8)
        ↓                                6/π² squarefree
Teoria do Vazio (1.2)
  h(p,s) = -s × (P#)⁻¹ mod p
  primo(k,s) = ∏(1-δ)
        ↓
Cascata Primorial (1.3)                  Domínios (1.4)
  W = Θ(N/ln ln N)                       Ponte, Bootstrap
  Encolhimento progressivo                Zona Segura
```

---

## 4. Resultados Consolidados

| # | Resultado | Origem | Status |
|---|-----------|--------|--------|
| 1 | seed = 1 para primos | DNA (1.1) | ✅ Provado |
| 2 | c₁ ∈ {0,2} (nunca 1) | DNA + Contadores | ✅ Provado |
| 3 | K_max = p_{next} - 1 | DNA (1.1) | ✅ Provado |
| 4 | Vazio = φ(P#)/P# | Vazio (1.2) | ✅ Provado (Mertens) |
| 5 | Fertilidade → e^{-γ} | Vazio (1.2) | ✅ Provado |
| 6 | Zona segura < p²_{k+1} | Vazio (1.2) | ✅ Provado |
| 7 | h(p,s) = -s×(P#)⁻¹ mod p | Vazio (1.2) + Contadores | ✅ Provado |
| 8 | Cascata W = Θ(N/ln ln N) | Cascata (1.3) | ✅ Provado |
| 9 | (c₁,c₂) = endereço spoke | **Contadores** | ✅ Verificado |
| 10 | 48 tuplas vivas = φ(210) | **Contadores** | ✅ Verificado |
| 11 | CV tuplas = 1.6% (uniforme) | **Contadores** | ✅ Computacional |
| 12 | Fórmula cascata nos contadores | **Contadores** | ✅ Zero erros |
| 13 | 23.9% menos testes vs trial | **Contadores** | ✅ Computacional |
| 14 | Previsão gap limitada (MAE=7) | **Contadores** | ⚠️ Negativo |
| 15 | Filtro × Anti-filtro = 1 | Série Geom (1.5) | ✅ Provado |
| 16 | Tabela 4 ↔ Produto Euler | Série Geom (1.5) | ✅ Provado |
| 17 | Cascata ativa: 98.2% redução vs trial | **C1** | ✅ Computacional |
| 18 | Cascata 0.13× Eratóstenes | **C1** | ✅ Computacional |
| 19 | Entropia decai harmonicamente (~1/p) | **C2** | ✅ Computacional |
| 20 | I(spoke; primo) ≈ 0 bits | **C2** | ✅ Computacional |
| 21 | H nunca chega a 0 com finitos primos | **C2** | ✅ Teórico |
| 22 | Pearson(ptrs, primos) = -0.662 | **C3** | ✅ Computacional |
| 23 | Cohen’s d desertos vs férteis = 3.35 | **C3** | ✅ Computacional |
| 24 | #ponteiros explica 43.8% da variância | **C3** | ✅ Computacional |
| 25 | Cascata ≡ Eratóstenes+roda30 (isomorfos) | **C4** | ✅ Teórico |
| 26 | modInv overhead < 0.01% para N>10⁶ | **C4** | ✅ Computacional |
| 27 | NÃO implementar C++ (clonaria primesieve) | **C4** | ⚠️ Decisão |
| 28 | Primos dominam espectro (890× ruído) | **C5** | ✅ Computacional |
| 29 | Zeros ρ₃,ρ₄ detectados (23× ruído, escala log) | **C5** | ⚠️ Inconclusivo |
| 30 | ψ por spoke uniforme (desvio < 0.5%) | **C5** | ✅ Computacional |
| 31 | Melhor modelo: MAE=6.65 (6.8% vs naive) | **C6** | ✅ Computacional |
| 32 | #ponteiros = melhor feature para gaps | **C6** | ✅ Computacional |
| 33 | Previsão exata de gaps impossível (local) | **C6** | ✅ Teórico |
| 34 | Mortos = hiperplanos lineares mod p | **C7** | ✅ Computacional |
| 35 | Spoke morto rota linearmente mod p | **C7** | ✅ Computacional |
| 36 | Intrusos = p₁×p₂ com p₁,p₂ ≥ p_{k+1} | **C7** | ✅ Computacional |
| 37 | Resíduos mod p independentes (CRT/Dirichlet) | **C7** | ✅ Computacional |
| 38 | Top 5 deltas cobrem 62% das transições | **C7** | ✅ Computacional |
| 39 | Grau j do binômio = morte por j hiperplanos | **C8** | ✅ Teórico |
| 40 | R(P#) = φ(P#) confirmada nos coeficientes | **C8** | ✅ Computacional |
| 41 | Carries mixed-radix em 25% dos pares | **C8** | ✅ Computacional |
| 42 | 99.1% dos primos consecutivos mudam de spoke | **C9** | ✅ Computacional |
| 43 | Carry = cruzamento de fronteira primorial | **C9** | ✅ Teórico |
| 44 | Gap médio cresce com nível de carry (7.8→13.8) | **C9** | ✅ Computacional |
| 45 | Carry acopla níveis (torna predição local impossível) | **C9** | ✅ Teórico |
| 46 | g₀(p) = (p−1)/2 na roda 2 (posição morta = p) | **Roda2** | ✅ Teórico |
| 47 | Cascata = Moiré de ondas com período p | **Roda2** | ✅ Visual |
| 48 | Roda = cascata congelada (cristalização) | **Roda2** | ✅ Teórico |
| 49 | Dispersão hits/giro = 0.752 (subdisperso, J2 refutada) | **C11 Dança** | ✅ Computacional |
| 50 | Moda = 2 primos/giro (32.8%), desertos = 8.9% | **C11 Dança** | ✅ Computacional |
| 51 | Hiperplanos criam Moiré determinístico (quasi-periódico) | **C11 Dança** | ✅ Teórico |
| 52 | Pearson(hits, primos) = −0.617 confirmado a 10⁷ | **C11 Dança** | ✅ Computacional |
| 53 | Preprint v0.2 + validação T2-T3 formalizada | **Formalização** | ✅ |
| 54 | C10 assinatura: load/dead/collision features validadas | **C10** | ✅ Computacional |
| 55 | C11 parcial: Q=223 reconstrói 60% com 45/123 hiperplanos | **C11 Parcial** | ✅ Computacional |
| 56 | C12-C13 zeta: ρ₁ instável entre janelas (inconclusivo) | **C12-C13** | ⚠️ Inconclusivo |
| 57 | Coordenadas Primoriais = linguagem unificadora dos 6 obj | **Impacto** | ✅ Análise |
| 58 | Descoberta #9 adicionada ao README principal | **README** | ✅ |

---

## 5. Caminhos de Investigação

- [x] **C1: Cascata Acelerada** — bitmap ativo: 98.2% redução, 0.13× Eratóstenes ✅
- [x] **C2: Entropia do Odômetro** — decaimento harmônico 1/p, H nunca chega a 0 ✅
- [x] **C3: Geometria dos Gaps** — Pearson -0.66, Cohen’s d 3.35, R²=0.44 ✅
- [x] **C4: Motor Cascata** — ≡ Eratóstenes+roda30, NÃO implementar ⚠️
- [x] **C5: Ponte Zeta-Odômetro** — primos dominam, zeros inconclusivos ⚠️
- [x] **C6: Predição Probabilística** — melhor: MAE=6.65 (6.8%), impossível exato ✅
- [x] **C7: Lógica dos Coeficientes** — hiperplanos, rotação, CRT, 8 hipóteses ✅
- [x] **C8: Ponte Binômio↔Coeficientes** — contagem↔geometria↔álgebra ✅
- [x] **C9: Carries Mixed-Radix** — acoplamento entre níveis, 99.1% mudam spoke ✅
- [x] **C10: Assinatura Hiperplanos** — load/dead/collision como features, ≤9.7% melhoria gaps ✅
- [x] **C11 Parcial: Curva Q** — 45/123 hiperplanos reconstrói 60% dos giros ✅
- [x] **C11 Dança: Mapa Hiperplanos** — J2 refutada, dispersão 0.752, Moiré determinístico ✅
- [x] **C12: Zeta Resíduo Controlado** — rho₁ até 3.95×, mas inconclusivo ⚠️
- [x] **C13: Zeta Janelas** — sinal instável, sem evidência robusta ⚠️

---

## 6. Arquivos

### Códigos desta pesquisa
| Script | O que faz |
|--------|----------|
| `codigos/contadores_base_primorial.js` | Decomposição, tuplas 3D, odômetro visual |
| `codigos/contadores_c1_analise.js` | Por que c₁≠1, roda 6 vs 30 |
| `codigos/lixo_por_giro.js` | Anatomia dos compostos por giro |
| `codigos/formula_cascata_contadores.js` | Fórmula exata da cascata nos contadores |
| `codigos/predicao_spoke_contadores.js` | Tentativa de previsão, limites |
| `codigos/c1_cascata_acelerada.js` | **C1**: bitmap ativo, escala, CRT batch |
| `codigos/c2_entropia_odometro.js` | **C2**: Shannon, condicional, informação mútua |
| `codigos/c3_geometria_gaps.js` | **C3**: ponteiros, correlação, modelo preditivo |
| `codigos/c4_motor_cascata_viabilidade.js` | **C4**: viabilidade, isomorfismo, timing |
| `codigos/c5_ponte_zeta_odometro.js` | **C5**: DFT, zeros da zeta, ψ por spoke |
| `codigos/c6_predicao_probabilistica.js` | **C6**: 10+ modelos, ranking, limites |
| `codigos/roda2_estrutura_comprimida.js` | Roda 2: Moiré, equivalência entre rodas |
| `codigos/range_coeficientes.js` | Ranges, pirâmide, valores mortos por nível |
| `codigos/logica_coeficientes.js` | Sequência de coeficientes, zona segura |
| `codigos/hipoteses_coeficientes.js` | **C7**: 8 hipóteses, hiperplanos, CRT |
| `codigos/ponte_binomio_coeficientes.js` | **C8**: IE, Goldbach, carries mixed-radix |
| `codigos/c9_carries_mixed_radix.js` | **C9**: carries, acoplamento, fronteiras |
| `codigos/c10_assinatura_hiperplanos.py` | **C10**: load/dead/collision features |
| `codigos/c10_semente_mais_um.js` | **C10**: P_k#×c+1 é primo? (refutado) |
| `codigos/c11_assinatura_parcial.py` | **C11**: curva Q, reconstrução parcial |
| `codigos/c11_danca_hiperplanos.js` | **C11**: mapa visual + Poisson J2 |
| `codigos/c12_zeta_residuo_controlado.py` | **C12**: resíduo R_Q para zeta |
| `codigos/c13_zeta_janelas.py` | **C13**: estabilidade ρ₁ em janelas |
| `codigos/experimentos_grande_escala.js` | Validação a 10⁸ |
| `codigos/validar_teoremas_2_3.py` | Validação T2-T3 formal |
| `codigos/validar_rotacao_hiperplanos.py` | Validação T4 rotação |
| `codigos/validar_complemento_cascata.py` | Validação T5-T6 complemento |

### Referências cruzadas
| Documento | Relação |
|-----------|---------|
| `teorias/descobertas/dna_primorial_tabela4.md` | Base: decomposição Tabela 4 |
| `teorias/descobertas/teoria_do_vazio.md` | Teoria: vazio, resíduos proibidos, fórmula exata |
| `teorias/descobertas/cascata_primorial.md` | Teoria: cascata, encolhimento, assintótica |
| `teorias/descobertas/dominios_primoriais.md` | Teoria: bootstrap, zona segura, ponte |
| `teorias/descobertas/serie_geometrica_primorial.md` | Teoria: dualidade filtro/anti-filtro, ζ(s) |
| `teorias/descobertas/formulas_bases_primoriais.md` | Teoria: gerador auto-referencial |
| `teorias/descobertas/sistema_coordenadas_primorial.md` | **FORMALIZAÇÃO**: teoremas, provas, síntese |
| `pesquisas/ponte_mat_cs/revisao_completa.md` | Verificações: Nicolas, Robin, ψ(x), zeros |
| `pesquisas/relacao_quadrado_primo/` | Verificações: 6/π², squarefree |
| `artigos/coordenadas_primoriais/doc1_formalizacao.md` | **DOC 1**: Definições, T1–T7 provados |
| `artigos/coordenadas_primoriais/doc2_experimentos.md` | **DOC 2**: 8 experimentos reproduzíveis |
| `artigos/coordenadas_primoriais/doc3_exploratorio.md` | **DOC 3**: Ensaio especulativo (zeta, Goldbach) |
| `artigos/coordenadas_primoriais/preprint.md` | **PREPRINT** unificado v0.1 |
| `artigos/coordenadas_primoriais/preprint_v0.2.md` | **PREPRINT** v0.2 (contagem corrigida) |
| `artigos/coordenadas_primoriais/literatura.md` | Mapeamento de literatura existente |
| `artigos/coordenadas_primoriais/dashboard/` | **Dashboard HTML interativo** |

---

## 7. Conclusão

13 caminhos explorados, **58 resultados verificados**, 27 scripts, **3 documentos formais + preprint + dashboard**.

> **Os inteiros podem ser representados em uma base mista primorial na qual os filtros de divisibilidade por primos aparecem como hiperplanos lineares modulares; o crivo de Eratóstenes com roda é a remoção progressiva desses hiperplanos, e os carries da base mista descrevem o acoplamento entre níveis.**

Formalização em `artigos/coordenadas_primoriais/` (Doc 1–3, preprint, dashboard).

**Status (2026-05-10)**: Formalização concluída. Experimentos validados a 10⁸. Literatura mapeada. J2 refutada (subdisperso). Coordenadas Primoriais adicionada como Descoberta #9 no README — linguagem unificadora de todos os 6 objetivos.

---

## 2026-05-10 — Preprint v0.2 e validação de contagem dos hiperplanos

### Objetivo

Criar uma nova versão do preprint de coordenadas primoriais sem sobrescrever o rascunho v0.1, corrigindo dois pontos matemáticos/editoriais:

- a fração de tuplas atingidas por um hiperplano é exatamente `1/q` apenas quando `q` divide o período enumerado;
- a tabela de inclusão-exclusão da roda 210 precisa distinguir a versão completa sobre 210 resíduos da versão condicionada a `c0=1` sobre 105 resíduos ímpares.

### Arquivos criados

- `obsidian/brain/artigos/coordenadas_primoriais/preprint_v0.2.md`
- `obsidian/brain/artigos/coordenadas_primoriais/codigos/validar_preprint_v0_2.py`
- `obsidian/brain/artigos/coordenadas_primoriais/codigos/validar_preprint_v0_2.js`

### Comando

```bash
python3 obsidian/brain/artigos/coordenadas_primoriais/codigos/validar_preprint_v0_2.py
```

### Resultado

Status: passou sem falhas.

Validações:

| Caso | Período | q | Contagem no hiperplano | Leitura |
|---|---:|---:|---:|---|
| m=3 | 210 | 7 | 30 | exato, pois 7 divide 210 |
| m=3 | 210 | 11 | 20 | erro de borda; ideal 210/11 |
| m=4 | 2310 | 11 | 210 | exato, pois 11 divide 2310 |
| m=4 | 2310 | 13 | 178 | erro de borda; ideal 2310/13 |

Inclusão-exclusão:

- roda 210 completa: `210 - 247 + 101 - 17 + 1 = 48`;
- espaço condicionado `c0=1`: `105 - 71 + 15 - 1 = 48`.

### Interpretação

O Teorema 2 permanece correto: a condição `q | N` é uma equação linear modular nos coeficientes. O ajuste necessário estava no corolário de contagem: dentro de um período finito da base mista, a fração é exatamente `1/q` quando o período é múltiplo de `q`; nos demais casos há erro de borda menor que uma unidade de contagem.

---

## 2026-05-10 — Formalização local dos Teoremas 2 e 3

### Objetivo

Formalizar dentro da frente `contadores_primoriais` os dois objetivos imediatos:

1. Teorema 2: divisibilidade por `q` como hiperplano modular nos coeficientes primoriais.
2. Teorema 3: fatoração endereço/spoke e odômetro para `W=P_k#`.

### Teste de originalidade interno

1. **O primesieve já faz isso?**
   - Como algoritmo de crivo com roda, a marcação por resíduos é território conhecido e não deve virar implementação de performance.
   - Como formalização local dos contadores primoriais em hiperplanos e separação endereço/odômetro, esta sessão não clona o primesieve; ela documenta a geometria da pesquisa.

2. **Isso pode ser feito com memcpy + AND binário puro?**
   - Não é uma otimização de bitmap. É uma prova matemática e validação de invariantes.

3. **Isso explora a estrutura fractal do domínio primorial?**
   - Sim. A separação `c_0..c_{k-1}` versus `c_k..` mostra como cada roda cristaliza os níveis anteriores e transforma os posteriores em odômetro.

### Arquivos criados

- `codigos/validar_teoremas_2_3.py`
- `resultados/teoremas_hiperplano_odometro_v1.md`
- `resultados/validacao_teoremas_2_3_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/validar_teoremas_2_3.py
```

### Resultado

Status: passou sem falhas.

Validações principais:

| Teorema | Validação | Resultado |
|---|---|---|
| T2 | Equação linear modular vs `N % q == 0` | zero divergências |
| T2 | Hiperplano ambiente para `q > p_m` | contagem `q^m` confirmada |
| T3 | `N=r+Wt` para W=2,6,30,210,2310 | zero falhas |
| T3 | `gcd(N,W)=1` iff spoke vivo | zero falhas |
| T3 | fórmula de endereço/odômetro nos coeficientes | zero falhas |

### Interpretação

O coração geométrico da teoria fica formalizado localmente: compostos são pontos atingidos por hiperplanos modulares; a roda cristalizada é o endereço `r`, e os coeficientes posteriores formam o odômetro `t`.

---

## 2026-05-10 — Rotação, complemento de hiperplanos e cascata exata

### Objetivo

Avançar a formalização local depois dos Teoremas 2 e 3:

1. Teorema 4: rotação dos hiperplanos no odômetro.
2. Teorema 5: primos como complemento da união de hiperplanos relevantes.
3. Teorema 6: fórmula da cascata exata como produto finito de deltas.
4. Padronização de notação entre `s` e `c_0`.

### Teste de originalidade interno

1. **O primesieve já faz isso?**
   - Como algoritmo, o crivo com roda e marcação por progressões é território conhecido.
   - Esta sessão não implementa otimização de performance; ela formaliza a geometria dos contadores primoriais de Guilherme.

2. **Isso pode ser feito com memcpy + AND binário puro?**
   - Não. O trabalho aqui é prova, enumeração de invariantes e documentação.

3. **Isso explora a estrutura fractal do domínio primorial?**
   - Sim. A rotação mostra como cada nível posterior projeta hiperplanos periódicos sobre a roda cristalizada.

### Arquivos criados

- `codigos/validar_rotacao_hiperplanos.py`
- `codigos/validar_complemento_cascata.py`
- `resultados/teorema_rotacao_hiperplanos_v1.md`
- `resultados/teorema_complemento_hiperplanos_v1.md`
- `resultados/teorema_cascata_exata_v1.md`
- `resultados/notacao_contadores_primoriais_v1.md`
- `resultados/validacao_rotacao_complemento_cascata_2026-05-10.md`

### Comandos

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/validar_rotacao_hiperplanos.py
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/validar_complemento_cascata.py
```

### Resultados

Status:

- `VALIDACAO_ROTACAO_HIPERPLANOS_OK`
- `VALIDACAO_COMPLEMENTO_CASCATA_OK`

Rotação:

| k | W | q | W^-1 mod q | Falhas divisibilidade | Falhas rotação |
|---:|---:|---:|---:|---:|---:|
| 3 | 30 | 7 | 4 | 0 | 0 |
| 3 | 30 | 11 | 7 | 0 | 0 |
| 3 | 30 | 13 | 10 | 0 | 0 |
| 4 | 210 | 11 | 1 | 0 | 0 |
| 4 | 210 | 13 | 7 | 0 | 0 |
| 5 | 2310 | 13 | 3 | 0 | 0 |

Complemento/cascata:

| k | W | limite | candidatos coprimos checados | primos no complemento | falhas |
|---:|---:|---:|---:|---:|---:|
| 1 | 2 | 5.000 | 2.499 | 668 | 0 |
| 2 | 6 | 20.000 | 6.666 | 2.260 | 0 |
| 3 | 30 | 100.000 | 26.665 | 9.589 | 0 |
| 4 | 210 | 100.000 | 22.856 | 9.588 | 0 |
| 5 | 2310 | 100.000 | 20.778 | 9.587 | 0 |

### Interpretação

A cadeia formal agora é:

1. `q | N` é hiperplano linear nos coeficientes.
2. `N=r+Wt` separa roda cristalizada e odômetro.
3. Cada hiperplano vira uma classe rotativa `t ≡ -rW^-1 mod q`.
4. Primos são o complemento da união dos hiperplanos com `p_k < q <= sqrt(N)`.
5. A cascata exata é o produto finito dos deltas desses hiperplanos.

Aplicação imediata a frentes bloqueadas: C3/C6 devem usar agora `h(q,r)` como feature primária validada, em vez de features soltas de `spoke` e `c_k`.

---

## 2026-05-10 — C10: assinatura de hiperplanos em C3/C6

### Objetivo

Aplicar a formalização dos hiperplanos às frentes C3/C6 usando a assinatura:

```text
h(q,r) = -rW^-1 mod q
```

em vez de features soltas como `spoke`, `c3` ou `giro mod 77`.

### Teste de originalidade interno

1. **O primesieve já faz isso?**
   - Como marcação completa de compostos por roda, sim, isso é o mesmo território matemático do crivo.
   - Como análise estatística da assinatura `load/dead/collision` para explicar fertilidade e gaps, esta sessão é uma aplicação da geometria formalizada, não um motor de performance.

2. **Isso pode ser feito com memcpy + AND binário puro?**
   - A união completa `dead` poderia virar bitmap, mas aqui ela é usada apenas como medida explicativa. Não foi criado motor de geração de primos.

3. **Isso explora a estrutura fractal do domínio primorial?**
   - Sim. Cada hiperplano `h(q,r)` é projetado sobre os spokes vivos da roda 30 e agregado por giro.

### Arquivos criados

- `codigos/c10_assinatura_hiperplanos.py`
- `resultados/c10_assinatura_hiperplanos_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c10_assinatura_hiperplanos.py
```

### Resultado

Status: `C10_ASSINATURA_HIPERPLANOS_OK`

Parâmetros:

| Medida | Valor |
|---|---:|
| Limite | 500.000 |
| Roda | 30 |
| Primos intrusos `q>5`, `q^2<=N` | 123 |
| Giros completos checados | 16.665 |
| Divergências na reconstrução da união de hiperplanos | 0 |

Fertilidade:

| Métrica | Valor |
|---|---:|
| Pearson(`load`, primos/giro) | -0.661635 |
| Pearson(`dead`, primos/giro) | -1.000000 |
| Pearson(`collision`, primos/giro) | -0.207198 |
| `load` médio em giros desertos | 11.5213 |
| `load` médio em giros férteis | 3.3551 |

Predição temporal de gaps:

| Modelo | MAE teste | Melhoria |
|---|---:|---:|
| baseline | 7.47799 | — |
| `load` | 7.30017 | 2.38% |
| `dead` | 6.75979 | 9.60% |
| `load + collision` | 6.74989 | 9.74% |
| `load + collision + gap_anterior` | 6.51415 | 12.89% |

### Interpretação

`h(q,r)` é a feature correta para C3/C6. Porém a assinatura precisa ser separada em dois níveis:

- `load` mede pressão geométrica de primeira ordem e melhora pouco a predição de gap fora da amostra;
- `dead` ou `load+collision` carregam a união completa dos hiperplanos e ficam próximos do próprio crivo, então servem como limite explicativo, não como preditor barato.

### Próxima ação

Criar C11: assinatura parcial dos hiperplanos, variando `Q` em `q <= Q < sqrt(N)`, para medir a curva entre informação local barata e cascata completa.

---

## 2026-05-10 — C11: curva da assinatura parcial por corte Q

### Objetivo

Medir quanta informação aparece antes da cascata completa, usando somente hiperplanos:

```text
q <= Q < sqrt(N)
```

### Arquivos criados

- `codigos/c11_assinatura_parcial.py`
- `resultados/c11_assinatura_parcial_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c11_assinatura_parcial.py
```

### Resultado

Status: `C11_ASSINATURA_PARCIAL_OK`

Parâmetros:

| Medida | Valor |
|---|---:|
| Limite | 500.000 |
| Roda | 30 |
| Giros completos | 16.665 |
| Amostras de gaps | 41.527 |
| MAE baseline | 7.47799 |

Curva:

| Q | #q usados | Corr(`load`, primos/giro) | Giros exatos | Erro médio primos/giro | Melhoria `dead` gaps |
|---:|---:|---:|---:|---:|---:|
| 7 | 1 | -0.1039 | 0.08% | 4.3652 | -0.01% |
| 11 | 2 | -0.2320 | 0.38% | 3.7419 | 0.21% |
| 17 | 4 | -0.3007 | 1.82% | 2.9239 | 0.62% |
| 31 | 8 | -0.3898 | 8.18% | 2.0934 | 1.48% |
| 53 | 13 | -0.4501 | 16.57% | 1.5971 | 2.57% |
| 101 | 23 | -0.5152 | 31.62% | 1.0874 | 4.15% |
| 223 | 45 | -0.5889 | 59.92% | 0.5206 | 6.62% |
| 707 | 123 | -0.6616 | 100.00% | 0.0000 | 9.60% |

### Interpretação

O corte `Q=223` é uma zona intermediária importante:

- usa 45 dos 123 hiperplanos da cascata completa;
- reconstrói exatamente 59.92% dos giros;
- reduz o erro médio para 0.52 primo/giro;
- melhora o modelo `dead_Q` de gaps em 6.62% fora da amostra.

Isso cria uma ponte prática para C6: estudar predição parcial com `Q` explícito, sem confundir assinatura parcial com crivo integral.

### Aplicação a outras frentes

- **C3:** substituir "#ponteiros" genérico por `load_Q(t)` e reportar o corte `Q`.
- **C6:** usar `dead_Q(t)` e `collision_Q(t)` como features graduais.
- **C5:** controlar/remover hiperplanos até `Q` antes de procurar sinais espectrais fracos, pois os filtros primários dominam o odômetro.

---

## 2026-05-10 — C12: zeta no resíduo controlado por hiperplanos

### Objetivo

Usar a curva `Q` do C11 em C5, removendo/controlando hiperplanos até `Q` antes de procurar sinais espectrais fracos no odômetro.

Definição testada:

```text
R_Q(g) = primos_reais_no_giro(g) - sobreviventes_previstos_por_H_{q<=Q}(g)
```

### Arquivos criados

- `codigos/c12_zeta_residuo_controlado.py`
- `resultados/c12_zeta_residuo_controlado_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c12_zeta_residuo_controlado.py
```

### Resultado

Status: `C12_ZETA_RESIDUO_CONTROLADO_OK`

Parâmetros:

| Medida | Valor |
|---|---:|
| Limite | 2.000.000 |
| Roda | 30 |
| Giros completos | 66.665 |
| Corte completo `sqrt(N)` | 1.414 |
| Zeros testados | 10 primeiros |

Curva de controle:

| Q | #q usados | Erro médio reconstrução | Giros exatos | Maior pico primário | Maior razão em zero |
|---:|---:|---:|---:|---:|---:|
| 0 | 0 | 5.7661 | 0.00% | 98.84x | 2.10x |
| 7 | 1 | 4.6233 | 0.04% | 431.03x | 2.12x |
| 31 | 8 | 2.3515 | 5.21% | 112.83x | 2.11x |
| 101 | 23 | 1.3518 | 22.37% | 51.53x | 2.87x |
| 223 | 45 | 0.8446 | 41.53% | 31.10x | 3.14x |
| 707 | 123 | 0.1848 | 83.62% | 7.07x | 3.95x |
| 1414 | 220 | 0.0000 | 100.00% | 0.00x | 0.00x |

### Interpretação

O controle por `Q` reduz os picos primários do crivo de forma clara: o maior pico linear cai de `98.84x` em `Q=0` para `7.07x` em `Q=707`. O primeiro zero da zeta sobe até `3.95x`, mas os demais zeros não formam uma família coerente de picos.

Conclusão científica: resultado ainda inconclusivo para detecção de zeros. O avanço é metodológico: futuras buscas em C5 devem sempre operar no resíduo `R_Q` e reportar o maior pico primário remanescente.

### Próxima ação

Repetir C12 em janelas logarítmicas e/ou escala maior (`10^7` ou `10^8`) para testar se o sinal em `rho1` persiste. Se não persistir entre janelas, tratar como artefato finito.

---

## 2026-05-10 — C13: estabilidade do resíduo controlado em janelas

### Objetivo

Testar se o sinal em `rho1` observado no C12 persiste em janelas logarítmicas do odômetro.

### Arquivos criados

- `codigos/c13_zeta_janelas.py`
- `resultados/c13_zeta_janelas_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c13_zeta_janelas.py
```

### Resultado

Status: `C13_ZETA_JANELAS_OK`

Parâmetros:

| Medida | Valor |
|---|---:|
| Limite | 2.000.000 |
| Roda | 30 |
| Giros completos | 66.665 |
| Cortes Q | 223, 707 |
| Janelas usadas | 5 |

Resumo:

| Q | #q usados | Erro médio global | Giros exatos | rho1 média | rho1 máx | Leitura |
|---:|---:|---:|---:|---:|---:|---|
| 223 | 45 | 0.8446 | 41.53% | 1.7177x | 3.7172x | aparece em janelas médias, mas não domina a maior |
| 707 | 123 | 0.1848 | 83.62% | 0.5353x | 2.6763x | resíduo só existe de fato na última janela |

Detalhe importante:

- Em `Q=223`, a maior janela ainda é dominada por pico primário `p=7` com `35.14x`; `rho1` fica em `1.91x`.
- Em `Q=707`, as quatro primeiras janelas têm resíduo zero; a última tem `rho1=2.68x`, mas `p=7=8.37x`.

### Interpretação

O teste de janelas enfraquece a leitura positiva do C12. O sinal em `rho1` não é estável entre janelas e ainda fica abaixo de picos primários remanescentes quando há resíduo suficiente.

Status de C5: ponte teórica via fórmula explícita, mas sem evidência computacional robusta nesta escala.

### Próxima ação

Antes de aumentar escala, criar teste de significância por frequências aleatórias pareadas nas mesmas janelas. Reportar percentil empírico dos `rho_i`, não apenas razão contra ruído médio.

---

## 2026-05-10 — C14: significância dos zeros no resíduo controlado

### Objetivo

Testar os zeros da zeta contra frequências aleatórias pareadas nas mesmas janelas do C13.

Critério definido:

```text
percentil >= 95% em múltiplas janelas ativas
```

### Arquivos criados

- `codigos/c14_significancia_zeta_residuo.py`
- `resultados/c14_significancia_zeta_residuo_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c14_significancia_zeta_residuo.py
```

### Resultado

Status: `C14_SIGNIFICANCIA_ZETA_RESIDUO_OK`

Parâmetros:

| Medida | Valor |
|---|---:|
| Limite | 2.000.000 |
| Roda | 30 |
| Cortes Q | 223, 707 |
| Zeros testados | 10 primeiros |
| Controles por zero/janela | 96 |
| Semente aleatória | 20260510 |
| Max amostras por janela | 8.192 |

Resultado por corte:

| Q | Janelas ativas | Melhor zero | Melhor percentil | rho1 percentil médio | rho1 percentil máx | Zeros com >=95% |
|---:|---:|---:|---:|---:|---:|---:|
| 223 | 3 | rho3 | 89.58 | 56.25 | 65.63 | 0 |
| 707 | 1 | rho3 | 79.17 | 7.29 | 7.29 | 0 |

### Interpretação

Nenhum dos 10 zeros passou o critério de 95% em qualquer janela ativa. O aparente sinal em `rho1` do C12 não sobrevive ao controle por frequências aleatórias pareadas.

Status de C5: inconclusivo/negativo nesta escala. A ponte com zeta permanece teórica via fórmula explícita, mas não há evidência computacional robusta nos contadores primoriais até `N=2.000.000`.

### Decisão

Não aumentar escala imediatamente. Consolidar a síntese da frente e voltar para C6 com `dead_Q`, `load_Q` e `collision_Q`, onde houve ganho mensurável e validado.

---

## 2026-05-10 — Síntese v1 e C15: predição parcial de gaps

### Objetivo

Consolidar a frente `contadores_primoriais` e voltar para C6 usando as features parciais validadas:

```text
load_Q(t), dead_Q(t), collision_Q(t)
```

sempre reportando o corte `Q`.

### Arquivos criados

- `resultados/sintese_contadores_primoriais_v1.md`
- `codigos/c15_predicao_parcial_gaps.py`
- `resultados/c15_predicao_parcial_gaps_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c15_predicao_parcial_gaps.py
```

### Resultado

Status: `C15_PREDICAO_PARCIAL_GAPS_OK`

Parâmetros:

| Medida | Valor |
|---|---:|
| Limite | 500.000 |
| Roda | 30 |
| Amostras | 41.527 |
| Treino temporal | 29.068 |
| Teste temporal | 12.459 |
| MAE baseline | 7.47799 |

Melhoria no teste temporal:

| Q | #q usados | `load_Q` | `dead_Q` | `load+dead+collision` | `+ gap_anterior` | histograma |
|---:|---:|---:|---:|---:|---:|---:|
| 0 | 0 | 0.00% | 0.00% | 0.00% | 0.17% | 0.22% |
| 53 | 13 | 1.21% | 2.57% | 2.58% | 3.01% | 3.91% |
| 101 | 23 | 1.88% | 4.15% | 4.19% | 5.01% | 6.57% |
| 223 | 45 | 2.55% | 6.62% | 6.71% | 7.92% | 9.78% |
| 707 | 123 | 2.38% | 9.60% | 9.74% | 12.89% | 17.36% |

### Interpretação

`dead_Q` é a feature parcial mais forte para gaps. O corte `Q=223` permanece como zona intermediária útil: não é cascata completa, mas já melhora `dead_Q` em 6.62% e o histograma parcial em 9.78%.

O corte `Q=707` é limite explicativo porque equivale a usar todos os primos até `sqrt(N)` em `N=500.000`.

### Próxima ação

Criar C16 multi-escala para verificar se os ganhos de `dead_Q` e histograma parcial persistem em `N=500.000`, `1.000.000` e `2.000.000`.

---

## 2026-05-10 — C16: predição multi-escala de gaps

### Objetivo

Verificar se os ganhos de C15 persistem quando `N` cresce, mantendo os cortes parciais:

```text
Q = 53, 101, 223
```

e comparando com o limite explicativo:

```text
Q = floor(sqrt(N))
```

### Arquivos criados

- `codigos/c16_predicao_multiescala.py`
- `resultados/c16_predicao_multiescala_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c16_predicao_multiescala.py
```

### Resultado

Status: `C16_PREDICAO_MULTIESCALA_OK`

Parâmetros:

| Medida | Valor |
|---|---:|
| Roda | 30 |
| Limites testados | 500.000, 1.000.000, 2.000.000 |
| Treino/teste | 70% / 30% temporal |
| Cortes parciais | 53, 101, 223 |
| Corte completo | `floor(sqrt(N))` |

Resumo das melhorias no teste temporal:

| N | Q | #q usados | baseline MAE | `dead_Q` | `+ gap_anterior` | histograma |
|---:|---:|---:|---:|---:|---:|---:|
| 500.000 | 53 | 13 | 7.47799 | 2.57% | 3.01% | 3.91% |
| 500.000 | 101 | 23 | 7.47799 | 4.15% | 5.01% | 6.17% |
| 500.000 | 223 | 45 | 7.47799 | 6.62% | 7.92% | 9.68% |
| 500.000 | 707 | 123 | 7.47799 | 9.60% | 12.89% | 16.89% |
| 1.000.000 | 53 | 13 | 8.01272 | 2.34% | 3.24% | 4.77% |
| 1.000.000 | 101 | 23 | 8.01272 | 3.94% | 4.79% | 6.78% |
| 1.000.000 | 223 | 45 | 8.01272 | 5.73% | 7.16% | 10.14% |
| 1.000.000 | 1.000 | 165 | 8.01272 | 9.81% | 13.39% | 18.51% |
| 2.000.000 | 53 | 13 | 8.58906 | 2.86% | 3.36% | 4.93% |
| 2.000.000 | 101 | 23 | 8.58906 | 3.75% | 4.76% | 6.66% |
| 2.000.000 | 223 | 45 | 8.58906 | 5.79% | 6.81% | 9.59% |
| 2.000.000 | 1.414 | 220 | 8.58906 | 10.02% | 13.68% | 19.41% |

### Interpretação

`Q=223` permanece como corte parcial recomendado. Ele usa 45 hiperplanos e mantém ganho mensurável nas três escalas:

| N | `dead_Q` | `+ gap_anterior` | histograma |
|---:|---:|---:|---:|
| 500.000 | 6.62% | 7.92% | 9.68% |
| 1.000.000 | 5.73% | 7.16% | 10.14% |
| 2.000.000 | 5.79% | 6.81% | 9.59% |

O corte `Q=floor(sqrt(N))` deve ser mantido separado como teto explicativo, pois usa todos os hiperplanos necessários para controlar compostos até `N`.

### Decisão

Manter a frente de predição em `Q=223` e testar uma extensão moderada `Q=331` antes de escalar. O próximo passo técnico é C17: regularizar o histograma com bins hierárquicos e ablation fina de `spoke`, `dead_Q`, `load_Q` e `collision_Q`.

---

## 2026-05-10 — C17: histograma hierárquico e ablation

### Objetivo

Regularizar o histograma de C15/C16 por backoff hierárquico e separar a contribuição de:

```text
spoke, dead_Q, load_Q, collision_Q
```

### Arquivos criados

- `codigos/c17_histograma_hierarquico.py`
- `resultados/c17_histograma_hierarquico_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c17_histograma_hierarquico.py
```

### Resultado

Status: `C17_HISTOGRAMA_HIERARQUICO_OK`

Parâmetros:

| Medida | Valor |
|---|---:|
| Roda | 30 |
| Limites | 500.000, 1.000.000, 2.000.000 |
| Cortes Q | 223, 331 |
| Treino/teste | 70% / 30% temporal |
| Min contagem histograma plano | 8 |
| Min contagem histograma hierárquico | 16 |

Resultado principal:

| N | Q | baseline MAE | hist plano | hist hierárquico | fallback plano | fallback hierárquico |
|---:|---:|---:|---:|---:|---:|---:|
| 500.000 | 223 | 7.47799 | 9.68% | 10.18% | 1.00% | 0.00% |
| 500.000 | 331 | 7.47799 | 12.42% | 12.94% | 1.06% | 0.00% |
| 1.000.000 | 223 | 8.01272 | 10.14% | 10.44% | 0.83% | 0.00% |
| 1.000.000 | 331 | 8.01272 | 12.22% | 12.54% | 0.69% | 0.00% |
| 2.000.000 | 223 | 8.58906 | 9.59% | 9.67% | 0.22% | 0.00% |
| 2.000.000 | 331 | 8.58906 | 11.35% | 11.45% | 0.26% | 0.00% |

### Ablation

Perda de MAE contra o histograma hierárquico completo:

| N | Q | sem spoke | sem dead_Q | sem load_Q | sem collision_Q |
|---:|---:|---:|---:|---:|---:|
| 500.000 | 223 | +3.20% | +3.64% | -0.20% | -0.23% |
| 500.000 | 331 | +4.61% | +5.07% | -0.15% | -0.20% |
| 1.000.000 | 223 | +4.26% | +3.43% | -0.08% | -0.04% |
| 1.000.000 | 331 | +4.68% | +4.40% | -0.09% | -0.04% |
| 2.000.000 | 223 | +3.56% | +2.99% | -0.02% | -0.02% |
| 2.000.000 | 331 | +4.23% | +3.90% | -0.04% | -0.02% |

### Interpretação

O backoff hierárquico melhora o histograma plano e remove fallback para média global. A melhora é pequena porque o histograma plano já tinha alta cobertura, mas o modelo fica mais regular.

`spoke` e `dead_Q` são os componentes que sustentam o ganho do histograma. `spoke` isolado é fraco, mas combinado com `dead_Q` melhora o regime local de gaps. `load_Q` e `collision_Q`, como bins finos, não ajudaram nesta versão e devem voltar como features agregadas ou contínuas.

`Q=331` melhora `Q=223` nas três escalas sem usar o corte completo `sqrt(N)`, então é uma extensão parcial moderada válida para o próximo teste.

### Decisão

Criar C18 em `N=5.000.000`, comparando `Q=223` e `Q=331` com:

```text
dead_Q linear
hist(spoke+dead_Q)
hist hierarquico(spoke+dead_Q)
```

---

## 2026-05-10 — C18: spoke + dead_Q em N=5M

### Objetivo

Escalar o resultado de C17 para `N=5.000.000`, usando apenas a assinatura que resistiu ao ablation:

```text
spoke + dead_Q
```

### Arquivos criados

- `codigos/c18_spoke_dead_5m.py`
- `resultados/c18_spoke_dead_5m_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c18_spoke_dead_5m.py
```

### Resultado

Status: `C18_SPOKE_DEAD_5M_OK`

Parâmetros:

| Medida | Valor |
|---|---:|
| Limite | 5.000.000 |
| Roda | 30 |
| Primos até N | 348.513 |
| `sqrt(N)` | 2.236 |
| Amostras | 348.502 |
| Treino/teste | 243.951 / 104.551 |
| MAE baseline | 9.23449 |
| Cortes Q | 223, 331 |

Melhoria percentual no teste temporal:

| Q | #q usados | `dead_Q` linear | `dead_Q` hist | `spoke` hist | `spoke+dead_Q` |
|---:|---:|---:|---:|---:|---:|
| 223 | 45 | 5.29% | 5.83% | 0.80% | 8.88% |
| 331 | 64 | 6.38% | 7.19% | 0.80% | 10.50% |

MAE absoluto:

| Q | baseline | `dead_Q` linear | `dead_Q` hist | `spoke+dead_Q` |
|---:|---:|---:|---:|---:|
| 223 | 9.23449 | 8.74564 | 8.69629 | 8.41445 |
| 331 | 9.23449 | 8.64487 | 8.57051 | 8.26528 |

### Interpretação

Em `N=5M`, todos os bins `spoke+dead_Q` tiveram suporte suficiente no treino. O histograma hierárquico não precisou recuar e ficou igual ao histograma plano, com cobertura de 100%.

`Q=331` continua melhor que `Q=223`, mas o ganho adicional caiu para `+1.62 p.p.`. Isso mantém `Q=331` como extensão parcial útil, mas indica que a vantagem marginal deve ser acompanhada em escalas maiores.

O par `(spoke, dead_Q)` é a assinatura parcial mínima mais estável encontrada nesta frente até agora.

### Decisão

Criar C19 para testar:

```text
N = 10.000.000
Q = 223, 331, 467
modelo = hist(spoke+dead_Q)
```

O corte `Q=467` entra como extensão parcial intermediária, ainda distante de `sqrt(10.000.000)`.

---

## 2026-05-10 — C19: spoke + dead_Q em N=10M

### Objetivo

Testar em `N=10.000.000` a assinatura parcial:

```text
spoke + dead_Q
```

com os cortes:

```text
Q = 223, 331, 467
```

### Arquivos criados

- `codigos/c19_spoke_dead_10m.py`
- `resultados/c19_spoke_dead_10m_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c19_spoke_dead_10m.py
```

### Resultado

Status: `C19_SPOKE_DEAD_10M_OK`

Parâmetros:

| Medida | Valor |
|---|---:|
| Limite | 10.000.000 |
| Roda | 30 |
| Primos até N | 664.579 |
| Referência `pi(10M)` | 664.579 |
| `sqrt(N)` | 3.162 |
| Amostras | 664.568 |
| Treino/teste | 465.197 / 199.371 |
| MAE baseline | 9.76564 |
| Min contagem por bin | 24 |

Melhoria percentual no teste temporal:

| Q | #q usados | `dead_Q` linear | `dead_Q` hist | `spoke` hist | `spoke+dead_Q` |
|---:|---:|---:|---:|---:|---:|
| 223 | 45 | 5.20% | 5.63% | 1.18% | 8.61% |
| 331 | 64 | 6.18% | 6.71% | 1.18% | 10.02% |
| 467 | 88 | 7.11% | 7.95% | 1.18% | 11.51% |

Ganho marginal:

| Salto | ganho adicional em `spoke+dead_Q` |
|---|---:|
| Q=223 -> Q=331 | +1.41 p.p. |
| Q=331 -> Q=467 | +1.49 p.p. |

### Interpretação

O par `(spoke, dead_Q)` permanece estável em `10M`. `spoke` isolado melhora pouco, `dead_Q` isolado melhora mais, e a combinação dos dois tem o melhor resultado.

`Q=467` é o melhor corte parcial testado até agora para `hist(spoke+dead_Q)`, com `11.51%` de melhoria. Como `sqrt(10M)=3162`, o teste ainda fica distante da cascata completa.

### Decisão

Criar C20 para estimar curva de saturação em `10M`:

```text
Q = 223, 331, 467, 661, 887
modelo = hist(spoke+dead_Q)
```

Objetivo: medir se o ganho marginal começa a cair antes de chegar perto de `sqrt(N)`.

---

## 2026-05-10 — C20: curva de saturação em N=10M

### Objetivo

Medir a curva de ganho do modelo:

```text
hist(spoke+dead_Q)
```

com `N=10.000.000` e cortes:

```text
Q = 223, 331, 467, 661, 887
```

### Arquivos criados

- `codigos/c20_curva_saturacao_10m.py`
- `resultados/c20_curva_saturacao_10m_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c20_curva_saturacao_10m.py
```

### Resultado

Status: `C20_CURVA_SATURACAO_10M_OK`

Parâmetros:

| Medida | Valor |
|---|---:|
| Limite | 10.000.000 |
| Roda | 30 |
| Primos até N | 664.579 |
| Referência `pi(10M)` | 664.579 |
| `sqrt(N)` | 3.162 |
| Amostras | 664.568 |
| Treino/teste | 465.197 / 199.371 |
| MAE baseline | 9.76564 |
| Min contagem por bin | 24 |

Resultado por corte:

| Q | #q usados | Q/sqrt(N) | `dead_Q` hist | `spoke+dead_Q` hist | MAE `spoke+dead_Q` |
|---:|---:|---:|---:|---:|---:|
| 223 | 45 | 7.05% | 5.63% | 8.61% | 8.92479 |
| 331 | 64 | 10.47% | 6.71% | 10.02% | 8.78753 |
| 467 | 88 | 14.77% | 7.95% | 11.51% | 8.64208 |
| 661 | 118 | 20.90% | 9.00% | 12.80% | 8.51535 |
| 887 | 151 | 28.05% | 9.89% | 14.07% | 8.39168 |

Ganho marginal:

| Salto | hiperplanos extras | ganho adicional | ganho por hiperplano extra |
|---|---:|---:|---:|
| 223 -> 331 | 19 | +1.41 p.p. | 0.07397 |
| 331 -> 467 | 24 | +1.49 p.p. | 0.06206 |
| 467 -> 661 | 30 | +1.30 p.p. | 0.04326 |
| 661 -> 887 | 33 | +1.27 p.p. | 0.03838 |

### Interpretação

O ganho absoluto continua crescendo até `Q=887`, mas o ganho por hiperplano extra cai de `0.07397` para `0.03838` ponto percentual. Isso indica queda de eficiência marginal mesmo em regime parcial.

`Q=887` usa 151 hiperplanos e ainda representa apenas `28.05%` de `sqrt(10M)`. O teste não usa a cascata completa.

### Decisão

Criar C21 para medir custo-benefício parcial:

```text
N = 10.000.000
Q = 223, 331, 467, 661, 887, 1223, 1601
modelo = hist(spoke+dead_Q)
metrica = ganho / #hiperplanos usados
```

Objetivo: escolher um corte operacional com bom ganho e custo controlado, sem perseguir apenas o maior `Q`.

---

## 2026-05-10 — C21: custo-benefício parcial em N=10M

### Objetivo

Comparar custo-benefício do modelo:

```text
hist(spoke+dead_Q)
```

em `N=10.000.000`, usando:

```text
Q = 223, 331, 467, 661, 887, 1223, 1601
```

### Arquivos criados

- `codigos/c21_custo_beneficio_10m.py`
- `resultados/c21_custo_beneficio_10m_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c21_custo_beneficio_10m.py
```

### Resultado

Status: `C21_CUSTO_BENEFICIO_10M_OK`

Parâmetros:

| Medida | Valor |
|---|---:|
| Limite | 10.000.000 |
| Roda | 30 |
| Primos até N | 664.579 |
| Referência `pi(10M)` | 664.579 |
| `sqrt(N)` | 3.162 |
| Amostras | 664.568 |
| Treino/teste | 465.197 / 199.371 |
| MAE baseline | 9.76564 |
| Min contagem por bin | 24 |

Resultado por corte:

| Q | #q usados | Q/sqrt(N) | `dead_Q` hist | `spoke+dead_Q` hist | MAE `spoke+dead_Q` | ganho/#q |
|---:|---:|---:|---:|---:|---:|---:|
| 223 | 45 | 7.05% | 5.63% | 8.61% | 8.92479 | 0.19134 |
| 331 | 64 | 10.47% | 6.71% | 10.02% | 8.78753 | 0.15650 |
| 467 | 88 | 14.77% | 7.95% | 11.51% | 8.64208 | 0.13074 |
| 661 | 118 | 20.90% | 9.00% | 12.80% | 8.51535 | 0.10850 |
| 887 | 151 | 28.05% | 9.89% | 14.07% | 8.39168 | 0.09317 |
| 1223 | 197 | 38.68% | 11.08% | 15.83% | 8.21968 | 0.08036 |
| 1601 | 249 | 50.63% | 12.31% | 17.46% | 8.06067 | 0.07012 |

Ganho marginal:

| Salto | hiperplanos extras | ganho adicional | ganho por hiperplano extra |
|---|---:|---:|---:|
| 223 -> 331 | 19 | +1.41 p.p. | 0.07397 |
| 331 -> 467 | 24 | +1.49 p.p. | 0.06206 |
| 467 -> 661 | 30 | +1.30 p.p. | 0.04326 |
| 661 -> 887 | 33 | +1.27 p.p. | 0.03838 |
| 887 -> 1223 | 46 | +1.76 p.p. | 0.03829 |
| 1223 -> 1601 | 52 | +1.63 p.p. | 0.03131 |

### Interpretação

O maior ganho bruto ocorre em `Q=1601`, com `17.46%`. O melhor ganho por hiperplano usado ocorre em `Q=223`, com `0.19134` ponto percentual por hiperplano.

Isso cria uma fronteira custo-benefício:

| Uso | Corte | Razão |
|---|---:|---|
| Conservador/eficiente | 223 | maior ganho por hiperplano usado |
| Intermediário | 887 | ganho de 14.07% usando 151 hiperplanos |
| Teto parcial testado | 1601 | maior ganho bruto, 17.46%, usando 249 hiperplanos |

### Decisão

Usar três cortes canônicos nos próximos testes:

```text
Q=223   conservador
Q=887   operacional intermediário
Q=1601  teto parcial testado
```

Criar C22 para testar transferência temporal:

```text
treinar bins em N=10M ate 70%
testar em faixas finais separadas: 70-80%, 80-90%, 90-100%
Q = 223, 887, 1601
modelo = hist(spoke+dead_Q)
```

---

## 2026-05-10 — C22: transferência temporal em N=10M

### Objetivo

Testar se o modelo:

```text
hist(spoke+dead_Q)
```

treinado nos primeiros `70%` das amostras transfere para as faixas finais:

```text
70-80%, 80-90%, 90-100%
```

### Arquivos criados

- `codigos/c22_transferencia_temporal_10m.py`
- `resultados/c22_transferencia_temporal_10m_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c22_transferencia_temporal_10m.py
```

### Resultado

Status: `C22_TRANSFERENCIA_TEMPORAL_10M_OK`

Parâmetros:

| Medida | Valor |
|---|---:|
| Limite | 10.000.000 |
| Roda | 30 |
| Primos até N | 664.579 |
| Referência `pi(10M)` | 664.579 |
| `sqrt(N)` | 3.162 |
| Amostras | 664.568 |
| Treino | primeiros 70% |
| Tamanho do treino | 465.197 |
| Tamanho por janela | 66.457 |
| Min contagem por bin | 24 |

Resultado agregado:

| Q | #q usados | Q/sqrt(N) | bins | melhoria agregada | MAE hist | cobertura |
|---:|---:|---:|---:|---:|---:|---:|
| 223 | 45 | 7.05% | 56 | 8.61% | 8.92479 | 100.00% |
| 887 | 151 | 28.05% | 56 | 14.07% | 8.39168 | 100.00% |
| 1601 | 249 | 50.63% | 56 | 17.46% | 8.06067 | 100.00% |

Estabilidade temporal:

| Q | 70-80% | 80-90% | 90-100% | spread |
|---:|---:|---:|---:|---:|
| 223 | 8.51% | 8.81% | 8.51% | 0.30 p.p. |
| 887 | 14.03% | 14.26% | 13.92% | 0.34 p.p. |
| 1601 | 17.53% | 17.71% | 17.14% | 0.57 p.p. |

### Interpretação

O ganho não degrada de forma forte na última janela. Os três cortes canônicos transferem do treino `0-70%` para as janelas finais com cobertura de 100%.

Isso reduz a chance de que o ganho de C21 seja apenas ajuste local ao bloco final completo. A assinatura `spoke+dead_Q` permanece informativa ao longo do tempo em `N=10M`.

### Decisão

Pausar a sequência de novos testes e revisar os caminhos disponíveis:

```text
1. Escala: repetir cortes canônicos em N=50M.
2. Teoria: formalizar assinatura parcial minima (spoke, dead_Q).
3. Aplicacao cruzada: testar dead_Q como feature auxiliar em outra frente bloqueada.
```

---

## 2026-05-10 — T7: teorema da assinatura parcial

### Objetivo

Transformar o resultado local `(spoke, dead_Q)` em estrutura matematica geral finita.

### Arquivos criados

- `codigos/validar_teorema_assinatura_parcial.py`
- `resultados/teorema_assinatura_parcial_v1.md`
- `resultados/validacao_teorema_assinatura_parcial_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/validar_teorema_assinatura_parcial.py
```

### Resultado

Status: `VALIDACAO_TEOREMA_ASSINATURA_PARCIAL_OK`

Propriedades validadas:

1. `dead_Q` construido por hiperplanos coincide com divisibilidade direta.
2. `0 <= dead_Q(t) <= phi(W)`.
3. `dead_Q(t)` e monotono em `Q`.
4. `(spoke, dead_Q)` define particionamento finito.
5. O histograma `(spoke, dead_Q)` reduz MAE de gaps em teste temporal.

Resultado formal:

| W | limite | Q | match hiperplano/direto | bounds | dead min | dead max |
|---:|---:|---:|---|---|---:|---:|
| 30 | 2.000.000 | 223 | sim | sim | 0 | 8 |
| 30 | 2.000.000 | 887 | sim | sim | 0 | 8 |
| 210 | 2.000.000 | 223 | sim | sim | 5 | 37 |
| 210 | 2.000.000 | 887 | sim | sim | 5 | 43 |

Teste empirico de gaps:

| W | Q | `dead_Q` ganho | `(spoke, dead_Q)` ganho | cobertura |
|---:|---:|---:|---:|---:|
| 30 | 223 | 6.45% | 9.68% | 100.00% |
| 30 | 887 | 11.84% | 17.34% | 99.99% |
| 210 | 223 | 1.16% | 3.10% | 99.22% |
| 210 | 887 | 1.54% | 3.64% | 99.39% |

### Enunciado central

Para `W=P_k#`, `U_W` o conjunto de spokes vivos e `N=r+Wt`, defina:

```text
M_Q(t) = {r em U_W : existe q <= Q, q nao divide W, q | r+Wt, q^2 <= r+Wt}
dead_Q(t) = |M_Q(t)|
A_Q(N) = (r, dead_Q(t))
```

Entao `dead_Q(t)` e o tamanho da uniao parcial dos hiperplanos de divisibilidade que atingem o giro `t`; ele e limitado por `phi(W)`, monotono em `Q` e gera particionamento finito dos candidatos coprimos a `W`.

### Interpretação

A parte formal e geral para rodas primoriais. A parte preditiva ainda e empirica e depende da roda: em `W=30` o ganho foi forte; em `W=210` o ganho existiu, mas foi menor neste desenho experimental.

### Limite de honestidade

T7 nao prova uma lei geral dos gaps. Ele fornece a linguagem finita que pode sustentar uma teoria geral:

```text
hiperplanos -> dead_Q -> assinatura parcial -> informacao local da cascata
```

### Decisão

O caminho de contribuicao geral agora passa por:

```text
T8 -- Entropia da Assinatura Parcial
```

Objetivo: medir e formalizar quanta incerteza sobre primalidade/gaps e removida pela uniao parcial dos hiperplanos ate `Q`.

---

## 2026-05-10 — T8: entropia da assinatura parcial

### Objetivo

Medir quanta incerteza e removida por:

```text
dead_Q
(spoke, dead_Q)
```

sobre:

```text
primalidade
gap ate o proximo primo
```

### Arquivos criados

- `codigos/validar_entropia_assinatura_parcial.py`
- `resultados/teorema_entropia_assinatura_parcial_v1.md`
- `resultados/validacao_entropia_assinatura_parcial_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/validar_entropia_assinatura_parcial.py
```

### Resultado

Status: `VALIDACAO_T8_ENTROPIA_ASSINATURA_PARCIAL_OK`

Propriedades validadas:

1. `I(Y; dead_Q) >= 0`.
2. `I(Y; spoke,dead_Q) >= 0`.
3. `I(Y; spoke,dead_Q) >= I(Y; dead_Q)`.
4. A reducao de entropia e mensuravel em bits.

### Primalidade

| W | N | Q | H(prime) | I(prime; dead_Q) | reducao | I(prime; spoke,dead_Q) | reducao |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | 10.000.000 | 223 | 0.81003 | 0.04044 | 4.99% | 0.04087 | 5.05% |
| 30 | 10.000.000 | 887 | 0.81003 | 0.06821 | 8.42% | 0.06852 | 8.46% |
| 30 | 10.000.000 | 1601 | 0.81003 | 0.08314 | 10.26% | 0.08341 | 10.30% |
| 210 | 2.000.000 | 223 | 0.91050 | 0.00478 | 0.52% | 0.00681 | 0.75% |
| 210 | 2.000.000 | 887 | 0.91050 | 0.01247 | 1.37% | 0.01483 | 1.63% |

### Gaps

| W | N | Q | H(gap) | I(gap; dead_Q) | reducao | I(gap; spoke,dead_Q) | reducao |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | 10.000.000 | 223 | 4.17085 | 0.08628 | 2.07% | 1.05156 | 25.21% |
| 30 | 10.000.000 | 887 | 4.17085 | 0.16154 | 3.87% | 1.15893 | 27.79% |
| 30 | 10.000.000 | 1601 | 4.17085 | 0.20563 | 4.93% | 1.22560 | 29.38% |
| 210 | 2.000.000 | 223 | 3.99402 | 0.01681 | 0.42% | 1.27649 | 31.96% |
| 210 | 2.000.000 | 887 | 3.99402 | 0.04000 | 1.00% | 1.30309 | 32.63% |

### Interpretação

`dead_Q` carrega informacao real sobre primalidade, e essa informacao cresce com `Q`. Em `W=30`, `dead_Q` remove `10.26%` da entropia binaria de primalidade em `Q=1601`.

Para gaps, `(spoke, dead_Q)` remove muita entropia do gap exato. Esse efeito deve ser lido como informacao sobre classes aritmeticas de gap, nao como predicao exata do proximo primo.

### Limite de honestidade

T8 nao prova limite assintotico para a informacao. Ele formaliza a medida e valida em amostras finitas.

### Decisão

Criar C23/T9 para ligar entropia a custo:

```text
bits removidos por hiperplano usado
```

Isso conecta:

```text
T8: informacao em bits
C21: custo-beneficio por #hiperplanos
```

---

## 2026-05-10 — C23/T9: bits removidos por hiperplano

### Objetivo

Conectar a entropia de T8 com a fronteira custo-benefício de C21:

```text
bits removidos / #hiperplanos usados
```

### Arquivos criados

- `codigos/c23_bits_por_hiperplano.py`
- `resultados/teorema_custo_informacional_v1.md`
- `resultados/c23_bits_por_hiperplano_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c23_bits_por_hiperplano.py
```

### Resultado

Status: `C23_T9_BITS_POR_HIPERPLANO_OK`

Parâmetros:

| Medida | Valor |
|---|---:|
| Limite | 10.000.000 |
| Roda | 30 |
| Primos até N | 664.579 |
| `sqrt(N)` | 3.162 |
| Cortes Q | 223, 331, 467, 661, 887, 1223, 1601 |

Resultado total:

| Q | #q | I(prime; dead_Q) | prime bits/#q | I(gap; spoke,dead_Q) | gap bits/#q |
|---:|---:|---:|---:|---:|---:|
| 223 | 45 | 0.04044 | 0.0008988 | 1.05156 | 0.023368 |
| 331 | 64 | 0.04710 | 0.0007359 | 1.07539 | 0.016803 |
| 467 | 88 | 0.05400 | 0.0006136 | 1.10202 | 0.012523 |
| 661 | 118 | 0.06136 | 0.0005200 | 1.13068 | 0.009582 |
| 887 | 151 | 0.06821 | 0.0004517 | 1.15893 | 0.007675 |
| 1223 | 197 | 0.07614 | 0.0003865 | 1.19300 | 0.006056 |
| 1601 | 249 | 0.08314 | 0.0003339 | 1.22560 | 0.004922 |

Resultado marginal:

| Salto | extra q | prime bits extras/#q | gap bits extras/#q |
|---|---:|---:|---:|
| 223 -> 331 | 19 | 0.0003503 | 0.0012545 |
| 331 -> 467 | 24 | 0.0002873 | 0.0011092 |
| 467 -> 661 | 30 | 0.0002455 | 0.0009555 |
| 661 -> 887 | 33 | 0.0002076 | 0.0008560 |
| 887 -> 1223 | 46 | 0.0001723 | 0.0007408 |
| 1223 -> 1601 | 52 | 0.0001346 | 0.0006269 |

### Interpretação

O maior total de informação ocorre em `Q=1601`, mas a melhor eficiência informacional ocorre em `Q=223`.

Isso reproduz a fronteira de C21 em linguagem de entropia:

```text
Q maior remove mais bits totais,
mas cada hiperplano adicional remove menos bits em media.
```

### Limite de honestidade

O decaimento marginal foi validado apenas em `N=10M`, `W=30` e nos cortes testados. Ainda não deve ser promovido a lei assintótica.

### Decisão

Manter como hipótese:

```text
Delta I por hiperplano diminui conforme Q cresce.
```

Proximo teste recomendado:

```text
C24 -- repetir bits/#hiperplano em N=50M para Q=223, 887, 1601
```

---

## 2026-05-10 — C24: bits por hiperplano em N=50M

### Objetivo

Repetir C23/T9 em escala maior:

```text
N = 50.000.000
W = 30
Q = 223, 887, 1601
```

### Arquivos criados

- `codigos/c24_bits_por_hiperplano_50m.py`
- `resultados/c24_bits_por_hiperplano_50m_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c24_bits_por_hiperplano_50m.py
```

### Resultado

Status: `C24_BITS_POR_HIPERPLANO_50M_OK`

Parâmetros:

| Medida | Valor |
|---|---:|
| Limite | 50.000.000 |
| Roda | 30 |
| Primos até N | 3.001.134 |
| Referência `pi(50M)` | 3.001.134 |
| `sqrt(N)` | 7.071 |
| Amostras primalidade | 13.333.326 |
| Amostras gaps | 3.001.123 |

Resultado total:

| Q | #q | Q/sqrt(N) | I(prime; dead_Q) | prime bits/#q | I(gap; spoke,dead_Q) | gap bits/#q |
|---:|---:|---:|---:|---:|---:|---:|
| 223 | 45 | 3.15% | 0.03571 | 0.0007935 | 1.02810 | 0.022847 |
| 887 | 151 | 12.54% | 0.05640 | 0.0003735 | 1.10725 | 0.007333 |
| 1601 | 249 | 22.64% | 0.06787 | 0.0002726 | 1.15581 | 0.004642 |

Resultado marginal:

| Salto | extra q | prime bits extras/#q | gap bits extras/#q |
|---|---:|---:|---:|
| 223 -> 887 | 106 | 0.0001952 | 0.0007467 |
| 887 -> 1601 | 98 | 0.0001171 | 0.0004956 |

### Interpretação

A fronteira informacional se manteve:

```text
Q=223 maximiza eficiencia por hiperplano.
Q=1601 maximiza informacao total removida.
```

Comparado com `N=10M`, os bits por hiperplano caem levemente em todos os cortes. Isso e compativel com o fato de que `Q` fixo cobre uma fração menor de `sqrt(N)` quando `N` cresce.

### Limite de honestidade

Esse teste valida estabilidade operacional dos cortes canonicos. Para comparacao assintotica, sera necessario testar `Q` como fracao de `sqrt(N)` ou como funcao de `log(N)`.

### Decisão

Proximo teste recomendado:

```text
C25 -- comparar Q fixo contra Q proporcional a sqrt(N)
```

---

## 2026-05-10 — C25: Q fixo vs Q proporcional a sqrt(N)

### Objetivo

Comparar dois regimes de escala:

```text
Q fixo
Q proporcional a sqrt(N)
```

Os cortes proporcionais preservam, em `N=50M`, as frações `Q/sqrt(N)` dos cortes canônicos em `N=10M`.

### Arquivos criados

- `codigos/c25_q_fixo_vs_proporcional.py`
- `resultados/c25_q_fixo_vs_proporcional_2026-05-10.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c25_q_fixo_vs_proporcional.py
```

### Resultado

Status: `C25_Q_FIXO_VS_PROPORCIONAL_OK`

Parâmetros:

| Medida | Valor |
|---|---:|
| Limite | 50.000.000 |
| Referência | 10.000.000 |
| Roda | 30 |
| Primos até N | 3.001.134 |
| Referência `pi(50M)` | 3.001.134 |
| `sqrt(50M)` | 7.071 |
| `sqrt(10M)` | 3.162 |
| Amostras primalidade | 13.333.326 |
| Amostras gaps | 3.001.123 |

Resultado -- Q fixo:

| Nivel | Q | #q | Q/sqrt(N) | I(prime) | prime bits/#q | I(gap) | gap bits/#q |
|---|---:|---:|---:|---:|---:|---:|---:|
| conservador | 223 | 45 | 3.15% | 0.03571 | 0.0007935 | 1.02810 | 0.022847 |
| intermediário | 887 | 151 | 12.54% | 0.05640 | 0.0003735 | 1.10725 | 0.007333 |
| teto | 1.601 | 249 | 22.64% | 0.06787 | 0.0002726 | 1.15581 | 0.004642 |

Resultado -- Q proporcional:

| Nivel | Q | #q | Q/sqrt(N) | I(prime) | prime bits/#q | I(gap) | gap bits/#q |
|---|---:|---:|---:|---:|---:|---:|---:|
| conservador | 499 | 92 | 7.06% | 0.04692 | 0.0005100 | 1.06976 | 0.011628 |
| intermediário | 1.984 | 296 | 28.06% | 0.07231 | 0.0002443 | 1.17565 | 0.003972 |
| teto | 3.580 | 497 | 50.63% | 0.08608 | 0.0001732 | 1.24151 | 0.002498 |

Comparação:

| Nivel | Q fixo | Q prop. | ganho I(prime) | ganho I(gap) | delta prime bits/#q | delta gap bits/#q |
|---|---:|---:|---:|---:|---:|---:|
| conservador | 223 | 499 | +0.01121 | +0.04166 | -0.0002835 | -0.011219 |
| intermediário | 887 | 1.984 | +0.01591 | +0.06840 | -0.0001292 | -0.003361 |
| teto | 1.601 | 3.580 | +0.01821 | +0.08569 | -0.0000994 | -0.002144 |

### Interpretação

`Q` proporcional a `sqrt(N)` aumenta a informação total, mas reduz a eficiência por hiperplano em todos os níveis.

Isso separa dois regimes:

```text
Q fixo: melhor custo operacional.
Q proporcional: melhor comparacao relativa com a cascata completa.
```

### Limite de honestidade

C25 compara `N=50M` contra frações de referência de `N=10M`. Ainda não estabelece lei assintótica.

### Decisão

Proximo teste recomendado:

```text
C26 -- comparar alphas fixos em N=10M e N=50M:
alpha = 0.07, 0.28, 0.50
```

Objetivo: medir se `I(alpha)` fica mais estavel quando `Q/sqrt(N)` e mantido constante.

---

## 2026-05-12 — C26: alpha fixo em N=10M e N=50M

### Objetivo

Comparar `alpha = Q/sqrt(N)` fixo em duas escalas:

```text
N = 10.000.000
N = 50.000.000
alpha = 0.07, 0.28, 0.50
W = 30
```

### Hipotese

Se `Q` acompanha uma fracao fixa de `sqrt(N)`, entao a informacao total removida por `dead_Q` deve ficar mais comparavel entre escalas do que no regime de `Q` fixo.

### Nivel de rigor

R2 — resultado experimental promissor.

### Arquivos criados

- `codigos/c26_alpha_fixo_10m_50m.py`
- `resultados/c26_alpha_fixo_10m_50m_2026-05-12.json`
- `resultados/c26_alpha_fixo_10m_50m_2026-05-12.md`

### Comando

```bash
python3 obsidian/brain/pesquisas/contadores_primoriais/codigos/c26_alpha_fixo_10m_50m.py
```

### Resultado

Status: `C26_ALPHA_FIXO_10M_50M_OK`

Ground truth:

| N | pi(N) obtido | pi(N) referencia | Status |
|---:|---:|---:|---|
| 10.000.000 | 664.579 | 664.579 | passou |
| 50.000.000 | 3.001.134 | 3.001.134 | passou |

Resultados:

| alpha | Q 10M | Q 50M | I(prime) 10M | I(prime) 50M | delta I(prime) | I(gap) 10M | I(gap) 50M | delta I(gap) |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 0.07 | 221 | 495 | 0.04005 | 0.04673 | +0.00668 | 1.05017 | 1.06902 | +0.01885 |
| 0.28 | 885 | 1.980 | 0.06802 | 0.07231 | +0.00429 | 1.15803 | 1.17565 | +0.01762 |
| 0.50 | 1.581 | 3.536 | 0.08279 | 0.08576 | +0.00297 | 1.22394 | 1.23987 | +0.01592 |

Eficiencia por hiperplano:

| alpha | prime bits/#q 10M | prime bits/#q 50M | gap bits/#q 10M | gap bits/#q 50M |
|---:|---:|---:|---:|---:|
| 0.07 | 0.0009102 | 0.0005135 | 0.023868 | 0.011747 |
| 0.28 | 0.0004535 | 0.0002443 | 0.007720 | 0.003972 |
| 0.50 | 0.0003366 | 0.0001747 | 0.004975 | 0.002525 |

### Controles

Foram incluidos dois controles estatisticos:

- Shuffle control amostral com 20 seeds, preservando a marginal do alvo.
- Sensibilidade por agrupamento de `dead_Q` com larguras `1, 2, 4, 8`.

Todos os shuffle controls passaram. A sensibilidade por agrupamento indicou que:

```text
o sinal de gaps e mais robusto ao coarsening de dead_Q;
o sinal de primalidade depende mais da granularidade fina de dead_Q.
```

### Interpretacao

Manter `alpha` fixo deixou a informacao total mais estavel entre `10M` e `50M`.

Ao mesmo tempo, a eficiencia por hiperplano caiu em `50M`, porque o numero de hiperplanos usados cresce com `sqrt(N)`.

Isso reforca a separacao:

```text
alpha fixo: melhor para comparar fracao relativa da cascata;
Q fixo: melhor para custo operacional local.
```

### Status

🔁 Promissor.

### Limite

O teste usa apenas duas escalas e tres alphas. Nao estabelece lei assintotica.

### Deve repetir?

Sim.

### Proximo passo

```text
C27 -- estimar curva I(alpha) em mais pontos:
alpha = 0.03, 0.07, 0.14, 0.28, 0.50, 0.70
```

### Transferencia possivel

O mesmo desenho pode ser aplicado a outros resumos da assinatura:

```text
dead_Q como contagem;
assinatura binaria completa;
assinatura por classes de q;
fracao normalizada dead_Q / #q.
```

---

## 2026-05-13 — C27: curva I(alpha)

### Objetivo

Estimar a curva:

```text
I_prime(alpha) = I(primalidade; dead_Q)
I_gap(alpha)   = I(gap; spoke, dead_Q)
alpha          = Q/sqrt(N)
```

em mais pontos:

```text
N = 10.000.000
N = 50.000.000
alpha = 0.03, 0.07, 0.14, 0.28, 0.50, 0.70
W = 30
```

### Hipotese

Se `dead_Q` captura uma fracao crescente da cascata de hiperplanos ate `sqrt(N)`, entao `I(alpha)` deve ser crescente em `alpha`, mas com retorno marginal decrescente.

### Nivel de rigor

R2 — resultado experimental promissor.

### Arquivos criados

- `codigos/c27_curva_i_alpha.py`
- `resultados/c27_curva_i_alpha_2026-05-13.json`
- `resultados/c27_curva_i_alpha_2026-05-13.md`

### Comando

```bash
python3 -B obsidian/brain/pesquisas/contadores_primoriais/codigos/c27_curva_i_alpha.py
```

### Resultado

Status: `C27_CURVA_I_ALPHA_OK`

Checks:

| Check | Status |
|---|---|
| `pi(10M) = 664579` | passou |
| `pi(50M) = 3001134` | passou |
| `I_prime(alpha) >= 0` | passou |
| `I_gap(alpha) >= 0` | passou |
| curva `I_prime(alpha)` monotona | passou |
| curva `I_gap(alpha)` monotona | passou |
| shuffle control com 20 seeds | passou |

Resultados principais:

| N | alpha | Q | #q | I(prime) | I(gap) |
|---:|---:|---:|---:|---:|---:|
| 10M | 0.03 | 95 | 21 | 0.02787 | 1.00946 |
| 10M | 0.07 | 221 | 44 | 0.04005 | 1.05017 |
| 10M | 0.14 | 443 | 83 | 0.05262 | 1.09668 |
| 10M | 0.28 | 885 | 150 | 0.06802 | 1.15803 |
| 10M | 0.50 | 1.581 | 246 | 0.08279 | 1.22394 |
| 10M | 0.70 | 2.214 | 327 | 0.09016 | 1.26203 |
| 50M | 0.03 | 212 | 44 | 0.03537 | 1.02692 |
| 50M | 0.07 | 495 | 91 | 0.04673 | 1.06902 |
| 50M | 0.14 | 990 | 163 | 0.05801 | 1.11388 |
| 50M | 0.28 | 1.980 | 296 | 0.07231 | 1.17565 |
| 50M | 0.50 | 3.536 | 491 | 0.08576 | 1.23987 |
| 50M | 0.70 | 4.950 | 658 | 0.09249 | 1.27647 |

### Ajuste descritivo

Foram comparados:

```text
a + b*alpha
a + b*log1p(alpha)
a + b*sqrt(alpha)
a + b*(1-exp(-k alpha))
```

Melhor ajuste por RMSE:

| N | alvo | melhor forma | k | RMSE | R2 |
|---:|---|---|---:|---:|---:|
| 10M | prime | saturante | 3.8 | 0.00118 | 0.99719 |
| 10M | gap | saturante | 2.9 | 0.00395 | 0.99809 |
| 50M | prime | saturante | 3.8 | 0.00109 | 0.99714 |
| 50M | gap | saturante | 3.0 | 0.00403 | 0.99796 |

### Interpretacao

Na malha testada:

```text
I(alpha) cresce com alpha.
O retorno marginal decresce em todas as faixas.
O ajuste saturante descreve os 6 pontos melhor que ajustes lineares simples.
```

Comparacao entre escalas:

```text
I_prime(alpha) fica mais estavel entre 10M e 50M conforme alpha cresce.
I_gap(alpha) ja apresenta diferenca relativa pequena, perto de 1% a 2%.
```

### Controles

Foram usados dois controles estatisticos:

- Shuffle control com 20 seeds.
- Sensibilidade por agrupamento de `dead_Q` com larguras `1, 2, 4, 8`.

Todos os shuffle controls passaram. Os detalhes do agrupamento estao no JSON bruto.

### Status

🔁 Promissor.

### Limite

O ajuste saturante e apenas descritivo para 6 pontos em 2 escalas. Nao e lei assintotica.

### Deve repetir?

Sim.

### Proximo passo

```text
C28 -- testar se a normalizacao dead_Q/#q ou a assinatura binaria compacta
reduz a diferenca entre N=10M e N=50M.
```

### Transferencia possivel

O desenho de C27 pode ser transferido para:

```text
curvas de informacao por assinatura binaria;
curvas por classes de q;
curvas por spoke isolado;
curvas em terceira escala para tentar promocao futura a R3.
```

---

## 2026-05-13 — C28: normalizacao dead_Q/#q e assinatura binaria compacta

### Objetivo

Testar se alguma representacao alternativa reduz a diferenca entre `10M` e `50M`:

```text
dead_count         = popcount(mask8), baseline C27
dead_ratio_bin256 = floor(256 * dead_count / #q)
mask8             = assinatura binaria compacta dos 8 spokes mortos
```

Escalas:

```text
N = 10.000.000
N = 50.000.000
alpha = 0.07, 0.28, 0.50
W = 30
```

### Hipotese

Se a diferenca entre escalas vem do numero de hiperplanos usados, entao `dead_Q/#q` pode estabilizar a comparacao. Se a perda vem da compressao `mask8 -> popcount(mask8)`, entao `mask8` pode recuperar informacao e melhorar a estabilidade.

### Nivel de rigor

R2 — resultado experimental promissor, com uma refutacao parcial.

### Arquivos criados

- `codigos/c28_normalizacao_assinatura.py`
- `resultados/c28_normalizacao_assinatura_2026-05-13.json`
- `resultados/c28_normalizacao_assinatura_2026-05-13.md`

### Comando

```bash
python3 -B obsidian/brain/pesquisas/contadores_primoriais/codigos/c28_normalizacao_assinatura.py
```

### Resultado

Status: `C28_NORMALIZACAO_ASSINATURA_OK`

Checks:

| Check | Status |
|---|---|
| `pi(10M) = 664579` | passou |
| `pi(50M) = 3001134` | passou |
| MI nao negativa | passou |
| shuffle control com 20 seeds | passou |
| jitter control com 20 seeds | passou |

Comparacao media entre escalas:

| Representacao | delta medio I(prime) | delta relativo prime | delta medio I(gap) | delta relativo gap |
|---|---:|---:|---:|---:|
| dead_count | 0.00465 | 8.86% | 0.01746 | 1.54% |
| dead_ratio_bin256 | 0.00734 | 12.23% | 0.05427 | 4.55% |
| mask8 | 0.00463 | 8.82% | 0.02244 | 1.06% |

Retencao contra `dead_count`:

| Representacao | prime media | prime min | gap media | gap min |
|---|---:|---:|---:|---:|
| dead_ratio_bin256 | 95.25% | 85.22% | 98.09% | 88.52% |
| mask8 | 100.03% | 100.00% | 196.27% | 185.55% |

### Interpretacao

`dead_ratio_bin256` nao melhorou a estabilidade e perdeu informacao em `50M` nos cortes maiores. Isso enfraquece a hipotese de que normalizar por `#q`, nessa forma bucketizada, seja o melhor caminho imediato.

`mask8` preservou praticamente toda a informacao de primalidade e quase dobrou a informacao de gaps. Para gaps, tambem reduziu o delta relativo medio entre escalas:

```text
dead_count: 1.54%
mask8:      1.06%
```

### Status

🔁 Promissor para `mask8` em gaps.

❌ Normalizacao `dead_Q/#q` bucketizada nao deve ser priorizada agora.

### Limite

O teste foi focado nos tres alphas canonicos. A assinatura `mask8` tem mais estados que `dead_count`, entao o ganho de MI precisa ser avaliado tambem por custo e por generalizacao.

### Deve repetir?

Sim, apenas para `mask8` e gaps.

### Proximo passo

```text
C29 -- focar em gaps com mask8:
testar curva I_gap(alpha; spoke, mask8) em 6 alphas
e comparar contra dead_count em terceira escala ou em janelas separadas.
```

### Transferencia possivel

A comparacao `popcount` versus assinatura compacta pode ser transferida para:

```text
assinaturas por classes de q;
assinaturas compactas por hash;
modelos por spoke isolado;
curvas de gaps em janelas locais.
```

---

## 2026-05-13 — C29: curva de gaps com mask8 em tres escalas

### Objetivo

Testar a rota aprovada apos C28:

```text
I_gap(alpha; spoke, dead_count)
I_gap(alpha; spoke, mask8)
```

e, para Red Team:

```text
I_gap(alpha; dead_count)
I_gap(alpha; mask8)
```

Escalas:

```text
N = 10.000.000
N = 50.000.000
N = 100.000.000
alpha = 0.03, 0.07, 0.14, 0.28, 0.50, 0.70
W = 30
```

### Hipotese

Se a identidade dos spokes mortos preservada por `mask8` contem informacao sobre gaps que e descartada por `dead_count`, entao:

```text
I_gap(alpha; spoke, mask8) > I_gap(alpha; spoke, dead_count)
```

deve persistir em mais de uma escala.

### Nivel de rigor

R2 forte para a magnitude experimental.

### Arquivos criados

- `codigos/c29_gaps_mask8_curva.py`
- `resultados/c29_gaps_mask8_curva_2026-05-13.json`
- `resultados/c29_gaps_mask8_curva_2026-05-13.md`

### Comando

```bash
python3 -B obsidian/brain/pesquisas/contadores_primoriais/codigos/c29_gaps_mask8_curva.py
```

### Resultado

Status: `C29_GAPS_MASK8_CURVA_OK`

Checks:

| Check | Status |
|---|---|
| `pi(10M) = 664579` | passou |
| `pi(50M) = 3001134` | passou |
| `pi(100M) = 5761455` | passou |
| MI de gaps nao negativa | passou |
| shuffle control com 20 seeds | passou |
| jitter control com 20 seeds | passou |
| `spoke_mask8 >= spoke_dead_count` | passou |

Resumo:

| Numerador | Denominador | ganho medio | min | max |
|---|---|---:|---:|---:|
| `spoke_mask8` | `spoke_dead_count` | 1.9367x | 1.7506x | 2.0928x |
| `mask8` | `dead_count` | 7.3736x | 6.1897x | 9.3531x |

Resultado por escala:

```text
spoke_mask8 venceu spoke_dead_count em 18 de 18 cortes.
O ganho se manteve em N=10M, 50M e 100M.
```

Estabilidade contra `10M`:

| Comparacao | Representacao | delta medio bits | delta relativo medio |
|---|---|---:|---:|
| 50M vs 10M | `spoke_dead_count` | 0.01692 | 1.51% |
| 50M vs 10M | `spoke_mask8` | 0.03037 | 1.49% |
| 100M vs 10M | `spoke_dead_count` | 0.02487 | 2.22% |
| 100M vs 10M | `spoke_mask8` | 0.03999 | 1.97% |

### Interpretacao

`mask8` aumenta fortemente a informacao absoluta sobre gaps. O delta absoluto entre escalas cresce porque a MI total e maior, mas o delta relativo medio fica ligeiramente menor que no baseline `dead_count`.

O Red Team sem `spoke` tambem favorece `mask8`, com ganho medio `7.3736x` contra `dead_count`.

### Status

🔁 Promissor forte.

### Limite

`mask8` tem mais estados que `dead_count`. O ganho de MI era esperado por refinamento; a contribuicao experimental e a magnitude e a persistencia em tres escalas.

### Deve repetir?

Sim, com custo por estado e janelas locais.

### Proximo passo

```text
C30 -- custo-beneficio por numero de estados distintos.
C31 -- estabilidade por janelas locais.
```

---

## 2026-05-13 — T10: teorema de refinamento da assinatura parcial

### Objetivo

Formalizar a parte matematica que explica por que:

```text
I(alvo; mask8) >= I(alvo; dead_count)
```

quando:

```text
dead_count = popcount(mask8)
```

### Nivel de rigor

R3 para a desigualdade formal.

R2 para a interpretacao experimental de magnitude em gaps.

### Arquivo criado

- `resultados/teorema_refinamento_assinatura_t10_v1.md`

### Resultado formal

Como `dead_count` e funcao deterministica de `mask8`, `mask8` refina `dead_count`. Assim:

```text
H(Y | mask8) <= H(Y | dead_count)
I(Y; mask8) >= I(Y; dead_count)
```

Incluindo o spoke:

```text
I(Y; spoke, mask8) >= I(Y; spoke, dead_count)
```

Aplicado aos gaps:

```text
I(G; mask8) >= I(G; dead_count)
I(G; spoke, mask8) >= I(G; spoke, dead_count)
```

### Relacao com C29

C29 validou experimentalmente a magnitude:

```text
spoke_mask8 / spoke_dead_count = 1.9367x em media
```

em `10M`, `50M` e `100M`.

### Status

✅ Desigualdade formal validada como teorema.

🔁 Utilidade operacional de `mask8` permanece promissora, ainda nao validada.

### Proximo passo

```text
C30 -- custo-beneficio por estado:
medir ganho_MI / estados_distintos para dead_count, mask8 e assinaturas intermediarias.
```

---

## 2026-05-13 — C30: custo-beneficio por estados distintos

### Objetivo

Medir a fronteira entre informacao de gaps e custo de representacao para:

```text
dead_count = spoke + popcount(mask8)
half_mask2 = spoke + ocupacao em duas metades da roda
pair_mask4 = spoke + ocupacao em quatro pares adjacentes
mask8      = spoke + mascara completa de 8 bits
```

Escalas:

```text
N = 10M, 50M, 100M
alpha = 0.03, 0.07, 0.14, 0.28, 0.50, 0.70
```

### Nivel de rigor

R2.

### Arquivos criados

- `codigos/c30_custo_beneficio_estados.py`
- `resultados/c30_custo_beneficio_estados_2026-05-13.json`
- `resultados/c30_custo_beneficio_estados_2026-05-13.md`

### Resultado

Status: `C30_CUSTO_BENEFICIO_ESTADOS_OK`

Checks:

| Check | Status |
|---|---|
| `pi(10M) = 664579` | passou |
| `pi(50M) = 3001134` | passou |
| `pi(100M) = 5761455` | passou |
| MI de gaps nao negativa | passou |
| shuffle control com 20 seeds | passou |
| jitter control com 20 seeds | passou |

Resumo agregado:

| Representacao | MI media | estados medios | bits/estado | retencao vs mask8 |
|---|---:|---:|---:|---:|
| `dead_count` | 1.14731 | 56 | 0.02049 | 51.77% |
| `half_mask2` | 0.93477 | 24 | 0.03895 | 42.62% |
| `pair_mask4` | 1.30348 | 118 | 0.01105 | 59.05% |
| `mask8` | 2.23036 | 1002 | 0.00223 | 100.00% |

### Interpretacao

```text
mask8 vence em MI total.
half_mask2 vence em bits por estado.
pair_mask4 e a melhor assinatura intermediaria.
```

Todas as quatro representacoes aparecem na fronteira Pareto em 18/18 cortes, pois nenhuma domina as outras simultaneamente em maior MI e menor numero de estados.

### Status

🔁 Promissor.

### Limite

Bits por estado nao mede custo computacional completo nem qualidade preditiva fora da amostra.

### Proximo passo

```text
C31 -- estabilidade por janelas locais.
```

---

## 2026-05-13 — C31: estabilidade por janelas locais

### Objetivo

Testar se `pair_mask4` e `mask8` vencem `dead_count` localmente, nao apenas no agregado.

Configuracao:

```text
N = 100M
10 janelas de 10M
alpha = 0.07, 0.28, 0.50
representacoes = dead_count, pair_mask4, mask8
```

### Nivel de rigor

R2 forte.

### Arquivos criados

- `codigos/c31_estabilidade_janelas.py`
- `resultados/c31_estabilidade_janelas_2026-05-13.json`
- `resultados/c31_estabilidade_janelas_2026-05-13.md`

### Resultado

Status: `C31_ESTABILIDADE_JANELAS_OK`

Checks:

| Check | Status |
|---|---|
| `pi(100M) = 5761455` | passou |
| shuffle control local | passou |
| jitter control local | passou |
| `mask8` vence em todas as janelas | passou |
| `pair_mask4` vence em todas as janelas | passou |

Resumo por alpha:

| alpha | Representacao | vitorias | delta medio | sigma | min | max | razao media |
|---:|---|---:|---:|---:|---:|---:|---:|
| 0.07 | `pair_mask4` | 10/10 | 0.16475 | 0.01216 | 0.15412 | 0.19675 | 1.1524x |
| 0.07 | `mask8` | 10/10 | 0.94747 | 0.06208 | 0.89682 | 1.11402 | 1.8768x |
| 0.28 | `pair_mask4` | 10/10 | 0.12044 | 0.01247 | 0.11466 | 0.15768 | 1.1011x |
| 0.28 | `mask8` | 10/10 | 1.15816 | 0.10782 | 1.06321 | 1.42846 | 1.9715x |
| 0.50 | `pair_mask4` | 10/10 | 0.09419 | 0.02179 | 0.08247 | 0.15767 | 1.0751x |
| 0.50 | `mask8` | 10/10 | 1.26694 | 0.09661 | 1.15530 | 1.43733 | 2.0116x |

### Interpretacao

```text
pair_mask4 venceu dead_count em 30/30 janelas.
mask8 venceu dead_count em 30/30 janelas.
```

Isso reduz o risco de que o ganho seja apenas artefato do agregado global.

### Status

🔁 Promissor forte.

### Limite

As janelas sao contiguas e ainda nao medem predicao fora da amostra.

### Proximo passo

```text
C32 -- teste operacional fora da amostra:
usar dead_count, pair_mask4 e mask8 como features para predizer classes de gap
em treino/teste temporal, medindo log-loss e reducao de entropia fora da amostra.
```

---

## 2026-05-13 — C32: predicao de gaps fora da amostra

### Objetivo

Testar operacionalmente se as assinaturas reduzem log-loss fora da amostra para classes de gap.

Modelos:

```text
marginal
spoke_only
spoke + dead_count
spoke + pair_mask4
spoke + mask8
```

Configuracao:

```text
N = 100M
test_windows = 5, 6, 7, 8, 9
treino = janelas anteriores ao teste
alpha = 0.07, 0.28, 0.50
gap classes = pares exatos ate 512 + OTHER
```

### Nivel de rigor

R2 forte.

### Arquivos criados

- `codigos/c32_predicao_gaps_oos.py`
- `resultados/c32_predicao_gaps_oos_2026-05-13.json`
- `resultados/c32_predicao_gaps_oos_2026-05-13.md`

### Resultado

Status: `C32_PREDICAO_GAPS_OOS_OK`

Checks:

| Check | Status |
|---|---|
| `pi(100M) = 5761455` | passou |
| log-loss finito em todos os modelos | passou |
| `mask8` vence `spoke_only` em todos os folds | passou |
| `pair_mask4` vence `spoke_only` em todos os folds | passou |

Resultado agregado:

| alpha | Modelo | log-loss medio | reducao vs marginal | ganho vs spoke |
|---:|---|---:|---:|---:|
| 0.07 | `spoke_only` | 3.55427 | 0.90629 | 0.00000 |
| 0.07 | `dead_count` | 3.39919 | 1.06137 | 0.15508 |
| 0.07 | `pair_mask4` | 3.24485 | 1.21571 | 0.30942 |
| 0.07 | `mask8` | 2.53437 | 1.92619 | 1.01990 |
| 0.28 | `spoke_only` | 3.55427 | 0.90629 | 0.00000 |
| 0.28 | `dead_count` | 3.30954 | 1.15102 | 0.24473 |
| 0.28 | `pair_mask4` | 3.19489 | 1.26567 | 0.35938 |
| 0.28 | `mask8` | 2.26890 | 2.19166 | 1.28537 |
| 0.50 | `spoke_only` | 3.55427 | 0.90629 | 0.00000 |
| 0.50 | `dead_count` | 3.24900 | 1.21155 | 0.30526 |
| 0.50 | `pair_mask4` | 3.16632 | 1.29423 | 0.38794 |
| 0.50 | `mask8` | 2.11396 | 2.34660 | 1.44031 |

### Interpretacao

A ordem operacional fora da amostra foi:

```text
mask8 > pair_mask4 > dead_count > spoke_only > marginal
```

em todos os alphas testados.

### Status

🔁 Promissor forte.

### Limite

O resultado usa uma suavizacao fixa:

```text
feature_smoothing = 20.0
prior_alpha = 1.0
```

Ainda precisa de sensibilidade de hiperparametro.

### Proximo passo

```text
C33 -- sensibilidade de suavizacao:
testar lambda = 1, 5, 20, 100
e verificar se a ordem mask8 > pair_mask4 > dead_count persiste.
```

---

## 2026-05-13 — C33: Sensibilidade de suavizacao na predicao OOS de gaps

**Frente:** contadores primoriais / assinaturas parciais de hiperplanos / predicao operacional de gaps.

**Nivel de rigor:** R2.

**Hipotese:** se a vantagem operacional de `mask8`, `pair_mask4` e `dead_count` em C32 nao for
artefato da suavizacao fixa `lambda = 20`, entao a ordem de log-loss fora da amostra deve persistir
quando `lambda` varia entre `1, 5, 20, 100`.

**Implementacao/Teste:** criado e executado `codigos/c33_sensibilidade_suavizacao.py`, repetindo as
mesmas janelas de C32 com `N=100M`, `alpha = 0.07, 0.28, 0.50`, folds de teste `5..9` e classes de
gap pares ate `512` + `OTHER`.

**Arquivos:**

- `codigos/c33_sensibilidade_suavizacao.py`
- `resultados/c33_sensibilidade_suavizacao_2026-05-13.json`
- `resultados/c33_sensibilidade_suavizacao_2026-05-13.md`

**Resultado:** `C33_SENSIBILIDADE_SUAVIZACAO_OK`.

Checks:

| Check | Status |
|---|---|
| `pi(100M) = 5761455` | passou |
| ordem estrita em todos os alpha/lambda/folds | passou |
| `mask8` vence `spoke_only` em todos os alpha/lambda/folds | passou |
| `pair_mask4` vence `spoke_only` em todos os alpha/lambda/folds | passou |

Resultado agregado principal:

| alpha | lambda | dead_count ganho vs spoke | pair_mask4 ganho vs spoke | mask8 ganho vs spoke |
|---:|---:|---:|---:|---:|
| 0.07 | 1 | 0.154921 | 0.309072 | 1.017561 |
| 0.07 | 5 | 0.155055 | 0.309367 | 1.020048 |
| 0.07 | 20 | 0.155080 | 0.309418 | 1.019896 |
| 0.07 | 100 | 0.154608 | 0.308396 | 1.007681 |
| 0.28 | 1 | 0.244531 | 0.358899 | 1.282406 |
| 0.28 | 5 | 0.244684 | 0.359254 | 1.285198 |
| 0.28 | 20 | 0.244731 | 0.359377 | 1.285369 |
| 0.28 | 100 | 0.244326 | 0.358551 | 1.274121 |
| 0.50 | 1 | 0.304959 | 0.387276 | 1.435700 |
| 0.50 | 5 | 0.305161 | 0.387702 | 1.439176 |
| 0.50 | 20 | 0.305262 | 0.387941 | 1.440308 |
| 0.50 | 100 | 0.304977 | 0.387455 | 1.431549 |

**Status:** 🔁 Promissor.

**Motivo:** a ordem operacional de C32 nao dependeu de uma escolha pontual de suavizacao no intervalo
testado. O melhor resultado numerico permaneceu em `alpha = 0.50`, `lambda = 20`, com `mask8`
atingindo log-loss medio `2.113958` e ganho medio de `1.440308` bits contra `spoke_only`.

**Deve repetir?** Sim, mas com desenho alternativo de folds ou escala maior antes de promover para R3.

**Proximo passo:** C34 deve testar estabilidade fora da amostra sob particoes alternativas, como
treino em janelas pares/teste em impares ou blocos deslocados, usando `alpha = 0.50` e
`lambda = 20` como configuracao operacional candidata.

**Transferencia possivel:** o criterio de robustez por hiperparametro pode ser aplicado tambem a
T8/T9 para separar informacao estrutural de ganho criado por escolha de suavizacao.

---

## 2026-05-13 — C34: Estabilidade OOS por folds alternativos

**Frente:** contadores primoriais / assinaturas parciais de hiperplanos / predicao operacional de gaps.

**Nivel de rigor:** R2 forte.

**Hipotese:** se a ordem operacional de C32/C33 nao depender do desenho rolling-prefix, entao a
configuracao candidata `alpha = 0.50`, `lambda = 20` deve preservar a ordem de log-loss em
particoes alternativas de janelas.

**Implementacao/Teste:** criado e executado `codigos/c34_folds_alternativos_oos.py`, com `N=100M`,
`Q=5000`, `666` primos q ativos, janelas de `10M`, classes de gap pares ate `512` + `OTHER`, e
14 folds alternativos:

- prefixo `0..4` -> sufixo `5..9`;
- sufixo `5..9` -> prefixo `0..4`;
- janelas pares -> impares;
- janelas impares -> pares;
- leave-one-window-out para `k = 0..9`.

**Arquivos:**

- `codigos/c34_folds_alternativos_oos.py`
- `resultados/c34_folds_alternativos_oos_2026-05-13.json`
- `resultados/c34_folds_alternativos_oos_2026-05-13.md`

**Resultado:** `C34_FOLDS_ALTERNATIVOS_OOS_OK`.

Checks:

| Check | Status |
|---|---|
| `pi(100M) = 5761455` | passou |
| ordem estrita em todos os folds alternativos | passou |
| `mask8` vence `spoke_only` em todos os folds | passou |
| `pair_mask4` vence `spoke_only` em todos os folds | passou |
| `dead_count` vence `spoke_only` em todos os folds | passou |

Resultado agregado em todos os folds:

| Modelo | log-loss medio | ganho medio vs spoke | vitorias vs spoke |
|---|---:|---:|---:|
| `marginal` | 4.396613 | -0.910076 | 0/14 |
| `spoke_only` | 3.486537 | 0.000000 | 0/14 |
| `dead_count` | 3.153313 | 0.333224 | 14/14 |
| `pair_mask4` | 3.062339 | 0.424198 | 14/14 |
| `mask8` | 1.926313 | 1.560223 | 14/14 |

Resultado por grupo:

| Grupo | folds | ordem estrita | ganho dead_count | ganho pair_mask4 | ganho mask8 |
|---|---:|---:|---:|---:|---:|
| block | 1 | 1/1 | 0.296342 | 0.376250 | 1.401869 |
| block_reverse | 1 | 1/1 | 0.352969 | 0.451506 | 1.647913 |
| parity | 2 | 2/2 | 0.335843 | 0.427801 | 1.569066 |
| leave_one_out | 10 | 10/10 | 0.334414 | 0.425541 | 1.565521 |

**Status:** 🔁 Promissor forte.

**Motivo:** a ordem `mask8 > pair_mask4 > dead_count > spoke_only > marginal`, interpretada como
menor log-loss, persistiu em todos os folds alternativos. Isso reduz o risco de artefato do desenho
rolling-prefix de C32/C33.

**Deve repetir?** Sim, em escala maior ou com particoes deslocadas em outro intervalo.

**Proximo passo:** C35 deve buscar reproducao em escala maior ou em mais pontos de escala. Rota
recomendada: repetir `alpha = 0.50`, `lambda = 20` em `N = 200M` com folds por bloco/paridade; se o
custo for alto, usar `N = 150M` como escala intermediaria.

**Transferencia possivel:** aplicar o mesmo desenho de folds alternativos aos testes de entropia de
T8/T9 para verificar se bits removidos por assinatura parcial tambem sao estaveis fora da amostra.

---

## 2026-05-13 — C35: Reproducao em 200M com folds de bloco/paridade

**Frente:** contadores primoriais / assinaturas parciais de hiperplanos / predicao operacional de gaps.

**Nivel de rigor:** R3 restrito para a afirmacao operacional em duas escalas; nao R3 para teoria
geral sobre primos.

**Hipotese:** se a ordem operacional de C34 nao for efeito local de `N=100M`, entao a configuracao
candidata `alpha = 0.50`, `lambda = 20` deve preservar a ordem de log-loss em `N=200M` com folds de
bloco/paridade.

**Implementacao/Teste:** criado e executado `codigos/c35_reproducao_200m_blocos_paridade.py`, com
`N=200M`, `Q=7071`, `905` primos q ativos, janelas de `10M`, classes de gap pares ate `512` +
`OTHER`, e quatro folds:

- prefixo `0..9` -> sufixo `10..19`;
- sufixo `10..19` -> prefixo `0..9`;
- janelas pares -> impares;
- janelas impares -> pares.

**Arquivos:**

- `codigos/c35_reproducao_200m_blocos_paridade.py`
- `resultados/c35_reproducao_200m_blocos_paridade_2026-05-13.json`
- `resultados/c35_reproducao_200m_blocos_paridade_2026-05-13.md`

**Resultado:** `C35_REPRODUCAO_200M_BLOCOS_PARIDADE_OK`.

Checks:

| Check | Status |
|---|---|
| `pi(200M) = 11078937` | passou |
| ordem estrita em todos os folds de bloco/paridade | passou |
| `mask8` vence `spoke_only` em todos os folds | passou |
| `pair_mask4` vence `spoke_only` em todos os folds | passou |
| `dead_count` vence `spoke_only` em todos os folds | passou |

Resultado agregado em todos os folds:

| Modelo | log-loss medio | desvio | ganho medio vs spoke | vitorias vs spoke |
|---|---:|---:|---:|---:|
| `marginal` | 4.455067 | 0.044363 | -0.906664 | 0/4 |
| `spoke_only` | 3.548404 | 0.047154 | 0.000000 | 0/4 |
| `dead_count` | 3.207619 | 0.067309 | 0.340785 | 4/4 |
| `pair_mask4` | 3.136117 | 0.072856 | 0.412286 | 4/4 |
| `mask8` | 1.998767 | 0.133714 | 1.549636 | 4/4 |

Resultado por grupo:

| Grupo | folds | ordem estrita | ganho dead_count | ganho pair_mask4 | ganho mask8 |
|---|---:|---:|---:|---:|---:|
| block | 1 | 1/1 | 0.307328 | 0.370470 | 1.409002 |
| block_reverse | 1 | 1/1 | 0.363462 | 0.440967 | 1.647137 |
| parity | 2 | 2/2 | 0.346175 | 0.418854 | 1.571203 |

**Status:** ✅ Validado no escopo operacional restrito.

**Motivo:** a ordem `mask8 > pair_mask4 > dead_count > spoke_only > marginal`, interpretada como
menor log-loss, foi reproduzida em uma segunda escala (`100M` em C34 e `200M` em C35), cumprindo o
criterio de reproducao em 2+ escalas para essa afirmacao experimental limitada.

**Deve repetir?** Sim, para fortalecer alem do escopo restrito: leave-one-out em `200M`, intervalo
posterior independente ou `N` maior.

**Proximo passo:** C36 deve testar generalizacao temporal mais forte: treino em `0..100M` e teste em
`100M..200M`, comparando contra o reverso `100M..200M -> 0..100M`, com `alpha = 0.50`,
`lambda = 20`.

**Transferencia possivel:** o par C34-C35 fornece um protocolo de promocao experimental que pode ser
reaplicado aos testes de entropia T8/T9: uma afirmacao so sobe se sobreviver em duas escalas e em
particoes alternativas.

---

## 2026-05-13 — C36: Generalizacao temporal forte em 200M

**Frente:** contadores primoriais / assinaturas parciais de hiperplanos / predicao operacional de gaps.

**Nivel de rigor:** R2 forte para a pergunta temporal focal. A ordem operacional geral permanece R3
restrito pelo conjunto C34-C35, mas C36 sozinho usa dois folds em uma escala.

**Hipotese:** se a assinatura parcial de hiperplanos generaliza temporalmente dentro de `N=200M`,
entao a ordem de log-loss deve persistir quando treino e teste sao metades disjuntas:
`0..100M -> 100M..200M` e `100M..200M -> 0..100M`.

**Implementacao/Teste:** criado e executado `codigos/c36_generalizacao_temporal_200m.py`, com
`N=200M`, `Q=7071`, `905` primos q ativos, `alpha = 0.50`, `lambda = 20`, classes de gap pares ate
`512` + `OTHER`, e dois folds temporais puros.

**Arquivos:**

- `codigos/c36_generalizacao_temporal_200m.py`
- `resultados/c36_generalizacao_temporal_200m_2026-05-13.json`
- `resultados/c36_generalizacao_temporal_200m_2026-05-13.md`

**Resultado:** `C36_GENERALIZACAO_TEMPORAL_200M_OK`.

Checks:

| Check | Status |
|---|---|
| `pi(200M) = 11078937` | passou |
| ordem estrita nos dois sentidos temporais | passou |
| `mask8` vence `spoke_only` nos dois sentidos | passou |
| `pair_mask4` vence `spoke_only` nos dois sentidos | passou |
| `dead_count` vence `spoke_only` nos dois sentidos | passou |

Resultado agregado:

| Modelo | log-loss medio | desvio | ganho medio vs spoke | vitorias vs spoke |
|---|---:|---:|---:|---:|
| `marginal` | 4.458503 | 0.061194 | -0.906534 | 0/2 |
| `spoke_only` | 3.551969 | 0.065058 | 0.000000 | 0/2 |
| `dead_count` | 3.216574 | 0.093125 | 0.335395 | 2/2 |
| `pair_mask4` | 3.146251 | 0.100307 | 0.405719 | 2/2 |
| `mask8` | 2.023900 | 0.184126 | 1.528070 | 2/2 |

Resultado por sentido:

| Sentido | marginal | spoke_only | dead_count | pair_mask4 | mask8 |
|---|---:|---:|---:|---:|---:|
| `0..100M -> 100M..200M` | 4.519697 | 3.617027 | 3.309699 | 3.246558 | 2.208025 |
| `100M..200M -> 0..100M` | 4.397309 | 3.486911 | 3.123449 | 3.045944 | 1.839774 |

**Status:** 🔁 Promissor forte.

**Motivo:** a hierarquia completa persistiu no sentido forward e no reverso. O sentido forward foi
mais dificil em log-loss absoluto, com `mask8` tendo diferenca forward-reverse de `0.368252` bits,
mas a ordem relativa nao quebrou.

**Deve repetir?** Sim, com avaliacao por janela posterior e, depois, intervalo mais alto.

**Proximo passo:** C37 deve treinar em `0..100M` e testar separadamente as janelas `100M..110M`,
`110M..120M`, ..., `190M..200M`, medindo se a ordem persiste e se o ganho degrada com distancia
temporal.

**Transferencia possivel:** a medicao de degradacao temporal por janela pode ser aplicada a T8/T9
para verificar se a entropia removida por assinatura parcial tambem perde estabilidade com distancia
temporal.

---

## 2026-05-13 — C37: Degradacao temporal por janelas posteriores em 200M

**Frente:** contadores primoriais / assinaturas parciais de hiperplanos / predicao operacional de gaps.

**Nivel de rigor:** R2 forte.

**Hipotese:** se a assinatura parcial de hiperplanos generaliza localmente para janelas posteriores,
entao a ordem de log-loss deve persistir em cada janela. Se houver deriva temporal, o ganho contra
`spoke_only` pode diminuir conforme a janela se afasta do bloco de treino.

**Implementacao/Teste:** criado e executado `codigos/c37_degradacao_janelas_posteriores_200m.py`,
com treino fixo nas janelas `0..9` (`0..100M`) e teste separado nas janelas `10..19`
(`100M..200M`), usando `N=200M`, `Q=7071`, `905` primos q ativos, `alpha = 0.50`,
`lambda = 20`, classes de gap pares ate `512` + `OTHER`.

**Arquivos:**

- `codigos/c37_degradacao_janelas_posteriores_200m.py`
- `resultados/c37_degradacao_janelas_posteriores_200m_2026-05-13.json`
- `resultados/c37_degradacao_janelas_posteriores_200m_2026-05-13.md`

**Resultado:** `C37_DEGRADACAO_JANELAS_POSTERIORES_OK`.

Checks:

| Check | Status |
|---|---|
| `pi(200M) = 11078937` | passou |
| ordem estrita nas 10 janelas posteriores | passou |
| `mask8` vence `spoke_only` nas 10 janelas | passou |
| `pair_mask4` vence `spoke_only` nas 10 janelas | passou |
| `dead_count` vence `spoke_only` nas 10 janelas | passou |

Resultado agregado:

| Modelo | log-loss medio | desvio | ganho medio vs spoke | desvio ganho | vitorias vs spoke |
|---|---:|---:|---:|---:|---:|
| `marginal` | 4.519889 | 0.018093 | -0.902662 | 0.001179 | 0/10 |
| `spoke_only` | 3.617227 | 0.018838 | 0.000000 | 0.000000 | 0/10 |
| `dead_count` | 3.310058 | 0.033779 | 0.307170 | 0.014962 | 10/10 |
| `pair_mask4` | 3.246920 | 0.034127 | 0.370307 | 0.015318 | 10/10 |
| `mask8` | 2.208791 | 0.072120 | 1.408436 | 0.053311 | 10/10 |

Resultado por janela posterior:

| Janela | dist | ganho dead_count | ganho pair_mask4 | ganho mask8 | mask8 log-loss |
|---:|---:|---:|---:|---:|---:|
| 100M..110M | 1 | 0.333512 | 0.398597 | 1.503364 | 2.080744 |
| 110M..120M | 2 | 0.325790 | 0.388953 | 1.472225 | 2.123120 |
| 120M..130M | 3 | 0.319946 | 0.381063 | 1.451587 | 2.149639 |
| 130M..140M | 4 | 0.312714 | 0.377501 | 1.432494 | 2.176735 |
| 140M..150M | 5 | 0.307146 | 0.370465 | 1.412815 | 2.202445 |
| 150M..160M | 6 | 0.304389 | 0.366003 | 1.395238 | 2.227332 |
| 160M..170M | 7 | 0.297931 | 0.360764 | 1.374955 | 2.252623 |
| 170M..180M | 8 | 0.294460 | 0.357666 | 1.360164 | 2.271702 |
| 180M..190M | 9 | 0.289769 | 0.354074 | 1.347657 | 2.291970 |
| 190M..200M | 10 | 0.286040 | 0.347988 | 1.333866 | 2.311599 |

Tendencia:

| Modelo | slope log-loss | delta log-loss | slope ganho | delta ganho |
|---|---:|---:|---:|---:|
| `dead_count` | 0.011707 | 0.108830 | -0.005175 | -0.047472 |
| `pair_mask4` | 0.011812 | 0.111967 | -0.005281 | -0.050609 |
| `mask8` | 0.024985 | 0.230855 | -0.018453 | -0.169498 |

**Status:** 🔁 Promissor forte.

**Motivo:** a ordem operacional persistiu em todas as 10 janelas posteriores. Ao mesmo tempo, o ganho
decresceu com a distancia temporal, especialmente em `mask8`, cujo ganho caiu de `1.503364` para
`1.333866` bits.

**Deve repetir?** Sim, com controle para deriva marginal e treino deslizante.

**Proximo passo:** C38 deve comparar treino fixo `0..100M` contra treino deslizante de 10 janelas
anteriores para cada janela posterior, mantendo `alpha = 0.50` e `lambda = 20`, para separar
degradacao da assinatura de mudanca marginal/local.

**Transferencia possivel:** a curva de degradacao por distancia pode virar uma metrica padrao para
T8/T9 e para qualquer assinatura parcial testada fora da amostra.

---

## 2026-05-13 — C38: Treino fixo vs treino deslizante em 200M

**Frente:** contadores primoriais / assinaturas parciais de hiperplanos / predicao operacional de gaps.

**Nivel de rigor:** R2 forte.

**Hipotese:** se parte da degradacao temporal observada em C37 vier de deriva marginal/local, entao
o treino deslizante de 10 janelas anteriores deve melhorar o log-loss e reduzir a inclinacao de
degradacao em relacao ao treino fixo `0..100M`.

**Implementacao/Teste:** criado e executado `codigos/c38_treino_fixo_vs_deslizante_200m.py`, com
`N=200M`, `Q=7071`, `905` primos q ativos, `alpha = 0.50`, `lambda = 20`, teste nas janelas
`10..19`, e dois regimes pareados:

- treino fixo: sempre janelas `0..9`;
- treino deslizante: 10 janelas anteriores ao teste.

**Arquivos:**

- `codigos/c38_treino_fixo_vs_deslizante_200m.py`
- `resultados/c38_treino_fixo_vs_deslizante_200m_2026-05-13.json`
- `resultados/c38_treino_fixo_vs_deslizante_200m_2026-05-13.md`

**Resultado:** `C38_FIXO_VS_DESLIZANTE_OK`.

Checks:

| Check | Status |
|---|---|
| `pi(200M) = 11078937` | passou |
| ordem estrita com treino fixo em todas as janelas | passou |
| ordem estrita com treino deslizante em todas as janelas | passou |
| deslizante melhora log-loss medio de `dead_count` | passou |
| deslizante melhora log-loss medio de `pair_mask4` | passou |
| deslizante melhora log-loss medio de `mask8` | passou |
| deslizante reduz slope de log-loss de `mask8` | passou |

Agregado, treino fixo:

| Modelo | log-loss medio | ganho medio vs spoke | vitorias vs spoke |
|---|---:|---:|---:|
| `spoke_only` | 3.617227 | 0.000000 | 0/10 |
| `dead_count` | 3.310058 | 0.307170 | 10/10 |
| `pair_mask4` | 3.246920 | 0.370307 | 10/10 |
| `mask8` | 2.208791 | 1.408436 | 10/10 |

Agregado, treino deslizante:

| Modelo | log-loss medio | ganho medio vs spoke | vitorias vs spoke |
|---|---:|---:|---:|
| `spoke_only` | 3.611587 | 0.000000 | 0/10 |
| `dead_count` | 3.292129 | 0.319459 | 10/10 |
| `pair_mask4` | 3.225393 | 0.386195 | 10/10 |
| `mask8` | 2.151116 | 1.460472 | 10/10 |

Melhora media do treino deslizante:

| Modelo | melhora log-loss | janelas melhores | delta ganho vs spoke | janelas com ganho melhor |
|---|---:|---:|---:|---:|
| `dead_count` | 0.017929 | 9/10 | 0.012289 | 9/10 |
| `pair_mask4` | 0.021527 | 9/10 | 0.015887 | 9/10 |
| `mask8` | 0.057675 | 9/10 | 0.052035 | 9/10 |

Degradacao temporal:

| Modelo | slope loss fixo | slope loss deslizante | reducao slope loss | slope ganho fixo | slope ganho deslizante |
|---|---:|---:|---:|---:|---:|
| `dead_count` | 0.011707 | 0.008071 | 0.003636 | -0.005175 | -0.002471 |
| `pair_mask4` | 0.011812 | 0.007750 | 0.004063 | -0.005281 | -0.002149 |
| `mask8` | 0.024985 | 0.013759 | 0.011226 | -0.018453 | -0.008159 |

**Status:** 🔁 Promissor forte.

**Motivo:** o treino deslizante recupera parte relevante da degradacao de C37. Para `mask8`, a
melhora media de log-loss foi `0.057675` bits, e a queda de ganho entre primeira e ultima janela foi
reduzida de `-0.169498` para `-0.077607` bits. A degradacao nao desaparece, entao ha componente
residual a investigar.

**Estado do progresso planejado:** a frente agora tem uma cadeia coerente:

- C32-C34: robustez operacional OOS em `100M`;
- C35: reproducao em `200M`, dando R3 restrito para a afirmacao operacional em duas escalas;
- C36: generalizacao temporal entre metades, com assimetria;
- C37: degradacao por distancia temporal;
- C38: separacao parcial entre deriva local/marginal e degradacao residual da assinatura.

**Deve repetir?** Sim, decompondo o que o treino deslizante esta corrigindo.

**Proximo passo:** C39 deve decompor a melhora do treino deslizante entre prior/marginal e condicional
por assinatura: prior local com contadores fixos, contadores locais com prior fixo, e treino
totalmente local.

**Transferencia possivel:** a decomposicao fixo/deslizante pode virar controle padrao para qualquer
assinatura parcial antes de alegar estabilidade temporal.

---

## 2026-05-13 — C39: Decomposicao prior vs contadores condicionais em 200M

**Frente:** contadores primoriais / assinaturas parciais de hiperplanos / predicao operacional de gaps.

**Nivel de rigor:** R2 forte.

**Hipotese:** se a melhora do treino deslizante em C38 vier principalmente de deriva marginal, entao
trocar apenas o prior deve recuperar parte relevante do log-loss. Se vier principalmente de deriva
condicional por assinatura, entao trocar os contadores condicionais deve explicar a maior parte da
melhora.

**Implementacao/Teste:** criado e executado `codigos/c39_decomposicao_prior_contadores_200m.py`, com
`N=200M`, `Q=7071`, `905` primos q ativos, `alpha = 0.50`, `lambda = 20`, janelas de teste `10..19`,
e quatro modos:

- `fixed_full`: prior fixo + contadores fixos;
- `local_prior_fixed_counts`: prior local + contadores fixos;
- `fixed_prior_local_counts`: prior fixo + contadores locais;
- `local_full`: prior local + contadores locais.

**Arquivos:**

- `codigos/c39_decomposicao_prior_contadores_200m.py`
- `resultados/c39_decomposicao_prior_contadores_200m_2026-05-13.json`
- `resultados/c39_decomposicao_prior_contadores_200m_2026-05-13.md`

**Resultado:** `C39_DECOMPOSICAO_PRIOR_CONTADORES_OK`.

Checks:

| Check | Status |
|---|---|
| `pi(200M) = 11078937` | passou |
| ordem estrita em todos os modos e janelas | passou |
| `local_full` melhora `mask8` em media | passou |
| contadores locais melhoram `mask8` em media | passou |
| identidade da decomposicao | passou, erro maximo `0.0` |

Agregado por modo:

| Modo | spoke loss | dead_count loss | pair_mask4 loss | mask8 loss | mask8 ganho |
|---|---:|---:|---:|---:|---:|
| `fixed_full` | 3.617227 | 3.310058 | 3.246920 | 2.208791 | 1.408436 |
| `local_prior_fixed_counts` | 3.617215 | 3.309995 | 3.246847 | 2.208239 | 1.408976 |
| `fixed_prior_local_counts` | 3.611591 | 3.292155 | 3.225429 | 2.151390 | 1.460201 |
| `local_full` | 3.611587 | 3.292129 | 3.225393 | 2.151116 | 1.460472 |

Decomposicao media da melhora de log-loss:

| Modelo | prior-only | counts-only | full | interaction | prior share | counts share |
|---|---:|---:|---:|---:|---:|---:|
| `dead_count` | 0.000062 | 0.017903 | 0.017929 | -0.000036 | 0.0035 | 0.9985 |
| `pair_mask4` | 0.000073 | 0.021491 | 0.021527 | -0.000037 | 0.0034 | 0.9983 |
| `mask8` | 0.000552 | 0.057401 | 0.057675 | -0.000278 | 0.0096 | 0.9952 |

**Status:** 🔁 Promissor forte.

**Motivo:** a recuperacao do treino deslizante vem quase toda dos contadores condicionais locais.
Para `mask8`, o prior local explicou `0.000552` bits da melhora media, enquanto contadores locais
explicaram `0.057401` bits de uma melhora total de `0.057675` bits.

**Interpretação:** a degradacao temporal observada em C37/C38 nao parece ser principalmente deriva
marginal simples da distribuicao de gaps. Ela se concentra na calibracao condicional entre assinatura
e classe de gap.

**Deve repetir?** Sim, testando horizonte de memoria temporal e, depois, escalas maiores.

**Proximo passo:** C40 deve estimar o horizonte de memoria temporal: comparar janelas de treino locais
com tamanhos `1, 3, 5, 10, 15` anteriores ao teste, medindo log-loss, slope e custo.

**Transferencia possivel:** a decomposicao prior/contadores deve ser aplicada a T8/T9 quando houver
degradacao temporal em medidas de entropia condicional.

---

## 2026-05-13 — C40: Horizonte de memoria temporal em 200M

**Frente:** contadores primoriais / assinaturas parciais de hiperplanos / predicao operacional de gaps.

**Nivel de rigor:** R2 forte.

**Hipotese:** se a calibracao condicional tem memoria local finita, entao existe um tamanho de janela
que melhora log-loss sem diluir o sinal com passado distante. Janelas muito curtas devem ter maior
variancia; janelas longas podem suavizar slope, mas piorar log-loss por incluir passado menos local.

**Implementacao/Teste:** criado e executado `codigos/c40_horizonte_memoria_temporal_200m.py`, com
`N=200M`, `Q=7071`, `905` primos q ativos, `alpha = 0.50`, `lambda = 20`, comparando horizontes
locais de `1, 3, 5, 10, 15` janelas anteriores ao teste.

**Arquivos:**

- `codigos/c40_horizonte_memoria_temporal_200m.py`
- `resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.json`
- `resultados/c40_horizonte_memoria_temporal_200m_2026-05-13.md`

**Resultado:** `C40_HORIZONTE_MEMORIA_TEMPORAL_OK`.

Checks:

| Check | Status |
|---|---|
| `pi(200M) = 11078937` | passou |
| ordem estrita em todos os tamanhos e janelas | passou |
| todos os tamanhos possuem janelas comuns `15..19` | passou |

Todos os testes disponiveis:

| Treino | folds | mask8 loss | mask8 ganho | slope loss | slope ganho | treino M | eff |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 10 | 2.177760 | 1.433657 | 0.017604 | -0.011687 | 0.534 | 2.685497 |
| 3 | 10 | 2.149650 | 1.461085 | 0.017246 | -0.011349 | 1.608 | 0.908379 |
| 5 | 10 | 2.144781 | 1.465909 | 0.016625 | -0.010754 | 2.694 | 0.544135 |
| 10 | 10 | 2.151116 | 1.460472 | 0.013759 | -0.008159 | 5.491 | 0.265974 |
| 15 | 5 | 2.198002 | 1.428997 | 0.009685 | -0.005104 | 8.256 | 0.173081 |

Janelas comuns `15..19`:

| Treino | folds | mask8 loss | mask8 ganho | slope loss | slope ganho | treino M | eff |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 5 | 2.221706 | 1.404393 | 0.013888 | -0.008735 | 0.529 | 2.656540 |
| 3 | 5 | 2.192623 | 1.432743 | 0.013947 | -0.008838 | 1.591 | 0.900314 |
| 5 | 5 | 2.186264 | 1.438972 | 0.013824 | -0.008673 | 2.662 | 0.540520 |
| 10 | 5 | 2.185272 | 1.440257 | 0.012425 | -0.007328 | 5.388 | 0.267307 |
| 15 | 5 | 2.198002 | 1.428997 | 0.009685 | -0.005104 | 8.256 | 0.173081 |

**Status:** 🔁 Promissor forte.

**Motivo:** no conjunto completo, `5` janelas tem melhor `mask8` log-loss (`2.144781`) e ganho
(`1.465909`). Nas janelas comuns, `10` janelas vence por margem pequena (`2.185272` contra
`2.186264` de 5 janelas), mas com aproximadamente o dobro do custo. O horizonte de `15` suaviza
slope, mas piora log-loss.

**Decisao operacional:** usar `5` janelas como candidato custo-beneficio; usar `10` janelas como
candidato conservador para menor log-loss quando custo for aceitavel.

**Deve repetir?** Sim, em escala maior ou desenho deslocado.

**Proximo passo:** C41 deve testar os candidatos `5` e `10` em `N=300M` se viavel; alternativa leve:
`N=250M`, testando janelas posteriores com as mesmas metricas de log-loss, slope e custo.

**Transferencia possivel:** a estimativa de horizonte local deve ser aplicada a T8/T9 para verificar
se a memoria temporal dos bits de entropia tambem satura perto de `5..10` janelas.

---

## 2026-05-13 — C41: Horizontes 5 e 10 em 300M

**Frente:** contadores primoriais / assinaturas parciais de hiperplanos / predicao operacional de gaps.

**Nivel de rigor:** R2 forte.

**Hipotese:** se o horizonte local estimado em C40 for estavel fora de `N=200M`, entao os candidatos
`5` e `10` devem preservar a ordem operacional em `N=300M`. Espera-se que `10` tenha menor log-loss e
`5` tenha melhor custo-beneficio.

**Implementacao/Teste:** criado e executado `codigos/c41_horizonte_5_10_300m.py`, com `N=300M`,
`Q=8660`, `1074` primos q ativos, `alpha = 0.50`, `lambda = 20`, janelas de teste `20..29`
(`200M..300M`) e horizontes locais `5` e `10`.

**Arquivos:**

- `codigos/c41_horizonte_5_10_300m.py`
- `resultados/c41_horizonte_5_10_300m_2026-05-13.json`
- `resultados/c41_horizonte_5_10_300m_2026-05-13.md`

**Resultado:** `C41_5_10_300M_OK`.

Checks:

| Check | Status |
|---|---|
| `pi(300M) = 16252325` | passou |
| ordem estrita em ambos os tamanhos e todas as janelas | passou |
| ambos os tamanhos cobrem todas as janelas de teste | passou |

Resultado agregado:

| Treino | spoke loss | dead loss | pair loss | mask8 loss | mask8 ganho | slope loss | slope ganho | treino M | eff |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 5 | 3.654653 | 3.332709 | 3.274892 | 2.210387 | 1.444266 | 0.009550 | -0.006164 | 2.604 | 0.554538 |
| 10 | 3.654662 | 3.332805 | 3.274736 | 2.206345 | 1.448317 | 0.009227 | -0.005858 | 5.245 | 0.276107 |

Comparacao pareada:

| Modelo | media delta loss 5-10 | janelas em que 5 vence loss | media delta ganho 5-10 | janelas em que 5 vence ganho |
|---|---:|---:|---:|---:|
| `dead_count` | -0.000096 | 5/10 | 0.000087 | 5/10 |
| `pair_mask4` | 0.000156 | 2/10 | -0.000166 | 3/10 |
| `mask8` | 0.004041 | 0/10 | -0.004051 | 0/10 |

**Status:** 🔁 Promissor forte.

**Motivo:** a ordem operacional sobreviveu em `300M`. Para `mask8`, o horizonte `10` venceu `5` em
10/10 janelas, mas por margem pequena: `0.004041` bits de log-loss medio. O horizonte `5` usa cerca
de metade dos registros de treino.

**Decisao operacional refinada:** `10` e o candidato conservador para menor log-loss de `mask8`; `5`
permanece candidato custo-beneficio. Em `dead_count`, os horizontes sao praticamente empatados.

**Deve repetir?** Sim, testando sensibilidade a `alpha` ou outro intervalo.

**Proximo passo:** C42 deve testar se a regra `5` vs `10` e sensivel a `alpha`: repetir C41 em
`N=300M` para `alpha = 0.28` e `0.70`, mantendo `lambda = 20`, ou fazer primeiro uma versao leve
apenas para `mask8`.

**Transferencia possivel:** aplicar a mesma decisao `5` vs `10` aos testes de entropia T8/T9 para
ver se o horizonte temporal otimo tambem aparece em bits removidos.

---

## 2026-05-13 — C42: Sensibilidade a alpha da regra 5 vs 10 em 300M

**Frente:** contadores primoriais / assinaturas parciais de hiperplanos / predicao operacional de gaps.

**Nivel de rigor:** R2.

**Hipotese:** se a regra `10` para menor log-loss e `5` para custo-beneficio for estavel em relacao
a `alpha`, entao `10` deve vencer `5` em log-loss de `mask8` tanto em `alpha=0.28` quanto em
`alpha=0.70`, enquanto `5` deve manter maior eficiencia.

**Implementacao/Teste:** criado e executado `codigos/c42_sensibilidade_alpha_5_10_300m.py`, com
`N=300M`, `lambda = 20`, janelas de teste `20..29`, horizontes locais `5` e `10`, e alphas:

- `alpha=0.28`, `Q=4850`, `647` primos q ativos;
- `alpha=0.70`, `Q=12124`, `1449` primos q ativos.

**Arquivos:**

- `codigos/c42_sensibilidade_alpha_5_10_300m.py`
- `resultados/c42_sensibilidade_alpha_5_10_300m_2026-05-13.json`
- `resultados/c42_sensibilidade_alpha_5_10_300m_2026-05-13.md`

**Resultado:** `C42_INCONCLUSIVO` para a regra uniforme, mas informativo para sensibilidade a
`alpha`.

Checks:

| Check | Status |
|---|---|
| `pi(300M) = 16252325` | passou |
| ordem estrita em todos os alphas/tamanhos/janelas | passou |
| janelas completas em todos os alphas | passou |
| `10` vence `mask8` em todos os alphas | falhou |
| `5` vence eficiencia em todos os alphas | passou |

Resultado agregado:

| alpha | Q | q_count | treino | mask8 loss | mask8 ganho | slope loss | slope ganho | eff |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 0.28 | 4850 | 647 | 5 | 2.360766 | 1.293887 | 0.007781 | -0.004395 | 0.496799 |
| 0.28 | 4850 | 647 | 10 | 2.355052 | 1.299610 | 0.007663 | -0.004294 | 0.247758 |
| 0.70 | 12124 | 1449 | 5 | 2.092777 | 1.561876 | 0.011936 | -0.008550 | 0.599695 |
| 0.70 | 12124 | 1449 | 10 | 2.092897 | 1.561766 | 0.010953 | -0.007584 | 0.297735 |

Comparacao `5` vs `10`:

| alpha | delta loss 5-10 | 5 vence loss | delta ganho 5-10 | 5 vence ganho | eff 5 | eff 10 |
|---:|---:|---:|---:|---:|---:|---:|
| 0.28 | 0.005714 | 0/10 | -0.005723 | 0/10 | 0.496799 | 0.247758 |
| 0.70 | -0.000120 | 4/10 | 0.000110 | 4/10 | 0.599695 | 0.297735 |

**Status:** ⚠️ Inconclusivo para regra uniforme; 🔁 promissor para regra dependente de `alpha`.

**Motivo:** em `alpha=0.28`, `10` vence claramente `5` em `mask8`. Em `alpha=0.70`, `5` e `10`
ficam praticamente empatados, com leve vantagem media de `5` e maior eficiencia. Logo a regra
operacional depende de `alpha`.

**Decisao operacional atualizada:**

- para `alpha` menor/intermediario (`0.28`, `0.50`), `10` e candidato conservador de menor log-loss;
- para `alpha` alto (`0.70`), `5` parece suficiente por custo-beneficio, pois `10` quase nao melhora.

**Deve repetir?** Sim, mapeando a transicao em alphas intermediarios.

**Proximo passo:** C43 deve testar `alpha = 0.40, 0.50, 0.60` em `N=300M` para localizar a transicao
onde `10` deixa de ter vantagem clara sobre `5`, ou fazer uma versao leve focada apenas em `mask8`.

**Transferencia possivel:** a dependencia de `alpha` deve ser considerada em T8/T9: o horizonte local
de memoria pode variar com a riqueza da assinatura parcial.

---

## 2026-05-13 — C43: Mapa da transicao alpha 0.40/0.50/0.60 em 300M

**Frente:** contadores primoriais / assinaturas parciais de hiperplanos / predicao operacional de gaps.

**Nivel de rigor:** R2.

**Hipotese:** se a regra `5` vs `10` depende de `alpha`, entao a vantagem de log-loss do horizonte
`10` sobre `5` deve diminuir conforme `alpha` aumenta de `0.40` para `0.60`, aproximando o quase
empate visto em `alpha=0.70`.

**Implementacao/Teste:** criado e executado `codigos/c43_mapa_transicao_alpha_300m.py`, com
`N=300M`, `lambda = 20`, janelas de teste `20..29`, horizontes locais `5` e `10`, e alphas:

- `alpha=0.40`, `Q=6928`, `887` primos q ativos;
- `alpha=0.50`, `Q=8660`, `1074` primos q ativos;
- `alpha=0.60`, `Q=10392`, `1270` primos q ativos.

**Arquivos:**

- `codigos/c43_mapa_transicao_alpha_300m.py`
- `resultados/c43_mapa_transicao_alpha_300m_2026-05-13.json`
- `resultados/c43_mapa_transicao_alpha_300m_2026-05-13.md`

**Resultado:** `C43_MAPA_TRANSICAO_ALPHA_300M_OK`.

Checks:

| Check | Status |
|---|---|
| `pi(300M) = 16252325` | passou |
| ordem estrita em todos os alphas/tamanhos/janelas | passou |
| janelas completas em todos os alphas | passou |
| `5` vence eficiencia em todos os alphas | passou |

Comparacao `5` vs `10` em `mask8`:

| alpha | delta loss 5-10 | 5 vence loss | delta ganho 5-10 | 5 vence ganho | eff 5 | eff 10 |
|---:|---:|---:|---:|---:|---:|---:|
| 0.40 | 0.004902 | 0/10 | -0.004912 | 0/10 | 0.530825 | 0.264497 |
| 0.50 | 0.004041 | 0/10 | -0.004051 | 0/10 | 0.554538 | 0.276107 |
| 0.60 | 0.002353 | 2/10 | -0.002363 | 2/10 | 0.578317 | 0.287592 |

**Status:** 🔁 Promissor.

**Motivo:** o horizonte `10` ainda vence em log-loss medio nos tres pontos, mas a margem cai de
`0.004902` para `0.002353`, e `5` passa de `0/10` para `2/10` janelas vencedoras. Isso apoia a
leitura de que a transicao fica acima de `alpha=0.60` e perto do quase empate observado em
`alpha=0.70`.

**Deve repetir?** Sim, com malha mais fina entre `0.60` e `0.70`.

**Proximo passo:** C44 deve testar `alpha=0.65` em `N=300M`; se o custo permitir, testar tambem
`0.625` e `0.675` para estimar o cruzamento de `loss(size5) - loss(size10)`.

**Transferencia possivel:** usar a mesma curva de transicao para escolher horizonte em T8/T9 e em
experimentos de entropia condicional, separando ganho absoluto de custo-beneficio.

---

## 2026-05-13 — C44-C46: Lote 1 da fronteira alpha 5 vs 10 em 300M

**Frente:** contadores primoriais / assinaturas parciais de hiperplanos / predicao operacional de gaps.

**Nivel de rigor:** R2.

**Hipotese:** se a transicao entre horizonte `10` e horizonte `5` for real, entao a malha fina
`alpha = 0.625, 0.650, 0.675` deve aproximar o ponto onde
`loss(mask8, size5) - loss(mask8, size10)` cruza zero. Se a fronteira for robusta, o sinal deve
persistir em desenhos temporais deslocados.

**Implementacao/Teste:** criado e executado `codigos/c44_c46_lote1_fronteira_alpha_300m.py`, com
checkpoint incremental em `/tmp/c44_c46_lote1_fronteira_alpha_300m_checkpoint.json`.

Parametros:

- `N=300M`;
- `lambda=20`;
- desenho base `20..29`;
- horizontes locais `5` e `10`;
- alphas `0.625`, `0.650`, `0.675`;
- C46 no alpha critico, com desenhos deslocados `18..27` e `15..24`.

**Arquivos:**

- `codigos/c44_c46_lote1_fronteira_alpha_300m.py`
- `resultados/c44_c46_lote1_fronteira_alpha_300m_2026-05-13.json`
- `resultados/c44_c46_lote1_fronteira_alpha_300m_2026-05-13.md`

**Resultado:** `C44_C46_LOTE1_OK`.

Checks:

| Check | Status |
|---|---|
| `pi(300M) = 16252325` | passou |
| ordem estrita no desenho base | passou |
| janelas completas no desenho base | passou |
| ordem estrita nos desenhos C46 | passou |
| janelas completas nos desenhos C46 | passou |
| `5` vence eficiencia em todos os alphas base | passou |
| `5` vence eficiencia em todos os desenhos C46 | passou |

Malha fina no desenho base `20..29`:

| alpha | Q | q_count | delta loss 5-10 | 5 vence loss | delta ganho 5-10 | eff 5 | eff 10 |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 0.625 | 10825 | 1312 | 0.001781 | 2/10 | -0.001791 | 0.583327 | 0.289970 |
| 0.650 | 11258 | 1358 | 0.001140 | 3/10 | -0.001150 | 0.588839 | 0.292585 |
| 0.675 | 11691 | 1400 | 0.000517 | 4/10 | -0.000526 | 0.593838 | 0.294948 |

C46 no alpha critico `0.675`:

| desenho | delta loss 5-10 | 5 vence loss | loss 5 | loss 10 | eff 5 | eff 10 |
|---|---:|---:|---:|---:|---:|---:|
| `20..29` | 0.000517 | 4/10 | 2.108031 | 2.107515 | 0.593838 | 0.294948 |
| `18..27` | -0.001291 | 6/10 | 2.083706 | 2.084997 | 0.597448 | 0.296127 |
| `15..24` | -0.002792 | 9/10 | 2.040050 | 2.042842 | 0.604189 | 0.298602 |

**Status:** 🔁 Promissor, com ressalva de sensibilidade temporal.

**Motivo:** no desenho base, `10` ainda vence em `alpha=0.675`, mas por margem residual
`0.000517`. Nos desenhos deslocados, o mesmo `alpha=0.675` ja favorece `5`. Assim, a fronteira
operacional nao e um ponto universal: ela depende do recorte temporal/local. Para `20..29`, o
cruzamento parece estar entre `0.675` e `0.70`; em recortes anteriores, `0.675` ja cruzou.

**Deve repetir?** Sim, mas agora com foco em robustez/controle, nao apenas mais malha fina.

**Proximo passo:** C47 deve testar o ponto critico em escala/desenho alternativo. Alternativas:
repetir `alpha=0.675` e `0.70` em `N=500M`, ou executar antes um controle negativo C50 com
`mask8` embaralhada/pareada em `N=300M`.

**Transferencia possivel:** incorporar a dependencia temporal da fronteira aos testes T8/T9,
separando ganho absoluto, eficiencia e estabilidade local.

---

## 2026-05-14 — C50: Controle negativo de mask8 embaralhada/pareada em N=300M

**Frente:** contadores primoriais / assinaturas parciais de hiperplanos / predicao operacional de gaps.

**Nivel de rigor:** R2 para o controle negativo da informacao de `mask8`; R1/R2 para a leitura da
fronteira `5` vs `10`, pois a avaliacao supervisionada foi amostrada.

**Hipotese:** se o ganho de `mask8` for apenas artefato de cardinalidade, marginal de estados ou
pareamento com `spoke`, entao uma `mask8` embaralhada globalmente ou dentro de cada `spoke` deve
obter ganho semelhante ao da `mask8` real.

**Implementacao/Teste:** criado e executado `codigos/c50_controle_negativo_mask8_300m.py`.

Parametros:

- `N=300M`;
- `alpha=0.675`, `Q=11691`, `q_count=1400`;
- `lambda=20`;
- janelas de teste `20..29`;
- horizontes locais `5` e `10`;
- `20` seeds;
- amostra estratificada de `30000` gaps por janela, total `900000` registros.

**Arquivos:**

- `codigos/c50_controle_negativo_mask8_300m.py`
- `resultados/c50_controle_negativo_mask8_300m_2026-05-14.json`
- `resultados/c50_controle_negativo_mask8_300m_2026-05-14.md`

**Resultado:** `C50_CONTROLE_NEGATIVO_MASK8_300M_OK`.

Checks:

| Check | Status |
|---|---|
| `pi(300M) = 16252325` | passou |
| 20 seeds | passou |
| janelas de teste amostradas e nao vazias | passou |
| ganho real acima do maximo do shuffle global nos dois horizontes | passou |
| ganho real acima do maximo do shuffle por spoke nos dois horizontes | passou |

Resultado real na amostra:

| horizonte | spoke loss | mask8 real loss | ganho real vs spoke |
|---:|---:|---:|---:|
| 5 | 3.657948 | 2.214486 | 1.443462 |
| 10 | 3.656486 | 2.169397 | 1.487089 |

Controles:

| controle | horizonte | loss controle media +- sigma | ganho controle media +- sigma | real - ganho medio | real acima do max |
|---|---:|---:|---:|---:|---|
| shuffle global | 5 | 3.887275 +- 0.001139 | -0.229327 +- 0.001139 | 1.672789 | sim |
| shuffle global | 10 | 3.809438 +- 0.001164 | -0.152952 +- 0.001164 | 1.640041 | sim |
| shuffle por spoke | 5 | 3.777890 +- 0.000848 | -0.119942 +- 0.000848 | 1.563403 | sim |
| shuffle por spoke | 10 | 3.734876 +- 0.000677 | -0.078390 +- 0.000677 | 1.565478 | sim |

Delta `loss(size5)-loss(size10)`:

| serie | media | sigma | range |
|---|---:|---:|---:|
| real | 0.045089 | n/a | n/a |
| shuffle global | 0.077837 | 0.001086 | [0.075845, 0.080453] |
| shuffle por spoke | 0.043014 | 0.000680 | [0.041872, 0.044230] |

**Status:** ✅ Funcionou como controle negativo da informacao de `mask8`; ⚠️ inconclusivo para
provar mecanismo da fronteira `5` vs `10`.

**Motivo:** a `mask8` real fica muito acima dos controles embaralhados, inclusive do controle pareado
por `spoke`, entao o ganho nao parece ser mero artefato de cardinalidade/marginal. Porem, a vantagem
do horizonte `10` tambem aparece no controle pareado por `spoke`, indicando que parte da diferenca
`5` vs `10` pode vir da maior massa estatistica de treino.

**Deve repetir?** Sim, idealmente em `alpha=0.70` ou full-data com ambiente vetorizado/compilado.

**Proximo passo:** C51 deve decompor dois efeitos: ganho informacional real de `mask8` contra
controles e ganho operacional de horizonte `10` por tamanho de treino.

**Transferencia possivel:** usar shuffle pareado por `spoke` como controle padrao nos proximos testes
T8/T9 sempre que a metrica depender de assinatura parcial.

---

## 2026-05-14 — C51: Decomposicao mask8 real vs controles e horizonte 10 vs massa

**Frente:** contadores primoriais / assinaturas parciais de hiperplanos / predicao operacional de gaps.

**Nivel de rigor:** R2 para a decomposicao sobre C50/C44-C46; a parte de horizonte permanece limitada
pela amostra estratificada do C50.

**Hipotese:** o ganho de `mask8` e a vantagem do horizonte `10` misturam dois efeitos diferentes:
informacao real da assinatura e maior massa estatistica de treino. Se isso for verdade, o shuffle
pareado por `spoke` deve destruir o ganho informacional de `mask8`, mas ainda preservar boa parte da
vantagem operacional de `10` sobre `5`.

**Implementacao/Teste:** criado e executado `codigos/c51_decomposicao_mask8_horizonte.py`, lendo:

- `resultados/c50_controle_negativo_mask8_300m_2026-05-14.json`
- `resultados/c44_c46_lote1_fronteira_alpha_300m_2026-05-13.json`

Definicoes:

- `I_excesso(k) = G_real(k) - E[G_ctrl(k)]`;
- `H_real = L_real(5) - L_real(10)`;
- `H_massa = E[L_ctrl(5) - L_ctrl(10)]`;
- `H_residuo = H_real - H_massa`.

**Arquivos:**

- `codigos/c51_decomposicao_mask8_horizonte.py`
- `resultados/c51_decomposicao_mask8_horizonte_2026-05-14.json`
- `resultados/c51_decomposicao_mask8_horizonte_2026-05-14.md`

**Resultado:** `C51_DECOMPOSICAO_MASK8_HORIZONTE_OK`.

Checks:

| Check | Status |
|---|---|
| C50 OK | passou |
| C44-C46 OK | passou |
| mesmo alpha critico `0.675` | passou |
| ganho real acima do maximo do shuffle pareado em horizonte 5 | passou |
| ganho real acima do maximo do shuffle pareado em horizonte 10 | passou |
| controle pareado explica mais de 90% do delta amostrado 5 vs 10 | passou |

Efeito A, informacao real de `mask8` contra shuffle pareado por `spoke`:

| horizonte | ganho real vs spoke | ganho controle medio | excesso informacional | z-score |
|---:|---:|---:|---:|---:|
| 5 | 1.443462 | -0.119942 | 1.563403 | 1843.4 |
| 10 | 1.487089 | -0.078390 | 1.565478 | 2312.7 |

Efeito B, horizonte `10` como massa estatistica:

| componente | valor |
|---|---:|
| `H_real = L_real(5) - L_real(10)` | 0.045089 |
| `H_massa = E[L_ctrl(5) - L_ctrl(10)]` | 0.043014 |
| `H_residuo = H_real - H_massa` | 0.002075 |
| parcela explicada por massa | 95.40% |
| parcela residual | 4.60% |
| z-score de `H_real` contra controle | 3.05 |

Contexto full-data C44-C46 em `alpha=0.675`:

| desenho | delta loss 5-10 | 5 vence loss |
|---|---:|---:|
| `20..29` | 0.000517 | 4/10 |
| `18..27` | -0.001291 | 6/10 |
| `15..24` | -0.002792 | 9/10 |

**Status:** 🔁 Promissor para `mask8` como assinatura informativa; ⚠️ fronteira `5` vs `10` deve ser
tratada como operacional/custo-beneficio.

**Motivo:** o shuffle pareado derruba o ganho da `mask8`, confirmando que a assinatura real carrega
informacao alem da marginal por `spoke`. Ao mesmo tempo, o mesmo controle reproduz cerca de `95.4%`
da vantagem amostrada de `10` sobre `5`, indicando que o horizonte `10` mede principalmente massa
estatistica adicional.

**Deve repetir?** Sim, se houver ambiente vetorizado/compilado para versao full-data ou em
`alpha=0.70` para confirmar a fronteira.

**Proximo passo:** C52 deve consolidar a rota em uma sintese tecnica: assinatura parcial como
estatistica informativa; horizonte como parametro operacional. Depois escolher entre C53
(`alpha=0.70`), C54 (full-data com numpy/compilador) ou C55 (ligar C51 a T8/T9).

**Transferencia possivel:** aplicar a decomposicao `I_excesso` vs `H_massa` aos testes de entropia
T8/T9 para evitar confundir bits removidos pela assinatura com ganho por tamanho de treino.

---

## 2026-05-14 — C52: Sintese da rota da assinatura informacional

**Frente:** contadores primoriais / assinaturas parciais de hiperplanos / sintese experimental.

**Nivel de rigor:** R2 forte; candidato a R3 parcial apos reproducao com controle negativo em outro
alpha, outra escala ou avaliacao full-data.

**Hipotese:** o objetivo central da rota deve ser reformulado como assinatura parcial dos hiperplanos
enquanto estatistica informacional; o horizonte temporal deve ser tratado como parametro operacional.

**Implementacao/Teste:** criado e executado `codigos/c52_sintese_rota_assinatura_informacional.py`,
que audita os resultados C32-C44-C46, C50 e C51.

**Arquivos:**

- `codigos/c52_sintese_rota_assinatura_informacional.py`
- `resultados/c52_sintese_rota_assinatura_informacional_2026-05-14.json`
- `resultados/c52_sintese_rota_assinatura_informacional_2026-05-14.md`

**Resultado:** `C52_SINTESE_ROTA_ASSINATURA_INFORMACIONAL_OK`.

Checks:

| Check | Status |
|---|---|
| todos os arquivos carregados | passou |
| checks obrigatorios verdadeiros | passou |
| ground truth de primos passou quando disponivel | passou |
| C50 controle negativo OK | passou |
| C51 decomposicao OK | passou |
| C42 inconclusivo esperado | passou |

**Conclusao consolidada:** `mask8`, como assinatura parcial dos hiperplanos de divisibilidade, e uma
estatistica informativa para classes locais de gaps de primos. Seu ganho preditivo fora da amostra
nao e explicado por `spoke`, marginais simples ou embaralhamento pareado da assinatura. A escolha do
horizonte temporal e principalmente uma troca entre massa estatistica, custo e estabilidade local.

Metricas centrais:

| metrica | valor |
|---|---:|
| excesso informacional `mask8`, horizonte 5 | 1.563403 bits |
| excesso informacional `mask8`, horizonte 10 | 1.565478 bits |
| parcela da vantagem `10` explicada por massa no C50 | 95.40% |
| residuo estrutural amostrado do horizonte `10` | 4.60% |

**Status:** 🔁 R2 forte / candidato a R3 parcial.

**Motivo:** a evidencia acumulada sustenta a assinatura como sinal informacional real, mas C50 ainda
e amostrado e falta reproducao do controle negativo em `alpha=0.70`, outra escala ou full-data.

**Deve repetir?** Sim, para promocao a R3 parcial.

**Proximo passo:** recomendado C55: conectar `I_excesso` de C51 com T8/T9, separando bits removidos
pela assinatura de bits ganhos por massa estatistica. Alternativa operacional: C53 repetir C50 em
`alpha=0.70`.

**Transferencia possivel:** usar esta matriz `assinatura informacional` vs `parametro operacional` em
outras frentes que misturem estatistica estrutural com custo de treino/amostra.

---

## 2026-05-14 — C55: Ponte entre I_excesso(C51) e T8/T9

**Frente:** contadores primoriais / assinatura parcial / entropia operacional.

**Nivel de rigor:** R2. A ponte e formal nas definicoes, mas os valores numericos herdam a limitacao
amostrada de C50.

**Hipotese:** `I_excesso` de C51 pode ser interpretado como analogo operacional dos bits removidos
pela assinatura em T8. Dividindo por `q_count`, obtemos o analogo operacional de T9: bits removidos
por primo `q` ativo.

**Implementacao/Teste:** criado e executado `codigos/c55_ponte_iexcesso_t8_t9.py`, lendo C50, C51 e
C52.

Definicoes:

- `B_raw(k) = L_spoke(k) - L_mask8_real(k)`;
- `B_ctrl(k) = L_spoke(k) - E[L_mask8_control(k)]`;
- `B_excesso(k) = B_raw(k) - B_ctrl(k)`;
- `B_excesso_por_q(k) = B_excesso(k) / q_count`;
- `H_massa = E[L_control(5)-L_control(10)]`.

**Arquivos:**

- `codigos/c55_ponte_iexcesso_t8_t9.py`
- `resultados/c55_ponte_iexcesso_t8_t9_2026-05-14.json`
- `resultados/c55_ponte_iexcesso_t8_t9_2026-05-14.md`

**Resultado:** `C55_PONTE_IEXCESSO_T8_T9_OK`.

Checks:

| Check | Status |
|---|---|
| C50 OK | passou |
| C51 OK | passou |
| C52 OK | passou |
| mesmo alpha em C50/C51 | passou |
| `B_excesso > 0` nos dois horizontes | passou |
| `B_excesso/q_count > 0` nos dois horizontes | passou |
| massa explica mais de 90% do ganho de horizonte | passou |
| baseline do controle nao e positivo nos dois horizontes | passou |

Bits removidos pela assinatura:

| horizonte | `B_raw` | `B_ctrl` | `B_excesso` | `B_excesso/q_count` |
|---:|---:|---:|---:|---:|
| 5 | 1.443462 | -0.119942 | 1.563403 | 0.001116717 |
| 10 | 1.487089 | -0.078390 | 1.565478 | 0.001118199 |

Bits ganhos por massa estatistica:

| componente | valor | por `q` |
|---|---:|---:|
| `H_real = L_real(5)-L_real(10)` | 0.045089 | 0.000032206 |
| `H_massa = E[L_ctrl(5)-L_ctrl(10)]` | 0.043014 | 0.000030724 |
| `H_residuo` | 0.002075 | 0.000001482 |

**Status:** 🔁 Promissor.

**Motivo:** C55 converte C51 para a linguagem de T8/T9: apos descontar o controle negativo pareado
por `spoke`, `mask8` remove cerca de `1.56` bits operacionais, ou `0.00112` bits por `q` ativo. A
vantagem do horizonte `10` nao deve ser somada a esse valor, pois cerca de `95.4%` dela e massa
estatistica de treino.

**Deve repetir?** Sim, para R3 parcial: repetir em `alpha=0.70`, outra escala, ou full-data.

**Proximo passo:** C56 deve formalizar uma definicao/proposicao de informacao operacional controlada
da assinatura. Alternativa: C53 repetir o controle em `alpha=0.70`.

**Transferencia possivel:** usar `B_excesso` e `B_excesso/q_count` como metricas padrao para futuras
assinaturas parciais, evitando misturar ganho estrutural com ganho por massa estatistica.

---

## 2026-05-14 — C56: Informacao operacional controlada da assinatura

**Frente:** contadores primoriais / assinatura parcial / formalizacao de metrica.

**Nivel de rigor:** R3 para as identidades algebricas da definicao; R2 para a aplicacao experimental
em `mask8`, pois depende do controle amostrado C50.

**Hipotese:** a ponte C55 pode ser formalizada como uma metrica padrao:

```txt
B_excesso = B_raw - B_ctrl = E[L_controle] - L_assinatura
```

com eficiencia:

```txt
B_excesso / custo.
```

**Implementacao/Teste:** criado e executado `codigos/c56_validar_informacao_operacional_controlada.py`,
lendo `resultados/c55_ponte_iexcesso_t8_t9_2026-05-14.json`.

**Arquivos:**

- `codigos/c56_validar_informacao_operacional_controlada.py`
- `resultados/c56_validacao_informacao_operacional_controlada_2026-05-14.json`
- `resultados/c56_informacao_operacional_controlada_v1_2026-05-14.md`

**Resultado:** `C56_INFO_OPERACIONAL_CONTROLADA_OK`.

Checks:

| Check | Status |
|---|---|
| C55 OK | passou |
| identidade `B_excesso = B_raw - B_ctrl` | passou |
| identidade `B_excesso/q_count` | passou |
| `B_excesso > 0` nos dois horizontes | passou |
| `B_excesso/q_count > 0` nos dois horizontes | passou |
| decomposicao `H_real = H_massa + H_residuo` | passou |

Aplicacao em `mask8`, `alpha=0.675`, `q_count=1400`:

| horizonte | `B_excesso` | `B_excesso/q_count` |
|---:|---:|---:|
| 5 | 1.563403 | 0.001116717 |
| 10 | 1.565478 | 0.001118199 |

**Status:** ✅ Validado para a algebra da metrica; 🔁 promissor para a aplicacao experimental.

**Motivo:** a definicao separa formalmente ganho bruto, ganho do controle e excesso atribuido a
assinatura real. Isso evita misturar bits removidos pela assinatura com ganho por massa estatistica
de treino.

**Deve repetir?** Sim, para a aplicacao experimental: repetir em `alpha=0.70`, outra escala ou
full-data.

**Proximo passo:** C57 deve definir o protocolo padrao para futuras assinaturas usando
`B_excesso`, `B_excesso/custo`, `H_massa` e `H_residuo`. Alternativa: C53 aplicar C50/C56 em
`alpha=0.70`.

**Transferencia possivel:** usar a definicao C56 em qualquer frente onde uma assinatura estrutural
precise ser separada de marginais preservadas, cardinalidade de estados e massa estatistica.

---

## 2026-05-14 — C57: Protocolo padrao para assinaturas operacionais controladas

**Frente:** contadores primoriais / metodologia / controle de qualidade.

**Nivel de rigor:** R3 como protocolo interno de avaliacao; R2 para qualquer assinatura nova ate que
passe pelo protocolo.

**Hipotese:** futuras assinaturas devem ser avaliadas por um protocolo padrao que separe informacao
real da assinatura, controle negativo, eficiencia por custo e massa estatistica de treino.

**Implementacao/Teste:** criado e executado `codigos/c57_protocolo_assinaturas_controladas.py`,
gerando checklist JSON e documento metodologico.

**Arquivos:**

- `codigos/c57_protocolo_assinaturas_controladas.py`
- `resultados/c57_protocolo_assinaturas_controladas_2026-05-14.json`
- `resultados/c57_protocolo_assinaturas_controladas_2026-05-14.md`

**Resultado:** `C57_PROTOCOLO_ASSINATURAS_CONTROLADAS_OK`.

Checks:

| Check | Status |
|---|---|
| 10 passos definidos | passou |
| regras de decisao definidas | passou |
| exige 20 seeds para controles aleatorios | passou |
| exige `B_excesso` | passou |
| exige `B_excesso/custo` | passou |
| exige `H_massa` e `H_residuo` quando houver horizonte | passou |
| inclui conclusoes proibidas sem evidencia extra | passou |

**Status:** ✅ Protocolo definido.

**Motivo:** o C57 transforma C56 em regra operacional para futuras assinaturas: toda nova assinatura
deve reportar baseline, controle, `B_raw`, `B_ctrl`, `B_excesso`, `B_excesso/custo`, e, quando houver
comparacao temporal, `H_massa` e `H_residuo`.

**Deve repetir?** Nao como protocolo; deve ser aplicado aos proximos experimentos.

**Proximo passo:** C53 deve aplicar o protocolo em `alpha=0.70`, pois esse e o ponto natural para
testar reproducao no regime de quase empate da fronteira `5` vs `10`.

**Transferencia possivel:** aplicar C57 a qualquer nova assinatura parcial, inclusive variantes
compactas de `mask8`, `pair_mask4`, assinaturas por blocos de hiperplanos ou assinaturas de outras
rodas.

---

## 2026-05-14 — C53: Aplicacao do C57 em alpha=0.70

**Frente:** contadores primoriais / assinatura parcial / reproducao por alpha.

**Nivel de rigor:** R2 forte; candidato a R3 parcial para a afirmacao restrita de que `mask8` tem
informacao operacional controlada positiva em mais de um alpha. Ainda nao e R3 geral porque o controle
continua amostrado.

**Hipotese:** se a informacao operacional de `mask8` for robusta ao corte `alpha`, entao em
`alpha=0.70` a assinatura real deve continuar vencendo o shuffle global e o shuffle pareado por
`spoke`, com `B_excesso > 0` e `B_excesso/q_count > 0` nos horizontes `5` e `10`.

**Implementacao/Teste:** criado e executado `codigos/c53_aplicar_c57_alpha070_300m.py`, reutilizando
o desenho de C50 e aplicando as metricas do protocolo C57.

Parametros:

- `N=300M`;
- `alpha=0.70`, `Q=12124`, `q_count=1449`;
- `lambda=20`;
- janelas de teste `20..29`;
- horizontes `5` e `10`;
- amostra de `30000` gaps por janela, total `900000`;
- controles: shuffle global e shuffle pareado por `spoke`;
- `20` seeds por controle.

**Arquivos:**

- `codigos/c53_aplicar_c57_alpha070_300m.py`
- `resultados/c53_aplicar_c57_alpha070_300m_2026-05-14.json`
- `resultados/c53_aplicar_c57_alpha070_300m_2026-05-14.md`

**Resultado:** `C53_C57_ALPHA070_300M_OK`.

Checks:

| Check | Status |
|---|---|
| `pi(300M) = 16252325` | passou |
| 20 seeds | passou |
| janelas de teste amostradas e nao vazias | passou |
| real vence maximo do shuffle global nos dois horizontes | passou |
| real vence maximo do shuffle por `spoke` nos dois horizontes | passou |
| `B_excesso > 0` nos dois horizontes | passou |
| `B_excesso/q_count > 0` nos dois horizontes | passou |
| `H_massa` e `H_residuo` presentes | passou |

Metricas C57:

| horizonte | `B_raw` | `B_ctrl` | `B_excesso` | `B_excesso/q` |
|---:|---:|---:|---:|---:|
| 5 | 1.460602 | -0.119577 | 1.580180 | 0.001090531 |
| 10 | 1.503954 | -0.078167 | 1.582122 | 0.001091871 |

Decomposicao de horizonte:

| componente | valor | parcela |
|---|---:|---:|
| `H_real` | 0.044814 | 100.00% |
| `H_massa` | 0.042872 | 95.67% |
| `H_residuo` | 0.001942 | 4.33% |

Comparacao com `alpha=0.675`:

| alpha | q_count | `B_excesso` h5 | `B_excesso/q` h5 | `B_excesso` h10 | `B_excesso/q` h10 | massa |
|---:|---:|---:|---:|---:|---:|---:|
| 0.675 | 1400 | 1.563403 | 0.001116717 | 1.565478 | 0.001118199 | 95.40% |
| 0.70 | 1449 | 1.580180 | 0.001090531 | 1.582122 | 0.001091871 | 95.67% |

**Status:** 🔁 Promissor forte.

**Motivo:** C53 reproduz em segundo alpha a positividade de `B_excesso` e a vitoria contra controles
negativos. O ganho total cresce levemente em `alpha=0.70`, enquanto `B_excesso/q` cai levemente,
coerente com a leitura T9 de menor eficiencia marginal. A vantagem do horizonte `10` continua sendo
majoritariamente massa estatistica.

**Deve repetir?** Sim, para R3 mais forte: full-data ou outra escala.

**Proximo passo:** C58 deve auditar se C50+C53+C56+C57 satisfazem R3 parcial para a afirmacao
restrita "mask8 tem informacao operacional controlada positiva em dois alphas". Alternativa: C54
full-data se houver ambiente vetorizado/compilado.

**Transferencia possivel:** aplicar o mesmo desenho C53 a assinaturas compactas ou a outro `alpha`
para mapear a curva `B_excesso/q`.

---

## 2026-05-14 — C58: Auditoria R3 parcial restrito para mask8

**Frente:** contadores primoriais / assinatura parcial / auditoria de promocao.

**Nivel de rigor:** R3 parcial restrito para a afirmacao auditada. Nao e R3 geral.

**Hipotese:** C50+C53+C56+C57 satisfazem os criterios do protocolo para promover a afirmacao restrita
"`mask8` tem informacao operacional controlada positiva em dois alphas".

**Implementacao/Teste:** criado e executado `codigos/c58_auditoria_r3_parcial_mask8.py`, lendo C50,
C53, C56 e C57.

**Arquivos:**

- `codigos/c58_auditoria_r3_parcial_mask8.py`
- `resultados/c58_auditoria_r3_parcial_mask8_2026-05-14.json`
- `resultados/c58_auditoria_r3_parcial_mask8_2026-05-14.md`

**Resultado:** `C58_PROMOVER_R3_PARCIAL_RESTRITO`.

Checks de promocao:

| Check | Status |
|---|---|
| dois alphas distintos | passou |
| mesmo limite `N=300M` | passou |
| ground truth passou nos dois testes | passou |
| 20 seeds nos dois testes | passou |
| controle pareado vencido em todos os casos | passou |
| `B_excesso > 0` em todos os casos | passou |
| `B_excesso/q > 0` em todos os casos | passou |
| `H_massa` e `H_residuo` presentes | passou |
| horizonte majoritariamente massa nos dois alphas | passou |
| metrica C56 validada | passou |
| protocolo C57 validado | passou |

Resultado auditado:

| alpha | horizonte | `B_excesso` | `B_excesso/q` | vence controle maximo |
|---:|---:|---:|---:|---|
| 0.675 | 5 | 1.563403 | 0.001116717 | sim |
| 0.675 | 10 | 1.565478 | 0.001118199 | sim |
| 0.70 | 5 | 1.580180 | 0.001090531 | sim |
| 0.70 | 10 | 1.582122 | 0.001091871 | sim |

**Status:** ✅ Promover para R3 parcial restrito.

**Motivo:** a afirmacao restrita foi reproduzida em dois alphas, com ground truth, 20 seeds,
controles negativos vencidos, metrica formal C56 e protocolo C57. A decomposicao tambem confirma que
o horizonte `10` nao deve ser tratado como mecanismo central, pois `H_massa` explica mais de 95% do
ganho nos dois alphas.

**Afirmacao promovida:**

```txt
Em N=300M, para classes locais de gaps e no desenho amostrado com 20 seeds, mask8 apresenta
B_excesso>0 e B_excesso/q>0 em alpha=0.675 e alpha=0.70, vencendo controles negativos globais e
pareados por spoke.
```

**Afirmacoes nao promovidas:** lei geral dos gaps, resultado full-data, resultado assintotico,
causalidade estrutural forte, vantagem estrutural do horizonte `10`.

**Deve repetir?** Sim, para R3 mais forte.

**Proximo passo:** C59 pode escrever uma sintese publicavel curta do resultado R3 parcial restrito.
Alternativa: C54 tentar viabilizar controle full-data.

**Transferencia possivel:** usar C58 como modelo de auditoria para promover futuras assinaturas de R2
forte para R3 parcial restrito.

---

## 2026-05-14 — C59: Sintese publicavel curta do R3 parcial restrito

**Frente:** contadores primoriais / comunicacao de resultado / sintese publicavel.

**Nivel de rigor:** R3 parcial restrito herdado de C58 para a afirmacao auditada.

**Hipotese:** o resultado promovido em C58 pode ser comunicado de forma curta e publicavel, desde que
o escopo restrito e as limitacoes sejam explicitados.

**Implementacao/Teste:** criado e executado `codigos/c59_metadata_sintese_publicavel.py`; criada a
nota `resultados/c59_sintese_publicavel_r3_parcial_mask8_2026-05-14.md`.

**Arquivos:**

- `codigos/c59_metadata_sintese_publicavel.py`
- `resultados/c59_metadata_sintese_publicavel_2026-05-14.json`
- `resultados/c59_sintese_publicavel_r3_parcial_mask8_2026-05-14.md`

**Resultado:** `C59_SINTESE_PUBLICAVEL_METADATA_OK`.

**Afirmacao comunicada:**

```txt
Em N=300M, para classes locais de gaps e no desenho amostrado com 20 seeds, mask8 apresenta
B_excesso>0 e B_excesso/q>0 em alpha=0.675 e alpha=0.70, vencendo controles negativos globais e
pareados por spoke.
```

**Afirmacoes excluidas:** lei geral dos gaps, resultado full-data, resultado assintotico, causalidade
estrutural forte, vantagem estrutural do horizonte `10`, previsao deterministica de primos.

**Status:** ✅ Sintese criada.

**Motivo:** a nota apresenta contexto, metrica, desenho experimental, resultado principal,
decomposicao de horizonte, reproducibilidade e limitacoes sem ampliar o escopo alem de C58.

**Deve repetir?** Nao; este e um artefato de comunicacao. Deve ser revisado antes de uso externo.

**Proximo passo:** revisar a nota como texto de artigo curto ou buscar controle full-data/segunda
escala para fortalecer o resultado.

**Transferencia possivel:** usar C59 como modelo de sintese curta para futuros resultados R3 parciais.

---

## 2026-05-14 — C60: Segunda escala para informacao operacional controlada de mask8

**Frente:** contadores primoriais / assinatura parcial / reproducao em segunda escala.

**Nivel de rigor:** R2 forte como teste isolado. Fortalece o R3 parcial restrito de C58, mas ainda
nao estabelece resultado full-data, assintotico ou geral.

**Hipotese:** se a informacao operacional controlada de `mask8` nao for peculiar da escala `N=300M`,
entao em `N=200M`, `alpha=0.70`, a assinatura real deve continuar vencendo os controles negativos
globais e pareados por `spoke`, com `B_excesso > 0` e `B_excesso/q_count > 0`.

**Implementacao/Teste:** criado e executado `codigos/c60_c57_segunda_escala_200m.py`, reutilizando
o protocolo C57 aplicado em C53, mas em `N=200M`.

Parametros:

- `N=200M`;
- `alpha=0.70`, `Q=9899`, `q_count=1217`;
- `lambda=20`;
- janelas de teste `10..19`;
- horizontes `5` e `10`;
- amostra de `30000` gaps por janela, total `600000`;
- controles: shuffle global e shuffle pareado por `spoke`;
- `20` seeds por controle.

**Arquivos:**

- `codigos/c60_c57_segunda_escala_200m.py`
- `resultados/c60_c57_segunda_escala_200m_2026-05-14.json`
- `resultados/c60_c57_segunda_escala_200m_2026-05-14.md`

**Resultado:** `C60_C57_SEGUNDA_ESCALA_200M_OK`.

Checks:

| Check | Status |
|---|---|
| `pi(200M) = 11078937` | passou |
| 20 seeds | passou |
| janelas de teste amostradas e nao vazias | passou |
| real vence maximo do shuffle global nos dois horizontes | passou |
| real vence maximo do shuffle por `spoke` nos dois horizontes | passou |
| `B_excesso > 0` nos dois horizontes | passou |
| `B_excesso/q_count > 0` nos dois horizontes | passou |
| `H_massa` e `H_residuo` presentes | passou |

Metricas C57:

| horizonte | `B_raw` | `B_ctrl` | `B_excesso` | `B_excesso/q` |
|---:|---:|---:|---:|---:|
| 5 | 1.489941 | -0.120697 | 1.610638 | 0.001323450 |
| 10 | 1.531822 | -0.080065 | 1.611887 | 0.001324476 |

Decomposicao de horizonte:

| componente | valor | parcela |
|---|---:|---:|
| `H_real` | 0.042451 | 100.00% |
| `H_massa` | 0.041202 | 97.06% |
| `H_residuo` | 0.001249 | 2.94% |

Comparacao com `N=300M`, `alpha=0.70`:

| escala | q_count | `B_excesso` h5 | `B_excesso/q` h5 | `B_excesso` h10 | `B_excesso/q` h10 | massa |
|---:|---:|---:|---:|---:|---:|---:|
| 200M | 1217 | 1.610638 | 0.001323450 | 1.611887 | 0.001324476 | 97.06% |
| 300M | 1449 | 1.580180 | 0.001090531 | 1.582122 | 0.001091871 | 95.67% |

**Status:** 🔁 Promissor forte; fortalece reproducao.

**Motivo:** o sinal controlado de `mask8` se reproduziu em segunda escala, com ground truth,
20 seeds, controles negativos vencidos e `B_excesso/q` positivo. A leitura sobre horizonte tambem
se manteve: a vantagem do horizonte `10` e majoritariamente massa estatistica.

**Deve repetir?** Sim, se o objetivo for fortalecer ainda mais: repetir em `alpha=0.675` na segunda
escala ou executar full-data quando o ambiente permitir.

**Proximo passo:** C61 pode auditar C50+C53+C58+C60 para atualizar formalmente o escopo do R3 parcial
incluindo reproducao em segunda escala. Alternativa: preparar ambiente vetorizado/compilado para
controle full-data.

**Transferencia possivel:** usar o desenho C60 para testar outras assinaturas candidatas em segunda
escala antes de qualquer promocao de status.

---

## 2026-05-14 — C61: Consolidado atual da pesquisa de coordenadas primoriais

**Frente:** contadores primoriais / coordenadas primoriais / sintese e planejamento.

**Nivel de rigor:** R3 parcial restrito fortalecido para a afirmacao operacional sobre `mask8`;
nao R3 geral.

**Hipotese:** apos C58 e C60, o estado correto da pesquisa deve ser atualizado: a frente ja possui
um resultado R3 parcial restrito sobre `mask8`, fortalecido por segunda escala, mas ainda sem
controle full-data ou afirmacao assintotica.

**Implementacao/Teste:** criado e executado `codigos/c61_consolidado_pesquisa_atual.py`, lendo os
JSONs C50, C53, C56, C57, C58 e C60. Criado documento consolidado com objetivo central, descobertas,
evidencia numerica, Red Team, limitacoes e rota recomendada.

**Arquivos:**

- `codigos/c61_consolidado_pesquisa_atual.py`
- `resultados/c61_consolidado_pesquisa_atual_2026-05-14.json`
- `resultados/c61_consolidado_pesquisa_atual_2026-05-14.md`

**Resultado:** `C61_CONSOLIDADO_PESQUISA_ATUAL_OK`.

Checks:

| Check | Status |
|---|---|
| C50 controle negativo OK | passou |
| C53 alpha 0.70 OK | passou |
| C56 metrica validada | passou |
| C57 protocolo validado | passou |
| C58 R3 parcial promovido | passou |
| C60 segunda escala OK | passou |
| todo `B_excesso` positivo | passou |
| todo `B_excesso/q` positivo | passou |
| todos vencem controle maximo | passou |
| full-data ausente | verdadeiro |

**Afirmacao consolidada:**

```txt
mask8 tem informacao operacional controlada positiva em N=300M para alpha=0.675 e alpha=0.70,
e reproduz o sinal em segunda escala N=200M para alpha=0.70, sempre no desenho amostrado com
20 seeds e controle pareado por spoke.
```

**Status:** ✅ Consolidado criado.

**Motivo:** C61 atualiza C52 com as descobertas novas: C58 promoveu R3 parcial restrito e C60
adicionou segunda escala. O documento tambem rebaixa explicitamente a fronteira `5` vs `10` para
parametro operacional e reafirma `B_excesso` como nucleo informacional.

**Deve repetir?** Nao como consolidado; deve ser atualizado apos C62/C63 ou full-data.

**Proximo passo:** C62 repetir segunda escala em `alpha=0.675`; depois C63 auditar formalmente o
R3 parcial com segunda escala.

**Transferencia possivel:** usar o formato C61 como modelo de consolidado para outras frentes antes
de promover resultados.

---

## 2026-05-14 — C62: Segunda escala em alpha 0.675 para mask8

**Frente:** contadores primoriais / assinatura parcial / reproducao em segunda escala.

**Nivel de rigor:** R2 forte como teste isolado. Fortalece o R3 parcial restrito ao espelhar em
`N=200M` a dupla de alphas usada em C58 para `N=300M`.

**Hipotese:** se a informacao operacional controlada de `mask8` for estavel em segunda escala, entao
em `N=200M`, `alpha=0.675`, a assinatura real deve vencer os controles negativos globais e pareados
por `spoke`, com `B_excesso > 0` e `B_excesso/q_count > 0`.

**Implementacao/Teste:** criado e executado `codigos/c62_c57_segunda_escala_alpha0675_200m.py`,
repetindo o desenho de C60, mudando apenas `alpha=0.70` para `alpha=0.675`.

Parametros:

- `N=200M`;
- `alpha=0.675`, `Q=9546`, `q_count=1178`;
- `lambda=20`;
- janelas de teste `10..19`;
- horizontes `5` e `10`;
- amostra de `30000` gaps por janela, total `600000`;
- controles: shuffle global e shuffle pareado por `spoke`;
- `20` seeds por controle.

**Arquivos:**

- `codigos/c62_c57_segunda_escala_alpha0675_200m.py`
- `resultados/c62_c57_segunda_escala_alpha0675_200m_2026-05-14.json`
- `resultados/c62_c57_segunda_escala_alpha0675_200m_2026-05-14.md`

**Resultado:** `C62_C57_SEGUNDA_ESCALA_ALPHA0675_200M_OK`.

Checks:

| Check | Status |
|---|---|
| `pi(200M) = 11078937` | passou |
| 20 seeds | passou |
| janelas de teste amostradas e nao vazias | passou |
| real vence maximo do shuffle global nos dois horizontes | passou |
| real vence maximo do shuffle por `spoke` nos dois horizontes | passou |
| `B_excesso > 0` nos dois horizontes | passou |
| `B_excesso/q_count > 0` nos dois horizontes | passou |
| `H_massa` e `H_residuo` presentes | passou |

Metricas C57:

| horizonte | `B_raw` | `B_ctrl` | `B_excesso` | `B_excesso/q` |
|---:|---:|---:|---:|---:|
| 5 | 1.471965 | -0.121054 | 1.593019 | 0.001352308 |
| 10 | 1.512808 | -0.080263 | 1.593070 | 0.001352352 |

Decomposicao de horizonte:

| componente | valor | parcela |
|---|---:|---:|
| `H_real` | 0.041413 | 100.00% |
| `H_massa` | 0.041362 | 99.88% |
| `H_residuo` | 0.000051 | 0.12% |

Comparacao em `N=200M`:

| alpha | q_count | `B_excesso` h5 | `B_excesso/q` h5 | `B_excesso` h10 | `B_excesso/q` h10 | massa |
|---:|---:|---:|---:|---:|---:|---:|
| 0.675 | 1178 | 1.593019 | 0.001352308 | 1.593070 | 0.001352352 | 99.88% |
| 0.70 | 1217 | 1.610638 | 0.001323450 | 1.611887 | 0.001324476 | 97.06% |

**Status:** 🔁 Promissor forte; fortalece reproducao em duas escalas.

**Motivo:** C62 fecha a simetria proposta: agora ha `alpha=0.675` e `alpha=0.70` em `N=300M`, e
tambem `alpha=0.675` e `alpha=0.70` em `N=200M`. Em todos os casos, `mask8` tem `B_excesso > 0`,
`B_excesso/q > 0` e vence o controle pareado por `spoke`.

**Deve repetir?** Nao como C62; o proximo passo e auditoria C63. Repetir apenas se for testar outro
recorte temporal ou full-data.

**Proximo passo:** C63 auditar formalmente C50+C53+C58+C60+C62 para atualizar o escopo do R3 parcial
para "dois alphas e duas escalas".

**Transferencia possivel:** usar esse desenho espelhado para exigir duas escalas de qualquer nova
assinatura antes de promocao.

---

## 2026-05-14 — C63: Auditoria R3 parcial para dois alphas e duas escalas

**Frente:** contadores primoriais / assinatura parcial / auditoria de promocao.

**Nivel de rigor:** R3 parcial restrito fortalecido para a afirmacao auditada. Nao e R3 geral.

**Hipotese:** C50+C53+C60+C62, apoiados por C56/C57, sustentam a afirmacao restrita "`mask8` tem
informacao operacional controlada positiva em dois alphas e duas escalas".

**Implementacao/Teste:** criado e executado `codigos/c63_auditoria_r3_duas_escalas.py`, lendo C50,
C53, C60, C62, C56 e C57.

**Arquivos:**

- `codigos/c63_auditoria_r3_duas_escalas.py`
- `resultados/c63_auditoria_r3_duas_escalas_2026-05-14.json`
- `resultados/c63_auditoria_r3_duas_escalas_2026-05-14.md`

**Resultado:** `C63_PROMOVER_R3_PARCIAL_DUAS_ESCALAS`.

Checks de promocao:

| Check | Status |
|---|---|
| duas escalas distintas | passou |
| dois alphas distintos | passou |
| quatro celulas escala-alpha | passou |
| horizontes 5 e 10 em todas as celulas | passou |
| ground truth passou em todos os testes | passou |
| 20 seeds em todos os testes | passou |
| controle pareado vencido em todos os casos | passou |
| `B_excesso > 0` em todos os casos | passou |
| `B_excesso/q > 0` em todos os casos | passou |
| decomposicao de massa presente | passou |
| horizonte majoritariamente massa em todos os casos | passou |
| metrica C56 validada | passou |
| protocolo C57 validado | passou |

Resultado auditado:

| escala | alpha | horizonte | q_count | `B_excesso` | `B_excesso/q` | vence controle maximo |
|---:|---:|---:|---:|---:|---:|---|
| 200M | 0.675 | 5 | 1178 | 1.593019 | 0.001352308 | sim |
| 200M | 0.675 | 10 | 1178 | 1.593070 | 0.001352352 | sim |
| 200M | 0.70 | 5 | 1217 | 1.610638 | 0.001323450 | sim |
| 200M | 0.70 | 10 | 1217 | 1.611887 | 0.001324476 | sim |
| 300M | 0.675 | 5 | 1400 | 1.563403 | 0.001116717 | sim |
| 300M | 0.675 | 10 | 1400 | 1.565478 | 0.001118199 | sim |
| 300M | 0.70 | 5 | 1449 | 1.580180 | 0.001090531 | sim |
| 300M | 0.70 | 10 | 1449 | 1.582122 | 0.001091871 | sim |

**Afirmacao promovida:**

```txt
Em N=200M e N=300M, para classes locais de gaps e no desenho amostrado com 20 seeds,
mask8 apresenta B_excesso>0 e B_excesso/q>0 em alpha=0.675 e alpha=0.70,
vencendo controles negativos globais e pareados por spoke nos horizontes 5 e 10.
```

**Afirmacoes nao promovidas:** lei geral dos gaps, resultado full-data, resultado assintotico,
causalidade estrutural forte, vantagem estrutural do horizonte `10`, previsao deterministica de
primos, originalidade matematica sem verificacao externa.

**Status:** ✅ Promover para R3 parcial restrito fortalecido.

**Motivo:** todos os criterios de C57 foram satisfeitos nas quatro celulas escala-alpha, com ground
truth, 20 seeds, controle pareado vencido, `B_excesso/q` positivo e decomposicao de massa. O escopo
permanece restrito porque a avaliacao supervisionada e amostrada e nao ha controle full-data.

**Deve repetir?** Nao para o mesmo escopo. A proxima repeticao deve ser controle mais forte, escala
maior ou full-data.

**Proximo passo:** C64 deve buscar controle negativo mais forte preservando marginais locais
adicionais ou viabilizar full-data.

**Transferencia possivel:** usar C63 como regra para promover novas assinaturas: exigir pelo menos
dois alphas e duas escalas antes de chamar R3 parcial fortalecido.

---

## 2026-05-14 — C64: Controle negativo local preservando `mask8 | janela, spoke`

**Frente:** contadores primoriais / assinatura parcial / Red Team estatistico.

**Nivel de rigor:** R3 parcial restrito fortalecido contra controle local amostrado. Nao e full-data
e nao e R3 geral.

**Hipotese:** se o ganho de `mask8` for explicado apenas por marginais locais de janela e `spoke`,
entao um controle que preserve `mask8 | janela, spoke` deve reproduzir o ganho da assinatura real. Se
o sinal for mais forte, `mask8` real deve continuar vencendo esse controle com `B_excesso > 0` e
`B_excesso/q > 0`.

**Implementacao/Teste:** criado e executado `codigos/c64_controle_local_window_spoke.py`, avaliando
as quatro celulas de C63 com o novo controle `shuffle_by_window_spoke`.

Controle:

```txt
shuffle_by_window_spoke:
embaralha mask8 dentro de cada grupo (janela, spoke),
preservando mask8 | janela, spoke.
```

Parametros:

- escalas: `N=200M`, `N=300M`;
- alphas: `0.675`, `0.70`;
- horizontes `5` e `10`;
- `20` seeds;
- amostra de `30000` gaps por janela;
- baseline `spoke_only`;
- assinatura `mask8`.

**Arquivos:**

- `codigos/c64_controle_local_window_spoke.py`
- `resultados/c64_controle_local_window_spoke_2026-05-14.json`
- `resultados/c64_controle_local_window_spoke_2026-05-14.md`

**Resultado:** `C64_CONTROLE_LOCAL_WINDOW_SPOKE_OK`.

Checks:

| Check | Status |
|---|---|
| quatro celulas escala-alpha presentes | passou |
| todas as celulas OK | passou |
| ground truth passou em todas as escalas | passou |
| 20 seeds em todas as celulas | passou |
| real vence maximo do controle local | passou |
| `B_excesso > 0` em todas as celulas | passou |
| `B_excesso/q > 0` em todas as celulas | passou |

Resultado auditado contra controle local:

| escala | alpha | horizonte | q_count | `B_excesso_local` | `B_excesso/q` | vence controle maximo |
|---:|---:|---:|---:|---:|---:|---|
| 200M | 0.675 | 5 | 1178 | 1.591903 | 0.001351361 | sim |
| 200M | 0.675 | 10 | 1178 | 1.591888 | 0.001351348 | sim |
| 200M | 0.70 | 5 | 1217 | 1.609078 | 0.001322167 | sim |
| 200M | 0.70 | 10 | 1217 | 1.610235 | 0.001323118 | sim |
| 300M | 0.675 | 5 | 1400 | 1.562312 | 0.001115937 | sim |
| 300M | 0.675 | 10 | 1400 | 1.564750 | 0.001117678 | sim |
| 300M | 0.70 | 5 | 1449 | 1.578654 | 0.001089478 | sim |
| 300M | 0.70 | 10 | 1449 | 1.581047 | 0.001091130 | sim |

Decomposicao de horizonte:

| escala | alpha | `H_real` | `H_massa_local` | `H_residuo` | massa |
|---:|---:|---:|---:|---:|---:|
| 200M | 0.675 | 0.041413 | 0.041427 | -0.000015 | 100.04% |
| 200M | 0.70 | 0.042451 | 0.041294 | 0.001157 | 97.27% |
| 300M | 0.675 | 0.045089 | 0.042651 | 0.002438 | 94.59% |
| 300M | 0.70 | 0.044814 | 0.042421 | 0.002393 | 94.66% |

**Status:** ✅ Controle local vencido.

**Motivo:** o sinal de `mask8` sobreviveu a um controle mais forte que preserva a marginal local
`mask8 | janela, spoke`. Isso reduz a explicacao alternativa de que o resultado era apenas marginal
temporal/local. A vantagem do horizonte `10` continua sendo majoritariamente massa estatistica.

**Deve repetir?** Sim apenas se houver full-data, controle ainda mais fino ou escala maior. Nao e
necessario repetir o mesmo controle nas mesmas celulas.

**Proximo passo:** atualizar C63/C61/C59 para incorporar C64 como Red Team vencido, ou tentar
viabilizar full-data.

**Transferencia possivel:** o controle `shuffle_by_window_spoke` deve virar controle padrao para
futuras assinaturas quando houver janelas temporais.

---

## 2026-05-14 — C65: Prototipo full-data agregado em N=200M

**Frente:** contadores primoriais / assinatura parcial / viabilizacao full-data.

**Nivel de rigor:** R2 tecnico para viabilidade full-data agregada. Nao promove R3 geral porque o
controle aleatorio full-data com 20 seeds ainda nao foi implementado.

**Hipotese:** se o bloqueio full-data era principalmente computacional, entao uma representacao
agregada por `janela x estado x classe_de_gap` deve permitir avaliar todos os gaps de `N=200M` em
Python puro, sem `numpy` ou compilador.

**Implementacao/Teste:** criado e executado `codigos/c65_full_data_agregado_200m.py`, avaliando
todos os gaps de `N=200M` para `alpha=0.675` e `alpha=0.70`, sem amostragem por janela. O controle
usado foi deterministico esperado preservando `mask8 | janela, spoke`.

Parametros:

- `N=200M`;
- `pi(200M)=11078937`;
- gaps usados: `11078926`;
- alphas: `0.675`, `0.70`;
- horizontes `5` e `10`;
- janelas de teste `10..19`;
- baseline `spoke_only`;
- assinatura `mask8`;
- controle esperado local `mask8 | janela, spoke`;
- amostragem: nenhuma.

**Arquivos:**

- `codigos/c65_full_data_agregado_200m.py`
- `resultados/c65_full_data_agregado_200m_2026-05-14.json`
- `resultados/c65_full_data_agregado_200m_2026-05-14.md`

**Resultado:** `C65_FULL_DATA_AGREGADO_200M_OK`.

Checks:

| Check | Status |
|---|---|
| `pi(200M)=11078937` | passou |
| dois alphas presentes | passou |
| todos resultados por alpha OK | passou |
| full-data usado | passou |
| `B_excesso` esperado positivo | passou |

Resultado principal:

| alpha | horizonte | q_count | `B_raw` | `B_ctrl_esperado` | `B_excesso_esperado` | `B_excesso/q` |
|---:|---:|---:|---:|---:|---:|---:|
| 0.675 | 5 | 1178 | 1.576542 | -0.004128 | 1.580670 | 0.001341825 |
| 0.675 | 10 | 1178 | 1.571111 | -0.002060 | 1.573171 | 0.001335459 |
| 0.70 | 5 | 1217 | 1.594074 | -0.004105 | 1.598179 | 0.001313212 |
| 0.70 | 10 | 1217 | 1.589557 | -0.002040 | 1.591597 | 0.001307803 |

Observacao de horizonte:

| alpha | `H_real=L5-L10` | leitura |
|---:|---:|---|
| 0.675 | -0.006329 | horizonte 10 pior |
| 0.70 | -0.005415 | horizonte 10 pior |

**Status:** 🔁 Viabilidade full-data parcialmente desbloqueada.

**Motivo:** C65 demonstrou que a avaliacao full-data real em `N=200M` e viavel em Python puro por
agregacao, removendo o bloqueio computacional principal. O sinal `B_excesso` tambem permaneceu
positivo contra controle esperado local. Contudo, o controle esperado nao substitui ainda o controle
aleatorio full-data com 20 seeds exigido por C57.

**Deve repetir?** Sim, como C66: implementar controle aleatorio full-data por agregados ou auditar a
proximidade entre controle esperado e seeds em escala menor.

**Proximo passo:** C66 implementar controle aleatorio agregado por seeds, ou escalar o agregador para
`N=300M` antes de adicionar seeds.

**Transferencia possivel:** a tecnica de agregacao `janela x estado x classe` pode virar base para
full-data de outras assinaturas sem depender de `numpy`/compilador.

---

## 2026-05-14 — C66: Auditoria do controle esperado contra seeds full-data agregadas

**Frente:** contadores primoriais / assinatura parcial / full-data agregado / Red Team.

**Nivel de rigor:** R2 tecnico. Implementa controle aleatorio full-data por agregados em escala
menor (`N=50M`) e audita a proximidade do controle esperado usado em C65.

**Hipotese:** se o controle esperado local de C65 for uma boa aproximacao operacional do controle
aleatorio, entao `B_excesso` calculado pelo controle esperado deve ficar proximo da media das 20
seeds aleatorias que preservam margens exatas por `(janela, spoke)`.

**Implementacao/Teste:** criado e executado
`codigos/c66_auditar_controle_esperado_vs_seeds_50m.py`.

Parametros:

- `N=50M`;
- `pi(50M)=3001134`;
- gaps usados: `3001123`;
- 20 janelas de `2.5M`;
- alphas: `0.675`, `0.70`;
- horizontes `5` e `10`;
- 20 seeds;
- amostragem: nenhuma;
- controle aleatorio agregado preservando margens exatas por `(janela, spoke)`.

**Arquivos:**

- `codigos/c66_auditar_controle_esperado_vs_seeds_50m.py`
- `resultados/c66_auditar_controle_esperado_vs_seeds_50m_2026-05-14.json`
- `resultados/c66_auditar_controle_esperado_vs_seeds_50m_2026-05-14.md`

**Resultado:** `C66_INCONCLUSIVO`.

Checks:

| Check | Status |
|---|---|
| `pi(50M)=3001134` | passou |
| dois alphas presentes | passou |
| `B_excesso_random > 0` em todos os horizontes | passou |
| controle esperado proximo da media random | falhou |

Resultado principal:

| alpha | horizonte | `B_excesso_esperado` | `B_excesso_random_mean` | std | min | max | diferenca |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 0.675 | 5 | 1.577108 | 1.605878 | 0.000266 | 1.605489 | 1.606350 | -0.028769 |
| 0.675 | 10 | 1.574675 | 1.593809 | 0.000202 | 1.593416 | 1.594164 | -0.019134 |
| 0.70 | 5 | 1.595730 | 1.624261 | 0.000282 | 1.623768 | 1.624776 | -0.028532 |
| 0.70 | 10 | 1.594352 | 1.613167 | 0.000243 | 1.612792 | 1.613666 | -0.018816 |

**Status:** ⚠️ Inconclusivo para proximidade; positivo para viabilidade do controle aleatorio.

**Motivo:** C66 mostrou que o controle aleatorio full-data por agregados e tecnicamente viavel e que
`B_excesso_random` permanece positivo em todos os casos de `N=50M`. Porem, o controle esperado de C65
ficou sistematicamente abaixo da media das seeds e falhou no limiar de proximidade de `0.02` bits em
parte dos casos. Portanto, o controle esperado nao deve substituir automaticamente 20 seeds.

**Deve repetir?** Sim, como C67 em `N=200M`, pelo menos primeiro em `alpha=0.675`, usando o controle
aleatorio agregado por seeds.

**Proximo passo:** C67 aplicar controle aleatorio agregado em `N=200M`, com um alpha inicial para
testar custo e estabilidade.

**Transferencia possivel:** o algoritmo de randomizacao agregada por margens exatas pode ser usado
para full-data de outras assinaturas e controles locais.

---

## 2026-05-14 — C67: Controle aleatorio full-data agregado em N=200M alpha 0.675

**Frente:** contadores primoriais / assinatura parcial / full-data agregado.

**Nivel de rigor:** R2 forte tecnico para uma celula full-data (`N=200M`, `alpha=0.675`) com
20 seeds. Ainda nao promove R3 geral.

**Hipotese:** se o sinal de `mask8` sobreviver ao controle aleatorio full-data agregado, entao as
20 seeds devem manter `B_excesso_random > 0` nos horizontes `5` e `10`.

**Implementacao/Teste:** criado e executado
`codigos/c67_controle_aleatorio_agregado_200m_alpha0675.py`, reaproveitando o motor agregado de C66
com parametros de `N=200M`.

Parametros:

- `N=200M`;
- `pi(200M)=11078937`;
- gaps usados: `11078926`;
- `alpha=0.675`, `Q=9546`, `q_count=1178`;
- 20 janelas de `10M`;
- horizontes `5` e `10`;
- 20 seeds;
- amostragem: nenhuma;
- controle aleatorio agregado preservando margens exatas por `(janela, spoke)`.

**Arquivos:**

- `codigos/c67_controle_aleatorio_agregado_200m_alpha0675.py`
- `resultados/c67_controle_aleatorio_agregado_200m_alpha0675_2026-05-14.json`
- `resultados/c67_controle_aleatorio_agregado_200m_alpha0675_2026-05-14.md`

**Resultado:** `C67_CONTROLE_ALEATORIO_AGREGADO_200M_ALPHA0675_OK`.

Checks:

| Check | Status |
|---|---|
| `pi(200M)=11078937` | passou |
| alpha `0.675` | passou |
| full-data usado | passou |
| 20 seeds | passou |
| `B_excesso_random > 0` nos dois horizontes | passou |
| real vence maximo das seeds nos dois horizontes | passou |

Resultado principal:

| horizonte | `B_excesso_esperado` | `B_excesso_random_mean` | std | min | max | `B_excesso/q` medio |
|---:|---:|---:|---:|---:|---:|---:|
| 5 | 1.580670 | 1.592599 | 0.000077 | 1.592460 | 1.592712 | 0.001351952 |
| 10 | 1.573171 | 1.580715 | 0.000058 | 1.580637 | 1.580840 | 0.001341863 |

Custo:

| etapa | segundos |
|---|---:|
| crivo | 8.60 |
| avaliacao alpha/seeds | 208.49 |
| total | 217.09 |

**Status:** ✅ Primeira celula full-data com seeds validada.

**Motivo:** C67 removeu o bloqueio operacional para `N=200M`, `alpha=0.675`: o controle aleatorio
agregado com 20 seeds e full-data e viavel em Python puro, e o sinal de `mask8` permanece positivo
com margem alta.

**Deve repetir?** Sim, para completar o bloco full-data: `N=200M`, `alpha=0.70`, depois `N=300M`
nos dois alphas.

**Proximo passo:** C68 repetir em `N=200M`, `alpha=0.70`.

**Transferencia possivel:** o wrapper C67 mostra como aplicar o motor C66 a escalas maiores sem
reescrever a avaliacao.

---

## 2026-05-14 — C68: Controle aleatorio full-data agregado em N=200M alpha 0.70

**Frente:** contadores primoriais / assinatura parcial / full-data agregado.

**Nivel de rigor:** R2 forte tecnico para uma celula full-data (`N=200M`, `alpha=0.70`) com
20 seeds. Junto com C67, completa o bloco `N=200M` para dois alphas.

**Hipotese:** o controle aleatorio full-data agregado tambem deve preservar o sinal de `mask8` em
`N=200M`, `alpha=0.70`, mantendo `B_excesso_random > 0` nos horizontes `5` e `10`.

**Implementacao/Teste:** criado e executado `codigos/c68_controle_aleatorio_agregado_200m_alpha070.py`,
repetindo C67 com `alpha=0.70`.

Parametros:

- `N=200M`;
- `pi(200M)=11078937`;
- gaps usados: `11078926`;
- `alpha=0.70`, `q_count=1217`;
- 20 janelas de `10M`;
- horizontes `5` e `10`;
- 20 seeds;
- amostragem: nenhuma;
- controle aleatorio agregado preservando margens exatas por `(janela, spoke)`.

**Arquivos:**

- `codigos/c68_controle_aleatorio_agregado_200m_alpha070.py`
- `resultados/c68_controle_aleatorio_agregado_200m_alpha070_2026-05-14.json`
- `resultados/c68_controle_aleatorio_agregado_200m_alpha070_2026-05-14.md`

**Resultado:** `C68_CONTROLE_ALEATORIO_AGREGADO_200M_ALPHA070_OK`.

Checks:

| Check | Status |
|---|---|
| `pi(200M)=11078937` | passou |
| alpha `0.70` | passou |
| full-data usado | passou |
| 20 seeds | passou |
| `B_excesso_random > 0` nos dois horizontes | passou |
| real vence maximo das seeds nos dois horizontes | passou |

Resultado principal:

| horizonte | `B_excesso_esperado` | `B_excesso_random_mean` | std | min | max | `B_excesso/q` medio |
|---:|---:|---:|---:|---:|---:|---:|
| 5 | 1.598179 | 1.610055 | 0.000089 | 1.609858 | 1.610255 | 0.001322970 |
| 10 | 1.591597 | 1.599070 | 0.000081 | 1.598953 | 1.599301 | 0.001313944 |

Custo:

| etapa | segundos |
|---|---:|
| crivo | 8.52 |
| avaliacao alpha/seeds | 209.02 |
| total | 217.54 |

Comparacao com C67:

| alpha | horizonte | `B_excesso_random_mean` | `B_excesso/q` medio |
|---:|---:|---:|---:|
| 0.675 | 5 | 1.592599 | 0.001351952 |
| 0.675 | 10 | 1.580715 | 0.001341863 |
| 0.70 | 5 | 1.610055 | 0.001322970 |
| 0.70 | 10 | 1.599070 | 0.001313944 |

**Status:** ✅ Bloco full-data `N=200M` completo para dois alphas.

**Motivo:** C68 confirmou que `mask8` tambem vence controle aleatorio full-data agregado em
`alpha=0.70`. Com C67+C68, a escala `N=200M` tem dois alphas, 20 seeds, full-data e controle local
por margens exatas.

**Deve repetir?** Sim, em `N=300M`, para completar a escala maior.

**Proximo passo:** C69 iniciar `N=300M`, `alpha=0.675`.

**Transferencia possivel:** o par C67/C68 serve como modelo de bloco full-data por escala.

---

## 2026-05-14 — C69: Controle aleatorio full-data agregado em N=300M alpha 0.675

**Frente:** contadores primoriais / assinatura parcial / full-data agregado.

**Nivel de rigor:** R2 forte tecnico para uma celula full-data (`N=300M`, `alpha=0.675`) com
20 seeds.

**Hipotese:** o controle aleatorio full-data agregado deve escalar para `N=300M`, mantendo
`B_excesso_random > 0` nos horizontes `5` e `10`.

**Implementacao/Teste:** criado e executado
`codigos/c69_controle_aleatorio_agregado_300m_alpha0675.py`, reaproveitando o motor C66 com parametros
de `N=300M`.

Parametros:

- `N=300M`;
- `pi(300M)=16252325`;
- gaps usados: `16252314`;
- `alpha=0.675`, `q_count=1400`;
- 30 janelas de `10M`;
- janelas de teste `20..29`;
- horizontes `5` e `10`;
- 20 seeds;
- amostragem: nenhuma;
- controle aleatorio agregado preservando margens exatas por `(janela, spoke)`.

**Arquivos:**

- `codigos/c69_controle_aleatorio_agregado_300m_alpha0675.py`
- `resultados/c69_controle_aleatorio_agregado_300m_alpha0675_2026-05-14.json`
- `resultados/c69_controle_aleatorio_agregado_300m_alpha0675_2026-05-14.md`

**Resultado:** `C69_CONTROLE_ALEATORIO_AGREGADO_300M_ALPHA0675_OK`.

Checks:

| Check | Status |
|---|---|
| `pi(300M)=16252325` | passou |
| alpha `0.675` | passou |
| full-data usado | passou |
| 20 seeds | passou |
| `B_excesso_random > 0` nos dois horizontes | passou |
| real vence maximo das seeds nos dois horizontes | passou |

Resultado principal:

| horizonte | `B_excesso_esperado` | `B_excesso_random_mean` | std | min | max | `B_excesso/q` medio |
|---:|---:|---:|---:|---:|---:|---:|
| 5 | 1.550848 | 1.563024 | 0.000091 | 1.562890 | 1.563209 | 0.001116446 |
| 10 | 1.549368 | 1.556894 | 0.000083 | 1.556736 | 1.557094 | 0.001112067 |

Custo:

| etapa | segundos |
|---|---:|
| crivo | 12.87 |
| avaliacao alpha/seeds | 263.82 |
| total | 276.69 |

**Status:** ✅ Primeira celula full-data `N=300M` validada.

**Motivo:** C69 mostrou que o controle aleatorio full-data agregado escala para `N=300M` em
`alpha=0.675`, com sinal positivo forte e custo operacional aceitavel em Python puro.

**Deve repetir?** Sim, em `N=300M`, `alpha=0.70`, para completar as quatro celulas.

**Proximo passo:** C70 executar `N=300M`, `alpha=0.70`.

**Transferencia possivel:** C69 confirma que o motor full-data agregado nao fica restrito a `N=200M`.

---

## 2026-05-14 — C70: Controle aleatorio full-data agregado em N=300M alpha 0.70

**Frente:** contadores primoriais / assinatura parcial / full-data agregado.

**Nivel de rigor:** R2 forte tecnico para uma celula full-data (`N=300M`, `alpha=0.70`) com
20 seeds. Com C67-C70, completa o bloco full-data agregado nas quatro celulas escala-alpha.

**Hipotese:** o controle aleatorio full-data agregado deve preservar o sinal de `mask8` tambem em
`N=300M`, `alpha=0.70`, fechando o bloco de dois alphas e duas escalas.

**Implementacao/Teste:** criado e executado
`codigos/c70_controle_aleatorio_agregado_300m_alpha070.py`, reaproveitando o motor C66 com parametros
de `N=300M`, `alpha=0.70`.

Parametros:

- `N=300M`;
- `pi(300M)=16252325`;
- gaps usados: `16252314`;
- `alpha=0.70`, `q_count=1449`;
- 30 janelas de `10M`;
- janelas de teste `20..29`;
- horizontes `5` e `10`;
- 20 seeds;
- amostragem: nenhuma;
- controle aleatorio agregado preservando margens exatas por `(janela, spoke)`.

**Arquivos:**

- `codigos/c70_controle_aleatorio_agregado_300m_alpha070.py`
- `resultados/c70_controle_aleatorio_agregado_300m_alpha070_2026-05-14.json`
- `resultados/c70_controle_aleatorio_agregado_300m_alpha070_2026-05-14.md`

**Resultado:** `C70_CONTROLE_ALEATORIO_AGREGADO_300M_ALPHA070_OK`.

Checks:

| Check | Status |
|---|---|
| `pi(300M)=16252325` | passou |
| alpha `0.70` | passou |
| full-data usado | passou |
| 20 seeds | passou |
| `B_excesso_random > 0` nos dois horizontes | passou |
| real vence maximo das seeds nos dois horizontes | passou |

Resultado principal:

| horizonte | `B_excesso_esperado` | `B_excesso_random_mean` | std | min | max | `B_excesso/q` medio |
|---:|---:|---:|---:|---:|---:|---:|
| 5 | 1.566094 | 1.578207 | 0.000105 | 1.577956 | 1.578358 | 0.001089170 |
| 10 | 1.563979 | 1.571438 | 0.000083 | 1.571305 | 1.571601 | 0.001084498 |

Custo:

| etapa | segundos |
|---|---:|
| crivo | 12.86 |
| avaliacao alpha/seeds | 265.56 |
| total | 278.42 |

Bloco full-data completo:

| escala | alpha | horizonte | `B_excesso_random_mean` | `B_excesso/q` medio |
|---:|---:|---:|---:|---:|
| 200M | 0.675 | 5 | 1.592599 | 0.001351952 |
| 200M | 0.675 | 10 | 1.580715 | 0.001341863 |
| 200M | 0.70 | 5 | 1.610055 | 0.001322970 |
| 200M | 0.70 | 10 | 1.599070 | 0.001313944 |
| 300M | 0.675 | 5 | 1.563024 | 0.001116446 |
| 300M | 0.675 | 10 | 1.556894 | 0.001112067 |
| 300M | 0.70 | 5 | 1.578207 | 0.001089170 |
| 300M | 0.70 | 10 | 1.571438 | 0.001084498 |

**Status:** ✅ Bloco full-data agregado completo.

**Motivo:** C70 fechou a ultima celula pendente. Agora o escopo de C63 possui controle aleatorio
full-data agregado com 20 seeds em dois alphas e duas escalas. A objecao de amostragem foi removida
para esse escopo, embora ainda nao haja resultado assintotico ou terceira escala.

**Deve repetir?** Nao nas mesmas celulas. O proximo passo e auditoria formal C71.

**Proximo passo:** C71 auditar C67-C70 e atualizar o status do R3 parcial com full-data agregado.

**Transferencia possivel:** C67-C70 definem um protocolo full-data agregado replicavel para futuras
assinaturas.

---

## 2026-05-14 — C71: Auditoria R3 parcial com controle full-data agregado

**Frente:** contadores primoriais / assinatura parcial / auditoria de promocao.

**Nivel de rigor:** R3 parcial restrito com controle full-data agregado. Nao e R3 geral.

**Hipotese:** C67-C70, apoiados por C56/C57, sustentam atualizar o R3 parcial para incluir controle
aleatorio full-data agregado em dois alphas e duas escalas.

**Implementacao/Teste:** criado e executado `codigos/c71_auditoria_r3_full_data_agregado.py`,
lendo C67, C68, C69, C70, C56 e C57.

**Arquivos:**

- `codigos/c71_auditoria_r3_full_data_agregado.py`
- `resultados/c71_auditoria_r3_full_data_agregado_2026-05-14.json`
- `resultados/c71_auditoria_r3_full_data_agregado_2026-05-14.md`

**Resultado:** `C71_PROMOVER_R3_PARCIAL_FULL_DATA_AGREGADO`.

Checks:

| Check | Status |
|---|---|
| duas escalas distintas | passou |
| dois alphas distintos | passou |
| quatro celulas escala-alpha | passou |
| horizontes 5 e 10 em todas as celulas | passou |
| ground truth passou em todos os testes | passou |
| full-data usado em todas as celulas | passou |
| 20 seeds em todas as celulas | passou |
| `B_excesso_random > 0` em todos os casos | passou |
| real vence maximo das seeds em todos os casos | passou |
| `B_excesso/q > 0` em todos os casos | passou |
| metrica C56 validada | passou |
| protocolo C57 validado | passou |

Resultado auditado:

| escala | alpha | horizonte | `B_excesso_random_mean` | std | min | max | `B_excesso/q` medio |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 200M | 0.675 | 5 | 1.592599 | 0.000077 | 1.592460 | 1.592712 | 0.001351952 |
| 200M | 0.675 | 10 | 1.580715 | 0.000058 | 1.580637 | 1.580840 | 0.001341863 |
| 200M | 0.70 | 5 | 1.610055 | 0.000089 | 1.609858 | 1.610255 | 0.001322970 |
| 200M | 0.70 | 10 | 1.599070 | 0.000081 | 1.598953 | 1.599301 | 0.001313944 |
| 300M | 0.675 | 5 | 1.563024 | 0.000091 | 1.562890 | 1.563209 | 0.001116446 |
| 300M | 0.675 | 10 | 1.556894 | 0.000083 | 1.556736 | 1.557094 | 0.001112067 |
| 300M | 0.70 | 5 | 1.578207 | 0.000105 | 1.577956 | 1.578358 | 0.001089170 |
| 300M | 0.70 | 10 | 1.571438 | 0.000083 | 1.571305 | 1.571601 | 0.001084498 |

**Afirmacao promovida:**

```txt
Em N=200M e N=300M, para classes locais de gaps, usando todos os gaps e 20 seeds de controle
aleatorio agregado que preserva margens por (janela, spoke), mask8 apresenta
B_excesso_random>0 e B_excesso/q>0 em alpha=0.675 e alpha=0.70 nos horizontes 5 e 10.
```

**Status:** Validado como R3 parcial restrito com controle full-data agregado.

**Motivo:** todas as condicoes de reproducibilidade restrita foram satisfeitas. A objecao de
amostragem foi removida dentro do escopo testado. O resultado ainda nao sustenta lei geral,
resultado assintotico, causalidade estrutural forte ou originalidade matematica sem verificacao
externa.

**Deve repetir?** Nao nas mesmas celulas.

**Proximo passo:** C72 atualizar C61/C59 com o novo status full-data agregado; depois escolher entre
terceira escala ou controle alternativo independente.

**Transferencia possivel:** usar C71 como modelo de auditoria para futuras assinaturas antes de
promover resultados restritos.

---

## 2026-05-14 — C72: Atualizacao de C61/C59 com status full-data agregado

**Frente:** contadores primoriais / assinatura parcial / sintese e rota.

**Nivel de rigor:** R3 parcial restrito com controle full-data agregado. Nao e R3 geral.

**Hipotese:** apos C71, as sinteses C59 e C61 devem ser atualizadas porque a limitacao "falta
full-data" deixou de valer dentro do escopo `N=200M/300M`, `alpha=0.675/0.70`, horizontes `5/10`.

**Implementacao/Teste:** criado e executado `codigos/c72_atualizar_sinteses_full_data.py`, usando
C71 como fonte canonica para gerar uma sintese publicavel revisada, um consolidado global revisado e
um JSON de decisao.

**Arquivos:**

- `codigos/c72_atualizar_sinteses_full_data.py`
- `resultados/c72_atualizacao_c61_c59_full_data_2026-05-14.json`
- `resultados/c72_sintese_publicavel_r3_full_data_agregado_2026-05-14.md`
- `resultados/c72_consolidado_full_data_agregado_2026-05-14.md`

**Resultado:** `C72_SINTESES_ATUALIZADAS_FULL_DATA_AGREGADO`.

Checks herdados de C71:

| Check | Status |
|---|---|
| duas escalas distintas | passou |
| dois alphas distintos | passou |
| quatro celulas escala-alpha | passou |
| horizontes 5 e 10 em todas as celulas | passou |
| ground truth passou em todos os testes | passou |
| full-data usado em todas as celulas | passou |
| 20 seeds em todas as celulas | passou |
| `B_excesso_random > 0` em todos os casos | passou |
| real vence maximo das seeds em todos os casos | passou |
| `B_excesso/q > 0` em todos os casos | passou |
| metrica C56 validada | passou |
| protocolo C57 validado | passou |

**Afirmacao atualizada:**

```txt
Em N=200M e N=300M, para classes locais de gaps, usando todos os gaps e 20 seeds de controle
aleatorio agregado que preserva margens por (janela, spoke), mask8 apresenta
B_excesso_random>0 e B_excesso/q>0 em alpha=0.675 e alpha=0.70 nos horizontes 5 e 10.
```

**Decisao de rota:** priorizar `C73` como controle alternativo independente antes de uma terceira
escala.

**Motivo:** C71 ja removeu a objecao de amostragem em duas escalas. A fragilidade dominante agora e
a dependencia do tipo de controle negativo; uma terceira escala aumenta reproducibilidade, mas testa
menos diretamente a interpretacao informacional do sinal.

**Status:** Validado como atualizacao documental e decisao de rota.

**Deve repetir?** Nao, salvo se C73 alterar o status do resultado.

**Proximo passo:** C73 definir e executar controle alternativo independente. Candidatos: buckets
`(janela, spoke, gap_prior_bin)`, modelo marginal local estratificado ou assinatura deslocada
temporalmente.

**Transferencia possivel:** usar o formato C72 para atualizar sinteses futuras sempre que uma
auditoria mudar o escopo de rigor de uma frente.

---

## 2026-05-15 — C73: Controle alternativo por gap anterior

**Frente:** contadores primoriais / assinatura parcial / controle alternativo independente.

**Nivel de rigor:** R2 forte para uma celula full-data (`N=200M`, `alpha=0.675`). Nao promove R3
geral nem altera sozinho o escopo global de C71/C72.

**Hipotese:** se a informacao operacional de `mask8` nao for apenas efeito de marginais locais
simples, entao o sinal deve sobreviver a um controle que preserva `(janela, spoke, gap_prior_bin)` e
embaralha a associacao entre `mask8` e a classe do gap atual dentro desses buckets.

**Implementacao/Teste:** criado e executado
`codigos/c73_controle_prior_gap_bin_200m_alpha0675.py`.

Parametros:

- `N=200M`;
- `pi(200M)=11078937`;
- gaps full-data: `11078926`;
- `alpha=0.675`;
- `q_count=1178`;
- janelas de teste `10..19`;
- horizontes `5` e `10`;
- 20 seeds;
- controle: shuffle agregado full-data por `(janela, spoke, gap_prior_bin)`.

**Arquivos:**

- `codigos/c73_controle_prior_gap_bin_200m_alpha0675.py`
- `resultados/c73_controle_prior_gap_bin_200m_alpha0675_2026-05-15.json`
- `resultados/c73_controle_prior_gap_bin_200m_alpha0675_2026-05-15.md`

**Resultado:** `C73_CONTROLE_PRIOR_GAP_BIN_200M_ALPHA0675_OK`.

Resultado principal:

| horizonte | `B_excesso_mean` | std | min | max | `B_excesso/q` medio | real vence max seed |
|---:|---:|---:|---:|---:|---:|---|
| 5 | 1.591138 | 0.000091 | 1.591006 | 1.591295 | 0.001350711 | sim |
| 10 | 1.579236 | 0.000073 | 1.579062 | 1.579428 | 0.001340608 | sim |

Checks:

| Check | Status |
|---|---|
| `pi_200m_reference_ok` | passou |
| `alpha_is_0675` | passou |
| full-data usado | passou |
| 20 seeds | passou |
| bins de gap anterior usados | passou |
| `B_excesso > 0` nos dois horizontes | passou |
| real vence maximo das seeds nos dois horizontes | passou |
| `B_excesso/q > 0` nos dois horizontes | passou |

**Status:** Funcionou como controle alternativo em uma celula.

**Motivo:** o controle preserva mais informacao local que C71, incluindo uma discretizacao do gap
anterior por janela e spoke. Mesmo assim, `mask8` manteve `B_excesso` positivo e venceu o maximo das
20 seeds nos dois horizontes.

**Deve repetir?** Sim, em pelo menos uma segunda celula auditada por C71 antes de atualizar o escopo
global. Preferencia: `N=300M`, `alpha=0.675`.

**Proximo passo:** C74 repetir o controle C73 em `N=300M`, `alpha=0.675`; alternativamente, executar
controle por assinatura deslocada temporalmente se a prioridade for atacar outro mecanismo.

**Transferencia possivel:** o desenho `(janela, spoke, gap_prior_bin)` pode virar controle padrao
para futuras assinaturas quando houver suspeita de memoria local simples nos gaps.

---

## 2026-05-15 — C74: Repeticao do controle por gap anterior em N=300M alpha 0.675

**Frente:** contadores primoriais / assinatura parcial / controle alternativo independente.

**Nivel de rigor:** R2 forte para segunda celula full-data do controle `(janela, spoke,
gap_prior_bin)`. Com C73, sustenta auditoria curta de escopo reforcado, mas ainda nao R3 geral.

**Hipotese:** o sinal positivo de `mask8` contra o controle por gap anterior deve reproduzir em uma
segunda escala (`N=300M`) no mesmo `alpha=0.675`, se nao for apenas artefato local de `N=200M`.

**Implementacao/Teste:** criado e executado
`codigos/c74_controle_prior_gap_bin_300m_alpha0675.py`, reaproveitando o motor C73 com parametros de
`N=300M`, janelas de teste `20..29` e 20 seeds.

Parametros:

- `N=300M`;
- `pi(300M)=16252325`;
- gaps full-data: `16252314`;
- `alpha=0.675`;
- `q_count=1400`;
- janelas de teste `20..29`;
- horizontes `5` e `10`;
- 20 seeds;
- controle: shuffle agregado full-data por `(janela, spoke, gap_prior_bin)`.

**Arquivos:**

- `codigos/c74_controle_prior_gap_bin_300m_alpha0675.py`
- `resultados/c74_controle_prior_gap_bin_300m_alpha0675_2026-05-15.json`
- `resultados/c74_controle_prior_gap_bin_300m_alpha0675_2026-05-15.md`

**Resultado:** `C74_CONTROLE_PRIOR_GAP_BIN_300M_ALPHA0675_OK`.

Resultado principal:

| horizonte | `B_excesso_mean` | std | min | max | `B_excesso/q` medio | real vence max seed |
|---:|---:|---:|---:|---:|---:|---|
| 5 | 1.561656 | 0.000102 | 1.561471 | 1.561845 | 0.001115469 | sim |
| 10 | 1.555499 | 0.000071 | 1.555302 | 1.555621 | 0.001111071 | sim |

Comparacao C73+C74:

| teste | escala | alpha | horizonte | `B_excesso_mean` | `B_excesso/q` medio |
|---|---:|---:|---:|---:|---:|
| C73 | 200M | 0.675 | 5 | 1.591138 | 0.001350711 |
| C73 | 200M | 0.675 | 10 | 1.579236 | 0.001340608 |
| C74 | 300M | 0.675 | 5 | 1.561656 | 0.001115469 |
| C74 | 300M | 0.675 | 10 | 1.555499 | 0.001111071 |

Checks:

| Check | Status |
|---|---|
| `pi_reference_ok` | passou |
| `alpha_expected_ok` | passou |
| full-data usado | passou |
| 20 seeds | passou |
| bins de gap anterior usados | passou |
| `B_excesso > 0` nos dois horizontes | passou |
| real vence maximo das seeds nos dois horizontes | passou |
| `B_excesso/q > 0` nos dois horizontes | passou |

**Status:** Funcionou como segunda celula do controle alternativo.

**Motivo:** o resultado de C73 reproduziu em `N=300M`. Isso enfraquece a explicacao alternativa de
que o sinal de `mask8` seja apenas uma mistura local simples de janela, spoke e memoria grosseira do
gap anterior.

**Deve repetir?** Nao imediatamente no mesmo `alpha`. O proximo passo e auditoria curta do escopo
reforcado; depois decidir entre `alpha=0.70` e assinatura deslocada temporalmente.

**Proximo passo:** C75 auditar formalmente C73+C74 como reforco do R3 parcial restrito com controle
alternativo `(janela, spoke, gap_prior_bin)`.

**Transferencia possivel:** usar C73/C74 como controle negativo local padrao antes de promover
futuras assinaturas parciais.
