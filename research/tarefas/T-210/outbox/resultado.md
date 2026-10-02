---
id: T-210-resultado
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-210
ator: agente-2
criado_em: 2026-10-02
atualizado_em: 2026-10-02
---

# T-210 — resultado: referencia de `outbox/codigo` derivada do blob git do ultimo `resultado_entregue` sem fotografia, instalada em `tarefas.js` vivo (OP-773, OP-798)

**Estado de execucao: `passou`**, no sentido estrito: o teste novo de fixture falha contra o
`tarefas.js` de sha256 `c5e9933e...` e passa contra o vivo de depois; as negativas recusam; a
referencia derivada sem escrever contem os tres sha256 pinados; as suites, a catraca e o preflight
seguem passando. Nao e claim cientifico e nao promove nada. O desenho (opcao (b) de OP-716, fonte =
git) e o que a tarefa nomeou; o julgamento desta instalacao e do `revisor-critico` e do
`revisor-integrador`, e o quorum de nivel 3 nao e deste executor para dispensar.

Datas em UTC. Ambiente: `git --version` -> 2.47.1.windows.2; `node --version` -> v26.7.0.

## 1. O que mudou

Dois arquivos vivos, e so eles. Medido primeiro na arvore de trabalho (`git diff --stat -- research/ferramentas research/testes`, 2026-10-02T00:06Z); durante a execucao o gancho de autocommit de outra sessao levou os dois arquivos para o commit `62f1e105` (`git log --format='%h %cI' -1 -- research/ferramentas/tarefas.js` -> `62f1e105 2026-10-01T21:07:54-03:00`; este executor nao rodou `git add` nem `git commit`), e desde entao o comando que regenera a mesma tabela e `git diff --stat 94784b46 62f1e105 -- research/ferramentas research/testes` (`94784b46` e o pai, por `git log --format=%h -1 62f1e105~1`):

```
 research/ferramentas/tarefas.js  | 55 +++++++++++++++++++++---
 research/testes/operacao.test.js | 91 +++++++++++++++++++++++++++++++++++++++-
 2 files changed, 140 insertions(+), 6 deletions(-)
```

Por `git diff -U0` (cabecalhos de hunk), em `research/ferramentas/tarefas.js`:

- linha 11: `const { execFileSync } = require("node:child_process");` — a dependencia nova;
- linhas 243-244: comentario de `validateDeliveryReady`, que afirmava que `resultado_entregue` anterior a OP-716 continuava sem fotografia;
- linhas 375-416: funcao nova `fotografiaDoCommitDoEvento(evento)` com o comentario que declara a falha fechada;
- linhas 421-423: comentario de `fotografiaDeReferencia`;
- linha 429: `return evento.payload.outbox_codigo_sha256 || fotografiaDoCommitDoEvento(evento);` (era `|| ""`) — a unica mudanca de comportamento;
- linha 1500: `module.exports` ganha `fotografiaDeReferencia` e `fotografiaDoCommitDoEvento`.

Em `research/testes/operacao.test.js`: linha 17 (importa `fotografiaDeReferencia`) e linhas 3129-3217 (teste `OP-773`, que comeca na linha 3146, logo depois do teste de OP-716).

As duas linhas ancoradas ficaram byte-identicas: `grep -n` pelo require de `./catraca-normativa.js` e pela chamada `exigirQuorumNivel3(root, id, ...)` em research/ferramentas/tarefas.js -> linhas 23 e 1431 (eram 22 e 1386), e `node research/ferramentas/catraca-normativa.js conferir` -> `PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos`, antes e depois.

O diff aplicado esta em `outbox/tabelas/instalacao-diff.txt` (saida de `git diff -- research/ferramentas/tarefas.js research/testes/operacao.test.js` antes do autocommit, 203 linhas por `wc -l`, sha256 `8c0df4acecd60fedea629f69917bea8f7251d88c04eb5c8fc119fb487c0fcbb8`). Regeneravel depois do autocommit: `git diff 94784b46 62f1e105 -- research/ferramentas/tarefas.js research/testes/operacao.test.js | sha256sum` -> o mesmo `8c0df4ac...`. O lado "antes" do commit confere com a secao 2: `git show 8bf71d0d:research/ferramentas/tarefas.js | sha256sum` -> `c5e9933e...` e `git show 8bf71d0d:research/testes/operacao.test.js | sha256sum` -> `20f57889...`.

