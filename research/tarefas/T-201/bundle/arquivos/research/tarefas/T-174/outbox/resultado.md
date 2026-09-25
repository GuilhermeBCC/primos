---
id: resultado:T-174
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
ator: agente-3
tarefa_id: T-174
---

# T-174 — resultado

## 1. Classificação

`passou`. A execução satisfaz o critério pré-registrado (itens 1–7 do `criterio_de_morte`
medidos abaixo). `passou` significa apenas isso — não é hipótese provada nem claim
confirmado, e quem julga o mérito é o `revisor-critico` numa ronda distinta.

Rigor: R2 — comportamento verificado por teste automatizado com fixture isolada e por
comparação estrutural direta contra o código anterior (commit-base), não apenas por
inspeção. Não chega a R3/R4 porque não há medição em produção (o piloto ainda não foi
admitido: `research/governanca/piloto-frente-admitida.md` não existe).

## 2. Objetivo e o que foi feito

Implementar o item 1 da §2 de `DEC-008-piloto-de-frente-cientifica.md` em
`research/ferramentas/despertar.js`: servir a etapa elegível da frente admitida antes de
todas as faixas da escada (inclusive a zeladoria), sem contador de vez, sem alternância e
sem estado persistido fora do diretório da tarefa da frente.

Três funções novas e um ponto de chamada em `selecionar`:

- `frenteAdmitida(root)` — lê `research/governanca/piloto-frente-admitida.md` (E1). Ausência
  do arquivo: sem frente, sem aviso. Arquivo ilegível: sem frente, com `console.error`.
  `tarefa` ausente/mal-formada no front matter: sem frente, silencioso (o chamador confere
  existência na raiz contra o inventário que já tem em mãos);
- `registrarPiloto(dir, registro)` — anexa uma linha a `<pasta da tarefa da frente>/piloto.jsonl`
  com `ator`, `estado`, `papel` e `hora`, só quando uma ordem É de fato servida à frente (E2
  bullet 4);
- `servirEtapaDaFrente(root, ator, frente, tarefaFrente, recusadas, options)` — o dispatcher.
  Três ramos: **terminal** (serve o lab ao `diretor`, mesmo com outras tarefas vivas no lab);
  **`bloqueada`** (reaproveita `bloqueadasElegiveis`/`servirBloqueada`, causa caída ou viva, com
  a guarda que recusa o ator que produziu o bloqueio); **qualquer estado do array
  `PRIORIDADE`** (chamada recursiva a `selecionar` com `tarefa` fixo — reaproveita a mesma
  filtragem de separação/lease/esgotamento/congelamento que o modo vinculado de subator já
  usa, sem duplicar guarda nenhuma). Sem etapa elegível: `registrarRecusa` no diretório da
  tarefa da frente e devolve `null`, e o chamador segue para a escada atual sem alteração;
- em `selecionar`, um bloco de 9 linhas logo depois do guard `tarefaAlvo && !todas.length`,
  antes do bloco de zeladoria: se `!tarefaAlvo` e há frente com tarefa existente em `todas`,
  tenta servi-la primeiro.

## 3. Diff completo

Commit-base: `31a9b3fc` (2026-09-15), a última versão de `despertar.js` anterior a esta
tarefa — conferido com
`git show 31a9b3fc:research/ferramentas/despertar.js | grep -c frenteAdmitida` = 0.

**Base única desde a reentrega de 2026-09-23.** A versão anterior deste resultado e o
`COMMIT_BASE` do arquivo de teste usavam também `c6a45914`, que **não** é base limpa:
`git diff 31a9b3fc c6a45914 -- research/ferramentas/despertar.js` devolve exatamente uma linha
trocada, o import com `TERMINAL` desta tarefa, varrido pelo autocommit de 2026-09-17 20:42
(`OP-657`). Hoje `31a9b3fc` é a única base citada, aqui, no teste (`COMMIT_BASE = "31a9b3fc"`)
e no script dos dois lados (§6). O diff abaixo continua sendo o de
`git diff 31a9b3fc -- research/ferramentas/despertar.js` (índice `0f3de4ae..2ac23993`,
reconferido em 2026-09-23: `git hash-object research/ferramentas/despertar.js` começa por
`2ac23993`); a reentrega não tocou em `despertar.js`.

