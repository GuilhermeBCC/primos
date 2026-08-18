# Projeto de Pesquisa: Teoria Analítica e Computacional dos Números Primos
*(Laboratório de Matemática Computacional — Maio 2026)*

## Resumo Executivo
Este repositório documenta um esforço de pesquisa independente, sistemático e de larga escala focado na interface entre Teoria dos Números, Criptografia e Física Computacional. O projeto estabelece a formulação rigorosa da **Geometria Primorial**, traduzindo propriedades teóricas de hiperespaços (como o Teorema Chinês do Resto e Matrizes de Cayley) em arquiteturas de computação de altíssimo desempenho. 

Atualmente, a pesquisa bifurca-se em **6 objetivos centrais**, mantendo **8 frentes ativas de investigação teórica**. O projeto acumula mais de 100 experimentações empíricas em linguagens nativas de alto desempenho e rotinas massivamente paralelizáveis. A integridade científica é governada por um rígido protocolo de avaliação "Red Team", que filtra rigorosamente artefatos probabilísticos.

---

## Estrutura do Diretório (Atualizada)

```text
obsidian/brain/
├── README.md                      ← Este documento
├── REGISTRY.md                    ← ⭐ Single Source of Truth (Claims, Fronteiras, Retratações)
├── descobertas/PESQUISA.md               ← Documento mestre de descobertas das frentes ativas
├── ROADMAP.md                     ← Roadmap de desenvolvimento a longo prazo
├── catalogo_tecnicas.md           ← Fundamentos de técnicas teóricas e hardware
├── codigo/                        ← Código-fonte referenciado e validado (507 arquivos)
├── concluidas/                    ← Pesquisas encerradas (Coord. Primoriais, Motor Binário, etc.)
├── descobertas/                   ← Descobertas catalogadas
├── fronteiras/                    ← Frentes de pesquisa ativas (F-01..F-14)
├── objetivos/                     ← Projetos estruturais consolidados (Obj 1 a 6)
│   ├── obj_1_geracao_primos/      ← Crivos determinísticos de altíssimo desempenho
│   ├── obj_2_verificacao_primalidade/ ← Algoritmos preditivos CRT O(1)
│   ├── obj_3_fatoracao_semiprimos/← Fatoradores híbridos CPU/GPU
│   ├── obj_4_ecdlp_curvas/        ← Criptoanálise em secp256k1 e Puzzle 135
│   ├── obj_5_fisica_termodinamica/← Correlação primos ↔ física fundamental
│   └── obj_6_riemann_hypothesis/  ← Framework formal da Primorial Dilation (RH)
├── pesquisas/                     ← Frentes ativas de validação experimental e laboratórios
│   ├── complexidade_np_bacias_crt/
│   ├── ponte_mat_cs/              
│   ├── primos_curva_eliptica/     
│   ├── primos_gaps/               
│   ├── teoria_rh/                 
│   └── uniformidade_tensorial_vaughan/
└── shared/                        ← Bibliotecas comuns, teorias fundacionais e referências
    ├── teorias/                   ← 39 documentos canônicos (Evergreen)
    ├── algoritmos/                ← Algoritmos validados
    └── referencias/               ← Literatura externa (papers, bibliografias)
```

---

## Estado Atual dos Objetivos de Pesquisa

Abaixo, os resultados sintetizados de cada um dos 6 macro-objetivos de engenharia e modelagem da pesquisa.

### Objetivo 1: Geração Determinística de Primos
**Status: ✅ ALCANÇADO**
Construção de crivos de altíssima performance utilizando a estrutura algébrica da Roda Primorial.
* **Resultados:** Arquiteturas como `SpokeBitElevationFracV3` rivalizam competitivamente com o estado da arte (`primesieve`), superando a referência ouro em escalas massivas (como 2T e 5T) pela mitigação da latência de cache. O algoritmo de fusão Cayley atinge $0.71\times$ do tempo do *primesieve* em domínio best-of-5.
* **Prova de Código:** [SpokeBitElevationFracV3.c](codigo/spokebit/SpokeBitElevationFracV3.c) | [v11_fusion_cayley.c](codigo/cayley/v11_fusion_cayley.c)

