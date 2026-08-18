# `w3_langlands/` — o ataque modular a W₃ (absorvido em 2026-07-26)

> ## ⛔ Leia [`../DOSSIE_C6.md`](../DOSSIE_C6.md) antes de usar qualquer número daqui
>
> A "fórmula exata" de `W₃` via ₃F₂ / newform de peso 3 `20.3.d.a` **é
> sobreajuste** — 34 features para 34 primos. Já foi declarada "R3 confirmada"
> por cinco agentes de IA, todas erradas. **Este diretório contém as
> refutações**, não a confirmação.

## O que é isto

Todo o ataque a `W₃(p)` que vivia em `obsidian/labs/langlands_geometric_bridge/`:
as 7 hipóteses formalizadas (H-001…H-007), as 23 validações, e a teoria de
Siegel/Hecke específica de `W₃`.

**Por que mudou de lugar.** `W₃(p)` é o resíduo não-polinomial da contagem de
6-cliques `c₆(P_p)` — é pesquisa deste lab, não do lab de Langlands. Manter o
ataque num lab e o objeto em outro foi a causa direta do erro que este dossiê
documenta: a refutação do sobreajuste estava no `LOG_PESQUISA.md` do lab vizinho,
fora do caminho que qualquer agente percorre ao perguntar sobre c₆.

**O que ficou no `langlands_geometric_bridge`:** o escopo conceitual dele —
Gaitsgory, decategorificação de Hecke Eigensheaves, a Rosetta Stone, o mapa de
convergência F-01…F-09. Nada disso é W₃.

## ⚠️ Divisão de rigor — igual à de `exploratorio_c6/`

| | raiz deste lab | `exploratorio_c6/` | **`w3_langlands/` (aqui)** |
|---|---|---|---|
| método | prova formal + auditoria | regressão, LOOCV, busca de features | regressão, stepwise, Siegel/genus-2 |
| rigor | **R3** nos elos fechados | **R1–R2**, com retratações | **R1–R2, com refutações explícitas** |
| como citar | teorema | hipótese / mapa de terreno | **hipótese refutada ou em aberto** |

**A absorção NÃO altera status.** Vale aqui a mesma regra que o arquivo de
bloqueio impõe a `exploratorio_c6/`:

> Nenhum valor, coeficiente ou "invariante" daqui pode ser usado como evidência
> positiva na raiz do lab sem revalidação própria sob o protocolo R0–R4.

E o controle obrigatório antes de reusar qualquer série:

> Regredir contra `{1, p, p², u, u², α(p)}` (α = coeficiente da newform **CM**
> `16.3.c.a`) **antes** de comparar com qualquer candidata não-CM como
> `20.3.d.a`. Sem isso não se sabe se a "modularidade" é só a parte CM já
> conhecida.

## Conteúdo

### `hipoteses/` — as 7, todas sobre W₃

| # | hipótese | desfecho registrado |
|---|---|---|
| H-001 | `a₂` de genus-2 governa W₃ | refutada (combinação linear simples) |
| H-002 | soma de `a₁` de genus-2 governa W₃ | **registra o sobreajuste** das "fórmulas exatas" por ₃F₂ e newforms de peso 3 |
| H-003 | decomposição espectral de Hecke | em aberto |
| H-004 | decomposição de Klingen-Eisenstein | **refutada out-of-sample** (sessão 6) — lifts simples de GL(2) não explicam |
| H-005 | restrições aritméticas locais | R2, mapeada |
| H-006 | solver Siegel em Python puro | infraestrutura; inconclusivo para `p ≥ 97` |
| H-007 | decomposição de momentos não-lineares | R1–R2 |

### `validacoes/` — 23 scripts

Regressões (`stepwise_W3.py`, `convolutions_W3.py`, `cross_terms_only_W3.py`),
validações cruzadas adversárias (`cross_validate_7feat.py`,
`cross_validate_15feat.py`, `cross_validate_W3.py`, `cross_validate_a1_only.py`,
`cross_validate_stepwise.py`), infraestrutura de genus-2 e Siegel
(`compute_genus2_a2.cpp`, `compute_siegel_eigenvalues.*`,
`extend_genus2_dataset.py`), peneiras (`klingen_eisenstein_sieve.py`,
`nonlinear_moments_sieve.py`), verificadores (`verify_ground_truth.py`,
`local_restrictions_verifier.py`).

**Os `cross_validate_*` são os mais importantes deste diretório:** foram eles que
mostraram que fits de 7 e 15 features "exatos" em 10 primos explodiam para erro
de teste **271.1 e 321.2** fora da amostra.

### `langlands_siegel_hecke.md`

Teoria de Siegel/Hecke específica de `W₃`. A Rosetta Stone geral ficou no lab de
Langlands, onde pertence.

## Cronologia (a fonte é `../../langlands_geometric_bridge/LOG_PESQUISA.md`)

As sessões 1–11 (30–31/mai) documentam o ataque inteiro. **Não movi o
`LOG_PESQUISA.md`** — `AGENTS.md` §43 manda clarificar log datado com nota, não
reescrevê-lo nem fatiá-lo. Resumo em `../DOSSIE_C6.md` §3.2.

| sessão | resultado |
|---|---|
| 2 | fits de 7 e 15 features "exatos" em 10 primos → erro de teste **271.1 / 321.2** |
| 3 | *"hipótese linear refutada em definitivo; o mistério do overfitting foi matematicamente desvendado"* |
| 6 | *"lifts simples de GL(2) **matematicamente refutada** pelo Red Team out-of-sample"* |
| 9–11 | escala inconclusiva para `p ≥ 97` |
| 20/jul | gate de tautologia tornado obrigatório na frente W₃ |
