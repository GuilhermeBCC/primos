#!/usr/bin/env node
"use strict";
/*
research-meta:
  id: COD-T-124-derivar-piso-e-argmin
  tipo_documento: evidencia.codigo
  autoria: Guilherme Farias Lima
  tarefa: T-124 (reentrega, 2026-10-05)
  entradas: bundle/arquivos/research/tarefas/T-124/outbox/tabelas/medicao.txt (v1, sha256 0b6ddd6d...)
            bundle/arquivos/research/tarefas/T-169/outbox/resultado.md (sha256 9f1c55d4...)
  saida: stdout (gravar em outbox/tabelas/piso-e-argmin.txt)
*/
// T-124 — reentrega. Deriva, SEM experimento novo, as duas tabelas que o reescopo pede
// (Instrucoes R1 e R2) e o residuo opcional pre-registrado, lendo SOMENTE numeros ja publicados
// nas copias congeladas do bundle. Nao chama medir-p25.js e nao toca a cadeia.
//
// Uso:  node outbox/codigo/derivar-piso-e-argmin.js > outbox/tabelas/piso-e-argmin.txt
// (a partir de research/tarefas/T-124/)

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const TASK = path.resolve(__dirname, "..", "..");
const ARQ = path.join(TASK, "bundle", "arquivos", "research", "tarefas");
const MED = path.join(ARQ, "T-124", "outbox", "tabelas", "medicao.txt");
const RES169 = path.join(ARQ, "T-169", "outbox", "resultado.md");
const SHA = {
  [MED]: "0b6ddd6dba8cf4e6dce6d4bab1b5f65cd12354d386ca86f15d6ea1339503949e",
  [RES169]: "9f1c55d41d120531a3c123c8bd73190b10fc345a4a3a17331f1a8044ce5c24f4",
};
const WS = ["0.5", "1", "2", "3", "5", "7", "10"];

function ler(caminho) {
  const buf = fs.readFileSync(caminho);
  const h = crypto.createHash("sha256").update(buf).digest("hex");
  if (h !== SHA[caminho]) throw new Error(`sha256 diverge em ${caminho}: ${h}`);
  return { texto: buf.toString("utf8").replace(/\r\n/g, "\n"), sha: h };
}

function trecho(texto, inicio, fim) {
  const a = texto.indexOf(inicio);
  if (a < 0) throw new Error(`marcador ausente: ${inicio}`);
  const b = fim ? texto.indexOf(fim, a + inicio.length) : texto.length;
  if (b < 0) throw new Error(`marcador ausente: ${fim}`);
  return texto.slice(a, b);
}

function linhasTabela(bloco, ncol) {
  return bloco.split("\n").filter((l) => /^\|\s*[0-9]/.test(l))
    .map((l) => l.split("|").slice(1, -1).map((c) => c.trim()))
    .filter((c) => c.length === ncol);
}

const num = (s) => Number(String(s).replace("−", "-").replace(",", "."));

// ---------- leitura de medicao.txt v1 ----------
function lerConjunto(med, rotulo, proximo) {
  const bloco = trecho(med, `### ${rotulo} (`, `### ${proximo}`);
  const [tab, tab2] = bloco.split(`fneg2 de ${rotulo}`);
  const curvas = {};
  for (const est of ["m25", "med25", "fneg"]) for (const w of WS) curvas[`${est} W=${w}`] = new Array(5).fill(null);
  for (const c of linhasTabela(tab, 11)) {
    const k = Number(c[0]), w = c[2];
    curvas[`m25 W=${w}`][k] = num(c[3]);
    curvas[`med25 W=${w}`][k] = num(c[5]);
    curvas[`fneg W=${w}`][k] = num(c[6]);
  }
  curvas.fneg2 = new Array(5).fill(null);
  for (const c of linhasTabela(tab2, 9)) curvas.fneg2[Number(c[0])] = num(c[2]);
  for (const [nome, v] of Object.entries(curvas)) if (v.some((x) => x === null || Number.isNaN(x))) throw new Error(`curva incompleta ${rotulo} ${nome}`);
  return curvas;
}

function lerF19Sec4(med) {
  const bloco = trecho(med, "## 4. GROUND TRUTH NIVEL 3", "## 5.");
  const D1 = [], D2 = [];
  for (const c of linhasTabela(bloco, 7)) { D1[Number(c[0])] = num(c[2]); D2[Number(c[0])] = num(c[4]); }
  return { D1, D2 };
}

