---
id: T-202-resultado
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-202
ator: agente-3
criado_em: 2026-09-25
atualizado_em: 2026-09-25
---

# T-202 — resultado: todo nome cunhado no domínio declarado passa pela guarda de `--tarefa` (OP-767)

**Estado de execucao: `passou`**, no sentido estrito do papel: o teste de fixture que reproduz
OP-767 falhou contra o `despertar.js` do bundle com a recusa exata do criterio de morte, e passa
depois do conserto; o teste de nao-abertura a ator comum passa depois. `passou` nao e claim;
quem julga merito e o `revisor-critico`. Rigor: R2 (fixture deterministica, antes/depois no
mesmo arquivo de teste, mais uma varredura de propriedade sobre 120000 nomes).

## Hipotese pre-registrada (escrita antes do conserto)

- **Hipotese:** se a guarda de `--tarefa` em `despertar()` aceitar a forma `sub-<pai>-<sufixo>`
  que `nomearSubator` produz (pai nao vazio sem prefixo `sub-`, sufixo de letras), entao o
  subator `sub-codex-ator-d-a` alocado por uma ordem de esgotamento chega as guardas de lease e
  estado, porque a unica barreira anterior era o literal `^sub-agente-` da regex.
- **Predicao:** a fixture S1 falha antes com `--tarefa e exclusivo do subator` e passa depois;
  S2 (ator comum recusado) passa depois; `npm test` sem falhas.
- **Criterio de morte (da tarefa):** falha se, na fixture, a ordem de esgotamento que nomeia
  `sub-codex-ator-d-a` ainda produzir a recusa antes de qualquer guarda de lease ou estado; ou
  se um ator comum (sem prefixo `sub-`) passar a ser aceito com `--tarefa`.

## O conserto

Diff contra a copia congelada do bundle: `outbox/tabelas/despertar.diff.txt` (gerado por
`diff -u bundle/arquivos/research/ferramentas/despertar.js research/ferramentas/despertar.js`).
Copia integral corrigida: `outbox/codigo/despertar.js`.

- nova funcao `ehNomeDeSubator(ator)`, logo abaixo de `nomearSubator`, com
  `RX_NOME_DE_SUBATOR = /^sub-(?!sub-)[a-z0-9][a-z0-9-]*-[a-z]+$/i`; exportada;
- a guarda de `despertar()` troca `/^sub-agente-[a-z0-9-]+$/i.test(ator)` por
  `ehNomeDeSubator(ator)`. A mensagem de recusa ficou identica (o teste existente em
  `operacao.test.js:5978` casa por ela).

**Forma escolhida e por que.** A instrucao oferecia duas: aceitar a forma que `nomearSubator`
produz, ou conferir o nome contra a ordem de esgotamento que o alocou. Escolhi a primeira.
A segunda exigiria um registro persistente de "nomes alocados" que hoje nao existe (a ordem do
pai vive em `research/rodadas/<pai>/ordem.json`, sobrescrita a cada rodada), e as fixturas
existentes citadas nas notas da montagem (`operacao.test.js` 1808, 5968, 5972, 5987) usam
`sub-agente-*` com `--tarefa` sem ordem de esgotamento previa — a segunda forma quebraria essas
fixturas ou exigiria reescreve-las, e a tarefa pede o menor conserto. A escolhida nao muda o
comportamento para nenhum nome que a regex antiga aceitava e que `nomearSubator` produz.

**Estreitamento colateral declarado.** A regex antiga aceitava tambem nomes que `nomearSubator`
nunca produz, como `sub-agente-1-` (sufixo vazio) e `sub-agente-1-a1` (sufixo com digito); a
nova os recusa. Nenhum dos testes existentes usa essas formas (`npm test` abaixo, 0 falhas).

## O que foi medido

