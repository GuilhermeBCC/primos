# Survey: As 3 Faces do Teorema Chinês dos Restos (CRT)

> **Status:** Iniciando Estrutura
> **Frentes:** A×B×C (Uniformidade, Ressonância, Complexidade)
> **Objetivo:** Unificar as três faces da Teoria Primorial governadas pelo CRT em um único framework coeso ("A Grande Visão").

## 1. Introdução à Teoria Unificada Primorial
O Teorema Chinês dos Restos (CRT) atua como o motor fundamental por trás da distribuição, seleção e computabilidade dos números primos. Este documento consolida a visão de que o CRT não é apenas um artifício algébrico, mas a infraestrutura base que se manifesta de três formas distintas, mas matematicamente isomorfas.

## 2. As Três Faces do Diamante

### Face A: Uniformidade (A×E×F×H)
* **Princípio:** A distribuição de sobreviventes no crivo primorial.
* **Métrica Central:** $C_k \sim k \log k$
* **Resultados Fundamentais:**
  * O Comportamento do 4º Momento ($R_k = 2 - 1/\pi_q$)
  * Reconstrução Espectral e Zeros da Função Zeta de Riemann (dinâmicas do hiperplano)
  * Estabilidade e cancelamento de ruído através da Duplicação de Selberg.

### Face B: Ressonância (Curvas Elípticas e Multiplicação Complexa)
* **Princípio:** A geometria algébrica e a seleção de primos baseada em características.
* **Métrica Central:** Filtro de ressonância $(d/q) = +1$
* **Resultados Fundamentais:**
  * Lei do Ressonador CM e anomalias de distribuição.
  * Violação de Sato-Tate em presença de Multiplicação Complexa.
  * Zeros da Função L de Curvas Elípticas $L(E,s)$ (embora as tentativas empíricas via $M_2$ tenham sido substituídas, o CRT dita as restrições de traço).

### Face C: Complexidade (Problemas de Decisão e Bacias do CRT)
* **Princípio:** O custo computacional de navegar o espaço de sobreviventes.
* **Métrica Central:** Bacias de Complexidade $K \sim 0.43 \cdot \pi^2$
* **Resultados Fundamentais:**
  * A transição NP/SAT para a Ressonância CM ($K_{crit}(R)=4$, $K_{crit}(N)=3$).
  * Algoritmos de enumeração e custo computacional (ex: limites em $B>97$).
  * Mapeamento da "rugosidade" computacional gerada pelos isomorfismos do CRT.

## 3. Estrutura do Paper / Survey (Proposta)
1. **Abstract:** Apresentação da "Grande Visão".
2. **O Motor Primorial e o CRT:** Mecânica fundamental e roda de domínio.
3. **Face 1: A Lente Aditiva (Uniformidade e Zeros):** Transição de $C_k$ para Riemann.
4. **Face 2: A Lente Geométrica (Ressonância CM):** Curvas Elípticas e viés de Chebyshev.
5. **Face 3: A Lente Computacional (Complexidade de Bacias):** Limites do conhecimento calculável.
6. **Conclusão:** O isomorfismo estrutural entre densidade, geometria e computação.

## 4. Próximos Passos no Lab
- [x] Mapear as referências cruzadas entre os preprints já produzidos ("Uniformidade Tensorial", "CM Resonance", "Selberg Duplication").
- [x] Desenhar o diagrama formal de unificação das 3 faces (expandindo o diagrama em texto do ROADMAP).
- [x] Estruturar a matemática de ponte (bridge math) que leva de $(d/q)=+1$ direto para a bacia de complexidade $K$.
- [x] Consolidar o esboço num formato LaTeX / Preprint.

## 5. Diagrama de Unificação do CRT

```mermaid
graph TD
    CRT[Teorema Chinês dos Restos] --> |Teorema Fundamental| U(Face A: Uniformidade)
    CRT --> |Quebra de Simetria| R(Face B: Ressonância CM)
    CRT --> |Explosão Combinatória| C(Face C: Complexidade)

    U --> |C_k ~ k log k| U1(Reconstrução Espectral)
    U --> |R_k = 2 - 1/π_q| U2(Estabilidade de Selberg)

    R --> |Curvas Elípticas| R1(Filtro d/q = +1)
    R --> |Sato-Tate Violation| R2(Anomalias de Densidade)

    C --> |K_crit = 3 a 4| C1(Transição P para NP)
    C --> |Espaço de Bacias| C2(Isomorfismos Modulares)

    %% Conexões de Ponte
    U2 -.-> |Ruído suprimido expõe o viés| R1
    R1 -.-> |Características filtram isomorfismos| C2
    C2 -.-> |Custo de enumeração em hiperplanos| U1
```

## 6. A Ponte Matemática: De Uniformidade a Complexidade

### A Ponte A → B (Uniformidade → Ressonância)
A Uniformidade dita que a densidade fundamental dos candidatos primoriais segue a proporção natural do Crivo. Contudo, ao introduzirmos a geometria das curvas elípticas com Multiplicação Complexa (CM), a **Uniformidade sofre uma polarização determinística**. 
O filtro $(d/q) = +1$ age como uma lente sobre a malha uniforme de isomorfismos do CRT. A supressão do ruído aditivo (visto na *Selberg Duplication*) é exatamente o que permite que esse viés geométrico se torne visível em macro-escala, causando a ruptura do padrão de Sato-Tate. 

**Equação de Transição (Esboço):**
O número de pontos $N_p = p + 1 - a_p$. O CRT dita as distribuições para $p \bmod \ell$. Em curvas CM, o traço $a_p$ é enviesado, criando um crivo de sub-variedades onde a uniformidade $C_k$ se "dobra" de acordo com o traço $a_p \bmod \ell$, redefinindo os sobreviventes válidos.

### A Ponte B → C (Ressonância → Complexidade)
Quando o filtro CM seleciona apenas uma sub-classe de candidatos na roda primorial, ele fratura os espaços contíguos de solução do CRT. O espaço de isomorfismos que antes era polinomialmente navegável agora se desfaz em bacias isoladas (Basins). 
Aqui entra a **Bacia de Complexidade $K$**. O custo para saltar entre soluções válidas após a aplicação do filtro $(d/q)$ muda o problema de uma navegação "P" (polinomial, crivo padrão) para "NP" (busca heurística/SAT) quando $K_{crit}$ ultrapassa os limiares de 3 a 4.

**Equação de Transição (Esboço):**
Seja $\Omega_{CRT}$ o espaço total de isomorfismos. O filtro $F_{CM}$ gera o sub-espaço de soluções $\Omega_{CM}$. A entropia combinatória para recuperar um ponto $x \in \Omega_{CM}$ dado o módulo $P_k$ (Primorial de grau $k$) reflete o tempo de execução $O(\exp(c \cdot K))$. Onde $K \sim 0.43 \cdot \pi^2$ é o atrator da bacia de ressonância.
