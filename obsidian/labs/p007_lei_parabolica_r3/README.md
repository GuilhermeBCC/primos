# Lab: P-007 → R3 — Lei Parabólica do Ruído de Kummer

> **Objetivo:** testar o caminho de 3 passos para promover a P-007 (R2) a R3.
> **Status:** ⚠️ **Passo 1 refutado numericamente** — a rota de extrapolação NÃO fecha em escalas acessíveis.
> **Autoria:** Guilherme Farias Lima. Investigação numérica pelo agente.
> **Data:** 2026-07-17

## Hipótese testada

A constante de ruído $C(\theta)$ do binomial $\binom{mn}{rn}$ ($\theta=r/m$), definida por
$\ln(\text{parte lisa}) = \sum_{p\le\sqrt{mn}} v_p\!\binom{mn}{rn}\ln p \sim C(\theta)\sqrt{mn}$,
pode ser fixada em R3 por **extrapolação assintótica ancorada** na única constante exata conhecida:
$C(1/2) = \tfrac12 + \eta(1/2) = 1.1048986$ (C-091).

**Predição:** $C(\theta,n) = C_\infty(\theta) + a/\ln(mn)$; extrapolando, $C_\infty(1/2)$ bate a âncora.
**Critério de sucesso:** erro do $C_\infty(1/2)$ extrapolado vs. âncora **< 0.5%**.

## Método

- `codigo/exp01_extrapolacao_ancorada.js` — slope local (regressão de $\ln_S$ vs $\sqrt{mn}$) por escala + extrapolação.
- `codigo/exp02_convergencia_ancora.js` — estimador robusto: **média de $\ln_S/\sqrt{mn}$** sobre janela larga $[0.5N,N]$, 20 000 amostras; escalas $10^4$–$3\times10^6$; foco em $\theta=1/2$.
- $v_p$ via Legendre (= carries de Kummer). Verificação independente em JS.

## Resultados

**Medição de $C(1/2,N)$ (média robusta, 20k amostras):**

| N | $C(1/2,N)$ | erro vs âncora |
|---|:---:|:---:|
| $10^4$ | 1.1533 | 4.4% |
| $10^5$ | 1.1362 | 2.8% |
| $10^6$ | 1.1458 | 3.7% |
| $3\times10^6$ | 1.1349 | 2.7% |

- A medição **estabiliza em ~1.14, não em 1.1049** — fica ~4% acima e **não converge** de $10^4$ a $3\times10^6$.
- Extrapolação $C_\infty$ vs $1/\ln(mN)$: **instável** — 1.115 (6 escalas) vs **1.075** (3 maiores). Modelo $1/\ln$ não fecha.
- **Critério (<0.5%): FALHOU.** Erro fica em 0.9–2.7% conforme o subconjunto de escalas.

## Conclusão (Red Team / §8)

1. **A rota numérica de extrapolação não estabelece R3.** A medição direta de $C(\theta)$ é enviesada
   ~4% e não converge para a única âncora exata em $n\le 3\times10^6$; a convergência é logarítmica-lenta
   e a extrapolação é dependente do modelo/escalas escolhidos. Isto **confirma o diagnóstico do Guilherme**
   (coeficientes pré-assintóticos) e o **fortalece**: nem o ponto exato $\theta=1/2$ é reproduzido pela medição.
2. **Onde a âncora veio:** $\tfrac12+\eta(1/2)$ é resultado **analítico** (C-091), não de extrapolar slopes ruidosas.

## Pivotagem (§9) — a rota certa para R3 é ANALÍTICA, não numérica

A promoção a R3 deve vir de **derivar $C_\infty(\theta)$ em forma fechada** a partir da estatística de
carries de Kummer (estendendo a derivação de C-091 do central $\theta=1/2$ para $\theta=r/m$ geral),
usando a numérica apenas como *sanity-check* — **não** como evidência primária (ela é ruidosa demais).

- Estrutura sugerida: $v_p\binom{mn}{rn}$ = carries de $rn+(m-r)n$ em base $p$; a soma ponderada por $\ln p$
  com corte $\sqrt{mn}$ deve dar um produto/soma sobre primos com valor-limite fechado, análogo a como
  o central produz $\eta(1/2)$. O termo "$\tfrac12$" e o termo "$\eta$" têm origens distintas a rastrear.
- O teste $r>1$ (θ=2/5, 3/7) permanece útil como falseador da *forma* $C_\infty(\theta)$ derivada — mas só
  depois de haver uma forma fechada para testar (a numérica sozinha não distingue candidatos: os valores
  medidos têm ~5% de dispersão).

## Limitação

Escalas $\le 3\times10^6$ (JS). Um ataque a $10^8$–$10^9$ (C++ otimizado) reduziria o viés, mas a
convergência logarítmica sugere que mesmo lá o erro ficaria em ~2% — **insuficiente para R3 sem a teoria**.

## Próximos testes

1. Derivação analítica de $C_\infty(\theta)$ (rota principal).
2. Se houver forma fechada: falsear com θ=2/5, 3/7 (out-of-sample, $r>1$).
3. Registrar como R2→R3 **só** quando a forma fechada existir e passar no teste $r>1$.
