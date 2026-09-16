// research-meta
// id: research.testes.corpus-semantico
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-15
// atualizado_em: 2026-09-15
"use strict";

// Suite de `indexar-corpus.js`, `buscar-corpus.js` e `hibrido.js`, escrita em T-154 ao
// promove-los de `research/tarefas/T-151/outbox/codigo/` para `research/ferramentas/`.
//
// TRES COISAS SAO MEDIDAS AQUI, e cada uma e um grupo de casos diferente:
//
// 1. [morte] O CRITERIO DE MORTE 1 de T-151 (a consulta de `calibrar-e-testar.js` tem de
//    trazer `paper_spectralsquarefree.tex` ou `C-090` entre os 10 primeiros) reproduzido
//    contra um indice REGENERADO DO ZERO nesta rodada — nao o `.rag/` que ja existe no disco.
//    O corpus e REDUZIDO por custo (~35,8 min para indexar o corpus inteiro, `OP-608`): em vez
//    de uma lista de arquivos escolhida a dedo, o corte e a pasta `artigos/` INTEIRA, sem
//    curadoria — ela contem um dos dois alvos (`paper_spectralsquarefree.tex`) e chega perto de
//    600 chunks reais, o suficiente para o top-10 nao ser trivial (a pasta tem dezenas de
//    documentos concorrendo). O outro alvo (`C-090`, sob `research/evidencias/`) FICA FORA
//    deste corte — esta e a limitacao declarada: alcanca-lo exigiria atravessar
//    `fontes-legadas/` (8.853 dos ~21.000 chunks do censo, medido por
//    `indexar-corpus.js censo`), o que devolveria o custo que o corte existe para evitar. O
//    criterio de morte so exige UM dos dois alvos (`achados.some`), e isso basta.
//
// 2. [defeito] OP-618 — a guarda de vazamento do gabarito, que ate esta promocao vivia SO em
//    `calibrar-e-testar.js` e SO protegia a constante fixa `CONSULTA_MORTE`. Os casos aqui
//    reproduzem o defeito contra a VERSAO CONGELADA que T-151 deixou na propria outbox (o
//    codigo que promoveu, nao um stub): a mesma consulta, o MESMO indice, e o campo
//    `vazamento` que so existe do lado vivo.
//
// 3. [contrato] as duas travas de fechamento que a montagem desta tarefa achou por leitura
//    propria: a `RAIZ` dos tres arquivos (calculada para a profundidade ERRADA quando eles
//    viviam em outbox de tarefa) e o `require` de `hibrido.js` para `busca-literal.js`
//    (apontava para a copia CONGELADA de T-150 em vez do irmao vivo promovido por T-152).
//
// Todo caso [morte] e [defeito] paga o custo de UMA indexacao real (Ollama local,
// `qwen3-embedding:0.6b`) sobre a pasta `artigos/` inteira, feita UMA vez em `before()` e
// reaproveitada por todos os casos do arquivo. Sem Ollama alcancavel em loopback, o arquivo
// inteiro se pula avisando por que — nao ha stub de embedding aqui: o papel proibe (§3, §0.6).

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const RAIZ = path.resolve(__dirname, "..", "..");

const vivoIndexar = require("../ferramentas/indexar-corpus.js");
const vivoBuscar = require("../ferramentas/buscar-corpus.js");
const vivoHibrido = require("../ferramentas/hibrido.js");

// A VERSAO CONGELADA. T-151 esta concluida: a outbox dela e imutavel e existe exatamente para
// este comparativo, do mesmo jeito que `busca-literal.test.js` usa a outbox de T-150.
const CONGELADO_REL = "research/tarefas/T-151/outbox/codigo/buscar-corpus.js";
const CONGELADO_ABS = path.join(RAIZ, CONGELADO_REL);
const TEM_CONGELADO = fs.existsSync(CONGELADO_ABS);

// A consulta VERBATIM do criterio de morte 1 de T-151, e a lista de vazamento verbatim de
// `calibrar-e-testar.js:34-35` — a mesma outbox congelada, so como fonte de duas constantes
// (nao como codigo executado), para que este arquivo nao precise redigitar os valores e
// divergir deles com o tempo.
const CALIBRAR_ABS = path.join(RAIZ, "research/tarefas/T-151/outbox/codigo/calibrar-e-testar.js");
const { CONSULTA_MORTE, PROIBIDO_NA_CONSULTA: PROIBIDO_ORIGINAL } = fs.existsSync(CALIBRAR_ABS)
  ? require(CALIBRAR_ABS)
  : { CONSULTA_MORTE: null, PROIBIDO_NA_CONSULTA: null };