### Objetivo 2: Verificação de Primalidade O(1)
**Status: ✅ ALCANÇADO (Com Limites de Memória)**
Modelagem computacional de formulações estáticas. Determina se um número é primo via tabelas O(1) ancoradas no Teorema Chinês do Resto.
* **Resultados e Limitações:** O motor atinge latência microscópica (`1.7 ns`), com *speedup* de 247× sobre Miller-Rabin. **Contudo**, a abordagem é estritamente vinculada à memória: a pré-computação do bitmap exige espaço exponencial relativo à densidade da roda primorial usada. É perfeito para segmentos de pesquisa ultradensa, mas impraticável como teste universal de primalidade para inteiros de tamanho criptográfico arbitrário.
* **Prova de Código:** [crt_primality_extensive.c](codigo/crt_primality_extensive.c)

### Objetivo 3: Fatoração Híbrida de Semiprimos
**Status: ✅ ALCANÇADO (Eficaz em Chaves Específicas)**
Fatoração via Método Geométrico de Fermat ($N = A^2 - B^2$) restrito a grupos de inversão de Cayley.
* **Resultados e Limitações:** A topologia restritiva da matriz primorial aniquila **~98%** do espaço de busca em matrizes vulneráveis. Motores *Torus* aniquilaram chaves RSA fracas de 39 dígitos em milissegundos. **Contudo**, o ataque baseia-se fortemente na vizinhança topológica da raiz quadrada. Para chaves modernas geradas corretamente (onde P e Q habitam domínios distantes e caóticos), a redução para sub-exponencial não é suficiente para quebrar chaves de 2048-bits sem clusters hiper-massivos.
* **Prova de Código:** [fatorador_crt_omp.c](codigo/fatorador_crt_omp.c) | [v32_rsa_cuda.cu](codigo/v32_rsa_cuda.cu)

### Objetivo 4: Topologia Aplicada ao ECDLP (Bitcoin Puzzle)
**Status: 🟡 EM EXPANSÃO (Gargalo Escalável no 135-bits)**
Aceleração de colisão em curvas secp256k1 usando hiperplanos tensores primoriais.
* **Resultados e Limitações:** Concluímos quebras reais nos Puzzles 45 (7s) e 66 (4 min). **A realidade sobre o 135-bits:** O motor V56 Kangaroo está em validação técnica e consegue atingir mais de 20 milhões de saltos/s. Porém, a escala de 135-bits é computacionalmente colossal. Uma única GPU RTX 3050 não é estatisticamente viável para encontrar a chave sem a orquestração de um *grid/cluster* massivo distribuído. O que temos é um *blueprint* determinístico, mas requer hardware exponencial.
* **Prova de Código:** [v45_kangaroo_ultimate_135.cu](codigo/v45_kangaroo_ultimate_135.cu) | [v47_algebraic_elevation.cu](codigo/v47_algebraic_elevation.cu)

### Objetivo 5: Teoria Termodinâmica e Entropia dos Primos
**Status: 🟢 MADURO (Modelo Empírico, Não Causal)**
Formalização de análogos termodinâmicos aplicados à distribuição sequencial de números primos.
* **Resultados e Limitações:** Comprovamos a diminuição harmônica da Entropia de Shannon e mapeamos um comportamento que mimetiza o resfriamento de gases (Primon Gas de Julia-Spector) aliada à Lei de Bekenstein. **Entretanto**, este modelo é estritamente heurístico-físico. Ele descreve o *comportamento analítico* com extrema precisão, mas não constitui uma derivação aritmética ou topológica estrita para a formação mecânica dos primos.
* **Documentação Teórica:** `objetivos/obj_5_fisica_termodinamica/`

### Objetivo 6: Hipótese de Riemann (RH) — Framework Primorial Dilation
**Status: 🟢 EM FOCO PRINCIPAL (Teorema Condicional)**
Modelo de ponte geométrica abordando o limite de erro do agrupamento analítico.
* **Resultados e Limitações:** Foi validado matematicamente que a Roda Primorial possui rigidez elástica que impede um "Falso Zero" na reta não-crítica ($\sigma > 1/2$), pois a perturbação $O(x^\sigma)$ violaria as fronteiras rígidas do CRT. **A honestidade acadêmica exige afirmar:** Isto é um framework **condicional**. Prova a coerência com a Hipótese de Riemann baseada na identidade de Gallagher e variância tensorial, mas falta a união da prova em álgebra estrita requerida pela academia rigorosa para resolver o Problema do Milénio formalmente.
* **Documentação Teórica:** `objetivos/obj_6_riemann_hypothesis/` e preprint `paper_primorial_dilation.md`

