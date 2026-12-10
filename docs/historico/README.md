# `docs/historico/` — documentos datados que saíram da raiz

Registro **histórico**: nada aqui é norma nem fonte viva. Foram movidos da raiz do repositório em 2026-12-08
(`git mv`, então o histórico de cada arquivo continua em `git log --follow`). O conteúdo não mudou, com duas exceções declaradas abaixo.

| arquivo ou pasta | o que é | caminho antigo |
|---|---|---|
| `CLASSIFICACAO-2026-08-31.md` | classificação proposta das 547 linhagens, ordem do dono de 2026-08-31 | `CLASSIFICACAO-2026-08-31.md` |
| `LEIA-ME-WORKTREE.md` | por que existiu a worktree `classificar-linhagens` (branch `migracao/classificar-linhagens`) | `LEIA-ME-WORKTREE.md` |
| `scratch-classificacao/` | os 7 scripts e logs que produziram o bloco *Classificação proposta* | `.scratch-classificacao/` |
| `scratchpad-t234-zelador/` | restos de uma revisão crítica de `T-234` (`critico-t234/`) e de um script do zelador | `scratchpad/` |

**As duas exceções ao "não mudou":**

- os scripts de `scratch-classificacao/` tinham `require('../research/...')` e `parseOwnershipFile('../research/...')`; a pasta desceu dois
  níveis, e os 12 caminhos viraram `../../../research/...` para o script continuar resolvendo a partir da própria pasta (`grep -c -E "'\.\./\.\./\.\./research/" docs/historico/scratch-classificacao/*.js` soma 12). Não foram reexecutados;
- `FUNCIONAMENTO.md` (na raiz) apontava para `LEIA-ME-WORKTREE.md`; o link agora aponta para cá.

Os documentos de `research/` (tarefas, pareceres, oportunidades) que citam esses arquivos pelo nome antigo são **registro datado** e não foram
reescritos (`AGENTS.md` §2.4); este quadro é a tabela de tradução.

Também saíram da raiz, em 2026-12-08:

| o quê | para onde | por quê |
|---|---|---|
| `info_clique.txt` | `research/labs/clique-maximo-espacos/dados/info_clique.txt`, com sidecar `.meta.md` | era saída de execução do lab de clique, sem cabeçalho; o sidecar diz o que se sabe e o que não se sabe dela |
| `.playwright-mcp/` | saiu do índice do Git e entrou no `.gitignore` | log de console e página do MCP do Playwright (2026-08-02); não é conhecimento |
| `T-066/`, `T-076/`, `T-181/`, `T-188/`, `T-202/` | removidas (eram diretórios vazios com `lease/mutacao` vazio) | lease transiente de `tarefas.js create` sem `--root research/tarefas`; entrou `/T-[0-9][0-9][0-9]/` no `.gitignore` |

Saíram da raiz em 2026-12-10, por `T-328` (pedido do dono; renome puro com `git mv`, 991 arquivos, mesmo sha256 antes e depois, nome interno preservado):

| caminho antigo | caminho novo |
|---|---|
| `fontes-legadas/` | `fontes/fontes-legadas/` |
| `fontes-t225/`, `fontes-t270/`, `fontes-t271/`, `fontes-t275/`, `fontes-t282/`, `fontes-t310/`, `fontes-t320/` | `fontes/fontes-t225/`, `fontes/fontes-t270/`, `fontes/fontes-t271/`, `fontes/fontes-t275/`, `fontes/fontes-t282/`, `fontes/fontes-t310/`, `fontes/fontes-t320/` |

O nome antigo é sufixo do novo, então a citação antiga em registro datado (bundle, evento, parecer, oportunidade, ledger, linhagem) não se reescreveu e
resolve por `lib/legado.js` (`resolverCompat`: o caminho como está e, se não existe, com o prefixo `fontes/`). O que a resolução não cobre
(script de outbox que monta o caminho à mão, comando de shell em documento, link relativo, URL `/raw/...`) está em
`research/tarefas/T-328/outbox/resultado.md` §6 e na `OP-1082`.

Saíram da raiz em 2026-12-10, a pedido do dono (sem tarefa: só `git mv` de gitlink e arquivo de apoio):

| o quê | para onde | por quê |
|---|---|---|
| `primesieve_src/` (clone do `kimwalisch/primesieve`, repositório Git próprio registrado como gitlink, commit `7889fad`) | `vendor/primesieve/` | código de terceiros usado só como referência de desempenho; `fontes/` não serve, porque as guardas só reconhecem `fontes/fontes-tNNN/` e `fontes/fontes-legadas/`. O `CMakeCache.txt` interno guarda caminho absoluto: para recompilar, apague o cache e rode `cmake` de novo; `libprimesieve.a` e `primesieve.exe` já compilados continuam utilizáveis. As menções antigas em oportunidades e pareceres são registro datado e não foram reescritas |
| `../t328-inventario/antes.tsv` (fora do repositório) | `docs/historico/t328-inventario-sha256/antes.tsv` | o `mover-fontes.js` de `T-328` grava por padrão o inventário em `<raiz>/../t328-inventario`, que cria uma pasta irmã de `primos/`. O arquivo tem 991 linhas (`caminho`, `bytes`, `sha256` de cada fonte antes do movimento) e é o único `antes` que sobrou; `depois.tsv` não foi gravado. O script está na outbox da tarefa, que é imutável: use `--inventario <dir>` para não repetir isso |
