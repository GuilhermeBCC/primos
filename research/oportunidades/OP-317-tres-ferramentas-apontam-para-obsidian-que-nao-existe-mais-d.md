---
id: OP-317
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: encerrada
origem: ordem do dono de destravar os pareceres bloqueantes, 2026-08-21; medido ao tentar enactar a divisao de C-097 pedida por RC-C-097
papel_alvo: diretor
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# OP-317 — tres ferramentas apontam para obsidian/ que nao existe mais desde a renomeacao para legacy/: migrar.js, projetar.js e auditar-escala.js falham com ENOENT, e research/projecoes/index.md esta congelado

## Oportunidade

`migrar.js`, `projetar.js` e `auditar-escala.js` constroem o caminho do registro legado como
`path.join(projectRoot, "obsidian", "brain", "REGISTRY.md")`. Nao existe `obsidian/` na raiz
deste repositorio: o legado foi renomeado para `legacy/`. As tres abortam com `ENOENT` na
primeira leitura, e nenhuma tem fallback.

## Por que vale

**`projetar.js` gera `research/projecoes/index.md`**, que e a projecao de estado de pesquisa —
a superficie que qualquer um le para saber quantos claims existem e quais estao contestados.
Ultima regeneracao: commit `de29f7d`, **2026-08-15**. Ela declara *"Claims: 79"* e
*"Contestados: 3"*; o `REGISTRY` ja vai ate `C-111`, e em 2026-08-21 os contestados passaram a
zero pela resolucao de `RC-C-020`, `RC-C-043` e `RC-C-097`. Uma projecao congelada que nao se
declara congelada e exatamente a *"projecao divergente"* que o `MANIFESTO.md` §4 chama de
defeito, e nao fonte concorrente.

`migrar.js compare-claim` e o **shadow read** que compara o dossie preparado com o legado
(`legado_claim_sha256`, `legado_evidencia_sha256`, `legado_registry_sha256`). Enquanto ele nao
roda, nenhuma divergencia entre dossie e legado e detectavel, e `prepare-claim` nao consegue
preparar entidade nova — foi o que impediu de dar dossie a `C-112` na mesma rodada que a criou.

`auditar-escala.js` nao roda desde a mesma renomeacao.

**E `npm test` nao roda inteiro.** O script `test` do `package.json` ainda lista tres suites
sob `obsidian/labs/_governanca/tests/`, que nao existem. Rodando so as duas suites de
`research/testes/`, medido em 2026-08-21: **69 testes, 64 passam, 5 falham** — e as cinco
falham por `ENOENT` em caminho `obsidian/`, nenhuma por logica. Duas sao das ferramentas acima
(`projecao viva representa o REGISTRY completo`, `preparacao de claim ... shadow read`); as
outras tres sao **fixtures** de teste que apontam para o legado no caminho antigo
(`planejar.js` e `preparar-linhagem.js` funcionam quando chamados de verdade — conferido).
Enquanto essas cinco falharem por caminho, uma regressao de verdade entra sem ser vista: a
suite ja esta vermelha e ninguem distingue o vermelho novo do velho.

**O que NAO esta quebrado, e vale registrar para nao ser trocado junto:**
`montar-contexto.js` foi atualizado em 2026-08-18 pelo commit `425706c`, o mesmo que renomeou
`obsidian/` para `legacy/`, e declara `RAIZES_LEGADAS = ["legacy/", "obsidian/"]`.
`propriedade.js` nunca dependeu do caminho: ele le `origem_legada` declarada linha a linha em
`propriedade.md`. Os dois sao o modelo a copiar.

## Custo estimado

**Baixo**, e e por isso que vale agora: sao tres literais de caminho. O cuidado esta em nao
trocar por outro literal — `research/ferramentas/propriedade.js` ja usa `origem_legada`
declarada por linha em `propriedade.md`, e foi por isso que ele continuou funcionando enquanto
os outros tres quebraram. A leitura barata e derivar o caminho da mesma fonte, em vez de
hardcodar `legacy/`.

