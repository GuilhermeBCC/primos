---
id: RES-T-304
tipo_documento: sintese.nota_tecnica
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-27
atualizado_em: 2026-11-27
---

# RES-T-304 — Endurecer o rito de claim nativo (OP-1008, Z-106, OP-1005/Z-105, OP-1006, projetar-espinha)

Executor: `executor-t304`. Estado de execução: `passou` — os 5 itens têm diff, teste e prova na cópia, e o critério de morte **não disparou** em nenhum (§6). Rigor: R2 (ensaio em cópia fora do repositório, um nativo real, fixtures de ataque, uma configuração por caso). Nada foi escrito no repositório fora desta `outbox/`: os diffs estão em `tabelas/` e quem os aplica é o `revisor-integrador`. `validar.js` e o C-113 não foram tocados.

Instrumento: `codigo/ensaio-t304.js` (`sha256` LF `4dabd3c4eff0f32e9fd4d8b788af5b8fb3acc27f8c64268f3845ddc6710892eb`) e `codigo/medir-espinha-t304.js` (`4cfe51da128286f56b60ac69516d1388a50fec5d6861b750760c47fc49f1bdde`). Node v26.7.0, git 2.47.1.windows.2, win32. Cópia: `git ls-files` + clone local do `.git` (para os testes `T-174 E3.7/E3.8` terem commit-base; `OP-1012`): 28022 rastreados, 28013 copiados, numa cópia NOVA da reentrega (os 9 restantes não são arquivo regular). `sha256` de 17 ferramentas/testes/protocolo/C-113 copiados contra `manifesto-montagem.md`: 17 conferidos, 0 divergentes. A cópia tem **77 dossiês `C-*`: 76 com `legado_id` (parser `metadata.js`) e 1 nativo, o C-113 real**.

## 1. O que foi medido ANTES de mudar (`tabelas/ensaio-t304-fase1.saida.txt`, ferramentas originais)

| quantidade | valor medido | comando |
|---|---|---|
| guarda (d) sobre a cópia (C-113 real + 76 legados) | 1 nativo contado, **0 achados** | `ensaio-t304.js medir`, seção 1 |
| 12 fixtures da guarda (K0, P1, P2, B3, B3b, B3c, B14, B14b, E1, E2, E3, E4) com a guarda ORIGINAL | **0 achado em todas** — inclui os ataques (P1, P2, B3, B3b, B14, B14b, E1, E2, E3): é o defeito de OP-1008 | seção 2 |
| `test/brain-file-backend.test.js` ORIGINAL: sem fixture / A1 (` legado_id` com recuo) / A2 (coluna 0) / A3 (sem front matter) | pass 7 fail 0 / **pass 7 fail 0 (o defeito de Z-106)** / fail 1 / fail 1 com `TypeError ... reading '1'` | seção 3 |
| `null` em `index.html` com o C-113 real | **1** (`<td>null</td>`, coluna Estado); `text` já saía vazio (conserto de T-300) | seção 4 |
| `null` em `index.md` com o C-113 real | **0**: o claim `so_research` tem `frontier: null` e o laço por fronteira de `renderIndex` nunca o alcança | seção 4 |
| `null` em `index.md` com grafo sintético, `so_research` COM fronteira | `- C-777: null (null)` (e 2 `null` no html) | seção 4 |
| `projetar-espinha.js` com o C-113 | 75 claims lidos, 71+4 projetados, **C-113 não aparece** | `tabelas/projetar-espinha-medicao.txt` |
| causa de C-113 não aparecer | 0 linhas `\| C-113 \|` em `propriedade.md` (controle: `\| C-112 \|` = 1; denominador 75 linhas `\| C-NNN \|`) e `escopoDe(C-113)` lança `dossie sem 'Escopo' na secao Estado legado` | idem |
| `npm test` na cópia, sem diffs | **tests 530, pass 521, fail 0, skipped 9**, exit 0 (parede 210.7 s, máquina em carga) | `tabelas/npm-test-t304-base.txt` |

