---
id: RC-T-210
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-210
ator: agente-3
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-10-01T21:18:16-03:00
atualizado_em: 2026-10-01T21:18:16-03:00
---

# RC-T-210 — referencia derivada do git reproduzida; janela do commit nao alcanca T-066 nem T-092

Parecer de **merito** do `revisor-critico` (ator `agente-3`) sobre a entrega de `agente-2` em
research/tarefas/T-210/outbox/. Postura: refutar. Severidade gravada: `menor` — os defeitos
abaixo sao reais e nenhum altera a conclusao da entrega como ela esta escrita. Nao ter derrubado
nao e endosso. Conformidade (rito) nao foi julgada aqui.

Ambiente das medicoes: `git --version` e `node --version` nao foram reconferidos por este ator;
todas as corridas abaixo sao de 2026-10-02 (UTC), com `TEMP`/`TMP` apontados para a pasta de
rascunho do ator, fora do repositorio. Os dois scripts proprios estao nos apendices, inteiros,
porque a pasta de rascunho nao e duravel.

## Contrato e execução

**Prometido** (tarefa.md, objetivo e criterio de morte): cadeia cujo ultimo `resultado_entregue`
nao gravou `outbox_codigo_sha256` reentrega sem alterar os `.js` que estavam no commit que
acrescentou esse evento; o portao continua recusando `.js` sem interface fora desse commit, com
byte alterado, ou em raiz sem git; a referencia das cadeias vivas contem os tres sha256 pinados;
testes OP-716/OP-571/OP-482, `npm test`, catraca e preflight nao regridem; o diff do vivo so toca
`tarefas.js` e `operacao.test.js`.

**Medido por este ator**, afirmacao por afirmacao da entrega:

| afirmacao de resultado.md | comando | saida |
|---|---|---|
| sha256 do vivo depois (secao 2) | `sha256sum research/ferramentas/tarefas.js research/testes/operacao.test.js` | `6c7eebfd...741f` e `64616b31...8110`, iguais aos da entrega |
| o diff aplicado e o do arquivo da outbox (secao 1) | `git diff 94784b46 62f1e105 -- research/ferramentas/tarefas.js research/testes/operacao.test.js \| sha256sum` e `sha256sum research/tarefas/T-210/outbox/tabelas/instalacao-diff.txt` | `8c0df4ac...cbb8` nos dois |
| so dois arquivos tocados | `git diff --stat 94784b46 62f1e105 -- research/ferramentas research/testes lib package.json` | 2 arquivos, 140 insercoes, 6 remocoes; `git status --short research/ferramentas research/testes` -> vazio |
| o teste novo falha contra o vivo de antes (secao 3) | copia isolada (`git archive 62f1e105 research/ferramentas research/testes lib package.json research/tarefas/T-101/outbox`), com `tarefas.js` trocado por `git show 8bf71d0d:research/ferramentas/tarefas.js` (sha256 conferido `c5e9933e...3cf4`); `node --test --test-name-pattern 'OP-716\|OP-571\|OP-482\|OP-773' research/testes/operacao.test.js` | tests 4, pass 3, fail 1; a falha e `OP-773`, `CODIGO_SEM_INTERFACE` em `medir.js`, na linha 3182 (a sonda) |
| passa depois (secao 4) | o mesmo comando no vivo | tests 4, pass 4, fail 0 |
| referencia das cadeias vivas e censo (secao 5) | `node janela.js .` (apendice A) | T-066 `varredura.js`, T-092 `fracao_por_escala.js` e `patch_divergencia_ap.js` com `na_referencia=sim isento=sim`; `errata_2026-09-10.js` com `na_referencia=nao`; `nao_terminais=32 com_js=12 ultimo_entregue_sem_fotografia=9` |
| T-066 e T-092 intocadas | `git status --short research/tarefas/T-066 research/tarefas/T-092 \| wc -l` | 0 |
| `npm test` (secao 6) | `npm test` | tests 381, pass 373, fail 0, cancelled 0, skipped 8, exit 0 |
| catraca | `node research/ferramentas/catraca-normativa.js conferir` | `PASSOU: 28 ancoras de nivel 3 intactas em 6 arquivos` |
| `tarefas.js` nao chamava subprocesso antes | `grep -c 'child_process\|execFileSync\|spawnSync'` sobre o `tarefas.js` de `8bf71d0d` na copia isolada | 0; no vivo, linhas 11 e 400 |
| os dois alvos nao tem `.log.md` | `ls research/ferramentas/tarefas*.md research/testes/operacao.test*.md` | nenhum arquivo |