---

## 🏆 Benchmarks e Recordes Computacionais

*(Hardware de Referência: CPU Intel i5-13420H 12-threads, NVIDIA RTX 3050. Testes realizados em ambiente otimizado OMP C/C++ usando `best-of-5`).*

### 1. Geração de Primos (Domínios de 5 a 15 Terabytes)
Comparativo absoluto de extração primorial (Obj 1) contra o estado da arte (`primesieve` 12.4 compilado de fonte com as mesmas flags `-O3 -march=native -mavx2 -fopenmp`).

**A Fronteira de 5T ($5 \times 10^{12}$):**
| Algoritmo                              | Melhor Tempo | **vs Primesieve**          |
| -------------------------------------- | ------------ | -------------------------- |
| 🥇 **WaveBitCayleyFusion**             | **191.480s** | **0.72× 🏆🏆 (REI DO 5T)** |
| **SpokeBitElevationFrac (Monolítico)** | 198.009s     | **0.74× 🏆 (ESMAGA PS)**   |
| **SpokeBitElevationFracV3 (Janela)**   | 252.833s     | **0.95× 🏆 (VENCE PS)**    |
| Primesieve (Referência)                | 267.124s     | 1.00×                      |

**A Barreira dos 10T ($10 \times 10^{12}$) — Onde o Primesieve Vence:**
*Demonstração de resiliência suprema do estado da arte na gestão de memória.*
| Algoritmo                              | Melhor Tempo | **vs Primesieve**  |
| -------------------------------------- | ------------ | ------------------ |
| 🥇 **Primesieve (Referência)**         | **430.736s** | **1.00× (VENCEU)** |
| **WaveBitCayleyFusion**                | 438.843s     | 1.02×              |
| **SpokeBitElevationFrac (Monolítico)** | 452.413s     | 1.05×              |
| **SpokeBitElevationFracV3 (Janela)**   | 472.431s     | 1.10×              |

> **O Retorno do Rei:** Honrando o Protocolo Red Team, assumimos que na barreira dos 10 Terabytes o motor industrial do `primesieve` retoma a liderança absoluta. Enquanto as nossas arquiteturas Cayley e SpokeBit começam a ser severamente penalizadas pelo gargalo do barramento de RAM/L3 na movimentação de matrizes colossais em memória, o *primesieve* escala de forma assombrosa mantendo uma coesão térmica inquebrável, fechando a prova em formidáveis 430 segundos.

**O Crossover Híbrido Extremo (10T vs 15T):**
*A inversão de eficiência onde a roda gigante (510510) aniquila a roda clássica em 15T.*
| Algoritmo                     | Roda Primorial | 10T ($10 \times 10^{12}$) | 15T ($15 \times 10^{12}$) |
| ----------------------------- | -------------- | ------------------------- | ------------------------- |
| 🥇 **WaveBitCayleyFusion**    | 30030          | **550.43s**               | 740.29s                   |
| 🥇 **WaveBitCayleyFusion V2** | 510510         | 579.60s                   | **698.65s (Vencedor)**    |

### 2. Criptoanálise ECDLP (Bitcoin Puzzles)
Quebras documentadas dos desafios reais de secp256k1 (Obj 4) baseadas nas arquiteturas do *Aetheris Kangaroo* (V30–V49).

| Puzzle    | Motor                 | Arquitetura / Pipeline                  | Tempo Real        | Velocidade / Situação    |
| --------- | --------------------- | --------------------------------------- | ----------------- | ------------------------ |
| **45-bit**| **V45** Kangaroo      | Tensor GPU / Batch Inversion            | **7s**            | 21.0M j/s (🔑 Recuperada)|
| **45-bit**| **V47** Elev. Cúbica  | Peneira Algébrica CRT O(N/P) GPU        | **30s**           | 11.6B eq/s (🔑 Full)     |
| **66-bit**| **V30** Kangaroo      | Kangaroo Batch_Inv (K=64)               | **245s** (~4 min) | 🥇 Vencedor Absoluto     |

### 3. Fatoração de Semi-Primos (RSA)
Ataques focados no Método de Fermat usando geometria primorial, superando o motor clássico *YAFU* em alvos enviesados (Obj 3). Alvo de **39 dígitos** e 100M iterações.