```diff
diff --git a/research/ferramentas/despertar.js b/research/ferramentas/despertar.js
index 0f3de4ae..2ac23993 100644
--- a/research/ferramentas/despertar.js
+++ b/research/ferramentas/despertar.js
@@ -21,7 +21,7 @@
 const fs = require("node:fs");
 const path = require("node:path");
 const { spawnSync } = require("node:child_process");
-const { ESTADOS_DE_VEREDITO, MONTAGEM_TTL_MS, PRIORIDADE_PADRAO, diretorioLeaseVeredito, estadoDaOportunidade, listTasks, oportunidadeDoUltimoBloqueio, readEvents, readTask, transitionTask } = require("./tarefas");
+const { ESTADOS_DE_VEREDITO, MONTAGEM_TTL_MS, PRIORIDADE_PADRAO, TERMINAL, diretorioLeaseVeredito, estadoDaOportunidade, listTasks, oportunidadeDoUltimoBloqueio, readEvents, readTask, transitionTask } = require("./tarefas");
 const { bloqueios: pareceresBloqueantesPorAlvo, pareceresEm } = require("./revisao-critica");
 // Z-045: `parseMarkdownFile` le o `ator` do parecer, para a ordem dizer quem o escreveu.
 const { parseMarkdownFile } = require("./metadata");
@@ -601,6 +601,48 @@ function ultimoBloqueio(tarefasRoot, tarefaId) {
     && evento.payload?.estado_destino === "bloqueada") || null;
 }
 
+// DEC-008 §2 item 2 / T-174 E1: onde a frente e declarada. Formato minimo que o seletor le --
+// front matter com `tarefa: T-NNN` e `lab: LAB-...`, mais campos livres que o seletor ignora
+// (pergunta, evidencia, atores elegiveis: sao para leitura humana, nao para a maquina de
+// selecao). Resolvido contra `root` pela MESMA convencao de `congelamentoPesquisaAtivo` logo
+// abaixo -- subindo de `research/tarefas` para `research/` -- para que um root de teste isole
+// a fixture sem tocar `research/governanca/` viva. So o dono escreve este arquivo (governanca
+// protegida); esta funcao nunca cria nem edita, so le.
+//
+// Ausencia do arquivo e o comportamento anterior: nenhuma frente, nenhum aviso -- e o caso
+// comum enquanto o piloto nao roda. Arquivo ILEGIVEL (front matter malformado, encoding
+// quebrado) tambem vira "sem frente", mas com aviso em `console.error`: diferente da
+// ausencia, um arquivo presente e quebrado e um erro de quem escreveu (so o dono), e
+// silencia-lo esconderia esse erro do proximo `despertar`. Tarefa ausente ou mal-formada no
+// front matter cai no mesmo "sem frente" silencioso -- o chamador confere existencia na raiz
+// contra o inventario que ja tem em maos.
+function frenteAdmitida(root) {
+  const arquivo = path.join(path.dirname(path.resolve(PROJECT_ROOT, root)), "governanca", "piloto-frente-admitida.md");
+  if (!fs.existsSync(arquivo)) return null;
+  let metadata;
+  try {
+    ({ metadata } = parseMarkdownFile(arquivo));
+  } catch (erro) {
+    console.error(`[DESPERTAR] piloto-frente-admitida.md ilegivel, seguindo sem frente: ${erro.message}`);
+    return null;
+  }
+  const tarefa = String(metadata?.tarefa || "").trim();
+  if (!/^T-\d+$/.test(tarefa)) return null;
+  const lab = metadata?.lab ? String(metadata.lab).trim() : null;
+  return { tarefa, lab };
+}
+
+// E2 bullet 4 (T-174): rastro exato de rondas servidas a frente, para o DEC-008 §2 item 3 nao
+// depender so da heuristica de `contar-rondas.js`. Vive DENTRO do diretorio da tarefa da
+// frente -- nunca um arquivo fora dele, que e a restricao "nada de estado global" do item 1 e
+// do criterio de morte 7 desta tarefa.
+function registrarPiloto(dir, registro) {
+  try {
+    fs.mkdirSync(dir, { recursive: true });
+    fs.appendFileSync(path.join(dir, "piloto.jsonl"), `${JSON.stringify({ ...registro, hora: new Date().toISOString() })}\n`, "utf8");
+  } catch { /* telemetria: nunca deve impedir a ordem de sair */ }
+}
+
 function congelamentoPesquisaAtivo(tarefasRoot) {
   const base = path.join(path.dirname(path.resolve(PROJECT_ROOT, tarefasRoot)), "oportunidades");
   if (!fs.existsSync(base)) return false;
@@ -809,6 +851,85 @@ function servirBloqueada(root, ator, recusadas, { tarefa: b, causa, freio = null
   };
 }
 
+// DEC-008 §2 item 1 / T-174 E2: a etapa elegivel da frente, servida antes de TODAS as faixas.
+// Devolve `null` quando a frente nao tem etapa elegivel para este ator -- e ai o chamador
+// registra a recusa e segue para a escada atual, sem nenhuma alteracao nela (nem nesta
+// funcao nem em `selecionar`: nao ha contador de vez nem alternancia, so a mesma regra
+// aplicada de novo a cada despertar).
+//
+// Nao ha ramo proprio para os nove estados do array `PRIORIDADE`: a chamada recursiva a
+// `selecionar` com `tarefa` fixo reaproveita a MESMA filtragem que o modo vinculado de
+// subator ja faz -- separacao, lease, esgotamento, congelamento, parecer ja escrito --, sem
+// duplicar nenhuma guarda. Bloqueio e terminal ganham ramo proprio porque o modo vinculado
+// devolve `ordem: null` para os dois, pelo comentario que fica logo antes do bloco
+// `if (tarefaAlvo) {...}` mais abaixo ("nao procura substituto, lab, bloqueio ou
+// oportunidade") -- exatamente a insuficiencia que a revisao adversarial da proposta mediu
+// nos achados B2 e M1.
+function servirEtapaDaFrente(root, ator, frente, tarefaFrente, recusadas, options) {
+  const dirFrente = path.resolve(PROJECT_ROOT, root, tarefaFrente.id);
+
+  if (TERMINAL.has(tarefaFrente.status)) {
+    if (!frente.lab) {
+      registrarRecusa(dirFrente, ator, tarefaFrente.status);
+      recusadas.push({ id: tarefaFrente.id, motivo: `frente terminal em '${tarefaFrente.status}' sem lab declarado em piloto-frente-admitida.md; sem etapa elegivel` });
+      return null;
+    }
+    const lab = lerLabs().find((l) => l.id === frente.lab);
+    if (!lab) {
+      registrarRecusa(dirFrente, ator, tarefaFrente.status);
+      recusadas.push({ id: frente.lab, motivo: `lab '${frente.lab}' da frente nao encontrado; sem etapa elegivel` });
+      return null;
+    }
+    const ordem = {
+      tarefa: tarefaFrente.id,
+      lab: lab.id,
+      titulo: `dirigir ${lab.id}: decisao de continuidade do piloto de frente cientifica (${tarefaFrente.id} terminal)`,
+      papel: "diretor",
+      arquivo_do_papel: arquivoDePapel("diretor"),
+      pasta: path.dirname(lab.arquivo),
+      estado_atual: lab.estado_lab,
+      proximo_estado: null,
+      frente: true,
+      // Servida "mesmo que o lab tenha outras tarefas vivas" (E2): ao contrario da faixa
+      // generica de lab orfao, esta nao passa por `semTarefaViva` -- a frente e servida pela
+      // decisao de continuidade do piloto, nao pela ausencia de outro trabalho no lab.
+      porque: `${tarefaFrente.id}, tarefa da frente admitida, terminou em '${tarefaFrente.status}'; esta e a decisao de continuidade do piloto (DEC-008 §2 item 1), servida antes de todas as faixas enquanto o arquivo da frente existir`,
+      ator,
+    };
+    registrarPiloto(dirFrente, { ator, estado: tarefaFrente.status, papel: ordem.papel });
+    return { ordem, recusadas };
+  }
+
+  if (tarefaFrente.status === "bloqueada") {
+    // `mapaPareceres` omitido (null): a frente bloqueada e caso raro dentro de uma rodada, e
+    // `bloqueadasElegiveis`/`causaDoBloqueio` ja tem o caminho de leitura direta para quando
+    // nao ha mapa pronto (comentario acima de `causaDoBloqueio`). Nao vale hoisting so por
+    // isto: a escada normal continua com sua propria varredura preguicosa, sem mudanca.
+    const elegiveis = bloqueadasElegiveis(root, ator, [tarefaFrente], recusadas);
+    if (!elegiveis.length) {
+      // `bloqueadasElegiveis` ja registrou o motivo em `recusadas` (ator produziu o proprio
+      // bloqueio, ou OP-378). Falta so a persistencia em tentativas.jsonl, que ela nao faz.
+      registrarRecusa(dirFrente, ator, tarefaFrente.status);
+      return null;
+    }
+    const resultado = servirBloqueada(root, ator, recusadas, elegiveis[0]);
+    resultado.ordem.frente = true;
+    registrarPiloto(dirFrente, { ator, estado: tarefaFrente.status, papel: resultado.ordem.papel });
+    return resultado;
+  }
+
+  const resultado = selecionar(root, ator, { ...options, tarefa: tarefaFrente.id });
+  if (!resultado.ordem) {
+    for (const r of resultado.recusadas) if (!recusadas.includes(r)) recusadas.push(r);
+    registrarRecusa(dirFrente, ator, tarefaFrente.status);
+    return null;
+  }
+  resultado.ordem.frente = true;
+  registrarPiloto(dirFrente, { ator, estado: resultado.ordem.estado_atual, papel: resultado.ordem.papel });
+  for (const r of resultado.recusadas) if (!recusadas.includes(r)) recusadas.push(r);
+  return { ordem: resultado.ordem, recusadas };
+}
+
 // Z-045 (OP-566, ordem do dono em 2026-09-02): o degrau que faltava.
 //
 // Medido: 14 das 18 tarefas em `bloqueada` estao presas por parecer de merito `bloqueante` ainda
@@ -957,6 +1078,22 @@ function selecionar(root, ator, options = {}) {
     return { ordem: null, recusadas: [{ id: tarefaAlvo, motivo: "tarefa vinculada ao subator nao existe nesta raiz" }] };
   }
 
+  // DEC-008 §2 item 1 / T-174: a etapa elegivel da frente admitida vem antes de TUDO,
+  // inclusive da zeladoria -- excecao unica registrada em `DESPERTAR.md` §4. Fora do modo
+  // vinculado de subator (`tarefaAlvo`): esse modo ja serve uma tarefa fixa por outro motivo
+  // (esgotamento, DESPERTAR.md §5.6), e a chamada recursiva que `servirEtapaDaFrente` faz
+  // usaria o mesmo mecanismo para outra tarefa -- as duas nao se combinam nesta decisao.
+  // `todas`, nao `inventario`: uma frente cuja tarefa acabou de perder uma corrida de
+  // reserva (OP-112, `excluirTarefas`) nao deve ser re-oferecida na mesma chamada.
+  if (!tarefaAlvo) {
+    const frente = frenteAdmitida(root);
+    const tarefaFrente = frente && todas.find((t) => t.id === frente.tarefa);
+    if (tarefaFrente) {
+      const servida = servirEtapaDaFrente(root, ator, frente, tarefaFrente, recusadas, options);
+      if (servida) return servida;
+    }
+  }
+
   // ZELADORIA, e ela vem ANTES de tudo — inclusive de entrega esperando revisao. A posicao
   // contraria a regra que ordena o resto da escada ("fechar o que ja foi pago vem antes"), e a
   // excecao e deliberada.
@@ -1728,4 +1865,4 @@ if (require.main === module) {
     .catch((e) => { console.error(`[DESPERTAR] ${e.message}`); process.exitCode = 1; });
 }
 
-module.exports = { ENVELHECIMENTO_HORAS, MONTAGEM_TTL_MS, PRIORIDADE, RODADA_TTL_MS, TETO_OPORTUNIDADES_NA_ORDEM, VEREDITO_TTL_MS, congelamentoPesquisaAtivo, despertar, diretorioDaRodada, nomearSubator, oportunidadesDaOrdem, oportunidadesDaOrdemComTeto, prioridadeEfetiva, selecionar, servirReavaliacaoCondicional, subatoresConhecidos };
+module.exports = { ENVELHECIMENTO_HORAS, MONTAGEM_TTL_MS, PRIORIDADE, RODADA_TTL_MS, TETO_OPORTUNIDADES_NA_ORDEM, VEREDITO_TTL_MS, congelamentoPesquisaAtivo, despertar, diretorioDaRodada, frenteAdmitida, nomearSubator, oportunidadesDaOrdem, oportunidadesDaOrdemComTeto, prioridadeEfetiva, selecionar, servirReavaliacaoCondicional, subatoresConhecidos };
```