**Duas premissas dos contratos não se confirmaram como escritas**, e a medição está acima: (a) `OP-1005` diz que `renderIndex` imprime `null`; para o C-113 real, só o `index.html` imprime, e `renderIndex` só imprime em grafo com `so_research` com fronteira (hoje impossível: `enumerarClaims` grava `frontier: null`). O conserto cobre os dois. (b) O contrato do item 5 supõe que listar o nativo "se for seguro"; a medição mostra que o nativo não tem escopo a atribuir, e por isso a listagem é numa **seção sem escopo**, não nas fronteiras/objetivos (§2, item 5).

## 2. Os cinco itens: diff e teste

### Item 1 — OP-1008: a guarda cruza os atores (`tabelas/guardas-superficie.diff.txt`, `sha256` LF `133fbd4f1bfde032e67b97572b3e5f5e73af5db2af71868091254019f736cb3f`)

`research/ferramentas/guardas-superficie.js`, +25 −5 (contagem: `grep -c "^+[^+]"` e `"^-[^-]"` no diff), só em `conferirClaimsNativos`:

- **parecer (RC-T-304 achado 1, corrigido: `some` virou `every`):** o `ator:` de **todo** parecer de mesmo `id` e `alvo_entidade` tem de ser `ator_critico`; do contrário `ator_critico <x> difere do ator do parecer <id> (<atores>)`. A frase da primeira entrega ("basta um, o `id` se repete entre rodadas") era falsa: `git grep -h -E '^id: RC-' -- research/revisoes ':!*.log.md' | sort | uniq` dá **383** ids distintos e `... | sort | uniq -d | wc -l` dá **0** repetidos (motor `git grep` 2.47.1; controle positivo: `git grep -c -E '^id: RC-T-300' -- research/revisoes ':!*.log.md'` reencontra 2 arquivos, de ids distintos). A frase foi removida do protocolo, do schema e deste resultado.
- **campos vazios (achado 2):** os oito campos exigem texto não vazio (`typeof` string e `trim()`); chave sem valor (o parser devolve `{}`, truthy), lista ou objeto reprovam como campo ausente.
- **limite declarado (achado 3, não corrigido):** o `ator` é comparado como texto cru, sem normalizar caixa nem tipo; `Exec-A` ou uma lista em evento forjado escapam. Está em `claim-nativo.md` (nota de §11) e no schema.
- **evento:** o `ator:` do `conformidade_evento` tem de existir e ser distinto de `ator_executor` e de `ator_critico` (mensagens próprias para cada).
- **não** se exige `ator_criacao == ator do evento` (o contrato pede só a distinção; §5 de `claim-nativo.md`): declarado e proposto em `propostas.md`.

Testes (em `research/testes/claims-nativos.test.js`; o de "dois pareceres passam" foi INVERTIDO): ator do parecer ≠ crítico; parecer sem `ator`; **B3** dois pareceres de mesmo id, um do crítico e outro do executor, reprova (e o inverso de ordem); controle: dois do crítico passam; **B14** `ator_executor`, `ator_critico`, `ator_criacao`, `rascunho_sha256` e `tarefa_origem` vazios reprovam, e lista em `ator_executor` reprova; evento == executor; evento == crítico; evento sem `ator`; controle K3 (fixture conforme passa limpo, 1 nativo); e dossiê **legado** sem parecer/evento não gera achado. O fixture padrão e o `eventoMeta` padrão do arquivo passaram a levar `ator`. Prova no ensaio (seção 2 da fase 2, cópia nova): K0, B3c, E4 → 0 achado; P1, P2, **B3, B3b, B14, B14b**, E1, E2, E3 → 1 achado cada, o esperado (B3: `ator_critico crit-b difere do ator do parecer RC-T-904 (crit-b, exec-a)`; B14: `sem campo ator_executor`), **0 achado fora do caso**; a guarda ORIGINAL dava 0 em todas.

### Item 2 — Z-106: o teste usa o parser (`tabelas/brain-file-backend.test.diff.txt`, `sha256` LF `cd2d53dda54a679bcbba65f15c465d329e77e2c45bd3bbc5e339b48c7f41e7d7`)

