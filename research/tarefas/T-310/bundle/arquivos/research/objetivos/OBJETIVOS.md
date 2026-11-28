---
id: research.objetivos.v1
tipo_documento: investigacao.objetivo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-10-12
atualizado_em: 2026-10-27
---

# Objetivos de pesquisa

> Superficie viva do texto dos objetivos (`research/governanca/FONTES-E-ESCRITA.md` secao 9). O bloco entre os marcadores e de
> autoria exclusiva do Guilherme: so ele altera texto e status. Agentes so acrescentam notas datadas em `## Notas datadas`.
> Inicializado como copia verbatim das linhas 46 a 84 de `fontes-t225/git/brain-README.md` (sha256 do arquivo 1d12a42a41eb014a5706b4af8bdc5860a7d9954def3cc4e75c6debfce079b139).

<!-- inicio-texto-do-dono -->
## Estado Atual dos Objetivos de Pesquisa

Abaixo, os resultados sintetizados de cada um dos 7 macro-objetivos de engenharia e modelagem da pesquisa.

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

### Objetivo 7: Algoritmo polinomial para o problema do clique máximo
**Status: não declarado pelo dono**
Registrado em 2026-10-27 por decisão do dono, no chat, com as palavras: *"objetivo não é diretamente P vs NP mas um algoritmo polinomial para o problema do clique maximo, pode registrar como 7"*.
<!-- fim-texto-do-dono -->

## Notas datadas

### Nota 1 - alvo: Objetivo 6, "Falso Zero" e "framework condicional" (linha 83 da copia em fontes-t225/git/brain-README.md)

<!-- inicio-nota T-228 / OP-878 -->
> **Nota datada - 2026-10-09 (T-228; origem OP-878; base RES-T-225 e RC-T-225; superficie criada por T-237, OP-889).** O release
> publico `openai/math` (commit `fd4aeeb2`, familia 003, manuscrito *The Quasi-Riemann Hypothesis:
> A Zero-Free Half-Plane ℜs > 7/8*) declara provar, sem hipotese condicional, que ζ(s) e toda
> L-funcao de Dirichlet nao tem zero em ℜs > 7/8 (Teorema 1.1: *"has no zero in ℜs > 7/8."*
> [LIDO - excerto de 003a: §1-§2 + referencias + janelas, l.102]). Estado de verificacao
> declarado em 2026-10-09: os dois enunciados-alvo (ζ e Dirichlet, 7/8) constam de `main_results`
> do catalogo Lean do release; o catalogo declara `review: status: unchecked` e nao declara
> `sorry_count` para elas (nao declarado incompleto nao e o mesmo que declarado sem `sorry`); o Lean
> nao foi compilado nem verificado por este projeto; nenhuma revisao externa declarada. O manuscrito nao afirma a Hipotese de Riemann (l.109).
> Para este texto: a exclusao de um "Falso Zero" com σ > 1/2, apresentada como framework condicional,
> passa a ter, na sub-faixa σ > 7/8, declaracao incondicional de fonte externa.
> Esta nota nao retrata nem enfraquece nenhuma implicacao condicional deste texto (RC-T-225 A2:
> superado so na sub-faixa σ > 7/8; a faixa 1/2 < σ ≤ 7/8 fica exatamente como esta). Tudo acima
> e condicional a correcao do manuscrito, que o projeto nao julgou. Registro historico: o texto
> do dono acima desta nota nao foi alterado.
<!-- fim-nota T-228 / OP-878 -->

### Nota 2 - alvo: Objetivo 7, "Algoritmo polinomial para o problema do clique máximo"