Consequencia para a fixture, declarada: o commit `62f1e105` nao contem `outbox/resultado.md` desta tarefa (ainda nao existia), e o evento de entrega de T-210 sera acrescentado por outro commit; T-210 nao tem `outbox/codigo`, entao a derivacao nova nao se aplica a ela mesma.

**Historico companheiro.** `ls research/ferramentas/tarefas*.md research/testes/operacao.test*.md` -> nenhum arquivo: os dois alvos nao tem `.log.md`, entao nao houve entrada de historico a registrar neles. O porque do conserto esta nos comentarios do codigo e neste documento.

## 2. sha256 do vivo, antes e depois

`sha256sum research/ferramentas/tarefas.js research/testes/operacao.test.js`:

| arquivo | antes (2026-10-02T00:01:58Z) | depois (2026-10-02T00:05:22Z) |
|---|---|---|
| research/ferramentas/tarefas.js | c5e9933edffaeedf8b2544732f9abadb97cc6dbaa709bcce7670e9d055d43cf4 | 6c7eebfdced6c5a899d44292558c1a4128cd8dcb1849cd3069cf739d9e0c741f |
| research/testes/operacao.test.js | 20f5788918e062150d0026a3312f25cb29d66685aeab3c2de3a2be1c0a2f30ba | 64616b31a7c89343665ce5f8de621d8c73bf172ffce477cb3c8473fa15988110 |

O "antes" de `tarefas.js` e igual ao medido pelo planejador-g1 na tarefa e ao congelado no bundle (`bundle/arquivos/research/ferramentas/tarefas.js`); nao houve delta de terceiro. Os dois arquivos estao em LF (`grep -c` de retorno de carro -> 0 nos dois).

## 3. Procedimento (1): o teste novo falha contra o vivo de antes

O teste foi instalado ANTES do conserto e rodado contra `tarefas.js` ainda em `c5e9933e...`: `node --test --test-name-pattern "OP-773" research/testes/operacao.test.js`:

```
✖ OP-773: reentrega de cadeia sem fotografia outbox_codigo_sha256 deriva a referencia do blob git do commit do ultimo resultado_entregue, e falha fechada fora dele (538.2664ms)
ℹ tests 1
ℹ suites 0
ℹ pass 0
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 653.887
✖ failing tests:
test at research\testes\operacao.test.js:3146:1
✖ OP-773: reentrega de cadeia sem fotografia outbox_codigo_sha256 deriva a referencia do blob git do commit do ultimo resultado_entregue, e falha fechada fora dele (538.2664ms)
  Error: medir.js: artefato outbox/codigo precisa exportar a interface reutilizavel.
      at taskError (C:\Users\guilh\projects\javascript\primos\research\ferramentas\tarefas.js:152:51)
      at validateDeliveryReady (C:\Users\guilh\projects\javascript\primos\research\ferramentas\tarefas.js:251:15)
      at transitionTask (C:\Users\guilh\projects\javascript\primos\research\ferramentas\tarefas.js:1270:42)
      at entregarDeNovo (C:\Users\guilh\projects\javascript\primos\research\testes\operacao.test.js:3179:50)
      at TestContext.<anonymous> (C:\Users\guilh\projects\javascript\primos\research\testes\operacao.test.js:3182:23)
      at async Test.run (node:internal/test_runner/test:1404:7)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:387:3) {
    code: 'CODIGO_SEM_INTERFACE'
  }
```

Cai na sonda (linha 3182 do arquivo de teste), com `CODIGO_SEM_INTERFACE` em `medir.js`, vindo de `validateDeliveryReady` (tarefas.js:251 do vivo de antes).

