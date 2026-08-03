# 🧪 Laboratório de Pesquisa Ativa (Labs)

> **⚠️ REGRA ESTRITA DO AGENTE DE IA (DIRETRIZ MESTRA)**
> 
> 1. **Ambiente Isolado:** O agente de IA **só pode trabalhar, errar, testar e criar rascunhos dentro desta pasta (`obsidian/labs/`)**. Nenhuma pesquisa ativa ou código experimental deve ser iniciado fora daqui.
> 2. **Santuário do Conhecimento:** A pasta `obsidian/brain/` e o banco de dados SQLite (`brain.db`) são santuários de **conhecimento consolidado**.
> 3. **Protocolo de Promoção (Critério R3):** Uma informação, descoberta ou algoritmo só poderá ser promovido e movido para a pasta `brain/` (ou adicionado como Claim no dashboard) **depois de passar pela Revisão 3 (R3)** — o que significa que foi testado, sofreu red-teaming rigoroso e obteve maturidade comprovada.

### Protocolo do Agente — ciclo de vida de uma oportunidade (OP)

> **Este bloco estava aqui como texto e não era lido por ninguém.** Desde
> 26/jul ele é executado por agentes, com um dono por etapa. O detalhe operacional
> vive nos prompts; esta seção é o mapa de quem faz o quê.

```
DETECTAR e REGISTRAR  →  AVALIAR e DECIDIR  →  EXECUTAR  →  FECHAR
   diretor                  curador             loop        curador/dono
```

| etapa | quem | o que faz |
|---|---|---|
| **Detectar/registrar** | `lab-mertens-diretor` (6/6h) | topa com a oportunidade num ciclo e a registra em `brain/ROADMAP.md` §1, com ID `OP-NNN`. Se já existe OP similar, acrescenta evidência na coluna `Notas` sem apagar a anterior. **Não decide se vale** |
| **Avaliar/decidir** | `labs-curador-oportunidades` (1×/dia) | avalia as pendentes contra 6 critérios e toma UMA decisão: criar lab · manter pendente com nota do que falta · descartar (move para §3 com motivo) · **encaminhar a lab inscrito (move para §4)** · escalar ao dono |
| **Executar** | loop (diretor + executor) | só em labs **inscritos** em `_governanca/LABS-INSCRITOS.md`. Antes de inventar briefing novo para um lab ocioso, o diretor **lê `ROADMAP.md` §4**: OP encaminhada a esse lab é candidata preferencial, porque já passou pelos 6 critérios |
| **Fechar** | curador / dono | move de §2 para §3 com resultado. **R3 só entra no REGISTRY via Proposta + aprovação do dono** (§41) |

**Por que a separação:** quem detecta não aprova — mesma lógica do Artigo 1 da
constituição. O diretor está imerso no ciclo e tende a achar promissor o que
acabou de ler; o curador chega frio, uma vez por dia, com o REGISTRY e as
retratações na mão.

**O quinto destino, `(e)`, e por que ele existe (01/ago/2026, autorização do dono).**
Uma OP **madura e não-duplicada** cujo **objeto** pertence a um lab já inscrito não tinha
destino nenhum: o curador não cria lab sobre objeto de lab ativo nem toca em lab, então
ela ficava em §1 para sempre. Entre 29/jul e 01/ago, **6 das 7** OPs novas eram desse caso.
Agora ela vai para **`ROADMAP.md` §4**, com o lab destino e o que aquele lab precisa
decidir; o diretor aceita (vira briefing, linha vai a §2) ou **recusa por escrito**, e
**duas recusas devolvem a OP a §1** — é isso que impede a §4 de virar um segundo
cemitério. Contrato completo no cabeçalho da §4 e em `AGENTS.md` §45.4-bis.
**Distinção que decide o destino:** duplicação real → descartar (§3); apenas posse do
objeto → encaminhar (§4). Confundir as duas foi o que travou a fila.

**Dois limites que valem citar aqui:** o curador avalia **uma OP por despertar**
(logo, no máximo um lab por dia) e **nunca inscreve** o lab novo no loop — criar
dá lugar para existir, inscrever compromete orçamento e é decisão do dono. O
freio contra proliferação não é um teto de ritmo, é estrutural: **com 3 ou mais
labs criados e nunca inscritos, o curador para de criar** até que o dono
inscreva ou arquive os ociosos.