`test/brain-file-backend.test.js`, +22 −1: a regex `/^legado_id:/m` e o `.match(...)[1]` são trocados por `legadoIdDoDossie()`, que usa `parseMarkdownFile` de `research/ferramentas/metadata.js` (mesma definição de `projetar.js`) e devolve `undefined` sem front matter; front matter aberto vira `assert.fail` legível. Teste novo no mesmo arquivo: coluna 0 → `C-998`; **recuo → `C-998` (A1)**; nativo → `undefined`; sem front matter → `undefined`; aberto → mensagem legível. Prova end-to-end na cópia (seção 3 da fase 2, `node --test`): controle pass 8 fail 0; **A1 agora fail 1** (`C-998: dossie com legado_id nao e nativo`; antes pass 7 fail 0); A2 fail 1; A3 pass 8 fail 0 sem `TypeError` (antes fail 1 com `TypeError`).

### Item 3 — OP-1005/Z-105: sem `null` em `renderIndex` e `renderHtml` (`tabelas/projetar.diff.txt`, parte `projetar.js`)

`research/ferramentas/projetar.js`: duas funções, `rotuloDoClaim` (texto do claim, ou, para `so_research`, `dossie nativo C-NNN (<rigor>, <tipo>); enunciado em research/evidencias/brain/C-NNN/evidencia.md`) e `estadoDoClaim` (status, ou `so research`); usadas nas duas interpolações. `graph.json` **não muda**. Resultado com o C-113 real: `null` em `index.html` 1 → **0**; `<td>C-113</td><td>so research</td><td>dossie nativo C-113 (R3, afirmacao_condicional); enunciado em …` . Grafo sintético com fronteira: `- C-777: dossie nativo C-777 (R3, afirmacao_condicional); … (so research)`, 0 `null`. **Linhas dos claims legados inalteradas**: `sha256` do `index.md` e do `index.html` sem a linha do nativo, antes e depois: **IGUAL** (`cae1ac0d2ec2…` e `fc749aef2fb5…`). Testes (3 novos): html sem null com rótulo e linha legada intacta; `renderIndex` com `so_research` com fronteira; `renderIndex` sem fronteira (caso real) sem null e com o ID na reconciliação.

### Item 4 — OP-1006: schema (`tabelas/evidencia.schema.diff.txt`, `sha256` LF `c8be1b8e15172f0e6d19faa8a8ac938c8bd912aa26816e7a6a319e1b6542e0a8`; `tabelas/claim-nativo.diff.txt`, `sha256` LF `3ed22ee323afcf9c57866f008b7b7dee76842924f340af451d5225c85d33fb3f`)

`research/schemas/evidencia.schema.md`: um bullet em "Condicionais" e a seção "Campos de proveniência do claim nativo (condicional a `origem_claim: nativa`)" com os **oito** campos (nome, valor, e o que a guarda confere hoje; `rascunho_sha256`: "somente presença"). Conferência da lista contra a constante: os oito nomes da tabela são os de `CAMPOS_NATIVOS` em `guardas-superficie.js` (`origem_claim, tarefa_origem, parecer_merito, conformidade_evento, ator_executor, ator_critico, ator_criacao, rascunho_sha256`); nenhum nome a mais ou a menos. `atualizado_em` do schema vai a 2026-11-27. `research/governanca/protocolos/claim-nativo.md`: **só acréscimo** (0 linhas removidas, `grep -c '^-[^-]'` no diff = 0): duas notas datadas em §11 e §3 (guarda cruza atores; schema existe; null; espinha). **Achado do ensaio:** a primeira versão do schema citava o protocolo por Wikilink; isso fez `npm test` dar **4 falhas** (`CONTEXT_UNRESOLVED`: o molde do §9 do protocolo tem `C-<N>` em Wikilink, e o schema é fonte normativa de todo bundle). O diff entregue cita o protocolo **sem** Wikilink, com o motivo escrito, e a segunda rodada deu 0 falha. (A saída da primeira rodada foi substituída; o que ficou é o relato e a proposta correspondente.)

### Item 5 — projetar-espinha lista o nativo (`tabelas/projetar.diff.txt`, parte `projetar-espinha.js`)

