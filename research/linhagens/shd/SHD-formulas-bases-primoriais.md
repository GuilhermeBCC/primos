---
id: SHD-formulas-bases-primoriais
tipo_documento: formal.derivacao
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
> - **origem legada:** `obsidian/brain/shared/teorias/formulas_bases_primoriais.md`
> - **digest da origem:** `a02f7757a98f737c…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: investigacao_bases_primoriais.js

---
# Fórmulas para as Bases Primoriais

> **Investigação** — 2026-04-28
> Script: [investigacao_bases_primoriais.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/investigacao_bases_primoriais.js)

---

## A Sequência

$$2, \quad 6, \quad 30, \quad 210, \quad 2310, \quad 30030, \quad 510510, \quad 9699690, \quad \ldots$$

Essas são as bases do sistema de coordenadas da Tabela 4. A questão: **existe uma fórmula que gera essa sequência sem precisar saber os primos de antemão?**

---

## Fórmula 1: Recursiva Pura (EXATA, sem lista de primos)

$$\boxed{P_1 = 2, \qquad P_{k+1} = P_k \times \min\{m > 1 : \gcd(m, P_k) = 1\}}$$

Em palavras: **o próximo primorial é o anterior vezes o menor número coprimo ao anterior.**

### Verificação

| $k$ | $P_k$ | Menor coprimo > 1 | $P_{k+1}$ | ✅ |
|-----|--------|-------------------|-----------|---|
| 1 | 2 | 3 (gcd(3,2)=1) | 6 | ✅ |
| 2 | 6 | 5 (gcd(5,6)=1) | 30 | ✅ |
| 3 | 30 | 7 (gcd(7,30)=1) | 210 | ✅ |
| 4 | 210 | 11 (gcd(11,210)=1) | 2310 | ✅ |
| 5 | 2310 | 13 (gcd(13,2310)=1) | 30030 | ✅ |

> **Esta fórmula NÃO precisa de uma lista de primos.** O próximo primo emerge *automaticamente* como o menor coprimo de $P_k$. A sequência de primos é um **subproduto** da geração dos primorials — não o contrário!

### Por que funciona

O menor inteiro > 1 que é coprimo a $P_k = p_1 \times p_2 \times \cdots \times p_k$ não pode ser divisível por nenhum $p_i$, logo é primo (se fosse composto $= ab$, tanto $a$ quanto $b$ seriam coprimos a $P_k$, mas menores que ele — contradição com a minimalidade).

**Nota:** "menor não-divisor de $P_k$" NÃO funciona — pega compostos como 4, 9, etc. A chave é **coprimo**, não "não-divisor".

---

## Fórmula 2: Via Chebyshev (Assintótica)

$$\boxed{P_k\# = e^{\theta(p_k)}, \qquad \theta(p_k) = \sum_{i=1}^{k} \ln p_i \sim p_k}$$

| $k$ | $p_k$ | $\ln(P_k\#)$ | $p_k$ | Razão $\ln(P\#)/p_k$ |
|-----|--------|---------------|-------|----------------------|
| 3 | 5 | 3.401 | 5 | 0.680 |
| 5 | 11 | 7.745 | 11 | 0.704 |
| 8 | 19 | 16.088 | 19 | 0.847 |
| 10 | 29 | 22.590 | 29 | 0.779 |

Pelo PNT: $\theta(x) \sim x$, logo $P_k\# \sim e^{p_k}$. A convergência é lenta (~20% de erro para $k=10$).

Usando $p_k \sim k \ln k$: $$P_k\# \sim e^{k \ln k}$$

---

## Fórmula 3: Via Mertens (Assintótica c/ constante)

$$\boxed{P_k\# \approx \varphi(P_k\#) \times e^{\gamma} \times \ln(p_k)}$$

onde $\gamma \approx 0.5772$ é Euler-Mascheroni e $\varphi(P_k\#) = \prod (p_i - 1)$.

| $k$ | $P_k\#$ | Aproximação | Erro |
|-----|---------|-------------|------|
| 5 | 2310 | 2050 | -11.3% |
| 8 | 9699690 | 8699596 | -10.3% |
| 10 | 6469693230 | 6128561294 | -5.3% |
| 12 | 7420738134810 | 7097716239562 | -4.4% |

Converge lentamente para exatidão. O erro é $O(1/\ln p_k)$.

---

## Fórmula 4: Via Série Geométrica (ζ parcial)

$$\boxed{\frac{P_k\#}{\varphi(P_k\#)} = \prod_{i=1}^{k} \frac{p_i}{p_i - 1} = \prod_{i=1}^{k} \left(1 + \frac{1}{p_i} + \frac{1}{p_i^2} + \cdots\right)}$$

Esta é a conexão com a série geométrica. Reformulando:

$$P_k\# = \varphi(P_k\#) \times \prod_{i=1}^{k} \frac{p_i}{p_i-1}$$

E como $\prod p/(p-1) \to \zeta(1) = \infty$, os primorials crescem sem limite.

---

## Fórmula 5: Relação com Fatoriais

$$\frac{p_k!}{P_k\#} = \prod_{\substack{n \leq p_k \\ n \text{ composto}}} n$$

| $k$ | $p_k!$ / $P_k\#$ | Compostos no denominador |
|-----|-------------------|--------------------------|
| 3 | 120/30 = **4** | {4} |
| 4 | 5040/210 = **24** | {4, 6} |
| 5 | 39916800/2310 = **17280** | {4, 6, 8, 9, 10} |

O primorial é o fatorial "sem os compostos". A razão $p_k!/P_k\#$ é o **produto de todos os compostos ≤ $p_k$**.

---

## Achado Especial: P# ± 1 como Geradores de Primos

```
P₁# + 1 = 3      PRIMO ✅
P₂# + 1 = 7      PRIMO ✅
P₃# + 1 = 31     PRIMO ✅
P₄# + 1 = 211    PRIMO ✅
P₅# + 1 = 2311   PRIMO ✅
P₆# + 1 = 30031  composto (59 × 509)
P₇# + 1 = 510511 composto (19 × 97 × 277)