| # | medicao | comando | saida |
|---|---|---|---|
| 1 | defeito reproduzido antes do conserto | `node --test --test-name-pattern "T-202" research/testes/frente-cientifica.test.js` com o `despertar.js` do bundle (sha256 na nota de digest abaixo) | `outbox/tabelas/teste-antes.txt`: pass 0, fail 2. S1 falhou em `despertar.js:1594` com `--tarefa e exclusivo do subator alocado por uma ordem de esgotamento`, **depois** de as tres assercoes da ordem do pai passarem (`tarefa T-9201`, `tipo_ordem escalada_esgotamento`, `subator sub-codex-ator-d-a`). S2 falhou em `sub-agente-1-` (a regex antiga aceitava) |
| 2 | depois do conserto | mesmo comando | `outbox/tabelas/teste-depois.txt`: pass 2, fail 0 |
| 3 | propriedade: todo nome que o alocador produz passa na guarda | `node <scratchpad>/agente-3-T-202/prop.js` (reimplementa `sufixoDeIndice` byte a byte da funcao do bundle e chama `ehNomeDeSubator` exportado) | `outbox/tabelas/propriedade-nomes.json`: 120000 nomes (6 pais × indices 0..19999, sufixos `a`..`acof`), 0 recusados; `nomearSubator(root, "sub-codex-ator-d-a") === null` |
| 4 | suite inteira | `npm test` | `outbox/tabelas/npm-test.txt`: tests 378, pass 370, fail 0, skipped 8 (os 8 pulados sao a suite de `rag-piloto`, que declara "Ollama nao alcancavel"). 378 = 376 da base [relato: motivo da transicao `resultado_entregue` de T-201, "npm test 376 tests 0 fail", lido por `cat research/tarefas/T-201/eventos/*.md`] + os 2 testes novos |
| 5 | portao | `npm run research:preflight` | `outbox/tabelas/preflight.txt`: exit 0, "[RESEARCH] PASSOU: 6628 documentos, 6628 IDs" |

Teste novo: `outbox/tabelas/frente-cientifica.test.diff.txt` (`diff -u` contra a copia do
bundle). Entregue como diff em `tabelas/` porque em T-201 a copia de arquivo de teste em
`codigo/` foi recusada por `CODIGO_SEM_INTERFACE` (nota da montagem). Os testes:

- **S1** — fixture de escalada no molde de OP-552 com pai `codex-ator-d`: tarefa levada a
  `em_conformidade` por `avancarTarefa`, duas recusas sintetizadas em `tentativas.jsonl`
  (`codex-ator-d`, `codex-ator-c`), `despertar({ator: "codex-ator-d", reservar: true})` devolve
  `escalada_esgotamento` com `subator: "sub-codex-ator-d-a"`, e `despertar({ator: subator,
  tarefa, reservar: true})` devolve ordem para a mesma tarefa;
- **S2** — com `--tarefa`, recusa `codex-ator-d`, `agente-1`, `agente-5`, `planejador-g1`,
  `sub-`, `sub-sub-agente-1-a-a`, `sub-agente-1-`, `sub-agente-1-a1`; aceita e chega a selecao
  `sub-agente-3-a`, `sub-agente-1-ad`, `sub-codex-ator-d-a`, `sub-codex-ator-b-zz`.

Critério de morte: **nao disparou** — a recusa nao aparece para `sub-codex-ator-d-a` depois do
conserto (medicao 2, S1) e nenhum ator sem prefixo `sub-` e aceito (medicao 2, S2).

## O que nao foi medido, e o limite do que se afirma

- **Nao reexecutei a rodada real de T-188.** A fixture reproduz o caminho, nao o incidente; o
  estado de T-188 hoje nao foi conferido (fora do bundle).
- **A guarda continua sintatica, como era.** Qualquer ator que se apresente com nome de forma
  `sub-<x>-<letras>` usa `--tarefa` sem ter sido alocado por ordem alguma — isso ja valia para
  `sub-agente-*` antes, e agora vale para todo pai. A tarefa pedia nao abrir `--tarefa` a ator
  comum, e ator comum (sem prefixo `sub-`) continua recusado; mas a guarda nao prova que o nome
  veio de uma ordem de esgotamento. Conferir contra a ordem exigiria registro de alocacao que
  nao existe; nao proposto como oportunidade porque nao medi nenhum abuso dessa folga.
- ~~**Nomes de pai com caracteres fora de `[a-z0-9-]`** (ex.: `_`, `.`) seriam cunhados por
  `nomearSubator` e recusados pela guarda nova (tambem eram pela antiga). Nenhum ator do quadro
  lido na montagem tem esse formato; nao medido no ledger inteiro.~~ **Superado na reentrega**
  (secao abaixo): este limite era a contradicao que a devolucao `000010` mediu, e o alocador
  passou a recusar esses pais.
