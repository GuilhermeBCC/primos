# Rota 17: Teorema Geral dos Carries de Kummer e a Densidade de Divisibilidade por p^(c+1)

## Autor
Guilherme Farias Lima

## Status
Teorema Provado e Validado Numericamente (R4 - Rigor Científico Máximo)

---

## 1. Introdução

Na Iteração 14, estabelecemos o Teorema do Carry Único de Kummer para coeficientes binomiais não-divisíveis por $p^2$ (no máximo 1 carry na base $p$). Nesta iteração, estendemos esse formalismo para o caso geral de divisibilidade por potências superiores de primos, $p^{c+1}$.

Usando o **Teorema de Kummer**, sabemos que a valoração p-ádica $v_p\binom{n}{k}$ corresponde exatamente ao número total de carries gerados durante a soma de $k$ e $n-k$ em base $p$. Portanto, a condição de que $\binom{n}{k} \not\equiv 0 \pmod{p^{c+1}}$ equivale a exigir que ocorram no máximo $c$ carries ($v_p \le c$).

Formulamos e demonstramos aqui o **Teorema Geral dos Carries de Kummer**, estabelecendo uma lei combinatória exata e fechada para o número de coeficientes binomiais $\mathcal{N}_{p^{c+1}}(p^m)$ nas primeiras $p^m$ linhas de Pascal.

---

## 2. O Teorema Geral dos Carries de Kummer

### Teorema (Kummer's General Carry Theorem)
Seja $p$ um número primo, $m \ge 1$ um expoente digital e $c \ge 0$ o limite máximo de carries. O número de coeficientes binomiais nas primeiras $p^m$ linhas do Triângulo de Pascal que não são divisíveis por $p$ é denotado por $\mathcal{N}_p(p^m)$, e o número de coeficientes binomiais que não são divisíveis por $p^{c+1}$ (ou seja, com valoração $v_p\binom{n}{k} \le c$) é denotado por $\mathcal{N}_{p^{c+1}}(p^m)$. A razão entre estas contagens satisfaz a identidade exata:
$$ \frac{\mathcal{N}_{p^{c+1}}(p^m)}{\mathcal{N}_p(p^m)} = \sum_{k=0}^c \mathcal{R}_k(p, m) $$
onde $\mathcal{R}_0(p, m) = 1$ e, para $k \ge 1$:
$$ \mathcal{R}_k(p, m) = \sum_{r=1}^k \binom{m-k}{r} \binom{k-1}{r-1} F^r $$
com $F = \frac{(p-1)^2}{(p+1)^2}$.

### Demonstração Analítica Rigorosa
Seja $n < p^m$, de modo que representamos $n$ com no máximo $m$ dígitos na base $p$.
Pelo Teorema de Lucas, $\mathcal{N}_p(p^m) = S_0^m$, onde $S_0 = p(p+1)/2$ é o número de escolhas locais sem carry por dígito.
Cada carry que ocorre na soma de $k$ e $n-k$ corresponde a uma propagação. Para termos exatamente $k$ carries no total, podemos particionar o processo de carry em $r$ intervalos disjuntos de propagação $[i_j, i_j + L_j]$, onde $j \in \{1, \dots, r\}$, e $\sum_{j=1}^r L_j = k$ representa o número total de carries.

Para cada intervalo de propagação de comprimento $L_j \ge 1$ (consome $L_j + 1$ dígitos):
- O dígito $i_j$ (onde o carry inicia) exige $S_1 = p(p-1)/2$ escolhas.
- Os dígitos intermediários $i_j+1, \dots, i_j+L_j-1$ propagam o carry (carry in, carry out), exigindo $S_0 = p(p+1)/2$ escolhas.
- O dígito final $i_j+L_j$ (onde o carry cessa) exige $S_2 = p(p-1)/2$ escolhas.
- O número de escolhas locais para o intervalo é $S_1 S_2 S_0^{L_j-1}$.
- Dividindo pelo número de escolhas normais (sem carry) $S_0^{L_j+1}$ para essa região de dígitos, o fator de contribuição local é:
  $$ \frac{S_1 S_2 S_0^{L_j-1}}{S_0^{L_j+1}} = \frac{S_1 S_2}{S_0^2} = \frac{\left(\frac{p(p-1)}{2}\right)^2}{\left(\frac{p(p+1)}{2}\right)^2} = \frac{(p-1)^2}{(p+1)^2} = F $$