P₂# - 1 = 5      PRIMO ✅
P₃# - 1 = 29     PRIMO ✅
P₅# - 1 = 2309   PRIMO ✅
P₆# - 1 = 30029  PRIMO ✅
```

$P_k\# \pm 1$ é automaticamente coprimo a todos os primos da base (pois $P_k\# \equiv 0 \pmod{p_i}$, logo $P_k\# \pm 1 \not\equiv 0$). Mas NÃO garante primalidade — os primos fora da base podem dividir.

---

## A Fórmula Central: O Gerador Auto-Referencial

A descoberta mais importante é a **Fórmula 1**: o sistema de coordenadas da Tabela 4 se **auto-gera**:

```
Início: P = 2

Passo: olhar para P e perguntar "qual o menor número 
       que NÃO compartilha fatores comigo?"
       
       P=2:    "3 é coprimo a mim"     → P = 2 × 3 = 6
       P=6:    "5 é coprimo a mim"     → P = 6 × 5 = 30  
       P=30:   "7 é coprimo a mim"     → P = 30 × 7 = 210
       P=210:  "11 é coprimo a mim"    → P = 210 × 11 = 2310
```

> **A estrutura não depende dos primos — ela os CRIA.**
> 
> O primorial é o gerador fundamental. Os primos são seu subproduto:
> - $p_{k+1} = \min\{m > 1 : \gcd(m, P_k\#) = 1\}$
> 
> Isso inverte a visão tradicional: não são "os primos que definem os primorials", mas **os primorials que descobrem os primos** — cada nível revela o próximo primo como efeito colateral da auto-expansão.

---

## Conexão com a Série Geométrica

A Fórmula 1 mostra que cada primorial "absorve" o próximo primo. A série geométrica mede o custo dessa absorção:

$$\frac{P_{k+1}\#}{P_k\#} = p_{k+1} \qquad \longleftrightarrow \qquad \frac{1}{1-1/p_{k+1}} = 1 + \frac{1}{p_{k+1}} + \frac{1}{p_{k+1}^2} + \cdots$$

- **Lado esquerdo:** o primorial cresce por fator $p_{k+1}$ (multiplicação discreta)
- **Lado direito:** a série acumula infinitas potências de $1/p_{k+1}$ (soma contínua)

São duais: um é combinatório, o outro é analítico.

---

## Referências Internas

- [investigacao_bases_primoriais.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/investigacao_bases_primoriais.js) — Script de verificação
- [serie_geometrica_primorial.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/serie_geometrica_primorial.md) — Isomorfia série geométrica ↔ cascata
- [formula_conexao_primos.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/formula_conexao_primos.md) — Fórmula de conexão via cascata
- [dominios_primoriais.md](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/teorias/descobertas/dominios_primoriais.md) — Domínios primoriais e construção recursiva