- **Medicao 3 tocou a raiz real de tarefas em leitura**: `nomearSubator("research/tarefas", …)`
  varre `eventos/` e `tentativas.jsonl` de todas as tarefas; a saida `primeiro_real:
  "sub-codex-ator-d-a"` e leitura do ledger vivo fora do bundle e nao sustenta conclusao desta
  entrega — declarada aqui para nao passar por medicao congelada.
- **Base do diff**: a copia de `despertar.js` do bundle ja contem o conserto de T-201 (em
  `em_revisao` na montagem). Se T-201 for devolvida e o arquivo revertido, estas tres mudancas
  (funcao nova, guarda, export) reaplicam-se sem conflito textual por leitura do diff: nenhuma
  toca `registrarPiloto`.

## Reentrega depois da devolucao (evento `000010`, agente-5; parecer `RC-T-202` maior)

**O defeito devolvido, reproduzido.** A primeira entrega dizia que a guarda aceita "exatamente"
a forma que `nomearSubator` cunha (linha 12 do titulo e medicao 3), mas o alocador cunhava
`sub-${pai}-a` para qualquer pai nao vazio sem `sub-`, e a guarda restringe o pai a
`[a-z0-9][a-z0-9-]*`. Com o `despertar.js` vivo (que carrega a primeira entrega, sha256
`62cbd246…`): `node -e 'd=require("./research/ferramentas/despertar.js");d.nomearSubator("research/tarefas/nao-existe","agente_1")'`
imprime `sub-agente_1-a`, e `ehNomeDeSubator` o recusa. A afirmacao de equivalencia da primeira
entrega era falsa fora desse dominio; o limite que ela declarava (lista acima, riscado) era a
propria contradicao.

**O conserto: delimitar o dominio no alocador.** A execucao foi iniciada por `codex-ator-b`
(eventos `000011`, `000012`), que reproduziu o contraexemplo, escreveu a mudanca e os scripts
`contrato-nomes.js` e `usar-copia.js`, e abandonou a lease sem transicionar. Esta reentrega
(`agente-3`, lease readquirida em 2026-09-25T06:43Z) conferiu esse trabalho e completou as
medicoes. A mudanca, contra o `despertar.js` vivo, e uma linha de codigo mais comentario
(`outbox/tabelas/despertar-reentrega.diff.txt`, `diff -u research/ferramentas/despertar.js outbox/codigo/despertar.js`):

```
-  if (!pai || pai.startsWith("sub-")) return null;
+  if (typeof pai !== "string" || !/^[a-z0-9][a-z0-9-]*$/i.test(pai) || /^sub-/i.test(pai)) return null;
```

`nomearSubator` passa a devolver `null` para pai fora de `^[a-z0-9][a-z0-9-]*$/i`, e o teste de
prefixo `sub-` passa a ignorar caixa, como a lookahead `(?!sub-)` da guarda ja fazia com `/i`.
A guarda nao mudou. Escolheu-se estreitar o alocador, nao alargar a guarda: alargar a guarda
ate `.+` aceitaria em `--tarefa` nomes com `/` e espaco, e o nome do ator vira caminho de
diretorio (`research/rodadas/<ator>/`).

**Medido na reentrega** (todas contra a copia da outbox, sha256 `df46cc30…` abaixo; o vivo
**nao** foi editado nesta rodada):