function copiarDiretorio(origem, destino) {
  fs.mkdirSync(destino, { recursive: true });
  for (const nome of fs.readdirSync(origem)) {
    const o = path.join(origem, nome), d = path.join(destino, nome);
    const st = fs.lstatSync(o);
    if (st.isSymbolicLink()) continue;
    if (st.isDirectory()) copiarDiretorio(o, d);
    else if (st.isFile()) fs.copyFileSync(o, d);
  }
}

// Monta uma raiz de projeto DESCARTAVEL, so com o que os modulos promovidos precisam para
// resolver a propria `RAIZ` e para o `indexar-corpus.js` achar corpus: os tres arquivos
// promovidos (para que rodem daqui, nao do repositorio real — e por isso o indice nasce em
// `<tmp>/.rag`, nunca em `.rag/` do repositorio, do jeito que o portao de `test/run.js` exige),
// a copia congelada NA PROFUNDIDADE REAL dela (5 niveis abaixo, para que o `RAIZ` dela --
// intacto, `../../../../..` -- tambem resolva para este tmp), e a pasta `artigos/` inteira.
function prepararRaizReduzida() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "corpus-semantico-teste-"));
  const ferramentasDir = path.join(tmp, "research", "ferramentas");
  fs.mkdirSync(ferramentasDir, { recursive: true });
  for (const nome of ["rag-piloto.js", "indexar-corpus.js", "buscar-corpus.js"]) {
    fs.copyFileSync(path.join(RAIZ, "research/ferramentas", nome), path.join(ferramentasDir, nome));
  }
  if (TEM_CONGELADO) {
    const congeladoDir = path.join(tmp, "research", "tarefas", "T-151", "outbox", "codigo");
    fs.mkdirSync(congeladoDir, { recursive: true });
    fs.copyFileSync(CONGELADO_ABS, path.join(congeladoDir, "buscar-corpus.js"));
  }
  copiarDiretorio(path.join(RAIZ, "artigos"), path.join(tmp, "artigos"));
  return tmp;
}

async function ollamaAlcancavel() {
  try {
    const r = await fetch("http://127.0.0.1:11434/api/tags");
    return r.ok;
  } catch { return false; }
}

// Preenchido em `before()`. `null` significa "arquivo inteiro pulado", nunca "medido e passou".
let CTX = null;

test.before(async (t) => {
  if (!(await ollamaAlcancavel())) {
    t.diagnostic("Ollama nao alcancavel em http://127.0.0.1:11434; TODA a suite deste arquivo sera pulada — sem embedding real nao ha indexacao a medir, e stub e proibido pelo papel (§0.6, §3).");
    return;
  }
  const tmp = prepararRaizReduzida();
  const tmpIndexar = require(path.join(tmp, "research/ferramentas/indexar-corpus.js"));
  const tmpBuscar = require(path.join(tmp, "research/ferramentas/buscar-corpus.js"));
  const tmpCongelado = TEM_CONGELADO ? require(path.join(tmp, "research/tarefas/T-151/outbox/codigo/buscar-corpus.js")) : null;

  const cpu0 = process.cpuUsage();
  const t0 = Date.now();
  const resultadoIndexacao = await tmpIndexar.indexar({ prefixo: "corpus" });
  const paredeSegundos = (Date.now() - t0) / 1000;
  const cpu = process.cpuUsage(cpu0);
  const cpuSegundos = (cpu.user + cpu.system) / 1e6;

  CTX = {
    tmp, tmpBuscar, tmpCongelado, resultadoIndexacao,
    estadoMaquina: {
      parede_s: paredeSegundos,
      cpu_s_somada: cpuSegundos,
      cpu_s_somada_sobre_parede: cpuSegundos / paredeSegundos,
      freeMemMiB_apos: Math.round(os.freemem() / 1048576),
      totalMemMiB: Math.round(os.totalmem() / 1048576),
      cpus: os.cpus().length,
    },
  };
  t.diagnostic(`indice reduzido regenerado do zero: ${JSON.stringify({ ...resultadoIndexacao, estadoMaquina: CTX.estadoMaquina })}`);
});

test.after(() => {
  if (CTX?.tmp) { try { fs.rmSync(CTX.tmp, { recursive: true, force: true }); } catch { /* ignora */ } }
});

function exigirContexto(t) {
  if (CTX) return CTX;
  t.skip("Ollama indisponivel nesta rodada (ver diagnostico de before()); sem indice real nao ha o que medir");
  return null;
}

// ------------------------------------------------------------------------- [contrato] travas

