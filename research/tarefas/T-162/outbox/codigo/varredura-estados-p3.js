#!/usr/bin/env node
"use strict";
// T-162 P3 (declarada, NAO governante — instrucoes.md secao 3.2) — copia de
// outbox/codigo/varredura-estados.js de T-105
// (sha256 88994fcb81ad7f7d8a9ba25960aacd87f99917d25f61cedf2c9b79e1edc1cf84), TODAS as demais
// linhas VERBATIM exceto DUAS: (1) a mesma troca de resolucao de P2, `horas` de 1 para 3
// casas; (2) o `T` do ponto de 15/ago em `PONTOS`, de `2026-08-15T04:15:00Z` (erro de 12h01
// medido por RC-T-105 achado 1) para `2026-08-15T16:16:00Z` (instante calibrado). Os outros
// sete PONTOS, a cadeia, o limiar de producao e o instrumento ficam FIXOS.
//
// Varredura de TODOS os estados contra os oito pontos de RES-T-047 secao 4 — T-105.
//
// Pergunta unica (bundle/tarefa.md): o achado `gargalo-espera-recente` de
// research/ferramentas/retrospectiva.js e chaveado em `m.vazao.gargalo`, que e
// `espera_por_estado[0]` — o TOP-1 por soma vitalicia. Quais estados cruzariam o limiar de
// producao se a varredura corresse sobre a lista INTEIRA, nos oito pontos pre-registrados?
//
// ENTRADA UNICA: a cadeia congelada de T-114, copia congelada dentro deste bundle. O programa
// ABORTA se o sha256 divergir. Nada aqui le research/tarefas/*/eventos/ (arvore viva), nem
// executa research/ferramentas/retrospectiva.js — as duas coisas estao proibidas nas
// Instrucoes do bundle.
//
// INSTRUMENTO: `vazaoAsOf`, `mediana`, `horas` e `GRADE_W` sao COPIA VERBATIM do bloco
// correspondente de bundle/arquivos/research/tarefas/T-106/outbox/codigo/replay.js (sha256
// dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a). `carregarCadeias`,
// `grade` e `main` daquele arquivo NAO foram copiados: eles varrem a arvore viva.
// A igualdade byte a byte e conferida pelo extrator canonico
// research/ferramentas/extrair-declaracao-js.js (congelado no bundle) na secao 0.2 da saida.
//
// Uso: node outbox/codigo/varredura-estados.js > outbox/tabelas/medicao.txt

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const RAIZ = path.resolve(__dirname, "..", "..");
const BUNDLE = path.join(RAIZ, "bundle", "arquivos");
const CADEIA = path.join(BUNDLE, "research", "tarefas", "T-114", "outbox", "tabelas", "cadeia_congelada.csv");
const REPLAY = path.join(BUNDLE, "research", "tarefas", "T-106", "outbox", "codigo", "replay.js");
const EXTRATOR = path.join(BUNDLE, "research", "ferramentas", "extrair-declaracao-js.js");
const CADEIA_SHA = "af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919";
const REPLAY_SHA = "dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a";

const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");

// ---------------------------------------------------------------------------------------
// Portao de entrada. Sem isto, todo numero abaixo perde o lastro do congelamento.
// ---------------------------------------------------------------------------------------
const cadeiaBytes = fs.readFileSync(CADEIA);
const cadeiaSha = sha(cadeiaBytes);
if (cadeiaSha !== CADEIA_SHA) {
  throw new Error(`ENTRADA_DIVERGENTE: cadeia congelada tem sha256 ${cadeiaSha}, esperado ${CADEIA_SHA}`);
}
const replayBytes = fs.readFileSync(REPLAY);
const replaySha = sha(replayBytes);
if (replaySha !== REPLAY_SHA) {
  throw new Error(`INSTRUMENTO_DIVERGENTE: replay.js tem sha256 ${replaySha}, esperado ${REPLAY_SHA}`);
}

// ---------------------------------------------------------------------------------------
// Instrumento — copia verbatim de replay.js (T-106). Ver nota de cabecalho.
// ---------------------------------------------------------------------------------------
const HORA = 3_600_000;
const DIA = 24 * HORA;
const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);
// Mesmo arredondamento de retrospectiva.js:82, para que a comparacao case a case seja possivel.
const horas = (ms) => Math.round((ms / HORA) * 1000) / 1000;