**Decisão: implementado, e seguro pela medição.** O nativo não tem linha de `propriedade.md` (filtrado por `lerEspinha`) nem `Escopo` (`escopoDe` lançaria), então **não se inventa fronteira nem objetivo**: `lerNativos()` lista dossiê sem `legado_id` (parser) e `renderizarNativos()` acrescenta, ao fim de `fronteiras.md` e `objetivos.md`, a seção `## Claims nativos — N claim(s), sem escopo` (tabela: claim, origem, estado epistêmico, rigor, tipo, estado documental, tarefa de origem), mais uma linha `digest dos nativos`. Sem nativo a saída é byte a byte a anterior (a seção e a linha só existem com nativo). Prova: **parte dos legados** de `fronteiras.md` e de `objetivos.md` (sem linhas de digest e sem a seção) com `sha256` **IGUAL** antes e depois (`a7e4aa7ce8d6…`, `f3ebeb8f990f…`); contagens `71`/`4` inalteradas; C-113 passa a aparecer. Nenhum outro consumidor da projeção no código (`git grep` por `fronteiras.md|objetivos.md|projetar-espinha` em `research/ferramentas`, `research/testes`, `test`: só o próprio script, `zeladoria.js` que apenas lista o nome da ferramenta, e `nucleo.test.js` que importa `escopoDe`, não alterado). **Escape (RC-T-304 achado 4):** as células passam por `celula()`: escapa `|`, colapsa espaços e quebras, objeto, lista ou vazio viram `—`. Ensaio (fase 2, seção 5): nativo C-995 com `estado_epistemico: apoiado | confirmado | x`, `tarefa_origem: T-900 |` e `tipo_enunciado:` vazio gera 9 pedaços entre barras não escapadas (= 7 células), linha `| C-995 | nativa | apoiado \| confirmado \| x | R3 | — | ativo | T-900 \| |`. Testes (2 novos, sem `process.env.ESPINHA`, achado 5): `lerNativos` lista só o nativo, trata `legado_id` com recuo como legado, pula pasta fora do padrão e dossiê com front matter aberto, devolve `[]` para pasta inexistente; `renderizarNativos([])` é `[]`; a seção sai com a linha esperada.

## 3. Ensaio (`tabelas/ensaio-t304.saida.txt`, fase 2, diffs aplicados por `git apply -p1 --check` e `apply`, exit 0 nos seis)

- Guarda (d) no estado real: 1 nativo, **0 achados contra o C-113, 0 contra os 76 legados** (`achados fora do caso: 0` em todas as 8 fixtures).
- 12 de 12 fixtures da guarda, o caso do pipe e 4 de 4 do teste brain conferem; 4 de 4 comparações de `sha256` dos legados (fronteiras, objetivos, `index.md`, `index.html` sem nativo): IGUAL.
- Veredito do script: **PASSOU**.
- `node research/ferramentas/guardas-superficie.js` na cópia: exit 0, `PASSOU: … 1 claim(s) nativo(s) conferido(s)` (`tabelas/guardas-superficie-copia.txt`). `node research/ferramentas/projetar.js` na cópia: exit 0, `81 claims, 13 retratacoes` (`tabelas/projetar-copia.txt`).
- `node research/ferramentas/validar.js` na cópia: `PASSOU: 9424 documentos, 9424 IDs, 7 aviso(s)` (`tabelas/validar-copia.txt`). **Dois dos 7 avisos são desta entrega**: `claim-nativo.md` e `evidencia.schema.md` "mudou fora do protocolo — digest não bate com a última entrada do histórico" (§2.8). Os outros 5 (`OBJETIVOS.md`, `OP-1010`, `OP-1014`, `OP-1015`, um arquivo de lab) não são desta tarefa. Código com `research-meta` e testes não geraram aviso. O integrador deve criar a entrada de histórico dos dois no mesmo ato (`node research/ferramentas/historico.js`), com motivo: para `claim-nativo.md`, "T-304: notas datadas de 2026-11-27 em §11 (a guarda cruza o ator do parecer e do evento, OP-1008) e §3 (schema dos oito campos, OP-1006; `null` em index.html, OP-1005; espinha lista o nativo sem escopo); só acréscimo, 0 linhas removidas"; para `evidencia.schema.md`, "T-304: seção condicional a `origem_claim: nativa` com os oito campos de proveniência, o que a guarda confere de cada um, e a nota de que o protocolo é citado sem Wikilink (a versão com Wikilink derrubou 4 testes de montagem de contexto)".
- **`npm test` inteiro na cópia, com os diffs:** `tabelas/npm-test-t304.txt`: **tests 552, pass 543, fail 0, skipped 9**, exit 0 (parede 132.7 s; carga da máquina não medida). Contra o `npm test` da mesma cópia sem os diffs (530/521/0/9, `tabelas/npm-test-t304-base.txt`, também refeito na cópia nova): **+22 testes, +22 passes, 0 falha**; os 22 são os 21 de `claims-nativos.test.js` e o 1 de `brain-file-backend.test.js`. `T-174 E3.7/E3.8` passaram porque a cópia tem `.git` clonado (`OP-1012` não disparou).
- `npm run research:preflight` = `validar.js` + `guardas-superficie.js`: as duas partes foram rodadas na cópia separadamente, como acima; o comando `npm run` em si não foi rodado.

