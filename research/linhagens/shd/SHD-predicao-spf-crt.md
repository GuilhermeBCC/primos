---
id: SHD-predicao-spf-crt
tipo_documento: avaliacao.relatorio_validacao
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
> - **origem legada:** `obsidian/brain/shared/teorias/predicao_spf_crt.md`
> - **digest da origem:** `1191f20e8be92696…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `referencia_primaria`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: predicao_spf.js, escalabilidade_crt.js, validacao_rigorosa_crt.js, diagnostico_v4.js

---
# Predição O(1) do SPF via CRT — Fundamentos e Funcionamento

> **Guilherme Farias Lima** — UFPA — 2026-04-29  
> Validado com 8 testes rigorosos (V1-V8), zero erros dentro do domínio.

---

## 1. O Problema

Dado um número $s$ que é coprimo a um primorial $P\# = 2 \times 3 \times 5 \times \cdots \times P_k$ (um "spoke" da roda primorial), queremos saber:

1. $s$ é **primo** ou **composto**?
2. Se composto, qual é seu **menor fator primo** (SPF — *Smallest Prime Factor*)?

A abordagem clássica testa $s$ contra cada primo ("intruso") do domínio, custando $O(J)$ operações onde $J$ é o número de intrusos. Queremos custo $O(1)$.

---

## 2. Conceitos Fundamentais

### 2.1. Domínio Primorial

O **domínio** de nível $k$ é o intervalo $[1, P_k\#)$. Dentro dele:

- **Spokes** são os $\varphi(P_k\#)$ números coprimos ao primorial
- **Intrusos** são os primos entre $P_{k+1}$ e $\lfloor\sqrt{P_k\#}\rfloor$
- Todo composto entre os spokes tem **todos os seus fatores primos** entre os intrusos

**Exemplo concreto — $P\# = 30030 = 2 \times 3 \times 5 \times 7 \times 11 \times 13$:**

| Propriedade | Valor |
|------------|-------|
| $\varphi(30030)$ | 5.760 spokes |
| Intrusos | 34 primos: 17, 19, 23, 29, ..., 173 |
| Primos no domínio | 3.242 |
| Compostos no domínio | 2.517 |

### 2.2. Menor Fator Primo (SPF)

O SPF de um composto $s$ é o **menor primo que divide $s$**. Dentro do domínio, como $s$ é coprimo a $P\#$, o SPF é necessariamente um dos intrusos.

Exemplos em $P\# = 30030$:

| $s$ | Fatoração | SPF |
|-----|-----------|-----|
| 289 | $17 \times 17$ | 17 |
| 323 | $17 \times 19$ | 17 |
| 437 | $19 \times 23$ | 19 |
| 529 | $23 \times 23$ | 23 |
| 4.757 | $29 \times 164 + 1$ | Verificar... |

### 2.3. Teorema Chinês dos Restos (CRT)

O CRT garante que, dados $m_1, m_2, \ldots, m_K$ dois a dois coprimos, a função:

$$\phi: \mathbb{Z} \to \mathbb{Z}_{m_1} \times \mathbb{Z}_{m_2} \times \cdots \times \mathbb{Z}_{m_K}$$
$$\phi(s) = (s \bmod m_1,\; s \bmod m_2,\; \ldots,\; s \bmod m_K)$$

é uma **bijeção** módulo $M = m_1 \times m_2 \times \cdots \times m_K$.

**Consequência:** se $M > |\text{compostos}|$, cada composto tem um **vetor de resíduos único**.

---

## 3. A Descoberta — Passo a Passo

### Passo 1: Escolher K intrusos

Tomamos os $K$ primeiros intrusos do domínio. Para $P\# = 30030$:

$$K = 4: \quad p_1 = 17,\; p_2 = 19,\; p_3 = 23,\; p_4 = 29$$

O **período CRT** é o produto:

$$M = 17 \times 19 \times 23 \times 29 = 215.441$$

### Passo 2: Mapear cada composto à sua classe de resíduo

Para cada composto $s$ no domínio, calculamos $r = s \bmod M$:

| $s$ | $r = s \bmod 215441$ | SPF real |
|-----|---------------------|----------|
| 289 | 289 | 17 |
| 323 | 323 | 17 |
| 361 | 361 | 19 |
| 437 | 437 | 19 |
| 529 | 529 | 23 |
| ... | ... | ... |

### Passo 3: Verificar unicidade

A pergunta decisiva: **dentro de cada classe de resíduo $r$, todos os compostos têm o mesmo SPF?**

Se sim, podemos construir a tabela $T[r] = \text{SPF}$.

**Resultado empírico:**

| K | Período $M$ | Classes com compostos | Determinísticas (SPF único) |
|---|------------|----------------------|----------------------------|
| 1 | 17 | 17 | 1 (5.9%) |
| 2 | 323 | 323 | 36 (11.1%) |
| 3 | 7.429 | 2.341 | 2.274 (97.1%) |
| **4** | **215.441** | **2.517** | **2.517 (100%)** ✅ |

Com $K = 4$, **100%** das classes são determinísticas!

### Passo 4: Construir a tabela

```
T = array de 215.441 entries (inicializado com 0)

