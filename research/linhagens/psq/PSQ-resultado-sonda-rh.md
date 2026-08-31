---
id: PSQ-resultado-sonda-rh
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_sonda_rh.md`
> - **digest da origem:** `ee0fbe5d9744f850…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `referencia_primaria`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: sonda_rh.cpp

---
# Sonda RH: 6 Testes Independentes via Fita Binária — Resultados

> **Data:** 2026-05-08
> **Código:** `codigo/sonda_rh.cpp`
> **Escala:** 148.933 primos até 2×10⁶
> **Resultado:** 6/6 consistentes com RH

---

## Resumo

| Teste | Métrica | Max observado | Limite RH | Status |
|-------|---------|--------------|-----------|--------|
| T1 | \|π(x)-li(x)\|/√x | 0.284 | C×ln(x) ~7 | ✓ |
| T2 | \|M(x)\|/√x | 0.230 | → 0 | ✓ |
| T3 | \|ψ(x)-x\|/√x | 0.413 | ln²(x) ~211 | ✓ |
| T4 | Nicolas ratio | 1.010 | > 1.0 | ✓ |
| T5 | var/mean² gaps | 0.674 | O(1) | ✓ |
| T6 | Skewes sign changes | 0 | finito | ✓ |

---

## T1: |π(x) - li(x)| / √x — LIMITADO

RH é equivalente a: |π(x) - li(x)| = O(√x × ln x)

A fita mede π(x) = popcount (EXATO). O desvio normalizado:

```
x=10³:  0.284
x=10⁴:  0.164
x=10⁵:  0.116
x=10⁶:  0.114
x=2M:   0.075
```

O ratio **decresce** — muito mais conservador que o limite RH.
Na escala testada, |π-li|/√x está 30-50× abaixo do limite teórico.

**Para a fita:** cada popcount de um segmento dá π(x) exato.
A fórmula li(x) é a melhor aproximação, mas o popcount É π(x).

---

## T2: |M(x)| / √x — LIMITADO

A função de Mertens M(x) = Σ μ(n) está ligada a RH:
RH ⟺ |M(x)| = O(x^{1/2+ε}) para todo ε > 0.

```
x=10³:  0.063
x=10⁴:  0.230 (máximo)
x=10⁵:  0.152
x=10⁶:  0.212
x=2M:   0.175
```

Oscila abaixo de 0.23 — bem abaixo de √x. **Não diverge.**

**Nota:** A conjectura de Mertens (|M(x)| < √x para todo x) é
FALSA — Odlyzko & te Riele (1985) provaram que falha para x grande.
Mas RH não requer isso — apenas que |M(x)| = O(x^{1/2+ε}).

---

## T3: |ψ(x) - x| / √x — LIMITADO

ψ(x) = Σ Λ(n) é a soma de von Mangoldt. RH ⟺ |ψ(x)-x| = O(√x × ln²x).

```
x=10³:  0.105
x=10⁵:  0.163
x=10⁶:  0.413 (máximo)
x=2M:   0.081
```

Muito abaixo do limite teórico (ln²x ≈ 190-211 nesta escala).

**Para a fita:** ψ(x) = Σ ln(p) sobre posições de bits ligados na
fita + contribuições de potências de primos. Medição exata.

---

## T4: Nicolas — SATISFEITO

Nicolas (1983): RH ⟺ ∏(p/(p-1)) > e^γ × ln(ln(P#)) para todo P.

Na fita: ∏(p/(p-1)) = 1/density = (len×30)/popcount.

```
P=5:    ratio = 1.720 > 1  ✓
P=29:   ratio = 1.140 > 1  ✓
P=97:   ratio = 1.054 > 1  ✓
P=499:  ratio = 1.017 > 1  ✓
P=997:  ratio = 1.010 > 1  ✓
```

O ratio converge para 1 por cima — sempre > 1.
**Se algum dia ratio ≤ 1 para algum primorial, RH seria FALSA.**

Este é o teste mais direto via fita: basta construir a fita primorial,
medir popcount, calcular density = popcount/(len×30), e verificar
se 1/density > e^γ × ln(ln(P#)).

---

## T5: var/mean² dos gaps — ESTABILIZA

```
primos<10⁴:   var/mean² = 0.521
primos<10⁵:   var/mean² = 0.592  (Δ=0.071)
primos<5×10⁵: var/mean² = 0.637  (Δ=0.045)
primos<10⁶:   var/mean² = 0.651  (Δ=0.015)
primos<2×10⁶: var/mean² = 0.674  (Δ=0.023)
```

Os incrementos Δ são decrescentes (0.071→0.023), sugerindo convergência
para um valor finito (~0.7-0.8). RH implica que a distribuição de gaps
é "tão regular quanto possível" — var/mean² limitado.

---

## T6: Skewes — 0 mudanças de sinal

π(x) < li(x) para todo x ≤ 2×10⁶. Skewes provou que eventualmente
π(x) > li(x) (primeira mudança estimada em ~10^316). Nenhuma
mudança observada na escala testada — consistente.

---

## O que a fita oferece que fórmulas não oferecem

| Aspecto | Fórmula assintótica | Fita binária |
|---------|--------------------|-|
| π(x) | ~ x/ln(x) ± termos | popcount = EXATO |
| ψ(x) | ~ x ± O(√x ln²x) | Σ ln(bits) = EXATO |
| M(x) | ~ O(x^{1/2+ε}) | Σ μ(n) = EXATO |
| Nicolas | requer ∏(p/(p-1)) | 1/density = EXATO |
| Gaps | modelos estocásticos | lista completa |

**A fita não tem termos de erro.** Cada medição é exata.
Se houver um desvio de RH, a fita o detecta ANTES de qualquer
fórmula assintótica perceber.

---

## O caminho para escalar

```
Escala atual: 2×10⁶ (148k primos)  ← AQUI
         ↓
10⁹ (50M primos) via streaming     ← próximo
         ↓
10¹² (37B primos) via Motor Binário
         ↓
10¹⁵+ → zona onde desvios de RH seriam detectáveis
```

Para cada escala, os 6 testes são re-executados. Se algum
divergir sistematicamente, é evidência contra RH.

O teste T4 (Nicolas) é o mais eficiente via fita: requer
apenas UMA medição de popcount por nível primorial.

---

## Conexão com a ponte Mat↔CS

A sonda RH é a aplicação mais profunda da ponte bidirecional:

- **CS→Mat:** A fita mede π, ψ, M, Nicolas EXATAMENTE
- **Mat→CS:** RH prevê limites para essas medições
- **Se os limites forem violados:** descoberta computacional que
  nenhuma prova analítica poderia substituir
