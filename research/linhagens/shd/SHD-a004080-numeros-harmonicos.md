---
id: SHD-a004080-numeros-harmonicos
tipo_documento: evidencia.fonte_secundaria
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
> - **origem legada:** `obsidian/brain/shared/referencias/A004080_numeros_harmonicos.md`
> - **digest da origem:** `32f745e0460ed50e…`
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
> - **verificação pendente:** documento de referência/compilação — agrega afirmações de terceiros; este rótulo não resume o conteúdo, cada sub-afirmação tem o próprio nível de verificação

---
# OEIS A004080 / A002387 — Limiares da Série Harmônica

> **Referência para a pesquisa** — Compilado em 2026-04-28
> Fonte: [OEIS A004080](https://oeis.org/A004080) e [OEIS A002387](https://oeis.org/A002387)

---

## 1. Definição

**A004080**: Menor $k$ tal que $H(k) \geq n$, onde $H(k) = \sum_{i=1}^{k} \frac{1}{i}$.

**A002387**: Menor $k$ tal que $H(k) > n$ (estritamente maior).

Para $n > 1$, $H(k)$ nunca é inteiro (resultado clássico), portanto as duas sequências **coincidem** a partir de $n = 2$.

---

## 2. Termos da Sequência

$$a(n) = 0, 1, 4, 11, 31, 83, 227, 616, 1674, 4550, 12367, 33617, 91380, 248397, 675214, 1835421, 4989191, 13562027, 36865412, 100210581, 272400600, \ldots$$

### Subsequência nos índices primos (nossos $N_k$)

| $k$ | Primo $p$ | $a(p)$ = nosso $N$ | Verificação |
|-----|-----------|---------------------|-------------|
| 1   | 2         | **4**               | $H(4) = 2.083 \geq 2$ ✓ |
| 2   | 3         | **11**              | $H(11) = 3.020 \geq 3$ ✓ |
| 3   | 5         | **83**              | $H(83) = 5.002 \geq 5$ ✓ |
| 4   | 7         | **616**             | $H(616) = 7.001 \geq 7$ ✓ |
| 5   | 11        | **33617**            | $H(33617) = 11.00002 \geq 11$ ✓ |
| 6   | 13        | **248397**           | $H(248397) = 13.00000 \geq 13$ ✓ |
| 7   | 17        | **13562027**         | $H(13562027) = 17.00000 \geq 17$ ✓ |
| 8   | 19        | **100210581**        | $H(100210581) = 19.00000 \geq 19$ ✓ |

> **Nota:** A OEIS tem 2303 termos calculados (b-file de Robert G. Wilson v). Podemos validar para primos muito maiores.

---

## 3. Fórmulas Assintóticas

### 3.1. Fórmula básica

$$a(n) = e^{n - \gamma + o(1)}$$

— **Charles R. Greathouse IV**, 2009

### 3.2. Razão consecutiva

$$\lim_{n \to \infty} \frac{a(n+1)}{a(n)} = e$$

— **Robert G. Wilson v**, 2001; **Sébastien Dumortier**, 2005

> **Conexão com nossa pesquisa:** Isso confirma diretamente o nosso achado de que $\Delta M / M \to e - 1$ (Seção 13 de `compilacao_todos_achados.md`). Se $a(n+1)/a(n) \to e$, então $(a(n+1) - a(n))/a(n) \to e - 1$.

### 3.3. Conjectura de Hickerson–Cloitre (fórmula fechada)

> **Conjectura** (Dean Hickerson, 2003; Benoit Cloitre, 2002, independentemente):
> Para todo $n \geq 0$:
>
> $$\boxed{a(n) = \left\lfloor e^{n-\gamma} + \frac{1}{2} \right\rfloor}$$

**Justificativa heurística (Hickerson):**

Provou-se que:
$$\ln\!\left(k + \tfrac{1}{2}\right) + \gamma < H(k) < \ln\!\left(k + \tfrac{1}{2}\right) + \gamma + \frac{1}{24k^2}$$

As duas cotas diferem por $\frac{1}{24k^2}$. A probabilidade de existir um inteiro entre elas é $\frac{1}{24k^2}$. Somando sobre $k \geq 2$:

$$\sum_{k=2}^{\infty} \frac{1}{24k^2} = \frac{\pi^2}{144} - \frac{1}{24} \approx 0.02687$$

Muito menor que 1 → provavelmente nunca há contra-exemplo. **Não provado, mas verificado para todos os termos computados.**

### 3.4. Fórmula refinada de Cantrell (>99.995% de probabilidade de ser exata)

$$\boxed{a(n) = \left\lfloor u + \frac{1}{2} - \frac{1}{24u} + \frac{3}{640u^3} \right\rfloor, \qquad u = e^{n-\gamma}}$$

— **David W. Cantrell**, usando inversão da série de Euler-Maclaurin

> **Conexão com nossa pesquisa:** Os termos de correção $-\frac{1}{24u}$ e $+\frac{3}{640u^3}$ são exatamente a inversão dos coeficientes de Bernoulli da expansão de Euler-Maclaurin que documentamos na Seção 2 de `compilacao_todos_achados.md`.

---

## 4. Limites Duplos de Hickerson

Para $k \geq 1$:

$$\ln\!\left(k + \tfrac{1}{2}\right) + \gamma \;<\; H(k) \;<\; \ln\!\left(k + \tfrac{1}{2}\right) + \gamma + \frac{1}{24k^2}$$

Isso é mais preciso que a expansão de Euler-Maclaurin truncada. O argumento de $\ln$ é $k + 1/2$ (não simplesmente $k$), o que elimina o termo $\frac{1}{2N}$ da expansão.

> **Para nós:** Significa que a fórmula $p \approx \ln(N) + \gamma$ pode ser refinada para:
> $$p \approx \ln\!\left(N + \tfrac{1}{2}\right) + \gamma$$
> com erro garantido $< \frac{1}{24N^2}$.

---

## 5. Bibliografia Essencial

### Artigos

| Ref | Autores | Título | Fonte | Ano |
|-----|---------|--------|-------|-----|
| [1] | R. P. Boas, Jr. & J. W. Wrench, Jr. | *Partial sums of the harmonic series* | Amer. Math. Monthly, **78**, 864–870 | 1971 |
| [2] | R. P. Boas | *Partial sums of the harmonic series, II* | Manuscrito (disponível no OEIS) | s.d. |
| [3] | John V. Baxley | *Euler's constant, Taylor's formula, and slowly converging series* | Math. Mag. **65**, 302–313 | 1992 |
| [4] | John A. Rochowicz, Jr. | *Harmonic Numbers: Insights, Approximations and Applications* | Spreadsheets in Education, **8**(2), Art. 4 | 2015 |

### Livros

| Ref | Autores | Título | Páginas | Ano |
|-----|---------|--------|---------|-----|
| [5] | J. H. Conway & R. K. Guy | *The Book of Numbers* | pp. 258–259 | 1996 |
| [6] | R. L. Graham, D. E. Knuth & O. Patashnik | *Concrete Mathematics* | pp. 258–264, 438 | 1989 |
| [7] | N. J. A. Sloane & S. Plouffe | *The Encyclopedia of Integer Sequences* | — | 1995 |
| [8] | I. Stewart | *L'univers des nombres* | p. 54 | 2000 |

### Links diretos (OEIS)

- [Tabela a(n) para n=0..100](https://oeis.org/A004080/b004080.txt) — A004080
- [Tabela a(n) para n=0..2303](https://oeis.org/A002387/b002387.txt) — A002387 (2303 termos!)
- [Boas — Partial sums II (PDF)](https://oeis.org/A002387/a002387_1.pdf)
- [Wrench — Selected Partial Sums (PDF)](https://oeis.org/A002387/a002387_3.pdf)

---

## 6. Sequências Relacionadas Genuínas

| OEIS | Definição | Relação com A004080 |
|------|-----------|---------------------|
| **A002387** | Menor $k$ com $H(k) > n$ | Idêntica a A004080 para $n \geq 2$ |
| **A001620** | Dígitos de $\gamma = 0.57721\ldots$ | A constante central |
| **A006509** | $\lfloor e^n \rfloor$ | Denominador sem correção $\gamma$ |
| **A055980** | $\lfloor e^n / n \rfloor$ | Relacionada ao PNT: $\pi(N) \sim N/\ln N$ |
| **A118050** | Coeficientes da série assintótica para $H^{-1}(n)$ | Base da fórmula de Cantrell |
| **A118051** | Numeradores da expansão de Euler-Maclaurin invertida | Complemento de A118050 |

---

## 7. Sequências que NÃO Relacionam (Coincidências Numéricas)

Várias sequências no OEIS compartilham os primeiros termos $\{1, 4, 11, 31, \ldots\}$ mas são objetos completamente diferentes. A tabela abaixo mostra **exatamente onde divergem**:

| $n$ | **A004080** | **A104743** | **A077995** | **A027115** | **A298300** | **A192312** | **A165993** |
|-----|------------|------------|------------|------------|------------|------------|------------|
|     | $H(k) \geq n$ | $3^n + n$ | $(1-x)/(1-2x-2x^2-x^3)$ | $T(n,0)+\ldots$ | Motzkin-D | Fibonacci-red | $\sum \lfloor j^2/p \rfloor$ |
| 0 | 0 | 1 | 1 | 1 | — | 0 | 0 |
| 1 | 1 | 4 | 1 | 4 | — | 4 | 1 |
| 2 | **4** | **4** | **4** | **4** | **4** | **4** | **4** |
| 3 | **11** | **11** | **11** | **11** | **11** | **11** | **11** |
| 4 | **31** | **30** ❌ | **31** | **31** | **31** | **31** | **31** |
| 5 | **83** | 248 | **88** ❌ | **87** ❌ | **87** ❌ | **70** ❌ | **44** ❌ |
| 6 | **227** | 735 | 249 | 246 | 246 | 150 | 80 |
| 7 | **616** | 2194 | 705 | 700 | 699 | 302 | 103 |

### Onde cada uma diverge da A004080:

| Sequência | Diverge em $n=$ | Motivo |
|-----------|-----------------|--------|
| **A104743** ($3^n + n$) | **4** ($30 \neq 31$) | Fórmula algébrica simples, coincidência em 3 termos |
| **A077995** | **5** ($88 \neq 83$) | Recorrência linear $a(n)=2a(n-1)+2a(n-2)+a(n-3)$ |
| **A027115** | **5** ($87 \neq 83$) | Triangulo de Kimberling |
| **A298300** | **5** ($87 \neq 83$) | Números de Motzkin tipo Coxeter-D |
| **A192312** | **5** ($70 \neq 83$) | Redução Fibonacci de $(3n-2)$ |
| **A165993** | **5** ($44 \neq 83$) | Somas de resíduos quadráticos mod $p$ |

> **Conclusão:** Todas divergem em $n = 4$ ou $n = 5$. A coincidência nos termos $\{4, 11, 31\}$ é puramente acidental — os mecanismos geradores são completamente distintos. **Nenhuma dessas sequências tem relação com a série harmônica ou com primos.**

---

## 8. Conexões com Nossa Pesquisa

### 8.1. Confirmações

| Nosso achado | O que A004080/A002387 confirma |
|-------------|-------------------------------|
| $N \approx e^{p-\gamma}$ | ✅ Formalizado como $a(n) = e^{n-\gamma+o(1)}$ (Greathouse 2009) |
| $N/e^p \to e^{-\gamma} = 0.561459$ | ✅ Consequência imediata da fórmula acima |
| $\Delta M / M \to e - 1$ | ✅ $a(n+1)/a(n) \to e$ (Wilson 2001, Dumortier 2005) |
| Correção Euler-Maclaurin com $1/(2N)$ | ✅ Refinada por Hickerson: $\ln(N+1/2)+\gamma$ elimina esse termo |

### 8.2. Refinamentos que podemos adotar

| Nossa versão | Versão refinada |
|-------------|-----------------|
| $N \approx e^{p-\gamma}$ | $N = \lfloor e^{p-\gamma} + 1/2 \rfloor$ (Hickerson–Cloitre) |
| $p \approx \ln(N) + \gamma$ | $p \approx \ln(N + 1/2) + \gamma$, com erro $< 1/(24N^2)$ |
| Correção EM: $\ln(N)+\gamma+1/(2N)$ | Cantrell: $\lfloor u + 1/2 - 1/(24u) + 3/(640u^3) \rfloor$ |

### 8.3. O que é exclusivamente nosso

| Aspecto | Presente no OEIS? |
|---------|-------------------|
| Restringir $n$ aos primos e interpretar como "harmônica atingindo primos" | ❌ Não |
| Conectar com primorial $P\#$, Tabela 4, DNA Primorial | ❌ Não |
| Interpretar $e^{-\gamma}$ como constante de Mertens unificando $N/e^p$ e $\varphi(P\#)/P\#$ | ❌ Não |
| Modelo probabilístico do lixo (spoke × trash × ln) | ❌ Não |
| Motor dos Primos como operação recursiva única | ❌ Não |

---

## 9. Sequências Auxiliares para Exploração Futura

| OEIS | Definição | Possível uso |
|------|-----------|-------------|
| **A046024** | Menor $k$ tal que $\sum_{i=1}^{k} 1/p_i \geq n$ | Análogo de A004080 mas com soma sobre primos (cresce como $e^{e^n}$!) |
| **A056903** | Índices $n$ onde o numerador de $H(n)$ é primo | Primos escondidos na harmônica |
| **A007340** | $\lfloor e^{n-\gamma} + 1/2 \rfloor$ | A conjectura de Hickerson materializada |
| **A014537** | Dígitos da constante $e^{-\gamma}$ | Nossa constante central 0.561459... |

---

## Referências Internas

- [compilacao_todos_achados.md](../compilacao_todos_achados.md) — Seções 1, 2, 13
- [base_de_tudo_harmonica_primos.md](../base_de_tudo_harmonica_primos.md) — Fundamentação teórica
- [euler-riemann.md](../euler-riemann.md) — Produto de Euler e conexão ζ(s)
