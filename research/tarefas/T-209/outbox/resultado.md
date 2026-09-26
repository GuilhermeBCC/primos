---
id: T-209-resultado
tipo_documento: investigacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-209
ator: agente-4
criado_em: 2026-09-26
atualizado_em: 2026-09-26
---

# T-209 — resultado: deltas de T-208 e de T-202 R2 instalados no `despertar.js` vivo, com teste e DESPERTAR.md secao 2

**Estado de execucao: `passou`**, no sentido estrito: o teste de lease-abertura instalado em
`research/testes/frente-cientifica.test.js` falha contra o `despertar.js` de antes e passa contra o
vivo de depois; `propriedade-dominio.js` de T-202 sai com 0/0/0 contra o vivo; `npm test` e
`npm run research:preflight` passam. Nao e claim cientifico e nao promove nada. Os deltas instalados
sao os ja revisados em outbox (T-208 e T-202 concluidas); o julgamento desta instalacao e do
`revisor-critico` e do `revisor-integrador`, nao deste executor.

Arquivo de teste escolhido: `research/testes/frente-cientifica.test.js` (o helper `entregar` foi
trazido para dentro do bloco, com sufixo `T208`, entao `operacao.test.js` nao foi necessario).

## 1. Etapa 0 — base

| arquivo | sha256 antes (`sha256sum`) | sha256 depois (`sha256sum`) |
|---|---|---|
| research/ferramentas/despertar.js | 62cbd246e9f7020e277a2f58431700654043123f08b73424dc66eb8d65142b39 | fd6d43d63721300d3f6b76fc1806349fb749f2c39fc49028419687b8c6669808 |
| research/testes/frente-cientifica.test.js | fcdd6dccf25d71846bb37c135e6619c32f33f8b6795d6b8f00f858c14d5c4479 | 5f3df355a857b6a34a2e7e8b44195973d34a89703d96c5f72bb048f8f4bbf1c1 |
| research/governanca/DESPERTAR.md | 0b6b3cece5028caeb3893e9acec25a888e28956ccb7741b41d81342d2019da4a | bd70cdf3067095cd3fbf0a432604626372540ce1e461aa0d74f057ae1dab0454 |
| research/governanca/DESPERTAR.log.md | (nao medido antes; `git diff` mostra so a linha 34 acrescentada) | 55f728a096885c050c7e0cbdf42bc8519478e2104ed03b80ded953e8e8c193ac |

O sha de base de `despertar.js` bate com o medido pelo planejador-g1; `git log -1 --format=%h --
research/ferramentas/despertar.js` = `512d785c`; `git status --short` vazio nos tres arquivos antes
da escrita. Nenhum dos dois blocos estava no vivo: `diff vivo T-208/outbox/codigo/despertar.js` =
`1799a1800,1819`; `diff vivo T-202/outbox/codigo/despertar.js` = `571c571,573` e `580c582`.

## 2. Antes (defeito reproduzido contra o vivo)

- `node --test research/tarefas/T-208/outbox/codigo/lease-abertura.test.js` → exit 1; `tests 1,
  pass 0, fail 1`; `AssertionError: a visita aberta por X tem de ter pasta de lease de veredito`.
- `node research/tarefas/T-202/outbox/codigo/propriedade-dominio.js` → exit 1; `pais 200000,
  gerados 193679, nulos 6321, violacoes_a 85968, violacoes_b 85968, violacoes_c 0`.
- `npm test` → exit 0; `tests 379, pass 371, fail 0, skipped 8`.
- `npm run research:preflight` → exit 0; `[RESEARCH] PASSOU: 6802 documentos, 6802 IDs`.

## 3. Delta aplicado

Diff integral na secao 6 (`git diff -- <os 4 arquivos>`; 6 hunks por `grep -n "^@@"`).
Em `despertar.js`, tres hunks e nada mais (`git diff --stat`: 24 insercoes, 2 remocoes):

- `@@ -568,7 +568,9 @@` e `@@ -577,7 +579,7 @@` — guarda de dominio de pai em `nomearSubator`
  (vivo linhas 571-573) e comentario (linha 582): o residual R2 de T-202;
- `@@ -1797,6 +1799,26 @@` — o bloco de T-208 logo depois de `if (r.claimLease) ...` no `--reservar`
  (vivo linhas 1802-1821).