function lerDPublicado(med) {
  const d = {};
  const p = trecho(med, "### 12.1 PRIMARIA", "### 12.1b");
  const m = /D\s+= max_k .*?= ([0-9.]+), em k_D = (\d)/.exec(p);
  d.fneg2 = { D: num(m[1]), kD: Number(m[2]) };
  const s = trecho(med, "### 12.2 SECUNDARIAS", "## 12.3");
  for (const l of s.split("\n")) {
    const c = l.split("|").slice(1, -1).map((x) => x.trim());
    if (c.length === 9 && /^(m25|med25|fneg)$/.test(c[0])) d[`${c[0]} W=${c[1]}`] = { D: num(c[2]), kD: Number(c[3]) };
  }
  return d;
}

function lerPasso121b(med) {
  const b = trecho(med, "### 12.1b", "### 12.2");
  return linhasTabela(b, 3).map((c) => num(c[2]));
}

function lerN1fneg2(med) {
  const b = trecho(med, "### 13.1 N1 — fneg2", "### 13.1b");
  return linhasTabela(b, 8).map((c) => ({ k: Number(c[0]), media: num(c[2]), sd: num(c[3]), d1: num(c[6]) }));
}

// ---------- leitura de RES-T-169 ----------
function lerN1fneg(med) {
  const b = trecho(med, "### 13.2 N1", "### 13.3");
  const c = {};
  for (const l of b.split("\n")) {
    const x = l.split("|").slice(1, -1).map((y) => y.trim());
    if (x.length === 8 && x[0] === "fneg") { (c[x[1]] = c[x[1]] || [])[Number(x[2])] = num(x[3]); }
  }
  for (const w of WS) if (!c[w] || c[w].length !== 5) throw new Error(`N1 fneg W=${w} incompleta`);
  return c;
}

function lerF19T169(res) {
  const b4 = trecho(res, "## 4. A medicao", "## 5.");
  const f = { D1: [], D2: [], I3: [], I4: [] };
  for (const c of linhasTabela(b4, 6)) { const k = Number(c[0]); f.D1[k] = num(c[2]); f.D2[k] = num(c[3]); f.I3[k] = num(c[4]); f.I4[k] = num(c[5]); }
  const b5 = trecho(res, "## 5. Q1", "## 6.");
  const argPub = {};
  for (const l of b5.split("\n")) {
    const c = l.split("|").slice(1, -1).map((x) => x.trim());
    if (c.length === 6 && /^(D1|D2|I3|I4)$/.test(c[0])) argPub[c[0]] = Number(c[2]);
  }
  return { f, argPub };
}

// ---------- aritmetica ----------
const r4 = (x) => (Math.round(x * 1e4) / 1e4).toFixed(4);
const pct = (x) => (100 * x).toFixed(2) + " %";
function argmin(v) { let k = 0; for (let i = 1; i < v.length; i += 1) if (v[i] < v[k]) k = i; return k; }
function argmax(v) { let k = 0; for (let i = 1; i < v.length; i += 1) if (v[i] > v[k]) k = i; return k; }

function piso(v) {
  const s = [1, 2, 3, 4].map((j) => v[j] - v[j - 1]);
  const amp = Math.max(...v) - Math.min(...v);
  const cresc = s.every((x) => x > 0), decr = s.every((x) => x < 0);
  const a = s.map(Math.abs);
  let pmin, pmax, sentido;
  if (cresc) { sentido = "crescente"; pmin = Math.min(a[0], a[1], a[2]); pmax = Math.min(a[1], a[2], a[3]); }
  else if (decr) { sentido = "decrescente"; pmin = Math.min(a[1], a[2], a[3]); pmax = Math.min(a[0], a[1], a[2]); }
  else { sentido = "NAO MONOTONA"; pmin = 0; pmax = 0; }
  return { s, amp, sentido, pmin, pmax, global: Math.min(...a) };
}

function featureF19(v) {
  const k = argmin(v);
  const interior = k >= 1 && k <= 3;
  const P = interior ? Math.min(v[k - 1], v[k + 1]) - v[k] : null;
  const amp = Math.max(...v) - Math.min(...v);
  return { k, interior, P, amp, frac: interior ? P / amp : null };
}