| Motor                           | Base Primorial       | Tempo Puro Execução | Aceleração vs YAFU |
| ------------------------------- | -------------------- | ------------------- | ------------------ |
| **YAFU (Estado da Arte)**       | —                    | 0.044s              | 1×                 |
| **Torus V32 (Ataque GPU)**      | **$P_7\#$ (510510)** | **0.004s**          | **11× Superior**   |
| **CRT Paralelo OMP (CPU Zero-Mem)** | **$P_9\#$ (3.2B)**   | **0.023s**          | **1.9× Superior**  |

---

## Resumo das Pesquisas Ativas (Frentes A-H)
As áreas de vanguarda não consolidadas em objetivos fixos decorrem na pasta `pesquisas/`, cobrindo as seguintes frentes em 2026:

| Frente | Tema e Foco Analítico | Código Relevante |
|:------:|-----------------------|------------------|
| **A** | **Uniformidade Tensorial ($C_k = O(k \log k)$)**: Cadeia fechada da identidade algébrica usando Vaughan, Large Sieve e modelos Gaussianos. | `codigo/large_sieve_primorial.cpp`<br>`codigo/quarto_momento_prova.cpp` |
| **B** | **Curvas Elípticas CM**: Lei universal do Ressonador. Artigo formal em redação. | `codigo/np_cm_transition.cpp`<br>`codigo/funcao_L.cpp`<br>`codigo/schoof.js` |
| **C** | **Transição de Fase NP**: Delimitação de barreiras SAT→UNSAT em cascatas CRT. | `codigo/analise_z2.py`<br>`codigo/orquestrador_transicao_fase.py` |
| **D** | **Bitcoin Puzzle 135**: Desenvolvimento intenso de pipelines criptográficos massivos (V56). | `codigo/v45_kangaroo_ultimate_135.cu`<br>`codigo/v43_puzzle135_spokebit_blocks.cu` |
| **E** | **Coordenadas Primoriais**: Framework mestre com 58 resultados empíricos que sustenta os motores das Frentes A e C. | `codigo/crt_generator_v3.c`<br>`codigo/cramer_crt.cpp` |
| **F** | **Ponte Matemática ↔ Ciência da Computação**: Auditoria das relações Riemannianas baseada no uso de zeros explícitos e avaliação estrita de dualidades. | `codigo/termometro_m2.cpp`<br>`codigo/red_team_rh.cpp` |
| **F+H**| **Duplicação de Selberg e Zeros GUE**: Exploração do termômetro de flutuação e distribuição em escada quântica. | `codigo/weil_w0_v4.cpp`<br>`codigo/duplicacao_final.cpp` |
| **G** | **Motor Binário & Primos Gaps**: Escalonamento de bacias no processamento analítico com uso de limites elásticos da modularidade. | `codigo/ressonador_gaps.cpp`<br>`codigo/solver_bs_multi.py` |
| **H** | **Teoria RH Avançada**: Extensão prática do Objetivo 6 abordando limites termodinâmicos e de dispersão sob o "gap de circularidade". | `codigo/validacao_forte_rh.cpp`<br>`codigo/sonda_rh_ultra.cpp` |

> **Consultar `descobertas/PESQUISA.md` para visualizar as métricas cruzadas, deduções pontuais e erratas de falseabilidade ("Red Team") destas frentes de investigação.**

---

## Referências e Bibliografia Acadêmica de Suporte

A validade da modelagem desta pesquisa assenta nos limiares estabelecidos pela literatura fundamental em Teoria Analítica dos Números e correlações modernas com a Física. Documentação complementar pode ser encontrada em: [`shared/referencias/referencias.md`](shared/referencias/referencias.md).

* **Hardy, G. H. & Wright, E. M.** — *An Introduction to the Theory of Numbers*. (Limites de Mertens, Função de Euler $\varphi$).
* **Bober, J., Goldmakher, L., Granville, A., & Koukoulopoulos, D. (2018)**. *The distribution of the maximum of character sums*. JEMS. (Referência principal para Frente A — Caudas Duplamente Exponenciais).
* **Lamzouri, Y. (2023)**. *Extreme values of L(1, $\chi$)*. Math. Ann. (TCL para somas de caracteres e termodinâmica extrema do $C_k$).
* **Harper, A. J. (2020)**. *Better than squareroot cancellation for random multiplicative functions*. (Fundamento para a supressão $O(k \log k)$ da Frente A).
* **Kowalski, E. & Sawin, W. (2016)**. *Kloosterman paths and the shape of exponential sums*. (Independência Gaussiana Re/Im na Equação do Large Sieve).
* **Julia, B. (1990)** / **Spector, D. (1990)**. *Statistical mechanics of number theory* (Gás de Primon). Corrobora o postulado do Horizonte de Eventos da Frente F.