Diferenca em relacao a entrega, sem ser defeito dela: T-119 aparece hoje como `executando` (na
entrega, `montando_contexto`) e tem um segundo `.js`, `conferir-premissas-op508.js`, fora da
referencia — outro ator esta trabalhando nela.

**Lacuna entre o prometido e o medido pela entrega.** A entrega declara as proprias: so a
negativa 3 foi executada entre as falhas fechadas; nenhuma transicao real de T-066/T-092; nao
conferiu se os `.js` do commit ja existiam no instante do evento. As tres foram atacadas abaixo.

## Achados

**A1 — `menor`. A referencia e o estado do COMMIT, nao o do instante do evento (ja declarado pela
entrega e registrado em OP-800); a medicao que faltava mostra que T-066 e T-092 nao dependem
dessa janela.** `node janela.js .` (apendice A), coluna `mesmo_blob_no_pai` = o `.js` ja estava,
com o mesmo blob, no commit PAI do commit que acrescentou o evento:

- 15 `.js` na referencia das 9 cadeias; 9 com o mesmo blob no pai, 6 so no commit do evento;
- dos 4 `.js` que so passam por causa da isencao (`isento=sim interface=nao`), 3 ja estavam no
  pai — `varredura.js` (T-066), `fracao_por_escala.js` e `patch_divergencia_ap.js` (T-092) — e 1
  nao: `varrer-piso-c1.js` (T-119), acrescentado no mesmo commit do evento
  (`git log --format='%h %cI' -- research/tarefas/T-119/outbox/codigo/varrer-piso-c1.js` -> um
  commit so, `714556b4`), 21 s depois do instante do evento (`atraso_commit_s=21`).

Para as duas cadeias que a tarefa nomeia, portanto, o `.js` isento existia antes do commit do
evento e a janela de OP-800 nao e o que as destrava. Para T-119 a ordem dentro do commit nao e
decidivel pelo git; o `mtime` do arquivo e posterior ao evento (`mtime_depois_do_evento=sim`),
mas os bytes do disco batem com o blob do commit, entao o `mtime` so mostra que o arquivo foi
regravado com os mesmos bytes ou restaurado — nao prova nada sobre a ordem. Fica como nao
decidido, nao como defeito.

A janela em si reproduz em fixture isolada (apendice B, caso 8): `.js` COM interface no instante
do evento, trocado por um SEM interface antes do commit, e a referencia devolve o sha256 do
arquivo sem interface. Menor conserto: nenhum nesta tarefa — a tarefa nomeou a fonte e proibiu
troca-la; a decisao e de OP-800.

**A2 — `menor`. Pasta de tarefa renomeada no git desloca o "commit que acrescentou o evento" para
o commit do `git mv`; nao esta na lista de falhas fechadas do comentario da funcao e nao e
fechada.** Apendice B, caso 9: a referencia devolveu `medir.js=74094e22...;tardio.js=a3d9c67a...`,
onde `tardio.js` (sem interface) so entrou no commit do mv. Nao ocorre hoje no acervo:
`git log -M --diff-filter=R --format= --name-status -- research/tarefas | grep -c "eventos/"`
-> 0. Menor conserto: declarar o limite junto dos outros, ou decidir junto com OP-800. Registrado
como OP-801.

**A3 — `menor`. O gatilho e mais largo que o titulo.** A derivacao dispara para todo ultimo
`resultado_entregue` sem fotografia, o que inclui entrega feita DEPOIS de OP-716 com
`outbox/codigo` vazio — o proprio teste `OP-773` constroi a fixture assim. A entrega declara isso
(secao 7) e a instrucao da tarefa pede literalmente a condicao (iii) "o ULTIMO deles nao gravou";
o comentario instalado em `tarefas.js:375-376` e o titulo falam em "cadeia anterior a OP-716",
que e subconjunto. Nao altera a conclusao; menor conserto e de redacao, e cabe na decisao de
OP-800 (a saida (a) de la fecha exatamente este gatilho).

