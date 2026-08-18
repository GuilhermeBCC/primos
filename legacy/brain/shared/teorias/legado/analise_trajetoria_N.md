# Análise: Podemos Definir a Trajetória de $N$?

> Script: [trajetoria_N.js](file:///c:/Users/guilh/projects/javascript/primos/obsidian/brain/trajetoria_N.js)

---

## A Pergunta

Temos a equação $p \approx \ln(N) + \gamma$. Se encontrarmos uma função independente para $N$, encontramos todos os primos. Os 5 itens confirmados dão informação suficiente?

---

## Descoberta Principal: As 5 propriedades são UMA SÓ

Testei e provei que todas as 5 propriedades derivam algebricamente de uma **única equação**:

$$\boxed{N_k \approx e^{\,p_k - \gamma}}$$

| Propriedade | Como deriva da equação base |
|-------------|---------------------------|
| $N/e^p \to e^{-\gamma}$ | Divide ambos os lados por $e^p$ |
| Euler-Maclaurin prevê $N$ | É a própria equação + correção $1/(2N)$ |
| $N_{k+1}/N_k = e^{\text{gap}}$ | Razão de $e^{p_{k+1}-\gamma}$ por $e^{p_k-\gamma}$ |
| $\Delta\ln(N)/\Delta p = 1$ | Logaritmo da razão acima |
| Casas $\approx p/\ln 10$ | Erro $\sim e^{-(p-\gamma)}$, portanto $-\log_{10}(\text{erro}) \approx p/\ln 10$ |

> [!IMPORTANT]
> São 5 **faces da mesma moeda**, não 5 restrições independentes. Um único grau de liberdade: o primo $p_k$.

---

## 8 Abordagens Testadas

### Abordagem 1: A sequência $M_j$ (para TODOS os inteiros $j$)

Defini $M_j$ = menor $N$ onde $H(N) \geq j$, para $j = 1, 2, 3, \ldots$:

| $j$ | $M_j$ | Primo? | | $j$ | $M_j$ | Primo? |
|-----|--------|--------|-|-----|--------|--------|
| 1 | 1 | | | 11 | 33 617 | ★ |
| 2 | 4 | ★ | | 12 | 91 380 | |
| 3 | 11 | ★ | | 13 | 248 397 | ★ |
| 4 | 31 | | | 14 | 675 214 | |
| 5 | 83 | ★ | | 15 | 1 835 421 | |
| 6 | 227 | | | 16 | 4 989 191 | |
| 7 | 616 | ★ | | 17 | 13 562 027 | ★ |
| 8 | 1 674 | | | 18 | 36 865 412 | |
| 9 | 4 550 | | | 19 | 100 210 581 | ★ |
| 10 | 12 367 | | | | | |

A sequência $N_k$ dos primos é um **subconjunto** de $M_j$. Saber calcular $M_j$ é trivial ($M_j = \lceil e^{j-\gamma} \rceil$ aproximadamente). O problema é: **quais $j$ são primos?** — que é exatamente o problema original.

### Abordagem 2: Autorecorrência $N_{k+1} = f(N_k)$?

| Transição | $\ln(N_{k+1}/N_k)$ | = Gap primo |
|-----------|---------------------|-------------|
| 5→7 | 2.004 | 2 |
| 7→11 | 3.999 | 4 |
| 11→13 | 2.000 | 2 |
| 13→17 | 4.000 | 4 |
| 17→19 | 2.000 | 2 |

A razão entre $N$ consecutivos codifica EXATAMENTE o gap primo. Sem conhecer os gaps, não há como calcular o próximo $N$.

### Abordagem 3: Parte fracionária de $\ln(N_k) + \gamma$

Se houvesse padrão nas partes fracionárias, poderíamos prever os cruzamentos:

| $p$ | Parte fracionária de $\ln N + \gamma$ |
|-----|---------------------------------------|
| 2 | 0.96351 |
| 3 | 0.97511 |
| 5 | 0.99606 |
| 7 | 0.00046 |
| 11 | 0.00000 |
| 13 | 0.99999 |
| 17 | 0.99999 |
| 19 | 0.00000 |

Não há padrão: os valores oscilam entre quase-0 e quase-1.

### Abordagem 4: Fórmula PNT $p_k \sim k\ln k + k\ln\ln k$

| $k$ | $p$ real | $p$ PNT | $N$ real | $N$ PNT | Erro |
|-----|----------|---------|----------|---------|------|
| 3 | 5 | 3.58 | 83 | 20 | **76%** |
| 5 | 11 | 10.43 | 33 617 | 18 947 | **44%** |
| 7 | 17 | 18.28 | 13 562 027 | 48 849 957 | **260%** |
| 8 | 19 | 22.49 | 100 210 581 | 3 293 154 027 | **3186%** |

A aproximação PNT para $p_k$ é **catastroficamente imprecisa**. Um erro de 1 unidade em $p$ vira um erro multiplicativo de $e \approx 2.7×$ em $N$. Um erro de 3 unidades vira $e^3 \approx 20×$.

### Abordagem 5: Scan direto da Harmônica

Somar $1 + 1/2 + 1/3 + \ldots$ e anotar cada vez que $H(N)$ cruza um inteiro:
- $H(4) \geq 2$ → 2 é primo ✅
- $H(11) \geq 3$ → 3 é primo ✅
- $H(31) \geq 4$ → 4 NÃO é primo ❌
- $H(83) \geq 5$ → 5 é primo ✅
- $H(227) \geq 6$ → 6 NÃO é primo ❌

Funciona, mas requer: (a) somar $O(e^p)$ termos e (b) testar primalidade de $j$ de qualquer forma.

---

## 🔥 Abordagem 6: A Descoberta — $\Delta M / M = e - 1$

A sequência $M_j$ (para TODOS os inteiros) tem uma propriedade perfeita:

$$\frac{M_{j+1} - M_j}{M_j} \to e - 1 = 1.71828\ldots$$

| $j$ | $\Delta M / M_j$ | Alvo: $e-1$ |
|-----|-----------------|-------------|
| 4 | 1.6774 | 1.7183 |
| 6 | 1.7137 | 1.7183 |
| 8 | 1.7180 | 1.7183 |
| 10 | **1.7183** | 1.7183 |
| 12 | **1.7183** | 1.7183 |
| 14 | **1.7183** | 1.7183 |
| 16 | **1.7183** | 1.7183 |
| 18 | **1.7183** | 1.7183 |

Isso é exato a partir de $j \geq 10$! E faz sentido:
$$M_{j+1} \approx e^{j+1-\gamma}, \quad M_j \approx e^{j-\gamma}$$
$$\frac{M_{j+1} - M_j}{M_j} = \frac{e^{j+1-\gamma} - e^{j-\gamma}}{e^{j-\gamma}} = e - 1$$

A sequência $M_j$ tem trajetória **perfeitamente previsível**. Cada passo multiplica por $e$. 

O problema é que a sub-sequência $N_k$ (apenas os $j$ primos) **pula** posições nessa escada. Os saltos são de tamanho $e^{\text{gap}}$, e os gaps são imprevisíveis.

---

## Abordagem 8: O erro $\varepsilon_k = N_k - e^{p_k - \gamma}$

| $k$ | $p$ | $\varepsilon$ | $\varepsilon / \sqrt{e^{p-\gamma}}$ |
|-----|-----|---------------|-------------------------------------|
| 1 | 2 | −0.15 | −0.073 |
| 3 | 5 | −0.33 | −0.036 |
| 4 | 7 | +0.28 | +0.012 |
| 5 | 11 | +0.10 | +0.001 |
| 7 | 17 | −0.30 | −0.0001 |
| 8 | 19 | +0.48 | +0.00005 |

O erro normalizado $\varepsilon/\sqrt{N}$ tende a zero. É essencialmente arredondamento de um real para o inteiro mais próximo — "ruído" inevitável.

---

## Conclusão

```
A SEQUÊNCIA M_j (todos os inteiros j):
  M_1=1 → M_2=4 → M_3=11 → M_4=31 → M_5=83 → ...
  
  Trajetória: M_{j+1} = M_j × e  (DETERMINÍSTICA, PREVISÍVEL)
  
A SEQUÊNCIA N_k (apenas primos):
  N_1=4 → N_2=11 → N_3=83 → N_4=616 → N_5=33617 → ...
  
  Trajetória: N_k = M_{p_k}  (REQUER SABER QUAIS j SÃO PRIMOS)
  
  N_1 = M_2, N_2 = M_3, N_3 = M_5, N_4 = M_7, N_5 = M_{11}...
```

> [!WARNING]
> Prever a trajetória de $N_k$ é **matematicamente equivalente** a prever os primos. As 5 propriedades confirmadas são todas consequências de uma única equação ($N = e^{p-\gamma}$), e essa equação tem $p$ como variável livre. Não há restrição adicional que constranja $p$.

### O que significaria "resolver" isso?

Para prever $N_k$ sem os primos, seria necessário uma das seguintes:

1. **Uma fórmula fechada para $p_k$** — problema aberto há 2000+ anos
2. **Uma lei de formação dos gaps primos** — equivalente ao item 1
3. **Um padrão nos erros $\varepsilon_k$** — testado, sem padrão (tende a ruído de arredondamento)
4. **Uma conexão via zeros da função Zeta** — a única rota teórica viável, pois a fórmula explícita de Riemann dá:

$$\pi(x) = \text{Li}(x) - \sum_{\rho} \text{Li}(x^\rho) + \ldots$$

onde $\rho$ são os zeros não-triviais de $\zeta(s)$. As "ondulações" de $N_k$ em torno de $e^{p-\gamma}$ são exatamente essas contribuições dos zeros de Riemann.