Além disso, dois arquivos de teste (não fazem parte do objeto que `despertar.js` executa, mas
registram e exercitam esta entrega):

```diff
diff --git a/test/run.js b/test/run.js
index 6e3b324d..8b6af6a9 100644
--- a/test/run.js
+++ b/test/run.js
@@ -26,6 +26,7 @@ const ARQUIVOS = [
   "research/testes/busca-literal.test.js",
   "research/testes/corpus-semantico.test.js",
   "research/testes/catraca-normativa.test.js",
+  "research/testes/frente-cientifica.test.js",
   // Codigo VIVO, e por isso rodam sempre. Estiveram em DEPENDEM_DO_LEGADO ate 2026-08-26 so
   // porque liam entradas de `legacy/`; as entradas que importam foram preservadas em
   // `fontes-legadas/`, e o unico teste sem substituto se pula sozinho dizendo por que.
```

`research/testes/frente-cientifica.test.js` é arquivo novo, com os oito testes de E3. Na
reentrega de 2026-09-23 tem 296 linhas (`wc -l < research/testes/frente-cientifica.test.js`)
e `sha256` `b14b8ac4e82810bb9215d87522ae8b8610c408e5690d0b141dbeba374c7f8da6`
(convenção LF: `tr -d '\r' < research/testes/frente-cientifica.test.js | sha256sum`). A versão
anterior deste resultado dizia "315 linhas" [relato: texto da versão anterior deste arquivo],
sem comando; a versão do teste antes do reforço tinha 275
(`git show 3634010e~1:research/testes/frente-cientifica.test.js | wc -l`) — o número antigo
era errado e fica corrigido aqui. O reforço de 2026-09-23 (§6) entrou no histórico pelo autocommit `3634010e`
(`git diff 3634010e~1 3634010e --stat -- research/testes/frente-cientifica.test.js`: 25
inserções, 4 remoções), varrido por outra sessão no meio desta rodada — mesma anatomia de
`OP-657`; o conteúdo é o desta reentrega.