Para cada spoke s no domínio [1, P#):
    Se s é composto:
        r = s % 215441
        T[r] = SPF(s)
```

A tabela ocupa $215.441 \times 1\text{ byte} \approx 210\text{ KB}$ — cabe no cache L2.

### Passo 5: Usar a tabela

Para classificar qualquer candidato $s \in [1, P\#)$:

```
r = s % 215441          ← UMA divisão modular
spf = T[r]              ← UM lookup de array

Se spf == 0: s é PRIMO
Se spf > 0:  s é COMPOSTO, menor fator primo = spf
```

**Custo: $O(1)$ — uma divisão + um lookup.**

---

## 4. Por Que Funciona — A Matemática

### 4.1. Condição necessária: Pigeonhole

Para que a tabela seja determinística, precisamos que nenhuma classe de resíduo contenha dois compostos com SPFs diferentes. Condição necessária:

$$M = \prod_{i=1}^{K} p_i > |\text{compostos no domínio}|$$

Para $P\# = 30030$: $17 \times 19 \times 23 = 7.429 > 2.517$ ✅

Isso garante que a tabela tem **mais classes que compostos** — a ocupação é esparsa (~1.2%).

### 4.2. Condição suficiente: Separação de SPFs

A condição de Pigeonhole é necessária mas não suficiente. Precisamos também que compostos com **SPFs diferentes** caiam em **classes diferentes**.

Dois compostos $s_1, s_2$ com $s_1 \equiv s_2 \pmod{M}$ implicam:

$$s_1 \equiv s_2 \pmod{p_i} \quad \forall\; i = 1, \ldots, K$$

Se $\text{SPF}(s_1) = p_j$ (um dos K intrusos), então $p_j | s_1$, logo $s_1 \equiv 0 \pmod{p_j}$. Como $s_1 \equiv s_2 \pmod{p_j}$, temos $p_j | s_2$ também. Então $\text{SPF}(s_2) \leq p_j$.

**Caso 1:** Se $\text{SPF}(s_1)$ e $\text{SPF}(s_2)$ são **ambos** entre $p_1, \ldots, p_K$:
- Se $\text{SPF}(s_1) = p_j$, então $p_j | s_2$, então $\text{SPF}(s_2) \leq p_j$
- Se $\text{SPF}(s_2) = p_i$, então $p_i | s_1$, então $\text{SPF}(s_1) \leq p_i$
- Logo $p_j \leq p_i$ e $p_i \leq p_j$, portanto $p_i = p_j$ ✅

> **Conclusão do Caso 1:** Se ambos SPFs estão entre os K intrusos escolhidos, a classe é automaticamente determinística. Isso é uma **consequência direta do CRT**.

**Caso 2:** Se $\text{SPF}(s_1) = p_j \in \{p_1,...,p_K\}$ mas $\text{SPF}(s_2) = q \notin \{p_1,...,p_K\}$:
- $q > p_K$ (pois $q$ não está entre os K primeiros)
- $s_1 \equiv s_2 \pmod{p_j}$ e $p_j | s_1$, logo $p_j | s_2$
- Mas $\text{SPF}(s_2) = q > p_K \geq p_j$, contradição pois $p_j | s_2$ e $p_j < q$

> **Conclusão do Caso 2:** Impossível! Se os K intrusos são os **menores**, nenhum composto na mesma classe pode ter SPF fora do grupo.

**Caso 3:** Se $\text{SPF}(s_1) = q_1 \notin \{p_1,...,p_K\}$ e $\text{SPF}(s_2) = q_2 \notin \{p_1,...,p_K\}$ com $q_1 \neq q_2$:
- Nenhum dos K intrusos divide $s_1$ nem $s_2$
- As congruências $s_1 \equiv s_2 \pmod{p_i}$ são satisfeitas com $p_i \nmid s_1$ e $p_i \nmid s_2$
- É possível que $q_1 \neq q_2$ — **este é o caso onde ambiguidade pode ocorrer**

Na prática, o Caso 3 é resolvido quando $M > |\text{compostos}|$ porque a esparsidade garante que cada classe tem no máximo 1 composto (e portanto SPF único). Empiricamente, $K = K_{\text{pigeonhole}} + 1$ sempre bastou.

### 4.3. Por que $K/J$ decresce

| Quantidade | Crescimento |
|-----------|-------------|
| $J$ (intrusos) | $\sim \pi(\sqrt{P\#}) \sim \frac{2\sqrt{P\#}}{\ln P\#}$ — polinomial |
| Compostos | $\sim \varphi \times (1 - \prod(1-1/p))$ — polinomial |
| $\prod_{i=1}^K p_i$ | $\sim e^{K \ln K}$ — **exponencial** |

O produto dos intrusos cresce exponencialmente, mas os compostos crescem polinomialmente. Então $K$ cresce como $O(\ln |\text{compostos}|)$ — **logaritmicamente**. Como $J$ cresce polinomialmente, a razão $K/J \to 0$.

---

## 5. Limitações Validadas

### 5.1. Não é periódica (V4)

A tabela é válida **apenas dentro de $[1, P\#)$**. Para $n > P\#$:
- Os intrusos do domínio são primos $\leq \sqrt{P\#}$
- $n$ pode ter fatores primos $> \sqrt{P\#}$ que **não são intrusos**
- Exemplo: $30049 = 151 \times 199$, ambos $> \sqrt{30030} \approx 173$

### 5.2. Cobertura fora do domínio

Empiricamente, para compostos em $[P\#, 2P\#)$:
- **93.9%** têm pelo menos um fator $\leq \sqrt{P\#}$ → tabela os identifica como compostos
- **6.1%** têm todos os fatores $> \sqrt{P\#}$ → tabela falha (marca como primo)

### 5.3. Uso prático como pré-filtro

Em crivos segmentados, a tabela serve como **primeiro estágio**:
1. Consultar $T[s \bmod M]$ → elimina ~94% dos compostos em $O(1)$
2. Crivo convencional para candidatos sobreviventes → trata os ~6% restantes

---

## 6. Algoritmo Completo

```
ENTRADA: P# (primorial), baseRoots (primos da base)
SAÍDA:   tabela T tal que T[s % M] = SPF(s) para todo spoke s em [1, P#)

── PRÉ-COMPUTAÇÃO (uma vez) ──

1. Calcular intrusos = primos entre P_{k+1} e √P#
2. Escolher K primeiros intrusos: p₁, p₂, ..., p_K
3. Calcular período M = p₁ × p₂ × ... × p_K
4. Inicializar T[0..M-1] = 0

5. Para cada spoke s em [1, P#):
     Se s > 1 e s é composto:
       r = s % M
       T[r] = SPF(s)
     
   Custo: O(φ × J) para computar SPFs via crivo

── CONSULTA (O(1) por candidato) ──

6. Para classificar qualquer spoke s em [1, P#):
     r = s % M
     Se T[r] == 0: s é PRIMO
     Se T[r] > 0:  s é COMPOSTO, SPF = T[r]
```

### Requisitos de memória

| $P\#$ | $M$ (período) | Memória |
|-------|-------------|---------|
| 210 | 11 | 11 bytes |
| 2.310 | 4.199 | 4 KB |
| 30.030 | 215.441 | **210 KB** |

---

## 7. Exemplo Completo Trabalhado

**Domínio:** $P\# = 2310 = 2 \times 3 \times 5 \times 7 \times 11$

**Intrusos (J=10):** 13, 17, 19, 23, 29, 31, 37, 41, 43, 47

**Escolha K=3:** $p_1 = 13, p_2 = 17, p_3 = 19$

**Período:** $M = 13 \times 17 \times 19 = 4199$

### Construção da tabela

| Spoke $s$ | É primo? | $r = s \bmod 4199$ | SPF | $T[r]$ |
|-----------|----------|-------------------|-----|--------|
| 169 | Não ($13^2$) | 169 | 13 | 13 |
| 221 | Não ($13 \times 17$) | 221 | 13 | 13 |
| 247 | Não ($13 \times 19$) | 247 | 13 | 13 |
| 289 | Não ($17^2$) | 289 | 17 | 17 |
| 323 | Não ($17 \times 19$) | 323 | 17 | 17 |
| 361 | Não ($19^2$) | 361 | 19 | 19 |
| 391 | Não ($17 \times 23$) | 391 | 17 | 17 |
| 437 | Não ($19 \times 23$) | 437 | 19 | 19 |
| 529 | Não ($23^2$) | 529 | 23 | 23 |
| ... | ... | ... | ... | ... |
| 127 | Sim | 127 | — | 0 |
| 131 | Sim | 131 | — | 0 |

### Consulta

Queremos classificar $s = 667$:

1. $r = 667 \bmod 4199 = 667$
2. $T[667] = 23$ ← lookup $O(1)$
3. Verificação: $667 = 23 \times 29$ ✅ (SPF = 23)

Queremos classificar $s = 673$:

1. $r = 673 \bmod 4199 = 673$
2. $T[673] = 0$ ← lookup $O(1)$
3. $s$ é **PRIMO** ✅

---

## 8. Propriedade de Independência (V5)

A descoberta **não depende de escolher os primeiros K intrusos**. Qualquer subconjunto de K intrusos suficientemente grande funciona:

| Subconjunto (P#=30030, K=4) | Período | 100% determinístico? |
|-----------------------------|---------|---------------------|
| {17, 19, 23, 29} (primeiros) | 215.441 | ✅ |
| {157, 163, 167, 173} (últimos) | 739.349.581 | ✅ |
| {17, 53, 97, 139} (espaçados) | 12.148.183 | ✅ |

A razão: qualquer conjunto de K primos com produto $> |\text{compostos}|$ cria classes suficientemente esparsas para evitar colisões de SPF.

---

## 9. Relação com o Framework das Duas Forças

No modelo $F^+ / F^-$:

- $F^+$ (força construtiva): gera os candidatos coprimos (spokes)
- $F^-$ (força destrutiva): elimina compostos via intrusos

A tabela CRT é a **codificação comprimida de $F^-$**: em vez de aplicar cada intruso separadamente, codificamos o efeito de TODOS os intrusos numa única tabela indexada por resíduo modular.

$$\underbrace{F^-(s)}_{\text{34 testes}} \quad\longrightarrow\quad \underbrace{T[s \bmod M]}_{\text{1 lookup}}$$

A compressão é possível porque $K \ll J$ — poucos intrusos contêm toda a informação necessária para determinar o SPF.

---

## Referências

- [duas_forcas_padrao_N.md](duas_forcas_padrao_N.md) — Framework F⁺ vs F⁻, seção 9.5
- [predicao_spf.js](../../verificacoes_js/predicao_spf.js) — Descoberta original (6 hipóteses)
- [escalabilidade_crt.js](../../verificacoes_js/escalabilidade_crt.js) — Escalabilidade K/J
- [validacao_rigorosa_crt.js](../../verificacoes_js/validacao_rigorosa_crt.js) — 8 testes V1-V8
- [diagnostico_v4.js](../../verificacoes_js/diagnostico_v4.js) — Limitação de periodicidade