| # | medicao | comando | saida |
|---|---|---|---|
| R1 | dominio nos dois sentidos, 200000 pais pseudoaleatorios (alfabeto com `_ . / espaco` e maiusculas, 10% com prefixo `sub-`/`SUB-`) | `T202_USE_COPY=1 node -r ./research/tarefas/T-202/outbox/codigo/usar-copia.js research/tarefas/T-202/outbox/codigo/propriedade-dominio.js` | `outbox/tabelas/propriedade-dominio.json`: 107711 gerados, 92289 nulos; 0 violacoes de (a) `gerado != null` sse pai no dominio e sem `sub-`; 0 de (b) todo gerado passa na guarda; 0 de (c) nenhum ator sem `sub-` passa na guarda. Sonda: `agente_1 -> null`, `codex-ator-d -> sub-codex-ator-d-a` |
| R2 | contrato por casos nomeados (12 pais, 3 atores comuns) | `node research/tarefas/T-202/outbox/codigo/contrato-nomes.js` | `outbox/tabelas/reentrega-contrato.json`, `passou: true`; a saida de hoje e byte a byte igual a gravada por `codex-ator-b` (`diff` apos `tr -d '\r'`, sem diferencas) |
| R3 | a injecao carrega de fato a copia | `node -e` com e sem `NODE_OPTIONS=--require …/usar-copia.js` e `T202_USE_COPY=1` | sem: `nomearSubator(…,"agente_1") = sub-agente_1-a`; com: `null` |
| R4 | testes T-202 S1 e S2 com a copia | `node --test --test-name-pattern "T-202" research/testes/frente-cientifica.test.js` com a injecao de R3 | `outbox/tabelas/teste-reentrega-t202.txt`: pass 2, fail 0 |
| R5 | suite inteira com a copia | `npm test` com a injecao de R3 | `outbox/tabelas/npm-test-reentrega.txt`: exit 0, tests 378, pass 370, fail 0, skipped 8 |
| R6 | o estreitamento nao tira nome de ator existente | `{ grep ^ator: eventos/*.md; grep -o "ator" tentativas.jsonl } \| sort -u \| grep -v -E '^[a-z0-9][a-z0-9-]*$'` sobre `research/tarefas/*` | `outbox/tabelas/ledger-atores-dominio.json`: 127 atores distintos, 0 fora do dominio |
| R7 | portao, sem injecao | `npm run research:preflight` | `outbox/tabelas/preflight-reentrega.txt`: exit 0, "[RESEARCH] PASSOU: 6660 documentos, 6660 IDs" |

Criterio de morte, reconferido na copia: **nao disparou** (R4 S1 para `sub-codex-ator-d-a`;
R1(c) e R4 S2 para ator comum).

**Limites da reentrega:**

- **O vivo esta na primeira entrega, nao na reentrega.** `research/ferramentas/despertar.js`
  (sha256 `62cbd246…`) carrega a guarda nova desde o autocommit `512d785c`; o estreitamento do
  alocador vive so em `outbox/codigo/despertar.js` e no diff de reentrega. Aplicar e do
  `revisor-integrador`. `T-201` (lease viva de `agente-4` nesta rodada) tambem mexe em
  `despertar.js`; o diff de reentrega toca so `nomearSubator` e seu comentario.
- **A injecao por `NODE_OPTIONS` alcanca processos filhos que herdam o ambiente.** Nao medi se
  algum teste zera o ambiente do filho; R3 mediu so o processo direto.
- **A guarda continua sintatica e com `/i`.** Ela aceita formas que o alocador nunca cunha
  (`Sub-agente-1-a`, sufixo em maiuscula `sub-agente-1-A`), como a guarda antiga ja aceitava
  para `sub-agente-*`. A equivalencia medida em R1 e: todo nome cunhado passa, e nenhum nome sem
  prefixo `sub-` passa; nao e bijecao entre as duas linguagens.
- **Residuo novo, por leitura:** com `nomearSubator` devolvendo `null` para um pai comum fora do
  dominio, `servirEscalada` (copia, linha 1069, `grep -n "MAS voce e um subator"`) diz a esse
  pai "voce e um subator". Nenhum ator do ledger esta nesse caso (R6). Proposto como oportunidade
  em `outbox/propostas.md`, nao consertado aqui porque muda o texto do contrato de ordem.

Digests da reentrega (`sha256sum`, bytes brutos do disco): `outbox/codigo/despertar.js`
`df46cc300ec3bea0d1dcc23f54f99e69f8674977058ecf43684c038a39827b6b`;
`contrato-nomes.js` `f88980826b65965da17aab295f3bde1857358780b50b290ef0a70172ea89271e`;
`usar-copia.js` `b9f162c4dce406c6140f80b18bbc929db163df92f503867bf9ef6b0149c592b4`;
`propriedade-dominio.js` `641f504a6250f0cbfb3b6f61d79ed4951673871777e10cf70dda307c921d4a2f`.

## Errata da montagem