## 4. Funções tocadas (linha no commit-base `31a9b3fc`)

| função | linha no commit-base | o que mudou |
|---|---|---|
| import de `./tarefas` | 24 | acrescenta `TERMINAL` ao destructure |
| `frenteAdmitida` | — (nova) | lê o arquivo da frente (E1) |
| `registrarPiloto` | — (nova) | telemetria de rondas da frente, dentro da pasta dela |
| `servirEtapaDaFrente` | — (nova, inserida depois de `servirBloqueada`, linha 781 no commit-base) | dispatcher de E2 |
| `selecionar` | 941 | 9 linhas novas logo após o guard de `tarefaAlvo` vazio (linha ~962 no commit-base), antes do bloco de zeladoria |
| `module.exports` | 1731 | acrescenta `frenteAdmitida` para o teste poder chamá-la direto |

Nenhuma outra função foi alterada. `PRIORIDADE` (array, linha 189 do commit-base) e a faixa 0
de zeladoria (dentro de `selecionar`, bloco que lê `listarZeladoria`) não mudam — critério de
morte item 6.

## 5. `npm test` antes e depois

**Antes desta tarefa** (linha de base registrada no `criterio_de_morte`, medida em
2026-09-08T13:55:17Z): `tests 319 / pass 317 / fail 0 / skipped 2`, saída 0
[relato: `tarefa.md`, `criterio_de_morte` item 1].