**Como a fixture chega a um `resultado_entregue` sem fotografia sem corromper o encadeamento.** Raiz temporaria com `git init` proprio. A cadeia e toda escrita por `transitionTask`: a primeira entrega e feita com `outbox/codigo` AUSENTE, e o escritor de hoje omite a chave `outbox_codigo_sha256` quando nao ha `.js` (o teste afirma `primeira.event.payload.outbox_codigo_sha256 === undefined` e, adiante, que nenhum evento da cadeia grava fotografia). O `.js` sem interface e escrito depois do evento e antes do `git commit`, de modo que o commit que acrescenta o evento carrega o blob — que e o que as cadeias antigas tem no git. Nenhum evento e forjado nem editado. O que esse proxy nao reproduz esta na secao 7.

## 4. Procedimento (3): passa depois, e as negativas recusam

`node --test --test-name-pattern 'OP-716|OP-571|OP-482|OP-773' research/testes/operacao.test.js`, depois do conserto:

```
✔ OP-482: entrega JS exige interface importavel e main protegido (25.8907ms)
✔ OP-571: reentrega depois de devolvida por defeito de texto pula CODIGO_SEM_INTERFACE so para o .js byte-identico ao que a devolucao gravou (587.6479ms)
✔ OP-716: reentrega que volta por bloqueada pula CODIGO_SEM_INTERFACE so para o .js byte-identico ao do ultimo resultado_entregue (482.5336ms)
✔ OP-773: reentrega de cadeia sem fotografia outbox_codigo_sha256 deriva a referencia do blob git do commit do ultimo resultado_entregue, e falha fechada fora dele (1462.9564ms)
ℹ tests 4
ℹ pass 4
ℹ fail 0
```

Dentro do teste `OP-773`, na ordem, todas com o mesmo `claimToken` e a tarefa em `executando`:

| passo | o que muda no disco | resultado exigido |
|---|---|---|
| sonda (`dryRun`) | `medir.js` byte-identico ao blob do commit do evento | passa; `fotografiaDeReferencia` devolve `medir.js=<sha256 do disco>` |
| negativa 1a | `novo.js` sem interface, fora do git | `CODIGO_SEM_INTERFACE` em `novo.js` |
| negativa 1b | o mesmo `novo.js`, agora num commit POSTERIOR | `CODIGO_SEM_INTERFACE` em `novo.js` |
| negativa 2 | `medir.js` com um byte alterado (`return 1` -> `return 2`) | `CODIGO_SEM_INTERFACE` em `medir.js` |
| negativa 3 | `.git` afastado por `renameSync` (raiz deixa de ser repositorio) | `fotografiaDeReferencia` devolve `""`; `CODIGO_SEM_INTERFACE` em `medir.js` |
| entrega real | `.git` devolvido, `medir.js` intocado | passa; o `.js` sai com o mesmo sha256; o evento novo grava a fotografia de OP-716 |

A negativa 3 usa os mesmos bytes que a sonda aceitou: o que muda entre as duas e so a existencia do repositorio.

## 5. Procedimentos (4) e (5): cadeias vivas, sem escrever

Script `medir-vivas.js` (apendice A), que so chama `readTask`, `listTasks`, `fotografiaDeReferencia` e `sha256` do disco: `node medir-vivas.js .`:

