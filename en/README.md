# primos

Research in **number theory with computational and formal validation**, by **Guilherme Farias Lima** (intellectual author of every
idea, hypothesis, proof, experiment and piece of code). The repository holds what the research produces, the rule that decides what
counts as a result, and the tools that make that rule hold.

> An idea only becomes progress when it survives validation. Before defending a hypothesis, try to refute it.

**In one sentence:** nothing enters as knowledge without a regenerable artifact, without a review that tried to refute it and failed,
and without a third conformance check of the rite, all done by distinct actors. `PASSOU` ("passed") means *the test ran*, not *the hypothesis is proved*.

> **Translation note.** This is the English mirror of the root `README.md`. Links keep the original relative paths; they resolve inside `en/` once the target file has been translated (see [TRANSLATION-PLAN.md](TRANSLATION-PLAN.md)), and otherwise point to the Portuguese original at the repository root. Identifiers, commands, paths and controlled vocabulary (`PASSOU`, `tipo_documento`, role ids) are kept in Portuguese on purpose.

---

## 1. What is here

| you want… | go to |
|---|---|
| to know **what the research wants and where it stands** | [`research/objetivos/OBJETIVOS.md`](research/objetivos/OBJETIVOS.md) (13 objectives, each with status and source) |
| the **rules of the game** (evidence bar, what belongs to the owner alone) | [`AGENTS.md`](AGENTS.md) |
| how the work **moves**: roles, tasks, opportunities, legacy | [`research/governanca/FLUXO.md`](research/governanca/FLUXO.md) |
| the top-down reading map | [`FUNCIONAMENTO.md`](FUNCIONAMENTO.md) |
| where each rule came from (`DEC-001` to `DEC-015`) | [`research/governanca/DECISOES.md`](research/governanca/DECISOES.md) |
| the **claims** and their evidence | [`research/evidencias/brain/`](research/evidencias/brain/) (`C-NNN/evidencia.md`) |
| the **research fronts** (labs) | [`research/labs/`](research/labs/) |
| **formal verification in Lean** | [`lean/README.md`](lean/README.md) |
| preprints and articles | [`artigos/INDEX.md`](artigos/INDEX.md) |

### Numbers (each with the command that produced it, `AGENTS.md` §2.10)

| quantity | value on 2026-12-08 | command |
|---|--:|---|
| tasks | 324 | `ls -d research/tarefas/T-* \| wc -l` |
| opportunities (OP) | 1070 | `ls research/oportunidades/OP-*.md \| grep -v '\.log\.md' \| wc -l` |
| labs | 20 | `ls -d research/labs/*/ \| wc -l` |
| `C-NNN` claim dossiers | 78 | `ls -d research/evidencias/brain/C-* \| wc -l` |
| critical reviews (`RC-*`) | 405 | `ls research/revisoes/*.md \| grep -v '\.log\.md' \| wc -l` |
| articles in `artigos/` | 10 | `ls -d artigos/[0-9]* \| wc -l` |
| files tracked by Git (before the root reorganization) | 30325 | `git ls-files \| wc -l` |

---

## 2. The research on one page

The full objectives, with status and caveats, are in [`research/objetivos/OBJETIVOS.md`](research/objetivos/OBJETIVOS.md). Summary,
**promoting nothing beyond what is written there**:

