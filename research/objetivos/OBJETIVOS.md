---
id: research.objetivos.v1
tipo_documento: investigacao.objetivo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-10-12
atualizado_em: 2026-12-08
---

# Objetivos de pesquisa

> Superficie viva do texto dos objetivos (`research/governanca/FONTES-E-ESCRITA.md` secao 9). O bloco entre os marcadores e de
> autoria exclusiva do Guilherme: so ele altera texto e status. Agentes so acrescentam notas datadas em `## Notas datadas`.
> Revisado em 2026-12-08 por instrucao do dono (ver `OBJETIVOS.log.md`). Inicializado como copia verbatim das linhas 46 a 84 de `fontes-t225/git/brain-README.md` (sha256 do arquivo 1d12a42a41eb014a5706b4af8bdc5860a7d9954def3cc4e75c6debfce079b139).

<!-- inicio-texto-do-dono -->
## Estado Atual dos Objetivos de Pesquisa

Abaixo, os resultados sintetizados de cada um dos 13 objetivos de pesquisa e modelagem. Os objetivos 1 a 6 vêm do README legado e **o texto original está preservado**, com uma **Revisão de 2026-12-08** acrescentada a cada um; o 7 é do dono (2026-10-27) e teve o status declarado; os objetivos 8 a 13 reúnem o que o projeto de fato fez desde agosto de 2026 (labs, claims e a verificação formal). Revisão feita pelo agente, por instrução direta do dono em chat em 2026-12-08, com base nos labs e nos dossiês citados; o dono veta ou reverte qualquer linha. O motivo e o pino estão em `OBJETIVOS.log.md`.

### Objetivo 1: Geração Determinística de Primos
**Status: ✅ ALCANÇADO**
Construção de crivos de altíssima performance utilizando a estrutura algébrica da Roda Primorial.
* **Resultados:** Arquiteturas como `SpokeBitElevationFracV3` rivalizam competitivamente com o estado da arte (`primesieve`), superando a referência ouro em escalas massivas (como 2T e 5T) pela mitigação da latência de cache. O algoritmo de fusão Cayley atinge $0.71\times$ do tempo do *primesieve* em domínio best-of-5.
* **Prova de Código:** [SpokeBitElevationFracV3.c](codigo/spokebit/SpokeBitElevationFracV3.c) | [v11_fusion_cayley.c](codigo/cayley/v11_fusion_cayley.c)

**Revisão de 2026-12-08** (redigida pelo agente por instrução do dono; ele veta ou reverte quando quiser): os números acima (`0.71×` do *primesieve*, `2T` e `5T`) vêm do README legado (`fontes-t225/git/brain-README.md`) e **não foram regenerados nesta revisão**; por `AGENTS.md` §2.4 ficam não-verificados até haver script, comando e saída. Os arquivos de código citados em "Prova de Código" **não estão no repositório** (`git ls-files | grep -E "SpokeBitElevationFracV3|v11_fusion_cayley"` sobre 30325 arquivos rastreados: zero linhas; controle positivo: `git ls-files | grep -c -E "research/ferramentas/validar\.js"` dá 14), e os caminhos relativos acima não resolvem. Sem laboratório aberto para este objetivo; o motor medido contra a fronteira (`primesieve`, em `vendor/primesieve/`) é instrumento, não avanço (§2.13).

### Objetivo 2: Verificação de Primalidade O(1)
**Status: ✅ ALCANÇADO (Com Limites de Memória)**
Modelagem computacional de formulações estáticas. Determina se um número é primo via tabelas O(1) ancoradas no Teorema Chinês do Resto.
* **Resultados e Limitações:** O motor atinge latência microscópica (`1.7 ns`), com *speedup* de 247× sobre Miller-Rabin. **Contudo**, a abordagem é estritamente vinculada à memória: a pré-computação do bitmap exige espaço exponencial relativo à densidade da roda primorial usada. É perfeito para segmentos de pesquisa ultradensa, mas impraticável como teste universal de primalidade para inteiros de tamanho criptográfico arbitrário.
* **Prova de Código:** [crt_primality_extensive.c](codigo/crt_primality_extensive.c)

