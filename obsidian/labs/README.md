# 🧪 Laboratório de Pesquisa Ativa (Labs)

> **⚠️ REGRA ESTRITA DO AGENTE DE IA (DIRETRIZ MESTRA)**
> 
> 1. **Ambiente Isolado:** O agente de IA **só pode trabalhar, errar, testar e criar rascunhos dentro desta pasta (`obsidian/labs/`)**. Nenhuma pesquisa ativa ou código experimental deve ser iniciado fora daqui.
> 2. **Santuário do Conhecimento:** A pasta `obsidian/brain/` e o banco de dados SQLite (`brain.db`) são santuários de **conhecimento consolidado**.
> 3. **Protocolo de Promoção (Critério R3):** Uma informação, descoberta ou algoritmo só poderá ser promovido e movido para a pasta `brain/` (ou adicionado como Claim no dashboard) **depois de passar pela Revisão 3 (R3)** — o que significa que foi testado, sofreu red-teaming rigoroso e obteve maturidade comprovada.

---

### Estrutura de Trabalho
Sempre que iniciarmos um novo experimento, criaremos uma subpasta aqui (ex: `labs/experimento_curvas/`) para realizar os cálculos sujos, benchmarks de C++ e rascunhos matemáticos. Somente após a consolidação final (R3) os arquivos serão transcritos para o formato definitivo no `brain`.

### Projetos Ativos

| Lab | Status | Descrição |
|-----|--------|-----------|
| [[bitcoin_puzzle/]] | 🟡 Em andamento | Motores e algoritmos paralelos (Kangaroo CUDA, Batch Inversion, BSGS) para o ECDLP em puzzles de Bitcoin — Puzzle 66 resolvido, Puzzle 135 em aberto |
| [[caminho_B/]] | 🔴 Encerrado | Investigação (refutada) de vazamento de informação da chave privada via projeções modulares de coordenadas de pontos orbitais no ECDLP |
| [[crivagem_kummer_altas_dimensoes/]] | 🟡 Em andamento | Análise de valorações p-ádicas, carries e densidade nula multidimensional de coeficientes multinomiais (trinomiais) |
| [[crivo_tensorial_bridge/]] | 🟡 Em andamento | Ponte BTT (Parseval + CUN + C_k) para bound espectral de somas de caracteres — R3 condicional local, extrapolação assintótica em aberto |
| [[curvas_elipticas_schoof/]] | 🟡 Em andamento | Algoritmo de Schoof, Lei do Ressonador CM e Funções-L de curvas elípticas — preprint pronto, Schoof genérico incompleto |
| [[generalizacao_espectral_algebrica/]] | ⚪ Rascunho | Hipótese de generalização do Teorema de Estruturação Espectral de $\mathbb{Z}$ para o anel de inteiros de Gauss $\mathbb{Z}[i]$ — validação empírica pendente |
| [[generalizacao_ruido_central/]] | 🟡 Em andamento | Análise da constante de ruído $C_k$ de Kummer para o coeficiente multinomial k-central $M_k(n) = \frac{(kn)!}{(n!)^k}$ |
| [[index_calculus_gpu/]] | 🟡 Em andamento | Escalonamento do pipeline de Index Calculus (IC) de 32 para 64+ bits via GPU CUDA (Semaev + Cayley Sieve) |
| [[langlands_geometric_bridge/]] | 🟡 Em andamento | Unificação sob o framework da Conjectura de Langlands Geométrica — decategorificação de Hecke Eigensheaves e fatoração de Hecke para Funções-L |
| [[sato_tate_vertical_cliques/]] | 🟡 Em andamento | **Escada de Paley** (lab unificado, absorveu o antigo lab de $c_6$ em 19 Jul 2026): distribuição vertical de Sato-Tate e sua equivalência espectral com contagens de cliques em grafos de Paley, subindo a escada de pesos $c_3 \to c_7$. Provas R3 e protocolo de rigor na raiz; o programa exploratório de $c_6/W_3$ (regressão/LOOCV, R1–R2) preservado em `exploratorio_c6/` |
| [[survey_3_faces_crt/]] | 🔵 Referência | Levantamento detalhado das três abordagens/perspectivas do Teorema Chinês dos Restos (CRT) |
| [[unificacao_fine_structure_alpha/]] | ⚪ Hipótese/Conjectura | Ponte especulativa entre a constante de estrutura fina (α, QED) e regimes espectrais/aritméticos da distribuição de primos e zeros de ζ(s) |
| [[inevitabilidade_estrutural_primos_ramsey/]] | 🟡 Em andamento | Conexões profundas entre primos, teoria de Ramsey e inevitabilidade estrutural — 8 noções de primalidade em grafos, ponte Pascal-Clique-Aritmética, grafo aritmético de Cayley |


### Projetos Arquivados (em `obsidian/labs_archive/`)

| Lab | Status | Descrição |
|-----|--------|-----------|
| `ramsey_paley_clique/` | 📁 Arquivado | Grafos de Paley e problema de Ramsey (substituído por [[labs_archive/ramsey_isomorfismo_5v/]]) |
| [[labs_archive/ecdlp_orbit_investigation/]] | 📁 Arquivado | Investigação algébrica do ECDLP — 19 experimentos, 14 identidades, barreiras definitivas |
| [[labs_archive/ramsey_isomorfismo_5v/]] | 📁 Arquivado | Isomorfismo e classificação de grafos de 5/8/9 vértices em tempo constante $O(1)$ sob Teoria de Ramsey (Fractal WL e Hash Perfeito) |
| [[labs_archive/relacao_primo_quadrado_avancado/]] | 📁 Arquivado | Investigação da transição espectral da coprimalidade (Artigo 1) e teoria analítica de carries de Kummer módulo $p^2$ (Artigo 2) |
