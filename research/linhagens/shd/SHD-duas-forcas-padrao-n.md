---
id: SHD-duas-forcas-padrao-n
tipo_documento: formal.modelo_teorico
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
> - **origem legada:** `obsidian/brain/shared/teorias/duas_forcas_padrao_N.md`
> - **digest da origem:** `99a0fdaa2a4b4060…`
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
> - **verificação pendente:** corpo cita 8 artefatos distintos — provável documento de índice/agregação, não claim único; releitura por seção é necessária antes de classificar sub-afirmações

---
# As Duas Forças e o Padrão de N

> **Guilherme Farias Lima** — Universidade Federal do Pará
> Documento de descobertas — 2026-04-29
> Scripts: [verificacoes_js/](../../verificacoes_js/)

---

## Resumo

A série harmônica $H(N) = \sum_{k=1}^{N} 1/k$ atinge o valor de cada primo $p$ num inteiro $N$ específico. Este documento formaliza:

1. A fórmula exata $N = \lfloor e^{p-\gamma} + 1/2 \rfloor$ (Hickerson–Cloitre)
2. A decomposição de $N$ via fórmulas da Árvore Primorial (Tabela 3)
3. A identificação de **duas forças** — geração (+) e eliminação (−) — cuja competição produz os primos
4. A conexão entre essas forças e o Binômio Primorial

---

## 1. A Harmônica e os Primos: Fatos Confirmados

### 1.1. Fórmula de Hickerson (conjectura, verificada exata)

$$\boxed{N = \left\lfloor e^{p - \gamma} + \frac{1}{2} \right\rfloor}$$

onde $\gamma = 0.57721\ldots$ é a constante de Euler-Mascheroni.

| $p$ | $N$ (real) | Hickerson | Erro |
|-----|-----------|-----------|------|
| 2 | 4 | 4 | 0 |
| 3 | 11 | 11 | 0 |
| 5 | 83 | 83 | 0 |
| 7 | 616 | 616 | 0 |
| 11 | 33 617 | 33 617 | 0 |
| 13 | 248 397 | 248 397 | 0 |
| 17 | 13 562 027 | 13 562 027 | 0 |
| 19 | 100 210 581 | 100 210 581 | 0 |

> **Erro = 0 para todos os primos testados** até $p = 47$ (usando dados OEIS A004080).

Referência: [A004080_numeros_harmonicos.md](../../referencias/A004080_numeros_harmonicos.md)

### 1.2. Saltos entre N consecutivos

$$\boxed{N_{k+1} = N_k \times e^{p_{k+1} - p_k} = N_k \times e^{\text{gap}}}$$

Verificado até $p = 47$ com **10+ dígitos de precisão**:

| Transição | gap | $N_{k+1}/N_k$ | $e^{\text{gap}}$ | Erro |
|-----------|-----|---------------|-----------------|------|
| 11→13 | 2 | 7.389029 | 7.389056 | 0.0004% |
| 13→17 | 4 | 54.598192 | 54.598150 | 0.00008% |
| 17→19 | 2 | 7.389056 | 7.389056 | 0.000003% |
| 19→23 | 4 | 54.598150 | 54.598150 | 0.000000% |
| 23→29 | 6 | 403.428794 | 403.428793 | 0.000000% |
| 29→31 | 2 | 7.389056 | 7.389056 | 0.000000% |
| 31→37 | 6 | 403.428793 | 403.428793 | 0.000000% |

### 1.3. Tabela universal: gap → fator multiplicativo

| Gap | $e^{\text{gap}}$ | Tipo | Exemplo |
|-----|-----------------|------|---------|
| 2 | **7.389** | Gêmeos | 11→13, 29→31, 41→43 |
| 4 | **54.598** | — | 7→11, 13→17, 37→41 |
| 6 | **403.429** | Sexy | 23→29, 31→37 |
| 8 | **2 980.96** | — | 89→97 |
| 12 | **162 754.8** | — | 199→211 |
| 30 | **1.07×10¹³** | ≥ P₃# | raro |

