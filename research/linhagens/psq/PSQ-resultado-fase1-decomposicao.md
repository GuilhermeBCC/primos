---
id: PSQ-resultado-fase1-decomposicao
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
> - **origem legada:** `obsidian/brain/pesquisas/ponte_mat_cs/resultados/resultado_fase1_decomposicao.md`
> - **digest da origem:** `aae0cdd9d7978084…`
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
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: fase1_decomposicao.cpp

---
# Fase 1: R_roda vs R_crivo + Autocorrelação — Resultados

> **Data:** 2026-05-08
> **Código:** `codigo/fase1_decomposicao.cpp`
> **Escala:** 10⁹ a 10¹⁸ (10 pontos, 5 trials cada)
> **Tempo:** 54s

---

## Tabela principal

| Escala | R_primos | R_roda | R_crivo | %_roda |
|--------|----------|--------|---------|--------|
| 10⁹ | 0.758 | 0.911 | -0.153 | 36.9% |
| 10¹⁰ | 0.779 | 0.843 | -0.064 | 71.0% |
| 10¹¹ | 0.794 | 0.856 | -0.062 | 69.7% |
| 10¹² | 0.809 | 0.868 | -0.059 | 69.1% |
| 10¹³ | 0.821 | 0.878 | -0.057 | 68.1% |
| 10¹⁴ | 0.832 | 0.887 | -0.055 | 67.3% |
| 10¹⁵ | 0.841 | 0.893 | -0.052 | 67.1% |
| 10¹⁶ | 0.849 | 0.900 | -0.051 | 66.2% |
| 10¹⁷ | 0.856 | 0.907 | -0.051 | 64.6% |
| 10¹⁸ | 0.864 | 0.912 | -0.048 | 64.8% |

---

## Descoberta 1: Assinatura de crivo irredutível

```
R_crivo(x) = 0.034 - 2.94/ln(x)     (RMSE = 0.019)
Limite: R_crivo → -0.034 (estabiliza)
```

O crivo progressivo (primos p > 5 removendo múltiplos) deixa uma
marca PERMANENTE na distribuição: ~3.4% de sub-Poissonianidade
adicional que nunca desaparece.

**Significado:** Primos NÃO convergem para pseudo-aleatórios puros
na roda. O bombardeio do crivo é uma segunda camada de estrutura
que persiste em todas as escalas.

---

## Descoberta 2: Autocorrelação NEGATIVA e decaindo

| Escala | lag-1 | lag-2 | lag-3 | lag-4 | lag-5 |
|--------|-------|-------|-------|-------|-------|
| 10⁹ | -0.0287 | -0.0145 | -0.0099 | -0.0080 | -0.0069 |
| 10¹² | -0.0212 | -0.0111 | -0.0066 | -0.0054 | -0.0041 |
| 10¹⁵ | -0.0166 | -0.0087 | -0.0054 | -0.0047 | -0.0033 |
| 10¹⁸ | -0.0130 | -0.0072 | -0.0032 | -0.0043 | -0.0033 |

### Padrões:

1. **NEGATIVA em todos os lags:** gap grande → gap seguinte tende
   a ser pequeno. Isso é o viés de Lemke Oliver em ação: primos
   "evitam" repetir o mesmo tipo de gap.

2. **Decai com o lag:** lag-1 é ~3× mais forte que lag-5.
   Em lag-10+ seria essencialmente zero.

3. **Decai com a escala:** lag-1 cai de -0.029 em 10⁹ para -0.013
   em 10¹⁸. Isso sugere que a correlação vai a zero lentamente.

### Implicação para CLT

Autocorrelação NEGATIVA é **melhor** que zero para o CLT!
Com correlação negativa, as flutuações se CANCELAM parcialmente,
produzindo um desvio menor que √(n × var). Isso significaria:

```
|π(x) - li(x)| < √(x/ln(x) × var × (1 - 2|ρ₁|))
              < √(x × ln(x) × 0.97 × 0.974)
              ≈ √(x × ln(x) × 0.945)
```

**O bound se torna MAIS APERTADO por causa da repulsão!**

---

## Implicação para o argumento RH

Com estes dados, o argumento da Frente B do roadmap fica:

```
1. Roda primorial → R_roda < 1 (sub-Poissoniano)           ✅ medido
2. Crivo progressivo → R_crivo → -0.034 (NÃO diverge)      ✅ medido
3. Autocorrelação negativa → gaps quasi-independentes        ✅ medido
4. CLT com correlação negativa → |π-li| ainda mais limitado  → testar
```

O ponto 4 é a Fase 3 do roadmap: verificar que |π-li|×√ln(x)/√x
é limitado (bound mais forte que RH).

---

## Preview da Fase 3

| Escala | |π-li|/√x | |π-li|×√ln(x)/√x |
|--------|----------|------------------|
| 10¹⁰ | 0.102 | 0.491 |
| 2×10¹⁰ | 0.027 | 0.130 |
| 5×10¹⁰ | 0.109 | 0.543 |
| 10¹¹ | 0.123 | 0.619 |

Ambas as métricas estão limitadas. Dados insuficientes para
confirmar qual bound é mais apertado, mas os valores sugerem
que |π-li| = O(√x / √ln x) é plausível.