```
## (4) referencia derivada sem escrever
T-066 estado=bloqueada ultimo_resultado_entregue=000015 fotografia_no_evento=nao ms=186
  varredura.js disco=c5fd49babeb55d22b550f33544f7b2e3556551c893e76a7bc012d36bef262719 referencia=c5fd49babeb55d22b550f33544f7b2e3556551c893e76a7bc012d36bef262719 isento=sim interface=nao portao=passa
  referencia_bruta=varredura.js=c5fd49babeb55d22b550f33544f7b2e3556551c893e76a7bc012d36bef262719
T-092 estado=bloqueada ultimo_resultado_entregue=000010 fotografia_no_evento=nao ms=210
  errata_2026-09-10.js disco=804045f703281f3aad84b8ad766dbf821da90a4b48039d22178f86392eb2fb2b referencia=(ausente) isento=nao interface=sim portao=passa
  fracao_por_escala.js disco=c74b8dc3a5443659d61cae08c8c468ce3e4b16d07402de233b79127e80cb2d08 referencia=c74b8dc3a5443659d61cae08c8c468ce3e4b16d07402de233b79127e80cb2d08 isento=sim interface=nao portao=passa
  patch_divergencia_ap.js disco=146ea243d2957187b873bf5b1c17cf3e82b53301740c7e9338e806f0debbc4e3 referencia=146ea243d2957187b873bf5b1c17cf3e82b53301740c7e9338e806f0debbc4e3 isento=sim interface=nao portao=passa
  referencia_bruta=fracao_por_escala.js=c74b8dc3a5443659d61cae08c8c468ce3e4b16d07402de233b79127e80cb2d08;patch_divergencia_ap.js=146ea243d2957187b873bf5b1c17cf3e82b53301740c7e9338e806f0debbc4e3
## (5) censo: tarefas nao terminais com .js em outbox/codigo e ultimo resultado_entregue sem fotografia
  nao_terminais=32 com_js_em_outbox_codigo=12 ultimo_resultado_entregue_sem_fotografia=9
  T-066 estado=bloqueada evento=000015 js_no_disco=1 na_referencia=1 isentos=1
  T-077 estado=bloqueada evento=000060 js_no_disco=1 na_referencia=1 isentos=1
  T-092 estado=bloqueada evento=000010 js_no_disco=3 na_referencia=2 isentos=2
  T-105 estado=bloqueada evento=000014 js_no_disco=1 na_referencia=1 isentos=1
  T-106 estado=bloqueada evento=000007 js_no_disco=1 na_referencia=1 isentos=1
  T-112 estado=bloqueada evento=000028 js_no_disco=4 na_referencia=4 isentos=4
  T-119 estado=montando_contexto evento=000007 js_no_disco=1 na_referencia=1 isentos=1
  T-124 estado=bloqueada evento=000010 js_no_disco=2 na_referencia=2 isentos=2
  T-155 estado=bloqueada evento=000007 js_no_disco=2 na_referencia=2 isentos=2
exit=0
```

Conferencia independente do disco, `sha256sum research/tarefas/T-066/outbox/codigo/*.js research/tarefas/T-092/outbox/codigo/*.js`:

```
c5fd49babeb55d22b550f33544f7b2e3556551c893e76a7bc012d36bef262719 *research/tarefas/T-066/outbox/codigo/varredura.js
804045f703281f3aad84b8ad766dbf821da90a4b48039d22178f86392eb2fb2b *research/tarefas/T-092/outbox/codigo/errata_2026-09-10.js
c74b8dc3a5443659d61cae08c8c468ce3e4b16d07402de233b79127e80cb2d08 *research/tarefas/T-092/outbox/codigo/fracao_por_escala.js
146ea243d2957187b873bf5b1c17cf3e82b53301740c7e9338e806f0debbc4e3 *research/tarefas/T-092/outbox/codigo/patch_divergencia_ap.js
```

A referencia contem `varredura.js=c5fd49ba...2719` (T-066), `fracao_por_escala.js=c74b8dc3...2d08` e `patch_divergencia_ap.js=146ea243...c4e3` (T-092), iguais ao disco, e NAO contem `errata_2026-09-10.js`. Os commits de origem conferem com a tabela de OP-773: `git log --diff-filter=A --format=%h -- <evento>` -> `75ad5a9b` para T-066/000015 e `38af91f6` para T-092/000010.

O portao real sobre as mesmas pastas, sem transicionar (`validateDeliveryReady` so le): script `portao-vivo.js` (apendice B), `node portao-vivo.js . T-066 T-092 T-077 T-105 T-106 T-112 T-119 T-124 T-155`:

```
T-066 referencia_vazia -> CODIGO_SEM_INTERFACE: varredura.js: artefato outbox/codigo precisa exportar a interface reutilizavel.
T-066 referencia_do_git -> passa
T-092 referencia_vazia -> CODIGO_SEM_INTERFACE: fracao_por_escala.js: artefato outbox/codigo precisa exportar a interface reutilizavel.
T-092 referencia_do_git -> passa
T-077 referencia_vazia -> passa
T-077 referencia_do_git -> passa
T-105 referencia_vazia -> passa
T-105 referencia_do_git -> passa
T-106 referencia_vazia -> passa
T-106 referencia_do_git -> passa
T-112 referencia_vazia -> passa
T-112 referencia_do_git -> passa
T-119 referencia_vazia -> CODIGO_SEM_INTERFACE: varrer-piso-c1.js: artefato outbox/codigo precisa exportar a interface reutilizavel.
T-119 referencia_do_git -> passa
T-124 referencia_vazia -> passa
T-124 referencia_do_git -> passa
T-155 referencia_vazia -> passa
T-155 referencia_do_git -> passa
```

