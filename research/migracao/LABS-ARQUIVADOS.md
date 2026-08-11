---
id: research.migracao.labs-arquivados.v1
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Decisão — labs arquivados entram por ponteiro, não por inventário

**Decidido pelo dono em 2026-08-10.** Os 5 labs de `obsidian/labs_archive/` **não** são
inventariados arquivo a arquivo. Cada um é referenciado a partir do documento de interesse
correspondente, e a pasta permanece onde está.

**Motivo:** são linhas encerradas. Inventariar 84 arquivos para decidir que quase nada
migra gasta julgamento no lugar errado — o que importa é que o conhecimento produzido por
eles continue **alcançável** a partir da espinha canônica.

## 1. O que a decisão preserva, e o que não

Preserva: a rastreabilidade. Quem chegar a um claim consegue chegar ao lab que o produziu.

Não preserva: classificação por documento. Nenhum arquivo de `labs_archive/` recebe
`tipo_documento`, e portanto nenhum deles pode ser citado como evidência canônica sem
passar por migração própria depois.

A pasta continua em fase `legado` e **autoritativa para si mesma** — este documento não
move ninguém de fase (ver [[research/migracao/propriedade.md]]).

## 2. Ponteiros

| lab arquivado | md / total | documento de interesse | o que produziu |
|---|--:|---|---|
| `ramsey_paley_clique` | 48 / 242 | `brain/fronteiras/F-09_algebra_aritmetica_cliques.md`, `brain/pesquisas/complexidade_np_bacias_crt/C-021_isomorfismo_crivo_clique.md` | claims da álgebra aritmética de cliques em grafos de Paley (`C-074`–`C-081` e seguintes) |
| `relacao_primo_quadrado_avancado` | 25 / 147 | `brain/REGISTRY.md` §F-08, `brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/` | material da extensão Kummer-espectral; `P-012` |
| `ramsey_isomorfismo_5v` | 5 / 14 | `brain/fronteiras/F-09_algebra_aritmetica_cliques.md`, `brain/propostas_arquivadas/P-011_isomorfismo_fractal_wl_hash_perfeito/`, `.../P-013_hierarquia_algebrica_completude_Pk/` | Fractal WL para isomorfismo de grafos; `P-011`, `P-013` |
| `caminho_B` | 2 / 12 | **órfão** — ver §3 | oráculo de projeção ECDLP; declara-se *"Encerrado (hipótese refutada)"* |
| `ecdlp_orbit_investigation` | 4 / 4 | **órfão** — ver §3 | 5 direções alternativas para a barreira PROD→SUM no ECDLP |

## 3. Dois labs órfãos

`caminho_B` e `ecdlp_orbit_investigation` **não são referenciados por nenhum documento de
`brain/`**. Verificado por busca do nome da pasta em todos os `.md` de `brain/`: zero
ocorrências para os dois.

Ambos são ECDLP e ambos estão encerrados. O destino natural é a fronteira `F-07`
(ECDLP/Bitcoin, declarada madura, com 25 experimentos encerrados) e o objetivo `O-04`
(ECDLP e curvas elípticas). Mas **anexá-los exige escrever em `brain/`**, o que depende de
aprovação do dono — logo fica registrado aqui e não foi feito.

O caso de `caminho_B` merece nota: ele declara **hipótese refutada**. Resultado negativo
pré-registrado é resultado, e é justamente o tipo de material que se perde quando um lab é
arquivado sem ponteiro. Se `F-07` não menciona a refutação, alguém pode reabrir a mesma
linha sem saber que ela já morreu.

## 4. Limite desta decisão

Vale para `labs_archive/`. **Não** se estende a labs ativos de `obsidian/labs/`, que
continuam sendo inventariados arquivo a arquivo — neles há linha em curso, e ponteiro não
substitui saber o que está aberto.
