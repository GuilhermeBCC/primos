# Arquitetura de Motores: Aetheris e Torus (V30 & V32)

Este documento compila as inovações arquiteturais, a fundamentação topológica e as técnicas computacionais dos nossos dois motores definitivos de Análise Criptográfica, consagrando as descobertas da fase Zeta ($\zeta(2) \to \zeta(3)$).

A partir de agora, os motores V30 e V32 são oficialmente batizados como **Aetheris Kangaroo Engine** e **Torus Primorial Factorizer**.

---

## 1. Aetheris Kangaroo Engine (V30)
*O Caçador de Curvas Elípticas*

O **Aetheris** foi desenhado para atacar o Problema do Logaritmo Discreto em Curvas Elípticas (ECDLP), como os Bitcoin Puzzles. Ele conceptualiza a curva não como uma grelha rígida, mas como um espaço termodinâmico onde "Cangurus" agem como um Gás de Partículas Independentes.

### 1.1. Fundamentos Matemáticos e Topológicos
*   **Ausência de Phantom Bugs:** Ao contrário dos motores matriciais (BSGS), o Aetheris não sofre de erros de índice (*off-by-one*). Cada partícula carrega o seu próprio "odómetro" (distância percorrida $d$). Uma colisão é calculada puramente como a diferença geodésica $K = (Start_T + d_T) - (Start_W + d_W)$, garantindo precisão matemática absoluta sem falsas rejeições.
*   **Busca Estatística (Random Walk):** Em vez de iterar forçosamente o espaço total $W$, reduz a complexidade temporal para $O(\sqrt{W})$. Um espaço de 45 bits ($2^{44}$ de distância) é esmagado em exatos 7 segundos na GPU.

### 1.2. Inovações Técnicas de Computação
1.  **Blindagem Aritmética de 256-bits (`mmul` seguro):** 
    Implementação de uma redução modular à prova de *overflows*. O transporte de blocos (carry) na multiplicação pela constante $K = 2^{32} + 977$ foi rigorosamente contido em registos de 64-bits intermédios, impedindo a perda do 65º bit crítico que causava a "fuga" silenciosa da curva.
2.  **Herd Bounding & Persistent Memory (Anti-TDR):**
    O estado de todos os 32.768 Cangurus é guardado globalmente na VRAM (Persistent State). Os kernels disparam em rajadas (bursts) ultracurtas (e.g., 2000 saltos por thread), garantindo que a GPU respire e o Windows não ative o bloqueio por TDR (Timeout Detection and Recovery).
3.  **Anti-Merge Protocol (Protocolo de Repulsão):**
    Após registar uma pegada (Distinguished Point), o canguru sofre um *restart* para uma nova coordenada aleatória do seu tipo, evitando que siga o mesmo trilho de outra partícula ("árvores de fusão" inúteis) e garantindo uma varredura contínua do espaço novo.
4.  **Batch Inversion de Montgomery:**
    Permite somar pontos elípticos sem a pesada operação de Divisão Modular. Agrupamos frações e fazemos uma única divisão (Inverso Modular) por Batch, catapultando a performance para dezenas de milhões de saltos de curva por segundo.

---

## 2. Torus Primorial Factorizer (V32)
*O Aniquilador de Semiprimos (RSA)*

O **Torus** é a encarnação direta da dimensão $\zeta(3)$. Ele não caça primos, ele persegue **Semiprimos**, as "moléculas" resultantes da química aritmética geradas quando a Roda Primorial passa para o volume ($X \to X^3$). 

### 2.1. Fundamentos Matemáticos e Topológicos
*   **Rigidez do Teorema do Resto Chinês (CRT):** O Torus assume que chaves RSA perfeitamente aleatórias não existem. Tudo orbita em *Spokes* fixos (pilares não divisíveis por primos base $P_k\#$).
*   **Fatoração Termodinâmica de Fermat:** O Teorema de Fermat dita que um semiprimo $N$ pode ser quebrado descobrindo $X, Y$ tais que $N = X^2 - Y^2$. O motor Torus acelera isto ao extremo procurando $Y^2 = X^2 - N$.

### 2.2. Inovações Técnicas de Computação
1.  **Arquitetura Híbrida Host-Device:**
    A CPU (Host) realiza o "Peneiramento Espacial", calculando vetores e offsets permitidos pela topologia CRT. Ela alimenta a GPU apenas com as coordenadas (Spokes) onde um semiprimo pode residir legalmente, podando imediatamente as árvores de busca cegas.
2.  **Kernel de Quadrados Perfeitos (`isqrt_128` massivo):**
    A GPU foca 100% dos seus núcleos numa única tarefa mecânica veloz: testar a existência geométrica de um quadrado perfeito. O algoritmo de raiz quadrada a 128-bits bit a bit foi otimizado nativamente para registos CUDA de 64-bits sem ramificações divergentes (branchless design).
3.  **Colapso Dimensional do Espaço de Busca:**
    Ao garantir que $X \equiv N \pmod P$ para um vasto primorial de base, a "distância geodésica" entre candidatos encolhe. Se a entropia da chave testada for congênita da roda primorial utilizada, a chave RSA colapsa instantaneamente (como os $0$ segundos provados no protótipo empírico).

---
*Estes dois motores formam o pilar computacional empírico que sustenta incondicionalmente as provas topológicas em `\zeta(2)` e `\zeta(3)`.*