function ajusteAfim(v) {
  const n = v.length, xs = v.map((_, i) => i);
  const mx = xs.reduce((a, b) => a + b, 0) / n, my = v.reduce((a, b) => a + b, 0) / n;
  let sxy = 0, sxx = 0;
  for (let i = 0; i < n; i += 1) { sxy += (xs[i] - mx) * (v[i] - my); sxx += (xs[i] - mx) ** 2; }
  const b = sxy / sxx, a = my - b * mx;
  return v.map((y, i) => y - (a + b * i));
}

function main() {
  const out = [];
  const p = (...x) => out.push(x.join(""));
  const med = ler(MED), res = ler(RES169);
  p("# T-124 reentrega — piso de deteccao de Q1 e argmin de f19 por conjunto, derivados de numero publicado");
  p("");
  p("entradas (sha256 conferido antes de ler; aborta se divergir):");
  p(`  ${path.relative(TASK, MED).replace(/\\/g, "/")}  ${med.sha}`);
  p(`  ${path.relative(TASK, RES169).replace(/\\/g, "/")}  ${res.sha}`);
  p("nenhum experimento rodado: todo numero abaixo e aritmetica sobre as duas entradas.");
  p("");

  const C = { D1: lerConjunto(med.texto, "D1", "D2"), D2: lerConjunto(med.texto, "D2", "I3") };
  const f19med = lerF19Sec4(med.texto);
  const Dpub = lerDPublicado(med.texto);
  const passo121b = lerPasso121b(med.texto);
  const n1 = lerN1fneg2(med.texto);
  const n1w = lerN1fneg(med.texto);
  const t169 = lerF19T169(res.texto);
  const nomes = Object.keys(C.D1).filter((n) => n !== "fneg2"); // as 21 secundarias; fneg2 entra a parte
  if (nomes.length !== 21) throw new Error(`esperava 21 secundarias, achei ${nomes.length}`);

  // ---------- 0. ground truth da leitura ----------
  p("## 0. GROUND TRUTH DA LEITURA (Instrucoes sec. 4) — confere LEITURA de numero publicado, nao a medicao");
  p("");
  let ok = 0, total = 0;
  const conf = (rot, a, b, tol = 5e-5) => { total += 1; const bate = Math.abs(a - b) <= tol; if (bate) ok += 1; p(`  ${bate ? "OK " : "XX "} ${rot}: obtido ${a} publicado ${b}`); return bate; };
  for (const cj of ["D1", "D2"]) for (let k = 0; k < 5; k += 1) conf(`(a) f19 ${cj} k=${k} medicao sec.4 x RES-T-169 sec.4`, f19med[cj][k], t169.f[cj][k]);
  const sec10 = linhasTabela(trecho(med.texto, "## 10. DISPERSAO", "## 11."), 9);
  for (const c of sec10) { const k = Number(c[0]); conf(`(b) fneg2 D1 k=${k} sec.9 x sec.10`, C.D1.fneg2[k], num(c[2])); conf(`(b) fneg2 D2 k=${k} sec.9 x sec.10`, C.D2.fneg2[k], num(c[3])); }
  for (const nome of ["fneg2", ...nomes]) {
    const d = C.D1[nome].map((x, k) => Math.abs(x - C.D2[nome][k]));
    const kD = d.indexOf(Math.max(...d));
    conf(`(c) D de ${nome} recomputado de sec.9 x sec.12`, Number(r4(Math.max(...d))), Dpub[nome].D, 1.5e-4);
    total += 1; if (kD === Dpub[nome].kD) ok += 1; else p(`  XX  (c) k_D de ${nome}: obtido ${kD} publicado ${Dpub[nome].kD}`);
  }
  const ps = piso(C.D1.fneg2).s;
  for (let j = 0; j < 4; j += 1) conf(`(c') passo fneg2 D1 ${j}->${j + 1} recomputado x sec.12.1b`, Number(r4(ps[j])), passo121b[j], 1.5e-4);
  for (const cj of ["D1", "D2", "I3", "I4"]) { total += 1; const k = argmin(t169.f[cj]); const bate = k === t169.argPub[cj]; if (bate) ok += 1; p(`  ${bate ? "OK " : "XX "} (d) argmin f19 ${cj} recomputado de RES-T-169 sec.4: ${k}; publicado sec.5: ${t169.argPub[cj]}`); }
  p("");
  p(`conferencias: ${ok} de ${total}. Elas cobrem a LEITURA (parse e aritmetica de D/passos/argmin) contra o`);
  p("que as proprias entradas publicam; nao revalidam a medicao da v1 (que nao foi rodada de novo).");
  if (ok !== total) { process.stdout.write(out.join("\n") + "\n"); throw new Error("ground truth da leitura falhou: nenhum numero abaixo vale"); }
  p("");

  // ---------- 1. feature de f19 ----------
  p("## 1. A FEATURE DE f19, por conjunto — P_f19 = min(vizinhos) - f19(k*) no argmin interior k*; fracao = P_f19 / (max-min)");
  p("");
  p("| conjunto | fonte | f19 k=0..4 | argmin | interior | P_f19 | amplitude | P_f19/amplitude |");
  p("|---|---|---|--:|:-:|--:|--:|--:|");
  const feat = {};
  for (const cj of ["D1", "D2", "I3", "I4"]) {
    const v = cj === "D1" || cj === "D2" ? f19med[cj] : t169.f[cj];
    const f = featureF19(v); feat[cj] = f;
    p(`| ${cj} | ${cj.startsWith("D") ? "medicao v1 sec.4" : "RES-T-169 sec.4"} | ${v.map(r4).join(" / ")} | ${f.k} | ${f.interior ? "sim" : "nao"} | ${f.interior ? r4(f.P) : "—"} | ${r4(f.amp)} | ${f.interior ? pct(f.frac) : "—"} |`);
  }
  p("");

  // ---------- 2. R2: regra dos dois conjuntos aplicada a f19 ----------
  p("## 2. R2 — argmin de f19 sob a MESMA regra dos dois conjuntos aplicada as 22 curvas de P25");
  p("");
  const kD1 = feat.D1.k, kD2 = feat.D2.k;
  const interiorNosDois = feat.D1.interior && feat.D2.interior && kD1 === kD2;
  p(`D1 (decide): argmin k=${kD1}; D2 (decide): argmin k=${kD2}; I3 (informa): k=${feat.I3.k}; I4 (informa): k=${feat.I4.k}`);
  p(`mesmo k interior em D1 e D2: ${interiorNosDois ? "SIM" : "NAO"}`);
  p(`criterio de morte do achado 2 de OP-663 (cai se D1 e D2 derem o mesmo k interior): ${interiorNosDois ? "DISPAROU — o achado 2 cai" : "NAO disparou — o achado 2 fica de pe"}`);
  const argmaxF = ["D1", "D2"].map((cj) => argmax(f19med[cj]));
  p(`(argmax de f19: D1 k=${argmaxF[0]}, D2 k=${argmaxF[1]} — borda)`);
  p("");

  // ---------- 3. R1: piso por curva ----------
  p("## 3. R1 — piso de deteccao de Q1 por curva, em D1 e em D2");
  p("");
  p("piso_min: menor |passo| a vencer para criar MINIMO interior (crescente: s1,s2,s3 — os que CHEGAM em k; decrescente: s2,s3,s4).");
  p("piso_max: o analogo para MAXIMO interior (crescente: s2,s3,s4; decrescente: s1,s2,s3). global: min |s_j| (o 'passo minimo' de 12.1b).");
  p("D: o publicado em medicao.txt sec.12 (|D1-D2| maximo da curva), igual nos dois conjuntos.");
  p(`fracao de f19 de referencia (OP-663, D1): ${pct(feat.D1.frac)}; em D2: ${pct(feat.D2.frac)}`);
  p("");
  const resumo = {};
  for (const cj of ["D1", "D2"]) {
    p(`### ${cj}`);
    p("");
    p("| curva | sentido | s1 | s2 | s3 | s4 | amplitude | piso_min | piso_max | global | piso_min/amp | piso_max/amp | global/amp | D | piso_min/D | piso_min/amp < f19 " + cj + "? |");
    p("|---|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|:-:|");
    resumo[cj] = [];
    for (const nome of ["fneg2", ...nomes]) {
      const q = piso(C[cj][nome]);
      const D = Dpub[nome].D;
      const abaixo = q.pmin / q.amp < feat[cj].frac;
      resumo[cj].push({ nome, ...q, D, abaixo, abaixoMax: Math.min(q.pmin, q.pmax) / q.amp < feat[cj].frac });
      p(`| ${nome === "fneg2" ? "fneg2 (PRIMARIA)" : nome} | ${q.sentido} | ${q.s.map(r4).join(" | ")} | ${r4(q.amp)} | ${r4(q.pmin)} | ${r4(q.pmax)} | ${r4(q.global)} | ${pct(q.pmin / q.amp)} | ${pct(q.pmax / q.amp)} | ${pct(q.global / q.amp)} | ${r4(D)} | ${(q.pmin / D).toFixed(1)} | ${abaixo ? "SIM" : "nao"} |`);
    }
    p("");
  }
  p("### resumo de R1");
  p("");
  for (const cj of ["D1", "D2"]) {
    const L = resumo[cj];
    const prim = L[0];
    const inf = L.filter((x) => x.nome === "fneg2" || x.nome.startsWith("fneg "));
    if (L.length !== 22) throw new Error(`esperava 22 curvas, achei ${L.length}`);
    const fr = L.map((x) => x.pmin / x.amp).sort((a, b) => a - b);
    const med = (fr[10] + fr[11]) / 2;
    const fg = L.map((x) => x.global / x.amp).sort((a, b) => a - b);
    const medg = (fg[10] + fg[11]) / 2;
    p(`${cj}: primaria fneg2 piso_min/amp = ${pct(prim.pmin / prim.amp)} contra f19 ${pct(feat[cj].frac)} -> razao ${(prim.pmin / prim.amp / feat[cj].frac).toFixed(2)}x; min(piso_min,piso_max)/amp = ${pct(Math.min(prim.pmin, prim.pmax) / prim.amp)}; global/amp = ${pct(prim.global / prim.amp)}`);
    p(`${cj}: piso_min/amp sobre as 22 curvas: minimo ${pct(fr[0])}, mediana ${pct(med)}, maximo ${pct(fr[21])}`);
    p(`${cj}: global/amp sobre as 22 curvas: minimo ${pct(fg[0])}, mediana ${pct(medg)}, maximo ${pct(fg[21])}`);
    const mm = L.filter((x) => /^(m25|med25) /.test(x.nome));
    p(`${cj}: m25/med25 (14 curvas): piso_min/amp ${pct(Math.min(...mm.map((x) => x.pmin / x.amp)))} a ${pct(Math.max(...mm.map((x) => x.pmin / x.amp)))}; global/amp ${pct(Math.min(...mm.map((x) => x.global / x.amp)))} a ${pct(Math.max(...mm.map((x) => x.global / x.amp)))}`);
    p(`${cj}: curvas com piso_min/amp abaixo da fracao de f19: ${L.filter((x) => x.abaixo).length} de 22; das 8 informativas (fneg x7 + fneg2): ${inf.filter((x) => x.abaixo).length} de 8`);
    p(`${cj}: curvas com min(piso_min,piso_max)/amp abaixo da fracao de f19: ${L.filter((x) => x.abaixoMax).length} de 22; das 8 informativas: ${inf.filter((x) => x.abaixoMax).length} de 8`);
    const melhor = inf.slice().sort((a, b) => a.pmin / a.amp - b.pmin / b.amp)[0];
    p(`${cj}: melhor das 8 informativas por piso_min/amp: ${melhor.nome} com ${pct(melhor.pmin / melhor.amp)} (${(melhor.pmin / melhor.amp / feat[cj].frac).toFixed(2)}x a fracao de f19)`);
    p("");
  }
  const prim1 = resumo.D1[0];
  const morte1 = prim1.pmin / prim1.amp < feat.D1.frac;
  p(`criterio de morte do achado 1 de OP-663 (cai se piso_min da primaria em D1 ficar abaixo da fracao de f19 em D1): ${morte1 ? "DISPAROU — o achado 1 cai" : "NAO disparou — o achado 1 fica de pe"}`);
  p("");

  // ---------- 4. opcional: residuo afim ----------
  p("## 4. OPCIONAL PRE-REGISTRADO — Q1 sobre o residuo de ajuste afim em k (minimos quadrados, 5 pontos, pesos iguais)");
  p("");
  p("Regra: extremo interior do residuo somente se o mesmo tipo cair no mesmo k interior em D1 e D2. Aplicada identicamente a f19 e as 8 curvas informativas.");
  p("");
  p("| curva | residuo D1 k=0..4 | residuo D2 k=0..4 | argmin D1/D2 | argmax D1/D2 | min interior nos dois | max interior nos dois | max_k abs(rD1-rD2) |");
  p("|---|---|---|--:|--:|:-:|:-:|--:|");
  const linhasRes = [["f19", f19med.D1, f19med.D2], ["fneg2", C.D1.fneg2, C.D2.fneg2], ...WS.map((w) => [`fneg W=${w}`, C.D1[`fneg W=${w}`], C.D2[`fneg W=${w}`]])];
  let comExtremo = 0;
  const ampRes = [], difRes = [];
  for (const [nome, a, b] of linhasRes) {
    const ra = ajusteAfim(a), rb = ajusteAfim(b);
    const mnA = argmin(ra), mnB = argmin(rb), mxA = argmax(ra), mxB = argmax(rb);
    const mi = mnA === mnB && mnA >= 1 && mnA <= 3, ma = mxA === mxB && mxA >= 1 && mxA <= 3;
    if (nome !== "f19" && (mi || ma)) comExtremo += 1;
    const dd = Math.max(...ra.map((x, k) => Math.abs(x - rb[k])));
    p(`| ${nome} | ${ra.map(r4).join(" / ")} | ${rb.map(r4).join(" / ")} | ${mnA}/${mnB} | ${mxA}/${mxB} | ${mi ? "SIM k=" + mnA : "nao"} | ${ma ? "SIM k=" + mxA : "nao"} | ${r4(dd)} |`);
    if (nome !== "f19") { ampRes.push(Math.max(...ra) - Math.min(...ra), Math.max(...rb) - Math.min(...rb)); difRes.push(dd); }
  }
  p("");
  p(`P25, 8 curvas x 2 conjuntos: amplitude do residuo (max-min sobre k) de ${r4(Math.min(...ampRes))} a ${r4(Math.max(...ampRes))}; max_k abs(rD1-rD2) de ${r4(Math.min(...difRes))} a ${r4(Math.max(...difRes))}`);
  p("");
  p(`curvas informativas de P25 com extremo interior no residuo, sob a regra dos dois conjuntos: ${comExtremo} de 8`);
  const rn1 = ajusteAfim(n1.map((r) => r.media));
  p("");
  p("controle de leitura (NAO pre-registrado, acrescentado ao ver a linha acima — ver resultado.md): o mesmo residuo sobre a MEDIA de <fneg2> sob o nulo N1 (sec. 13.1 da v1), uma curva so:");
  p(`  fneg2: residuo N1 k=0..4: ${rn1.map(r4).join(" / ")}; argmin k=${argmin(rn1)}, argmax k=${argmax(rn1)}`);
  for (const w of WS) { const rr = ajusteAfim(n1w[w]); p(`  fneg W=${w}: residuo N1 k=0..4: ${rr.map(r4).join(" / ")}; argmin k=${argmin(rr)}, argmax k=${argmax(rr)}`); }
  p("");

  // ---------- 5. R7b: duas reguas de N1 ----------
  p("## 5. R7(b) — N1 para fneg2 contra duas reguas (sec. 13.1 da v1, 20 realizacoes)");
  p("");
  p("| k | <fneg2> N1 | fneg2 D1 | diferenca | sd do nulo | dif/sd | erro-padrao da media sd/sqrt(20) | dif/ep | erro binomial da medicao sqrt(p(1-p)/4000) | sd/erro binomial |");
  p("|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|");
  for (const r of n1) {
    const dif = r.d1 - r.media, ep = r.sd / Math.sqrt(20), eb = Math.sqrt(r.d1 * (1 - r.d1) / 4000);
    p(`| ${r.k} | ${r4(r.media)} | ${r4(r.d1)} | ${dif >= 0 ? "+" : ""}${r4(dif)} | ${r4(r.sd)} | ${(dif / r.sd).toFixed(2)} | ${r4(ep)} | ${(dif / ep).toFixed(2)} | ${r4(eb)} | ${(r.sd / eb).toFixed(1)} |`);
  }
  p(`sinal das cinco diferencas: ${n1.map((r) => (r.d1 - r.media >= 0 ? "+" : "-")).join(" ")}`);
  return out.join("\n") + "\n";
}

module.exports = { piso, featureF19, ajusteAfim, argmin, argmax, main };

if (require.main === module) process.stdout.write(main());
