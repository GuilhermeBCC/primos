# Validacoes - Inevitabilidade Estrutural

> Validacoes computacionais seguindo AGENTS.md secao 6.
> Cada validacao deve imprimir entradas, parametros, resultado esperado e obtido.

## Indice

| ID | Validacao | Status |
|----|----------|--------|
| Exp02 | `exp02_tcg_vs_random_20seeds.js` - TCG_n vs G(n,p_edge), n=10..40, 20 seeds | PASSOU (R2) |
| Exp03 | `exp03_euler_product_dk.js` - Produto de Euler A_k vs contagem exata, n=40,50 | CONFIRMADO regime k pequeno; dois regimes identificados (ver `exp03_euler_product_dk_resultado.md`); predicao do §5 sobre null grau-preservado REFUTADA pelo Exp04 |
| Exp04 | `exp04_null_grau_preservado.js` - TCG_n vs null grau-preservado (Maslov-Sneppen), n=30,40,50, 20 seeds | REFUTADO com REVERSAO: null tem MAIS cliques que TCG em todo k>=3; excesso do Exp01/02 atribuivel a sequencia de graus (ver `exp04_null_grau_preservado_resultado.md`) |
| Exp05 | `exp05_pressao_exclusao.js` - colapso de escala do deficit delta_graus(k,n), n=30..60, 20 seeds | INCONCLUSIVO pelo criterio pre-registrado; achado: delta(k,n) quase invariante em n a k fixo, k* plano ~6.6 (ver `exp05_pressao_exclusao_resultado.md`) |
| Exp06 | `exp06_deficit_triangulos.js` - delta(3,n) via Newman esparso, n=30..1600 | INCONCLUSIVO: fórmula esparsa tem vies crescente (TCG denso); delta_emp(3)~0.945 achatado reconfirmado (ver `exp06_deficit_triangulos_resultado.md`) |
| Exp06b | `exp06b_configmodel_denso.js` - delta(3,n) via Chung-Lu denso, n=30..800 | REFUTADO: forma densa sobre-corrige (delta->3.0); via configuration model analitico parecia beco sem saida; delta_emp(3)~0.945 sobrevive (ver `exp06b_configmodel_denso_resultado.md`) |
| Exp07 | `exp07_beta_model_core.js` - universais exatos + beta-model no core, n=30..1600 | PASSOU (R2): E[T]_beta/<null> em [1.006,1.012] decrescente; delta_inf(3) ~ 0.9293; deficit do core ~0.84 (ver `exp07_beta_model_core_resultado.md`) |
| Exp08 | `exp08_colapso_grafonico.js` - x_i do beta-model vs g=phi(i)/i, n=200..800 | PASSOU (R1): colapso mediano CV~0.04, triangulos preservados; delta_inf(3) reduz a integral 1D em phi(n)/n; ressalva: residuo do radical cresce nos g baixos (ver `exp08_colapso_grafonico_resultado.md`) |
| Exp09 | `exp09_paley_discriminante.js` - delta(3) em Paley P_q vs null por swap, q=29..389 | PASSOU (R1 forte): delta_Paley=1.0000 (q>=53), formula exata conferida; contraste 436x com deficit do TCG — delta discrimina heterogeneidade aritmetica (ver `exp09_paley_discriminante_resultado.md`) |

## Proximas validacoes planejadas

1. ~~Comparar TCG_n contra modelo nulo que preserve sequencia de graus~~ FEITO (Exp04): predicao falhou com reversao de sinal — novo objeto e o deficit delta_graus(k,n) = N_k(TCG)/<N_k(null)> e sua escala com n.
2. Medir crossover k*(n) e forma da funcao de desvio delta(k,n) para n=30..80.
3. DP exato por suporte primo (so p <= sqrt(n) interagem) para contagens exatas em n ~ 10^3.
4. Computar polinomio de clique C(G,x) para grafos de coprimalidade pequenos (n=45..50).
5. Verificar decomposicao modular de grafos de divisibilidade (n=1..100).
6. Calcular funcao zeta de Ihara para grafos de coprimalidade.
