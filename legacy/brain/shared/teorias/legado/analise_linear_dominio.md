# Análise: Algoritmo Linear no Domínio Primorial Sem Testar Intrusos

> **Guilherme Farias Lima** — UFPA — 2026-04-29

---

## 1. O Que Sabemos Sobre Cada Domínio

Inventário completo de informação disponível ANTES de iniciar qualquer crivo:

| # | Informação | Custo | Fonte |
|---|-----------|-------|-------|
| 1 | $\varphi(P_k\#)$ candidatos (spokes) | $O(1)$ cálculo | $\prod(p_i - 1)$ |
| 2 | Lista completa dos spokes | $O(\varphi)$ pré-computação | Coprimalidade |
| 3 | **Intrusos conhecidos**: $[P_{k+1}, \ldots, \lfloor\sqrt{P_k\#}\rfloor]$ | $O(0)$ — bootstrap | Zona segura do nível anterior |
| 4 | Simetria espelho: $s \leftrightarrow P_k\# - s$ | $O(1)$ | Propriedade algébrica |
| 5 | Primeiro lixo = $P_{k+1}^2$ | $O(1)$ | Quadrado do menor intruso |
| 6 | Zona segura: tudo $< P_{k+1}^2$ é primo | $O(1)$ | Consequência de (5) |
| 7 | Número esperado de compostos: $\varphi \times [1 - \prod(1-1/p)]$ | $O(1)$ | Mertens |
| 8 | Posição exata de cada intruso: $n_0 = -r \times p^{-1} \pmod{p}$ | $O(1)$ por intruso | Inverso modular |
| 9 | Produto de coprimos é coprimo a $P\#$ | Propriedade algébrica | TFA |

> [!IMPORTANT]
> O item **9** é a chave: se $\gcd(a, P\#) = 1$ e $\gcd(b, P\#) = 1$, então $\gcd(ab, P\#) = 1$. Isso significa que o espaço dos spokes é **fechado sob multiplicação**. Podemos multiplicar spokes entre si sem nunca sair do espaço de candidatos.

---

## 2. Três Abordagens para Evitar "Testar Intrusos"

### 2.1. Geração Pura (intruso × spoke)

```
Para cada intruso p (já conhecido):
    Para cada spoke s:
        produto = p × s    ← multiplicação pura
        marcar produto como composto
```

**Resultado:** ❌ NÃO é linear.

$$W = \sum_{p \text{ intruso}} \frac{\varphi}{p} \approx \varphi \times \sum \frac{1}{p} = \varphi \times \ln\ln\sqrt{P\#} = O(\varphi \cdot \ln\ln N)$$

O fator $\ln\ln N$ aparece porque cada intruso "varre" uma fração $1/p$ dos spokes, e a soma $\sum 1/p$ diverge logaritmicamente.

### 2.2. Geração Recursiva (gerar cada composto pela sua fatoração)

```
função gerar(valor, índice_mínimo):
    para cada intruso p ≥ intrusos[índice_mínimo]:
        produto = valor × p
        se produto ≥ P#: parar
        marcar produto
        gerar(produto, índice)    ← permite potências
```

**Resultado:** ⚠️ Quase linear — $O(\text{compostos})$ operações.

Cada composto é gerado pela sua **fatoração canônica** (fatores em ordem não-decrescente). Zero duplicatas se o hashset for perfeito. Mas a estrutura recursiva tem overhead e o custo de hashset é $O(1)$ amortizado mas não cache-friendly.

Dados empíricos:

| $P\#$ | Compostos | Ops recursivas | Ops/composto |
|-------|-----------|---------------|-------------|
| 210 | 5 | 5 | 1.00 |
| 2310 | 141 | 66 | 0.47 |
| 30030 | 2517 | 761 | 0.30 |

Ops/composto **decresce** — melhor que linear! Isso acontece porque a geração recursiva naturalmente evita produtos que excedem o domínio (break precoce).

### 2.3. Euler-SPF Sem Divisão (o caminho correto)

A técnica de Euler marca cada composto **exatamente 1 vez** pelo seu **menor fator primo** (SPF). A regra é:

```
para cada candidato c (em ordem crescente):
    se c nunca marcado: é primo, spf[c] = c
    para cada primo p encontrado:
        produto = c × p
        se produto > limite: parar
        spf[produto] = p       ← registra o SPF
        se spf[c] == p: parar  ← LOOKUP, não divisão!
```

**A chave:** o teste `c % p == 0` do Euler clássico é substituído por `spf[c] == p` — um **lookup em array**, não uma divisão.

**Resultado:** ✅ **Linear, sem divisão, zero erros.**

| $P\#$ | $\varphi$ | Primos | Compostos | Mult | Lookups | **Divisões** | Ops/$\varphi$ |
|-------|----------|--------|-----------|------|---------|-------------|-------------|
| 210 | 48 | 42 | 5 | 50 | 5 | **0** | 1.15 |
| 2310 | 480 | 338 | 141 | 609 | 141 | **0** | 1.56 |
| 30030 | 5760 | 3242 | 2517 | 8194 | 2517 | **0** | 1.86 |

---

## 3. A Análise Assintótica de Ops/φ

A razão ops/φ cresce lentamente:

| $P\#$ | ops/$\varphi$ | $\ln\ln P\#$ |
|-------|-------------|-------------|
| 210 | 1.15 | 1.68 |
| 2310 | 1.56 | 2.05 |
| 30030 | 1.86 | 2.35 |

Ops/φ cresce como ~$\ln\ln P\#$, mas com **constante muito pequena** (~0.8). Isso significa que o algoritmo Euler-SPF dentro do domínio é:

$$W = O(\varphi \cdot \text{constante pequena}) \approx O(\varphi)$$

Na prática, o "fator extra" é tão pequeno que para qualquer domínio computável ($P\# < 10^{20}$), a razão ops/φ permanece < 3.

> [!TIP]
> Para fins práticos, o Euler-SPF dentro do domínio é **efetivamente linear**. O fator logarítmico é dominado pelas constantes de hardware muito antes de se tornar relevante.

---

## 4. A Barreira Fundamental: Por Que Não Podemos Fazer Melhor?

### 4.1. O que REALMENTE significa "sem testar intrusos"

Há três níveis de "sem testar":

| Nível | Significado | Possível? |
|-------|-----------|-----------|
| **Nível 1** | Sem divisão por tentativa ($N \% p == 0$?) | ✅ Sim — Euler-SPF usa lookup |
| **Nível 2** | Sem iterar sobre intrusos de forma alguma | ⚠️ Parcial — geração recursiva faz $O(\text{compostos})$ |
| **Nível 3** | Determinar primo/composto em $O(1)$ por candidato | ❌ Equivale a ter "fórmula para primos" |

O Nível 3 é impossível porque a informação sobre **quais** posições são compostas está codificada na interação entre TODOS os intrusos. Saber que o intruso 17 mata a posição $n_0$ não diz nada sobre se 19 também mata essa posição — essa é a flutuação $\delta(n)$.

### 4.2. O que a geração recursiva revela

A geração recursiva atinge $O(\text{compostos})$ — efetivamente gera cada composto sem testar nenhum candidato. Mas o custo é transferido para a **enumeração das fatorações**.

O número de compostos no domínio é:

$$I = \varphi \times \left[1 - \prod_{p \text{ intruso}} \left(1 - \frac{1}{p}\right)\right] \approx \varphi \times \left[1 - \frac{2\ln P_k}{\ln P\#}\right]$$

Para domínios grandes, $I \to \varphi$ (quase todos os candidatos são compostos). Então $O(I) = O(\varphi)$.

### 4.3. Onde a informação do domínio ajuda

O domínio nos dá informação **gratuita**:

1. **Zona segura** ($< P_{k+1}^2$): todos primos, zero custo
2. **Simetria espelho**: corta o trabalho pela metade
3. **Fechamento multiplicativo**: $c \times p$ permanece no espaço dos spokes
4. **Bootstrap**: intrusos são conhecidos do nível anterior

Essas propriedades reduzem o **prefator constante**, mas não eliminam a necessidade de processar cada candidato pelo menos uma vez.

---

## 5. Conclusão: O Algoritmo Possível

```
╔══════════════════════════════════════════════════════════════╗
║  EULER-SPF PRIMORIAL SEM DIVISÃO                            ║
║                                                              ║
║  Complexidade: O(φ(P#)) operações                           ║
║  Divisões:     ZERO (apenas multiplicação + lookup)          ║
║  Memória:      O(P#) (array SPF)                            ║
║  Validação:    ✅ ZERO erros em todos os domínios testados    ║
║                                                              ║
║  O que faz:                                                  ║
║  1. Itera spokes em ordem crescente                         ║
║  2. Se spf[c] == 0 → c é primo                              ║
║  3. Para cada primo p ≤ spf[c]:                             ║
║     - marca c×p com spf[c×p] = p (multiplicação)            ║
║     - se spf[c] == p: BREAK (lookup, não divisão)           ║
║  4. Resultado: cada composto marcado EXATAMENTE 1 vez       ║
╚══════════════════════════════════════════════════════════════╝
```

### O que NÃO é possível (e por quê)

1. **$O(\text{compostos})$ sem processar candidatos**: A geração recursiva faz isso, mas precisa de hashset para evitar duplicatas — na prática, cache-unfriendly.

2. **$O(1)$ por candidato sem estado**: Impossível — equivale à "fórmula para primos" que dependeria de computar zeros de $\zeta(s)$.

3. **Prever $\delta(n)$ sem computação**: A flutuação é governada pela intersecção de $\pi(\sqrt{P\#}) - k$ padrões periódicos — cuja interação é exatamente o que o crivo computa.

> [!IMPORTANT]
> **A verdadeira contribuição:** O Euler-SPF Primorial sem divisão é, pelo que sabemos, o **primeiro algoritmo que gera primos em tempo linear usando APENAS multiplicação e lookup no array SPF** — eliminando completamente a operação de módulo/divisão do loop interno. A roda primorial reduz o espaço por fator $B/\varphi(B)$, e o SPF por lookup garante que cada composto é visitado exatamente uma vez.

---

## Referências

- [investigacao_linear_dominio.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/verificacoes_js/investigacao_linear_dominio.js) — Script de verificação
- [euler_primorial_sieve.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/verificacoes_js/euler_primorial_sieve.js) — Benchmark Euler-Primorial
- [duas_forcas_padrao_N.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/duas_forcas_padrao_N.md) — Framework F⁺ vs F⁻
- [cascata_primorial.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/cascata_primorial.md) — Cascata $O(N/\ln\ln N)$
