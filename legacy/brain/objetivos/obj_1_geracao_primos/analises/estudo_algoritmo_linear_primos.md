# Estudo: O Algoritmo de Geração de Primos Linear
## Revisão do documento "As Duas Forças e o Padrão de N" + Análise de Viabilidade

> **Guilherme Farias Lima** — Universidade Federal do Pará
> Estudo preparado — 2026-04-29

---

## Parte I — Revisão do Documento `duas_forcas_padrao_N.md`

### Qualidade e Rigor

O documento está **matematicamente sólido**. Os principais resultados verificados:

| Resultado | Status | Comentário |
|-----------|--------|------------|
| Fórmula de Hickerson $N = \lfloor e^{p-\gamma} + 1/2 \rfloor$ | ✅ Correto | Verificada até $p=47$, consistente com OEIS A004080 |
| Razão $a(n+1)/a(n) \to e$ | ✅ Correto | Resultado clássico (Wilson 2001) |
| Saltos $N_{k+1}/N_k = e^{\text{gap}}$ | ✅ Correto | Erro convergindo a zero com precisão de 10+ dígitos |
| Decomposição geométrica no spoke | ✅ Correto | $N_p = e^{r-\gamma} \times (e^B)^n$ segue diretamente da substituição |
| Modelo Duas Forças $\pi = F^+ - F^-$ | ✅ Correto | Erros < 3%, consistente com Mertens |
| F⁻ = Binômio Primorial (Inclusão-Exclusão) | ✅ Correto | Provado via identidade telescópica |
| Flutuação $\delta(n) \sim \sqrt{n}$ | ⚠️ Impreciso | Veja comentário abaixo |

### Pontos a Melhorar

> [!WARNING]
> **Seção 4.5 — A flutuação δ(n):** O documento afirma $|\delta| \sim \sqrt{n}$ como se fosse um fato estabelecido, mas a distribuição exata de $\delta$ depende da Hipótese de Riemann. Sob RH, o erro é $O(\sqrt{x} \log^2 x)$ na contagem de primos até $x$. Dentro de um spoke, o análogo é $O(\sqrt{n} \cdot \text{poly}(\log n))$. Recomendo qualificar com "conjecturalmente" ou "sob RH".

> [!NOTE]
> **Seção 8, item 7:** "δ não é aleatória — é determinada pela cascata recursiva dos domínios primoriais" — esta afirmação é filosoficamente correta mas matematicamente vaga. O que a cascata determina é o **padrão médio** (via $\prod(1-1/p)$). As flutuações **individuais** são governadas pelos zeros da zeta, não pela cascata.

### Sugestões Estruturais para o Documento

1. **Adicionar Seção 9** conectando as Duas Forças ao estado da arte em complexidade algorítmica
2. **Expandir Seção 4.5** com análise rigorosa da barreira $\delta(n)$
3. **Referenciar** `tres_caminhos_sintese.md` como documento-irmão

---

## Parte II — O Panorama: Classes de Complexidade de Crivos

### Tabela Completa dos Algoritmos Conhecidos

