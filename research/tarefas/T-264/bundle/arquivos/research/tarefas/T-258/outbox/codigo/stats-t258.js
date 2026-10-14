// research-meta
// id: research.tarefas.t-258.stats
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// Estatisticas da curva de poder de T-258. Uso: node stats-t258.js <stats_t256.txt> <out_poder_A.txt> [<B> <C> ...]
// Limiares: p2,5 e p97,5 (quantil tipo 7, indice p*(n-1)) da familia f=0 (sinais FIX, seeds 1..M) NO PROPRIO ARQUIVO,
// conferidos a 4 casas contra as linhas FIX 10^7/10^8 de stats_t256.txt (T-256). Deteccao = theta fora de [p2,5;p97,5].
// Replica invalida (algum n<3) conta como NAO detectada (conservador) e e relatada. IC de Wilson 95% (z=1,96) da fracao.
"use strict";
const fs = require("fs");
const q7 = (s, p) => { const i = p * (s.length - 1), lo = Math.floor(i); return s[lo] + (s[Math.min(lo + 1, s.length - 1)] - s[lo]) * (i - lo); };
const NOMES = ["S1", "psiE", "S3"];
const ESPERADO = {
  7: { th: [1.0059, 1.0519, 0.4540], r2psi: 0.7288 },
  8: { th: [0.9384, 1.0032, 0.3623], r2psi: 0.8301 },
};
const GRADE_TAREFA = [0, 0.01, 0.02, 0.05, 0.10, 0.20]; // grade da tarefa; as demais f sao refinamento declarado no pre-registro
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
      } else if (/^(GT|G1|sum_a2|sum_abs_ap|SNAPS|S1_FINAL_REAL|G3|FIM_F|Tempo total)/.test(l)) linhas.push(`[${f.split(/[\\/]/).pop()}] ${l}`);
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
  const fkeys = Object.keys(fam).filter((x) => x.startsWith("F")).sort((a, b) => parseFloat(a.slice(1)) - parseFloat(b.slice(1)));
  const f0 = fkeys.find((x) => parseFloat(x.slice(1)) === 0);
  if (!f0) throw new Error("falta f=0");
  const lim = {};
  let g5 = true;
  for (const esc of [7, 8]) {
    const val = fam[f0][esc].filter(ok);
    out.push(`f=0 10^${esc}: replicas ${fam[f0][esc].length}, validas ${val.length}`);
    for (let k = 0; k < 3; k++) {
      const s = val.map((x) => x.th[k]).sort((a, b) => a - b);
      const L = { p025: q7(s, 0.025), p975: q7(s, 0.975), med: q7(s, 0.5) };
      lim[`${esc}-${k}`] = L;
      const R = refQ[`${esc}-${NOMES[k]}`];
      const o = R && L.p025.toFixed(4) === R.p025.toFixed(4) && L.p975.toFixed(4) === R.p975.toFixed(4) && L.med.toFixed(4) === R.med.toFixed(4);
      if (!o) g5 = false;
      out.push(`G5 f=0 10^${esc} theta_${NOMES[k]}: p2,5 ${L.p025.toFixed(4)} mediana ${L.med.toFixed(4)} p97,5 ${L.p975.toFixed(4)} | T-256 FIX: ${R ? `${R.p025.toFixed(4)} ${R.med.toFixed(4)} ${R.p975.toFixed(4)}` : "NAO ACHOU"} ${o ? "OK" : "DIVERGE"}`);
    }
  }
  out.push(`G5 RESULTADO: ${g5 ? "f=0 reproduz o nulo FIX de T-256 (p2,5, mediana, p97,5) a 4 casas nas 6 celulas" : "f=0 NAO reproduz T-256 (estado erro)"}`);
  // curva de poder
  const tab = {}; // chave esc-k -> [{f, M, k_det, n}]
  for (const esc of [7, 8]) for (let k = 0; k < 3; k++) {
    const L = lim[`${esc}-${k}`];
    const linhasf = [];
    out.push(`PODER 10^${esc} theta_${NOMES[k]} (limiar f=0: [${L.p025.toFixed(4)} ; ${L.p975.toFixed(4)}]): f | M | invalidas | fora_total | fora_acima | fora_abaixo | fracao [Wilson 95%] | mediana theta`);
    for (const F of fkeys) {
      const all = fam[F][esc], M = all.length;
      let tot = 0, up = 0, dn = 0, inv = 0; const th = [];
      for (const x of all) {
        if (!ok(x)) { inv++; continue; }
        const t = x.th[k]; th.push(t);
        if (t > L.p975) { tot++; up++; } else if (t < L.p025) { tot++; dn++; }
      }
      th.sort((a, b) => a - b);
      const fr = tot / M, w = wilson(tot, M), f = parseFloat(F.slice(1));
      out.push(`  f=${f} | ${M} | ${inv} | ${tot} | ${up} | ${dn} | ${fr.toFixed(4)} [${w[0].toFixed(4)};${w[1].toFixed(4)}] | ${q7(th, 0.5).toFixed(4)}`);
      linhasf.push({ f, M, tot, fr, lo: w[0] });
    }
    tab[`${esc}-${k}`] = linhasf;
  }
  // f minimo: menor f tal que ele e todos os maiores (no conjunto considerado) tem fracao >= 0,80
  const fmin = (arr, campo) => { let r = null; for (let i = arr.length - 1; i >= 0; i--) { if (arr[i][campo] >= 0.8) r = arr[i].f; else break; } return r; };
  out.push("F MINIMO PARA 80% (menor f tal que ele e todos os f maiores do conjunto tem fracao >= 0,80; null = nenhum):");
  const prim = {};
  for (const esc of [7, 8]) for (let k = 0; k < 3; k++) {
    const a = tab[`${esc}-${k}`], g = a.filter((x) => GRADE_TAREFA.some((v) => Math.abs(v - x.f) < 1e-12));
    // bracket: maior f com fracao < 0,80 e menor f seguinte com >= 0,80
    const fm = fmin(a, "fr"), fmL = fmin(a, "lo"), fg = fmin(g, "fr");
    let br = "";
    if (fm !== null) { const i = a.findIndex((x) => x.f === fm); br = i > 0 ? ` (fracao em f=${a[i - 1].f}: ${a[i - 1].fr.toFixed(4)}, abaixo de 0,80 ou nao monotona)` : " (f=0 e o primeiro ponto)"; }
    out.push(`  10^${esc} theta_${NOMES[k]}: grade completa f_min=${fm}${br}; limite inferior de Wilson >=0,80 a partir de f=${fmL}; so grade da tarefa f_min=${fg}`);
    prim[`${esc}-${k}`] = fg;
  }
  const fc = prim["8-1"];
  const morre = fc === null || fc > 0.10;
  out.push(`CRITERIO DE MORTE (theta_psiE 10^8, grade da tarefa {0,0.01,0.02,0.05,0.10,0.20}, M=${tab["8-1"][0].M}): f_min = ${fc} => ${morre ? "DISPARA (leitura 'o criterio de T-256 discrimina estrutura de sinal' abandonada)" : "NAO dispara (f_min <= 0,10)"}`);
  process.stdout.write(out.join("\n") + "\n");
}
module.exports = { main };
if (require.main === module) main();