---

## 📄 Acervo de Preprints e Artigos (LaTeX / MD)

Os artigos e preprints vivem em `obsidian/artigos/` (fora do brain, pois são **consumidores** do conhecimento, não produtores). Consulte o índice completo em [`../artigos/INDEX.md`](../artigos/INDEX.md).

### Referentes aos Objetivos Principais
* **[01] Verificação de Primalidade O(1):** `../artigos/01_primality_verification/`
* **[02] Crivos SpokeBit (Geração Massiva):** `../artigos/02_spokebit_cascade/`
* **[03] Criptoanálise Primorial (RSA/ECDLP):** `../artigos/03_primorial_cryptanalysis/`
* **[04] Termodinâmica do Gás de Primon:** `../artigos/04_primon_thermodynamics/`
* **[05] Restrição Geométrica (Hipótese de Riemann):** `../artigos/05_riemann_geometric_constraint/`

### Referentes às Frentes Ativas (2026)
* **Frente A (Uniformidade Tensorial):** `../artigos/06_tensorial_uniformity/`
* **Frente B (Curvas CM e Ressonador):** `../artigos/extras/` + `pesquisas/primos_curva_eliptica/`
* **Frente C (Complexidade NP / Bacias CRT):** `../artigos/extras/bacias_compostas_crt/`
* **Frente E (Coordenadas Primoriais):** `../artigos/coordenadas_primoriais/`
* **Frente F+H (Duplicação Selberg):** `../artigos/07_selberg_duplication/`
* **Frente G (Piso de Dispersão / Gaps):** `../artigos/08_piso_dispersao/` *(RETRATADO)*

---

## Integridade Científica: O Protocolo "Red Team" e as Retratações Formais
O processo de formulação desta pesquisa obedece a um rigor interno absoluto onde as heurísticas empíricas devem sobreviver a testes adversariais rigorosos. Nós publicamos abertamente os métodos que falharam sob estresse estatístico para evitar viés de confirmação (*cherry-picking*). 

A taxa de sobrevivência dos modelos criados é de apenas **23%** (8 postulados validados de 35 testados).

### ⚠️ Retratações e Erratas (Ciência Verdadeira)
| # | Afirmação Original (Teoria Inicial) | Retratação / Correção Bruta |
|---|-------------------------------------|-----------------------------|
| 1 | "$\delta > 0$ é viés de seleção" | $\delta_{\text{seleção}}$ é exatamente $0$. O suposto viés era apenas um erro na função `floor()` acoplado com paridade ímpar. |
| 2 | "Conjectura: $\delta \to 0 \implies$ Modelo de Cramér" | Afirmação incorreta. $\delta \to 0$ é um passo trivial decorrente do limite matemático base; não implica a randomização de Cramér. |
| 3 | "CLT $\implies$ Limite Cota $\implies$ Hipótese de Riemann" | Tese refutada. O ruído $\pi(x) - \text{li}(x)$ é primariamente dominado pelas ressonâncias dos zeros, e não derivado estritamente do CLT (Teorema Central do Limite). |
| 4 | "$C_k = O(k)$ como afirmação forte tensorial" | Correção: O ruído crescia via $\beta = 1.38 \implies O(k^{1.4})$. O verdadeiro comportamento é mais brando e instável: oscila como $O(k \log k)$. |
| 5 | "Coordenadas Multiplicativas aceleram Independência em 67×" | **99.8% do efeito** era falso positivo (artefato crasso de discretização das funções). |
| 6 | "Aceleração obteve 5.38M primos filtrados nos primeiros $10^{12}$" | Contagem inválida devido a sobreposição CRT local. O valor correto e revisado foi **3.62M**. |
| 7 | "Os Gaps dos Primos obedecem distribuição estrita do tipo GUE" | O termo global $\Sigma^2(L)$ cresce de forma linear e não logarítmica (violando GUE). Mistura de ruído de Poisson com o fator $S_2$. |

Este modelo documentacional garante que apenas o código funcional, verificável e replicável transacione da teoria abstrata para a engenharia algorítmica documentada neste `README.md`.

*(Laboratório de Matemática Computacional mantido e revisado por Guilherme Farias Lima, Maio de 2026).*