**Revisão de 2026-12-08** (redigida pelo agente por instrução do dono; ele veta ou reverte quando quiser): o `1.7 ns` e o `247×` sobre Miller-Rabin vêm do mesmo README legado e **não foram regenerados**; o arquivo `crt_primality_extensive.c` não está no repositório (mesma varredura de `git ls-files` do objetivo 1: zero linhas). O artigo `artigos/01_primality_verification/` está como rascunho (`artigos/INDEX.md`). Sem laboratório aberto.

### Objetivo 3: Fatoração Híbrida de Semiprimos
**Status: ✅ ALCANÇADO (Eficaz em Chaves Específicas)**
Fatoração via Método Geométrico de Fermat ($N = A^2 - B^2$) restrito a grupos de inversão de Cayley.
* **Resultados e Limitações:** A topologia restritiva da matriz primorial aniquila **~98%** do espaço de busca em matrizes vulneráveis. Motores *Torus* aniquilaram chaves RSA fracas de 39 dígitos em milissegundos. **Contudo**, o ataque baseia-se fortemente na vizinhança topológica da raiz quadrada. Para chaves modernas geradas corretamente (onde P e Q habitam domínios distantes e caóticos), a redução para sub-exponencial não é suficiente para quebrar chaves de 2048-bits sem clusters hiper-massivos.
* **Prova de Código:** [fatorador_crt_omp.c](codigo/fatorador_crt_omp.c) | [v32_rsa_cuda.cu](codigo/v32_rsa_cuda.cu)

**Revisão de 2026-12-08** (redigida pelo agente por instrução do dono; ele veta ou reverte quando quiser): o `~98%` e o "39 dígitos em milissegundos" vêm do README legado e **não foram regenerados**; `fatorador_crt_omp.c` e `v32_rsa_cuda.cu` não estão no repositório. Tudo o que o próprio texto diz de limite continua valendo e é o que se sustenta: a redução vale para chaves fracas, e não quebra chave de 2048 bits. Sem laboratório aberto.

### Objetivo 4: Topologia Aplicada ao ECDLP (Bitcoin Puzzle)
**Status: 🟡 EM EXPANSÃO (Gargalo Escalável no 135-bits)**
Aceleração de colisão em curvas secp256k1 usando hiperplanos tensores primoriais.
* **Resultados e Limitações:** Concluímos quebras reais nos Puzzles 45 (7s) e 66 (4 min). **A realidade sobre o 135-bits:** O motor V56 Kangaroo está em validação técnica e consegue atingir mais de 20 milhões de saltos/s. Porém, a escala de 135-bits é computacionalmente colossal. Uma única GPU RTX 3050 não é estatisticamente viável para encontrar a chave sem a orquestração de um *grid/cluster* massivo distribuído. O que temos é um *blueprint* determinístico, mas requer hardware exponencial.
* **Prova de Código:** [v45_kangaroo_ultimate_135.cu](codigo/v45_kangaroo_ultimate_135.cu) | [v47_algebraic_elevation.cu](codigo/v47_algebraic_elevation.cu)

**Revisão de 2026-12-08** (redigida pelo agente por instrução do dono; ele veta ou reverte quando quiser): duas rotas para reduzir o ECDLP por estrutura primorial foram **medidas e fechadas** nos labs encerrados, e este objetivo não as sustenta. `research/labs/caminho-b`: o viés de `f(X,Y) mod W` nas órbitas `m·Q` é estrutural da curva `y² = x³ + 7` e não depende da chave `k` (replica com correlação ≥ 0,995 entre 8 chaves). `research/labs/ecdlp-orbit-investigation`: a soma telescópica não tem forma fechada conhecida porque a passagem PRODUTO → SOMA exige o logaritmo em `F_p`, que é o próprio DLP (Barreira 7). O artigo `artigos/03_primorial_cryptanalysis/` alega redução sub-exponencial e **não está validado** (rascunho, `artigos/INDEX.md`). O que resta é engenharia: o dossiê `artigos/puzzle135_dossie/dossie_puzzle135.tex` declara o ganho combinado do motor como `√3 × √2 ≈ 2,45×`, isto é, **fator constante** e não mudança de classe de complexidade. Nenhum `delta alvo` (§2.13) foi nomeado para este objetivo.