---

## 2. A Escada Uniforme

### 2.1. A sequência completa $a(n)$ (para TODO inteiro $n$)

A sequência A004080 dá $a(n)$ para todos os inteiros, não apenas primos. A razão entre termos consecutivos converge para $e$:

$$\frac{a(n+1)}{a(n)} \to e \quad \text{(Wilson 2001)}$$

Isso significa que $a(n) = \lfloor e^{n-\gamma} + 1/2 \rfloor$ para todo $n$ (Hickerson).

### 2.2. A metáfora

> A sequência $a(n)$ é uma **escada perfeitamente uniforme** com degrau $\times e$.
> Os **primos escolhem em quais degraus parar**.
> Um gap de $g$ entre primos pula $g$ degraus: fator $e^g$.

```
a(n):   ...  a(10)   a(11)   a(12)   a(13)   a(14)  ...
             12367   33617   91380   248397   675214
ratio:        ×e      ×e      ×e      ×e      ×e

primos:              p=11            p=13
                      ★               ★
                      └───── gap=2 ───┘
                      fator = e² = 7.389
```

---

## 3. A Árvore Fórmula (Tabela 3) e a Decomposição de N

### 3.1. Cada primo pertence a um spoke

A Árvore Fórmula (Tabela 3 do app.js) atribui a cada primo uma fórmula:

$$p = B \times n + r, \quad \gcd(r, B) = 1$$

onde $B = P_k\#$ (primorial do nível) e $r$ é a posição do spoke.

Exemplos na base $B = 30$ (8 spokes: $r \in \{1, 7, 11, 13, 17, 19, 23, 29\}$):

| Primo | Spoke $r$ | $n$ | Fórmula |
|-------|----------|-----|---------|
| 31 | 1 | 1 | 30×1 + 1 |
| 37 | 7 | 1 | 30×1 + 7 |
| 67 | 7 | 2 | 30×2 + 7 |
| 97 | 7 | 3 | 30×3 + 7 |
| 127 | 7 | 4 | 30×4 + 7 |
| 157 | 7 | 5 | 30×5 + 7 |

### 3.2. Consequência para N: geométrica pura dentro do spoke

Substituindo $p = Bn + r$ na fórmula de $N$:

$$\boxed{N_p = \underbrace{e^{r - \gamma}}_{A(r)} \times \underbrace{(e^B)^n}_{G(B)^n}}$$

- $A(r) = e^{r-\gamma}$ é a **SEED** do spoke (depende apenas do resíduo $r$)
- $G(B) = e^B$ é o **GROWTH** por ciclo (igual para todos os spokes na mesma base)

| Spoke $r$ | Seed $A(r) = e^{r-\gamma}$ | Significado |
|----------|---------------------------|-------------|
| 1 | 1.53 | Menor seed |
| 7 | 615.7 | = $N(7)$ harmônico |
| 11 | 33 617 | = $N(11)$ harmônico |
| 13 | 248 397 | = $N(13)$ harmônico |
| 29 | 2.21×10¹² | = $N(29)$ harmônico |

> **A seed de cada spoke É o N harmônico do primo-spoke!** $A(r) = N_r$.

### 3.3. Linearidade de $\ln(N)$

Dentro de cada spoke: $\ln(N) = (r - \gamma) + n \times B$ — uma **reta perfeita** com inclinação $B$ e intercepto $r - \gamma$. Verificado com erro = 0.

---

## 4. As Duas Forças

### 4.1. A estrutura

Dentro de cada spoke $r$ (base $B$), a criação dos primos é governada por duas forças:

$$\boxed{\pi_{\text{spoke}}(n) = \underbrace{F^+(n)}_{\text{geração}} - \underbrace{F^-(n)}_{\text{eliminação}}}$$

| Força | Fórmula | Natureza |
|-------|---------|----------|
| $F^+(n) = n + 1$ | Candidatos gerados | Linear, determinística, trivial |
| $F^-(n) = \text{intrusos}(n)$ | Compostos eliminados | Quase-linear, decomposta |