function mediana(v) {
  if (!v.length) return null;
  const s = [...v].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

// Grade de W pre-registrada em RES-T-106 secao 1.3.1 (identica a de RES-T-072 secao 5).
const GRADE_W = [0.5, 1, 2, 3, 5, 7, 10];

// O laco de medirVazao, com `agora = T` e todo evento posterior a T descartado.
function vazaoAsOf(cadeias, T, gradeW = GRADE_W) {
  const janelas = gradeW.map((w) => ({ w, ms: w * DIA }));
  const porEstado = new Map();
  const paradas = [];
  const acc = (estado) => {
    let a = porEstado.get(estado);
    if (!a) {
      a = { estado, total_ms: 0, passagens: 0, aberto_ms: 0, abertas: 0, rec: new Map() };
      for (const j of janelas) a.rec.set(j.w, []);
      porEstado.set(estado, a);
    }
    return a;
  };

  for (const c of cadeias) {
    const ev = c.eventos.filter((e) => Number.isFinite(e.at) && e.at <= T);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      // retrospectiva.js:104 — o intervalo que sai do evento de criacao e atribuido a "criada".
      const estado = i === 0 ? "criada" : ev[i].destino;
      const dt = ev[i + 1].at - ev[i].at;
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const a = acc(estado);
      a.total_ms += dt; a.passagens += 1;
      // retrospectiva.js:117 — janela pelo instante de FECHAMENTO.
      const fim = ev[i + 1].at;
      for (const j of janelas) if (fim > T - j.ms && fim <= T) a.rec.get(j.w).push(dt);
    }
    // Status as-of: o destino do ultimo evento sobrevivente; so o evento de criacao => "criada".
    const status = ev.length === 1 ? "criada" : ev.at(-1).destino;
    const ultimo = ev.at(-1).at;
    if (!status) continue;
    if (!TERMINAIS.has(status)) {
      // retrospectiva.js:127-133 — o intervalo AINDA ABERTO entra na soma cumulativa.
      const aberto = Math.max(0, T - ultimo);
      const a = acc(status);
      a.total_ms += aberto; a.passagens += 1; a.aberto_ms += aberto; a.abertas += 1;
      paradas.push({ id: c.id, estado: status, horas: horas(aberto) });
    }
  }

  paradas.sort((a, b) => b.horas - a.horas);
  const espera = [...porEstado.values()].map((x) => {
    const fechadas = x.passagens - x.abertas;
    const linha = {
      estado: x.estado,
      horas: horas(x.total_ms),
      passagens: x.passagens,
      media_horas: horas(x.total_ms / x.passagens),
      abertas: x.abertas,
      aberto_horas: horas(x.aberto_ms),
      // RC-T-072 achado 2: denominador simetrico, so passagens fechadas.
      media_horas_fechadas: fechadas > 0 ? horas((x.total_ms - x.aberto_ms) / fechadas) : null,
      janela: {},
    };
    for (const j of janelas) {
      const v = x.rec.get(j.w);
      linha.janela[j.w] = {
        n: v.length,
        cobertura: x.passagens ? v.length / x.passagens : null,
        media_recente_horas: v.length ? horas(v.reduce((s, d) => s + d, 0) / v.length) : null,
        // RC-T-072 achado 1, menor conserto: a forma da janela junto com a media.
        mediana_recente_horas: v.length ? horas(mediana(v)) : null,
        max_recente_horas: v.length ? horas(Math.max(...v)) : null,
      };
    }
    return linha;
  }).sort((a, b) => b.horas - a.horas);

  return { em: new Date(T).toISOString(), espera_por_estado: espera, gargalo: espera[0] || null, paradas };
}

// ---------------------------------------------------------------------------------------
// Entrada: a cadeia congelada, em vez de `carregarCadeias` (que varre a arvore viva).
// Formato: `tarefa,ocorrido_em,estado_destino`; terceiro campo vazio no evento de criacao.
// ---------------------------------------------------------------------------------------
function cadeiasDoCsv(texto) {
  const porTarefa = new Map();
  let linhas = 0;
  for (const bruta of texto.split(/\r?\n/)) {
    const linha = bruta.trim();
    if (!linha) continue;
    linhas += 1;
    const partes = linha.split(",");
    const id = partes[0];
    const at = partes[1];
    const destino = partes[2] || "";
    if (!porTarefa.has(id)) porTarefa.set(id, { id, eventos: [] });
    porTarefa.get(id).eventos.push({ at: Date.parse(at), destino: destino || null });
  }
  // A ordem dentro de cada tarefa e a do arquivo, que e a ordem de sequencia dos eventos.
  return { cadeias: [...porTarefa.values()], linhas };
}

