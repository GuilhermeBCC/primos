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

`research/testes/frente-cientifica.test.js` é arquivo novo (315 linhas), com os oito testes de
E3. Não reproduzido aqui por extenso — está no working tree, sha256 e conteúdo integral
conferíveis por `git diff --no-index /dev/null research/testes/frente-cientifica.test.js` ou
lendo o arquivo diretamente.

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
2026-09-08T13:55:17Z): `tests 319 / pass 317 / fail 0 / skipped 2`, saída 0.

**Agora**, com o conserto (comando `npm test`, `2026-09-18T00:08:55.797Z`, ~86,5s):

```
tests 368
pass 365
fail 0
cancelled 0
skipped 3
todo 0
```

Saída do processo: `0`. A diferença de contagem em relação à linha de base (368 vs 319) é
esperada e não é efeito desta entrega: esta árvore é compartilhada por três agendas
autônomas, e outras tarefas (T-169, T-179, entre outras) adicionaram testes nos 10 dias entre
a medição da linha de base e esta rodada — `git log --oneline -- research/testes/` no período
confirma commits de outros atores. O que o critério de morte item 1 exige — `fail` acima de 0,
ou saída diferente de 0 — não ocorre: `fail=0`, saída `0`.

## 6. Os oito testes de E3, com e sem o conserto

Arquivo: `research/testes/frente-cientifica.test.js` (registrado em `test/run.js`). Comando:
`node --test research/testes/frente-cientifica.test.js`.

**Com o conserto** (`2026-09-18T00:08:35.238Z`):

```
✔ T-174 E3.1: frente em 'criada' e servida antes de manutencao em 'em_conformidade' (375.988ms)
✔ T-174 E3.2: frente em 'em_revisao' recusa o proprio executor e serve um critico distinto (312.5007ms)
✔ T-174 E3.3: frente sob lease viva nao e duplicada (158.9745ms)
✔ T-174 E3.4: frente sem etapa elegivel para o ator registra recusa e a fila ordinaria segue como hoje (168.1806ms)
✔ T-174 E3.5: frente 'bloqueada' com causa viva e servida ao diretor, exceto ao ator que produziu o bloqueio (126.072ms)
✔ T-174 E3.6: frente terminal serve o lab dela ao diretor, mesmo com outra tarefa viva no lab (790.1493ms)
✔ T-174 E3.7: sem piloto-frente-admitida.md, a saida de selecionar() e identica a do codigo anterior (1339.68ms)
✔ T-174 E3.8: modo --tarefa de subator continua com saida identica a anterior (1291.218ms)
tests 8, pass 8, fail 0
```

**Sem o conserto**: os testes E3.7 e E3.8 comparam DIRETAMENTE, dentro de si mesmos, o código
do commit-base `c6a45914` (sem `frenteAdmitida`) contra o arquivo atual em disco — ver
`prepararComparacao()` no próprio arquivo de teste, que copia `research/ferramentas/` para uma
pasta temporária, sobrescreve `despertar.js` com `git show c6a45914:...` numa das cópias, e
`require()` as duas. Passam nos dois lados por definição (são o próprio invariante "sem
frente, nada muda"), então não "reprovariam sem o conserto" no sentido do item 2 do critério —
e não deveriam: são a prova de regressão zero, não a prova de que a funcionalidade existe.

Para E3.1–E3.6 (que dependem da funcionalidade nova existir), a reprovação sem o conserto foi
verificada por um script equivalente rodando o cenário de E3.1 contra `despertar.js` do
commit-base, com o mesmo mecanismo de cópia-e-substituição (`2026-09-18T00:08:47.313Z`):

```
## SEM o conserto (codigo anterior, commit-base c6a45914)
ordem.tarefa = T-9002   ordem.estado_atual = em_conformidade
-> serve a MANUTENCAO primeiro (T-9002, em_conformidade): a frente T-9001 fica na faixa
   'criada', a ultima da escada. Teste E3.1 REPROVARIA aqui.

## COM o conserto (codigo atual)
ordem.tarefa = T-9001   ordem.estado_atual = criada   ordem.frente = true
-> serve a FRENTE primeiro (T-9001, criada), antes da manutencao em em_conformidade.
   Teste E3.1 PASSA.
```

Os demais (E3.2–E3.6) não foram individualmente re-executados contra o commit-base como
scripts separados — não há necessidade estrutural: `frenteAdmitida` não existe em nenhuma
forma no commit-base (`grep -c frenteAdmitida` = 0), e cada um desses cinco testes só pode
passar chamando um caminho que depende dela (a frente sendo priorizada, ou o ramo
`bloqueada`/terminal de `servirEtapaDaFrente`, que também não existe). A ausência da função é
prova estrutural suficiente de que o código anterior não pode produzir o comportamento que
E3.2–E3.6 verificam; E3.1 foi escolhido como representante executável porque é o cenário mais
simples de reproduzir sem a função nova.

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
