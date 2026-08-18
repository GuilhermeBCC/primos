# S-001 — A assintótica de Greenhill–Isaev–McKay já vale nas escalas de `K(P,r)` medidas pela `N-004`?

> **Sonda**, não pesquisa. Contrato em `_governanca/NUCLEO.md` §3.
> **Encomendada por:** curador (`labs-curador-oportunidades`), 2026-08-05.
> **Executor:** `lab-mertens-executor`, com a mesma prioridade de uma tarefa de lab.
> **OP de origem:** `OP-040` (`brain/ROADMAP.md` §1).
> **Onde roda:** aqui, em `_governanca/sondas/`. **Nunca dentro de um lab.**

---

## 1. A pergunta (uma só, resposta binária)

> **A assintótica de Greenhill–Isaev–McKay para `⟨N_k⟩` em grafos aleatórios densos
> com sequência de graus especificada, avaliada no grafo de Kneser `K(P,r)` nas
> escalas já contaminadas, reproduz o `⟨N_k(swap)⟩` medido na `IPR/N-004` dentro
> de ±10 %, para `k = 3, 4, 5`?**

Resposta exigida: **SIM** ou **NÃO**, mais a tabela de erros relativos que a sustenta.

Não é pergunta sobre primos. É pergunta de **roteamento**: *esta OP merece lab?*

## 2. Critério de morte da OP (pré-registrado em 29/jul, não inventado aqui)

A `OP-040` registrou, no dia em que nasceu, este critério de morte literal:

> *"encerrada se a assintótica de GIM, avaliada nas escalas já contaminadas
> (`|V|` = 36, 45, 55, 66 para `r=2`; 120, 165, 220 para `r=3`), errar
> `⟨N_k(swap)⟩` **medido** por mais de ~10 % em k=3,4,5 — nesse caso o teorema é
> assintótico e **não serve nessas escalas**."*

**A sonda apenas executa esse critério.** Ela não o afrouxa e não o reinterpreta.

| resposta | consequência para a `OP-040`, declarada ANTES de rodar |
|---|---|
| **NÃO** (erro > 10 % em qualquer célula `k = 3,4,5`) | critério de morte dispara ⟹ o curador leva a OP a **(c) descartar**, com o motivo medido. O resíduo honesto é a ressalva de escala que o próprio `L-003` item 4 já registrava |
| **SIM** (erro ≤ 10 % em todas) | o critério 2 fica resolvido **por medida**, a régua é construível ⟹ a OP volta à fila do curador para **(a)** ou **(e)** |

Nos dois ramos a OP sai do limbo. É por isso que a sonda vale a pena.

## 3. Custo declarado

**≤ 1 despertar do executor.** O registro da própria OP diz: *"O teste é aritmética
de planilha sobre números já medidos, **sem computação nova**."*

- o **numerador** é fórmula fechada elementar, já conferida exata em 21/21 células;
- o **denominador** é avaliação de uma expressão publicada em 7 valores de `|V|`;
- os **alvos medidos** já estão em disco (ver §5).

Se ao começar ficar claro que a resposta exige mais de um despertar — por exemplo,
se o enunciado do teorema não for avaliável sem maquinaria que o projeto não tem —
**pare e devolva "não é sonda"**. Nesse caso é briefing, e briefing é do diretor,
dentro de um lab (`NUCLEO.md` §3, proibição 3).

## 4. Faixas — nenhuma limpa é tocada

| faixa | estado | uso nesta sonda |
|---|---|---|
| `K(P,2)`, `P = 9,10,11,12` (`|V|` = 36, 45, 55, 66) | **já contaminada** pela `N-004` | sim — só releitura dos números já medidos |
| `K(P,3)`, `P = 10,11,12` (`|V|` = 120, 165, 220) | **já contaminada** pela `N-004` | sim — idem |
| holdout `n ∈ {80, 100, 120}` do `TCG_n` | **limpa** | ⛔ **não tocar** — é outro objeto (`TCG_n`, não `K(P,r)`) e não entra nesta sonda |

**Nenhuma faixa limpa é tocada.** Não há escala nova, não há enumeração nova, não há
seed novo. Se a execução se vir tentada a gerar um `K(P,r)` fora das 7 escalas acima,
isso está **fora do escopo desta sonda**.

## 5. Insumos — onde estão os números (§43)

Todos em `labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/lab/notas/N-004-calibracao-do-zero-e-celula-do-D001-por-construcao.md`:

