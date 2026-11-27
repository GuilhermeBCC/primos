---
id: RES-T-302
tipo_documento: sintese.nota_tecnica
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-26
atualizado_em: 2026-11-26
---

# RES-T-302 — test/brain-file-backend.test.js distingue claim nativo do REGISTRY legado (OP-1011)

Executor: `executor-t302`. Estado de execução: `passou` (o critério de morte **não disparou**, pela letra; ver §6). Rigor: R2 (ensaio em cópia temporária, um dossiê fictício, uma configuração por caso). Nada foi escrito em `research/`, `test/` ou `lib/` do repositório: o diff está em `tabelas/` e quem o aplica é o `revisor-integrador`. O C-113 não foi criado.

Instrumento: `codigo/ensaio-brain-file-backend.js` (`sha256` LF `71bd35bc93fff1407f625a3adaa8ced48f031a2e7ecac708017ad1d35eb1a3c0`), Node v26.7.0, git 2.47.1.windows.2, win32. Saída completa: `tabelas/ensaio-brain-file-backend.saida.txt`. Comando: `node research/tarefas/T-302/outbox/codigo/ensaio-brain-file-backend.js <raiz> <scratch fora do repo> <pasta de saída> <diff>`.

## 1. Ground truth do instrumento (aparece na saída, seção 0)

- cópia de `git ls-files` (research, fontes-legadas, lib, test, public, artigos, `brain.js`, `server.js`, arquivos da raiz): 27807 rastreados, 27798 copiados (os 9 restantes não são arquivo regular; ex.: gitlink `research/tarefas/T-198/outbox/.lean-work/.lake/packages/Cli`);
- `sha256` das 12 fontes JS copiadas contra `manifesto-montagem.md`: 12 conferidas, 0 divergentes;
- `parseRegistryFile` da cópia: 80 claims, 13 retractions, 72 CONFIRMED; 76 dossiês `C-*`, 76 com `legado_id`, 0 nativos (é o estado sem nativo). Controle positivo: C-046 está no REGISTRY; C-113 não está e a pasta não existe.

## 2. Como o grafo marca o claim nativo (comando: fase 1 do ensaio, `buildGraph` da cópia)

| quantidade | sem nativo | com nativo (C-113 fictício) | diferença |
|---|---|---|---|
| `graph.claims.length` (contagem) | 80 | 81 | +1 |
| `graph.retractions.length` (contagem) | 13 | 13 | 0 |
| `meta.stats.claims_confirmed` (contagem) | 72 | 72 | 0 |
| `meta.stats.claims_so_research` (contagem) | 0 | 1 | +1 |
| `claims_so_legado` / `claims_em_ambos` (contagem) | 4 / 76 | 4 / 76 | 0 |
| status de C-046 | retracted | retracted | 0 |

A entrada do nativo em `graph.claims` tem `source: "research"`, `presente_em: "so_research"`, `status: null`, `text: null`, mais `rigor` e `statement_type`. Por isso `claims_confirmed` e os retractions não se movem. Leitura do código (`projetar.js`, `enumerarClaims`): o ID é `legado_id` quando existe e o nome da pasta quando não; o nativo é todo ID de dossiê ausente do REGISTRY.

**Quais asserts de `test/brain-file-backend.test.js` mudam com um nativo:** só um, `body.claims.length == registry.claims.length` (linha 69). Medido: teste original sem nativo `pass 7 fail 0`; com nativo `pass 6 fail 1`, `expected 80 actual 81`. Os asserts de `retractions`, `claims_confirmed` e C-046 ficam depois do primeiro na mesma função e não rodam quando ele lança; a diferença zero deles está na tabela acima, medida fora do teste. Reproduz OP-1011 (81 != 80).

## 3. Varredura: outros asserts que contam claims contra o REGISTRY

Comando: `git grep -n -E <padrão> -- test research/testes` (motor git 2.47.1, sem `-i` e sem `-F`), denominador **22 arquivos** rastreados em `test/` e `research/testes/` (22 `.js`), controle positivo `parseRegistryFile` em `test/brain-file-backend.test.js` = 2 linhas. Saída: `tabelas/varredura-asserts.txt`.

- Único assert que exige igualdade de contagem entre grafo e REGISTRY: `test/brain-file-backend.test.js:69`.
- `research/testes/nucleo.test.js:181-182` já escreve a relação com `so_research` (`graph.claims.length == registry.claims.length + so_research.length`) e passa com nativo (npm test, abaixo): **não entra no diff**.
- `test/registry-parser.test.js` só chama `parseRegistryFile`, não `buildGraph`. `operacao.test.js:2633` chama `buildGraph({})` e confere C-108/C-111, sem contagem.
- Limite: a varredura é por padrão de texto; contagem escrita de outro modo (variável intermediária sem estes nomes) escapa. Não afirmo ausência de outros asserts além dos que o `git grep` listou.

## 4. O diff (`tabelas/brain-file-backend.diff.txt`, `sha256` LF `a9cf35fd4ede329d3b1ebd9cf94cf5fd4402541e9dfaa931b13483ab086b5ee8`)

Um arquivo, `test/brain-file-backend.test.js`, +15 −1: a linha 69 é trocada por
(a) ids do grafo únicos; cada claim do REGISTRY está no grafo, um a um, com mensagem que nomeia o ausente;
(b) todo claim do grafo fora do REGISTRY tem `presente_em == "so_research"`, `source == "research"`, existe `research/evidencias/brain/<id>/evidencia.md` e o cabeçalho (front matter) **não** tem `legado_id`;
(c) as linhas de `retractions`, `claims_confirmed` (contra o REGISTRY) e C-046 ficam intactas. Nada foi afrouxado: a igualdade de contagem foi substituída por uma checagem mais forte (conjunto, não número), pois com unicidade, inclusão do REGISTRY e extras nativos a contagem é implicada.

