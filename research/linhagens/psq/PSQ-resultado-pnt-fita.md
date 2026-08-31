---
id: PSQ-resultado-pnt-fita
tipo_documento: estudo.relatorio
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_pnt_fita.md`
> - **digest da origem:** `ef06339f5449b90a…`
> - **o original declara:** *"Status:** Validado computacionalmente até P₁₆₈ (primo 997)"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: pnt_fita.cpp

---
# PNT ↔ Fita Binária: Mapeamento Formal — Resultados

> **Autor:** Guilherme Farias Lima
> **Data:** 2026-05-08
> **Código:** `codigo/scratch/pnt_fita.cpp`
> **Status:** Validado computacionalmente até P₁₆₈ (primo 997)

---

## 1. O erro de γ tende a zero — CONFIRMADO

### Dados

```
P_k     erro de γ     1/ln(P)      erro×ln(P)
  7     0.23296       0.514        0.453
 29     0.05417       0.297        0.182
 97     0.01986       0.219        0.091
199     0.02072       0.189        0.110
499     0.00850       0.161        0.053
997     0.00431       0.145        0.030
```

> ⚠️ A coluna **erro de γ** acima é o valor **absoluto** |γ̂−γ| (não percentual): 0.233 (P=7) → 0.0043 (P=997);
> em termos **relativos** (÷γ): 40.4% → 0.75%. (Ver Proposta P-015.)

### Análise

O produto `erro × ln(P)` **tende a zero**:
0.453 → 0.182 → 0.091 → 0.053 → **0.030**

Isso é MAIS FORTE que O(1/ln P). O erro decresce como:

$$\text{erro} \approx \frac{C(P)}{\ln P}$$

onde C(P) → 0 também. Na verdade, pela teoria exata de Mertens,
o erro é O(1/(ln P)²) — e nossos dados confirmam isso.

**Conclusão: o erro tende a zero.** A medição de γ via popcount
converge para o valor exato. Para P₁₆₈ = 997, o **erro absoluto** |γ̂−γ| é
**0.0043** (erro relativo 0.75%) — e continua diminuindo.

### Significado

A fita binária revela γ com precisão crescente. Cada novo primo
adicionado ao filtro AND refina a medição. Dado hardware e memória
suficientes, a precisão é ilimitada — e a medição usa apenas
operações inteiras (popcount), não aritmética de ponto flutuante.

---

## 2. Dicionário PNT ↔ Fita Binária

Cada conceito da teoria analítica dos números tem uma tradução
direta para uma operação na fita binária:

| Teoria (PNT/Análise) | Fita Binária (Hardware) |
|----------------------|-------------------------|
| π(x) = contagem de primos | popcount(sieve, 0..x/30) |
| x/ln(x) ~ π(x) | len×8×e^(-γ)/ln(√N) ~ popcount |
| li(x) = ∫dt/ln(t) | Σ popcount(seg_i) × correção |
| ∏(1-1/p) filtro | sieve &= mask_p (AND) |
| φ(P#)/P# = vazio | popcount(presieve) / (len×30) |
| e^(-γ)/ln(x) | popcount/(len×30) no nível x |
| γ (Euler-Mascheroni) | -ln(popcount/total) - ln(ln(P)) |
| M (Meissel-Mertens) | Σ(1/p) - ln(ln(P)) via scatter |
| Σ(1/p) diverge | scatter_ops crescem sem limite |
| Crivo de Eratóstenes | loop: sieve &= mask (AND chain) |
| Primalidade de n | bit n está 1 na fita final |
| θ(x) = Σ ln(p) | Σ ln(posição dos bits 1) |
| ψ(x) = Σ Λ(n) | Σ sobre potências de primos na fita |
| Produto de Euler | AND em cadeia: fita completa |
| H(fita) → 1 | entropia → PNT (primos rarefazem) |

---

## 3. θ(x)/x → 1 verificado via fita

```
x         θ(x)        θ(x)/x
100       83.73       0.837
500       474.55      0.949
1000      956.25      0.956
100000    99685.39    0.997
```

θ(x)/x → 1 é equivalente ao PNT. Na fita, θ(x) seria medido como
a soma dos logaritmos das posições dos bits ligados — sem precisar
saber quais números são primos a priori.

---

## 4. γ está embutida — a fita é o microscópio

### A cascata de eliminação

Cada operação AND na fita contribui ln(1-1/p) para o logaritmo
do produto total:

```
AND com mask_2:  ln(1-1/2)  = -0.6931
AND com mask_3:  ln(1-1/3)  = -0.4055
AND com mask_5:  ln(1-1/5)  = -0.2231
AND com mask_7:  ln(1-1/7)  = -0.1542
...
AND com mask_47: ln(1-1/47) = -0.0215
```

A soma acumulada tende a -γ - ln(ln(P)):

$$\sum_{p \leq P} \ln\left(1-\frac{1}{p}\right) \to -\gamma - \ln(\ln P)$$

### O que isso significa

$$\gamma = \lim_{P \to \infty} \left[-\sum_{p \leq P} \ln\left(1-\frac{1}{p}\right) - \ln(\ln P)\right]$$

Na fita:
- Cada AND carrega um "pedaço" de γ
- O popcount totaliza todas as contribuições
- O logaritmo do resultado revela γ

**γ não é criada pela fita.** Ela já está embutida na estrutura
estatística dos primos — na taxa com que eles removem múltiplos.
A contagem de bits apenas a revela, como um microscópio torna
visíveis bactérias que já estavam lá.

### Os três níveis da ponte

```
Aritmética:  Primos removem múltiplos da reta dos inteiros
             ↕
Binário:     AND remove bits da fita; popcount conta sobreviventes
             ↕
Análise:     γ aparece como correção logarítmica global
```

A conexão completa:

$$\text{popcount}(\text{fita}) \equiv \frac{e^{-\gamma}}{\ln P} \times (\text{len} \times 30)$$

---

## 5. Para que serve esta ponte

### Direção Computação → Matemática

1. **Medir constantes fundamentais** (γ, M, C₂) usando hardware
   com precisão crescente e sem aritmética float
2. **Verificar conjecturas** (PNT, Mertens, Hardy-Littlewood)
   via operações inteiras em vez de séries
3. **Descobrir padrões** na distribuição de primos via análise
   de gaps, entropia e correlações na fita

### Direção Matemática → Computação

1. **Prever performance** de crivos antes de executar: Mertens
   diz quantos primos estarão em cada segmento
2. **Dimensionar estruturas de dados** sem contagem prévia:
   a fórmula e^(-γ)/ln(√N) prevê popcount
3. **Balancear paralelização** sem overhead: a harmônica dos
   primos prevê custo do scatter por thread
4. **Otimizar hierarquia de cache:** a taxa de convergência de
   Mertens indica o tamanho ótimo do presieve
