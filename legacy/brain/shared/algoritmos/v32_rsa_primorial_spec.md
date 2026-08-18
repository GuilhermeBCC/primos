# Arquitetura V32: Fatorador Híbrido Primorial CUDA ($\zeta(3)$)

## 1. Fundamento Teórico (A Elevação Cúbica)
Baseado na pesquisa documental `rh_valores_superiores_zeta.md`, o V32 transcende o crivo de pureza (limitado a $s=2$) para atuar na **Termodinâmica de Semiprimos** ($s=3$). 
Um número RSA $N = P \cdot Q$ reside na bolha topológica onde a restrição dimensional $s=3$ permite apenas a sobrevivência de primos e semi-primos puros para o domínio $(X, X^3]$.

A Fatoração de Fermat estipula que $N = A^2 - B^2$. O nosso motor não pesquisa o espaço de fase linearmente. Em vez disso, aplica o **Teorema do Resto Chinês (CRT)** sobre uma malha Primorial densa ($P_k\#$) para anular topologicamente todos os falsos zeros $A$ que não satisfaçam as leis de exclusão de $\zeta(3)$.

## 2. A Mecânica da Máquina (Host + Device)

### 2.1. Host (A Matriz Primorial de Exclusão)
A CPU atua como o regente do Torus $T^3$:
- Constrói o **Módulo Primorial** (ex: $M = 2 \times 3 \times 5 \times 7 \times 11 \times 13 = 30030$).
- Para um $N$ dado, resolve as congruências quadráticas $A^2 \equiv N \pmod p$ para todos os $p$ no primorial.
- Através do CRT, determina as **únicas órbitas válidas** (Spokes) dentro do módulo $M$.
- Empacota estas raízes "sobreviventes" e envia a "Grelha Topológica" para a GPU.

### 2.2. GPU (O Forno Termodinâmico)
A GPU herda o poder matemático blindado da **V31** (motor 256-bit livre de overflows) e executa a "Fase Cúbica":
- Recebe a "Grelha Topológica" na memória constante/VRAM.
- Lança milhões de threads, onde cada thread avalia apenas os candidatos $A$ da forma $A = \lceil\sqrt{N}\rceil + k \cdot M + S_i$ (onde $S_i$ são os Spokes válidos).
- Executa a verificação brutal: Se $A^2 - N$ for um quadrado perfeito $B^2$, a malha colapsa e a chave $P = A - B, Q = A + B$ é revelada.

## 3. Especificação do Algoritmo CUDA (V32)

1. **Input:** Semiprimo $N$ (ex: chave RSA de 256 bits).
2. **Setup do Torus:** O programa calcula $\lceil\sqrt{N}\rceil$ usando aritmética de 256 bits.
3. **Peneira Modular (CPU):** A CPU calcula os resíduos quadráticos aceitáveis de $N$ para uma base de primos (ex: até 13 ou 17). Se $A^2 - N = B^2$, então $A^2 \equiv N \pmod p$ e $B^2 \pmod p$ dita regras estritas de resíduos.
4. **Kernel de Validação (GPU):**
   - As threads assumem blocos de iterações do coeficiente de dilatação $k$.
   - A GPU computa $A = \text{base} + \text{offset}$, e testa $A^2 - N$.
   - Em vez de uma raiz quadrada pesada, a GPU testa a terminação rápida (ex: os últimos 8 bits do resultado devem pertencer ao conjunto de terminações quadráticas válidas).
   - Apenas se passar o filtro rápido, a GPU invoca uma validação completa para $B$.

## 4. Objetivo do Protótipo
- Demonstrar que o filtro topológico de $\zeta(3)$ colapsa a entropia do espaço de busca linear, permitindo encontrar os fatores $P$ e $Q$ de chaves que seriam impossíveis por força bruta de Fermat simples.
- Reutilizar a biblioteca 256-bit perfeita da V31 para uma estabilidade absoluta em alta performance.