// ---------------------------------------------------------------------------------------
// Os oito pontos e os oito `T`, ambos PRE-REGISTRADOS fora desta tarefa.
//   rotulo e (horas, passagens, media_horas): RES-T-047 secao 4, congelada no bundle.
//   `T` calibrado por minuto: RES-T-072 secao 2, congelada no bundle.
//   (rec2d, n, r): RES-T-072 secao 6, congelada no bundle. So para `criada`.
// ---------------------------------------------------------------------------------------
const PONTOS = [
  { rotulo: "2026-08-12", T: "2026-08-12T22:31:00Z", horas: 193.5, passagens: 34, media: 5.7, rec2d: 9.6, n: 20, r: 1.68 },
  { rotulo: "2026-08-13", T: "2026-08-14T01:21:00Z", horas: 543.9, passagens: 34, media: 16, rec2d: 10.1, n: 22, r: 0.63 },
  { rotulo: "2026-08-14", T: "2026-08-14T23:46:00Z", horas: 785, passagens: 41, media: 19.1, rec2d: 41.8, n: 14, r: 2.19 },
  { rotulo: "2026-08-15", T: "2026-08-15T16:16:00Z", horas: 808, passagens: 41, media: 19.7, rec2d: 32, n: 19, r: 1.62 },
  { rotulo: "2026-08-16", T: "2026-08-16T13:56:00Z", horas: 975, passagens: 52, media: 18.7, rec2d: 26.9, n: 22, r: 1.44 },
  { rotulo: "2026-08-18", T: "2026-08-18T15:16:00Z", horas: 1339.6, passagens: 64, media: 20.9, rec2d: 27.4, n: 16, r: 1.31 },
  { rotulo: "2026-08-19", T: "2026-08-19T03:45:00Z", horas: 1353.2, passagens: 68, media: 19.9, rec2d: 20.7, n: 18, r: 1.04 },
  { rotulo: "2026-08-19 (vivo)", T: "2026-08-19T23:21:00Z", horas: 1359.2, passagens: 71, media: 19.1, rec2d: 14.8, n: 18, r: 0.77 },
];

// Limiar de PRODUCAO, lido de research/ferramentas/retrospectiva.js (bundle) e nao escolhido
// aqui: LIMIARES.janelaRecenteDias = 2, razaoEsperaRecente = 1.5, passagensRecentesMin = 5.
const W = 2;
const RAZAO_MIN = 1.5;
const N_MIN = 5;

const razao = (linha) => {
  const j = linha.janela[W];
  if (j.media_recente_horas == null || !(linha.media_horas > 0)) return null;
  return Math.round((j.media_recente_horas / linha.media_horas) * 100) / 100;
};
const cruza = (linha) => {
  const j = linha.janela[W];
  const r = razao(linha);
  return j.n >= N_MIN && r != null && r >= RAZAO_MIN;
};

const out = [];
const p = (s) => out.push(s === undefined ? "" : s);

