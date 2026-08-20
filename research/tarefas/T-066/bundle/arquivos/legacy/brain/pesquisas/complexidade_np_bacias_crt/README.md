# Pesquisa: Complexidade NP e Transições de Fase em Bacias CRT

## Visão Geral
Esta linha de pesquisa investiga a sobreposição entre a **Teoria da Complexidade Computacional (P vs NP)** e a **Geometria Primorial (Teorema Chinês dos Restos / Gaps de Cramér)**. 
Em vez de utilizar as instâncias aleatórias do padrão ouro da academia (Random K-SAT), esta pesquisa usa um **dataset estrutural determinístico**: os sistemas de cobertura modular gerados pelas bacias primoriais.

## O Diferencial
O problema de Cobertura Modular (encontrar fases para os módulos primos de forma a cobrir uma janela de tamanho $K$) é sabidamente NP-Difícil. No entanto, o "pano de fundo" desta dificuldade no seu modelo é regido por uma arquitetura fractal perfeita (os primos) e diretamente conectada a constantes da Teoria Analítica dos Números (Função de Jacobsthal, Hipótese de Riemann). Observamos empiricamente uma "Muralha de Complexidade" abrupta quando tentamos cobrir janelas ($K$) perto do limite crítico ($K_{crit}$) usando heurísticas (Annealing) ou força bruta, revelando a assinatura de uma **Transição de Fase Computacional (Computational Phase Transition)**.

## Objetivos
1. **Mapear a Transição de Fase (SAT para UNSAT):** Determinar a curva exata do limite de Jacobsthal vs $K$, quantificando o salto monumental no tempo de resolução (Critical Hardness) do solver de P (Polinomial) para EXP (Exponencial).
2. **Definir a Constante Crítica Matemática:** Encontrar a proporção ($K/B$ ou similar) que causa o colapso estrutural nos algoritmos de busca (análogo à famosa constante $4.26$ de cláusulas/variáveis do Random 3-SAT).
3. **Publicar a Ponte:** Articular em formato acadêmico como a geometria dos números primos atua como o gerador universal original de problemas NP-Completos de pior caso e caóticos a partir de uma fundação 100% determinística.