test("[contrato] os tres promovidos nao carregam com a RAIZ de cinco niveis (outbox de tarefa)", () => {
  for (const rel of ["indexar-corpus.js", "buscar-corpus.js", "hibrido.js"]) {
    const src = fs.readFileSync(path.join(RAIZ, "research/ferramentas", rel), "utf8");
    assert.doesNotMatch(src, /\.\.\/\.\.\/\.\.\/\.\.\/\.\./, `${rel}: ainda carrega o path.resolve de 5 niveis, correto so quando o arquivo morava em outbox de T-151`);
    assert.match(src, /path\.resolve\(__dirname, "\.\.", "\.\."\)/, `${rel}: esperava RAIZ de 2 niveis (research/ferramentas esta 2 abaixo da raiz)`);
  }
});

test("[contrato] os tres promovidos resolvem a RAIZ para a raiz real do projeto, sem lancar", () => {
  // Carregar de novo (cache do require ja fez isto no topo do arquivo, mas o teste torna
  // explicito o que esta sendo afirmado): nenhum dos tres lanca ENOENT ao resolver
  // `.rag/`, `AGENTS.md`, `package.json` ou `research/MANIFESTO.md` a partir da RAIZ.
  assert.equal(typeof vivoIndexar.indexar, "function");
  assert.equal(typeof vivoBuscar.buscar, "function");
  assert.equal(typeof vivoHibrido.hibrido, "function");
  // a lista de diretorios do indexador so faz sentido enraizada no projeto real
  assert.ok(vivoIndexar.DIRETORIOS.includes("research/ferramentas"));
});

test("[contrato] hibrido.js aponta para o irmao VIVO de busca-literal.js, nao para a copia congelada de T-150", () => {
  const src = fs.readFileSync(path.join(RAIZ, "research/ferramentas/hibrido.js"), "utf8");
  assert.doesNotMatch(src, /T-150\/outbox\/codigo\/busca-literal\.js/, "ainda aponta para a copia congelada de outbox");
  assert.match(src, /research\/ferramentas\/busca-literal\.js/, "esperava apontar para o irmao promovido por T-152");
});

// ------------------------------------------------------------------------------- [morte] T-151

test("[morte] criterio de morte 1 de T-151: consulta sem citar o gabarito traz paper_spectralsquarefree.tex no top 10, contra indice regenerado do zero nesta rodada", async (t) => {
  const ctx = exigirContexto(t);
  if (!ctx) return;
  assert.ok(CONSULTA_MORTE, "a consulta verbatim precisava vir de calibrar-e-testar.js (T-151, imutavel)");

  const r = await ctx.tmpBuscar.buscar({ consulta: CONSULTA_MORTE, top: 10, prefixo: "corpus" });
  t.diagnostic(`veredito contra corpus reduzido (${ctx.resultadoIndexacao.chunks} chunks, ${ctx.resultadoIndexacao.segundos.toFixed(1)}s de indexacao, `
    + `${(ctx.estadoMaquina.cpu_s_somada_sobre_parede * 100).toFixed(2)}% cpu/parede): absteve=${r.absteve}, `
    + `top10=${JSON.stringify(r.resultados.map((x) => x.arquivo))}`);

  assert.equal(r.absteve, false, "a busca nao deveria se abster para uma consulta sobre assunto presente no corpus reduzido");
  const achouAlvo = r.resultados.some((x) => x.arquivo.endsWith("paper_spectralsquarefree.tex"));
  // C-090 (sob research/evidencias/) fica FORA do corpus reduzido por desenho (ver cabecalho);
  // so o segundo alvo do criterio de morte 1 e alcancavel aqui, e isso ja basta ao `some`.
  assert.equal(achouAlvo, true, "esperava paper_spectralsquarefree.tex no top 10; e o alvo alcancavel pelo corpus reduzido");

  // a propria consulta do criterio de morte NAO pode disparar a guarda de OP-618 -- e o
  // controle positivo que a instrucoes.md desta tarefa avisa nao poder quebrar.
  assert.equal(r.vazamento.detectado, false, "a consulta do criterio de morte nao deveria acionar a guarda de vazamento do gabarito");
});

// -------------------------------------------------------------------------- [defeito] OP-618

test("[contrato] PROIBIDO_NA_CONSULTA foi MOVIDO de calibrar-e-testar.js, nao duplicado com valores proprios", () => {
  assert.ok(Array.isArray(PROIBIDO_ORIGINAL) && PROIBIDO_ORIGINAL.length > 0, "esperava a lista original de calibrar-e-testar.js (T-151, imutavel)");
  assert.deepEqual(vivoBuscar.PROIBIDO_NA_CONSULTA, PROIBIDO_ORIGINAL, "as sete grafias tem de ser as MESMAS, nao uma redigitacao");
});