## Oportunidades Pendentes (Aguardando Análise)

| ID | Oportunidade | Origem | Frentes | Data | Notas |
|:--:|-------------|:------:|:-------:|:----:|-------|

| OP-015 | Transição NP × CM com B>97 (primos maiores) | REGISTRY | C | 15/mai | Enumerador C otimizado existe |
| OP-017 | Transformada qpair64 para geração Atkin/CRT | Objetivo 1 | O-01 | 26/mai | C-068..C-071 R3; 32 lanes compactos validados (`storage_ratio=0.391` em 10⁷), mas checks/hits=1.0; próximo: cache/masks periódicas |

---

### Estrutura de Trabalho
Sempre que iniciarmos um novo experimento, criaremos uma subpasta aqui (ex: `labs/experimento_curvas/`) para realizar os cálculos sujos, benchmarks de C++ e rascunhos matemáticos. Somente após a consolidação final (R3) os arquivos serão transcritos para o formato definitivo no `brain`.

### ⚖️ Governança do loop autônomo

A pasta [[_governanca/]] **não é um lab** — é a camada normativa acima deles:
constituição, protocolo, orçamento, registro de labs inscritos e template de
inscrição. Um lab só é atendido pelos schedulers se estiver em
`_governanca/LABS-INSCRITOS.md` (inscrição é **opt-in**).

Precedência: `AGENTS.md` (raiz) → este README → `_governanca/constituicao.md` →
`_governanca/protocolo.md` → arquivos de cada lab. O de cima vence sempre.

> **Numeração de propostas:** labs usam `<PREFIXO>-P-NNN` (ex.: `MER-P-005`).
> `P-NNN` sem prefixo é do `brain` (§41) — a colisão já ocorreu de fato entre
> `brain/propostas_arquivadas/P-003…`, `P-004…` e propostas homônimas de lab.

### Projetos Ativos

| Lab | Status | Descrição |
|-----|--------|-----------|
| [[caminho_B/]] | 🔴 Encerrado | Investigação (refutada) de vazamento de informação da chave privada via projeções modulares de coordenadas de pontos orbitais no ECDLP |
| [[crivagem_kummer_altas_dimensoes/]] | 🟡 Em andamento | Análise de valorações p-ádicas, carries e densidade nula multidimensional de coeficientes multinomiais (trinomiais) |
| [[crivo_tensorial_bridge/]] | 🟡 Em andamento | Ponte BTT (Parseval + CUN + C_k) para bound espectral de somas de caracteres — R3 condicional local, extrapolação assintótica em aberto |
| [[curvas_elipticas_schoof/]] | 🟡 Em andamento | Algoritmo de Schoof, Lei do Ressonador CM e Funções-L de curvas elípticas — preprint pronto, Schoof genérico incompleto |
| [[generalizacao_espectral_algebrica/]] | ⚪ Rascunho | Hipótese de generalização do Teorema de Estruturação Espectral de $\mathbb{Z}$ para o anel de inteiros de Gauss $\mathbb{Z}[i]$ — validação empírica pendente |
| [[generalizacao_ruido_central/]] | 🟡 Em andamento | Análise da constante de ruído $C_k$ de Kummer para o coeficiente multinomial k-central $M_k(n) = \frac{(kn)!}{(n!)^k}$ |
| [[mertens_oscilacao_segunda_ordem/]] | 🟡 Em andamento | Oscilação do produto de Mertens e correção de segunda ordem de `total_inf` — **lab autônomo auto-arbitrado** (constituição estatística, pré-registro, revisão adversarial em contexto limpo, veredito mecânico inapelável). 1 confirmação concluída: P-004 **REFUTADO** pelas nulas apesar de $R^2 = 0{,}96$ fora da amostra — nenhuma estatística testada distingue primos de sequências aleatórias de mesma densidade. Loop pausado por orçamento |
| [[langlands_geometric_bridge/]] | 🟡 Em andamento | Unificação sob Langlands Geométrica — Gaitsgory, decategorificação de Hecke Eigensheaves, Rosetta Stone, mapa F-01…F-09. **O ataque a $W_3$ saiu daqui em 26/jul** para `sato_tate_vertical_cliques/w3_langlands/`: $W_3$ é o resíduo de $c_6$ e pertence àquele lab |
| [[sato_tate_vertical_cliques/]] | 🟡 Em andamento | **Escada de Paley.** $c_3$–$c_7$ como momentos verticais de Sato-Tate. ⛔ **$c_6/W_3$: leia `DOSSIE_C6.md` — a "fórmula exata" é sobreajuste (34 features / 34 primos), já declarada "R3" por 5 IAs, todas erradas.** Subárvores: `exploratorio_c6/` (R1–R2) e `w3_langlands/` (o ataque modular, absorvido em 26/jul). Provas R3 e protocolo de rigor na raiz |
| [[survey_3_faces_crt/]] | 🔵 Referência | Levantamento detalhado das três abordagens/perspectivas do Teorema Chinês dos Restos (CRT) |
| [[unificacao_fine_structure_alpha/]] | ⚪ Hipótese/Conjectura | Ponte especulativa entre a constante de estrutura fina (α, QED) e regimes espectrais/aritméticos da distribuição de primos e zeros de ζ(s) |
| [[inevitabilidade_estrutural_primos_ramsey/]] | 🟡 Em andamento | Conexões profundas entre primos, teoria de Ramsey e inevitabilidade estrutural — 8 noções de primalidade em grafos, ponte Pascal-Clique-Aritmética, grafo aritmético de Cayley |
| [[informacao_crivo_gaps/]] | 🟡 Em andamento | **Informação do crivo sobre gaps.** Quanta incerteza sobre classes locais de gaps uma assinatura parcial de hiperplanos primoriais (`mask8`) remove, descontado o controle pareado por `spoke` — `B_excesso ≈ 0,001` bit por primo ativo. Herda a metade **experimental** de `brain/concluidas/coordenadas_primoriais/`. ⛔ A metade **teórica** daquela pesquisa (equivalência RH ⟺ entropia tensorial) está fora de escopo: rota fechada por `C-109`, retratação parcial proposta em `brain/propostas/P-017_*` |


