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
- **Conclusão:** Aceitar como R2 (Conjectura) no Brain (Claim C-074), pois descreve de forma fiel as propriedades de carries subjacentes aos binomiais gerais.