// ---------------------------------------------------------------------------------------
// Secao 0 — proveniencia e copia verbatim
// ---------------------------------------------------------------------------------------
const parsed = cadeiasDoCsv(cadeiaBytes.toString("utf8"));
const cadeias = parsed.cadeias;
p("# T-105 — varredura de todos os estados nos oito pontos de RES-T-047 secao 4");
p();
p("## 0.1 Proveniencia da entrada e do instrumento");
p("cadeia congelada .......... " + path.relative(RAIZ, CADEIA).replace(/\\/g, "/"));
p("  sha256 conferido ........ " + cadeiaSha);
p("  bytes ................... " + cadeiaBytes.length);
p("  linhas .................. " + parsed.linhas);
p("  tarefas ................. " + cadeias.length);
const todosAt = cadeias.flatMap((c) => c.eventos.map((e) => e.at)).filter(Number.isFinite);
p("  primeiro evento ......... " + new Date(Math.min.apply(null, todosAt)).toISOString());
p("  ultimo evento ........... " + new Date(Math.max.apply(null, todosAt)).toISOString());
p("replay.js (instrumento) ... " + path.relative(RAIZ, REPLAY).replace(/\\/g, "/"));
p("  sha256 conferido ........ " + replaySha);
p();
p("## 0.2 Copia verbatim do instrumento, pelo extrator canonico");
p("(research/ferramentas/extrair-declaracao-js.js, congelado no bundle)");
{
  const extrator = require(EXTRATOR);
  const extrai = extrator.extrairDeclaracaoJs;
  const origem = replayBytes.toString("utf8");
  const meu = fs.readFileSync(__filename, "utf8");
  const textoDe = (r) => {
    if (typeof r === "string") return r;
    if (!r) return null;
    return r.texto || r.declaracao || r.trecho || r.codigo || r.source || null;
  };
  if (typeof extrai !== "function") {
    p("  NAO AUDITADO: o extrator canonico nao expoe funcao reconhecida (exports: " + Object.keys(extrator).join(", ") + ")");
  } else {
    for (const nome of ["vazaoAsOf", "mediana"]) {
      let ta = null;
      let tb = null;
      try { ta = textoDe(extrai(origem, nome)); } catch (e) { ta = null; }
      try { tb = textoDe(extrai(meu, nome)); } catch (e) { tb = null; }
      if (typeof ta !== "string" || typeof tb !== "string") {
        p("  " + nome + ": NAO AUDITADO — o extrator nao devolveu texto para uma das duas formas");
        continue;
      }
      p("  " + nome + ": bytes " + Buffer.byteLength(ta) + " x " + Buffer.byteLength(tb) + " — " + (ta === tb ? "IDENTICOS" : "DIVERGENTES"));
    }
  }
  // `horas` e `GRADE_W` sao const de uma linha; comparo o texto exato da linha.
  const linhaDe = (txt, marca) => (txt.split("\n").map((l) => l.replace(/\r$/, "")).find((l) => l.indexOf(marca) === 0) || "").trim();
  for (const marca of ["const horas =", "const GRADE_W ="]) {
    const a = linhaDe(origem, marca);
    const b = linhaDe(meu, marca);
    p("  " + marca.slice(6).trim() + " bytes " + Buffer.byteLength(a) + " x " + Buffer.byteLength(b) + " — " + (a === b && a ? "IDENTICOS" : "DIVERGENTES"));
  }
}
p();

// ---------------------------------------------------------------------------------------
// Secao 1 — GROUND TRUTH, antes de qualquer numero novo (papel, secao 3)
// ---------------------------------------------------------------------------------------
const asof = PONTOS.map((pt) => ({ pt, v: vazaoAsOf(cadeias, Date.parse(pt.T)) }));

p("## 1. Ground truth — o estado `criada` nos oito pontos");
p();
p("### 1.1 Contra RES-T-047 secao 4 (horas / passagens / media_horas)");
p();
p("| ponto | T | pub horas | obt horas | pub pass | obt pass | pub media | obt media | confere |");
p("|---|---|--:|--:|--:|--:|--:|--:|---|");
let celulas1 = 0;
let iguais1 = 0;
for (const item of asof) {
  const c = item.v.espera_por_estado.find((x) => x.estado === "criada");
  const ok = [c.horas === item.pt.horas, c.passagens === item.pt.passagens, c.media_horas === item.pt.media];
  celulas1 += 3;
  iguais1 += ok.filter(Boolean).length;
  p("| " + item.pt.rotulo + " | " + item.pt.T + " | " + item.pt.horas + " | " + c.horas + " | " + item.pt.passagens + " | " + c.passagens + " | " + item.pt.media + " | " + c.media_horas + " | " + (ok.every(Boolean) ? "sim" : ok.map((x) => (x ? "." : "X")).join("")) + " |");
}
p();
p("celulas conferidas: " + celulas1 + " — iguais: " + iguais1 + " — divergentes: " + (celulas1 - iguais1));
p();