**Primeira entrega** (comando `npm test`, `2026-09-18T00:08:55.797Z`): `tests 368 / pass 365 /
fail 0 / skipped 3`, saída 0 [relato: versão anterior deste arquivo; a saída bruta não foi
publicada na outbox].

**Reentrega, com o conserto e o teste reforçado** (comando `npm test`, início
`2026-09-23T18:54:27Z`, fim `2026-09-23T18:55:22Z`), saída integral do resumo em
`outbox/tabelas/npm-test-2026-09-23.txt`:

```
tests 368
pass 360
fail 0
cancelled 0
skipped 8
todo 0
```

Saída do processo: `0`. Os 8 `skipped` são todos de ambiente e nenhum é de
`frente-cientifica.test.js` — seis por Ollama ou `rg` indisponíveis nesta rodada, dois por
arquivos que só existiam em `legacy/`; a lista nominal está na tabela. A diferença de `skipped`
contra a primeira entrega (3 → 8) é, portanto, do ambiente desta sessão, não do código. A
diferença de `tests` contra a linha de base (368 contra 319) vem de testes que outras tarefas
acrescentaram à árvore compartilhada desde 2026-09-08 [juizo: não recontado por tarefa nesta
rodada]. O item 1 do critério de morte — `fail` acima de 0 ou saída diferente de 0 — não
dispara: `fail 0`, saída `0`.