### Objetivo 5: Teoria Termodinâmica e Entropia dos Primos
**Status: 🟢 MADURO (Modelo Empírico, Não Causal)**
Formalização de análogos termodinâmicos aplicados à distribuição sequencial de números primos.
* **Resultados e Limitações:** Comprovamos a diminuição harmônica da Entropia de Shannon e mapeamos um comportamento que mimetiza o resfriamento de gases (Primon Gas de Julia-Spector) aliada à Lei de Bekenstein. **Entretanto**, este modelo é estritamente heurístico-físico. Ele descreve o *comportamento analítico* com extrema precisão, mas não constitui uma derivação aritmética ou topológica estrita para a formação mecânica dos primos.
* **Documentação Teórica:** `objetivos/obj_5_fisica_termodinamica/`

**Revisão de 2026-12-08** (redigida pelo agente por instrução do dono; ele veta ou reverte quando quiser): sem laboratório aberto; o objetivo é descrição do comportamento e continua como o texto diz (modelo heurístico, não derivação). A analogia `α ↔ X` do lab `unificacao-fine-structure-alpha` **não** é objeto de pesquisa: o próprio lab a declara analogia formal sem critério de morte; o que ele mede é a assinatura espectral do erro do crivo (Objetivo 10).

### Objetivo 6: Hipótese de Riemann (RH) — Framework Primorial Dilation
**Status: 🟢 EM FOCO PRINCIPAL (Teorema Condicional)**
Modelo de ponte geométrica abordando o limite de erro do agrupamento analítico.
* **Resultados e Limitações:** Foi validado matematicamente que a Roda Primorial possui rigidez elástica que impede um "Falso Zero" na reta não-crítica ($\sigma > 1/2$), pois a perturbação $O(x^\sigma)$ violaria as fronteiras rígidas do CRT. **A honestidade acadêmica exige afirmar:** Isto é um framework **condicional**. Prova a coerência com a Hipótese de Riemann baseada na identidade de Gallagher e variância tensorial, mas falta a união da prova em álgebra estrita requerida pela academia rigorosa para resolver o Problema do Milénio formalmente.
* **Documentação Teórica:** `objetivos/obj_6_riemann_hypothesis/` e preprint `paper_primorial_dilation.md`

**Revisão de 2026-12-08** (redigida pelo agente por instrução do dono; ele veta ou reverte quando quiser): o status "EM FOCO PRINCIPAL" não descreve mais o trabalho. O framework primorial como **rota de prova** foi reavaliado pelos claims: `C-109` (R4, marcado como resultado **conhecido**) mostra que a variância `V_q` ser `≪ x log^B x` é equivalente a RH e GRH (rota circular); `C-110` (R3) refuta a CUN Forte, com o gap crescendo em `k`; `C-111` (R3) fica como redução **condicional** (BTT), nunca rota não-circular; e o artigo `artigos/10_rh_primorial_obstructions/` foi encerrado como **NÃO SUBMETER** (o teorema-âncora já é conhecido). A decisão de reter publicação até um problema do milênio resolvido é `DEC-011`; a pergunta de se existe rota declarável até o enunciado oficial é o Objetivo 12. A nota datada 1, abaixo, registra a fonte externa (release `openai/math`) para σ > 7/8 e continua valendo.

### Objetivo 7: Algoritmo polinomial para o problema do clique máximo
**Status: 🟡 EM PESQUISA (sem algoritmo polinomial; o ataque é o pior caso e as instâncias abertas)**
Registrado em 2026-10-27 por decisão do dono, no chat, com as palavras: *"objetivo não é diretamente P vs NP mas um algoritmo polinomial para o problema do clique maximo, pode registrar como 7"*.
* **Leitura de fronteira (`AGENTS.md` §2.13).** Um algoritmo polinomial para o clique máximo implica P = NP (nota datada 2); por isso o lab atua em dois alvos mensuráveis. O primeiro é o **pior caso**: o critério do lab é o número de passos no pior caso (`estado-do-lab-2026-11-30.md`, l. 57), e nenhum resultado medido em grafos escolhidos o substitui. O segundo é uma instância publicada em aberto: o **delta alvo** é certificar ω(C1000.9) ≤ 114, um abaixo do teto publicado de Krpan e Povh (arXiv:2607.11726, §9.2; `research/labs/clique-maximo-espacos/fronteira.md`).
* **Resultado até hoje.** `C-114` (R3, `apoiado`, **condicional** a três hipóteses H1–H3 declaradas no dossiê; originalidade **não avaliada**) registra o teto ω(C1000.9) ≤ 114 por árvore certificada com theta e Cholesky. Não é publicação, não é revisão externa, e a constante de arredondamento H1 foi lida só em nota de aula. O descascamento por teto e a escada que desce já são de Krpan e Povh (`research/labs/clique-maximo-espacos/literatura-krpan-povh-2026-11-24.md`): isso é instrumento, e conta como avanço só o que move um número da fronteira.
* **Estado e fonte:** `research/labs/clique-maximo-espacos/lab.md` e `estado-do-lab-2026-11-30.md`. As notas datadas 2 e 3, abaixo, registram as duas fontes de 2026 sobre ETH, e nenhuma delas dá algoritmo polinomial.