p("### 1.2 Contra RES-T-072 secao 6 (media_recente_horas em W=2d, n, r) — so `criada`");
p();
p("| ponto | pub rec2d | obt rec2d | pub n | obt n | pub r | obt r | criada e top-1? | confere |");
p("|---|--:|--:|--:|--:|--:|--:|---|---|");
let celulas2 = 0;
let iguais2 = 0;
let topCriada = 0;
for (const item of asof) {
  const c = item.v.espera_por_estado.find((x) => x.estado === "criada");
  const j = c.janela[W];
  const r = razao(c);
  const ok = [j.media_recente_horas === item.pt.rec2d, j.n === item.pt.n, r === item.pt.r];
  celulas2 += 3;
  iguais2 += ok.filter(Boolean).length;
  const eTop = item.v.gargalo.estado === "criada";
  if (eTop) topCriada += 1;
  p("| " + item.pt.rotulo + " | " + item.pt.rec2d + " | " + j.media_recente_horas + " | " + item.pt.n + " | " + j.n + " | " + item.pt.r + " | " + r + " | " + (eTop ? "sim" : "nao (" + item.v.gargalo.estado + ")") + " | " + (ok.every(Boolean) ? "sim" : ok.map((x) => (x ? "." : "X")).join("")) + " |");
}
p();
p("celulas conferidas: " + celulas2 + " — iguais: " + iguais2 + " — divergentes: " + (celulas2 - iguais2));
p("`criada` e o top-1 por soma vitalicia em " + topCriada + " dos 8 pontos");
p();

// ---------------------------------------------------------------------------------------
// Secao 2 — A VARREDURA. Todos os estados, todos os pontos.
// ---------------------------------------------------------------------------------------
p("## 2. Varredura — todos os estados, nos oito pontos, limiar de producao");
p("(W = " + W + "d, r >= " + RAZAO_MIN + ", n >= " + N_MIN + "; r = media_recente_horas / media_horas do MESMO estado)");
p();
const conjuntos = [];
for (const item of asof) {
  p("### " + item.pt.rotulo + "  —  T = " + item.pt.T);
  p();
  p("| estado | horas | pass | media_h | n(2d) | rec2d | r | cruza | top-1 |");
  p("|---|--:|--:|--:|--:|--:|--:|---|---|");
  for (const linha of item.v.espera_por_estado) {
    const j = linha.janela[W];
    const r = razao(linha);
    p("| " + linha.estado + " | " + linha.horas + " | " + linha.passagens + " | " + linha.media_horas + " | " + j.n + " | " + (j.media_recente_horas === null ? "—" : j.media_recente_horas) + " | " + (r === null ? "—" : r) + " | " + (cruza(linha) ? "**SIM**" : "nao") + " | " + (linha === item.v.espera_por_estado[0] ? "TOP-1" : "") + " |");
  }
  const cruzam = item.v.espera_por_estado.filter(cruza).map((x) => x.estado);
  const top = item.v.gargalo.estado;
  conjuntos.push({ rotulo: item.pt.rotulo, cruzam: cruzam, top: top, topCruza: cruza(item.v.gargalo) });
  p();
  p("conjunto que cruza: {" + (cruzam.join(", ") || "vazio") + "}  —  top-1: " + top + "  —  o top-1 cruza? " + (cruza(item.v.gargalo) ? "sim" : "nao"));
  p();
}

