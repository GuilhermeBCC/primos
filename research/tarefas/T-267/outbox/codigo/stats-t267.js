// research-meta
// id: research.tarefas.t-267.stats
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// Estatisticas de T-267. Uso: node stats-t267.js <T-264 stats_t264.txt> <out_A.txt> [<out_B.txt> ...]
// Estatistica de nivel: R = S1_final / sqrt(SUMSQ), SUMSQ = sum a_p^2 (primos>=5 ate 10^8); R7 idem com S1 e SUMSQ7 em p<=10^7 (informativo).
// Limiares PRIMARIOS: p2,5 e p97,5 (quantil tipo 7, indice p*(n-1)) de R na familia U_0 com as sementes 1..2000 (== nulo FIX de T-256).
// SECUNDARIOS (informativos): os mesmos quantis com as 20000 replicas de U_0; e +-1,959964. Deteccao = R fora do intervalo, qualquer lado.
// Poder gaussiano de referencia (informativo): R ~ N(0, V) com V = variancia exata da soma sob a cadeia (linhas TEO do driver).
// IC de Wilson 95% (z=1,96). v_min = menor valor da grade tal que ele e todos os maiores tem fracao >= 0,80.
"use strict";
const fs = require("fs");
const q7 = (s, p) => { const i = p * (s.length - 1), lo = Math.floor(i); return s[lo] + (s[Math.min(lo + 1, s.length - 1)] - s[lo]) * (i - lo); };
const wilson = (k, n) => { const z = 1.96, p = k / n, d = 1 + z * z / n, c = p + z * z / (2 * n), a = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)); return [(c - a) / d, (c + a) / d]; };
// CDF normal padrao: serie de erf para |x|<=4, cauda assintotica alem
function Phi(x) {
  const ax = Math.abs(x);
  let tail;
  if (ax <= 4) {
    const t = ax / Math.SQRT2; let term = t, sum = t;
    for (let n = 1; n < 200; n++) { term *= -t * t / n; sum += term / (2 * n + 1); }
    tail = 0.5 - (sum * 2 / Math.sqrt(Math.PI)) / 2;
  } else tail = Math.exp(-ax * ax / 2) / (ax * Math.sqrt(2 * Math.PI)) * (1 - 1 / (ax * ax));
  return x >= 0 ? 1 - tail : tail;
}
const LIMITE_MORTE = 0.20, FAM_MORTE = "K1_0.300000";
function parse(files) {
  const fam = {}, glob = [], teo = {}, cnt = {};
  const sumsq = new Set(), sumsq7 = new Set(), real = new Set();
  for (const f of files) {
    const nome = f.split(/[\\/]/).pop();
    for (const l of fs.readFileSync(f, "utf8").replace(/\r/g, "").split("\n")) {
      const m = l.split(" ");
      if (m[0] === "R") { (fam[m[1]] = fam[m[1]] || []).push({ seed: +m[2], s1: +m[3], s17: +m[4], ts: +m[5] }); }
      else if (m[0] === "TEO") { const o = {}; for (const kv of m.slice(2)) { const [k, v] = kv.split("="); o[k] = +v; } teo[m[1]] = o; }
      else if (m[0] === "CNT") { const o = {}; for (const kv of m.slice(2)) { const [k, v] = kv.split("="); o[k] = +v; } cnt[m[1]] = o; }
      else if (m[0] === "SUMSQ") { sumsq.add(m[1]); sumsq7.add(m[3]); glob.push(`[${nome}] ${l}`); }
      else if (m[0] === "S1_FINAL_REAL") { real.add(`${m[1]} ${m[3]}`); glob.push(`[${nome}] ${l}`); }
      else if (/^(GT|G1|FIM_F|Tempo total|ERRO)/.test(l)) glob.push(`[${nome}] ${l}`);
    }
  }
  return { fam, glob, teo, cnt, sumsq, sumsq7, real };
}
function main() {
  const [ref264, ...files] = process.argv.slice(2);
  const { fam, glob, teo, cnt, sumsq: SQ, sumsq7: SQ7, real } = parse(files);
  const out = glob.slice(); const erros = []; const erroFam = {};
  const marca = (F, g) => { (erroFam[F] = erroFam[F] || []).push(g); };
  // ---- referencia T-264
  const r264 = fs.readFileSync(ref264, "utf8").replace(/\r/g, "").split("\n");
  const g3ref = {};
  for (const l of r264) { const m = l.match(/\] G3 (\S+) M=2000 .*S1final_media=(\S+)/); if (m) g3ref[m[1]] = m[2]; }
  const thetaRef = {};   // grupo -> v -> fracao de theta_psiE a 10^8 em T-264
  { let blk = null; for (const l of r264) { const b = l.match(/^PODER (K1|K2) 10\^8 theta_psiE/); if (b) { blk = b[1]; continue; } if (blk && /^  (K1|K2) v=/.test(l)) { const m = l.match(/^  (K\d) v=([\d.]+) \| (\d+) \| (\d+) \| (\d+) \| \d+ \| \d+ \| ([\d.]+) /); if (m && m[1] === blk) { (thetaRef[blk] = thetaRef[blk] || {})[+m[2]] = +m[6]; } } else if (blk && !/^  /.test(l)) blk = null; } }
  if (SQ.size !== 1 || SQ7.size !== 1) { out.push("ERRO: SUMSQ diverge entre processos"); erros.push("SUMSQ"); }
  const sumsq = +[...SQ][0], sumsq7 = +[...SQ7][0], sq = Math.sqrt(sumsq), sq7 = Math.sqrt(sumsq7);
  // ---- controles globais
  const gt = glob.filter((l) => /\] GT /.test(l)); const g1 = glob.filter((l) => /\] G1 /.test(l));
  const gtOk = gt.length > 0 && gt.every((l) => /pi\(10\^7\)=664579 pi\(10\^8\)=5761455 /.test(l) && /primos>=5: 5761453 /.test(l));
  out.push(`GT RESULTADO: ${gtOk ? "pi(10^7)=664579 e pi(10^8)=5761455 e 5761453 primos>=5 em todos os processos" : "FALHOU (estado erro)"}`); if (!gtOk) erros.push("GT");
  const g1ref = r264.find((l) => /\] G1 /.test(l)) || ""; const g1txt = (l) => l.replace(/^\[[^\]]*\] /, "");
  const g1Ok = g1.length > 0 && g1.every((l) => g1txt(l) === g1txt(g1ref));
  out.push(`G1 RESULTADO: ${g1Ok ? "linha G1 identica a de T-264 em todos os processos (a_p!=0 2880514; p=2mod3 0; Hasse 0; CM 0; zeros em p=1mod3: 3)" : "G1 DIVERGE de T-264 (estado erro)"}`); if (!g1Ok) erros.push("G1");
  const r264real = (r264.find((l) => /S1_FINAL_REAL/.test(l)) || "").match(/S1_FINAL_REAL (\S+)/);
  const realTxt = [...real][0] || ""; const s1real = +realTxt.split(" ")[0], s17real = +realTxt.split(" ")[1];
  const g2Ok = real.size === 1 && r264real && +r264real[1] === s1real;
  out.push(`G2 RESULTADO: S1_FINAL_REAL = ${s1real} (T-264: ${r264real ? r264real[1] : "NAO ACHOU"}) ${g2Ok ? "OK em todos os processos" : "DIVERGE (estado erro)"}; S1_7_REAL = ${s17real} (sem referencia anterior)`); if (!g2Ok) erros.push("G2");
  // ---- familias
  const nz = 2880514;
  const f0 = "U_0.000000";
  if (!fam[f0]) throw new Error("falta a familia de referencia U_0");
  for (const F of Object.keys(fam)) {
    const seeds = fam[F].map((x) => x.seed).sort((a, b) => a - b);
    if (!seeds.every((s, i) => s === i + 1)) { out.push(`ERRO: sementes de ${F} nao sao 1..M`); erros.push("sementes " + F); }
  }
  const R = (F, s7) => fam[F].map((x) => (s7 ? x.s17 / sq7 : x.s1 / sq));
  const lim = {};
  for (const s7 of [false, true]) {
    const prim = fam[f0].filter((x) => x.seed <= 2000).map((x) => (s7 ? x.s17 / sq7 : x.s1 / sq)).sort((a, b) => a - b);
    const todos = R(f0, s7).sort((a, b) => a - b);
    lim[s7 ? 7 : 8] = { prim: [q7(prim, 0.025), q7(prim, 0.975)], sec: [q7(todos, 0.025), q7(todos, 0.975)], nprim: prim.length, nsec: todos.length };
    const L = lim[s7 ? 7 : 8];
    out.push(`LIMIARES 10^${s7 ? 7 : 8} (R${s7 ? "7" : ""}): primarios [${L.prim[0].toFixed(4)} ; ${L.prim[1].toFixed(4)}] (U_0, ${L.nprim} replicas, seeds 1..2000) ; secundarios [${L.sec[0].toFixed(4)} ; ${L.sec[1].toFixed(4)}] (U_0, ${L.nsec} replicas) ; teoricos +-1.959964`);
  }
  // controle de U_0 em 2000: 100 de 2000 por construcao
  { const L = lim[8].prim; const r = R(f0, false).filter((_, i) => fam[f0][i].seed <= 2000); const k = r.filter((x) => x < L[0] || x > L[1]).length; out.push(`U_0 (seeds 1..2000) fora dos limiares primarios: ${k} de ${r.length} (por construcao ~100)`); }
  // R de U_0: media e variancia (nulo)
  const stat = (a) => { const n = a.length, m = a.reduce((s, x) => s + x, 0) / n, v = a.reduce((s, x) => s + (x - m) * (x - m), 0) / (n - 1); return { n, m, v }; };
  const fam8 = {};
  const nomes = Object.keys(fam).sort((a, b) => { const ga = a.split("_")[0], gb = b.split("_")[0]; return ga === gb ? parseFloat(a.split("_")[1]) - parseFloat(b.split("_")[1]) : ga < gb ? -1 : 1; });
  for (const F of nomes) {
    const M = fam[F].length, T = teo[F], C = cnt[F];
    if (!T || !C) { out.push(`ERRO: falta TEO/CNT de ${F}`); erros.push("TEO/CNT " + F); continue; }
    // G3 com SE de cadeia: W = variancia exata da soma de sinais por replica; SE do total = 0,5*sqrt(M*W)
    const z3 = (C.npos - C.nnz / 2) / (0.5 * Math.sqrt(M * T.W));
    const nnzOk = C.nnz === M * nz;
    const ok3 = Math.abs(z3) < 4 && nnzOk;
    out.push(`G3 ${F} M=${M} nnz=${C.nnz}${nnzOk ? "" : " (!= M*2880514)"} frac_mais=${(C.npos / C.nnz).toFixed(8)} W=${T.W.toPrecision(10)} W/n_nz=${(T.W / nz).toFixed(6)} z=${z3.toFixed(3)} (SE de cadeia 0.5*sqrt(M*W) = ${(0.5 * Math.sqrt(M * T.W) / C.nnz).toExponential(3)}) ${ok3 ? "OK" : "FALHOU (|z|>=4)"}`);
    if (!ok3) marca(F, "G3");
    // variancia amostral de ts contra W, de R contra V
    const sT = stat(fam[F].map((x) => x.ts)), sR = stat(R(F, false)), sR7 = stat(R(F, true));
    const se = Math.sqrt(2 / (M - 1));
    const zT = (sT.v / T.W - 1) / se, zR = (sR.v / T.V - 1) / se, zR7 = (sR7.v / T.V7 - 1) / se;
    const zm = sR.m / Math.sqrt(T.V / M);
    const ok7 = Math.abs(zT) < 4 && Math.abs(zR) < 4;
    out.push(`G7 ${F} M=${M}: var(soma de sinais)/W = ${(sT.v / T.W).toFixed(4)} (z=${zT.toFixed(2)}); var(R)/V_teo = ${(sR.v / T.V).toFixed(4)} (V_teo=${T.V.toPrecision(8)}, z=${zR.toFixed(2)}); var(R7)/V7_teo = ${(sR7.v / T.V7).toFixed(4)} (z=${zR7.toFixed(2)}, informativo); media(R)=${sR.m.toFixed(4)} (z=${zm.toFixed(2)}, informativo) ; SE da variancia sob normalidade ${se.toFixed(4)} ${ok7 ? "OK" : "FALHOU (|z|>=4)"}`);
    if (!ok7) marca(F, "G7");
    if (F.startsWith("K")) {
      const z4 = (C.eq - C.expeq) / Math.sqrt(C.gvar);
      const ok4 = Math.abs(z4) < 4;
      out.push(`G4 ${F} pares_consecutivos_a_p!=0=${C.pairs} gap_medio_em_primos=${(C.gapsum / C.pairs).toFixed(4)} iguais=${(C.eq / C.pairs).toFixed(8)} esperado=${(C.expeq / C.pairs).toFixed(8)} z=${z4.toFixed(3)} (SE exato sqrt(sum p(1-p)) = ${(Math.sqrt(C.gvar) / C.pairs).toExponential(3)}) ${ok4 ? "OK" : "FALHOU (|z|>=4)"}`);
      if (!ok4) marca(F, "G4");
    }
    // G5: S1final_media contra T-264 (so M=2000 e familias existentes la)
    const media = fam[F].reduce((s, x) => s + x.s1, 0) / M;
    const refm = g3ref[F];
    if (refm !== undefined && (F === f0 ? true : M === 2000)) {
      const sub = F === f0 ? fam[F].filter((x) => x.seed <= 2000) : fam[F]; const mm = sub.reduce((s, x) => s + x.s1, 0) / sub.length;
      const okm = mm.toExponential(6).replace(/e([+-])(\d)$/, "e$10$2") === refm;
      out.push(`G5 ${F}: S1final_media (seeds 1..2000) = ${mm.toExponential(6)} ; T-264 = ${refm} ${okm ? "OK" : "DIVERGE"}`);
      if (!okm) { if (F === f0) erros.push("G5 U_0"); marca(F, "G5"); }
    }
    fam8[F] = { M, T };
  }
  const g5Count = out.filter((l) => /^G5 .* OK$/.test(l)).length, g5Bad = out.filter((l) => /^G5 .* DIVERGE$/.test(l)).length;
  out.push(`G5 RESULTADO: ${g5Count} familias reproduzem a S1final_media de T-264 a 7 algarismos; ${g5Bad} divergem`);
  // ---- poder
  const grupos = [["K1", "cadeia em primos consecutivos de a_p!=0 (parametro rho)"], ["K2", "cadeia em todos os primos>=5 (parametro rho)"]];
  const fmin = (arr, campo) => { let r = null; for (let i = arr.length - 1; i >= 0; i--) { if (arr[i][campo] >= 0.8) r = arr[i].v; else break; } return r; };
  const tab = {}; let morte = null;
  for (const [g, desc] of grupos) {
    const keys = nomes.filter((x) => x.startsWith(g + "_"));
    if (!keys.length) continue;
    out.push(`GRUPO ${g}: ${desc}; familias ${keys.join(" ")}`);
    for (const s7 of [false, true]) {
      const esc = s7 ? 7 : 8, L = lim[esc];
      out.push(`PODER ${g} 10^${esc} R${s7 ? "7" : ""} (limiar primario [${L.prim[0].toFixed(4)} ; ${L.prim[1].toFixed(4)}]): v | V_teo | M | fora_total | fora_acima | fora_abaixo | fracao [Wilson 95%] | frac. limiares 20000 | frac. |R|>1,96 | poder gaussiano N(0,V_teo) com limiar primario | theta_psiE 10^8 de T-264 (fracao) | controles`);
      const linhas = [];
      for (const F of [f0, ...keys]) {
        const rr = R(F, s7), M = rr.length; let up = 0, dn = 0, up2 = 0, dn2 = 0, c196 = 0;
        const sub = F === f0 ? rr.filter((_, i) => fam[F][i].seed <= 2000) : rr; const Mp = sub.length;
        for (const x of sub) { if (x > L.prim[1]) up++; else if (x < L.prim[0]) dn++; }
        for (const x of rr) { if (x > L.sec[1] || x < L.sec[0]) { /* conta abaixo */ } }
        const n2 = rr.filter((x) => x > L.sec[1] || x < L.sec[0]).length; c196 = rr.filter((x) => Math.abs(x) > 1.959964).length;
        const tot = up + dn, fr = tot / Mp, w = wilson(tot, Mp), v = parseFloat(F.split("_")[1]);
        const T = teo[F], sg = Math.sqrt(s7 ? T.V7 : T.V);
        const pg = Phi(L.prim[0] / sg) + 1 - Phi(L.prim[1] / sg);
        const refth = F !== f0 && thetaRef[g] && thetaRef[g][v] !== undefined ? thetaRef[g][v].toFixed(4) : "-";
        const ctl = (erroFam[F] || []).length ? `ERRO(${erroFam[F].join(",")})` : "ok";
        out.push(`  ${g} v=${v} | ${(s7 ? T.V7 : T.V).toPrecision(6)} | ${Mp} | ${tot} | ${up} | ${dn} | ${fr.toFixed(4)} [${w[0].toFixed(4)};${w[1].toFixed(4)}] | ${(n2 / M).toFixed(4)} | ${(c196 / M).toFixed(4)} | ${pg.toFixed(4)} | ${refth} | ${ctl}`);
        if (F !== f0) linhas.push({ v, F, M: Mp, tot, fr, lo: w[0], hi: w[1], erro: (erroFam[F] || []).length > 0 });
        if (F === FAM_MORTE && !s7) morte = { fr, lo: w[0], hi: w[1], tot, M: Mp, erro: (erroFam[F] || []).length > 0 };
      }
      tab[`${g}-${esc}`] = linhas;
    }
    out.push(`V MINIMO PARA 80% ${g} (menor v tal que ele e todos os v maiores da grade tem fracao >= 0,80; null = nenhum; linhas com controle em ERRO ficam fora do calculo):`);
    for (const esc of [8, 7]) {
      const a = tab[`${g}-${esc}`].filter((x) => !x.erro);
      const fm = fmin(a, "fr"), fmL = fmin(a, "lo"), mx = a[a.length - 1];
      let br = ""; if (fm !== null) { const i = a.findIndex((x) => x.v === fm); br = i > 0 ? ` (fracao em v=${a[i - 1].v}: ${a[i - 1].fr.toFixed(4)})` : " (primeiro ponto da grade)"; }
      out.push(`  ${g} 10^${esc}: v_min=${fm}${br}; limite inferior de Wilson >=0,80 a partir de v=${fmL}; maior v valido da grade ${mx.v} tem fracao ${mx.fr.toFixed(4)}`);
    }
  }
  // ---- sinal real
  { const L = lim[8].prim, L7 = lim[7].prim; const Rr = s1real / sq, R7r = s17real / sq7;
    const todos = R(f0, false), t7 = R(f0, true);
    const rank = todos.filter((x) => x < Rr).length / todos.length, rank7 = t7.filter((x) => x < R7r).length / t7.length;
    out.push(`REAL (descritivo): R = ${s1real}/sqrt(${sumsq}) = ${Rr.toFixed(4)} ; dentro de [${L[0].toFixed(4)} ; ${L[1].toFixed(4)}]? ${Rr >= L[0] && Rr <= L[1] ? "sim" : "NAO"} ; fracao das 20000 replicas de U_0 abaixo dele: ${rank.toFixed(4)}`);
    out.push(`REAL (descritivo): R7 = ${s17real}/sqrt(${sumsq7}) = ${R7r.toFixed(4)} ; dentro de [${L7[0].toFixed(4)} ; ${L7[1].toFixed(4)}]? ${R7r >= L7[0] && R7r <= L7[1] ? "sim" : "NAO"} ; fracao das 20000 replicas de U_0 abaixo dele: ${rank7.toFixed(4)}`); }
  // ---- criterio de morte e estado
  const glob0 = erros.length === 0;
  if (!morte) out.push("CRITERIO DE MORTE: familia K1_0.300000 ausente");
  else {
    const dispara = morte.fr < LIMITE_MORTE;
    let est;
    if (!glob0) est = "erro (controle global falhou: " + erros.join(", ") + ")";
    else if (morte.erro) est = "erro (controle da familia K1_0.300000 falhou: " + erroFam[FAM_MORTE].join(",") + ")";
    else if (dispara && morte.hi >= LIMITE_MORTE) est = "inconclusivo (estimativa pontual abaixo de 0,20, mas o IC de Wilson 95% contem 0,20)";
    else if (!dispara && morte.lo < LIMITE_MORTE) est = "inconclusivo (estimativa pontual acima de 0,20, mas o IC de Wilson 95% contem 0,20)";
    else est = dispara ? "falhou (criterio de morte dispara, controles validos)" : "passou (criterio de morte nao dispara, controles validos)";
    out.push(`CRITERIO DE MORTE (K1 rho=0,30, R a 10^8, limiares primarios, M=${morte.M}): ${morte.tot} de ${morte.M} = ${morte.fr.toFixed(4)} [Wilson ${morte.lo.toFixed(4)} ; ${morte.hi.toFixed(4)}] ; limite 0,20 => ${dispara ? "DISPARA (fracao < 0,20)" : "NAO dispara (fracao >= 0,20)"}`);
    out.push(`ESTADO (regra do pre-registro): ${est}`);
  }
  out.push(`CONTROLES POR FAMILIA: ${nomes.map((F) => `${F}=${(erroFam[F] || []).length ? "ERRO(" + erroFam[F].join(",") + ")" : "ok"}`).join(" ")}`);
  process.stdout.write(out.join("\n") + "\n");
}
module.exports = { main, Phi };
if (require.main === module) main();
