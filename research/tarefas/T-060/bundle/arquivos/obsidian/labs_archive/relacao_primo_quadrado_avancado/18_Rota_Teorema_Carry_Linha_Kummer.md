# Rota 18: Teorema dos Carries por Linha (Row-Wise Carry Theorem) de Kummer

## Autor
Guilherme Farias Lima

## Status
Teorema Provado e Validado Computacionalmente com Erro Zero (R4 - Rigor Científico Máximo)

---

## 1. Introdução

Nas Rotas 16 e 17, exploramos a densidade acumulada de carries sobre blocos inteiros de potências primas $p^m$ no Triângulo de Pascal. Contudo, para um programa de pesquisa de alta precisão, é necessário compreender o comportamento de uma **única linha específica** $n$.

Nesta rota, formulamos e demonstramos o **Teorema dos Carries por Linha (Row-Wise Carry Theorem)**, que descreve a contagem exata de coeficientes binomiais $\binom{n}{k}$ em uma linha fixada $n$ que geram exatamente $K$ carries na base $p$. Isto fornece uma decomposição analítica digital exata de cada linha de Pascal modulo qualquer potência de primo $p^{c+1}$.

---

## 2. O Teorema dos Carries por Linha

### Teorema (Row-Wise Carry Theorem)
Seja $p$ um número primo e $n$ um inteiro cuja representação digital na base $p$ é:
$$ n = \sum_{j=0}^{m-1} n_j p^j, \quad n_j \in \{0, \dots, p-1\} $$
Para qualquer inteiro $K \ge 0$, o número de coeficientes binomiais $\binom{n}{k}$ na linha $n$ com valoração p-adic exatamente $v_p\binom{n}{k} = K$ (o que equivale a exatamente $K$ carries na base $p$ ao somar $k$ e $n-k$) é dado por:
$$ a^{(K)}(n) = \sum_{C \in \mathcal{C}_K} N(n, C) $$
onde $\mathcal{C}_K$ é o conjunto de sequências de carries $C = (c_0, c_1, \dots, c_m)$ de comprimento $m+1$ satisfazendo $c_0 = 0$, $c_m = 0$, e contendo exatamente $K$ ocorrências de $1$ no miolo $\{c_1, \dots, c_{m-1}\}$. A quantidade $N(n, C)$ é o produto de escolhas locais:
$$ N(n, C) = \prod_{j=0}^{m-1} f(n_j, c_j, c_{j+1}) $$
onde os fatores locais $f(n_j, c_{in}, c_{out})$ são definidos por:
$$ f(n_j, c_{in}, c_{out}) = \begin{cases} 
n_j + 1, & c_{in}=0, c_{out}=0 \\ 
p - 1 - n_j, & c_{in}=0, c_{out}=1 \quad (\text{com } f=0 \text{ se } n_j = p-1) \\ 
n_j, & c_{in}=1, c_{out}=0 \quad (\text{com } f=0 \text{ se } n_j = 0) \\ 
p - n_j, & c_{in}=1, c_{out}=1 
\end{cases} $$

---

## 3. Demonstração Analítica Rigorosa

Ao somar $k$ e $y = n-k$ na base $p$, a adição no dígito $j$ satisfies:
$$ k_j + y_j + c_j = n_j + p \cdot c_{j+1} $$
onde:
- $k_j, y_j \in \{0, \dots, p-1\}$ são os dígitos de $k$ e $y$.
- $c_j \in \{0, 1\}$ é o carry de entrada proveniente de $j-1$ (com $c_0 = 0$).
- $c_{j+1} \in \{0, 1\}$ é o carry de saída para o dígito $j+1$ (com $c_m = 0$ já que $n < p^m$).

Para cada posição digital $j$, fixados o dígito $n_j$, o carry-in $c_j$ e o carry-out $c_{j+1}$, queremos encontrar o número de pares compatíveis $(k_j, y_j)$. Analisamos os quatro casos possíveis para as transições de carry $(c_j, c_{j+1})$:

