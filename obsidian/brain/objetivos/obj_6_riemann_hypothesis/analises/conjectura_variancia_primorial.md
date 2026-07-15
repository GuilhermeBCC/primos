# Conjectura da Variância Primorial Individual

> Status: conjectura central do Objetivo 6. Este documento não reivindica uma prova incondicional da Hipótese de Riemann. Ele formaliza um critério condicional: se a variância individual em módulos primoriais satisfaz um bound de raiz, então RH segue pelo critério clássico de von Koch.

## 1. Notação

Seja

$$
q=P_k\#=\prod_{i=1}^{k}p_i
$$

um primorial fixo. Escrevemos

$$
\psi(x)=\sum_{n\le x}\Lambda(n)
$$

e

$$
\psi(x;q,a)=\sum_{\substack{n\le x\\ n\equiv a\pmod q}}\Lambda(n),
\qquad (a,q)=1.
$$

Separaremos três erros:

$$
\Delta(x)=\psi(x)-x
$$

é o erro global de Chebyshev;

$$
E_q(x,a)=\psi(x;q,a)-\frac{x}{\varphi(q)}
$$

é o erro de um spoke primorial;

$$
\mathcal E_{\mathrm{CRT}}(x,k)
$$

é reservado para erros combinatórios de decomposição CRT/inclusão-exclusão. Este último não deve ser confundido com o erro analítico dos primos.

## 2. Conjectura

**Conjectura da Variância Primorial Individual.** Para todo $k\ge 1$, existem constantes $C_k>0$ e $B_k\ge 0$ tais que, para $q=P_k\#$ e todo $x\ge 2$ suficientemente grande,

$$
V_q(x)=
\sum_{a\bmod q}^{*}
\left|
\psi(x;q,a)-\frac{x}{\varphi(q)}
\right|^2
\le
C_k x(\log x)^{B_k}.
$$

A versão necessária para implicar RH é ainda mais fraca: basta que essa estimativa valha para um único primorial fixo $q=P_k\#$.

## 3. Teorema Condicional

**Teorema.** Se a Conjectura da Variância Primorial Individual vale para algum primorial fixo $q=P_k\#$, então a Hipótese de Riemann é verdadeira.

**Demonstração.** Somando $\psi(x;q,a)$ sobre os resíduos coprimos a $q$, obtemos todos os termos de $\psi(x)$ exceto as potências dos primos que dividem $q$:

$$
\sum_{a\bmod q}^{*}\psi(x;q,a)
=
\psi(x)-\sum_{\substack{p^m\le x\\p\mid q}}\log p.
$$

Como $q$ é fixo, o termo removido é $O_q(\log x)$. Logo,

$$
\Delta(x)
=
\sum_{a\bmod q}^{*}
\left(\psi(x;q,a)-\frac{x}{\varphi(q)}\right)
+O_q(\log x)
=
\sum_{a\bmod q}^{*}E_q(x,a)+O_q(\log x).
$$

Aplicando Cauchy-Schwarz:

$$
|\Delta(x)|
\le
\sqrt{\varphi(q)}
\left(
\sum_{a\bmod q}^{*}|E_q(x,a)|^2
\right)^{1/2}
+O_q(\log x).
$$

Pela conjectura,

$$
|\Delta(x)|
\le
\sqrt{\varphi(q)C_k}\,\sqrt{x}(\log x)^{B_k/2}
+O_q(\log x).
$$

Como $q$, $C_k$ e $B_k$ são fixos, para todo $\varepsilon>0$ temos $(\log x)^{B_k/2}=O_\varepsilon(x^\varepsilon)$. Portanto,

$$
\psi(x)-x=O_\varepsilon(x^{1/2+\varepsilon}).
$$

Pelo critério clássico de von Koch, o bound $\psi(x)-x=O_\varepsilon(x^{1/2+\varepsilon})$ para todo $\varepsilon>0$ implica que todos os zeros não triviais de $\zeta(s)$ estão na reta crítica. Assim, RH segue da conjectura. $\square$

## 4. O que é incondicional, conjectural e empírico

| Item | Status |
|------|--------|
| Decomposição dos spokes via CRT para $q=P_k\#$ | Incondicional |
| Identidade $\Delta(x)=\sum_a^*E_q(x,a)+O_q(\log x)$ | Incondicional |
| Passagem por Cauchy-Schwarz | Incondicional |
| Critério de von Koch para RH | Teorema clássico |
| Bound $V_q(x)\ll x(\log x)^B$ para módulo primorial individual | Conjectural |
| Medições $V_{210}(x)\approx Cx$ | Evidência computacional finita |

## 5. Programa Computacional

Para fortalecer a conjectura sem confundir evidência com prova, os próximos relatórios devem publicar:

1. Código-fonte completo do verificador de $\psi(x;q,a)$.
2. Comandos de compilação, versão do compilador, flags e hardware.
3. Arquivos de saída brutos e hashes SHA-256.
4. Tabela de $V_q(x)/x$.
5. Tabela de $\max_a |E_q(x,a)|/\sqrt{x}$.
6. Testes em malha densa: $10^6,2\cdot10^6,5\cdot10^6,10^7,\ldots$.
7. Testes para $q=30,210,2310,30030$.

## 6. Papel do Operador Avalanche

O Operador Avalanche deve ser tratado como programa futuro. Uma formulação segura é:

> O Operador Avalanche é uma tentativa de explicar a anti-concentração espectral dos erros $E_q(x,a)$ no grupo $(\mathbb Z/P_k\#\mathbb Z)^\times$.

A meta técnica seria provar uma desigualdade do tipo

$$
\|E_q(x,\cdot)\|_\infty
\ll
\frac{(\log x)^C}{\sqrt{\varphi(q)}}\,
\|E_q(x,\cdot)\|_2,
$$

que impediria concentração de energia em um único spoke. Mesmo assim, essa desigualdade precisaria ser combinada com uma estimativa $L^2$ para gerar o regime de raiz.
