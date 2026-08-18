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

---

# Conjectura absorvida da proposta P-007 (2026-07-20)

> A proposta `P-007_ruido_multinomial_linear` foi **encerrada e excluída** da fila: por §42 ela não podia
> entrar no REGISTRY (R2 < R3 mínimo) e a rota numérica para R3 foi refutada **aqui**. Todo o conteúdo vivo
> dela está preservado nesta seção — este lab passa a ser a sede única da linha.
> **Autoria:** Guilherme Farias Lima (2026-05-26/27). **Scripts originais:** `codigo/24_ruido_multinomial_k.py`,
> `codigo/24b_ruido_binomial_geral.py`.

## Enunciado (Conjectura R2 — decomposição telescópica com ruído parabólico)

O ruído de Kummer na base do cone ($p\le\sqrt{kn}$) para o multinomial $k$-central
$M_k(n)=\frac{(kn)!}{(n!)^k}$ é a soma das valorações da decomposição telescópica
$$M_k(n)=\prod_{i=1}^{k-1}\binom{(i+1)n}{n}.$$
A constante resultante **não** segue a lei linear homogênea $(k-1)C$, e sim a soma ponderada
$$C_k=\sum_{i=1}^{k-1}C\!\left(\frac{1}{i+1}\right)\sqrt{\frac{i+1}{k}},$$
com a constante do binomial geral $\binom{mn}{rn}$, $\theta=r/m$, governada pela **lei parabólica de carries**
$$C(\theta)\approx 0.76+1.65\,\theta(1-\theta).$$
O pico em $\theta=1/2$ (binomial central) e o decaimento quadrático nas bordas refletem a variância de
Bernoulli da escolha de dígitos.

**Evidência original:** 3 escalas ($N=5000,10^4,1.5\times10^4$), constantes estáveis (<3% nos termos estáveis);
ajuste por mínimos quadrados com RMS $\approx0.04$, superando modelos de entropia simples e de semicírculo.

## Red Team (herdado)

- **Lei linear homogênea original: REFUTADA** — desvios de até 11.3% em $k=5,6$. A versão parabólica
  (soma de constantes assimétricas) corrige isso.
- **A forma $\theta(1-\theta)$ se sustenta** (~1% em cross-validation).
- ❌ **Inconsistência central (não resolvida):** a parábola dá $C(1/2)=1.1725$, mas o **C-091 enactado** fixa
  o valor **exato** $C(1/2)=\tfrac12+\eta(1/2)=1.1049$ — **6.1% de erro na única âncora exata**. Os
  coeficientes $(A,B)$ derivam com $n$ (fits pré-assintóticos, verificado até $n=1.2\times10^6$).

## Caminho para R3 — estado dos 3 passos

| passo | descrição | estado |
|:---:|---|---|
| 1 | Re-fit com extrapolação $C(\theta,n)=C_\infty(\theta)+a/\ln n$, restringindo $C_\infty(1/2)$ ao exato | ❌ **refutado** (este lab, §acima) |
| 2 | Derivar $C_\infty(\theta)$ em **forma fechada** (família $\eta$-ponderada?) estendendo C-091 | ⏳ **rota principal, em aberto** |
| 3 | Teste fora-da-amostra com $r>1$ (ex. $\theta=2/5$ via $\binom{5n}{2n}$ — hoje tudo é $r=1$) | ⏳ bloqueado pelo passo 2 |

**Situação:** a linha está viva mas **travada em trabalho analítico**, não em curadoria. Sem forma fechada não
há R3, e sem R3 não há claim — logo, por decisão de 2026-07-20, **não alimenta paper algum** por enquanto.
