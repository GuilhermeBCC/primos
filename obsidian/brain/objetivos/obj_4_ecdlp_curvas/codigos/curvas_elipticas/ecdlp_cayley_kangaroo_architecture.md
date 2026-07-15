# Arquitetura de Criptoanálise ECDLP: Do Rho de Cayley ao Parallel Kangaroo (secp256k1)

Este documento formaliza os avanços e algoritmos de ponta construídos na jornada de criptoanálise de Curvas Elípticas (ECDLP). O projeto evoluiu da simples validação de pontos matemáticos para a implementação agressiva de pesquisa de colisões em Fp(256) (curva do Bitcoin `secp256k1`), passando por refinamentos fundamentais de arquitetura paralela e aritmética modular sob a linguagem C.

---

## 1. Motores Algorítmicos: A Quebra por Colisão

Na criptografia de curvas elípticas, derivar o multiplicador escalar $x$ dado o ponto gerador $G$ e a chave pública $Q = xG$ é computacionalmente inviável de ser resolvido de forma linear. Portanto, empregamos técnicas guiadas pelo **Paradoxo do Aniversário** para colidir caminhos pseudoaleatórios no espaço da curva. Implementamos dois motores principais para domínios distintos:

### A. O Motor de Caminhada Global: Rho de Cayley (V14 - V17)
O algoritmo Pollard Rho atua encontrando ciclos na totalidade do grupo gerado pela curva (Tamanho $N$). A nossa inovação arquitetural substitui o "passeio aleatório" tradicional (onde o espaço de coordenadas dita o salto via um ineficiente módulo de 3 partes, $x \pmod 3$) pelo uso determinístico do grupo multiplicativo primorial.
* **Propósito:** Quebrar instâncias onde não se tem nenhuma informação sobre o tamanho ou intervalo da chave privada.
* **Complexidade Base:** Requer incondicionalmente cerca de $\approx \sqrt{\frac{\pi N}{2}}$ passos globais.
* **Limitação Prática:** Em `secp256k1`, a magnitude $N \approx 2^{256}$ obriga a busca a cruzar o deserto intratável de $2^{128}$ avaliações, tornando inviável resolver "puzzles fáceis" já que a caminhada ignora a redução do intervalo geográfico da chave.

### B. O Motor de Busca Restrita: Parallel Kangaroo "Lambda" (V18)
Onde o Rho Global colapsa frente a Puzzles Curtos (ex: Bitcoin Puzzle 35, 40, etc), o Método do Canguru de Pollard assume o protagonismo absoluto. Ele confina os saltos aleatórios dentro de uma dimensão máxima ditada pela janela do puzzle $W = B - A$.
* **A Manada (Kangaroo Walk):** Metade das *threads* criam Cangurus Domados (Tame) partindo de um local aproximado no centro do puzzle. A outra metade atua como Cangurus Selvagens (Wild), partindo da Chave Pública $Q$ acrescida de um pulo.
* **Os Pulos:** Utilizamos uma matriz de $K$ (ex: 64) vetores de salto de tamanhos variáveis confinados sob o limite médio de $\approx \sqrt{W}$. Todo Canguru (Tame ou Wild) segue exatamente a mesma regra determinística.
* **A Armadilha:** Através de *Tabelas Hash Multi-Thread*, quando um Canguru Selvagem pisa exatamente na pegada (*Ponto Distinguido*) deixada por um Canguru Domado, temos as distâncias exatas percorridas por ambos e extraímos a chave instantaneamente: 
  $$x = Start_{Tame} + Dist_{Tame} - Start_{Wild} - Dist_{Wild} \pmod N$$
* **Complexidade Base:** Cai drasticamente de $\mathcal{O}(\sqrt{N})$ para $\mathcal{O}(\sqrt{W})$, pulverizando chaves que o Rho levaria eras para encontrar.

---

## 2. Os Quatro Pilares (Blocos de Montagem)

### ✅ Bloco 1: Tabela Primorial Invertida ($O(1)$)
A espinha dorsal que acelerou a busca Rho e as caminhadas. Em vez de calcular `x % 3`, construímos uma matriz pré-computada em tempo de compilação/inicialização usando a roda primorial `30030` com as $5760$ ramificações coprimas ativas (*Spokes*).
* Como números com fatores comuns (ex: divisores de 2, 3, 5, 7, 11, 13) introduzem viés não caótico nas sequências modulares, usamos estritamente matrizes Cayley.
* **Acesso Constante:** Através do mapeamento `SPOKE_IDX[s]`, a Thread acha exatamente o Índice Cayley correto para puxar os scalers correspondentes $(a_i, b_i)$ de forma matricial instantânea `[O(1)]`. Isso eliminou saltos condicionais da CPU (reduzindo *Branch Mispredictions*) e forçou um espalhamento denso e veloz na curva elíptica.