Nota: `montar-contexto.js` tambem contem a palavra `obsidian`, mas ali ela e **rotulo de
origem** (`{ origin: "obsidian" }`), nao caminho, e nao esta quebrada. Nao a troque junto.

## Criterio de morte

A tarefa derivada falha se, depois do conserto, `node research/ferramentas/projetar.js` nao
regenerar `research/projecoes/index.md` com contagem de claims igual a do `REGISTRY` medida
por `grep -o "^| C-[0-9]\+" legacy/brain/REGISTRY.md | sort -u | wc -l`, ou se
`node research/ferramentas/migrar.js compare-claim --claim C-097` continuar abortando.

## Busca de duplicata

`grep -ln '"obsidian"' research/ferramentas/*.js` devolve cinco arquivos; tres sao caminho
quebrado e dois sao rotulo. Nao ha oportunidade aberta sobre caminho de ferramenta apos a
renomeacao: a varredura por `obsidian` em `research/oportunidades/` traz itens sobre conteudo
do legado (`OP-010`, `OP-015`, `OP-020`, `OP-177`), nenhum sobre resolucao de caminho.
`OP-098` e sobre cobertura de arquivos de lab, outro objeto.

## Escopo maior, medido em 2026-08-21 depois do conserto

As tres ferramentas de `research/` foram consertadas nesta data: passaram a resolver a raiz
por `lib/legado.js`, `projetar.js` regenerou `index.md` com 80 claims e
`migrar.js compare-claim` voltou a rodar. **Mas a varredura que o conserto obrigou mostrou que
o rename atingiu tambem a camada de aplicacao, e ali nada foi tocado:**

| arquivo | linha | o que aponta para `obsidian/` |
|---|--:|---|
| `brain.js` | 14 | `BRAIN_DIR`, a raiz de onde o backend le tudo |
| `brain.js` | 15 | `MIGRATION_TASK` |
| `brain.js` | 18–21 | `REGISTRY.md`, `ROADMAP.md`, `.research/STATE.md`, `.research/RETRACTIONS.md` |
| `server.js` | 13 | `obsidianDir`, raiz das rotas `/brain/` e da API de notas |
| `test/brain-file-backend.test.js` | 35, 66, 108 | fixtures que leem o repositorio real |
| `test/registry-parser.test.js` | 14, 15 | `REAL_REGISTRY` e `VALIDATOR` |

Medido: `npm test` da **111 testes, 105 passam, 6 falham**, e as 6 falham por `ENOENT` em
`obsidian/brain/REGISTRY.md` e `obsidian/index.html`. As duas suites de `research/testes/`
estao em **69/69** desde o conserto de hoje; as 6 restantes sao todas da camada de aplicacao.
O script `test` do `package.json` ja foi corrigido nesta data (apontava para tres suites em
`obsidian/labs/_governanca/tests/`, que existem em `legacy/`).

**Consequencia que ninguem mediu ainda:** com `BRAIN_DIR` apontando para diretorio inexistente,
o backend do brain nao le nem o `REGISTRY` nem as notas. Nao afirmo que o servidor esta fora do
ar — nao o subi — e afirmo que a rota do grafo le de um caminho que nao existe.

**Por que ficou de fora deste conserto:** a camada de aplicacao nao e `research/`, e
`legado.js` mora em `research/ferramentas/`. Ou o helper sobe para `lib/`, ou a aplicacao ganha
o proprio — decisao de arquitetura, e nao conserto de caminho. Quem pegar isto decide antes de
editar.

## Encerramento — 2026-08-21

**Artefato que a resolveu:** `lib/legado.js`, mais as edições que passaram a chamá-lo.

O critério de morte foi medido e não disparou:

- `node research/ferramentas/projetar.js` regenera `research/projecoes/index.md` com **80
  claims**, igual à contagem do `REGISTRY` medida por
  `grep -o "^| C-[0-9]\+" legacy/brain/REGISTRY.md | sort -u | wc -l`;