> **Todo lab precisa de `LOG_PESQUISA.md` na raiz** (`AGENTS.md` §1 e §45.3):
> o que foi tentado, o que funcionou, o que falhou, caminhos abandonados,
> linhas promissoras e hipóteses pendentes. Cada sessão de agente começa sem
> memória — o LOG é a única defesa contra repetir técnica já marcada como falha.
> Esqueleto em `_governanca/TEMPLATE-lab/LOG_PESQUISA.md`.

### Frentes de Engenharia (em `obsidian/engenharia/`)

Movidas para fora de `labs/` em 26 jul 2026: são frentes de motor e performance,
não de hipótese estatística, e o loop autônomo não se aplica a elas.

| Frente | Status | Descrição |
|-----|--------|-----------|
| `bitcoin_puzzle/` | 🟡 Em andamento | Motores e algoritmos paralelos (Kangaroo CUDA, Batch Inversion, BSGS) para o ECDLP em puzzles de Bitcoin — Puzzle 66 resolvido, Puzzle 135 em aberto |
| `index_calculus_gpu/` | 🟡 Em andamento | Escalonamento do pipeline de Index Calculus (IC) de 32 para 64+ bits via GPU CUDA (Semaev + Cayley Sieve) |

### Projetos Arquivados (em `obsidian/labs_archive/`)

| Lab | Status | Descrição |
|-----|--------|-----------|
| `ramsey_paley_clique/` | 📁 Arquivado | Grafos de Paley e problema de Ramsey (substituído por [[labs_archive/ramsey_isomorfismo_5v/]]) |
| [[labs_archive/ecdlp_orbit_investigation/]] | 📁 Arquivado | Investigação algébrica do ECDLP — 19 experimentos, 14 identidades, barreiras definitivas |
| [[labs_archive/ramsey_isomorfismo_5v/]] | 📁 Arquivado | Isomorfismo e classificação de grafos de 5/8/9 vértices em tempo constante $O(1)$ sob Teoria de Ramsey (Fractal WL e Hash Perfeito) |
| [[labs_archive/relacao_primo_quadrado_avancado/]] | 📁 Arquivado | Investigação da transição espectral da coprimalidade (Artigo 1) e teoria analítica de carries de Kummer módulo $p^2$ (Artigo 2) |