### Objetivo 8: Fórmulas fechadas das camadas de clique do grafo de Paley (Sato–Tate vertical)
**Status: 🟡 EM PESQUISA (camadas 3 a 5 com fórmula; 6 e 7 abertas)**
Para o grafo de Paley `P_p` (`p ≡ 1 mod 4`), decidir se cada camada de clique `c_k(P_p)` tem fórmula fechada em `p` e nos invariantes quadráticos, lendo `c_k` como momento vertical de traços de Frobenius da família de Legendre, e provar a fórmula antes de promovê-la.
* **Resultados e Limitações:** segundo o próprio lab, `c_3` a `c_5` têm fórmula validada e composição formal (R3 interno para `J(p) = 2u`); `c_6`/`W_3` está **bloqueada** para validação; `c_7` está aberta e a decomposição é incompleta. A subárvore `exploratorio_c6/` é rigor R1–R2, com retratações registradas. A fórmula de `c_3` é **conhecida** (Dawsey–McCarthy 2020, Cor. 2.10): o que há de novo é a verificação por máquina (Objetivo 13).
* **Lab:** `research/labs/sato-tate-vertical-cliques/lab.md`. O ramo `omega(P_p)` e o BacktrackGreedy ficaram em `research/labs/ramsey-paley-clique` (encerrado) e em `artigos/09_paley_clique_ramsey/`.

### Objetivo 9: Ruído e carries de Kummer no binomial central e nos multinomiais
**Status: 🟡 EM PESQUISA (valor exato para k = 2; forma geral condicional; expoente squarefree apoiado em literatura não lida por inteiro)**
A constante de ruído do binomial `binom(mn, rn)` e dos multinomiais, e a densidade de coeficientes squarefree ou `K`-free.
* **Resultados e Limitações:** `C-091` (R3): para o binomial central o ruído exato é `C = 1/2 + η(1/2) = 1,1048986`. `C-113` (R3, `apoiado`, criado em 2026-11-26 pelo rito de claim nativo): forma fechada `C(N) → (k−1)/2 − ζ(1/2)(Σ√θ_j − 1)`, **condicional** a Sander, *Crelle* 430, Teorema 3, e sem taxa. A lei linear `C_k = (k−1)C` está **retratada** (`R-04`). O expoente de decaimento do squarefree aparece em Granville–Ramaré (1996); o lab o registra como corolário **condicional** a teoremas transcritos, cujas provas não foram lidas por inteiro (`research/labs/crivagem-kummer-altas-dimensoes/expoente-squarefree-2026-11-22.md`).
* **Labs:** `p007-lei-parabolica-r3` (sede da linha), `crivagem-kummer-altas-dimensoes`, `generalizacao-ruido-central` e `relacao-primo-quadrado-avancado` (os dois últimos encerrados).

### Objetivo 10: Espectro de coprimalidade, oscilações e informação do crivo
**Status: 🟠 MISTO (o núcleo é conhecido; as generalizações estão abertas; nenhuma estatística separa primos de pseudo-primos)**
* **Resultados e Limitações:** `C-100` (R3) dá o limite espectral `λ₁(A_N)/N → 0,67846226` (produto de Euler), e `C-101` a energia `6/π²`; o estado da arte é que `C-100`, `C-101` e `C-105` coincidem com o Teorema 1 de Zagier (2017), achado só em 2026-12-02 (`AGENTS.md` §2.13): **instrumento**, não avanço. Aberto: a constante espectral sobre `Z[i]` (`generalizacao-espectral-algebrica`). No lab `mertens-oscilacao-segunda-ordem`, o resultado maior é negativo: nenhuma estatística de `O(p)` testada até hoje distingue primos de sequências aleatórias de mesma densidade. `informacao-crivo-gaps` mede os bits sobre classes locais de gaps removidos por assinatura parcial de hiperplanos primoriais, depois de descontar controles negativos. `unificacao-fine-structure-alpha` testa se a assinatura FFT do erro do crivo squarefree em `γ_n/2` sobrevive a `N = 10⁷`. `crivo-tensorial-bridge` pergunta se `V̂(k,x)` é `O(1)` ou cresce como `ln q`.