**A4 — `menor`. Falhas fechadas que a entrega declarou como leitura, agora executadas.** Apendice
B, contra o vivo: git ausente do `PATH` (caso 1), evento nao rastreado (2), evento acrescentado
por dois commits (3), commit do evento sem `outbox/codigo` (4), `GIT_DIR` de outro repositorio no
ambiente (5) -> referencia `""` nos cinco. CRLF no disco com `core.autocrlf=true` (6): referencia
com o sha256 do blob em LF (`a3d9c67a...`), disco `375d5c0e...` — nao coincidem, logo sem isencao.
Subdiretorio fica de fora e nome com espaco, `;` e `=` sai codificado (7). Nao e defeito: e a
medicao que faltava, e ela confirma o que a entrega leu. Nao executado por este ator: estouro do
tempo de 30 s; reescrita de historico (squash, rebase, clone raso).

Limite da propria fixture B, declarado: nela `validateDeliveryReady` devolve `DELIVERY_NOT_READY`
antes do portao de codigo (a fixture nao monta a entrega obrigatoria), entao nos casos 6 e 8 o
que foi medido e a REFERENCIA; a consequencia sobre o portao vem de ler `tarefas.js:250`
(`codigoAnterior.get(nome) === sha256(bytes)`), nao de executa-lo ali. O portao executado de
ponta a ponta e o do teste `OP-773`.

## Explicação rival

**Rival 1 — "o teste passa porque qualquer coisa commitada vira isenta, nao porque a referencia e
a do evento".** Excluida por mutacao em copia isolada: trocado `commits[0]` por `"HEAD"` na
chamada de `ls-tree` (um `sed` de uma linha sobre copia do `tarefas.js` vivo), o teste `OP-773`
falha na linha 3192 — a negativa 1b, `.js` novo de commit posterior. O teste distingue "commit do
evento" de "ultimo commit".

**Rival 2 — "T-066 e T-092 so destravam porque a janela evento/commit engoliu `.js` que nunca foi
entregue".** Excluida por A1: os tres blobs ja estavam, identicos, no commit pai.

**Rival 3 — "a isencao nova abre um buraco que o portao nao tinha".** Lendo `tarefas.js:1447`, a
fotografia de OP-571 e tirada do disco no instante da `devolvida`, nao no da entrega; um `.js`
escrito entre a entrega e a devolucao ja entrava naquela referencia antes de T-210. A janela de
OP-800 e da mesma familia de uma que ja existia, nao uma classe nova. Isto e leitura do codigo,
nao medicao — nao foi construida fixture para a rota por `devolvida`.

**Rival 4 — "o teste novo so passa na maquina de quem o escreveu".** Rodado na copia isolada fora
do repositorio e no vivo, com `TEMP` em outro diretorio: mesmo resultado. A suite ja dependia do
binario `git` antes desta tarefa (`grep -n 'spawnSync("git"' research/testes/*.js` ->
frente-cientifica.test.js:253, alem da linha nova 3149), entao a dependencia nao e nova para a
suite; e nova para `tarefas.js`, e a entrega a declara.

## O que não caiu

- o teste falha contra `c5e9933e...` e passa contra `6c7eebfd...`, pela razao declarada;
- as tres negativas recusam, e a negativa 1b detecta a mutacao "HEAD em vez do commit do evento";
- a referencia de T-066 e T-092 contem os tres sha256 pinados e nao contem
  `errata_2026-09-10.js`; as duas pastas nao tem alteracao pendente;
- o censo 32 / 12 / 9 reproduz;
- cinco falhas fechadas que a entrega so tinha lido reproduzem como fechadas;
- `npm test` 381/373/0/8, catraca 28 ancoras, diff restrito aos dois arquivos autorizados;
- a entrega nao afirma mais do que mediu: os limites (janela do commit, gatilho largo, falhas
  fechadas lidas e nao executadas, historico reescrito) estao escritos na secao 7 dela.

