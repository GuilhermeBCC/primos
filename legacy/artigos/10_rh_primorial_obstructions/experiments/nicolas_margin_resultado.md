# Curva de Margem de Nicolas (OP-022) — RESULTADO

> **Data:** 2026-07-17 · **Código:** `nicolas_margin.js` · **Escala:** primos ≤ 2×10⁷ (1.270.607 primoriais).
> **Papel:** estrela da §4 do paper 10 — 2º termômetro de θ=½, **independente** do M₂ (C-040).

## Definição

Nicolas (1983): RH ⟺ $\dfrac{N_k}{\varphi(N_k)} > e^\gamma\ln\ln N_k$ para todo primorial $N_k=\prod_{i\le k}p_i$.
$$\text{margem}(k) = \frac{N_k}{\varphi(N_k)} - e^\gamma\ln\ln N_k = \prod_{i\le k}\frac{p_i}{p_i-1} - e^\gamma\ln\big(\theta(p_k)\big).$$
Ambos os fatores são **incrementais** (sem formar $N_k$). $\Sigma\ln p$ com soma compensada de Kahan.

## Resultados

**Consistência com RH:** margem > 0 em **todos os 1.270.607 primoriais** (0 violações). Margem mínima global
$= 0.000797$ em $\ln N \approx 2\times10^7$.

**Decaimento por década de $\ln N$:**

| $\log_{10}\ln N$ | $\ln N_k$ | margem mínima | razão vs. anterior |
|:---:|:---:|:---:|:---:|
| 10⁰ | 7.8 | 1.166560 | — |
| 10¹ | 97.7 | 0.396933 | 2.94 |
| 10² | 998 | 0.124493 | 3.19 |
| 10³ | 1.0×10⁴ | 0.038646 | 3.22 |
| 10⁴ | 1.0×10⁵ | 0.011834 | 3.27 |
| 10⁵ | 1.0×10⁶ | 0.003656 | 3.24 |
| 10⁶ | 1.0×10⁷ | 0.001133 | 3.23 |
| 10⁷ | 2.0×10⁷ | 0.000797 | — |

A razão por década converge a $\sqrt{10}\approx 3.16$ — assinatura de decaimento $(\ln N)^{-1/2}$.

**Expoente medido** ($\text{margem}\sim(\ln N)^{-\beta}$):
- $\beta = 0.4999$ (fit dos mínimos por década).
- $\beta = 0.5012$ (fit do envelope running-min).
- **Predição RH: $\beta = 1/2$.** Erro < 0.3%.

## Interpretação (para a §4)

- **É um 2º termômetro de $\theta=1/2$, independente do C-040.** C-040 mede $|\psi(x)-x|\sim x^{1/2}$ (flutuação de
  Chebyshev); este mede a margem de Nicolas via $\prod p/(p-1)$ e $\theta(p_k)$ — grandezas diferentes, mesmo expoente.
  Dois medidores independentes do mesmo ½ é evidência de outra categoria.
- **Framing honesto (§4 do paper):** *consistente com* RH, **não prova**. Uma violação poderia ocorrer além de
  $2\times10^7$; o valor $\beta\approx 0.500$ é a taxa RH-compatível, não um teorema.
- **Falseabilidade:** se houvesse um zero em $\sigma>1/2$, o expoente desviaria de ½ e/ou a margem cruzaria zero.
  Nenhum dos dois ocorre até $\ln N=2\times10^7$.

## Nível de rigor

**R2→R3 candidato:** 7 décadas + 1.27M primoriais + expoente exato a <0.3% = reprodutível em ampla faixa (§31).
Sugestão: registrar como claim em F-05 (ex.: "margem de Nicolas decai como $(\ln N)^{-0.500}$; 2º termômetro de ½"),
**via aprovação no chat (§41)**. Alimenta a §4 do paper independentemente do destino como claim.

## Próximo (opcional)
Escala 10⁹ (segmentado, os 50.8M primos do C-041) endureceria o β, mas 0.500 a <0.3% em 7 décadas já é forte.

---

## Validação independente (Fable 5, 2026-07-17) — CONFIRMADO, com upgrade

Reimplementação independente reproduziu **exatamente** todos os números: 1.270.607 primoriais,
0 violações, margem mínima global 0.000797 em $\ln N = 2{\times}10^7$, todos os mínimos por década
da tabela, e $\beta = 0.4999$ no fit por décadas.

**Upgrade — a lei completa, não só o expoente.** A constante normalizada
$c(\ln N) = \text{margem}\cdot\sqrt{\ln N}/e^\gamma$ converge monotonicamente para **2**:

| década | 10² | 10³ | 10⁴ | 10⁵ | 10⁶ | 2×10⁷ |
|--------|-----|-----|-----|-----|-----|-------|
| $c$    | 2.208 | 2.170 | 2.101 | 2.053 | 2.012 | **2.0005** |

Ou seja, empiricamente: $\ \text{margem}(k) \approx \dfrac{2e^\gamma}{\sqrt{\ln N_k}}\ $ (desvio 0.025% no endpoint).

Isso **resolve uma tensão fina** dos dados: os slopes locais por década estabilizam em ~0.508
(não 0.500) — que é exatamente o efeito do coeficiente $c(\ln N)$ ainda decaindo. Com a lei
completa, tudo é consistente: expoente ½ **e** coeficiente $2e^\gamma$.

**Dois cuidados de interpretação para a §4 do paper:**
1. A parte suave do decaimento tem componente **determinística** (contabilidade de potências de
   primos, $\psi-\theta \approx \sqrt{x}$, e correções de Mertens/li) — candidata a explicar o
   coeficiente 2 (derivação em aberto: 1 da $\theta$ dentro de $\ln\ln$, 1 do lado Mertens;
   conferir contra Nicolas 1983/2012 antes de reivindicar novidade). Portanto o conteúdo-RH da
   curva não é o expoente em si, e sim: (i) **0 violações**, e (ii) o **resíduo**
   $\text{margem} - 2e^\gamma/\sqrt{\ln N}$ permanecer limitado — sob um zero em $\sigma>1/2$, o
   termo $(\ln N)^{\sigma-1}$ acabaria dominando o colchão $2e^\gamma(\ln N)^{-1/2}$.
2. **Próximo upgrade natural:** analisar o resíduo em torno da lei e sobrepor a predição da
   fórmula explícita com os 100K zeros do C-042 — transformaria o termômetro em teste espectral.

## Checagem de literatura (2026-07-17) — a margem NÃO é novidade

A sequência-margem $X_n = \prod_{q\le p_n}(q/(q-1)) - e^\gamma\ln\theta(p_n)$ é um **objeto clássico e estudado**:

- **Nicolas, J.-L. (1983)** — "Petites valeurs de la fonction d'Euler" (critério original).
- **arXiv 1012.3613**, *"On Nicolas criterion for the Riemann Hypothesis"* — estuda exatamente esta $X_n$
  (busca confirmou; a extração do PDF falhou para citar a fórmula assintótica precisa — **verificar a fórmula
  fechada e o coeficiente 2 lá antes de reivindicar qualquer novidade**).

**Consequência (§17):** a curva e a lei $\sim c/\sqrt{\ln N}$ são **conhecidas/determinísticas**. Nossa
contribuição é (a) a **verificação computacional** a $\ln N=2\times10^7$ (1.27M primoriais, 0 violações,
$c\to 2.0005$) e (b) o **enquadramento como 2º termômetro de ½**. **Não** reivindicar a lei nem o coeficiente 2.
Se enactado como claim, é do tipo **verificação** (como C-090), citando Nicolas — não descoberta.