Conferencia de que nao entrou linha fora dos hunks: `diff T-208/outbox/codigo/despertar.js vivo`
lista so `571c571,573` e `580c582` (o delta de T-202), e `diff T-202/outbox/codigo/despertar.js vivo`
lista so `1801a1802,1821` (o delta de T-208). Nenhuma outbox foi copiada inteira.

`frente-cientifica.test.js`: um hunk no fim (`@@ -405,3 +405,68 @@`), com o `test(...)` de T-208 e
seus helpers, sem `usar-copia.js` e sem `T208_USE_COPY`. `DESPERTAR.md`: um hunk (`@@ -103,6
+103,11 @@`) com o paragrafo de `research/tarefas/T-208/outbox/resultado.md` secao 7, verbatim sem o
marcador de citacao, depois do paragrafo "Reservar nesses dois degraus cria uma **lease de
veredito**". `DESPERTAR.log.md`: entrada 34 por `historico.js registrar`. Os campos
`atualizado_em` dos cabecalhos nao foram tocados, para manter o diff dentro do escopo declarado.
`despertar.js` e `frente-cientifica.test.js` nao tem `.log.md` companheiro (`ls
research/ferramentas | grep -i despertar` e `ls research/testes | grep -i frente` so listam o
proprio arquivo); nenhum foi criado.

## 4. Depois (contra o vivo)

- teste instalado: `node --test --test-name-pattern="T-208" research/testes/frente-cientifica.test.js`
  → exit 0; `tests 1, pass 1, fail 0`. O mesmo comando com o `despertar.js` de antes compilado no
  lugar do vivo (hook `--require` no scratchpad) → exit 1; `pass 0, fail 1`.
- `node --test research/tarefas/T-208/outbox/codigo/lease-abertura.test.js` (sem usar-copia) →
  exit 0; `tests 1, pass 1, fail 0`.
- `node research/tarefas/T-202/outbox/codigo/propriedade-dominio.js` → exit 0; `gerados 107711,
  nulos 92289, violacoes_a 0, violacoes_b 0, violacoes_c 0`.
- `npm test` → exit 0; `tests 380, pass 372, fail 0, skipped 8` (um teste a mais: o de T-208).
- `npm run research:preflight` → exit 0; `[RESEARCH] PASSOU: 6802 documentos, 6802 IDs`
  (medido antes de esta outbox e desta pasta receberem os arquivos finais; a reconferir na entrega).

## 5. O que continua descoberto

- A abertura manual de `em_revisao` por `tarefas.js transition`, sem `despertar`, **continua sem
  lease de veredito** (OP-788); o paragrafo instalado em DESPERTAR.md diz isso.
- A janela entre `transitionTask` e `acquireLease` no `--reservar` continua nao atomica (OP-790);
  quando a aquisicao perde, a ordem sai sem token e o motivo vai para `recusadas`.
- Visitas de `em_revisao` mais longas que `VEREDITO_TTL_MS` (OP-787) nao foram tratadas.
- `contrato-nomes.js` de T-202 nao foi usado como evidencia: ele compila a copia da outbox.

## 6. Diff aplicado (`git diff -- research/ferramentas/despertar.js research/testes/frente-cientifica.test.js research/governanca/DESPERTAR.md research/governanca/DESPERTAR.log.md`)

A tarefa pedia este diff em `outbox/tabelas/instalacao-diff.txt`, mas a outbox congelada do bundle (papel `zelador`) autoriza so `resultado.md` (`montar-contexto.js validate-outbox --path tabelas/instalacao-diff.txt` → `OUTBOX_DENIED`). O diff vai aqui, integral; as saidas brutas de antes/depois ficaram no scratchpad da rodada e se regeneram pelos comandos das secoes 2 e 4.