Perguntas 9 e 10 do papel. Afirmacoes de ausencia da entrega ("nao chamava subprocesso", "nao tem
`.log.md`", "nao contem `errata_2026-09-10.js`") foram reconferidas por comando, tabela acima. As
exclusoes de `bundle/prova-contexto.md` sao `operacao.test.js` (lido no vivo, por tamanho) e
quatro dependencias estaticas de `tarefas.js` (`lease.js`, `metadata.js`, `montar-contexto.js`,
`papeis.js`); nenhuma mede a mesma coisa por outro caminho. OP-716 e os pareceres de T-194 nao
estao no bundle: `grep -c -i commit` sobre o corpo de OP-716 e de `RC-T-194-r2` -> 0 nos dois,
isto e, nao tratam da fonte git nem da granularidade do commit, e a busca de duplicata de OP-800
nao e desmentida por eles.

Nao medido por este ator: `npm run research:preflight` antes da escrita deste parecer (roda no
fim da rodada); o quorum de nivel 3, que e conferido na `concluida`
(`node research/ferramentas/catraca-normativa.js quorum --id T-210` -> `NAO ATINGIDO` neste
momento, com `critico: AUSENTE` e `integrador: AUSENTE`, como esperado antes dos vereditos).

## Oportunidades

- **OP-800** (ja aberta, do executor): este parecer acrescenta a medicao que ela declara nao
  feita — A1, apendice A — e o caso 8 do apendice B.
- **OP-801** (criada por este ator): pasta renomeada por `git mv`, A2.
- A entrega nao traz `outbox/propostas.md`; nao ha proposta a confirmar.

## Apêndice A — janela.js e saída

Uso: `node janela.js <raiz do projeto>`. So leitura.

```js
// agente-3 / T-210 (revisor-critico). So leitura: readTask, fotografiaDeReferencia, git log/ls-tree/show.
// Mede, para cada tarefa nao terminal cujo ultimo resultado_entregue nao tem fotografia:
//  (a) o commit que acrescentou o evento, e o instante do evento x instante do commit;
//  (b) para cada .js da referencia: ja estava, com o MESMO blob, no commit PAI do commit do evento?
//  (c) mtime do .js no disco x instante do evento;
//  (d) interface no disco.
// Uso: node janela.js <raiz do projeto>
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const { execFileSync } = require("child_process");
const raiz = path.resolve(process.argv[2] || ".");
const { TERMINAL, fotografiaDeReferencia, listTasks, readTask } = require(path.join(raiz, "research", "ferramentas", "tarefas.js"));
const root = path.join(raiz, "research", "tarefas");
const sha = (f) => crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex");
const git = (args) => { try { return execFileSync("git", args, { cwd: raiz, stdio: ["ignore", "pipe", "ignore"] }).toString("utf8").trim(); } catch { return null; } };
const ultimoEntregue = (ev) => [...ev].reverse().find((e) => e.type === "tarefa.transicao" && e.payload.estado_destino === "resultado_entregue");
const temInterface = (fonte) => /\bmodule\.exports\s*=|\bexports\.[A-Za-z_$][\w$]*\s*=/.test(fonte) && /\brequire\.main\s*===\s*module\b/.test(fonte);
let vivas = 0, comJs = 0, semFoto = 0, posOp716 = 0;
const tot = { ref: 0, noPai: 0, soNoCommit: 0, semIfaceIsento: 0, semIfaceIsentoSoNoCommit: 0 };
for (const item of listTasks(root)) {
  const id = item.id || item.metadata?.tarefa_id;
  let t; try { t = readTask(root, id); } catch { continue; }
  if (TERMINAL.has(t.state.status)) continue;
  vivas += 1;
  const dir = path.join(root, id, "outbox", "codigo");
  const js = fs.existsSync(dir) ? fs.readdirSync(dir).filter((n) => n.endsWith(".js")).sort() : [];
  if (!js.length) continue;
  comJs += 1;
  const ult = ultimoEntregue(t.events);
  if (!ult || ult.payload.outbox_codigo_sha256) continue;
  semFoto += 1;
  const relEv = path.relative(raiz, ult.file).split(path.sep).join("/");
  const commit = git(["log", "--diff-filter=A", "--format=%H", "--", relEv]);
  const cData = commit ? git(["show", "-s", "--format=%cI", commit]) : null;
  const ref = fotografiaDeReferencia(t.events, null);
  const pares = new Map(ref.split(";").filter(Boolean).map((p) => [decodeURIComponent(p.slice(0, p.lastIndexOf("="))), p.slice(p.lastIndexOf("=") + 1)]));
  const atrasoS = cData ? Math.round((new Date(cData) - new Date(ult.at)) / 1000) : null;
  console.log(`${id} estado=${t.state.status} evento=${String(ult.seq).padStart(6, "0")} evento_at=${ult.at} commit=${commit ? commit.slice(0, 8) : "?"} commit_em=${cData} atraso_commit_s=${atrasoS}`);
  for (const nome of js) {
    const f = path.join(dir, nome), disco = sha(f), rel = `research/tarefas/${id}/outbox/codigo/${nome}`;
    const naRef = pares.has(nome), isento = pares.get(nome) === disco;
    const blobC = commit ? git(["rev-parse", `${commit}:${rel}`]) : null;
    const blobP = commit ? git(["rev-parse", "--verify", "--quiet", `${commit}~1:${rel}`]) : null;
    const noPai = !!blobP && blobP === blobC;
    const iface = temInterface(fs.readFileSync(f, "utf8"));
    const mt = fs.statSync(f).mtime.toISOString();
    const mtDepois = new Date(mt) > new Date(ult.at);
    if (naRef) { tot.ref += 1; if (noPai) tot.noPai += 1; else tot.soNoCommit += 1; }
    if (isento && !iface) { tot.semIfaceIsento += 1; if (!noPai) tot.semIfaceIsentoSoNoCommit += 1; }
    console.log(`  ${nome} na_referencia=${naRef ? "sim" : "nao"} isento=${isento ? "sim" : "nao"} interface=${iface ? "sim" : "nao"} mesmo_blob_no_pai=${noPai ? "sim" : (blobP ? "outro_blob" : "ausente")} mtime=${mt} mtime_depois_do_evento=${mtDepois ? "sim" : "nao"}`);
  }
}
console.log(`TOTAL nao_terminais=${vivas} com_js=${comJs} ultimo_entregue_sem_fotografia=${semFoto}`);
console.log(`TOTAL js_na_referencia=${tot.ref} mesmo_blob_no_pai=${tot.noPai} so_no_commit_do_evento=${tot.soNoCommit} isentos_sem_interface=${tot.semIfaceIsento} isentos_sem_interface_so_no_commit_do_evento=${tot.semIfaceIsentoSoNoCommit}`);
```

```
T-066 estado=bloqueada evento=000015 evento_at=2026-08-25T15:16:51.077Z commit=75ad5a9b commit_em=2026-08-25T12:17:10-03:00 atraso_commit_s=19
  varredura.js na_referencia=sim isento=sim interface=nao mesmo_blob_no_pai=sim mtime=2026-08-20T22:44:33.923Z mtime_depois_do_evento=nao
T-077 estado=bloqueada evento=000060 evento_at=2026-09-11T22:39:50.308Z commit=6c6e575e commit_em=2026-09-11T19:40:21-03:00 atraso_commit_s=31
  analise.js na_referencia=sim isento=sim interface=sim mesmo_blob_no_pai=sim mtime=2026-09-07T11:51:16.610Z mtime_depois_do_evento=nao
T-092 estado=bloqueada evento=000010 evento_at=2026-08-26T07:31:12.292Z commit=38af91f6 commit_em=2026-08-26T04:32:24-03:00 atraso_commit_s=72
  errata_2026-09-10.js na_referencia=nao isento=nao interface=sim mesmo_blob_no_pai=ausente mtime=2026-09-10T17:42:37.493Z mtime_depois_do_evento=sim
  fracao_por_escala.js na_referencia=sim isento=sim interface=nao mesmo_blob_no_pai=sim mtime=2026-08-26T07:14:31.347Z mtime_depois_do_evento=nao
  patch_divergencia_ap.js na_referencia=sim isento=sim interface=nao mesmo_blob_no_pai=sim mtime=2026-08-26T07:14:49.834Z mtime_depois_do_evento=nao
T-105 estado=bloqueada evento=000014 evento_at=2026-09-07T02:06:27.534Z commit=d13d98d5 commit_em=2026-09-06T23:06:53-03:00 atraso_commit_s=25
  varredura-estados.js na_referencia=sim isento=sim interface=sim mesmo_blob_no_pai=outro_blob mtime=2026-09-07T02:05:55.245Z mtime_depois_do_evento=nao
T-106 estado=bloqueada evento=000007 evento_at=2026-08-25T01:40:09.105Z commit=3f891c89 commit_em=2026-08-24T22:40:58-03:00 atraso_commit_s=49
  replay.js na_referencia=sim isento=sim interface=sim mesmo_blob_no_pai=ausente mtime=2026-08-25T01:29:40.641Z mtime_depois_do_evento=nao
T-112 estado=bloqueada evento=000028 evento_at=2026-09-08T13:19:18.638Z commit=b6c04818 commit_em=2026-09-08T10:19:54-03:00 atraso_commit_s=35
  errata-r2.js na_referencia=sim isento=sim interface=sim mesmo_blob_no_pai=sim mtime=2026-09-07T16:13:13.582Z mtime_depois_do_evento=nao
  errata-r3.js na_referencia=sim isento=sim interface=sim mesmo_blob_no_pai=sim mtime=2026-09-07T20:09:55.470Z mtime_depois_do_evento=nao
  errata-r4.js na_referencia=sim isento=sim interface=sim mesmo_blob_no_pai=ausente mtime=2026-09-08T13:14:07.363Z mtime_depois_do_evento=nao
  invariancia-forma.js na_referencia=sim isento=sim interface=sim mesmo_blob_no_pai=sim mtime=2026-09-07T12:35:24.668Z mtime_depois_do_evento=nao
T-119 estado=executando evento=000007 evento_at=2026-08-27T12:22:17.245Z commit=714556b4 commit_em=2026-08-27T09:22:38-03:00 atraso_commit_s=21
  conferir-premissas-op508.js na_referencia=nao isento=nao interface=nao mesmo_blob_no_pai=ausente mtime=2026-10-02T00:11:12.838Z mtime_depois_do_evento=sim
  varrer-piso-c1.js na_referencia=sim isento=sim interface=nao mesmo_blob_no_pai=ausente mtime=2026-08-27T16:18:32.016Z mtime_depois_do_evento=sim
T-124 estado=bloqueada evento=000010 evento_at=2026-09-07T17:29:39.322Z commit=9988eb3d commit_em=2026-09-07T14:29:45-03:00 atraso_commit_s=6
  medir-p25.js na_referencia=sim isento=sim interface=sim mesmo_blob_no_pai=sim mtime=2026-09-07T17:28:53.260Z mtime_depois_do_evento=nao
  pino-preregistro.js na_referencia=sim isento=sim interface=sim mesmo_blob_no_pai=sim mtime=2026-09-07T17:29:00.146Z mtime_depois_do_evento=nao
T-155 estado=bloqueada evento=000007 evento_at=2026-09-15T15:43:00.470Z commit=828fa76b commit_em=2026-09-15T12:43:37-03:00 atraso_commit_s=37
  indexar-corpus.js na_referencia=sim isento=sim interface=sim mesmo_blob_no_pai=ausente mtime=2026-09-15T15:36:19.422Z mtime_depois_do_evento=nao
  medir-dedup-t155.js na_referencia=sim isento=sim interface=sim mesmo_blob_no_pai=ausente mtime=2026-09-15T15:42:41.529Z mtime_depois_do_evento=nao
TOTAL nao_terminais=32 com_js=12 ultimo_entregue_sem_fotografia=9
TOTAL js_na_referencia=15 mesmo_blob_no_pai=9 so_no_commit_do_evento=6 isentos_sem_interface=4 isentos_sem_interface_so_no_commit_do_evento=1
```

## Apêndice B — fechada.js e saída

Uso: `node fechada.js <raiz do projeto> <pasta de fixture fora do repositorio>`. Importa o
`tarefas.js` vivo e so escreve na pasta de fixture.

```js
// agente-3 / T-210 (revisor-critico). Fixture ISOLADA em <scratch>/agente-3-T-210/fx: exercita
// fotografiaDoCommitDoEvento + validateDeliveryReady do tarefas.js VIVO (so require; nada e escrito
// no repositorio do projeto). Casos que resultado.md secao 7 declara como "leitura, nao execucao".
// Uso: node fechada.js <raiz do projeto> <pasta de fixture>
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const { spawnSync } = require("child_process");
const raizProjeto = path.resolve(process.argv[2]), base = path.resolve(process.argv[3]);
const { fotografiaDoCommitDoEvento, validateDeliveryReady } = require(path.join(raizProjeto, "research", "ferramentas", "tarefas.js"));
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const SEM = "function medir() { return 1; }\nmedir();\n";
let n = 0;
function repo(extra = []) {
  const raiz = path.join(base, `r${++n}`);
  fs.rmSync(raiz, { recursive: true, force: true });
  const dir = path.join(raiz, "tarefas", "T-900");
  fs.mkdirSync(path.join(dir, "eventos"), { recursive: true });
  fs.mkdirSync(path.join(dir, "outbox", "codigo"), { recursive: true });
  const git = (...args) => {
    const r = spawnSync("git", ["-c", "user.name=fixture", "-c", "user.email=fixture@example.invalid", "-c", "commit.gpgsign=false", "-c", "core.hooksPath=.git/sem-ganchos", ...extra, ...args], { cwd: raiz, encoding: "utf8", windowsHide: true });
    if (r.status !== 0) throw new Error(`git ${args.join(" ")}: ${r.stderr}`);
    return r.stdout;
  };
  git("init", "-q");
  const ev = path.join(dir, "eventos", "000003-tarefa-transicao.md");
  const js = path.join(dir, "outbox", "codigo", "medir.js");
  // validateDeliveryReady exige o minimo da entrega; aqui so se mede o portao de codigo, entao
  // chama-se o portao e observa-se SE o erro e CODIGO_SEM_INTERFACE (qualquer outro erro e relatado).
  return { raiz, dir, git, ev, js };
}
const portao = (dir, ref) => { try { validateDeliveryReady(dir, "T-900", { codigoAnterior: ref }); return "passa"; } catch (e) { return e.code || e.message; } };
const linha = (nome, ref, extra = "") => console.log(`${nome}: referencia=${JSON.stringify(ref)}${extra ? " " + extra : ""}`);

// 0. linha de base: evento e .js no mesmo commit -> referencia = sha do disco.
{
  const r = repo(["-c", "core.autocrlf=false"]);
  fs.writeFileSync(r.ev, "evento\n"); fs.writeFileSync(r.js, SEM);
  r.git("add", "-A"); r.git("commit", "-q", "-m", "evento");
  const ref = fotografiaDoCommitDoEvento({ file: r.ev });
  linha("0 base", ref, `esperado=medir.js=${sha(Buffer.from(SEM))} igual=${ref === `medir.js=${sha(Buffer.from(SEM))}`} portao_com_ref=${portao(r.dir, ref)} portao_ref_vazia=${portao(r.dir, "")}`);

  // 1. git ausente do PATH.
  const P = process.env.PATH; process.env.PATH = path.join(base, "vazio");
  const semGit = fotografiaDoCommitDoEvento({ file: r.ev }); process.env.PATH = P;
  linha("1 git ausente do PATH", semGit);

  // 5. GIT_DIR apontando para OUTRO repositorio (definido abaixo, r2) -- medido depois.
  globalThis.__base = r;
}
// 2. evento nao rastreado.
{
  const r = repo(["-c", "core.autocrlf=false"]);
  fs.writeFileSync(r.js, SEM); r.git("add", "-A"); r.git("commit", "-q", "-m", "so codigo");
  fs.writeFileSync(r.ev, "evento\n");
  linha("2 evento nao rastreado", fotografiaDoCommitDoEvento({ file: r.ev }));
  // 5. GIT_DIR de outro repo no ambiente, chamando sobre o repo de base.
  const b = globalThis.__base;
  process.env.GIT_DIR = path.join(r.raiz, ".git");
  const comGitDir = fotografiaDoCommitDoEvento({ file: b.ev });
  delete process.env.GIT_DIR;
  linha("5 GIT_DIR de outro repositorio no ambiente", comGitDir);
}
// 3. evento apagado e acrescentado de novo: dois commits com filtro A.
{
  const r = repo(["-c", "core.autocrlf=false"]);
  fs.writeFileSync(r.ev, "evento\n"); fs.writeFileSync(r.js, SEM);
  r.git("add", "-A"); r.git("commit", "-q", "-m", "evento");
  fs.unlinkSync(r.ev); r.git("add", "-A"); r.git("commit", "-q", "-m", "apaga");
  fs.writeFileSync(r.ev, "evento\n"); r.git("add", "-A"); r.git("commit", "-q", "-m", "repoe");
  linha("3 evento acrescentado por dois commits", fotografiaDoCommitDoEvento({ file: r.ev }));
}
// 4. commit do evento sem outbox/codigo; .js so no disco.
{
  const r = repo(["-c", "core.autocrlf=false"]);
  fs.writeFileSync(r.ev, "evento\n"); r.git("add", "-A"); r.git("commit", "-q", "-m", "evento");
  fs.writeFileSync(r.js, SEM);
  const ref = fotografiaDoCommitDoEvento({ file: r.ev });
  linha("4 commit do evento sem outbox/codigo", ref, `portao=${portao(r.dir, ref)}`);
}
// 6. CRLF no disco, autocrlf=true: blob em LF, disco em CRLF.
{
  const r = repo(["-c", "core.autocrlf=true"]);
  const crlf = SEM.replace(/\n/g, "\r\n");
  fs.writeFileSync(r.ev, "evento\n"); fs.writeFileSync(r.js, crlf);
  r.git("add", "-A"); r.git("commit", "-q", "-m", "evento");
  const ref = fotografiaDoCommitDoEvento({ file: r.ev });
  linha("6 CRLF no disco com autocrlf=true", ref, `sha_disco=${sha(Buffer.from(crlf)).slice(0, 12)} sha_LF=${sha(Buffer.from(SEM)).slice(0, 12)} portao=${portao(r.dir, ref)}`);
}
// 7. subdiretorio e nome com ';' '=' e espaco.
{
  const r = repo(["-c", "core.autocrlf=false"]);
  fs.mkdirSync(path.join(r.dir, "outbox", "codigo", "sub"));
  fs.writeFileSync(path.join(r.dir, "outbox", "codigo", "sub", "fundo.js"), SEM);
  const raro = path.join(r.dir, "outbox", "codigo", "a b;c=d.js");
  fs.writeFileSync(raro, SEM); fs.writeFileSync(r.ev, "evento\n"); fs.writeFileSync(r.js, SEM);
  r.git("add", "-A"); r.git("commit", "-q", "-m", "evento");
  const ref = fotografiaDoCommitDoEvento({ file: r.ev });
  linha("7 subdiretorio e nome raro", ref, `portao=${portao(r.dir, ref)}`);
}
// 8. janela de OP-800: .js REESCRITO depois do evento e antes do commit.
{
  const r = repo(["-c", "core.autocrlf=false"]);
  fs.writeFileSync(r.js, "module.exports = { medir: () => 1 };\nif (require.main === module) module.exports.medir();\n");
  fs.writeFileSync(r.ev, "evento\n");            // instante do evento: .js COM interface
  fs.writeFileSync(r.js, SEM);                     // depois do evento: trocado por um SEM interface
  r.git("add", "-A"); r.git("commit", "-q", "-m", "evento");
  const ref = fotografiaDoCommitDoEvento({ file: r.ev });
  linha("8 .js trocado entre o evento e o commit", ref, `portao=${portao(r.dir, ref)}`);
}
// 9. pasta da tarefa RENOMEADA (git mv) depois do evento, com .js novo sem interface no commit do mv.
{
  const r = repo(["-c", "core.autocrlf=false"]);
  fs.writeFileSync(r.ev, "evento\n"); fs.writeFileSync(r.js, "module.exports = {};\nif (require.main === module) {}\n");
  r.git("add", "-A"); r.git("commit", "-q", "-m", "evento");
  const novoDir = path.join(r.raiz, "tarefas", "T-901");
  r.git("mv", "tarefas/T-900", "tarefas/T-901");
  fs.writeFileSync(path.join(novoDir, "outbox", "codigo", "tardio.js"), SEM);
  r.git("add", "-A"); r.git("commit", "-q", "-m", "renomeia e acrescenta");
  const ref = fotografiaDoCommitDoEvento({ file: path.join(novoDir, "eventos", "000003-tarefa-transicao.md") });
  linha("9 pasta renomeada com .js tardio no commit do mv", ref);
}
```

```
0 base: referencia="medir.js=a3d9c67a7835d26731ff0d3416cb4621d3fec6044f766085e1441e8b2ce4781d" esperado=medir.js=a3d9c67a7835d26731ff0d3416cb4621d3fec6044f766085e1441e8b2ce4781d igual=true portao_com_ref=DELIVERY_NOT_READY portao_ref_vazia=DELIVERY_NOT_READY
1 git ausente do PATH: referencia=""
2 evento nao rastreado: referencia=""
5 GIT_DIR de outro repositorio no ambiente: referencia=""
3 evento acrescentado por dois commits: referencia=""
4 commit do evento sem outbox/codigo: referencia="" portao=DELIVERY_NOT_READY
6 CRLF no disco com autocrlf=true: referencia="medir.js=a3d9c67a7835d26731ff0d3416cb4621d3fec6044f766085e1441e8b2ce4781d" sha_disco=375d5c0ecc10 sha_LF=a3d9c67a7835 portao=DELIVERY_NOT_READY
7 subdiretorio e nome raro: referencia="a%20b%3Bc%3Dd.js=a3d9c67a7835d26731ff0d3416cb4621d3fec6044f766085e1441e8b2ce4781d;medir.js=a3d9c67a7835d26731ff0d3416cb4621d3fec6044f766085e1441e8b2ce4781d" portao=DELIVERY_NOT_READY
8 .js trocado entre o evento e o commit: referencia="medir.js=a3d9c67a7835d26731ff0d3416cb4621d3fec6044f766085e1441e8b2ce4781d" portao=DELIVERY_NOT_READY
9 pasta renomeada com .js tardio no commit do mv: referencia="medir.js=74094e22d4b9c60e1f09072c5e9d23fc0d06144c7a93588fcd40284777bbf02c;tardio.js=a3d9c67a7835d26731ff0d3416cb4621d3fec6044f766085e1441e8b2ce4781d"
```