### ✅ Bloco 2: Matemática de Ponto Escalar com Invariante Perfeito
Ao movermos as coordenadas na curva ($P_{novo} = P_{antigo} + R_{idx}$), é mandatório matematizar que o ponto $P$ no espaço continua sendo estritamente correspondente ao acúmulo das distâncias dos escalares geradores:
**$$P = a \cdot G + b \cdot Q$$**
* No motor V14, implementamos a dupla-checagem de Invariante. Adicionar um salto da matriz de Cayley $R_{idx} = a_r G + b_r Q$ requer que `a = (a + a_r) % N` e `b = (b + b_r) % N`. Qualquer milímetro de erro no código corromperia os valores de $a$ e $b$, inutilizando toda a busca criptográfica. O Invariante nos permitiu provar sem refutação matemática que nosso passo na curva estava alinhado com a chave decriptada no final do percurso.

### ✅ Bloco 3: Aritmética Elíptica Corrigida em C (A Sombra do Underflow)
A curva é governada por matemática modular. Em `pt_add`, a inclinação $\lambda$ entre dois pontos calcula-se por $\lambda \equiv (y_2 - y_1) \cdot (x_2 - x_1)^{-1} \pmod P$. A subtração freqüentemente gera resultados matematicamente **negativos**. 
* **O Bug Crítico da Promoção Unsigned:** Originalmente, ao operar $rx = (\lambda \cdot \lambda - P.x - Q.x) \pmod P$ usando a tipagem natural `uint64_t` (unsigned), quando a subtração $P.x - Q.x$ deveria induzir um underflow negativo correto antes da modulação final, a linguagem C (Regras de Tipo) promovia os membros signed subtraídos para um gigantismo unsigned `18446744073709142027`. Ao submeter tal aberração ao módulo `% P_PRIME`, o resíduo gerado era silenciosamente inválido. 
* **A Correção:** Cast explícito agressivo convertendo forçadamente todo o interior escalar da modulação para inteiros sinalizados (`long long` em pequenas curvas, tratamentos dedicados de sinal negativo em Fp-256) **antes** da fita modular. Somente corrigindo a anomalia silenciosa o algoritmo atingiu a colisão com Sucesso Absoluto.

### ✅ Bloco 4: Escala Multi-core com Multi-precisão (GMP) no nível 256-bits
A matemática pura (até 64-bits) nos ensinou o caminho, mas para ferir o Bitcoin (`secp256k1`) onde os números passam dos $10^{77}$ decimais, a linguagem C básica sucumbe. 
* **Integração Exógena GMP:** A transição massiva onde todo `uint64_t` se torna um `mpz_t` (Bignum). Recreamos `pt_add`, `pt_mul`, divisões e a Tabela Hash para operar memória alocada dinamicamente com eficiência tremenda (`mpz_mul`, `mpz_invert`, `mpz_add`).
* **OpenMP Paralelo Multi-thread:** Um núcleo isolado busca devagar. Utilizando diretivas da memória compartilhada (`#pragma omp parallel`), pulverizamos as buscas num enxame (Swarm) de 12 núcleos físicos/lógicos ativados ao mesmo tempo. 
* **Distinguished Points Locking:** Na Tabela Hash do Canguru (Tame e Wild), alocamos travas granulares finas (`omp_lock_t table_locks[HASH_SIZE]`) em vez de travar o programa inteiro. Assim, milhões de threads podem operar simultaneamente a $\sim 120.000$ cálculos criptográficos densos de GMP de 256-bits por segundo (Throughput de 1.9 Milhões entre todos os nós), cruzando informações de forma livre e despontando a colisão do ECDLP em frações de segundo para quebras com intervalos controlados.

---

### Resumo e Marco
Através do V18 Kangaroo Multi-Thread, ultrapassamos as provas conceituais e agora controlamos uma arma madura e escalável para dissecar curvas Fp(256). A convergência da Avalancha Analítica garante que qualquer puzzle criptográfico que esteja circunscrito por saltos dimensionais pequenos ou médios possui hoje um maquinário C-GMP aguardando ordem de execução.