### 4.2. A força positiva: geração (+)

A PA $\{r, r+B, r+2B, \ldots\}$ gera um candidato a cada passo. A taxa é constante: **+1 por ciclo**.

Em termos de $N$: cada ciclo produz um $N$ candidato na geométrica $A(r) \times G^n$.

### 4.3. A força negativa: eliminação (−)

Cada primo $p > P_k$ (acima da base) mata posições dentro do spoke:

$$n \equiv -r \times p^{-1} \pmod{p}$$

Isso remove **exatamente 1 em cada $p$ posições**, com início determinístico $n_0(p)$.

| Primo $p$ | $n_0$ (spoke 7) | Remove | Fração |
|-----------|----------------|--------|--------|
| 7 | 0 | $n = 0, 7, 14, 21, \ldots$ | 1/7 = 14.3% |
| 11 | 6 | $n = 6, 17, 28, \ldots$ | 1/11 = 9.1% |
| 13 | 8 | $n = 8, 21, \ldots$ | 1/13 = 7.7% |
| 17 | 6 | $n = 6, 23, \ldots$ | 1/17 = 5.9% |
| 19 | 8 | $n = 8, 27, \ldots$ | 1/19 = 5.3% |

Visualização do crivo dentro do spoke 7:

```
n:      0   1   2   3   4   5   6   7   8   9  10  11  12  13  14
valor:  7  37  67  97 127 157 187 217 247 277 307 337 367 397 427

p= 7:   7   .   .   .   .   .   .   7   .   .   .   .   .   .   7
p=11:   .   .   .   .   .   .  11   .   .   .   .   .   .   .   .
p=13:   .   .   .   .   .   .   .   .  13   .   .   .   .   .   .
p=17:   .   .   .   .   .   .  17   .   .   .   .   .   .   .   .
p=19:   .   .   .   .   .   .   .   .  19   .   .   .   .   .   .

Result: ✗   ★   ★   ★   ★   ★   ✗   ✗   ✗   ★   ★   ★   ★   ★   ✗
```

> Cada $✗$ tem causa identificável. Cada $★$ é um primo que sobreviveu à cascata.

### 4.4. F− É o Binômio Primorial

A eliminação total se decompõe por Inclusão-Exclusão:

$$F^-(n) = n \times \left[\sum_p \frac{1}{p} - \sum_{p<q} \frac{1}{pq} + \sum_{p<q<r} \frac{1}{pqr} - \cdots\right]$$

$$= n \times \left[1 - \prod_{p > P_k} \left(1 - \frac{1}{p}\right)\right]$$

**Isso é exatamente o Binômio Primorial** (documentado em `binomio_primorial.md`) aplicado dentro do spoke. Os graus da expansão são:

| Grau | Contribuição ($n = 200$) | Fórmula |
|------|-------------------------|---------|
| 1 | +125.7 | $n \times \sum 1/p$ |
| 2 | −34.8 | $n \times \sum 1/(p_i p_j)$ |
| 3 | +5.6 | $n \times \sum 1/(p_i p_j p_k)$ |
| **Total** | **96.5** | (vs 102 real, 5% erro por truncamento) |

### 4.5. O padrão linear

A diferença das duas forças converge para:

$$\pi_{\text{spoke}}(n) \approx n \times \prod_{p > P_k} \left(1 - \frac{1}{p}\right) + \delta(n)$$

onde $\delta(n)$ é uma flutuação com $|\delta| = O(\sqrt{n} \log^2 n)$ **conjecturalmente** (sob a Hipótese de Riemann). A distribuição exata de $\delta$ é governada pelos zeros não-triviais de $\zeta(s)$.

Verificação empírica (spoke 7, modelo $\text{li}(x)/\varphi(30)$):

