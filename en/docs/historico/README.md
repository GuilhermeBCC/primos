# `docs/historico/` — dated documents that left the root

*(English translation of `docs/historico/README.md`. Paths, commands and ids unchanged.)*

**Historical** record: nothing here is norm or a living source. They were moved from the repository root on 2026-12-08
(`git mv`, so each file's history remains in `git log --follow`). The content did not change, with two exceptions declared below.

| file or folder | what it is | old path |
|---|---|---|
| `CLASSIFICACAO-2026-08-31.md` | proposed classification of the 547 lineages, owner's order of 2026-08-31 | `CLASSIFICACAO-2026-08-31.md` |
| `LEIA-ME-WORKTREE.md` | why the worktree `classificar-linhagens` existed (branch `migracao/classificar-linhagens`) | `LEIA-ME-WORKTREE.md` |
| `scratch-classificacao/` | the 7 scripts and logs that produced the *Proposed classification* block | `.scratch-classificacao/` |
| `scratchpad-t234-zelador/` | remains of a critical review of `T-234` (`critico-t234/`) and of a housekeeper script | `scratchpad/` |

**The two exceptions to "did not change":**

- the scripts in `scratch-classificacao/` had `require('../research/...')` and `parseOwnershipFile('../research/...')`; the folder went down two
  levels, and the 12 paths became `../../../research/...` so the script keeps resolving from its own folder (`grep -c -E "'\.\./\.\./\.\./research/" docs/historico/scratch-classificacao/*.js` sums to 12). They were not re-executed;
- `FUNCIONAMENTO.md` (at the root) pointed to `LEIA-ME-WORKTREE.md`; the link now points here.

The documents in `research/` (tasks, opinions, opportunities) that cite these files by the old name are a **dated record** and were not
rewritten (`AGENTS.md` §2.4); this table is the translation table.

Also left the root, on 2026-12-08:

| what | to where | why |
|---|---|---|
| `info_clique.txt` | `research/labs/clique-maximo-espacos/dados/info_clique.txt`, with `.meta.md` sidecar | it was an execution output of the clique lab, without a header; the sidecar says what is known and not known about it |
| `.playwright-mcp/` | left the Git index and entered `.gitignore` | console and page log of the Playwright MCP (2026-08-02); it is not knowledge |
| `T-066/`, `T-076/`, `T-181/`, `T-188/`, `T-202/` | removed (they were empty directories with an empty `lease/mutacao`) | transient lease of `tarefas.js create` without `--root research/tarefas`; `/T-[0-9][0-9][0-9]/` went into `.gitignore` |

Left the root on 2026-12-10, by `T-328` (owner's request; pure rename with `git mv`, 991 files, same sha256 before and after, internal name preserved):

| old path | new path |
|---|---|
| `fontes-legadas/` | `fontes/fontes-legadas/` |
| `fontes-t225/`, `fontes-t270/`, `fontes-t271/`, `fontes-t275/`, `fontes-t282/`, `fontes-t310/`, `fontes-t320/` | `fontes/fontes-t225/`, `fontes/fontes-t270/`, `fontes/fontes-t271/`, `fontes/fontes-t275/`, `fontes/fontes-t282/`, `fontes/fontes-t310/`, `fontes/fontes-t320/` |

The old name is a suffix of the new one, so an old citation in a dated record (bundle, event, opinion, opportunity, ledger, lineage) was not rewritten and
resolves through `lib/legado.js` (`resolverCompat`: the path as it is and, if it does not exist, with the `fontes/` prefix). What the resolution does not cover
(an outbox script that builds the path by hand, a shell command in a document, a relative link, a `/raw/...` URL) is in
`research/tarefas/T-328/outbox/resultado.md` §6 and in `OP-1082`.

Left the root on 2026-12-10, at the owner's request (without a task: only `git mv` of a gitlink and a support file):

| what | to where | why |
|---|---|---|
| `primesieve_src/` (clone of `kimwalisch/primesieve`, its own Git repository registered as a gitlink, commit `7889fad`) | `vendor/primesieve/` | third-party code used only as a performance reference; `fontes/` does not fit, because the guards only recognize `fontes/fontes-tNNN/` and `fontes/fontes-legadas/`. The internal `CMakeCache.txt` stores an absolute path: to recompile, delete the cache and run `cmake` again; `libprimesieve.a` and `primesieve.exe`, already compiled, remain usable. The old mentions in opportunities and opinions are a dated record and were not rewritten |
| `../t328-inventario/antes.tsv` (outside the repository) | `docs/historico/t328-inventario-sha256/antes.tsv` | the `mover-fontes.js` of `T-328` writes the inventory by default to `<root>/../t328-inventario`, which creates a sibling folder of `primos/`. The file has 991 lines (`caminho`, `bytes`, `sha256` of each source before the move) and is the only `antes` that survived; `depois.tsv` was not written. The script is in the task's outbox, which is immutable: use `--inventario <dir>` so as not to repeat this |