## 4. Limites declarados

- A cópia vem de `git ls-files` sobre o repositório vivo (limite herdado de T-300/T-302): o bundle congelado de T-304 tem as ferramentas e os testes que declarei, mas os 76 dossiês legados só entram pela cópia.
- A guarda confere coerência de atores **lidos de campos de front matter**: um `ator:` forjado coerentemente no parecer ou no evento passa (falsificação coerente, `claim-nativo.md` §11). Não se prova que o evento é o `accept_delivery` do integrador, só que é o `concluida` da tarefa certa, com ator distinto do executor e do crítico.
- O rótulo de `projetar.js` mostra id, rigor e tipo; **não** o enunciado do claim (o grafo não o carrega; ler o callout do dossiê seria mudança maior, não pedida).
- Os números de `npm test` são de uma rodada cada; o crivo T-174 e os testes de montagem passaram nas duas últimas rodadas da cópia, mas a primeira rodada com diffs (schema com Wikilink) falhou 4 e foi corrigida (§2, item 4).

## 5. Estrutura abstrata e transferência

A estrutura abstrata — *"campo declarado no objeto A que nomeia um ator tem de ser cruzado com o ator gravado pelo sistema no objeto B apontado, e não só com os outros campos de A"* — se aplica a **outra frente: sim**. Frentes candidatas: o campo `ator_criacao` (que ainda só é texto livre e só poderia ser cruzado com o histórico do dossiê); `decidido_por` de propostas e `origem:` de oportunidades contra o evento que as criou. Custo real de testar: pequeno por campo (uma leitura de front matter e um teste por conferência, como aqui). Risco de falsa analogia: cada campo só tem alvo gravável estável se o fluxo o grava de forma única; a OP-1008 já tinha esse critério de morte, e `ator_criacao` não passa nele (não há evento de criação).

## 6. Critério de morte, pela letra

"Morre se alguma das mudanças só passar acusando o C-113 ou algum dos 76 dossiês legados, ou se exigir tocar `validar.js`": **não disparou**. As cinco mudanças passam com **0 achado contra o C-113 e 0 contra os 76 legados** (fase 2, seção 1), os dois eixos de ataque (OP-1008) só acusam as fixtures de ataque, e nenhuma exigiu `validar.js` (o aviso de histórico de §3 é pedido de entrada de histórico, não de mudança nele). Itens entregues: 1, 2, 3, 4 e 5. Item que caiu: nenhum.

## 7. Entrega

Quem aplica: `revisor-integrador`, por `git apply -p1` na raiz, com `--check` antes, na ordem de `tabelas/*.diff.txt`; depois as duas entradas de histórico de §3. As propostas estão em `propostas.md` (4). OP-1008, OP-1005, OP-1006, Z-105 e Z-106 podem ser fechadas por quem aplicar, com a ressalva de que `OP-1005` descrevia o `renderIndex` com um defeito que o C-113 real não dispara (§1).
