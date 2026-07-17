# Proposta P-007: Lei Parabólica do Ruído Binomial Geral e Telescópio Multinomial

**Data:** 2026-05-26 (Atualizado em 27-mai-2026)  
**Autor:** Guilherme Farias Lima  
**Status:** REJEITADA VERSÃO LINEAR — Ajustada e validada como Conjectura de Ruído Corrigida R2  
**Nível de Rigor:** R2 (Conjectura)

---

## Resumo da Proposta

Adicionar ao Brain 1 novo claim teórico atualizado (Extensão do Preprint 2):

### Claim 5: Conjectura da Decomposição Telescópica com Ruído Binomial Parabólico
**Tipo:** Conjectura R2  
**Descrição:** O ruído de Kummer na base do cone ($p \le \sqrt{kn}$) para o coeficiente multinomial $k$-central $M_k(n) = \frac{(kn)!}{(n!)^k}$ é a soma das valorações individuais de sua decomposição telescópica:
$$ M_k(n) = \prod_{i=1}^{k-1} \binom{(i+1)n}{n} $$

A constante de ruído resultante $C_k$ (slope de regressão do ruído contra $\sqrt{kn}$) não segue uma lei linear simples homogênea $(k-1)C$. Em vez disso, ela é a soma ponderada das constantes de ruído individuais de cada binomial assimétrico $\binom{(i+1)n}{n}$ normalizada pela escala do termo maior:
$$ C_k = \sum_{i=1}^{k-1} C\left(\frac{1}{i+1}\right) \sqrt{\frac{i+1}{k}} $$

A constante de ruído para o binomial geral $\binom{mn}{rn}$ com razão de partição $\theta = r/m$ é governada pela lei parabólica de carries de Kummer:
$$ C(\theta) \approx 0.76 + 1.65 \theta(1-\theta) $$
Esta lei reflete que o ruído atinge o pico na partição simétrica ($\theta=0.5$, binomial central) e decresce quadraticamente em direção às bordas assimétricas devido à variância de Bernoulli da escolha de dígitos.

**Evidência:** 
1. Validação empírica computacional em 3 escalas ($N=5000, 10000, 15000$) demonstrando a estabilidade das constantes $C(a,b)$ (variação $< 3\%$ para termos estáveis).
2. Ajuste de curva por mínimos quadrados com resíduo RMS extremadamente baixo ($\approx 0.04$) para a lei parabólica, superando amplamente modelos baseados em Entropia Simples ou Semicírculo.
**Arquivo de validação:** `experiments/24b_ruido_binomial_geral.py`

---

## Red Team

### Auditoria da Versão Corrigida
- **Falha da Lei Linear Homogênea Original:** A hipótese original assumiu homogeneidade entre os ruídos de cada fator, o que foi refutado empiricamente pelo Red Team (com desvios de até $11.3\%$ para $k=5, 6$).
- **Sucesso da Lei Parabólica Corrigida:** A nova modelagem por soma de constantes individuais assimétricas reduz o erro de previsão significativamente, alinhando-se com a estatística p-ádica real de carries.
- **Conclusão (revista 2026-07-16):** Manter **FORA do REGISTRY** — R2 (conjectura) fica na pasta da proposta (§42; mínimo para o REGISTRY é R3). *(NÃO é o claim C-074 — esse é a fórmula fechada c₄ de Paley; a linha antiga contradizia a disposição real.)*
  - **Inconsistência a resolver:** a parábola dá $C(1/2)=1.1725$, mas o **C-091 enactado** fixa o valor exato $C(1/2)=\tfrac12+\eta(1/2)=1.1049$ — **6.1% de erro na única âncora exata**; os coeficientes ($A,B$) derivam com $n$ (fits pré-assintóticos, verificado até $n=1.2\times10^6$). A *forma* $\theta(1-\theta)$ se sustenta (~1% cross-validation).
  - **Caminho para R3 (3 passos):** (1) re-fit com extrapolação assintótica $C(\theta,n)=C_\infty(\theta)+a/\ln n$, **restringindo $C_\infty(1/2)=\tfrac12+\eta(1/2)$ exato**; (2) derivar $C_\infty(\theta)$ em forma fechada (família $\eta$-ponderada?); (3) teste fora-da-amostra com $r>1$ (ex.: $\theta=2/5$ via $\binom{5n}{2n}$ — hoje tudo é $r=1$ pela telescopagem).
  - **⚠️ Passo 1 TESTADO e refutado numericamente** (lab `p007_lei_parabolica_r3`, 2026-07-17): a medição direta de $C(1/2,n)$ estabiliza em ~1.14 (~4% acima da âncora exata 1.1049) e **não converge** de $10^4$ a $3\times10^6$; a extrapolação $1/\ln$ é instável (1.075–1.115). **A rota numérica NÃO estabelece R3.** Conclusão: R3 tem de vir da **derivação analítica de $C_\infty(\theta)$ em forma fechada** (estendendo C-091), usando a numérica só como sanity-check.