```diff
diff --git a/research/ferramentas/despertar.js b/research/ferramentas/despertar.js
index c28e06d5..9621a92f 100644
--- a/research/ferramentas/despertar.js
+++ b/research/ferramentas/despertar.js
@@ -568,7 +568,9 @@ function subatoresConhecidos(root) {
 // sempre pode cunhar um juiz novo tem tentativas infinitas de julgamento, e ai a separacao
 // vira enfeite — entao um subator emparedado nao recebe nome nenhum, recebe 5.5.
 function nomearSubator(root, pai) {
-  if (!pai || pai.startsWith("sub-")) return null;
+  // O dominio do alocador e o mesmo dominio de pais que a guarda consegue reconhecer.
+  // Nomes fora dele nao sao identidades serviveis em --tarefa.
+  if (typeof pai !== "string" || !/^[a-z0-9][a-z0-9-]*$/i.test(pai) || /^sub(?:-|$)/i.test(pai)) return null;
   const usados = subatoresConhecidos(root);
   for (let i = 0; ; i += 1) {
     const nome = `sub-${pai}-${sufixoDeIndice(i)}`;
@@ -577,7 +579,7 @@ function nomearSubator(root, pai) {
 }
 
 // T-202 (OP-767): a forma exata do nome que `nomearSubator` cunha — `sub-<pai>-<sufixo>`, com
-// pai nao vazio que nao comeca por `sub-` (profundidade 1) e sufixo bijetivo de letras
+// pai em [a-z0-9][a-z0-9-]* que nao e `sub` nem comeca por `sub-` (profundidade 1) e sufixo bijetivo de letras
 // (`sufixoDeIndice`). A guarda de `--tarefa` de `despertar()` testava `^sub-agente-` e recusava
 // todo subator de pai que nao se chama `agente-*`: medido em T-188, a escalada de
 // `codex-ator-d` alocou `sub-codex-ator-d-a` e o despertar vinculado dele foi recusado antes de
@@ -1797,6 +1799,26 @@ async function despertar(options = {}) {
       });
       ordem.estado_atual = r.state.status;
       if (r.claimLease) ordem.lease_token = r.claimLease.token;
+      // T-208 (OP-624, OP-685, OP-777): a aresta resultado_entregue -> em_revisao abre uma visita
+      // de veredito, e ate aqui nenhuma lease nascia nela -- o bloco acima so cunha quando a
+      // ordem JA chega em estado de veredito, entao quem despertava depois recebia a marca e a
+      // ordem de merito da visita que outro ator abriu. A lease nasce agora com quem abriu,
+      // no endereco da visita nova (estado + updatedAt do evento que a abriu).
+      if (ESTADOS_DE_VEREDITO.has(r.state.status) && ordem.tipo_ordem !== "escalada_esgotamento") {
+        try {
+          const lease = await acquireLease(diretorioLeaseVeredito(path.resolve(PROJECT_ROOT, root, ordem.tarefa), r.state.status, r.state.updatedAt), {
+            owner: ator,
+            waitMs: 0,
+            ttlMs: options.ttlMs || VEREDITO_TTL_MS,
+          });
+          ordem.lease_veredito_token = lease.token;
+          ordem.lease_veredito_expira_em = lease.expiresAt;
+        } catch (e) {
+          // A transicao ja aconteceu e nao se desfaz; a ordem sai sem token e diz por que.
+          // Quem segura a marca e outro ator, e a porta de tarefas.js exige o token dele.
+          recusadas.push({ id: ordem.tarefa, motivo: `marca de veredito da visita aberta recusada (${e.code || "ERRO_NA_LEASE_DE_VEREDITO"}): ${e.message}` });
+        }
+      }
       break;
     } catch (e) {
       const codigo = e.code || "ERRO_NA_TRANSICAO";
diff --git a/research/governanca/DESPERTAR.log.md b/research/governanca/DESPERTAR.log.md
index b01dae23..160dacc6 100644
--- a/research/governanca/DESPERTAR.log.md
+++ b/research/governanca/DESPERTAR.log.md
@@ -49,3 +49,4 @@ Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`
 | 31 | 2026-09-08 | dono | ordem direta do dono, 2026-09-08, emenda 2 de DEC-008 (entrada 3) | correcao | A excecao da secao 4 dizia etapa elegivel da tarefa declarada; passa a dizer da frente declarada, tarefa e lab, pelo mesmo motivo registrado em FLUXO.log.md entrada 16 | fbe263e42220 |
 | 32 | 2026-09-08 | dono | ordem direta do dono, 2026-09-08, emenda 1 de DEC-008 (entrada 3) apos revisor separado | extensao | A secao 5.6 dizia que --tarefa e exclusivo de subator e serve a esgotamento por separacao; ganha nota de que a tarefa de preparacao do piloto, nomeada no historico de DEC-008, recebe subatores vinculados por ordem do dono sem esperar esgotamento, so ela, com as guardas iguais. Sem a nota o ator que le so DESPERTAR.md nao teria como saber | fa277d3bdabb |
 | 33 | 2026-09-09 | dono | ordem direta do dono, 2026-09-09, entrada 6 de DEC-008 | correcao | A nota da secao 5.6 passa a cobrir as tarefas nomeadas na secao 5 de DEC-008, hoje T-174 e T-175, em vez de so a de preparacao | 0b6b3cece502 |
