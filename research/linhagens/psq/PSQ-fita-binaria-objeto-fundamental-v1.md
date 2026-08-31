---
id: PSQ-fita-binaria-objeto-fundamental-v1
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/teoria/fita_binaria_objeto_fundamental_v1.md`
> - **digest da origem:** `6a6ad3184aab0acc…`
> - **o original declara:** *"Status:** Todas as afirmações verificadas computacionalmente"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `tese_argumentativa`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`, `referencia_primaria`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: zq4_mertens_bits.cpp, ponte_mat_cs.cpp, pnt_fita.cpp

---
# A Fita Binária como Objeto Fundamental — O PNT é a Aproximação

> **Autor:** Guilherme Farias Lima
> **Data:** 2026-05-08
> **Validação computacional:** `codigo/scratch/zq4_mertens_bits.cpp`, `codigo/scratch/ponte_mat_cs.cpp`, `codigo/scratch/pnt_fita.cpp`
> **Status:** Todas as afirmações verificadas computacionalmente

---

## Tese

O Teorema dos Números Primos (PNT) e a identidade de Mertens são
**aproximações** de uma realidade exata que a fita binária captura
diretamente. A fita não aproxima nada — ela É o objeto real.

A hierarquia é:

```
EXATO (fita)                    APROXIMAÇÃO (análise)
────────────                    ─────────────────────
popcount(fita_k) / (len×30)  →  e^(-γ)/ln(P)     [Mertens, 1874]
popcount(sieve)              →  π(x) ~ x/ln(x)   [PNT, 1896]
Σ ln(bits ligados)           →  θ(x) ~ x          [Chebyshev]
φ(P_k#)/φ(P_{k-1}#) = P-1   →  φ(n) ~ n×∏(1-1/p) [Euler]
entropia(fita) → 1.0         →  primos rarefazem  [PNT]
```

A coluna da esquerda é **exata por construção**.
A coluna da direita é uma **série assintótica** com termos de erro.

---

## 1. O que é exato na fita

### 1.1. O popcount é exato