| # | front | state today |
|--:|---|---|
| 1 to 3 | primorial sieves, O(1) primality by CRT, hybrid factoring of semiprimes | engineering engines; the numbers in the legacy README are **not regenerated** and the code they cite is **absent** from the repository |
| 4 | applied topology for the ECDLP (Bitcoin puzzles) | the two structural routes (`caminho-b`, `ecdlp-orbit`) were **measured and closed**; the engine's gain is a constant factor |
| 5 | thermodynamics and entropy of primes | empirical model, not causal |
| 6 | Riemann Hypothesis, primorial dilation framework | proof route **reassessed**: `C-109` (circular), `C-110` (refuted), `C-111` (conditional) |
| 7 | **maximum clique** (polynomial algorithm, the owner's goal) | under research; `C-114` supports ω(C1000.9) ≤ 114 (R3, conditional, originality not assessed) |
| 8 | closed formulas for the clique layers of the Paley graph | `c₃` to `c₅` have formulas; `c₆`, `c₇` open |
| 9 | noise and Kummer carries in the central binomial | `C-091` (exact value, k = 2), `C-113` (general form, conditional on Sander) |
| 10 | coprimality spectrum, Mertens oscillations, sieve information | known core (Zagier 2017); no statistic separates primes from pseudoprimes |
| 11 | resonance of elliptic curves with primorial factors | instrument until precedence is checked |
| 12 | route to the official statement of a Millennium Problem | open question, no target chosen (`DEC-011`) |
| 13 | **formal verification in Lean** | infrastructure ready; 6 theorems verified; **1** `C-NNN` claim linked (`C-109`, only the Parseval identity, a known result) |

**How progress is measured** (`AGENTS.md` §2.13, `DEC-015`): only what changes the **published state of the art** counts (solving or refuting
a statement the literature declares open, improving a published number, a new proof or a counterexample). Reproducing or measuring an object that only
the lab defines is **instrument**. A new line writes `fronteira.md` before its first experiment (today: clique and elliptic curves).

**Publication is withheld** until a Millennium Problem is solved (`DEC-011`). Researching, reviewing and integrating do not wait for that.

---

## 3. The rule: three directives and one bar

**Directives** (`AGENTS.md` §2.0): (1) the end is cutting-edge scientific research, and the whole platform is a means; (2) every recordable decision
declares how it serves directive 1; (3) nothing is fulfilled by a means that depends on a human decision.

**The evidence bar** (`AGENTS.md` §2.5) is the gate. Nothing enters the canonical surface without all four conditions **at the same time**:

1. **regenerable artifact**: script, command and output; or a complete formal proof; or a published source;
2. **no open blocking critical review** against the entity;
3. **merit review** by the `revisor-critico`, an actor distinct from the executor, instructed to refute and having failed;
4. **conformance** verified by the `revisor-integrador`, an actor distinct from the critic and from the executor.

No actor waives any of them, **the owner included**: the owner vetoes and does not promote by signature. Condition 1 admits a *complete formal
proof*, and that is where Lean comes in (section 6).

**Vocabulary the rule forbids** (§2.1 to §2.3): "I discovered", "our theory"; "trivial", "obvious", "clearly". Hypothesis, evidence,
proposition, theorem, conjecture and experimental result **do not swap names**. Every number cites the script and the exact quantity it
represents (§2.4); a statement about the repository cites the command (§2.10); a statement about an external source cites the depth of reading,
as in `[LIDO — §3, Teorema 4.1]` (§2.11).

---

## 4. How the work moves

One **agent orchestrates** the flow and hands each stage to a **subagent** with that role's file (`DEC-013`). The code enforces the
separation of actors: the orchestrator gives no verdict on anyone's behalf.

```text
opportunity ──planejador──▶ task ──agente-cientifico──▶ deliverable ──revisor-critico──▶ review
                                                                                      │
                           claim / canonical record ◀──revisor-integrador◀────────────┘
```

| role | what it does |
|---|---|
| `planejador` | turns an opportunity into a task (kill criterion, artifact, duplicate check); refuses by default |
| `curador` | opens a **lab** when the opportunity is too big for one task |
| `diretor` | per lab: object, closing criterion, plan |
| `agente-cientifico` | assembles and freezes the bundle (stage 0) and executes (stage 1) |
| `revisor-critico` | judges **merit**, builds the cheapest rival explanation |
| `revisor-integrador` | judges **conformance** and integrates the canonical transition |
| `zelador` | drains the `research/zeladoria/` queue |

Role files are in [`research/governanca/papeis/`](research/governanca/papeis/). An **opportunity** is something worth doing that nobody
asked for: it is recorded (`npm run research:oportunidade`), and whoever detects it does not decide whether it is worth it (`AGENTS.md` §2.9).

**What belongs to the owner alone** (closed list, `AGENTS.md` §2.12): final originality and publication; unreconstructible intent; veto and
reversal; the text of the objectives. Anything else is decided by the competent role, with the criterion written in the history. *"Waiting for the owner" is not a state.*

---

## 5. Repository map

```text
primos/
├── AGENTS.md              the norm (level 3: protected by the ratchet)
├── README.md              this file
├── FUNCIONAMENTO.md       top-down reading map
├── package.json           all commands (npm run ...)
│
├── research/              the research layer (canonical persistence: Markdown + YAML + wikilinks)
│   ├── objetivos/         OBJETIVOS.md: what the research wants
│   ├── governanca/        FLUXO.md, DECISOES.md, papeis/
│   ├── labs/              20 research fronts (lab.md, fronteira.md, states, data)
│   ├── evidencias/        brain/C-NNN (claims), externas/, data, measurement code
│   ├── tarefas/           T-NNN: frozen bundle, outbox, events
│   ├── oportunidades/     OP-NNN
│   ├── revisoes/          critical reviews RC-*
│   ├── linhagens/         entities migrated from the legacy, with classification
│   ├── migracao/          propriedade.md: the legacy ledger
│   ├── schemas/ taxonomia/ contracts and vocabularies
│   ├── ferramentas/       the flow as code (validate, tasks, wake-up, ...)
│   ├── testes/            tests of the flow
│   └── projecoes/         GENERATED output (can be deleted and rebuilt)
│
├── lean/                  Lean 4 + Mathlib project: machine-verified proofs (see lean/README.md)
├── artigos/               preprints and authored texts born here (INDEX.md)
├── docs/historico/        dated documents that left the root (README.md translates the old paths)
│
├── fontes/                (moved from the root by T-328, 2026-12-10; internal names preserved)
│   ├── fontes-legadas/    547 legacy origins, byte-for-byte copy; nobody writes here
│   └── fontes-tNNN/       verbatim copies of external sources, one root per task; immutable afterwards
│
├── brain.js server.js lib/ public/ test/    the "Second Brain" app and the primes table (npm start, npm test)
├── vendor/primesieve/     primesieve clone (its own Git repository, gitlink) used as a performance reference
└── bin/                   compiled executables (ignored by Git)
```

**`fontes/` and why `lib/`, `brain.js`, `server.js` and `test/` stay at the root.** The seven `fontes-tNNN/` roots and `fontes-legadas/` left the root
for `fontes/` on 2026-12-10, at the owner's request (`T-328`, which reverses the 2026-12-08 decision), as a pure rename with internal names preserved (991 files, same sha256). The only
pattern that `montar-contexto.js` and `guardas-superficie.js` now recognise is `fontes/fontes-tNNN/` (`FLUXO.md` §10; `fontes/<anything-else>/` is refused, and the historical exception
`fontes-t225` remains named), and `AGENTS.md` §4 and the ledger declare `fontes/fontes-legadas/`. Old citations (`fontes-legadas/...`, `fontes-tNNN/...`) in dated records are not rewritten and
resolve through `lib/legado.js`. As for `lib/`, `brain.js` and `test/`, they are required by relative path by
`research/ferramentas/{projetar,migrar,auditar-escala,montar-contexto,comparar-ledger-retracoes}.js` and by tests. Touching that means changing a
flow tool, and a tool goes through a task and a review (recorded as an opportunity; see section 8).

---

## 6. Formal verification in Lean

[`lean/`](lean/README.md) is a Lake project (Lean 4 `v4.34.0-rc2`, Mathlib of the same version) that makes the *complete formal proof* modality of condition 1
**regenerable**. State: 6 theorems verified (`piloto`, `c₃` of the Paley graph in two forms, and three from `C-109`), zero `sorry`,
only the standard axioms, and **one `C-NNN` dossier linked**: `C-109`, whose `verificacao_formal` field covers **only the exact Parseval identity** (the first sentence of the claim),
not the equivalence with RH/GRH, nor primorial unitarity, nor originality (a known result; `T-330`).

```powershell
$env:PRIMOS_LEAN_PACKAGES = "<.../.lake/packages of an already compiled Mathlib>"   # or: npm run lean:preparar -- --baixar
npm run lean:preparar     # links Mathlib and checks the 9 revisions against lake-manifest.json
npm run lean:verificar    # build + source scan + #print axioms; writes lean/verificacao.json
npm run lean:controle     # negative control: a theorem with sorry MUST fail
npm run lean:inventario   # regenerates lean/INVENTARIO.md (78 claims, triage by class)
```

Lean proves that **the Lean statement** holds; whether that statement **is the claim** is for the `revisor-critico` to check (what `verificacao.json`
keeps for this is the output of `#check @theorem`). The full contract and the step-by-step are in [`lean/README.md`](lean/README.md).

---

## 7. Getting started

Requirements: **Node.js** (no npm dependencies: `package.json` declares none) and **Git**. Lean is optional and only for `lean/`.
On Windows, the tools have been exercised in Git Bash and PowerShell.

```powershell
npm run research:preflight   # the layer's gate: validates headers, schemas, histories, links, ownership, ratchet, quorum tests
npm run research:despertar   # fetches the flow's next order
npm test                     # tests of the app and of the REGISTRY parser
npm start                    # table and chart of the total_inf accumulation for primes, on port 3000 (PORT=...)
npm run research:painel      # local dashboard of the flow's activity
```

If the preflight fails, **integrate nothing**: fix it or record the impediment.

| command | what for |
|---|---|
| `npm run research:task` | task lifecycle |
| `npm run research:oportunidade` | records an opportunity and regenerates the queue |
| `npm run research:historico` | creates and appends a history entry (`X.md` ⇒ `X.log.md`, with the **why**) |
| `npm run research:context` | assembles and freezes a bundle |
| `npm run research:buscar` | literal search that refuses `-i` with `-F` and does not return zero without a positive control |
| `npm run research:project` | regenerates the projections |
| `npm run lean:*` | section 6 |

**Pitfalls of this environment** (measured, `OP-598`, `OP-599`): `grep` with `-i` and `-F` together aborts silently, sometimes with status `0` and zero
lines. Use `grep -i -E` with the pattern escaped, or `npm run research:buscar`. Claiming **absence** requires the engine, the denominator and a
positive control (`AGENTS.md` §2.10). In `node -e` through Bash, backslashes collapse: scripts with escapes go into a `.js` file.

**Every `X.md` under `research/` has an append-only `X.log.md`** with the reason for each change. A change without an entry is a defect.

---

## 8. Known organizational pending items

- ~~**Integrate Lean into the rite**~~ **done in `T-326`** (`OP-1074`): the dossier declares `verificacao_formal` and `validar.js` checks it against `lean/verificacao.json` and the digest of the `.lean`, without running Lean (limit in [`lean/README.md`](lean/README.md) §6). The first formalized `C-NNN` claim is `C-109` (`T-330`, only the Parseval identity); the digest does not cover imported `Primos.*` modules (`OP-1081`).
- **Move the root app** (`brain.js`, `server.js`, `lib/`, `test/`, `public/`) into a folder of its own: requires editing flow tools and
  tests; recorded as [`Z-115`](research/zeladoria/Z-115-o-app-da-raiz-brain-js-server-js-lib-public-test-fica-na-rai.md) (housekeeping queue, because it is a flow tool). (The part of `Z-115` about the `fontes-tNNN/` roots was superseded by `T-328`: they are already in `fontes/`.)
- **Off-machine protection**: local Git is the recovery mechanism; the repository is at `github.com/GuilhermeBCC/primos` (public,
  by the owner's decision), and the autocommit does **not** push.

## 9. Authorship

Every idea, hypothesis, proof, experiment, piece of code and derivation belongs to **Guilherme Farias Lima**. Agents organize, test, implement,
critique and document; they do not claim authorship. Write *"Guilherme's hypothesis suggests"* and *"the computational test indicates"*, never
*"I discovered"*.