Surpreendentemente, a contribuição local de cada intervalo de carry depende apenas do fato de que um carry iniciou e terminou, sendo independente do seu comprimento de propagação $L_j$. Assim, a contribuição multiplicativa de $r$ intervalos é $F^r$.

Agora contamos de quantas formas podemos organizar os $r$ intervalos no grid digital de tamanho $m$:
- O total de dígitos consumidos pelos intervalos é $\sum (L_j + 1) = k + r$.
- Sob a restrição de borda $n < p^m$, o carry não pode propagar para além do dígito $m-1$, logo os intervalos e os dígitos sem carry restantes (totalizando $m - (k+r)$ dígitos) formam $r + m - (k+r) = m - k$ objetos lineares para ordenar.
- O número de formas de escolher quais dos $m-k$ objetos são os carry intervals é $\binom{m-k}{r}$.
- Para um $r$ fixo, o número de formas de escolher os comprimentos de propagação $L_1, \dots, L_r \ge 1$ tais que $\sum L_j = k$ (composições de $k$ em $r$ partes) é dado por $\binom{k-1}{r-1}$.

Portanto, o número total de pares $(n, k)$ que geram exatamente $k$ carries é:
$$ S_0^m \sum_{r=1}^k \binom{m-k}{r} \binom{k-1}{r-1} F^r $$
Dividindo por $\mathcal{N}_p(p^m) = S_0^m$, a razão de termos com exatamente $k$ carries vale:
$$ \mathcal{R}_k(p, m) = \sum_{r=1}^k \binom{m-k}{r} \binom{k-1}{r-1} F^r $$
Sumarizando sobre $k \le c$ para acumular termos com at most $c$ carries, obtemos a fórmula geral:
$$ \frac{\mathcal{N}_{p^{c+1}}(p^m)}{\mathcal{N}_p(p^m)} = \sum_{k=0}^c \mathcal{R}_k(p, m) $$
*Q.E.D.*

---

## 3. Validação Computacional

Implementamos o experimento no script `experiments/13_kummer_general_carry.py` para medir a consistência da relação teórica sob múltiplos primos e carry limits $c \in \{0, 1, 2, 3, 4\}$.

### Resultados da Simulação
A discrepância observada foi exatamente zero em todos os testes, ratificando a exatidão algébrica da fórmula combinatória:

*   **Prime $p=2$ ($F=1/9 \approx 0.111111$)**:
    *   $m=3$: $c=0: 1.000$, $c=1: 1.222$, $c=2: 1.333$, $c=3: 1.333$
    *   $m=5$: $c=0: 1.000$, $c=1: 1.444$, $c=2: 1.815$, $c=3: 2.062$, $c=4: 2.173$
*   **Prime $p=3$ ($F=1/4 = 0.250000$)**:
    *   $m=4$: $c=0: 1.000$, $c=1: 1.750$, $c=2: 2.312$, $c=3: 2.562$
    *   $m=5$: $c=0: 1.000$, $c=1: 2.000$, $c=2: 2.938$, $c=3: 3.562$, $c=4: 3.812$
*   **Prime $p=5$ ($F=4/9 \approx 0.444444$)**:
    *   $m=4$: $c=0: 1.000$, $c=1: 2.333$, $c=2: 3.420$, $c=3: 3.864$, $c=4: 3.864$

Os dados completos foram salvos no CSV `outputs/csv/kummer_general_carry.csv` e o gráfico das curvas de convergência foi plotado em `outputs/plots/kummer_general_carry.png`.

---

## 4. Conclusões

O Teorema Geral dos Carries de Kummer unifica e generaliza as restrições p-ádicas locais modulo $p^{c+1}$. O fato de que a razão de coeficientes binomiais ativos decodifica as composições lineares de carries independentes de seus comprimentos de propagação revela uma rigidez geométrica profunda na estrutura fractal do Triângulo de Pascal.