A fita de nível k contém exatamente φ(P_k#) bits ligados em
P_k# posições representadas. Medido via popcount:

$$\text{popcount}(\text{fita}_k) = \varphi(P_k\#) \quad \text{(inteiro exato)}$$

Verificação computacional (precisão de 15 dígitos):

```
P₄  (7):  popcount = 48           φ(210) = 48         ✓ EXATO
P₅  (11): popcount = 480          φ(2310) = 480        ✓ EXATO
P₆  (13): popcount = 5760         φ(30030) = 5760      ✓ EXATO
P₇  (17): popcount = 92160        φ(510510) = 92160    ✓ EXATO
P₈  (19): popcount = 1658880      φ(9699690) = 1658880 ✓ EXATO
P₁₀ (29): popcount = 1021870080   φ(P₁₀#) = 1021870080 ✓ EXATO
```

Não há arredondamento. Não há termo de erro. O popcount É φ(P#).

### 1.2. A razão é exata

$$\frac{\text{popcount}(\text{fita}_k)}{\text{len}_k \times 30} = \frac{\varphi(P_k\#)}{P_k\#} = \prod_{p \leq P_k}\left(1-\frac{1}{p}\right) \quad \text{(racional exato)}$$

Este é o **lado esquerdo do Produto de Euler**, medido sem cálculo:
apenas contagem de bits dividida pelo comprimento da fita.

### 1.3. A razão consecutiva é exata

$$\frac{\text{popcount}(\text{fita}_k)}{\text{popcount}(\text{fita}_{k-1})} = P_k - 1 \quad \text{(inteiro exato)}$$

Verificado com precisão de máquina para todos os níveis P₄ a P₁₀:
6, 10, 12, 16, 18, 22, 28 — todos exatos.

---

## 2. O que é aproximação no PNT

### 2.1. PNT: π(x) ~ x/ln(x)

O PNT diz que a quantidade de primos até x é *aproximadamente*
x/ln(x). A aproximação tem erro da ordem de x/ln²(x).

Na fita: popcount(sieve até x) dá π(x) **exatamente** — é o
PNT sem erro. A fórmula x/ln(x) é uma aproximação desse popcount.

### 2.2. Mertens: ∏(1-1/p) ~ e^(-γ)/ln(x)

A 3ª identidade de Mertens diz que o produto converge para
e^(-γ)/ln(x) com erro O(1/ln x).

Na fita: popcount/(len×30) dá o produto **exatamente**.
A fórmula e^(-γ)/ln(x) é uma aproximação desse popcount.

Verificado: o erro **relativo do produto de densidade** |density·ln P − e^(−γ)|/e^(−γ) decresce de 23.6% (P=5) para 0.43% (P=997)
e tende a zero como O(1/(ln P)²).

### 2.3. Chebyshev: θ(x) ~ x

θ(x) = Σ ln(p) para p ≤ x. Chebyshev mostrou que θ(x)/x → 1.

Na fita: θ(x) = soma dos logaritmos das posições dos bits ligados.
Medido: θ(100000)/100000 = 0.997 — quase 1, mas não exatamente.
A fita dá θ(x) exato; a aproximação θ(x) ~ x é o PNT.

---

## 3. A inversão de perspectiva

### Visão clássica (Análise → Primos)

```
Teoria analítica define funções (ζ, π, θ, ψ)
    ↓
Derivam aproximações (PNT, Mertens)
    ↓
Aproximações descrevem os primos "de fora"
    ↓
Erro residual é tratado como "ruído"
```

### Visão da fita (Primos → Análise)

```
Primos criam a fita por eliminação binária (AND)
    ↓
Popcount mede grandezas EXATAS (φ, π, θ)
    ↓
As fórmulas analíticas são APROXIMAÇÕES do popcount
    ↓
O "erro" não é ruído — é estrutura não capturada pela assíntota
```

### O que muda

Na visão clássica, o PNT é o resultado principal e os primos são
o objeto de estudo. Na visão da fita, **os primos são o mecanismo
gerador** e o PNT é uma sombra — uma projeção assintótica de uma
realidade discreta e exata.

A fita dá a resposta completa. O PNT é o que sobra quando jogamos
fora os detalhes.

---

## 4. A constante γ: embutida, não criada

### O mecanismo

Cada operação AND contribui ln(1-1/p) para o logaritmo do produto:

$$\ln\left(\frac{\text{popcount}}{\text{len} \times 30}\right) = \sum_{p \leq P_k} \ln\left(1-\frac{1}{p}\right)$$

Pela identidade de Mertens:

$$\sum_{p \leq x} \ln\left(1-\frac{1}{p}\right) = -\gamma - \ln(\ln x) + O\left(\frac{1}{\ln x}\right)$$

Portanto:

$$\gamma = \lim_{k \to \infty} \left[-\ln\left(\frac{\text{popcount}_k}{\text{len}_k \times 30}\right) - \ln(\ln P_k)\right]$$

### Os três níveis

```
Aritmética:  Primos removem múltiplos da reta dos inteiros
             A taxa de remoção é 1/p para cada primo p
                          ↕
Binário:     AND remove bits da fita
             Cada AND preserva fração (1-1/p) dos bits
             Popcount conta os sobreviventes → inteiro exato
                          ↕
Análise:     ln(fração) = Σ ln(1-1/p) → -γ - ln(ln P)
             γ emerge como o "resíduo" da série harmônica logarítmica
```

γ não é criada pelos bits. Ela está **embutida na sequência dos primos**
desde sempre. A soma Σ ln(1-1/p) diverge, mas a parte que diverge
é exatamente ln(ln P). O que sobra — o resíduo — é γ.

A fita binária é o **microscópio** que torna γ visível.
O popcount é a **lente** que foca a medição.

---

## 5. Consequências

### 5.1. Para a teoria dos números

- As identidades analíticas (Mertens, PNT, Chebyshev) são
  **projeções assintóticas** de grandezas exatas mensuráveis
  via operações inteiras
- γ, M, C₂ são propriedades estruturais dos primos,
  não abstrações analíticas — são mensuráveis por contagem
- A entropia da fita convergindo para 1.0 é o PNT codificado
  em teoria da informação

### 5.2. Para a computação

- A fita binária é o **objeto computacional canônico** para
  representar a distribuição de primos
- Operações de hardware (AND, popcount, memcpy) correspondem
  a operações na teoria analítica
- Performance de crivos é previsível via identidades analíticas,
  sem benchmarking empírico

### 5.3. Para a pesquisa

- A ponte é bidirecional: computação verifica matemática,
  matemática otimiza computação
- Novas identidades podem ser **descobertas** medindo propriedades
  da fita que ainda não têm equivalente analítico
- A distribuição de gaps na fita pode conter informação sobre
  zeros da zeta que a análise clássica não captura diretamente

---

## 6. Referências

[1] F. Mertens, "Ein Beitrag zur analytischen Zahlentheorie",
    J. reine angew. Math., vol. 78, pp. 46–62, 1874.

[2] J. Hadamard, "Sur la distribution des zéros de la fonction
    ζ(s) et ses conséquences arithmétiques", Bull. Soc. Math.
    France, vol. 24, pp. 199–220, 1896.

[3] C.-J. de la Vallée-Poussin, "Recherches analytiques sur la
    théorie des nombres premiers", Ann. Soc. Sci. Bruxelles,
    vol. 20, pp. 183–256, 1896.

[4] G.H. Hardy & E.M. Wright, "An Introduction to the Theory of
    Numbers", Oxford University Press, 6th ed., 2008.

---

## 7. Conexão com contribuições anteriores

| Contribuição | Como se conecta |
|-------------|-----------------|
| C06 (Construção recursiva) | memcpy é a clonagem; AND é o filtro → fita exata |
| C07 (Filtro × Anti-filtro) | AND = filtro; popcount mede o resultado exato |
| C10 (Vazio como objeto) | popcount/total = fração do vazio, exata |
| C03 (Intrusos) | Primos que escapam do presieve → scatter → mais ANDs |
| C04 (Zona segura) | Bits ligados abaixo de P_next² são primos com certeza |
| ZQ4 (Mertens via popcount) | Verificação original que abriu esta linha |
| K (Ponte Mat↔CS) | Dicionário bidirecional com 16 traduções |