## 6. Os oito testes de E3, com e sem o conserto

Arquivo: `research/testes/frente-cientifica.test.js` (registrado em `test/run.js`). Script que
roda os dois lados e gera a tabela: `outbox/codigo/dois-lados.js`
(`node research/tarefas/T-174/outbox/codigo/dois-lados.js 31a9b3fc`). O lado **sem** conserto é
uma cópia de `research/ferramentas`, `research/testes`, `lib` e `package.json` em pasta
temporária, com `despertar.js` trocado por
`git show 31a9b3fc:research/ferramentas/despertar.js` lido por `execFileSync`, sem shell; o
script aborta se a base contiver `frenteAdmitida`. `GIT_DIR` aponta para o repositório real,
para que o `git show` interno de E3.7/E3.8 funcione na cópia — o que resolve a ressalva do
evento 000010 de que os dois falhavam na cópia do revisor só por faltar repositório.

### 6.1 Medição que motivou o reforço (teste como entregue em 2026-09-17)

Rodada desta reentrega em `2026-09-23T18:52:44.024Z`, antes de editar o teste, com o mesmo
mecanismo de cópia e a base `31a9b3fc`: **E3.1, E3.2, E3.5 e E3.6 reprovam; E3.3, E3.4, E3.7 e
E3.8 passam sem o conserto.** A afirmação da primeira entrega — de que E3.2–E3.6 "só podem
passar chamando um caminho que depende" de `frenteAdmitida` — era falsa para E3.3 e E3.4, e
fica retirada.

**Divergência com o evento 000010, declarada:** o revisor mediu, em 2026-09-19T16:06:50Z, que
**E3.3 reprovava** sem o conserto e só E3.4 passava. Na minha medição E3.3 passou sem o
conserto. O mecanismo é o mesmo de E3.4: com a tarefa ordinária na faixa mais baixa (`criada`),
a escada antiga visitava a frente em `reivindicada` antes de chegar à ordinária e gravava a
mesma recusa por lease viva que o assert conferia. Não reproduzi a leitura do revisor e não sei
de onde veio a diferença [hipotese: temporização da lease de 5 min na fixture]; o conserto
abaixo torna a questão irrelevante para o teste, porque E3.3 agora reprova sem o conserto por
construção do cenário.

### 6.2 O que mudou no teste

- **E3.3 e E3.4**: a tarefa ordinária passa a ficar em `em_conformidade`, faixa **acima** da
  faixa da frente (`reivindicada`, `montando_contexto`). A escada antiga serve a ordinária sem
  nunca olhar a frente; só a regra "frente primeiro" produz a recusa da frente naquela chamada.
  O assert que discrimina é o da recusa (`lease viva` em E3.3, `montagem em curso` mais a linha
  em `tentativas.jsonl` em E3.4). Os dois ganharam também assert de que a ordinária é servida
  e de que `piloto.jsonl` **não** existe (nenhuma ordem servida à frente) — este último passa
  dos dois lados e está ali como invariante, não como discriminante;