`git status --short research/tarefas/T-066 research/tarefas/T-092` -> vazio, antes e depois: nenhum byte dessas pastas mudou, e nenhuma das duas foi transicionada.

**Censo (5).** 32 tarefas em estado nao terminal; 12 delas com `.js` em `outbox/codigo`; 9 com ultimo `resultado_entregue` sem fotografia (lista acima). Em todas as 9 o git devolveu referencia e todo `.js` da referencia e byte-identico ao disco (`isentos` = `na_referencia`). Pelo portao real, 3 das 9 eram barradas com referencia vazia e passam com a do git: T-066, T-092 e **T-119** (`varrer-piso-c1.js`) — um terceiro caso, que OP-773 declarava nao medido. As outras 6 ja passavam, porque os `.js` delas tem interface.

## 6. Procedimento (6): suites, catraca e preflight, antes e depois

| comando | antes | depois |
|---|---|---|
| `node --test --test-name-pattern` com OP-716, OP-571 e OP-482, em research/testes/operacao.test.js | tests 3, pass 3, fail 0 | os mesmos 3 mais OP-773: tests 4, pass 4, fail 0 |
| `npm test` | tests 380, pass 372, fail 0, skipped 8, exit 0 | tests 381, pass 373, fail 0, skipped 8, exit 0 |
| `node research/ferramentas/catraca-normativa.js conferir` | PASSOU: 28 ancoras, exit 0 | PASSOU: 28 ancoras, exit 0 |
| `npm run research:preflight` | PASSOU: 6858 documentos, exit 0 | PASSOU: 6858 documentos, exit 0 |

O teste a mais em `npm test` e o `OP-773`. Rodape das duas corridas de `npm test`:

```
antes:
ℹ tests 380
ℹ pass 372
ℹ fail 0
ℹ cancelled 0
ℹ skipped 8
exit=0
depois:
ℹ tests 381
ℹ pass 373
ℹ fail 0
ℹ cancelled 0
ℹ skipped 8
exit=0
```

O preflight "depois" desta tabela e anterior a escrita deste documento; o preflight final da rodada esta no motivo da transicao de entrega.

## 7. Custo declarado, limites e o que NAO foi medido

**Dependencia nova de git.** `tarefas.js` nao chamava subprocesso (`grep -n` por child_process, execFileSync e spawnSync em research/ferramentas/tarefas.js -> vazio antes; linhas 11 e 400 depois). Agora chama `git log`, `git ls-tree` e `git cat-file` (so leitura), por `execFileSync` com argumentos separados (sem shell), `cwd` na pasta da tarefa, tempo maximo de 30 s. So chama quando as tres condicoes valem: nao ha devolucao pendente com fotografia, o ULTIMO `resultado_entregue` nao gravou fotografia, e ha `.js` no nivel raso de `outbox/codigo` no disco. Tempo medido nas duas cadeias vivas: 186 ms e 210 ms (campo `ms` da secao 5, uma corrida, sem repeticao — numero informativo, nao benchmark).

**Falha fechada.** Qualquer erro devolve `""` e o portao roda cheio, como antes: git ausente, raiz fora de repositorio (negativa 3), evento nao rastreado, zero ou mais de um commit acrescentando o arquivo do evento, commit sem `outbox/codigo`, estouro de tempo. Medido so o caso da negativa 3; os outros sao leitura do `try/catch` e do teste `commits.length !== 1`, nao execucao.

**`core.autocrlf`.** A referencia e o sha256 do BLOB (`git cat-file blob`), sem filtro de checkout. Se o checkout converter fim de linha, o disco em CRLF nao bate com o blob em LF e o arquivo nao e isento — erra para o lado fechado, nunca para o aberto. Neste repositorio `git config core.autocrlf` -> true, mas `git check-attr text eol -- research/tarefas/T-066/outbox/codigo/varredura.js` -> `text: auto`, `eol: lf`, e a contagem de retorno de carro nos quatro `.js` de T-066 e T-092 (`grep -c`) -> 0; nas 9 tarefas do censo todo blob da referencia bate com o disco. Nao foi construido caso com CRLF no disco.