### Objetivo 11: Ressonância das curvas elípticas com fatores primoriais
**Status: 🟡 EM PESQUISA (instrumento até a precedência ser conferida)**
A Lei do Ressonador: o excesso `ρ(q,d)` da frequência de `q | N_p` sobre `1/q` satisfaz `ρ > 1 ⇔ (d/q) = +1` e depende só do discriminante CM `d`. O algoritmo de Schoof em `O(log⁵ p)` é **instrumento** (mede `a_p` em escala criptográfica); o bloqueador registrado é o fallback `O(p)` para `ℓ ≥ 3` em curvas genéricas.
* **Lab e fronteira:** `research/labs/curvas-elipticas-schoof/lab.md` e `fronteira.md`. Os resultados de `ponte-isogenias-2026-12-03.md` ainda **não têm parecer**.

### Objetivo 12: Rota declarável até o enunciado oficial de um problema do milênio
**Status: 🔵 PERGUNTA ABERTA (sem alvo escolhido; `DEC-011`)**
Existe, a partir de algum lab aberto, uma cadeia finita de enunciados (claim com o rigor que tem, teorema publicado com a profundidade de leitura da §2.11, ou hipótese nomeada como hipótese) até o enunciado oficial do Clay de um dos sete problemas, ou até um caso que o próprio enunciado nomeia como suficiente? A pergunta é binária e o **não** é resposta aceita.
* **Regra vigente:** a publicação fica retida até um problema do milênio resolvido, com enunciado oficial passando a barra de evidência (`DEC-011`); pesquisar, revisar e integrar não esperam por isso. Escolher o alvo por dedução ("o projeto é de primos, logo Riemann") é alvo sem rota.
* **Lab e estudos:** `research/labs/programa-milenio-rota-ao-enunciado-oficial/lab.md`; `research/avaliacoes/estudo-prova-rh-2026-11-22/` (estudo registrado do que a prova de RH anunciada em 2026-11 poderia dar de mecanismo aos labs, sem reproduzi-la).

### Objetivo 13: Verificação formal dos claims em Lean 4 sobre Mathlib
**Status: 🟡 INFRAESTRUTURA PRONTA, 0 claims ligados**
Tornar regenerável a modalidade "prova formal completa" da condição 1 da barra (`AGENTS.md` §2.5): cada claim de enunciado matemático com um `.lean` sem `sorry`, com axiomas só os padrão, e um crítico que confere a **fidelidade do enunciado**, que a máquina não confere.
* **Estado (`npm run lean:verificar`, `npm run lean:controle`, `npm run lean:inventario`):** projeto `lean/` com 3 teoremas verificados (o piloto de ambiente e `c_3` do grafo de Paley, `PrimosPaley.paley_c3`, sobre qualquer corpo finito com `|F| ≡ 1 mod 4`), controle negativo que reprova `sorry`, e o inventário dos 78 dossiês de claim com triagem por classe (35 de enunciado matemático, 28 de cálculo finito, 5 negativos, 7 fora do alcance, 3 retratados; triagem é juízo, não fato). **Nenhum dossiê `C-NNN` tem ainda prova em Lean.**
* **Falta:** ligar a verificação ao rito (campo no dossiê e conferência no validador, que é ferramenta de nível 3), e formalizar a classe A pela ordem do inventário.
* **Projeto:** `lean/README.md`; `lean/INVENTARIO.md`.

### Como o progresso se mede (`DEC-015`, `AGENTS.md` §2.13)
Progresso é só o que muda o estado da arte publicado: resolver ou refutar enunciado que fonte publicada declara aberto, melhorar número publicado contra o melhor valor publicado, ou prova nova ou contraexemplo para afirmação publicada. Reproduzir, reformular ou medir objeto que só o lab define é **instrumento**. Linha nova escreve `fronteira.md` antes do primeiro experimento; hoje há fronteira escrita para o clique (Objetivo 7) e para as curvas elípticas (Objetivo 11), e as demais linhas vivas escrevem a sua na próxima sessão que tocar nelas.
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