Aplica com `git apply -p1 --check` (exit 0) no repositório copiado.

## 5. Os quatro casos pedidos (mais dois) e o npm test

Saída: seção 4 de `tabelas/ensaio-brain-file-backend.saida.txt`. Cada caso monta o estado na cópia, roda o teste novo e o original (contraste) e desmonta.

| caso | estado na cópia | teste NOVO | esperado | teste ORIGINAL (contraste) |
|---|---|---|---|---|
| 1 sem nativo | nada | pass 7 fail 0 | passa | pass 7 fail 0 |
| 2 com nativo válido | dossiê C-113 fictício sem `legado_id` (+ T-900, evento e parecer fictícios, para a guarda (d)) | pass 7 fail 0 | passa | **fail 1** (81 != 80) |
| 3 extra não nativo | `projetar.js` da cópia empurra C-999 (`source: obsidian`, `so_legado`) | fail 1: `expected 'so_research' actual 'so_legado'` | falha | fail 1 (81 != 80) |
| 4 legado faltando | `projetar.js` da cópia filtra C-016 do grafo | fail 1: `claim legado C-016 ausente do grafo` | falha | fail 1 (80 != 79) |
| 5 nativo disfarçado | dossiê C-998 com `legado_id: C-998` (fora do REGISTRY) | fail 1: `C-998: dossie com legado_id nao e nativo` | falha | fail 1 (81 != 80) |
| 6 nativo + legado faltando | C-113 válido e C-016 filtrado: contagem do grafo = 80 = REGISTRY | fail 1: `claim legado C-016 ausente do grafo` | falha | fail 1 (por outra grandeza: `claims_confirmed` 72 != 71) |

6 de 6 conferem. Controle K3: o caso 2 passa, então os casos 3 a 6 reprovam pela regra e não por ensaio quebrado. O caso 6 é o que a contagem sozinha deixaria passar quando a soma coincide; aqui o teste original só o pegou porque `claims_confirmed` cai junto, e isso é sorte da escolha de C-016 (CONFIRMED), não proteção.

**npm test inteiro na cópia** (`node test/run.js`; `tabelas/npm-test-*.txt`):

| condição | tests | pass | fail | skipped |
|---|---|---|---|---|
| sem nativo, teste novo | 530 | 519 | 2 | 9 |
| com nativo, teste novo | 530 | 519 | 2 | 9 |
| com nativo, teste original (reproduz OP-1011) | 530 | 518 | 3 | 9 |

As 2 falhas comuns às três linhas são `T-174 E3.7` e `T-174 E3.8`, **artefato da cópia**: o teste chama `git show <commit-base>:...` (`research/testes/frente-cientifica.test.js` linhas 253-254) e a cópia não tem `.git`; no repositório real, `node --test --test-name-pattern="T-174 E3" research/testes/frente-cientifica.test.js` dá `# pass 8 # fail 0`. A diferença que importa: **com o teste novo, o nativo não acrescenta falha (2 e 2)**; com o original acrescenta exatamente o teste `grafo e projetado do REGISTRY...`. Parede (campo `parede` das saídas): 103.7 s, 91.0 s e 93.8 s (carga da máquina não medida; tempo é informativo). Uma rodada anterior do mesmo ensaio, antes de eu copiar `AGENTS.md` e os arquivos da raiz e de dar tarefa/evento/parecer ao dossiê fictício, deu 20/21/22 falhas: eram defeitos da cópia, não do teste, e foram corrigidos no script (os 18 eram catraca de AGENTS.md; a T-242 só acusava o dossiê fictício incompleto na guarda (d)).

## 6. Critério de morte, pela letra

- "única forma de passar com nativo é afrouxar a exigência de que todo legado esteja no grafo": **não**; o teste novo exige cada claim do REGISTRY um a um (caso 4 e 6 falham).
- "ou aceitar claim extra não nativo": **não**; casos 3 e 5 falham.
- "falha vinda de defeito em `projetar.js` ou `brain.js` que o teste esteja certo em pegar": **não**; a falha do original com nativo vem do assert de contagem do teste, o grafo marca o nativo como projetado para marcar (`claim-nativo.md` §3). Não disparou.

## 7. Limitações

- O dossiê é fictício (molde do §9 de `claim-nativo.md` e fixture de `teste-claims-nativos.js`), não o C-113 desfeito de T-301 (fora do bundle). O ensaio não roda `npm run research:preflight` nem `validar.js` na cópia; só `npm test`. O preflight com o C-113 real é verificação do integrador, ao instalar.
- Os casos 3, 4 e 6 simulam defeito de `projetar.js` por mutação na cópia, não por defeito real.
- O teste novo lê o cabeçalho do dossiê por expressão regular, não pelo parser de `metadata.js`; dossiê sem front matter faz o `match` devolver `null` e o teste lançar `TypeError` (também reprova, com mensagem pior).
- `nucleo.test.js:181-182` continua sem checar que o extra é nativo; só o teste de `brain-file-backend` passa a checar. Ver `propostas.md`.
- Dependência de `git show` dos testes T-174 em cópia sem `.git`: reconhecida, não resolvida.

## 8. Transferência

A estrutura abstrata é "teste que compara cardinalidade de duas fontes deixa de ser válido quando uma terceira origem legítima entra; a forma robusta é conjunto (inclusão) mais classificação do excedente". **Sim**, aplica-se a `nucleo.test.js:181-182` (relação por contagem, não por classificação) e a qualquer projeção futura com origem nova. Custo de testar: baixo (um caso mutante como o 6). Risco de falsa analogia: o excedente de `nucleo.test.js` já é limitado por `so_research`, então talvez não precise do mesmo rigor.