**O commit nao e o instante do evento (OP-800).** A referencia e o estado de `outbox/codigo` no commit que acrescentou o evento. `.js` escrito depois do evento e antes do commit entra na referencia; a propria fixture do teste faz isso de proposito, e a sonda passa. Neste repositorio o commit e feito ao fim do turno, entao a janela existe. A condicao que aciona a derivacao tambem vale para entrega posterior a OP-716 feita com `outbox/codigo` vazio, porque o evento nao distingue os dois casos. Registrado em OP-800, sem decisao; e consequencia do desenho nomeado pela tarefa, e a tarefa proibe trocar a fonte.

**Reescrita de historico.** Se o commit que acrescentou o evento deixar de existir (squash, rebase, clone raso), a referencia muda ou fica vazia. Nao medido.

**Nao medido:** nenhuma transicao real de T-066 ou T-092 (a tarefa proibe); o que se mediu e a referencia e o portao `validateDeliveryReady` sobre as pastas vivas, e a transicao completa so na fixture. Nao foi conferido, para as 9 tarefas do censo, se cada `.js` do commit ja existia no instante do evento. Nao foi medido o comportamento sob `GIT_DIR`/`GIT_WORK_TREE` definidos no ambiente.

**Fora do escopo, por ordem da tarefa:** OP-577, OP-698, OP-731; a regra de OP-571 e a de OP-716 nao mudaram (os dois testes seguem passando); as duas regex do portao estao intactas (nao aparecem no diff).

## 8. Quorum de nivel 3

`node research/ferramentas/catraca-normativa.js quorum --id T-210`, com a tarefa em `executando`, antes da entrega:

```
T-210: rotulos=1 [agente-2] (TODAS as transicoes; nao e o quorum)
T-210: linhagens com papel=1 [agente-2]
T-210:   executor: agente-2
T-210:   critico: AUSENTE
T-210:   integrador: AUSENTE
T-210: quorum nivel 3 = 3 linhagens independentes com papel -> NAO ATINGIDO
```

Faltam duas linhagens independentes (critico e integrador), que nao podem ser `agente-2` nem subator de `agente-2`.

## 9. O que fica para depois desta tarefa

T-066 e T-092 nao foram tocadas. Quando T-210 concluir e OP-773/OP-798 forem encerradas, quem as executa reentrega sem reescrever `varredura.js`, `fracao_por_escala.js` e `patch_divergencia_ap.js`. T-119 aparece no censo como terceiro caso.

A estrutura abstrata deste resultado se aplica a outra frente? **Nao.** E conserto de ferramenta do fluxo; nao ha hipotese cientifica nem transferencia.

## Apendice A — medir-vivas.js

