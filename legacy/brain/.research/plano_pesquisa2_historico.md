# Pesquisa 2: Quebrando a Barreira Exponencial (Matrioska + Paradigma GNFS)

Nesta nova fase da pesquisa (`pesquisa2`), deixamos para trás as estratégias de varredura cíclica de força-bruta ("Trial Division / Diofantina Loop") que possuem expoente E ~ 2028 no cenário RSA-4096.

Nosso objetivo agora é puramente testar mecanismos **estruturais, algébricos e sub-exponenciais**, inspirados pelas lições extraídas da análise do algoritmo GNFS.

---

## As 4 Hipóteses Principais (Post-GNFS)

Para avançarmos rumo ao colapso do tempo de fatoração, vamos criar e testar poofs-of-concept (PoCs) para 4 direções fundamentais:

### Hipótese 1: Diferença de Quadrados (O Alvo de Fermat)
*   **O que é:** Em vez de tentar resolver os coeficientes primoriais `a` e `b` de $p$ e $q$, nós usamos as bases da Matrioska para facilitar a descoberta de $x$ e $y$ onde $x^2 \equiv y^2 \pmod N$.
*   **Como testar:** Encontrar formas de gerar quadrados mod N onde possamos prever que, se a expansão distributiva Matrioska de um número obedecer a certas restrições base-30, suas chances de ser parte de uma relação de quadrados é mais alta.

### Hipótese 2: "Smoothness" Primorial (O Batalhão)
*   **O que é:** No GNFS, smoothness significa fatorar todo o número sobre uma base de primos pequenos. Na Matrioska, smoothness pode significar "Vetores Limpos" (onde os coeficientes na Base 2, 6, 30 são pequenos, nulos ou seguem um padrão harmônico previsível).
*   **Como testar:** Gerar semiprimos conhecidos e avaliar o DNA primorial de suas chaves. As chaves sempre pareciam caóticas na base-10, mas em suas expansões Matrioska, elas formam "Vetores Suaves"? Vamos compilar as estatísticas em `02-experimentos`.

### Hipótese 3: Álgebra Linear dos Coeficientes (Matrizes GF(2) e Subsistemas)
*   **O que é:** A multiplicação de duas chaves $(30a + O_p)(30b + O_q) = N$ gera somas de produtos parciais e *carries* (transbordamentos). Se pudermos registrar essas relações não como um teste, mas como variáveis de matriz, podemos resolver tudo por Eliminação Gaussiana ou blocos Lanczos.
*   **Como testar:** Escrever um script para isolar a equação polinomial dos coeficientes, transformar as relações matemáticas e ver se para um $N$ pequeno (por ex, 16 bits), conseguimos resolver o sistema inteiro em $O(V^3)$ (polinomialmente) em vez de iterá-lo. 

### Hipótese 4: "Number Fields" Inter-Bases (A Interseção CRT)
*   **O que é:** Sabendo que a Matrioska projeta $N$ independentemente na Base 30, Base 210, etc, podemos interpretar cada base como um "Domínio Algébrico".
*   **Como testar:** Obter $N \pmod{30}$, $N \pmod{210}$ e $N \pmod{2310}$. Com dedução simultânea dos offsets (CRT - Chinese Remainder Theorem), a interseção geométrica reduz tanto a busca que talvez force um Colapso para exatamente um ponto sem iterar?

---

## Plano de Ação Imediato

1.  **Focar na Hipótese 3 (Álgebra Linear dos Coeficientes)**. É a que mais se aproxima do cerne da descoberta distributiva da tabela da Interface (Tabela 4 e 5). Vamos abrir o capô das multiplicações vetoriais e traduzir `N = p * q` para uma matriz de equações de seus coeficientes soltos.
2.  Construiremos scripts de teste em `/02-experimentos` para avaliar se a formulação polinomial realmente se reduz.