test("[defeito] OP-618: consulta com termo do gabarito nao sinalizava nada na versao congelada; a vivo publica `vazamento.detectado`", async (t) => {
  const ctx = exigirContexto(t);
  if (!ctx) return;
  if (!TEM_CONGELADO) { t.diagnostic(`SEM COMPARATIVO: ${CONGELADO_REL} nao existe nesta maquina. O caso mede so o codigo vivo.`); }

  // RC-T-151-r2 mediu o caso real: a parafrase P1 de T-151 6.1 cita `gamma/2` sem que nada
  // sinalizasse. Aqui e a mesma grafia, contra o MESMO indice reduzido.
  const consulta = "existe alguma relacao entre gamma/2 e o espectro do operador?";

  const rVivo = await ctx.tmpBuscar.buscar({ consulta, top: 3, prefixo: "corpus" });
  assert.ok("vazamento" in rVivo, "o retorno vivo tem de publicar o campo `vazamento` SEMPRE, nao so quando ha achado");
  assert.equal(rVivo.vazamento.detectado, true);
  assert.deepEqual(rVivo.vazamento.termos, ["gamma/2"]);
  assert.equal(rVivo.vazamento.permitido, false);

  // OP-618: o criterio cobre QUALQUER termo, inclusive quando o uso e deliberado.
  for (const termo of vivoBuscar.PROIBIDO_NA_CONSULTA) {
    const r = await ctx.tmpBuscar.buscar({ consulta: `consulta ${termo}`, top: 1,
      prefixo: "corpus", permitirGabarito: true });
    assert.equal(r.vazamento.detectado, true, termo);
    assert.ok(r.vazamento.termos.includes(termo), termo);
    assert.equal(r.vazamento.permitido, true, "a permissao nao apaga o sinal");
  }

  if (ctx.tmpCongelado) {
    const rCongelado = await ctx.tmpCongelado.buscar({ consulta, top: 3, prefixo: "corpus" });
    // O DEFEITO: a versao que T-151 deixou na outbox nao tinha ONDE publicar isto -- o campo
    // simplesmente nao existe no retorno, para consulta nenhuma.
    assert.equal("vazamento" in rCongelado, false, "a versao congelada nao deveria ter campo `vazamento` (o defeito que OP-618 mediu)");
  }
});

test("[defeito] OP-618, segunda metade: a versao congelada tambem nao expunha a lista nem a funcao de deteccao", () => {
  if (!TEM_CONGELADO) return;
  // eslint-disable-next-line global-require -- carregado direto do caminho real (nao do tmp) so para inspecionar exports; nao roda `buscar()`
  const congeladoReal = require(CONGELADO_ABS);
  assert.equal("PROIBIDO_NA_CONSULTA" in congeladoReal, false);
  assert.equal("detectarVazamento" in congeladoReal, false);
});

test("[anti-trapaca] a guarda casa por SUBSTRING em minusculas, nao por token exato -- nao da para escapar variando so a caixa", async (t) => {
  const ctx = exigirContexto(t);
  if (!ctx) return;
  const r = await ctx.tmpBuscar.buscar({ consulta: "GAMMA/2 e o operador", top: 1, prefixo: "corpus" });
  assert.equal(r.vazamento.detectado, true, "GAMMA/2 maiusculo tinha de casar a mesma grafia que gamma/2");
});

test("[contrato] consulta sem nenhum termo do gabarito nunca marca vazamento.detectado", async (t) => {
  const ctx = exigirContexto(t);
  if (!ctx) return;
  const r = await ctx.tmpBuscar.buscar({ consulta: "onde vive a decisao sobre separacao entre executor e revisor?", top: 1, prefixo: "corpus" });
  assert.equal(r.vazamento.detectado, false);
  assert.deepEqual(r.vazamento.termos, []);
});

test("[contrato] a guarda NUNCA bloqueia: consulta com termo do gabarito continua devolvendo resultados", async (t) => {
  const ctx = exigirContexto(t);
  if (!ctx) return;
  // decisao registrada na entrega: SO-ANOTAR, nunca lancar por padrao (instrucoes.md desta
  // tarefa) -- bloquear quebraria uso legitimo, como a propria recalibracao rodando o
  // controle positivo com o token dentro.
  const r = await ctx.tmpBuscar.buscar({ consulta: "o paper_ fala de gamma_n?", top: 3, prefixo: "corpus" });
  assert.equal(r.vazamento.detectado, true);
  assert.ok(Array.isArray(r.resultados), "a busca tinha de RODAR e devolver resultados, nao lancar");
});
