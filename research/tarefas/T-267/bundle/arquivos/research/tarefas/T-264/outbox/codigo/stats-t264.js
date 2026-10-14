// research-meta
// id: research.tarefas.t-264.stats
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// Estatisticas de T-264. Adaptacao de stats-t258.js (T-258). Uso: node stats-t264.js <stats_t256.txt> <out_A.txt> [<out_B.txt> ...]
// Limiares: p2,5 e p97,5 (quantil tipo 7, indice p*(n-1)) da familia U_0 (== nulo FIX de T-256, seeds 1..M) NO PROPRIO ARQUIVO,
// conferidos a 4 casas contra as linhas FIX 10^7/10^8 de stats_t256.txt (T-256). Deteccao = theta fora de [p2,5;p97,5].
// Familias: C_f (vies concentrado em p>10^7), K1_rho / K2_rho (cadeia de Markov simetrica). Replica invalida (algum n<3) conta como
// NAO detectada (conservador) e e relatada. IC de Wilson 95% (z=1,96).
"use strict";
const fs = require("fs");
const q7 = (s, p) => { const i = p * (s.length - 1), lo = Math.floor(i); return s[lo] + (s[Math.min(lo + 1, s.length - 1)] - s[lo]) * (i - lo); };
const NOMES = ["S1", "psiE", "S3"];
const ESPERADO = {
  7: { th: [1.0059, 1.0519, 0.4540], r2psi: 0.7288 },
  8: { th: [0.9384, 1.0032, 0.3623], r2psi: 0.8301 },
};
const LIMITE_MORTE = 0.05; // criterio de morte de T-264: f_min (C, psiE 10^8) > 0,05
const wilson = (k, n) => { const z = 1.96, p = k / n, d = 1 + z * z / n, c = p + z * z / (2 * n), a = z * Math.sqrt(p * (1 - p) / n + z * z / (4 * n * n)); return [(c - a) / d, (c + a) / d]; };
function parse(files) {
  const fam = {}, linhas = [];
  for (const f of files) {
    for (const l of fs.readFileSync(f, "utf8").replace(/\r/g, "").split("\n")) {
      const m = l.split(" ");
      if (m[0] === "TH") {
        const [, F, esc, seed, a, b, c, r1, r2, r3, n1, n2, n3] = m;
        const o = (fam[F] = fam[F] || { 7: [], 8: [] });
        o[esc].push({ seed: +seed, th: [+a, +b, +c], r2: [+r1, +r2, +r3], n: [+n1, +n2, +n3] });
      } else if (/^(GT|G1|sum_a2|sum_abs_ap|SNAPS|S1_FINAL_REAL|G3|G3H|G4|FIM_F|Tempo total)/.test(l)) linhas.push(`[${f.split(/[\\/]/).pop()}] ${l}`);
    }
  }
  return { fam, linhas };
}
function main() {
  const [ref, ...files] = process.argv.slice(2);
  const { fam, linhas } = parse(files);
  const out = linhas.slice();
  const ok = (x) => x.n.every((n) => n >= 3);
  // G2: REAL (uma vez por arquivo; todas as copias devem coincidir)
  const real = fam.REAL;
  let g2 = true;
  const nReal = real[7].length;
  for (const esc of [7, 8]) {
    for (let j = 0; j < real[esc].length; j++) {
      const r = real[esc][j];
      for (let k = 0; k < 3; k++) { const o = r.th[k].toFixed(4) === ESPERADO[esc].th[k].toFixed(4); if (!o) g2 = false; if (j === 0) out.push(`G2 escala 10^${esc} theta_${NOMES[k]} v2 medido ${r.th[k].toFixed(4)} esperado(T-248) ${ESPERADO[esc].th[k].toFixed(4)} ${o ? "OK" : "DIVERGE"}`); }
      const okr = r.r2[1].toFixed(4) === ESPERADO[esc].r2psi.toFixed(4); if (!okr) g2 = false;
      if (j === 0) out.push(`G2 escala 10^${esc} R2_psiE v2 medido ${r.r2[1].toFixed(4)} esperado ${ESPERADO[esc].r2psi.toFixed(4)} ${okr ? "OK" : "DIVERGE"}`);
    }
  }
  out.push(`G2 RESULTADO (${nReal} copias de seed 0, uma por processo): ${g2 ? "controle positivo reproduz os seis theta e os dois R2 de T-248 em todas" : "INSTRUMENTO INVALIDO (estado erro)"}`);
  // referencia de T-256
  const refL = fs.readFileSync(ref, "utf8").replace(/\r/g, "").split("\n");
  const refQ = {};
  for (const l of refL) {
    const m = l.match(/^FIX 10\^(\d) theta_(S1|psiE|S3): .*? mediana (-?[\d.]+) p2,5 (-?[\d.]+) \[boot [^\]]*\] p97,5 (-?[\d.]+) /);
    if (m) refQ[`${m[1]}-${m[2]}`] = { med: +m[3], p025: +m[4], p975: +m[5] };
  }
  const f0 = "U_0.000000";
  if (!fam[f0]) throw new Error("falta a familia de referencia U_0");
  const lim = {};
  let g5 = true;
  for (const esc of [7, 8]) {
    const val = fam[f0][esc].filter(ok);
    out.push(`U_0 10^${esc}: replicas ${fam[f0][esc].length}, validas ${val.length}`);
    for (let k = 0; k < 3; k++) {
      const s = val.map((x) => x.th[k]).sort((a, b) => a - b);
      const L = { p025: q7(s, 0.025), p975: q7(s, 0.975), med: q7(s, 0.5) };
      lim[`${esc}-${k}`] = L;
      const R = refQ[`${esc}-${NOMES[k]}`];
      const o = R && L.p025.toFixed(4) === R.p025.toFixed(4) && L.p975.toFixed(4) === R.p975.toFixed(4) && L.med.toFixed(4) === R.med.toFixed(4);
      if (!o) g5 = false;
      out.push(`G5 U_0 10^${esc} theta_${NOMES[k]}: p2,5 ${L.p025.toFixed(4)} mediana ${L.med.toFixed(4)} p97,5 ${L.p975.toFixed(4)} | T-256 FIX: ${R ? `${R.p025.toFixed(4)} ${R.med.toFixed(4)} ${R.p975.toFixed(4)}` : "NAO ACHOU"} ${o ? "OK" : "DIVERGE"}`);
    }
  }
  out.push(`G5 RESULTADO: ${g5 ? "U_0 (bit = u&1, kind U) reproduz o nulo FIX de T-256 (p2,5, mediana, p97,5) a 4 casas nas 6 celulas" : "U_0 NAO reproduz T-256 (estado erro)"}`);
  // G6: em C o vies so atua em p>10^7; logo os theta de 10^7 devem ser IGUAIS aos de U_0, semente a semente (impresso a 6 casas)
  let g6 = true;
  for (const F of Object.keys(fam).filter((x) => x.startsWith("C_"))) {
    let dif = 0, tot = 0;
    for (let j = 0; j < fam[f0][7].length; j++) {
      const a = fam[f0][7][j], b = fam[F][7][j]; tot++;
      if (!b || a.seed !== b.seed || a.th.some((v, k) => v !== b.th[k]) || a.n.some((v, k) => v !== b.n[k])) dif++;
    }
    if (dif) g6 = false;
    out.push(`G6 ${F} escala 10^7: replicas com theta ou n diferente de U_0: ${dif} de ${tot}`);
  }
  out.push(`G6 RESULTADO: ${g6 ? "em todas as familias C os theta de 10^7 coincidem com U_0 semente a semente (o vies nao vaza para p<=10^7)" : "VAZAMENTO ou erro de implementacao (estado erro)"}`);
  // curvas de poder por grupo
  const grupos = [["C", "vies concentrado em p>10^7 (parametro f)"], ["K1", "cadeia em primos consecutivos de a_p!=0 (parametro rho)"], ["K2", "cadeia em todos os primos>=5 (parametro rho)"]];
  const fmin = (arr, campo) => { let r = null; for (let i = arr.length - 1; i >= 0; i--) { if (arr[i][campo] >= 0.8) r = arr[i].v; else break; } return r; };
  const resumo = {};
  for (const [g, desc] of grupos) {
    const keys = Object.keys(fam).filter((x) => x.startsWith(g + "_")).sort((a, b) => parseFloat(a.split("_")[1]) - parseFloat(b.split("_")[1]));
    if (!keys.length) continue;
    out.push(`GRUPO ${g}: ${desc}; familias ${keys.join(" ")}`);
    const tab = {};
    for (const esc of [7, 8]) for (let k = 0; k < 3; k++) {
      const L = lim[`${esc}-${k}`];
      const linhasv = [];
      out.push(`PODER ${g} 10^${esc} theta_${NOMES[k]} (limiar U_0: [${L.p025.toFixed(4)} ; ${L.p975.toFixed(4)}]): v | M | invalidas | fora_total | fora_acima | fora_abaixo | fracao [Wilson 95%] | mediana theta`);
      for (const F of [f0, ...keys]) {
        const all = fam[F][esc], M = all.length;
        let tot = 0, up = 0, dn = 0, inv = 0; const th = [];
        for (const x of all) {
          if (!ok(x)) { inv++; continue; }
          const t = x.th[k]; th.push(t);
          if (t > L.p975) { tot++; up++; } else if (t < L.p025) { tot++; dn++; }
        }
        th.sort((a, b) => a - b);
        const fr = tot / M, w = wilson(tot, M), v = parseFloat(F.split("_")[1]);
        out.push(`  ${g} v=${v} | ${M} | ${inv} | ${tot} | ${up} | ${dn} | ${fr.toFixed(4)} [${w[0].toFixed(4)};${w[1].toFixed(4)}] | ${q7(th, 0.5).toFixed(4)}`);
        if (F !== f0) linhasv.push({ v, M, tot, fr, lo: w[0] });
      }
      tab[`${esc}-${k}`] = linhasv;
    }
    out.push(`V MINIMO PARA 80% ${g} (menor v tal que ele e todos os v maiores da grade tem fracao >= 0,80; null = nenhum):`);
    for (const esc of [7, 8]) for (let k = 0; k < 3; k++) {
      const a = tab[`${esc}-${k}`];
      const fm = fmin(a, "fr"), fmL = fmin(a, "lo");
      let br = "";
      if (fm !== null) { const i = a.findIndex((x) => x.v === fm); br = i > 0 ? ` (fracao em v=${a[i - 1].v}: ${a[i - 1].fr.toFixed(4)})` : " (primeiro ponto da grade)"; }
      const mx = a[a.length - 1];
      out.push(`  ${g} 10^${esc} theta_${NOMES[k]}: v_min=${fm}${br}; limite inferior de Wilson >=0,80 a partir de v=${fmL}; maior v da grade ${mx.v} tem fracao ${mx.fr.toFixed(4)}`);
    }
    resumo[g] = tab;
  }
  if (resumo.C) {
    const a = resumo.C["8-1"], fc = fmin(a, "fr"), nm = a[0].M;
    const morre = fc === null || fc > LIMITE_MORTE;
    out.push(`CRITERIO DE MORTE (C, theta_psiE 10^8, M=${nm} por f): f_min = ${fc} => ${morre ? `DISPARA (f_min > ${LIMITE_MORTE} ou inexistente: leitura 'o poder de T-258 vale para vies nao uniforme' abandonada)` : `NAO dispara (f_min <= ${LIMITE_MORTE})`}`);
  }
  process.stdout.write(out.join("\n") + "\n");
}
module.exports = { main };
if (require.main === module) main();