| $n$ | $\pi$ real | Modelo | Erro |
|-----|-----------|--------|------|
| 29 | 20 | 19.9 | −0.3% |
| 49 | 30 | 30.5 | +1.8% |
| 89 | 49 | 50.4 | +2.8% |
| 129 | 69 | 68.9 | −0.2% |
| 189 | 95 | 96.1 | +1.2% |

---

## 5. A Geométrica Peneirada: O Padrão de N

### 5.1. A escada com buracos

Dentro do spoke $r$, os N possíveis formam uma geométrica completa:

$$\{A(r) \times G^0,\; A(r) \times G^1,\; A(r) \times G^2,\; \ldots\}$$

A cascata de intrusos remove termos dessa geométrica. O que sobra é a **geométrica peneirada** — os N reais dos primos:

```
n:     0      1      2      3      4      5      6      7      8      9
N:   A×G⁰  A×G¹   A×G²   A×G³   A×G⁴   A×G⁵   A×G⁶   A×G⁷   A×G⁸   A×G⁹
      ★      ★      ★      ★      ★      ★      ✗      ✗      ✗      ★
      7     37     67     97    127    157    187    217    247    277
                                              11×17  7×31  13×19
```

### 5.2. Distribuição de gaps dentro do spoke

Os gaps entre N consecutivos (dentro do spoke) são múltiplos do passo geométrico $G = e^{30}$:

| Gap (ciclos) | Frequência | Fator em N | Intrusos pulados |
|-------------|-----------|-----------|-----------------|
| 1 | ~43% | $\times e^{30} \approx \times 10^{13}$ | 0 |
| 2 | ~24% | $\times e^{60} \approx \times 10^{26}$ | 1 |
| 3 | ~17% | $\times e^{90} \approx \times 10^{39}$ | 2 |
| 4 | ~12% | $\times e^{120} \approx \times 10^{52}$ | 3 |
| 5+ | ~4% | $\times e^{150+}$ | 4+ |

A distribuição é aproximadamente geométrica com razão $\approx 1 - \prod(1-1/p) \approx 0.48$.

### 5.3. Decomposição dos gaps entre primos

Cada gap entre primos consecutivos se decompõe em duas componentes:

$$\text{gap} = \underbrace{\Delta r}_{\text{troca de spoke}} + \underbrace{\Delta n \times 30}_{\text{avanço de ciclo}}$$

| Tipo | $\Delta r$ | $\Delta n$ | Exemplo |
|------|-----------|-----------|---------|
| Twin prime (gap=2) | 2 | 0 | 11→13 (spoke 11→13, mesmo ciclo) |
| Gap=4 | 4 | 0 | 13→17 (spoke 13→17, mesmo ciclo) |
| Gap=6 (sexy) | 6 | 0 | 23→29 (spoke 23→29, mesmo ciclo) |
| Gap=2 (wrap) | 29→1 | +1 | 29→31 (próximo ciclo) |
| Gap=8 | 29→7 | +1 | 89→97 (spoke 29→7, ciclo 2→3) |

### 5.4. O fator de N entre primos

$$N_{k+1} = N_k \times \underbrace{e^{\Delta r}}_{\text{troca de spoke}} \times \underbrace{e^{\Delta n \times 30}}_{\text{avanço de ciclo}} = N_k \times e^{\text{gap}}$$

---

## 6. O Motor Opera em Duas Escalas

```
ESCALA MACRO: Qual dos 8 spokes ativa?
    1 — 7 — 11 — 13 — 17 — 19 — 23 — 29 — [próximo ciclo] — 1 — 7 — ...
    Dirichlet: ~12.5% dos primos em cada spoke (verificado: 12.2%–12.6%)

ESCALA MICRO: Qual n sobrevive dentro do spoke?
    n=0  n=1  n=2  n=3  n=4  n=5  n=6  n=7  n=8  n=9  ...
     ★    ★    ★    ★    ★    ★    ✗    ✗    ✗    ★   ...
                                  │    │    │
                                p=11  p=7  p=13  (intrusos)
    
    Cascata: cada primo p > 5 remove 1/p das posições.
```