// ---------------------------------------------------------------------------------------
// Secao 3 — resposta ao criterio de morte, na forma pre-registrada
// ---------------------------------------------------------------------------------------
p("## 3. Criterio de morte");
p();
p("Pre-registrado em tarefa.md: \"Se o conjunto de estados que cruza o limiar for identico ao");
p("top-1 nos oito pontos, a varredura nao acrescenta informacao e a tarefa falhou.\"");
p();
p("| ponto | conjunto que cruza | tamanho | top-1 | conjunto == {top-1}? |");
p("|---|---|--:|---|---|");
let identicos = 0;
for (const c of conjuntos) {
  const ident = c.cruzam.length === 1 && c.cruzam[0] === c.top;
  if (ident) identicos += 1;
  p("| " + c.rotulo + " | {" + (c.cruzam.join(", ") || "vazio") + "} | " + c.cruzam.length + " | " + c.top + " | " + (ident ? "SIM" : "NAO") + " |");
}
p();
p("pontos em que o conjunto e identico ao top-1: " + identicos + " de 8");
p("veredito do criterio de morte: " + (identicos === 8 ? "FALHOU (a varredura nao acrescenta informacao)" : "NAO FALHOU (a varredura acrescenta informacao em pelo menos um ponto)"));
p();
p("Contagem auxiliar, que o criterio nao pede mas a leitura exige:");
{
  const semTop = conjuntos.filter((c) => !c.topCruza && c.cruzam.length > 0);
  const soTop = conjuntos.filter((c) => c.cruzam.length === 1 && c.cruzam[0] === c.top);
  const vazios = conjuntos.filter((c) => c.cruzam.length === 0);
  const perdidos = conjuntos.map((c) => c.cruzam.filter((e) => e !== c.top).length);
  p("  pontos com conjunto VAZIO ......................... " + vazios.length + " (" + (vazios.map((c) => c.rotulo).join(", ") || "—") + ")");
  p("  pontos em que o TOP-1 nao cruza mas outro cruza ... " + semTop.length + " (" + (semTop.map((c) => c.rotulo).join(", ") || "—") + ")");
  p("  pontos em que so o top-1 cruza .................... " + soTop.length + " (" + (soTop.map((c) => c.rotulo).join(", ") || "—") + ")");
  p("  estados NAO-top-1 que cruzam, por ponto ........... " + perdidos.join(" / ") + "  (soma " + perdidos.reduce((a, b) => a + b, 0) + ")");
  const so = new Set(conjuntos.reduce((acc, c) => acc.concat(c.cruzam.filter((e) => e !== c.top)), []));
  p("  estados distintos invisiveis ao alarme atual ...... {" + (Array.from(so).join(", ") || "vazio") + "}");
}
p();

// ---------------------------------------------------------------------------------------
// Secao 4 — controle shuffle (papel, secao 4). 30 seeds.
// Embaralha QUAL `dt` pertence a cada instante de fechamento, DENTRO de cada estado,
// preservando a marginal dos `dt` e o conjunto de instantes — mesmo controle de RES-T-072
// secao 7, agora sobre a varredura inteira em vez de so o top-1.
// ---------------------------------------------------------------------------------------
function xorshift(seed) {
  let x = seed >>> 0 || 1;
  return function () {
    x ^= x << 13; x >>>= 0;
    x ^= x >>> 17;
    x ^= x << 5; x >>>= 0;
    return x / 4294967296;
  };
}

// Reconstroi as passagens FECHADAS por estado ate T (as mesmas que alimentam a janela) e o
// acrescimo ABERTO por estado, para poder permutar a associacao (instante de fechamento) <->
// (dt) dentro de cada estado sem mexer em mais nada.
function passagensAsOf(cadeias, T) {
  const porEstado = new Map();
  const abertoDe = new Map();
  for (const c of cadeias) {
    const ev = c.eventos.filter((e) => Number.isFinite(e.at) && e.at <= T);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      const estado = i === 0 ? "criada" : ev[i].destino;
      const dt = ev[i + 1].at - ev[i].at;
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      if (!porEstado.has(estado)) porEstado.set(estado, []);
      porEstado.get(estado).push({ fim: ev[i + 1].at, dt: dt });
    }
    const status = ev.length === 1 ? "criada" : ev.at(-1).destino;
    if (!status || TERMINAIS.has(status)) continue;
    const aberto = Math.max(0, T - ev.at(-1).at);
    if (!abertoDe.has(status)) abertoDe.set(status, { ms: 0, n: 0 });
    abertoDe.get(status).ms += aberto;
    abertoDe.get(status).n += 1;
  }
  return { porEstado: porEstado, abertoDe: abertoDe };
}

function kEmbaralhado(estruturas, rnd, T) {
  let k = 0;
  const janelaMs = W * DIA;
  for (const entrada of estruturas.porEstado) {
    const estado = entrada[0];
    const passagens = entrada[1];
    const dts = passagens.map((x) => x.dt);
    // Fisher-Yates dos `dt`; os instantes `fim` ficam onde estao.
    for (let i = dts.length - 1; i > 0; i -= 1) {
      const j = Math.floor(rnd() * (i + 1));
      const tmp = dts[i]; dts[i] = dts[j]; dts[j] = tmp;
    }
    const ab = estruturas.abertoDe.get(estado) || { ms: 0, n: 0 };
    const totalMs = dts.reduce((s, d) => s + d, 0) + ab.ms;
    const pass = dts.length + ab.n;
    if (!pass) continue;
    const mediaH = horas(totalMs / pass);
    const naJanela = [];
    for (let i = 0; i < passagens.length; i += 1) {
      if (passagens[i].fim > T - janelaMs && passagens[i].fim <= T) naJanela.push(dts[i]);
    }
    if (naJanela.length < N_MIN || !(mediaH > 0)) continue;
    const recH = horas(naJanela.reduce((s, d) => s + d, 0) / naJanela.length);
    const r = Math.round((recH / mediaH) * 100) / 100;
    if (r >= RAZAO_MIN) k += 1;
  }
  return k;
}

