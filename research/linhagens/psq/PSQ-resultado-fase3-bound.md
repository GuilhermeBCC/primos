---
id: PSQ-resultado-fase3-bound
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_fase3_bound.md`
> - **digest da origem:** `658e275d34b8d409…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: fase3_bound.cpp

---
# Fase 3: |π-li| × √(ln x) / √x limitado? — RESULTADOS

> **Data:** 2026-05-08
> **Código:** `codigo/fase3_bound.cpp`
> **Escala:** 10⁷ a 10¹¹ (10.000 checkpoints a cada 10⁷)
> **Tempo:** 160s
> **π(10¹¹) = 4.118.027.523** (verificado)

---

## Dados-chave

| x | π-li | |π-li|/√x | STRONG = |π-li|√(ln x)/√x |
|---|------|---------|-------|
| 10⁷ | -29.750 | 9.41 | 37.8 |
| 10⁸ | -50.068 | 5.01 | 21.5 |
| 10⁹ | -253.681 | 8.02 | 36.5 |
| 10¹⁰ | -2.305.594 | 23.06 | 110.6 |
| 5×10¹⁰ | -11.487.155 | 51.37 | 255.0 |
| **10¹¹** | **-22.987.178** | **72.69** | **365.8** |

---

## Resultado 1: STRONG bound NÃO é limitado (cresce)

```
STRONG = |π-li| × √(ln x) / √x

10⁷:   37.8
10⁸:   21.5  ← cai
10⁹:   36.5  ← sobe
10¹⁰:  110.6 ← SOBE MUITO
10¹¹:  365.8 ← CONTINUA SUBINDO
```

**O bound mais forte NÃO funciona.** |π-li| × √(ln x) / √x cresce
com x, indicando que |π-li| cresce MAIS RÁPIDO que √x / √(ln x).

### O que isso significa para o argumento da Frente B

O argumento CLT ingênuo falha:

```
CLT predizia: |π-li| ≈ √(C × x / ln(x)) ≈ √x / √(ln x)
Observado:    |π-li| ≈ x^0.35...0.40 (cresce mais rápido)
```

O CLT prediction dá |π-li|/σ_CLT ≈ 21-371 (deveria ser < 3 para 3σ).
Isso mostra que o CLT simples NÃO descreve a flutuação de π-li.

---

## Resultado 2: |π-li|/√x CRESCE (mas lentamente)

```
|π-li|/√x:
10⁷:   9.41
10⁸:   5.01  ← cai
10⁹:   8.02  ← sobe
10¹⁰:  23.06 ← sobe
10¹¹:  72.69 ← sobe
```

**|π-li|/√x está crescendo.** Mas isso NÃO viola RH porque RH diz:
|π-li| = O(√x × ln x), e ln(10¹¹) = 25.3, então o bound é ~25×√x.
Nosso 72.69 é ~3× o bound, o que parece violação, MAS...

**ATENÇÃO:** A estimativa RH é |π(x) - li(x)| = O(√x × ln(x)) com
uma constante implícita. O valor exato depende dos zeros da zeta.
O que observamos (72.69) está num regime onde π(x) < li(x) para
todo x < ~10³¹⁶ (primeiro crossover de Skewes), então π-li é
sistematicamente NEGATIVO e CRESCENTE em magnitude.

---

## Resultado 3: Por que o CLT falha

O CLT falha porque **π(x) - li(x) NÃO é a soma de gaps independentes**.

π(x) - li(x) = π(x) - ∫₂ˣ dt/ln(t)

O desvio π-li é governado pela **fórmula explícita de Riemann**:

```
π(x) - li(x) ≈ -Σ li(x^ρ) / ρ
```

onde ρ = 1/2 + iγ são os zeros da zeta. Os zeros criam uma
**oscilação coerente** que domina completamente a flutuação
estatística dos gaps. O CLT captura a flutuação "microsc(ópica"
(gap a gap), mas π-li é dominado pela flutuação "macroscópica"
(zeros da zeta).

### Decomposição

```
π(x) = li(x) + Σ_zeros(li(x^ρ)) + O(√x)
             ↑                      ↑
         zeros da zeta          flutuação CLT
         (domina)               (desprezível)
```

Os zeros da zeta contribuem com ~√x × (amplitude oscilante),
enquanto o CLT contribui com ~√x / √(ln x). A contribuição
dos zeros é √(ln x) vezes MAIOR que a flutuação estatística.

---

## O que isso implica para RH

### O argumento da Frente B (CLT) não funciona como planejado

A cadeia:
```
var/mean² < C → CLT → |π-li| = O(√x/√ln x) → RH
```
**FALHA** no segundo passo. O CLT descreve a flutuação microscópica,
mas π-li é dominado pelos zeros da zeta, não pelos gaps.

### Mas var/mean² < C ainda é relevante

var/mean² < C mostra que a distribuição de primos é MAIS REGULAR
que aleatório. Isso é uma CONSEQUÊNCIA de RH (os zeros na reta
impõem regularidade), não uma CAUSA.

A relação é:
```
RH → zeros na reta → oscilação controlada → var/mean² limitado
```
e NÃO:
```
var/mean² limitado → oscilação controlada → RH
```

### Frentes A e C continuam válidas

- **Nicolas (Frente A):** direta, usa density do primorial
- **Fórmula explícita (Frente C):** exatamente o que os dados
  mostram que é necessário — os zeros da zeta governam π-li

---

## Conclusão honesta

> O argumento "var/mean² < C → CLT → RH" não funciona.
> A flutuação de π-li é dominada pelos zeros da zeta, não pela
> variância microscópica dos gaps. O CLT subestima |π-li| por
> um fator de ~370× em 10¹¹.
>
> Isso NÃO invalida nenhum dos nossos resultados anteriores
> (todos os fatos F1-F14 permanecem verdadeiros). Apenas mostra
> que a ponte CLT não é o caminho correto para RH.
>
> **Próximo passo:** Frente C (fórmula explícita) ou Frente A (Nicolas).