---

## 7. As Semi-Harmônicas

Três formas de "filtrar" a harmônica revelam estrutura:

### 7.1. Remover os primos-base de H(N)

$$H(N_k) - \sum_{i=1}^{k} \frac{1}{p_i} \approx p_k - \ln(\ln(p_k)) - M$$

onde $M = 0.2615$ é a constante de Meissel-Mertens. Os primos-base removem muito pouco (~1.4).

### 7.2. Soma apenas sobre compostos

$$H_{\text{comp}}(N_k) = p_k - \ln(p_k - \gamma) - M$$

Verificada com erro $< 10^{-8}$ para $p \geq 17$. Os compostos carregam quase toda a harmônica.

### 7.3. Soma apenas nos spokes (coprimos a $P\#$)

$$\boxed{H_{\text{spoke}}(N_k) \approx p_k \times \frac{\varphi(P_k\#)}{P_k\#} \approx p_k \times \frac{e^{-\gamma}}{\ln(p_k)}}$$

Esta é a conexão direta com o **Produto de Euler**: a harmônica nos spokes é o primo **diluído** pelo filtro de Mertens.

---

## 8. Conclusão: Não há Mistério, há Padrão

O padrão dos primos não é nos primos — **é nos intrusos**.

1. **Geração (+)** é linear e trivial: $F^+(n) = n + 1$
2. **Eliminação (−)** é quase-linear e decomposta: $F^-(n) = n \times [1 - \prod(1-1/p)]$
3. **Primos** são o resíduo: $\pi(n) = F^+ - F^-$
4. A eliminação é o **Binômio Primorial** (Inclusão-Exclusão de Newton)
5. Dentro de cada spoke, N segue uma **geométrica peneirada**
6. A flutuação $|\delta(n)| = O(\sqrt{n} \log^2 n)$ (sob RH) é a única informação não-trivial
7. O padrão médio de $\delta$ é determinado pela cascata (Mertens), mas as flutuações individuais são governadas pelos zeros de $\zeta(s)$

> **O Motor dos Primos opera em duas escalas (macro: spokes, micro: intrusos) e duas forças (geração vs eliminação). A competição entre elas produz o padrão.**

---

## 9. Implicações Algorítmicas das Duas Forças

### 9.1. A decomposição situa a pesquisa numa hierarquia precisa

A equação $\pi = F^+ - F^-$ é a mesma equação que todo crivo de primos resolve. O que muda entre algoritmos é **como computam $F^-$**:

| Classe | Complexidade | Como computa $F^-$ |
|--------|-------------|--------------------|
| **Eratóstenes** | $O(N\ln\ln N)$ | Marca múltiplos: cada composto atingido $\sim\ln\ln N$ vezes |
| **Euler linear** (Gries-Misra, 1978) | $O(N)$ | Marca pelo SPF: cada composto atingido **1 vez** |
| **Cascata Primorial** | $O(N/\ln\ln N)$ | Encolhimento progressivo: custo marginal decresce |
| **Pritchard / Atkin** | $O(N/\ln\ln N)$ | Roda dinâmica / formas quadráticas |

### 9.2. Euler-Primorial: o híbrido natural

Combinar o crivo de Euler (marca cada composto 1 vez) com a roda primorial (reduz candidatos a $\varphi(B)/B$ do total) produz um algoritmo $O(N)$ com prefator reduzido:

$$W_{\text{Euler-Primorial}} = N \times \frac{\varphi(B)}{B} \times \alpha$$

onde $\alpha \approx 0.77$ é a fração de candidatos que são compostos na roda.

Verificação empírica (script `euler_primorial_sieve.js`):

| $N$ | Marcações/N (B=30) | Marcações/N (B=210) | Candidatos/N |
|-----|-------------------|--------------------|--------------|
| $10^5$ | 0.171 | — | 0.267 |
| $10^6$ | 0.188 | 0.150 | 0.267 / 0.229 |
| $10^7$ | 0.200 | 0.162 | 0.267 / 0.229 |
| $10^8$ | 0.209 | 0.171 | 0.267 / 0.229 |

> **Resultado-chave:** A razão marcações/compostos = **1.0000** — confirmando que o crivo de Euler opera com **zero redundância** dentro da roda primorial. Cada composto é marcado exatamente uma vez pelo seu menor fator primo.

### 9.3. Barreira fundamental

Para **listar** todos os primos até $N$, o output tem tamanho $\pi(N) \sim N/\ln N$, impondo:

$$\Omega\left(\frac{N}{\ln N}\right) \leq W \leq O(N)$$

A Cascata Primorial atinge $O(N/\ln\ln N)$ — estritamente entre as duas barreiras. Se $O(N/\ln\ln N)$ é ótimo para crivos determinísticos permanece uma questão aberta.

> A pergunta que resta: pode-se fechar o gap entre $O(N/\ln\ln N)$ e $\Omega(N/\ln N)$?

### 9.4. Euler-SPF sem divisão: geração linear por multiplicação pura

A técnica de Euler (Gries-Misra 1978) usa o teste `c % p == 0` para identificar o menor fator primo (SPF) de cada candidato. Dentro da roda primorial, esse teste pode ser **eliminado completamente**:

```
para cada spoke c (em ordem crescente):
    se spf[c] == 0:             → c é primo (nunca marcado)
        spf[c] = c
    para cada primo p encontrado:
        produto = c × p          ← MULTIPLICAÇÃO
        se produto > P#: parar
        spf[produto] = p         ← ARMAZENA SPF
        se spf[c] == p: parar   ← LOOKUP O(1), não divisão!
```

O array `spf[]` armazena o menor fator primo de cada composto. Quando marcamos `c × p`, registramos `p` como seu SPF. Depois, em vez de perguntar "c é divisível por p?", simplesmente consultamos `spf[c] == p`.

Verificação empírica (script `investigacao_linear_dominio.js`):

| $P\#$ | $\varphi$ | Multiplicações | Lookups | **Divisões** | Erros |
|-------|----------|---------------|---------|-------------|-------|
| 210 | 48 | 50 | 5 | **0** | **0** ✅ |
| 2310 | 480 | 609 | 141 | **0** | **0** ✅ |
| 30030 | 5760 | 8194 | 2517 | **0** | **0** ✅ |

> **Resultado:** Algoritmo $O(\varphi)$ com ZERO divisões. Cada composto marcado exatamente 1 vez pelo SPF. O espaço da roda é fechado sob multiplicação ($\gcd(a, P\#)=1 \wedge \gcd(b, P\#)=1 \Rightarrow \gcd(ab, P\#)=1$), garantindo que os produtos nunca escapam do espaço dos spokes.

### 9.5. Predição O(1) do SPF via CRT — escopo validado

O resíduo de $s$ módulo o produto dos primeiros $K$ intrusos **determina unicamente o SPF** de qualquer composto **dentro do domínio $[1, P\#)$**. Verificação empírica (validação com 8 testes rigorosos, incluindo busca exaustiva de contra-exemplos):

| $P\#$ | $\varphi$ | $J$ intrusos | $K_{\min}$ | $K/J$ | Período CRT |
|-------|----------|-------------|-----------|-------|------------|
| 210 | 48 | 2 | 1 | 0.500 | 11 |
| 2310 | 480 | 10 | 3 | 0.300 | 4.199 |
| 30030 | 5760 | 34 | **4** | **0.118** | 215.441 |

Para $P\# = 30030$: com apenas 4 dos 34 intrusos, a tabela `SPF = T[s \bmod 215441]` classifica em $O(1)$ todos os candidatos do domínio com **ZERO erros** (0 falsos positivos, 0 classes ambíguas). A propriedade é independente da escolha dos K intrusos (validação V5).

**Limitação validada (V4):** A tabela NÃO é periódica — fora de $[1, P\#)$, compostos com fatores $> \sqrt{P\#}$ escapam dos intrusos. Porém a tabela ainda cobre **93.9%** dos compostos em domínios adjacentes, servindo como pré-filtro $O(1)$ em crivos segmentados.

> **Nível 3 (revisado):**
> - Dentro do domínio: $O(1)$ por candidato via CRT ✅
> - Fora do domínio: pré-filtro $O(1)$ para ~94% dos compostos, crivo convencional para os ~6% restantes

---

## Referências Internas

- **[algoritmo_geracao_linear_primos.md](algoritmo_geracao_linear_primos.md) — Documento completo: da impossibilidade à fórmula O(1)**
- [binomio_primorial.md](../../binomio_primorial.md) — Multinomial de Newton → Inclusão-Exclusão
- [base_de_tudo_harmonica_primos.md](../../base_de_tudo_harmonica_primos.md) — Harmônica e primos
- [A004080_numeros_harmonicos.md](../../referencias/A004080_numeros_harmonicos.md) — Referência OEIS
- [compilacao_todos_achados.md](../../compilacao_todos_achados.md) — Achados harmônicos
- [tres_caminhos_sintese.md](tres_caminhos_sintese.md) — CRT, Fourier, Zeta: três visões da máscara
- [cascata_primorial.md](cascata_primorial.md) — Cascata Primorial $O(N/\ln\ln N)$
- [predicao_spf_crt.md](predicao_spf_crt.md) — Predição O(1) do SPF via CRT: fundamentos e funcionamento
- [implicacoes_teoria_primos.md](implicacoes_teoria_primos.md) — Implicações para a teoria dos números primos
- [formula_para_primos.md](formula_para_primos.md) — Temos uma fórmula para primos?

### Scripts

| Script | Conteúdo |
|--------|----------|
| [hipoteses_N_primorial.js](../../verificacoes_js/hipoteses_N_primorial.js) | 10 hipóteses sobre N |
| [analise_gaps_N.js](../../verificacoes_js/analise_gaps_N.js) | Gaps e escada uniforme |
| [semi_harmonica.js](../../verificacoes_js/semi_harmonica.js) | Três semi-harmônicas |
| [arvore_formula_N.js](../../verificacoes_js/arvore_formula_N.js) | Árvore Fórmula → N |
| [cascata_dentro_spoke.js](../../verificacoes_js/cascata_dentro_spoke.js) | Crivo dentro do spoke |
| [padrao_N_desenvolvido.js](../../verificacoes_js/padrao_N_desenvolvido.js) | Geométrica peneirada |
| [duas_forcas.js](../../verificacoes_js/duas_forcas.js) | Modelo F+ vs F− |
| [euler_primorial_sieve.js](../../verificacoes_js/euler_primorial_sieve.js) | Euler-Primorial: crivo linear na roda |
| [investigacao_linear_dominio.js](../../verificacoes_js/investigacao_linear_dominio.js) | Euler-SPF sem divisão no domínio |
| [fronteira_impossivel.js](../../verificacoes_js/fronteira_impossivel.js) | 6 hipóteses na fronteira do Nível 3 |
| [analise_profunda_nivel3.js](../../verificacoes_js/analise_profunda_nivel3.js) | Brechas SIMD, tiles, herança, SPF |
| [crivo_heranca_tiles.js](../../verificacoes_js/crivo_heranca_tiles.js) | Consolidação A+B: stamp-and-sweep |
| [predicao_spf.js](../../verificacoes_js/predicao_spf.js) | Caminho C: predição do SPF via CRT |
| [escalabilidade_crt.js](../../verificacoes_js/escalabilidade_crt.js) | Escalabilidade K/J do CRT |
| [validacao_rigorosa_crt.js](../../verificacoes_js/validacao_rigorosa_crt.js) | 8 testes rigorosos: V1-V8 |
| [diagnostico_v4.js](../../verificacoes_js/diagnostico_v4.js) | Diagnóstico da limitação V4 |