const M = 30;
p("## 4. Controle shuffle — " + M + " seeds, sobre a varredura inteira");
p();
p("Embaralha QUAL `dt` pertence a cada instante de fechamento, DENTRO de cada estado,");
p("preservando a marginal dos `dt` e o conjunto de instantes. Mede `k` = quantos estados");
p("cruzam o limiar naquele ponto. Mesmo controle de RES-T-072 secao 7, agora sobre a lista");
p("inteira de estados em vez de so o top-1.");
p();
p("| ponto | k real | media k shuffle | sigma | min | max | k real acima das " + M + "? |");
p("|---|--:|--:|--:|--:|--:|---|");
const distribuicoes = [];
for (let idx = 0; idx < asof.length; idx += 1) {
  const T = Date.parse(asof[idx].pt.T);
  const estruturas = passagensAsOf(cadeias, T);
  const kReal = conjuntos[idx].cruzam.length;
  const ks = [];
  for (let s = 1; s <= M; s += 1) ks.push(kEmbaralhado(estruturas, xorshift(s * 2654435761), T));
  const media = ks.reduce((a, b) => a + b, 0) / M;
  const sigma = Math.sqrt(ks.reduce((a, b) => a + Math.pow(b - media, 2), 0) / M);
  const mn = Math.min.apply(null, ks);
  const mx = Math.max.apply(null, ks);
  distribuicoes.push({ rotulo: asof[idx].pt.rotulo, ks: ks });
  p("| " + asof[idx].pt.rotulo + " | " + kReal + " | " + media.toFixed(2) + " | " + sigma.toFixed(2) + " | " + mn + " | " + mx + " | " + (kReal > mx ? "SIM" : "nao") + " |");
}
p();
p("M = " + M + " realizacoes; percentil extremo resolvivel = 1 - 1/" + M + " = p" + ((1 - 1 / M) * 100).toFixed(1) + ".");
p("Nada aqui sustenta afirmacao a p99.");
p();
p("### 4.1 Distribuicao bruta de k por ponto (as " + M + " realizacoes)");
for (const d of distribuicoes) {
  const cont = {};
  for (const k of d.ks) cont[k] = (cont[k] || 0) + 1;
  p("  " + d.rotulo + " ".repeat(Math.max(1, 20 - d.rotulo.length)) + Object.keys(cont).sort((a, b) => a - b).map((k) => "k=" + k + ":" + cont[k]).join("  "));
}
p();