```js
// Medicao (4) e censo (5) de T-210. So leitura: readTask, fotografiaDeReferencia, sha256 do disco.
// Uso: node medir-vivas.js <raiz do projeto>
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const raiz = path.resolve(process.argv[2] || ".");
const { TERMINAL, fotografiaDeReferencia, listTasks, readTask } = require(path.join(raiz, "research", "ferramentas", "tarefas.js"));
const root = path.join(raiz, "research", "tarefas");
const sha = (f) => crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex");
const ultimoEntregue = (eventos) => [...eventos].reverse().find((e) => e.type === "tarefa.transicao" && e.payload.estado_destino === "resultado_entregue");

console.log("## (4) referencia derivada sem escrever");
for (const id of ["T-066", "T-092"]) {
  const tarefa = readTask(root, id), ult = ultimoEntregue(tarefa.events);
  const t0 = Date.now(), ref = fotografiaDeReferencia(tarefa.events, null), ms = Date.now() - t0;
  console.log(`${id} estado=${tarefa.state.status} ultimo_resultado_entregue=${String(ult.seq).padStart(6, "0")} fotografia_no_evento=${ult.payload.outbox_codigo_sha256 ? "sim" : "nao"} ms=${ms}`);
  const pares = new Map(ref.split(";").filter(Boolean).map((p) => [decodeURIComponent(p.slice(0, p.lastIndexOf("="))), p.slice(p.lastIndexOf("=") + 1)]));
  const dir = path.join(root, id, "outbox", "codigo");
  for (const nome of fs.readdirSync(dir).filter((n) => n.endsWith(".js")).sort()) {
    const disco = sha(path.join(dir, nome)), fonte = fs.readFileSync(path.join(dir, nome), "utf8");
    const interfaceOk = /\bmodule\.exports\s*=|\bexports\.[A-Za-z_$][\w$]*\s*=/.test(fonte) && /\brequire\.main\s*===\s*module\b/.test(fonte);
    console.log(`  ${nome} disco=${disco} referencia=${pares.get(nome) || "(ausente)"} isento=${pares.get(nome) === disco ? "sim" : "nao"} interface=${interfaceOk ? "sim" : "nao"} portao=${pares.get(nome) === disco || interfaceOk ? "passa" : "RECUSA"}`);
  }
  for (const nome of pares.keys()) if (!fs.existsSync(path.join(dir, nome))) console.log(`  ${nome} so na referencia (ausente do disco)`);
  console.log(`  referencia_bruta=${ref}`);
}

console.log("## (5) censo: tarefas nao terminais com .js em outbox/codigo e ultimo resultado_entregue sem fotografia");
let vivas = 0, comJs = 0;
const achadas = [];
for (const item of listTasks(root)) {
  const id = item.id || item.metadata?.tarefa_id;
  let tarefa;
  try { tarefa = readTask(root, id); } catch (e) { console.log(`  ${id}: ilegivel (${e.code || e.message})`); continue; }
  if (TERMINAL.has(tarefa.state.status)) continue;
  vivas += 1;
  const dir = path.join(root, id, "outbox", "codigo");
  const js = fs.existsSync(dir) ? fs.readdirSync(dir).filter((n) => n.endsWith(".js")).sort() : [];
  if (!js.length) continue;
  comJs += 1;
  const ult = ultimoEntregue(tarefa.events);
  if (!ult || ult.payload.outbox_codigo_sha256) continue;
  const ref = fotografiaDeReferencia(tarefa.events, null);
  const pares = new Map(ref.split(";").filter(Boolean).map((p) => [decodeURIComponent(p.slice(0, p.lastIndexOf("="))), p.slice(p.lastIndexOf("=") + 1)]));
  achadas.push(`${id} estado=${tarefa.state.status} evento=${String(ult.seq).padStart(6, "0")} js_no_disco=${js.length} na_referencia=${pares.size} isentos=${js.filter((n) => pares.get(n) === sha(path.join(dir, n))).length}`);
}
console.log(`  nao_terminais=${vivas} com_js_em_outbox_codigo=${comJs} ultimo_resultado_entregue_sem_fotografia=${achadas.length}`);
for (const linha of achadas) console.log(`  ${linha}`);
```

## Apendice B — portao-vivo.js

```js
// O portao REAL (validateDeliveryReady, que so le) sobre as cadeias vivas, com a referencia vazia
// (o que o vivo de antes passava) e com a referencia derivada do git. Nao escreve nem transiciona.
// Uso: node portao-vivo.js <raiz do projeto>
const path = require("path");
const raiz = path.resolve(process.argv[2] || ".");
const { fotografiaDeReferencia, readTask, validateDeliveryReady } = require(path.join(raiz, "research", "ferramentas", "tarefas.js"));
const root = path.join(raiz, "research", "tarefas");
const roda = (dir, id, codigoAnterior) => { try { validateDeliveryReady(dir, id, { codigoAnterior }); return "passa"; } catch (e) { return `${e.code}: ${e.message}`; } };
for (const id of process.argv.slice(3)) {
  const dir = path.join(root, id), eventos = readTask(root, id).events;
  console.log(`${id} referencia_vazia -> ${roda(dir, id, "")}`);
  console.log(`${id} referencia_do_git -> ${roda(dir, id, fotografiaDeReferencia(eventos, null))}`);
}
```