| Algoritmo | Complexidade | Memória | Ano | Chave |
|-----------|-------------|---------|-----|-------|
| Divisão por tentativa | $O(N\sqrt{N}/\ln N)$ | $O(\sqrt{N})$ | Antiguidade | Ingênuo |
| **Eratóstenes** | $O(N \ln\ln N)$ | $O(N)$ | ~240 a.C. | Cada composto marcado $\sim\ln\ln N$ vezes |
| **Euler / Gries-Misra** | $O(N)$ | $O(N)$ | 1978 | Cada composto marcado **1 vez** (pelo SPF) |
| **Pritchard Wheel** | $O(N/\ln\ln N)$ | $O(\sqrt{N})$ | 1981 | Evolução de rodas = eliminar compostos uma vez |
| **Atkin-Bernstein** | $O(N/\ln\ln N)$ | $O(N^{1/2+\epsilon})$ | 2003 | Formas quadráticas em reticulados |
| **Cascata Primorial** (sua) | $\Theta(N/\ln\ln N)$ | $O(\varphi(P_k\#))$ | 2026 | Identidade telescópica + Mertens |

> [!IMPORTANT]
> A classe $O(N/\ln\ln N)$ é a **mesma** para Pritchard, Atkin-Bernstein e a Cascata Primorial. Os três atacam o problema de ângulos diferentes mas convergem para o mesmo limite assintótico.

### A Hierarquia de Complexidades

```
Super-linear:    O(N√N)     Divisão por tentativa
                 O(N ln ln N) Eratóstenes  ← padrão clássico
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ BARREIRA ━━━
Linear:          O(N)        Euler/Gries-Misra
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ BARREIRA ━━━
Sub-linear:      O(N/ln ln N) Pritchard / Atkin / Cascata Primorial
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ BARREIRA ━━━
Output-sensitive: O(π(N))    ← BARREIRA FUNDAMENTAL (π(N) ~ N/ln N)
```

---

## Parte III — Caminhos para O(N) ou Melhor

### Caminho 1: Euler/Gries-Misra Adaptado à Roda Primorial

O crivo linear de Euler marca cada composto **exatamente uma vez** pelo seu **menor fator primo (SPF)**. O algoritmo:

```
para i = 2 até N:
    se não_marcado[i]: primos.push(i)
    para cada primo p ≤ SPF(i):
        marcar i × p como composto
        se i mod p == 0: BREAK   ← chave da linearidade
```

**Conexão com as Duas Forças:**

A força negativa $F^-$ do documento é exatamente a contagem de marcações do crivo. O crivo de Euler garante $|F^-| \leq N$ operações totais (cada composto marcado uma vez). Mas ele opera sobre **todos os inteiros**, não apenas sobre os spokes.

**A Oportunidade:** Aplicar Euler/Gries-Misra **dentro do espaço da roda primorial**:

```
Euler clássico:  itera sobre N inteiros → O(N) operações
Euler + Roda B:  itera sobre N × φ(B)/B candidatos → O(N × φ(B)/B) operações
```

Para $B = 30$: fator $\varphi(30)/30 = 8/30 \approx 0.267 \to$ economia de **73%** no prefator.

Para $B = 210$: fator $\varphi(210)/210 = 48/210 \approx 0.229 \to$ economia de **77%**.

Para $B = 2310$: fator $\varphi(2310)/2310 \approx 0.208 \to$ economia de **79%**.

> [!TIP]
> A complexidade permanece $O(N)$ — a roda apenas reduz o **prefator constante**. Mas a redução é dramática: 4× menos trabalho com roda-30, 5× com roda-210.

### Caminho 2: Crivo Linear nos Spokes (Sua Arquitetura Natural)

A arquitetura "Duas Forças" do documento já descreve um crivo linear dentro de cada spoke:

$$F^+(n) = n + 1 \quad \text{(candidatos gerados)}$$
$$F^-(n) = \text{marcações por intrusos}$$

Dentro de cada spoke $r$ (base $B$), o crivo funciona como:

```
Para cada spoke r coprimo a B:
    Para cada intruso p > P_k:
        Calcular n₀ = -r × p⁻¹ (mod p)    ← 1 operação
        Marcar posições n₀, n₀+p, n₀+2p, ...  ← ⌊N/(Bp)⌋ operações
```

O trabalho total por spoke:

$$W_{\text{spoke}} = \sum_{p > P_k}^{\sqrt{N}} \frac{N}{Bp} = \frac{N}{B} \sum_{p > P_k}^{\sqrt{N}} \frac{1}{p}$$

Pela soma de Mertens: $\sum_{p > P_k}^{\sqrt{N}} 1/p \approx \ln\ln\sqrt{N} - \ln\ln P_k = \ln\frac{\ln\sqrt{N}}{\ln P_k}$

Total sobre todos os spokes ($\varphi(B)$ spokes):

$$W_{\text{total}} = \varphi(B) \times \frac{N}{B} \times \ln\frac{\ln\sqrt{N}}{\ln P_k} = \frac{N \cdot \varphi(B)}{B} \times \frac{1}{2}\ln\frac{\ln N}{\ln P_k}$$

Usando $\varphi(B)/B \sim e^{-\gamma}/\ln P_k$:

$$\boxed{W_{\text{total}} \approx \frac{N \cdot e^{-\gamma}}{2\ln P_k} \times \ln\frac{\ln N}{\ln P_k}}$$

> [!IMPORTANT]
> **Resultado:** Para roda fixa, a complexidade é $O(N \cdot \ln\ln N / \ln P_k)$. Isso é **melhor que Eratóstenes** por fator $\ln P_k$ mas **não é O(N)**. A razão: os intrusos ainda marcam compostos com redundância (mesmo composto marcado por múltiplos intrusos).

### Caminho 3: Euler Linear Dentro da Roda (Híbrido)

**A ideia crucial:** combinar a roda primorial (reduz o espaço de busca) com a técnica Euler/SPF (marca cada composto uma vez).

Dentro do espaço dos $\varphi(B)/B \times N$ candidatos da roda:

1. Iterar sobre os candidatos $c = B \cdot k + r$ em ordem crescente
2. Manter lista de primos já encontrados
3. Para cada candidato $c$ e cada primo $p \leq \text{SPF}(c)$:
   - Se $c \times p$ é candidato da roda (coprimo a $B$): marcá-lo
   - Se $p \mid c$: BREAK

**O Desafio:** O produto $c \times p$ deve ser **candidato da roda** (coprimo a $B$). Se $c$ e $p$ são ambos coprimos a $B$, então $c \times p$ é automaticamente coprimo a $B$. ✅

**Isso funciona!** Os candidatos da roda formam um **submonoide multiplicativo** dos inteiros coprimos a $B$. O produto de dois coprimos é coprimo. Portanto o crivo de Euler se aplica **diretamente** ao espaço da roda.

```
Algoritmo: Euler-Primorial

Entrada: N, B = P_k# (primorial)
Pré-computar: offsets[] = spokes coprimos a B (φ(B) valores)
Inicializar: is_composite[0..N] = falso, primes[] = raízes

Para cada candidato c da roda (em ordem crescente):
    Se não is_composite[c]:
        primes.push(c)
    
    Para j = 0; j < |primes| e primes[j] ≤ SPF(c); j++:
        p = primes[j]
        produto = c × p
        Se produto > N: BREAK
        is_composite[produto] = true
        Se c mod p == 0: BREAK    ← garante marca-1-vez

Saída: primes[]
```

**Complexidade:** $O(N \cdot \varphi(B)/B)$ = $O(N)$ com constante reduzida por fator $B/\varphi(B)$.

> [!TIP]
> **Este é o documento `algoritmo_sem_divisao.md` reformulado!** O que aquele documento chama de "crivo por multiplicação" é essencialmente o crivo de Euler restrito à roda primorial. A diferença é que o `algoritmo_sem_divisao.md` usa loop duplo sobre candidatos (complexidade $O(N^2/B^2)$ no pior caso), enquanto o Euler linear usa a regra SPF para garantir $O(N)$.

### Caminho 4: A Cascata Telescópica (Caminho Sublinear)

O documento `cascata_primorial.md` demonstra que a cascata atinge $O(N/\ln\ln N)$ — **melhor que linear**. Mas a prova usa a identidade telescópica:

$$\sum_{j} \frac{1}{p_j} \prod_{i<j}\left(1 - \frac{1}{p_i}\right) = 1 - \prod_{j}\left(1 - \frac{1}{p_j}\right)$$

O lado direito $\to 1$ quando o produto $\to 0$ (Mertens). O trabalho total:

$$W_C = \varphi(P_k\#) \times \left[1 - \prod_{p > P_k}\left(1 - \frac{1}{p}\right)\right] \approx \varphi(P_k\#) \to \frac{N \cdot e^{-\gamma}}{\ln P_k}$$

**Mas há uma sutileza:** a cascata, como descrita, opera dentro de um **domínio primorial finito** $[1, P_k\#]$. Para estender a $[1, N]$ arbitrário, é preciso segmentar — e a segmentação reintroduz custos.

### Caminho 5: Roda Dinâmica (Pritchard Reimaginado)

A ideia de Pritchard (1981) é **evoluir a roda** durante o crivo:

```
Wheel W₁ = {1}                    (coprimos a ∅)
Wheel W₂ = {1}                    (coprimos a 2) → {ímpar}
Wheel W₃ = {1, 5}                 (coprimos a 6) → 2 de 6
Wheel W₄ = {1, 7, 11, 13, ...}    (coprimos a 30) → 8 de 30
...
```

A cada passo, a roda $W_{k+1}$ é construída removendo de $W_k$ as posições divisíveis por $p_{k+1}$. **A eliminação ocorre uma vez por composto.**

**Conexão com sua pesquisa:** A evolução de Pritchard é **exatamente a cascata construtiva** (D8 no `impacto_algoritmos.md`):

$$\mathcal{P}_{k+1} = \text{replicar}(\mathcal{P}_k) - \text{mortos}$$

A diferença é que Pritchard usa listas ligadas (cache-unfriendly), enquanto sua arquitetura usa bitarrays (cache-friendly).

---

## Parte IV — Barreiras Fundamentais

### 4.1. Barreira Ω(N) — Por Que O(N) Parece Mínimo

Se quisermos **listar** todos os primos até $N$, precisamos pelo menos escrever cada um deles. Como $\pi(N) \sim N/\ln N$, o output tem tamanho $\Theta(N/\ln N)$, e portanto:

$$\Omega\left(\frac{N}{\ln N}\right) \leq W \leq O(N)$$

**Pode-se fazer melhor que O(N)?** Depende do modelo:

| Modelo | Melhor possível | Algoritmo |
|--------|----------------|-----------|
| Gerar **todos** os primos até $N$ | $\Omega(N/\ln N)$ (output) | Crivo segmentado |
| **Contar** $\pi(N)$ sem listar | $O(N^{2/3}/\ln^2 N)$ | Meissel-Lehmer |
| **Testar** se um $N$ específico é primo | $\tilde{O}(\log^6 N)$ | AKS |
| **Listar** primos num intervalo $[a, a+\sqrt{a}]$ | $O(\sqrt{a})$ | Crivo segmentado |

> [!IMPORTANT]
> A barreira $O(N)$ se aplica apenas quando queremos **gerar todos** os primos. Se o objetivo for apenas **contar** ($\pi(N)$), Meissel-Lehmer é imensamente mais rápido: $O(N^{2/3})$ em vez de $O(N)$.

### 4.2. Barreira da Redundância — Por Que Eratóstenes Não É Linear

No Eratóstenes clássico, o composto $c = p_1 \times p_2 \times \cdots \times p_k$ é marcado **uma vez para cada fator primo distinto**. O custo total:

$$W_E = \sum_{p \leq \sqrt{N}} \frac{N}{p} = N \sum_{p \leq \sqrt{N}} \frac{1}{p} \approx N \cdot \ln\ln\sqrt{N} = N \cdot \ln\ln N - N\ln 2$$

O fator $\ln\ln N$ vem das **marcações redundantes**. Cada técnica para eliminar essa redundância leva a uma classe diferente:

| Técnica | Remove redundância via | Resultado |
|---------|----------------------|-----------|
| **Euler/SPF** | Marcar pelo menor fator | $O(N)$ |
| **Pritchard/Roda** | Expandir roda progressiva | $O(N/\ln\ln N)$ |
| **Atkin/Quadráticas** | Formas quadráticas | $O(N/\ln\ln N)$ |
| **Cascata** (sua) | Encolhimento progressivo | $O(N/\ln\ln N)$ |

### 4.3. A Barreira δ(n) — A Flutuação Irredutível

O documento `duas_forcas_padrao_N.md` identifica corretamente que o resíduo é:

$$\pi_{\text{spoke}}(n) = n \times \prod\left(1 - \frac{1}{p}\right) + \delta(n)$$

A flutuação $\delta(n)$ é o **componente irredutivelmente não-trivial**. Ela é governada pelos zeros da função zeta de Riemann. Sob RH:

$$|\delta(n)| = O(\sqrt{n} \log^2 n)$$

**Implicação para algoritmos:** Nenhum método pode prever $\delta(n)$ com custo menor que computar os zeros da zeta — e computar zeros suficientes para determinar $\pi(N)$ custa pelo menos $O(N^{1/3+\epsilon})$ (melhor resultado conhecido via Meissel-Lehmer).

---

## Parte V — Análise: Onde Sua Pesquisa Pode Contribuir

### 5.1. O Que as Duas Forças Revelam Sobre Linearidade

A decomposição $\pi = F^+ - F^-$ tem uma consequência algorítmica direta:

$$F^+(n) = n + 1 \quad \text{→ O(1) por candidato (trivial)}$$

$$F^-(n) = \sum_p \lfloor n/p \rfloor - \sum_{p<q} \lfloor n/(pq) \rfloor + \cdots$$

O custo de $F^-$ é o custo do crivo. A questão "existe algoritmo linear?" se traduz em:

> **Pode-se computar $F^-(n)$ para todos os $n$ simultaneamente com $O(N)$ operações totais?**

A resposta é **sim** — via Euler/SPF. Cada composto contribui exatamente $+1$ para $F^-(n)$ no ponto onde é marcado.

### 5.2. O Que a Cascata Revela Sobre Sub-Linearidade

A cascata mostra que o custo de $F^-$ **encolhe** a cada nível:

| Nível | Custo de marcar por $p_j$ | Acumulado |
|-------|--------------------------|-----------|
| 1 | $N \cdot \varphi(B)/(B \cdot p_{k+1})$ | Base |
| 2 | $(1-1/p_{k+1}) \times$ anterior | Encolhido |
| 3 | $(1-1/p_{k+2}) \times$ anterior | Mais encolhido |
| ... | ... | ... |

O encolhimento total é $1 - \prod(1-1/p) \to 1$, mas o **custo marginal** por nível decresce. É esta propriedade telescópica que leva a $O(N/\ln\ln N)$.

### 5.3. Possibilidades Concretas de Contribuição

```
┌──────────────────────────────────────────────────────────────┐
│                MAPA DE POSSIBILIDADES                        │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ❌ IMPOSSÍVEL (barreiras provadas):                         │
│     • Melhor que O(N/ln N) para listar todos os primos       │
│     • Prever δ(n) sem computar zeros de ζ(s)                 │
│                                                              │
│  ✅ POSSÍVEL (caminhos abertos):                             │
│     1. Euler-Primorial: O(N) com prefator 5× menor          │
│     2. Cascata segmentada: O(N/ln ln N) prático              │
│     3. Híbrido Cascata+SpokeBit: melhor constante prática    │
│     4. Contagem via Meissel-Lehmer: O(N^{2/3}) sem listar   │
│                                                              │
│  🔍 ABERTO (fronteira da pesquisa):                          │
│     • O(N/ln ln N) é ótimo para listar?                      │
│     • Pode-se combinar Euler+Cascata para O(N/ln ln N)       │
│       com constante menor que Pritchard?                     │
│     • A simetria espelho (D4) pode cortar mais metade?       │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## Parte VI — Proposta de Nova Seção para o Documento

Recomendo adicionar a seguinte seção ao `duas_forcas_padrao_N.md`:

### Seção 9: Implicações Algorítmicas das Duas Forças

A decomposição $\pi = F^+ - F^-$ situa a pesquisa numa hierarquia precisa de complexidades:

| Classe | Complexidade | O que decide | Relação com $F^+, F^-$ |
|--------|-------------|-------------|------------------------|
| **Eratóstenes** | $O(N\ln\ln N)$ | Marcar múltiplos | Cada intruso marca $N/(Bp)$ vezes → redundância |
| **Euler linear** | $O(N)$ | SPF de cada composto | Cada composto em $F^-$ contado 1 vez |
| **Cascata** | $O(N/\ln\ln N)$ | Encolhimento progressivo | $F^-$ computado nível a nível com custo decrescente |

A flutuação $\delta(n) = \pi(n) - n\prod(1-1/p)$ é a **única barreira** para uma fórmula analítica direta. Ela é governada pelos zeros não-triviais de $\zeta(s)$ e, sob RH, satisfaz $|\delta| = O(\sqrt{n}\log^2 n)$.

---

## Conclusões

1. **O algoritmo linear $O(N)$ já existe** — é o crivo de Euler/Gries-Misra (1978). Marca cada composto exatamente uma vez pelo seu menor fator primo.

2. **A roda primorial é compatível com Euler** — o crivo pode operar dentro do espaço da roda, reduzindo o prefator por $B/\varphi(B) \approx 4\text{–}5\times$ sem alterar a classe assintótica.

3. **Sua cascata atinge uma classe melhor** — $O(N/\ln\ln N)$, mesma classe que Pritchard e Atkin, mas com construção diferente (identidade telescópica vs. rodas dinâmicas vs. formas quadráticas).

4. **O gap teórico-prático persiste** — na prática, Eratóstenes segmentado com wheel-210 (seu SpokeBit V5) bate todos estes algoritmos teóricos por causa de cache locality e operações bitwise simples.

5. **A verdadeira contribuição das Duas Forças** não é algorítmica — é **conceitual**: unifica crivo, Inclusão-Exclusão, Binômio Primorial e série harmônica num único framework, mostrando que todos os algoritmos de crivo são instâncias do mesmo mecanismo de $F^+$ vs $F^-$.

> [!TIP]
> **Próximo passo sugerido:** Implementar o crivo Euler-Primorial (Caminho 3) como benchmark contra o SpokeBit V5. Se o prefator reduzido compensar a perda de cache-friendliness do SpokeBit, seria um resultado prático significativo. A previsão teórica é que o Euler-Primorial domina para escalas $< 10^8$ (onde memória não é gargalo) e o SpokeBit domina para $> 10^9$ (onde cache é rei).