// ---------------------------------------------------------------------------------------
// Secao 5 — anomalias que o programa detecta sozinho (papel, secao 7)
// ---------------------------------------------------------------------------------------
p("## 5. Deteccao automatica de anomalia");
p();
p("### 5.1 Razao explosiva por denominador pequeno");
p("(estados que cruzam com media_horas <= 1h: a razao pode ser artefato do piso de 0,1h de horas())");
let achouPiso = false;
for (const item of asof) {
  for (const linha of item.v.espera_por_estado) {
    if (cruza(linha) && linha.media_horas <= 1) {
      achouPiso = true;
      p("  " + item.pt.rotulo + ": " + linha.estado + " media_horas=" + linha.media_horas + " rec2d=" + linha.janela[W].media_recente_horas + " r=" + razao(linha) + " n=" + linha.janela[W].n);
    }
  }
}
if (!achouPiso) p("  nenhum estado que cruza tem media_horas <= 1h");
p();
p("### 5.2 Identidade do top-1 ao longo dos oito pontos");
p("  sequencia: " + asof.map((a) => a.v.gargalo.estado).join(" / "));
let trocas = 0;
for (let i = 1; i < asof.length; i += 1) if (asof[i].v.gargalo.estado !== asof[i - 1].v.gargalo.estado) trocas += 1;
p("  trocas dentro dos oito pontos: " + trocas);
p();
p("### 5.3 Estados presentes por ponto");
for (const item of asof) {
  p("  " + item.pt.rotulo + " ".repeat(Math.max(1, 20 - item.pt.rotulo.length)) + item.v.espera_por_estado.length + " estados: " + item.v.espera_por_estado.map((x) => x.estado).join(", "));
}
p();
p("### 5.4 Forma da grandeza (RC-T-072 achado 1): media contra mediana, so nos estados que cruzam");
p("| ponto | estado | rec2d media | rec2d mediana | r(media) | r(mediana) | cruza sob mediana? |");
p("|---|---|--:|--:|--:|--:|---|");
for (const item of asof) {
  for (const linha of item.v.espera_por_estado) {
    if (!cruza(linha)) continue;
    const j = linha.janela[W];
    const rMed = j.mediana_recente_horas != null && linha.media_horas > 0 ? Math.round((j.mediana_recente_horas / linha.media_horas) * 100) / 100 : null;
    p("| " + item.pt.rotulo + " | " + linha.estado + " | " + j.media_recente_horas + " | " + j.mediana_recente_horas + " | " + razao(linha) + " | " + (rMed === null ? "—" : rMed) + " | " + (rMed !== null && rMed >= RAZAO_MIN ? "sim" : "nao") + " |");
  }
}
p();
p("### 5.5 `criada` (o top-1) sob as duas formas, nos oito pontos");
p("Existe para que a leitura de 8.2 do resultado nao dependa de extrapolacao: se RC-T-072");
p("achado 1 for resolvido a favor da mediana, e este `r` que decide se o top-1 passa a cruzar");
p("nos pontos em que hoje nao cruza.");
p("| ponto | media_h | rec2d media | r(media) | rec2d mediana | r(mediana) | cruza(media) | cruza(mediana) |");
p("|---|--:|--:|--:|--:|--:|---|---|");
for (const item of asof) {
  const c = item.v.espera_por_estado.find((x) => x.estado === "criada");
  const j = c.janela[W];
  const rMed = j.mediana_recente_horas != null && c.media_horas > 0 ? Math.round((j.mediana_recente_horas / c.media_horas) * 100) / 100 : null;
  p("| " + item.pt.rotulo + " | " + c.media_horas + " | " + j.media_recente_horas + " | " + razao(c) + " | " + j.mediana_recente_horas + " | " + (rMed === null ? "—" : rMed) + " | " + (cruza(c) ? "SIM" : "nao") + " | " + (rMed !== null && j.n >= N_MIN && rMed >= RAZAO_MIN ? "SIM" : "nao") + " |");
}
p();

if (require.main === module) process.stdout.write(out.join("\n") + "\n");

// Interface reutilizavel. `vazaoAsOf`, `mediana`, `horas` e `GRADE_W` sao a copia verbatim de
// replay.js (T-106) e ficam expostos para que o proximo a medir nao reimplemente o instrumento
// — que e a razao pela qual replay.js existe (RC-T-072 achado 3). `cadeiasDoCsv`,
// `passagensAsOf` e `kEmbaralhado` sao desta tarefa: leitura de cadeia congelada em CSV,
// reconstrucao das passagens fechadas por estado, e o controle shuffle sobre a varredura.
// `PONTOS`, `W`, `RAZAO_MIN` e `N_MIN` sao os valores pre-registrados fora desta tarefa.
// `relatorio` e a saida bruta ja renderizada, para quem quiser conferir sem re-executar.
module.exports = {
  GRADE_W: GRADE_W,
  PONTOS: PONTOS,
  W: W,
  RAZAO_MIN: RAZAO_MIN,
  N_MIN: N_MIN,
  horas: horas,
  mediana: mediana,
  vazaoAsOf: vazaoAsOf,
  cadeiasDoCsv: cadeiasDoCsv,
  passagensAsOf: passagensAsOf,
  kEmbaralhado: kEmbaralhado,
  xorshift: xorshift,
  razao: razao,
  cruza: cruza,
  cadeias: cadeias,
  conjuntos: conjuntos,
  relatorio: out.join("\n") + "\n",
};