- `node research/ferramentas/migrar.js compare-claim --claim C-097` devolve `ok: true`.

**O que mudou, por camada.** A raiz do legado deixou de ser literal e passa a ser resolvida
por `lib/legado.js` (`raizLegada`/`caminhoLegado`/`relativoLegado`), que aceita `legacy/` e
`obsidian/` nessa ordem de preferência:

| camada | arquivos |
|---|---|
| ferramentas de pesquisa | `migrar.js`, `projetar.js`, `auditar-escala.js` |
| aplicação | `brain.js` (`BRAIN_DIR`, `MIGRATION_TASK`, `AUTHORITATIVE_FILES`), `server.js` (`obsidianDir`) |
| testes | `research/testes/{nucleo,operacao}.test.js`, `test/{brain-file-backend,registry-parser}.test.js` |
| configuração | `package.json` (13 scripts `legado:*` + a suíte `test`), `.gitignore` (3 padrões), `.claude/settings.json` (4 regras `deny` + 6 `ask`), `.claude/agents/explorador.md` |
| normas vivas | `AGENTS.md` §2.4, `DEC-001`, `DEC-004`, `DESPERTAR.md`, `PAPEIS.md`, `escalada-ao-dono.md`, `cabecalho.schema.md`, os papéis `curador`/`diretor`/`planejador`/`montador-contexto`, e o `origem_legada` dos 18 `lab.md` |

**Dois defeitos que a varredura encontrou e que não estavam nesta oportunidade:**

1. **`montar-contexto.js` não seguia link para `legacy/`.** O rename de 2026-08-18 alcançou
   `RAIZES_LEGADAS` mas **não** o extrator de wikilink da mesma ferramenta, que testava
   `/^(?:research|obsidian)\//`. Link para `legacy/...` dentro de uma fonte não era seguido, e
   a referência sumia do bundle **em silêncio** — sem exclusão registrada, sem erro. Corrigido
   com o terceiro prefixo.
2. **As 4 regras `deny` de `.claude/settings.json` não prendiam nada.** Protegiam
   `obsidian/labs/_governanca/constituicao.md`; o arquivo está em `legacy/` desde 18/ago, isto
   é, a constituição dos labs ficou **três dias sem guarda de escrita**. Mesmo para as 6 regras
   `ask`. Corrigido.

**O que foi deliberadamente NÃO alterado, e por quê.** `obsidian` sobrevive em ~2.700 arquivos,
e quase todos devem sobreviver:

- **valor de enum, não caminho** — a coluna `Origem atual` de `propriedade.md`, o
  `origin: "obsidian"` de `montar-contexto.js`, o `source: "obsidian"` de `projetar.js` e o
  `source: "obsidian-markdown"` da API do brain. Significam *"o lado legado"*; trocar mudaria o
  vocabulário do ledger e o contrato da API sem que nenhuma leitura pedisse;
- **registro histórico datado** — bundles congelados, eventos, `.log.md`, outbox, entregas,
  pareceres, linhagens e as auditorias de `research/migracao/` (que afirmam coisas como
  *"`git status obsidian/` sai vazio"*, verdadeiras na data em que foram medidas). `AGENTS.md`
  §2.4 proíbe reescrevê-las, e reescrever faria o registro mentir sobre quando mediu;
- **compatibilidade deliberada** — `RAIZES_LEGADAS` e `validar.js` aceitam os dois prefixos
  justamente porque os congelados citam o antigo;
- **`.claude/settings.local.json`** — entradas de permissão que o usuário aprovou por texto
  exato. Reescrevê-las mudaria o que foi aprovado; ficam como estão e apenas deixam de casar.

**Verificação final:** `npm test` **111/111**, `validar.js` passa, `npm run legado:registry` e
`legado:operacao` passam, e o servidor sobe respondendo `/api/brain/graph` com 80 claims e
`canonical_sources` já em `legacy/`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