1. **Caso $(0, 0)$ (Sem carry de entrada, sem carry de saída)**:
   A equação reduz-se a $k_j + y_j = n_j$. Como $k_j \in \{0, \dots, n_j\}$ determina unicamente $y_j = n_j - k_j \ge 0$, temos exatamente:
   $$ f(n_j, 0, 0) = n_j + 1 $$
   
2. **Caso $(0, 1)$ (Sem carry de entrada, gera carry de saída)**:
   A equação reduz-se a $k_j + y_j = n_j + p$. Como $k_j, y_j \le p-1$, a soma máxima admissível é $2p-2$. Portanto, para existir solução, precisamos ter $n_j + p \le 2p-2 \implies n_j \le p-2$.
   Os valores possíveis para $k_j$ variam de $n_j + 1$ até $p-1$. O número de escolhas é:
   $$ f(n_j, 0, 1) = (p-1) - (n_j + 1) + 1 = p - 1 - n_j $$
   Se $n_j = p-1$, o fator vale $0$, indicando impossibilidade local de iniciar um carry sem carry de entrada.

3. **Caso $(1, 0)$ (Recebe carry de entrada, sem carry de saída)**:
   A equação reduz-se a $k_j + y_j + 1 = n_j \implies k_j + y_j = n_j - 1$. Isto exige que $n_j \ge 1$.
   O dígito $k_j$ pode assumir qualquer valor de $0$ até $n_j - 1$. O número de escolhas é:
   $$ f(n_j, 1, 0) = n_j $$
   Se $n_j = 0$, o fator vale $0$, indicando impossibilidade local de absorver um carry de entrada sem gerar um carry de saída.

4. **Caso $(1, 1)$ (Recebe carry de entrada, gera carry de saída)**:
   A equação reduz-se a $k_j + y_j + 1 = n_j + p \implies k_j + y_j = n_j + p - 1$.
   Como $k_j, y_j \le p-1$, isto exige $n_j + p - 1 \le 2p - 2 \implies n_j \le p-1$ (satisfeito para todos os dígitos).
   O dígito $k_j$ pode assumir valores de $n_j$ até $p-1$. O número de escolhas é:
   $$ f(n_j, 1, 1) = (p-1) - n_j + 1 = p - n_j $$

Uma vez que as transições locais nos dígitos são acopladas apenas pelos valores de contorno dos carries, para qualquer sequência de carries fixa $C = (c_0, \dots, c_m)$, as escolhas locais dos dígitos são independentes. O produto de suas escolhas nos dá o número de coeficientes binomiais compatíveis $N(n, C) = \prod_{j=0}^{m-1} f(n_j, C_j, C_{j+1})$. A soma sobre todas as sequências compatíveis com exatamente $K$ carries reconstrói exatamente o número total de coeficientes binomiais na linha $n$ com valoração $v_p\binom{n}{k} = K$.
*Q.E.D.*

---

## 4. Validação Computacional

Validamos o teorema através de simulações exaustivas no script `experiments/14_kummer_row_carry.py`. 

### Parâmetros da Simulação
- **Primos Testados**: $p \in \{2, 3, 5\}$.
- **Intervalo de Linhas**:
  - $p=2$: todas as linhas $n \in [0, 256]$.
  - $p=3$: todas as linhas $n \in [0, 150]$.
  - $p=5$: todas as linhas $n \in [0, 100]$.

### Resultados
Para todos os testes, o desvio entre a contagem por força bruta (verificação de divisibilidade e carries individuais) e a predição analítica digital exata do teorema foi **exatamente zero**.

O gráfico gerado em `outputs/plots/kummer_row_carry.png` ilustra a distribuição exata de carries para linhas selecionadas de diferentes pesos Hamming:

![Pascal Row-Wise Carry Distribution](outputs/plots/kummer_row_carry.png)

## 5. Conclusão

O Teorema dos Carries por Linha fornece uma resolução precisa para as restrições p-ádicas locais do Triângulo de Pascal. Ele decompõe a complexidade geométrica das linhas sob divisibilidade em uma multiplicação direta de fatores locais digitais acoplados por cadeias de Markov determinísticas de carries. Isto consolida a estrutura combinatória do Apêndice C do preprint, fornecendo a base exata local sobre a qual os comportamentos médios globais (Rotas 16 e 17) são estabelecidos.