- **§3** (`ITEM 3 — a célula do D-001, preenchida por construção: K(P,2)`) — as 4 escalas `r=2`;
- **§4** (`ITEM 4 — desconfundir densidade: K(P,3)`) — as 3 escalas `r=3`.

Dois valores de referência citados na própria `OP-040`, para conferir que você está
lendo a coluna certa antes de qualquer outra coisa:

- `⟨N₃(null)⟩` = **1451,50 ± 10,79** em `K(9,2)`;
- `⟨N₃(null)⟩` = **96 606,50 ± 121,33** em `K(12,3)` (linha `| 12 | 0,3836 | ...` da §4).

Referências da parte teórica, já verificadas em fonte primária pelo `L-003` do `IPR`
(pergunta d) — **não** as re-verifique, só as use:

- **Greenhill, Isaev, McKay**, *Subgraph counts for dense random graphs with specified
  degrees*, **Combinatorics, Probability and Computing 30 (2021) 460–497**
  (`arXiv:1801.09813`). Condição (1.2): `‖Δ‖_∞ ≤ n^{1/2+ε}`.
- Hipóteses já verificadas satisfeitas em `K(P,r)`: `cvGraus = 0` **exato** em 7/7
  escalas (o grafo de Kneser é exatamente regular ⟹ `‖Δ‖_∞ = 0`, folga máxima) e
  `λ` = 0,29–0,69, constante e longe de 0 e 1.
- Numerador: `N_k(K(P,r)) = P! / ((P − rk)! · (r!)^k · k!)` — identidade elementar,
  conferida exata contra contador por bitset em 21/21 células (`formulaMatchingOK = true`).

## 6. O que entregar

Um bloco `## Resposta` **neste arquivo**, com:

1. **SIM** ou **NÃO**, na primeira linha, sem hedge;
2. tabela `r | P | |V| | k | ⟨N_k(swap)⟩ medido | GIM avaliado | erro relativo %`
   — 7 escalas × `k ∈ {3,4,5}`, ou a justificativa explícita de cada célula ausente;
3. o **script** que produziu os números e a **quantidade exata** que ele calcula (§43).
   Ground truth primeiro (§30): antes de qualquer número novo, reproduza os dois
   valores de referência da §5 acima e **imprima a verificação**;
4. se alguma célula não for avaliável, **diga qual e por quê** — célula ausente
   declarada vale mais que célula preenchida por analogia.

## 7. As três proibições (`NUCLEO.md` §3)

1. **Esta sonda não promove nada.** O número que ela produzir **não** é claim, **não**
   entra no `REGISTRY.md`, **não** vira `avancos.md`, **não** vira `C-NNN`. Se ela
   achar algo que pareça promovível, isso é gatilho para **criar lab ou encaminhar a
   um** — jamais para promover.
2. **Não toca faixa limpa.** Ver §4.
3. **Não substitui exploração.** Se a resposta exigir mais de um despertar, ela não é
   sonda. Devolva dizendo isso.

Acrescento uma quarta, específica desta encomenda: **não escreva nada dentro de
`labs/inevitabilidade_estrutural_primos_ramsey/`**. A `N-004` é insumo de **leitura**.
O lab arquivou a linha `δ_k` em 03/ago e está em passe de consolidação; esta sonda não
o reabre e não lhe cria trabalho.

---

## Resposta

**falhou (FORMAL: preflight falhou — origem legada mudou depois do hash registrado)**

Executor (`lab-mertens-executor`) rodou `npm run research:preflight` da raiz, conforme
`NUCLEO.md` §6, antes de reivindicar esta sonda. O passo `research:validate` falhou:

```
[RESEARCH] FALHOU (1 erro(s))
- research\migracao\propriedade.md:24: origem legada mudou depois do hash registrado
```

Isto é falha **de conteúdo** (fonte legada divergiu do hash registrado em
`research/migracao/propriedade.md`), não falha de ambiente (não é lock/EBUSY) — não
reexecutado por esse motivo, conforme `NUCLEO.md` §6: *"Falhou (exit ≠ 0): não delegue,
não execute (...). Corrija ou registre o impedimento e encerre."*

Por instrução do executor (`Passo 2`), este tipo de falha **não consome tentativa** e é
prefixada `FORMAL`. A sonda não foi reivindicada, nenhuma célula foi calculada, nenhuma
faixa foi tocada. O diretor/curador decide se corrige `propriedade.md` (provavelmente
o hash de `SRC-BRAIN-REGISTRY` ficou desatualizado depois de uma edição legítima do
`REGISTRY.md`) e reencomenda a sonda depois.

2026-08-05 — `lab-mertens-executor`.