+| 34 | 2026-09-25 | zelador | T-209 (instala T-208; OP-624, OP-792) | extensao | a secao 2 descrevia so a lease de veredito cunhada quando a ordem ja chega em estado de veredito; com o bloco de T-208 instalado no despertar.js vivo por T-209, a visita de em_revisao aberta pelo proprio --reservar passa a nascer com lease de quem a abriu, e o contrato precisava dizer isso e declarar que a abertura manual por tarefas.js transition continua sem marca (OP-788). Paragrafo verbatim de research/tarefas/T-208/outbox/resultado.md secao 7 | bd70cdf30670 |
diff --git a/research/governanca/DESPERTAR.md b/research/governanca/DESPERTAR.md
index b5e14bf8..55ebbfd2 100644
--- a/research/governanca/DESPERTAR.md
+++ b/research/governanca/DESPERTAR.md
@@ -103,6 +103,11 @@ a transição que fecha o degrau exige `--verdict-token <lease_veredito_token>`
 `--ator` da ordem; isso impede um terceiro ator de consumir a rodada reservada. Sem lease
 ativa, a transição direta continua legal, preservando tarefas anteriores a esse controle.
 
+A visita de `em_revisao` que o proprio `--reservar` abre — a aresta `resultado_entregue →
+em_revisao` — nasce com a lease em nome de quem a abriu, e o token vem na mesma ordem: quem
+desperta depois encontra a marca viva e segue para a proxima tarefa. Abrir `em_revisao` por
+`tarefas.js transition`, sem `despertar`, continua sem marca (T-208).
+
 Isso não é zelo abstrato. Em 14/ago três agendas dispararam no mesmo instante e a `T-033`
 foi de `resultado_entregue` a `concluida` em **2,917 segundos**, com três atores distintos
 e nenhum trabalho entre eles: cada `--reservar` avançou um degrau. Quando a tarefa fechou,
diff --git a/research/testes/frente-cientifica.test.js b/research/testes/frente-cientifica.test.js
index 19c8bf50..9a08c2e7 100644
--- a/research/testes/frente-cientifica.test.js
+++ b/research/testes/frente-cientifica.test.js
@@ -405,3 +405,68 @@ test("T-202 S2: --tarefa continua recusado para ator comum e para nome que nomea
     assert.equal(r.ordem && r.ordem.tarefa, "T-9202", `'${ator}' e forma de subator e chega a selecao`);
   }
 });