As notas das instrucoes dizem que `test/run.js` esta "no bundle". Nao esta: o `build` o pos em
`Referencias nao resolvidas` ("entidade ausente do manifesto de propriedade e caminho fora de
legacy/ ou obsidian/", `bundle/prova-contexto.md` linhas 94 e 100). Isso nao muda a conclusao:
`npm test` roda `frente-cientifica.test.js` (medicao 4 contou os 2 testes novos no total 378).
Nota de digest: `115a8451e8213cc882d2b295930f4b4e3359f2b2a886f60ad4e8b4b66b8087e9` e o sha256
de `despertar.js` antes (bundle); depois do conserto, `sha256sum research/ferramentas/despertar.js`
da `62cbd246e9f7020e277a2f58431700654043123f08b73424dc66eb8d65142b39` e o do teste
`fcdd6dccf25d71846bb37c135e6619c32f33f8b6795d6b8f00f858c14d5c4479` (bytes brutos do disco).

## Errata de linguagem após devolução `000022`

O título anterior dizia que a guarda aceita **exatamente** a forma cunhada pelo alocador. A devolução demonstrou que isso afirma uma igualdade de linguagens que a entrega não mediu. Reproduzi com `T202_USE_COPY=1 node -r ./research/tarefas/T-202/outbox/codigo/usar-copia.js -e <sonda>`: `nomearSubator("research/tarefas/nao-existe", "agente-1")` devolveu `sub-agente-1-a`, aceito pela guarda; `ehNomeDeSubator("Sub-agente-1-a")` também devolveu `true`, embora esse não seja o nome cunhado para `agente-1`. A saída foi `{"cunhado":"sub-agente-1-a","aceito":true,"varianteAceita":true,"varianteCunhada":false}`.

O título agora afirma somente a direção sustentada: todo nome cunhado **no domínio declarado** passa pela guarda. A própria entrega já registra que ator comum continua recusado e que não há bijeção. Nenhum código, teste, tabela congelada ou log foi alterado nesta correção textual; os resultados anteriores permanecem como medições de seus respectivos instantes.

## Oportunidades trazidas pela ordem

Lidas pelo titulo na ordem: OP-778, OP-780, OP-692, OP-775, OP-777, OP-779. Nenhuma trata a
guarda de `--tarefa` nem `nomearSubator`; excluidas do bundle com motivo. Nada a propor sobre
elas nesta tarefa.

## Transferencia

**A estrutura abstrata deste resultado se aplica a outra frente?** Sim, como hipotese: "um
alocador gera identificadores por uma regra, e uma guarda noutro ponto do codigo os reconhece
por outra regra escrita a mao" — o conserto e fazer guarda e alocador lerem a mesma definicao.
Candidatas: `catraca-normativa.js:250` colapsa linhagem com `replace(/^sub-/, "")` (lido nas
notas da montagem, nao medido aqui); qualquer outra leitura de nome de subator. Custo: um teste
de propriedade por par alocador/guarda, minutos. Risco de falsa analogia: a catraca nao e
guarda de admissao, e colapsar linhagem pode ter semantica diferente de reconhecer forma.

## Errata e reentrega de 2026-09-25 — domínio do pai

O evento de devolução `000010` e `RC-T-202` apontaram que a equivalência anunciada no título e no comentário da cópia era falsa: `nomearSubator` aceitava `agente_1`, gerava `sub-agente_1-a` e a guarda o recusava. **Reproduzido antes da edição** com `node -e` compilando `outbox/codigo/despertar.js` no caminho do módulo e chamando `nomearSubator("research/tarefas/nao-existe", "agente_1")` mais `ehNomeDeSubator`: `{"gerado":"sub-agente_1-a","aceito":false}`. A medição do crítico procede. O teste de 120000 nomes da §"O que foi medido" usou apenas pais da classe `[a-z0-9-]`; seu zero de recusas não podia sustentar a palavra “todo” fora desse denominador. A faixa prévia acima permanece como registro histórico, não como conclusão atual.

**Conserto na cópia de outbox:** `nomearSubator` agora devolve `null` quando o pai não é string da forma `[a-z0-9][a-z0-9-]*` ou começa por `sub-` (sem distinção de maiúsculas). O predicado `ehNomeDeSubator` continua com a forma que já era testada. O domínio declarado é, portanto, **pais válidos da forma indicada**, não qualquer texto não vazio. Isto preserva `codex-ator-d` e os atores alfanuméricos com hífen, mas restringe deliberadamente a cunhagem para `agente_1`, nomes com ponto, espaço ou barra e pais que já são subatores. O comentário do código foi corrigido para nomear o domínio.

`node research/tarefas/T-202/outbox/codigo/contrato-nomes.js > research/tarefas/T-202/outbox/tabelas/reentrega-contrato.json` gera a tabela do ensaio sobre a cópia: `codex-ator-d → sub-codex-ator-d-a → aceito`, `agente_1 → null`; os três atores comuns amostrados foram recusados. Cada linha é um pai ou ator nomeado, não amostra exaustiva de todos os textos. `T202_USE_COPY=1` com `node --require ./research/tarefas/T-202/outbox/codigo/usar-copia.js --test --test-name-pattern="T-202" research/testes/frente-cientifica.test.js` passou **2 de 2** testes (S1 e S2), exercendo a cópia corrigida sem instalá-la no módulo vivo. Os dois arquivos de código novos exportam uma interface e guardam a entrada executável sob `require.main === module`.

**Limite remanescente:** a guarda ainda é sintática e não prova que houve ordem de escalada para o nome apresentado; isso já está declarado acima. Esta reentrega corrige a contradição entre alocador e guarda no domínio agora explícito, sem ampliar `--tarefa` a ator comum.

## Segunda reentrega após devolução `000016` — pai `sub`

O parecer `RC-T-202-r2` e a devolução `000016` localizaram outro ponto fora da medição pseudoaleatória R1: o pai literal `sub` (em qualquer caixa). A guarda rejeita `sub-sub-a` pelo lookahead `(?!sub-)`, enquanto a cópia anterior do alocador rejeitava apenas pais que começassem por `sub-`. Acrescentei `sub`, `SUB` e `Sub` como casos nomeados em `outbox/codigo/contrato-nomes.js` **antes** de alterar o alocador. O comando `node research/tarefas/T-202/outbox/codigo/contrato-nomes.js` saiu com código 1: gerou `sub-sub-a`, `sub-SUB-a` e `sub-Sub-a`, todos recusados por `ehNomeDeSubator`. Portanto, o zero de violações de R1 valia apenas para a amostra produzida, não para todos os pais possíveis.

Na cópia `outbox/codigo/despertar.js`, `nomearSubator` agora recusa `^sub(?:-|$)` sem distinção de caixa, além dos pais fora de `[a-z0-9][a-z0-9-]*`. O comentário explicita `sub` e `sub-`. A guarda não mudou. Repetido o mesmo comando, os três pais retornaram `null`, `codex-ator-d` ainda gerou `sub-codex-ator-d-a` aceito e os três atores comuns nomeados continuaram recusados; saída `outbox/tabelas/reentrega-contrato.json`, exit 0. Esta lista é ensaio de casos, não prova exaustiva da linguagem de nomes.

Com a cópia injetada por `T202_USE_COPY=1` e `NODE_OPTIONS='--require ./research/tarefas/T-202/outbox/codigo/usar-copia.js'`, `node --test --test-name-pattern='T-202' research/testes/frente-cientifica.test.js` passou 2/2. `npm test`, sob a mesma injeção, saiu 0: 378 testes, 366 passaram, 12 pulados, nenhuma falha; contagens da saída de `test/run.js` nesta rodada. `npm run research:preflight` saiu 0 com 6747 documentos e 6747 IDs validados. O critério de morte da tarefa não disparou nos dois cenários da fixture. A correção permanece apenas na outbox; `research/ferramentas/despertar.js` vivo não foi editado nesta rodada.

**Suíte e portão da reentrega.** No PowerShell, `$env:T202_USE_COPY='1'; $env:NODE_OPTIONS='--require ./research/tarefas/T-202/outbox/codigo/usar-copia.js'; npm test` carrega a cópia corrigida. A primeira corrida (`outbox/tabelas/npm-test-reentrega.txt`) registrou `tests 378`, `pass 366`, `fail 0`, `skipped 12`, mas saiu com código 1 porque `test/run.js` observou `research/projecoes/fila-oportunidades.md` reescrita durante a suíte; a projeção pertence à atividade concorrente e não foi restaurada por esta tarefa. Repeti o mesmo comando sem alterar o código: `outbox/tabelas/npm-test-reentrega-2.txt` registrou `tests 378`, `pass 366`, `fail 0`, `skipped 12` e **exit 0**. Os números são contagens de testes geradas por `test/run.js`, não de nomes de ator. `npm run research:preflight` depois do conserto passou com `6701 documentos` e `6701 IDs` validados por `research/ferramentas/validar.js`; a contagem reflete o estado concorrente do repositório naquele instante.