- **E3.7 e E3.8**: `prepararComparacao` agora aborta quando o `despertar.js` "novo" é idêntico
  ao da base, quando o novo não contém `function frenteAdmitida(` ou quando a base contém
  `frenteAdmitida` — a regra do papel §6.5 ("gerador de antes/depois aborta quando as duas
  versões são idênticas"). Antes disso os dois comparavam o código consigo mesmo na árvore sem
  conserto e passavam por construção;
- `COMMIT_BASE` passa de `c6a45914` para `31a9b3fc` (§3).

A sugestão não vinculante do revisor (assert sobre `piloto.jsonl` em E3.4) foi medida e **não**
discrimina sozinha: sem o conserto não existe código que escreva `piloto.jsonl`, e com o
conserto E3.4 não serve ordem à frente, então o arquivo é ausente dos dois lados. Ficou como
invariante; o discriminante é o cenário de faixa.

### 6.3 Saída dos dois lados, depois do reforço

`outbox/tabelas/e3-dois-lados-2026-09-23.txt`, gerada pelo script acima:

```
## COM o conserto (despertar.js do disco)
hora=2026-09-23T18:58:22.404Z comando="node --test research/testes/frente-cientifica.test.js" exit=0
PASSA   T-174 E3.1 ... PASSA   T-174 E3.8
total: pass=8 fail=0

## SEM o conserto (despertar.js de 31a9b3fc via git show)
hora=2026-09-23T18:58:28.056Z comando="node --test research/testes/frente-cientifica.test.js" exit=1
REPROVA T-174 E3.1 -- a frente em 'criada' vence manutencao em faixa muito mais alta da escada
REPROVA T-174 E3.2 -- Expected values to be strictly equal:
REPROVA T-174 E3.3 -- 'a frente foi avaliada primeiro e recusada por lease viva'
REPROVA T-174 E3.4 -- The expression evaluated to a falsy value:
REPROVA T-174 E3.5 -- Expected values to be strictly equal:
REPROVA T-174 E3.6 -- Expected values to be strictly equal:
REPROVA T-174 E3.7 -- 'despertar.js atual e identico ao de 31a9b3fc: a comparacao antes/depois nao mede nada'
REPROVA T-174 E3.8 -- 'despertar.js atual e identico ao de 31a9b3fc: a comparacao antes/depois nao mede nada'
total: pass=0 fail=8
```

(Linha `COM` resumida aqui; a tabela traz as oito linhas.) A falha de E3.4 sem o conserto é o
`assert.ok` da recusa `montagem em curso por montador-9041`: a escada antiga serviu `T-9042`
sem avaliar `T-9041`.

### 6.4 Como isto se concilia com o item 2 do critério de morte

O item 2 exige que **todo** teste novo de E3 reprove sem o conserto. Depois do reforço, os oito
reprovam (tabela acima), então o item 2 **não dispara**. Mas a reprovação de E3.7 e E3.8 é de
natureza diferente e fica declarada por escrito:

- E3.1–E3.6 reprovam porque o **comportamento** novo não existe na base;
- E3.7 e E3.8 são testes de **paridade**: o que eles afirmam ("sem frente, nada muda"; "modo
  `--tarefa` não muda") é verdadeiro na base também, e tem de ser. Eles reprovam sem o conserto
  porque o **instrumento** de comparação recusa comparar a base consigo mesma — não porque o
  comportamento de paridade falte. Isto discrimina "a comparação antes/depois mede duas
  versões diferentes" e não discrimina mais do que isso.

O conflito entre o texto do item 2 e a natureza de E3.7/E3.8 é o objeto de `OP-757` (aberta,
`papel_alvo: revisor-critico`); esta entrega não o resolve nem edita o critério — só declara
qual leitura foi aplicada e o que cada reprovação mede.

## 7. O que não foi coberto

- **Rondas da tarefa não contadas por código nesta entrega.** O `criterio_de_morte` item 8 usa
  `contar-rondas.js`, que é ferramenta de medição já existente e fora do escopo de E4 ("não
  implemente cotas, relógio, alternância ou relatório final"). Não recontei manualmente as
  rondas gastas por esta tarefa; o ledger de eventos de `T-174` é a fonte, e cabe ao relatório
  final do DEC-008 (§2 item 9), não a este resultado;
- **`piloto.jsonl` não foi exercitado em produção**, só nos testes de fixture — porque
  `piloto-frente-admitida.md` não existe na árvore real (a decisão exige que só o dono o
  crie, e esta tarefa é preparação, não admite frente);
- **Performance da chamada recursiva a `selecionar` dentro de `servirEtapaDaFrente`** não foi
  medida: ela roda `listTasks(root)` uma segunda vez e, se a frente estiver em `bloqueada`,
  chama `bloqueadasElegiveis` com `mapaPareceres: null`, forçando uma segunda varredura de
  pareceres quando a frente E outra tarefa bloqueada compartilham a mesma rodada. Custo
  esperado: pequeno (uma tarefa a mais por rodada, e bloqueio de frente deve ser raro), mas
  não medido em `research/`, que hoje tem ordens de dezenas de milissegundos por chamada;
  registrado aqui, não em oportunidade separada, porque é decisão de implementação desta
  mesma tarefa, não achado sobre outro artefato;
- **Interação com `congelamentoPesquisaAtivo` (OP-378) não testada.** Se a frente for classe
  `pesquisa` e OP-378 estiver aberta, o ramo terminal (lab) e o ramo `bloqueada` da frente NÃO
  respeitam o congelamento (só o laço principal de `PRIORIDADE`, dentro da chamada recursiva,
  respeita). Isto é deliberado — DEC-008 não fala de OP-378 em relação à frente, e nenhum dos
  oito critérios de E3 exige o contrário — mas fica registrado como leitura não coberta por
  teste;
- **`revisao-critica.js`, `labs.js`, `planejar.js`, `zeladoria.js`, `papeis.js`, `lease.js`,
  `propor.js`, `tarefas.js`** entraram no bundle como Exclusões (dependências estáticas de
  `despertar.js` já lidas na etapa 0, não recongeladas por não serem objeto do diff) — ver
  `manifesto-montagem.md` §Exclusões.

## 8. Transferência (papel §8)

**A estrutura abstrata deste resultado se aplica a outra frente?** Sim. O padrão "reaproveitar
o modo `tarefaAlvo` por chamada recursiva, com ramos próprios só onde esse modo já declara que
não cobre (bloqueio, lab/terminal)" é uma técnica geral para dar precedência total a UMA
entidade nomeada sobre uma escada de prioridade sem duplicar guardas de separação/lease — vale
para qualquer fila que já tenha um "modo vinculado a uma chave" implementado (aqui,
`options.tarefa`). Frentes candidatas: qualquer segunda fila prioritária que este projeto vier
a introduzir sobre `despertar.js` (ex.: se o piloto for expandido para múltiplas frentes
simultâneas — hoje impedido por "uma tarefa por vez", DEC-008 §2 item 2). Custo real de testar
a transferência: baixo, porque a fixture de `frente-cientifica.test.js` já isola o mecanismo do
resto da escada. Risco de falsa analogia: o mecanismo pressupõe que a fila-alvo (a "frente")
seja sempre UMA tarefa (mais um lab opcional); uma fila com N entidades simultâneas exigiria
ordenação entre elas, que este desenho não resolve e não tenta resolver.

## 9. Integração

Não integra nesta rodada. DEC-008 §2 item 6: `npm run research:preflight` falha hoje por
`research/evidencias/brain/C-020/evidencia.md` (OP-661, sem tarefa própria além de T-175, que
segue sem integrar). Enquanto o portão estiver vermelho, nenhuma integração acontece, inclusive
a desta tarefa de plataforma — a entrega fica como rascunho revisado (`resultado_entregue`),
aguardando o rito normal de revisão crítica e conformidade por atores distintos, e a ativação
do item 1 do DEC-008 fica registrada como impedida até T-175 resolver o portão.

## 10. Reentrega de 2026-09-23 — conserto da devolução 000010

Executor: `agente-3`, o mesmo da primeira entrega. Pedidos do evento 000010 e o que foi feito
com cada um, medidos antes de aplicar (papel §9.1):

| pedido | feito | onde |
|---|---|---|
| saída real, com comando e hora, dos oito testes contra `despertar.js` de `31a9b3fc`, base por `git show` | script `outbox/codigo/dois-lados.js`, saída em `outbox/tabelas/e3-dois-lados-2026-09-23.txt` | §6.3 |
| corrigir a afirmação sobre E3.2–E3.6 conforme a medição | retirada; a medição pré-reforço dá E3.3 e E3.4 passando sem o conserto | §6.1 |
| E3.4 (e E3.7/E3.8): reforçar para discriminar ou declarar que não discrimina | E3.3 e E3.4 reforçados por cenário de faixa; E3.7/E3.8 ganharam o aborto de §6.5; a natureza da reprovação de E3.7/E3.8 fica declarada | §6.2, §6.4 |
| unificar a base num só commit | `31a9b3fc` em resultado, teste e script | §3 |

Arquivos tocados nesta reentrega: `research/testes/frente-cientifica.test.js` (E3.3, E3.4,
`prepararComparacao`, `COMMIT_BASE`, `atualizado_em`) e a outbox (`resultado.md`,
`codigo/dois-lados.js`, `tabelas/e3-dois-lados-2026-09-23.txt`,
`tabelas/npm-test-2026-09-23.txt`). `despertar.js` e `test/run.js` não mudaram. O parecer
`RC-T-174` (menor, aberto) e `OP-757` não foram tocados: ambos são de outro papel.