+
+// T-208 (OP-624, OP-685, OP-777), instalado por T-209: par assimetrico de OP-685. X abre
+// em_revisao por `despertar --reservar` (aresta resultado_entregue -> em_revisao); Y desperta
+// com --reservar durante a visita. Bloco de research/tarefas/T-208/outbox/codigo/lease-abertura.test.js,
+// sem usar-copia.js: roda contra o despertar.js vivo. Os helpers levam sufixo T208 porque este
+// arquivo ja tem um `escreverParecer` com outra assinatura.
+const crypto = require("node:crypto");
+const { readTask: readTaskT208, diretorioLeaseVeredito } = require("../ferramentas/tarefas.js");
+const { readLease } = require("../ferramentas/lease.js");
+
+const sha256T208 = (b) => crypto.createHash("sha256").update(b).digest("hex");
+
+async function entregarT208(root, id, titulo, ator) {
+  await createTask(root, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id, title: titulo, role: "agente-cientifico", objective: "medir", instructions: "medir e entregar" });
+  const dir = path.join(root, id), bundle = path.join(dir, "bundle");
+  await transitionTask(root, id, "contexto_pendente");
+  await transitionTask(root, id, "montando_contexto", { ator });
+  const contexto = "---\nid: b:ctx\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\n---\n\n# Contexto\n";
+  fs.writeFileSync(path.join(bundle, "contexto.md"), contexto);
+  fs.writeFileSync(path.join(bundle, "manifesto.md"), `---\nid: b:man\ntipo_documento: operacao.manifesto_contexto\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_id: ${id}\n---\n`);
+  fs.copyFileSync(path.join(dir, "tarefa.md"), path.join(bundle, "tarefa.md"));
+  fs.writeFileSync(path.join(bundle, "prova-contexto.md"), `---\nid: b:prova\ntipo_documento: avaliacao.auditoria\nestado_documental: final\nautoria: Guilherme Farias Lima\ntarefa_sha256: ${sha256T208(fs.readFileSync(path.join(dir, "tarefa.md")))}\ncontexto_sha256: ${sha256T208(Buffer.from(contexto))}\n---\n`);
+  fs.mkdirSync(path.join(bundle, "outbox"), { recursive: true });
+  fs.writeFileSync(path.join(bundle, "outbox", "MANIFESTO.md"), "---\nid: b:out\ntipo_documento: operacao.manifesto_contexto\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Outbox\n\n- resultado.md\n");
+  fs.writeFileSync(path.join(dir, "outbox", "resultado.md"), "resultado");
+  await transitionTask(root, id, "contexto_pronto", { ator });
+  const c = await transitionTask(root, id, "reivindicada", { claimTtlMs: 600_000, ator });
+  await transitionTask(root, id, "executando", { claimToken: c.claimLease.token });
+  await transitionTask(root, id, "resultado_entregue", { claimToken: c.claimLease.token, ator });
+}
+
+function escreverParecerT208(raiz, alvo, ator) {
+  const destino = path.join(raiz, "revisoes");
+  fs.mkdirSync(destino, { recursive: true });
+  fs.writeFileSync(path.join(destino, `RC-${alvo}-menor.md`), `---\nid: RC-${alvo}\ntipo_documento: avaliacao.revisao_critica\nestado_documental: ativo\nautoria: Guilherme Farias Lima\nalvo_entidade: ${alvo}\nseveridade: menor\nestado: aberta\natualizado_em: ${new Date().toISOString()}\nator: ${ator}\n---\n\n# Parecer de teste\n\n## Achados\nA verificacao do artefato desta fixture sustenta o julgamento no escopo do teste.\n`);
+}
+
+test("T-208: a visita de em_revisao aberta por despertar --reservar nasce com lease de quem a abriu", async (t) => {
+  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "t208-"));
+  t.after(() => fs.rmSync(raiz, { recursive: true, force: true }));
+  const root = path.join(raiz, "tarefas");
+  await entregarT208(root, "T-880", "entrega esperando merito", "executor-880");
+
+  const x = await despertar({ root, ator: "critico-x", reservar: true });
+  assert.equal(x.ordem.tarefa, "T-880");
+  assert.equal(readTaskT208(root, "T-880").state.status, "em_revisao", "X abriu a visita de em_revisao");
+  const estado = readTaskT208(root, "T-880").state;
+  const dir = diretorioLeaseVeredito(path.join(root, "T-880"), estado.status, estado.updatedAt);
+  const lease = readLease(dir);
+  assert.ok(lease, `a visita aberta por X tem de ter pasta de lease de veredito (${path.basename(dir)})`);
+  assert.equal(lease.owner, "critico-x", "a lease da visita e de quem a abriu");
+  assert.equal(x.ordem.lease_veredito_token, lease.token, "o token vem na ordem de X");
+
+  const y = await despertar({ root, ator: "critico-y", reservar: true });
+  assert.ok(!(y.ordem && y.ordem.tarefa === "T-880"), "Y nao recebe ordem de merito da visita aberta por X");
+  assert.equal(readLease(dir).owner, "critico-x", "a lease continua com X depois do despertar de Y");
+
+  escreverParecerT208(raiz, "T-880", "critico-x");
+  await assert.rejects(
+    transitionTask(root, "T-880", "em_conformidade", { ator: "critico-y", reason: "tentativa de Y" }),
+    (e) => e.code === "VERDICT_LEASE_REQUIRED" && /critico-x/.test(e.message),
+  );
+  await transitionTask(root, "T-880", "em_conformidade", { ator: "critico-x", reason: "merito julgado", verdictToken: x.ordem.lease_veredito_token });
+  assert.equal(readTaskT208(root, "T-880").state.status, "em_conformidade");
+});
```