<!-- inicio-nota T-276 / OP-952 -->
> **Nota datada - 2026-10-27 (T-276, `falhou` por critério de morte; registro OP-952; base RES-T-276 e RC-T-276).**
> (1) Equivalência: o problema de decisão CLIQUE é NP-completo (Karp 1972, não lido; página Wikipedia
> *Clique problem*, fonte secundária, lida por ferramenta). Logo um algoritmo polinomial para o clique
> máximo implica P = NP, e P = NP daria tal algoritmo por busca binária no tamanho. É argumento lógico,
> juízo e não experimento; o texto do dono acima não foi alterado. (2) O que T-276 apurou: a 378
> (`openai/math`, ETH falsa) conta #k-SAT em tempo subexponencial; se estiver correta, a codificação
> padrão com circuito de limiar de O(v) portas daria clique máximo em 2^{o(v)}, que é subexponencial
> e **não polinomial**. Essa derivação é condicional à correção da 378 e ao circuito de limiar (fonte
> não lida), e nenhum revisor externo a verificou. A 378 não contém algoritmo para clique, nenhuma linha
> do projeto ligada ao Objetivo 7 mudou de leitura, e a rota ficou como registro R1. Esta nota não retrata
> nem enfraquece o objetivo.
<!-- fim-nota T-276 / OP-952 -->

### Nota 3 - alvo: Objetivo 7, "Algoritmo polinomial para o problema do clique máximo" (complemento à Nota 2)

<!-- inicio-nota T-282 / OP-962 -->
> **Nota datada - 2026-10-31 (T-282; origem OP-962; base RES-T-282).** Complemento à Nota 2, que não é alterada. O paper da Anthropic *A 2^{o(n)} Time Algorithm for 3-SAT* (pasta `eth/` de `anthropics/formal-math`, commit `16a5ce41304f`, Apache-2.0; `paper.pdf` sha256 `7af518b09342c967ea371c74b8989806684c5d02aabe5763ca08554aff5025a0`, copiado em `fontes-t282/`) declara refutar ETH e enuncia, como Corolário 7 (p. 21–22), que para todo δ > 0 conta em O(2^{δn}) os conjuntos independentes e as cliques de tamanho s de um grafo com n vértices (qualquer número de arestas) e decide Clique no mesmo tempo [LIDO - §7, Corolário 7 e prova, texto integral do PDF, enunciado conferido na imagem da p. 21]. A prova de contagem reduz clique a conjunto independente no complemento e usa um circuito de O(n) portas que testa |S| = s, citando Impagliazzo–Paturi–Zane (2001, prova do Teorema 5); a redução de decisão é citada, não reproduzida. Separação: o que o paper traz como argumento próprio é a contagem e Dominating Set; a decisão de Clique em O(2^{δn}) o próprio paper diz que "follow[s] from prior work [IPZ01, FG04]" [LIDO - §1, p. 2; prova do Corolário 7, p. 21]. O circuito do paper é "a circuit with O(n) gates of two inputs" que testa |S| = s, citado de IPZ01, sem vocabulário de limiar [LIDO - Corolário 7, prova, p. 21; 0 hits para "threshold circuit" no texto extraído]; ele conta subconjuntos de tamanho exato e não é, por leitura, o circuito de limiar da Nota 2. Em relação à Nota 2: a construção do circuito segue não lida por este projeto (IPZ01 não aberto), a taxa explícita 2^{O(v log log v/√(log v))} não é enunciada no Corolário 7 (só 2^{δv} para todo δ > 0), e o Lean da fonte enuncia `ETHIsFalse` e o Teorema 1 (contagem de k-CNF), não o Corolário 7. O resultado continua **subexponencial e não polinomial**; o próprio paper diz que não resolve P vs NP diretamente nem dá algoritmos práticos [LIDO - §1, p. 1–2]. O paper se declara concorrente e independente da 378 (OpenAI) [LIDO - §1, p. 2]; este projeto não verificou nenhuma das duas fontes, e duas fontes que declaram o mesmo tipo de resultado não são verificação. Esta nota não retrata nem enfraquece o objetivo, nem altera o texto do dono.
<!-- fim-nota T-282 / OP-962 -->
