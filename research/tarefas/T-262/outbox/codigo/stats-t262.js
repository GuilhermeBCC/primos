// research-meta
// id: research.tarefas.t-262.stats
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
// Estatisticas de potencia de theta_lin com deriva injetada (T-262). p95 tipo 7 (indice 0,95*(n-1)); IC de Wilson 95% (z=1,959964).
// Uso: node stats-t262.js <dir-saidas> <k> <out_nulo_T255_k.txt> <stats_T255_k.txt> <preregistro-grade-MUORIG> -> escreve em stdout
// Le out_<k>_{V,A,B,C,Wlo,Whi}.txt do <dir-saidas> (linhas BASE, BASEW, DER, GRADE, SEED0, MEANABSV, GT, APV2, ZEROS_P1MOD3).
const fs = require("fs");
const path = require("path");
const q7 = (a, p) => { const s = [...a].sort((x, y) => x - y); const i = p * (s.length - 1), lo = Math.floor(i); return s[lo] + (s[Math.min(lo + 1, s.length - 1)] - s[lo]) * (i - lo); };
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const sd = (a) => { const m = mean(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / (a.length - 1)); };
const lines = (f) => fs.readFileSync(f, "utf8").replace(/\r/g, "").split("\n");
function wilson(k, n) { const z = 1.959964, p = k / n, d = 1 + z * z / n, c = p + z * z / (2 * n), h = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)); return [(c - h) / d, (c + h) / d]; }
const pct = (x) => (100 * x).toFixed(2);
function lerFrag(f) {
  const r = { base: new Map(), basew: new Map(), der: [], grade: [], seed0: null, meanabs: null, fim: false, gt: null };
  for (const l of lines(f)) {
    let m;
    if ((m = l.match(/^BASE (\d+) (\S+) (\S+) (\S+)$/))) r.base.set(+m[1], { mu: +m[2], muTxt: m[2], s2Txt: m[3], th: +m[4], thTxt: m[4] });
    else if ((m = l.match(/^BASEW (\d+) (\S+)$/))) r.basew.set(+m[1], +m[2]);
    else if ((m = l.match(/^DER (\w) (\d+) (\d+) (\S+) (\S+)$/))) r.der.push({ v: m[1], s: +m[2], g: +m[3], mu: +m[4], th: +m[5] });
    else if ((m = l.match(/^GRADE (\d+) (\S+)$/))) r.grade[+m[1]] = +m[2];
    else if (l.startsWith("SEED0 ")) r.seed0 = l.split(" ");
    else if (l.startsWith("MEANABSV ")) r.meanabs = +l.split(" ")[1];
    else if (l.startsWith("FIM_FRAGMENTO")) r.fim = true;
    else if (l.startsWith("GT ")) r.gt = l;
  }
  return r;
}
function main() {
  const [dir, ks, fT255, fS255] = process.argv.slice(2);
  const k = Number(ks), out = [];
  const P = (s) => out.push(s);
  const V = lines(path.join(dir, `out_${k}_V.txt`));
  P(`ESCALA 10^${k}`);
  P(`CONTROLE (a) ${V.find((l) => l.startsWith("GT "))} ; ${V.find((l) => l.startsWith("APV2"))} ; ${V.find((l) => l.startsWith("ZEROS"))}`);
  const piOk = k === 7 ? "GT pi(10000000)=664579" : "GT pi(100000000)=5761455";
  P(`  GT esperado "${piOk}": ${V.some((l) => l === piOk)}`);
  const f = { A: lerFrag(path.join(dir, `out_${k}_A.txt`)), B: lerFrag(path.join(dir, `out_${k}_B.txt`)), C: lerFrag(path.join(dir, `out_${k}_C.txt`)), Wlo: lerFrag(path.join(dir, `out_${k}_Wlo.txt`)), Whi: lerFrag(path.join(dir, `out_${k}_Whi.txt`)) };
  for (const n of Object.keys(f)) if (!f[n].fim) P(`ATENCAO: fragmento ${n} sem linha FIM_FRAGMENTO`);
  const s0ref = k === 7 ? { mu: "-0.00074189", th: "1.0165" } : { mu: "0.00013127", th: "0.8054" };
  P(`CONTROLE (b) SEED0 por fragmento: ${Object.entries(f).map(([n, r]) => `${n} mu ${r.seed0[1]} theta ${r.seed0[3]}`).join(" ; ")} ; esperado mu ${s0ref.mu} theta ${s0ref.th} ; todos iguais: ${Object.values(f).every((r) => r.seed0[1] === s0ref.mu && r.seed0[3] === s0ref.th)}`);
  // (c) base contra T-255 FIX
  const t255 = new Map();
  for (const l of lines(fT255)) { const m = l.match(/^FIX (\d+) (\S+) (\S+) (\S+) (\S+)$/); if (m) t255.set(+m[1], { S2r: m[3], mua: m[4], th: m[5] }); }
  for (const [n, r] of Object.entries(f)) {
    let ok = 0, tot = 0, okS = 0;
    for (const [s, b] of r.base) { const t = t255.get(s); tot++; if (t && t.th === b.thTxt && t.mua === b.muTxt) ok++; if (t && Number(t.S2r).toFixed(2) === Number(b.s2Txt).toFixed(2)) okS++; }
    P(`CONTROLE (c) fragmento ${n}: base == T-255 FIX (theta 6 casas e mu_amostras %.10e, texto): ${ok} de ${tot} ; S2 (2 casas) ${okS} de ${tot}`);
  }
  // base unificada (de A) e grade
  const base = f.A.base, grade = f.A.grade;
  P(`GRADE mu_inj: ${grade.map((x, i) => `g${i}=${x}`).join(" ")}`);
  const seeds = [...base.keys()].sort((a, b) => a - b);
  const thB = seeds.map((s) => base.get(s).th);
  const m = q7(thB, 0.5), D = thB.map((x) => Math.abs(x - m)), p95Dc = q7(D, 0.95);
  const ref = lines(fS255).find((l) => l.includes("FIX_PRIM") && l.includes("p95_t7"));
  const p95T = Number(ref.match(/p95_t7 (\S+)/)[1]);
  P(`p95D recomputado da base desta corrida (n ${seeds.length}, tipo 7): ${p95Dc.toFixed(5)} ; p95D de T-255 (${fS255}, linha FIX_PRIM): ${p95T} ; iguais a 5 casas: ${p95Dc.toFixed(5) === p95T.toFixed(5)} ; mediana base ${m.toFixed(5)} ; mean ${mean(thB).toFixed(5)} sd ${sd(thB).toFixed(5)}`);
  const CT = 1.1999, FL = 0.2001, CTW = 2.1999;
  const nTeto = thB.filter((x) => x >= CT).length, nPiso = thB.filter((x) => x <= FL).length;
  P(`SATURACAO base (grade original): theta>=${CT}: ${nTeto} de ${thB.length} (${pct(nTeto / thB.length)} por cento) ; theta<=${FL}: ${nPiso}`);
  // base larga
  const bw = new Map([...f.Wlo.basew, ...f.Whi.basew]);
  const sW = [...bw.keys()].sort((a, b) => a - b), thW = sW.map((s) => bw.get(s));
  const mW = q7(thW, 0.5), DW = thW.map((x) => Math.abs(x - mW)), p95W = q7(DW, 0.95);
  const nTW = thW.filter((x) => x >= CTW).length, nPW = thW.filter((x) => x <= FL).length;
  let igual = 0; for (const s of sW) if (Math.abs(bw.get(s) - base.get(s).th) < 5e-7) igual++;
  const sobe = sW.filter((s) => bw.get(s) > base.get(s).th + 5e-7).length, desce = sW.filter((s) => bw.get(s) < base.get(s).th - 5e-7).length;
  P(`GRADE LARGA (base_W, n ${sW.length}): mean ${mean(thW).toFixed(5)} sd ${sd(thW).toFixed(5)} mediana ${mW.toFixed(5)} min ${Math.min(...thW).toFixed(4)} max ${Math.max(...thW).toFixed(4)} ; p95D_W ${p95W.toFixed(5)} (p95D grade original ${p95Dc.toFixed(5)}; razao ${(p95W / p95Dc).toFixed(4)}) ; theta_W>=${CTW}: ${nTW} ; theta_W<=${FL}: ${nPW} ; replicas com theta_W == theta (grade original): ${igual} de ${sW.length}, theta_W maior: ${sobe}, menor: ${desce}`);
  // (d) e (e) e tabelas
  const rows = [];
  for (const nome of ["A", "B", "C", "W"]) {
    const frags = nome === "W" ? [f.Wlo, f.Whi] : [f[nome]];
    const der = frags.flatMap((r) => r.der);
    const por = new Map(); for (const d of der) { if (!por.has(d.g)) por.set(d.g, new Map()); por.get(d.g).set(d.s, d); }
    // (d) g=0
    let difTh = 0, difMu = 0, n0 = 0;
    for (const [s, d] of por.get(0)) { n0++; const b = base.get(s); const th0 = nome === "W" ? bw.get(s) : b.th; if (d.th !== th0 && Math.abs(d.th - th0) > 0) difTh++; if (nome !== "C" && nome !== "W" ? d.mu !== b.mu : false) difMu++; }
    P(`CONTROLE (d) variante ${nome}, mu_inj=0: replicas ${n0}; theta diferente do sem-deriva: ${difTh}; mu diferente: ${difMu}`);
    const lim = nome === "W" ? CTW : CT;
    for (let g = 0; g < 11; g++) {
      const mp = por.get(g); const ss = [...mp.keys()].sort((a, b) => a - b);
      const delta = ss.map((s) => mp.get(s).th - (nome === "W" ? bw.get(s) : base.get(s).th));
      const ab = delta.map(Math.abs);
      const thC = ss.map((s) => mp.get(s).th), thS = ss.map((s) => (nome === "W" ? bw.get(s) : base.get(s).th));
      const kk = ab.filter((x) => x > p95T + 1e-12).length, n = ab.length, w = wilson(kk, n);
      const kkW = nome === "W" ? ab.filter((x) => x > p95W + 1e-12).length : null;
      const borda = ss.map((s, i) => thC[i] >= lim || thC[i] <= FL || thS[i] >= lim || thS[i] <= FL);
      const livres = ab.filter((x, i) => !borda[i]);
      const kkL = livres.filter((x) => x > p95T + 1e-12).length;
      const nTetoC = thC.filter((x) => x >= lim).length, nTetoS = thS.filter((x) => x >= lim).length;
      const dmu = nome === "A" || nome === "B" ? ss.map((s) => mp.get(s).mu - base.get(s).mu) : null;
      rows.push({ nome, g, minj: grade[g], F: kk / n, kk, n });
      P(`${nome} g=${g} mu_inj ${grade[g]} : F ${pct(kk / n)} por cento (${kk} de ${n}; Wilson95 [${pct(w[0])} ; ${pct(w[1])}]) ; |D| mediana ${q7(ab, 0.5).toFixed(5)} p95 ${q7(ab, 0.95).toFixed(5)} max ${Math.max(...ab).toFixed(5)} ; D medio ${mean(delta).toFixed(5)} ; teto sem-deriva ${nTetoS} com-deriva ${nTetoC} ; F_semBorda ${livres.length ? pct(kkL / livres.length) : "NA"} por cento (${kkL} de ${livres.length})${kkW !== null ? ` ; F_vs_p95D_W ${pct(kkW / n)} por cento (${kkW} de ${n})` : ""}${dmu ? ` ; media(mu_com-mu_sem) ${mean(dmu).toExponential(6)} ep ${(sd(dmu) / Math.sqrt(n)).toExponential(2)}` : ""}`);
      if (nome === "A" && g > 0) P(`  (e) A g=${g}: |media(mu_com-mu_sem) - mu_inj| = ${Math.abs(mean(dmu) - grade[g]).toExponential(3)} < 1e-8: ${Math.abs(mean(dmu) - grade[g]) < 1e-8}`);
    }
  }
  const first80 = (nome) => { const r = rows.filter((x) => x.nome === nome && x.g > 0 && x.F >= 0.8).sort((a, b) => a.minj - b.minj)[0]; return r ? `${r.minj} (F ${pct(r.F)} por cento)` : "nao atingido na grade"; };
  const maxF = (nome) => Math.max(...rows.filter((x) => x.nome === nome && x.g > 0).map((x) => x.F));
  P(`CURVA DE POTENCIA 10^${k}: menor mu_inj com F>=80 por cento: A ${first80("A")} ; B ${first80("B")} ; C ${first80("C")} ; W (vs p95D de T-255) ${first80("W")}`);
  P(`CONTROLE (f) max F de C sobre a grade: ${pct(maxF("C"))} por cento (>= 20 por cento exigido: ${maxF("C") >= 0.2})`);
  const Aorig = rows.find((x) => x.nome === "A" && x.g === 9), Aall = rows.filter((x) => x.nome === "A" && x.g > 0);
  P(`CRITERIO DE MORTE (variante A) 10^${k}: (i) F em mu_orig ${pct(Aorig.F)} por cento > 5: ${Aorig.F > 0.05} ; (ii) todos F(mu_inj>0) <= 3 pontos percentuais (F(0)=${pct(rows.find((x) => x.nome === "A" && x.g === 0).F)}): ${Aall.every((x) => x.F <= 0.03)} (max F ${pct(Math.max(...Aall.map((x) => x.F)))} por cento)`);
  process.stdout.write(out.join("\n") + "\n");
}
if (require.main === module) main();
module.exports = { main };
