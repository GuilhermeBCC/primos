// research-meta
// id: research.tarefas.t-265.stats
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// Estatisticas da varredura de P(+) de T-265. Uso: node stats-t265.js <out_nulo.txt> [B]
// Familias "P<token>" (token = P decimal ou "cnt"); quantis tipo 7 (indice p*(n-1)); sd amostral (n-1); bootstrap percentil
// (B=2000 por padrao) dos quantis p2,5 e p97,5, xorshift64 semente 20261014 (definicao arbitraria do pre-registro).
// Replica invalida = algum S com n<3 pontos na regressao: contada e excluida. Reaproveita a logica de stats-t263.js.
"use strict";
const fs = require("fs");
const q7 = (s, p) => { const i = p * (s.length - 1), lo = Math.floor(i); return s[lo] + (s[Math.min(lo + 1, s.length - 1)] - s[lo]) * (i - lo); };
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const sd = (a) => { const m = mean(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / (a.length - 1)); };
function rng(seed) { let x = BigInt(seed) | 1n; const M = (1n << 64n) - 1n; return () => { x ^= (x << 13n) & M; x ^= x >> 7n; x ^= (x << 17n) & M; return Number(x >> 11n) / 2 ** 53; }; }
const NOMES = ["S1", "psiE", "S3"];
const ESPERADO = { 7: { th: [1.4180, 1.5025, 0.9113], r2psi: 0.9997 }, 8: { th: [1.4225, 1.5001, 0.9175], r2psi: 0.9999 } };
// grade do criterio de morte (front matter de T-265): P>=0.54 da grade 0.50..0.60; a ancora cnt e a grade fina ficam fora do criterio
const GRADE_CRITERIO = ["0.54", "0.56", "0.58", "0.6"];
function parse(f) {
  const L = fs.readFileSync(f, "utf8").replace(/\r/g, "").split("\n");
  const fam = {};
  for (const l of L) {
    const m = l.split(" ");
    if (m[0] !== "TH") continue;
    const [, F, esc, seed, a, b, c, r1, r2, r3, n1, n2, n3] = m;
    (fam[F] = fam[F] || { 7: [], 8: [] })[esc].push({ seed: +seed, th: [+a, +b, +c], r2: [+r1, +r2, +r3], n: [+n1, +n2, +n3] });
  }
  return { L, fam };
}
function boot(sorted, p, B, rand) {
  const n = sorted.length, v = [];
  for (let b = 0; b < B; b++) { const s = new Float64Array(n); for (let i = 0; i < n; i++) s[i] = sorted[Math.floor(rand() * n)]; s.sort(); v.push(q7(Array.from(s), p)); }
  v.sort((x, y) => x - y);
  return [q7(v, 0.025), q7(v, 0.975)];
}
function main() {
  const [f, Bs] = process.argv.slice(2);
  const B = Bs ? +Bs : 2000;
  const { L, fam } = parse(f);
  const rand = rng(20261014);
  const out = [];
  for (const l of L) if (/^(GT|G1|sum_a2|SNAPS|S1_FINAL_REAL|G3|FIM_FAMILIA|Tempo total)/.test(l)) out.push(l);
  const real = fam.REAL;
  let g2 = true;
  for (const esc of [7, 8]) {
    const r = real[esc][0];
    for (let k = 0; k < 3; k++) { const ok = r.th[k].toFixed(4) === ESPERADO[esc].th[k].toFixed(4); if (!ok) g2 = false; out.push(`G2 escala 10^${esc} theta_${NOMES[k]} orig medido ${r.th[k].toFixed(4)} esperado(T-248) ${ESPERADO[esc].th[k].toFixed(4)} ${ok ? "OK" : "DIVERGE"}`); }
    const okr = r.r2[1].toFixed(4) === ESPERADO[esc].r2psi.toFixed(4); if (!okr) g2 = false;
    out.push(`G2 escala 10^${esc} R2_psiE orig medido ${r.r2[1].toFixed(4)} esperado ${ESPERADO[esc].r2psi.toFixed(4)} ${okr ? "OK" : "DIVERGE"}`);
  }
  out.push(`G2 RESULTADO: ${g2 ? "controle positivo reproduz os seis theta e os dois R2 do ORIGINAL de T-248" : "INSTRUMENTO INVALIDO (estado erro)"}`);
  const nomesF = Object.keys(fam).filter((x) => x !== "REAL");
  const summ = {};
  for (const F of nomesF) {
    for (const esc of [7, 8]) {
      const all = fam[F][esc];
      const val = all.filter((x) => x.n.every((n) => n >= 3));
      out.push(`${F} 10^${esc}: replicas ${all.length}, validas ${val.length}, invalidas ${all.length - val.length}`);
      const r = real[esc][0];
      for (let k = 0; k < 3; k++) {
        const a = val.map((x) => x.th[k]), s = [...a].sort((x, y) => x - y);
        const q = { p025: q7(s, 0.025), p975: q7(s, 0.975), med: q7(s, 0.5) };
        const m = mean(a), sdv = sd(a);
        const ci025 = boot(s, 0.025, B, rand), ci975 = boot(s, 0.975, B, rand);
        const t = r.th[k];
        const f_le = s.filter((x) => x <= t).length / s.length;
        const pbil = 2 * Math.min(f_le, 1 - f_le);
        const fora = t < q.p025 || t > q.p975;
        summ[`${F}-${esc}-${k}`] = { t, q, m, sdv, fora, med: q.med, f_le };
        out.push(`${F} 10^${esc} theta_${NOMES[k]}: orig=${t.toFixed(4)} | nulo media ${m.toFixed(4)} sd ${sdv.toFixed(4)} mediana ${q.med.toFixed(4)} p2,5 ${q.p025.toFixed(4)} [boot ${ci025[0].toFixed(4)};${ci025[1].toFixed(4)}] p97,5 ${q.p975.toFixed(4)} [boot ${ci975[0].toFixed(4)};${ci975[1].toFixed(4)}] min ${s[0].toFixed(4)} max ${s[s.length - 1].toFixed(4)} | frac(theta_nulo<=orig) ${f_le.toFixed(4)} p_bilateral_emp ${pbil.toFixed(4)} z ${((t - m) / sdv).toFixed(3)} | FORA[p2,5;p97,5]=${fora}`);
      }
    }
  }
  // curva resumida: celula do criterio (psiE 10^8) por P
  out.push("CURVA psiE 10^8 (familia | mediana | sd | p2,5 | p97,5 | orig | posicao | separacao |mediana-mediana(Pcnt)|/sd(Pcnt)):");
  const ref = summ["Pcnt-8-1"];
  for (const F of nomesF) { const c = summ[`${F}-8-1`]; out.push(`CURVA ${F} | ${c.med.toFixed(4)} | ${c.sdv.toFixed(4)} | ${c.q.p025.toFixed(4)} | ${c.q.p975.toFixed(4)} | ${c.t.toFixed(4)} | ${c.fora ? "FORA" : "dentro"} | ${ref ? (Math.abs(c.med - ref.med) / ref.sdv).toFixed(3) : "n/a"}`); }
  // CRITERIO DE MORTE
  const dentro = [], fora = [], ausentes = [];
  for (const tok of GRADE_CRITERIO) { const c = summ[`P${tok}-8-1`]; if (!c) { ausentes.push(tok); continue; } (c.fora ? fora : dentro).push(tok); }
  out.push(`CRITERIO DE MORTE (celula psiE 10^8, grade P>=0.54: ${GRADE_CRITERIO.join(" ")}): dentro em [${dentro.join(" ")}] ; fora em [${fora.join(" ")}] ; ausentes [${ausentes.join(" ")}] => ${ausentes.length ? "INVALIDO (grade incompleta)" : fora.length === 0 ? "DISPARA (original dentro de [p2,5;p97,5] em todos os P da grade com P>=0.54: leitura 'o theta distingue vies de sinal de ausencia de vies' abandonada)" : "NAO DISPARA (o original sai do nulo em ao menos um P>=0.54)"}`);
  // informativo: as outras celulas, mesma regra
  for (const esc of [7, 8]) for (let k = 0; k < 3; k++) { const fo = GRADE_CRITERIO.filter((tok) => summ[`P${tok}-${esc}-${k}`] && summ[`P${tok}-${esc}-${k}`].fora); out.push(`INFORMATIVO 10^${esc} ${NOMES[k]}: P>=0.54 da grade com original FORA: [${fo.join(" ")}]`); }
  // fronteira por celula: posicao do original por P numerico crescente
  const num = nomesF.filter((x) => x !== "Pcnt").map((x) => ({ F: x, p: +x.slice(1) })).sort((a, b) => a.p - b.p);
  for (const esc of [7, 8]) for (let k = 0; k < 3; k++) out.push(`FRONTEIRA 10^${esc} ${NOMES[k]}: ` + num.map((x) => `${x.p}:${summ[`${x.F}-${esc}-${k}`].fora ? "fora" : "dentro"}`).join(" "));
  // G5a: P=cnt reproduz T-263 FIXB 10^8 psiE (mediana 1.5044, p2,5 1.4783, p97,5 1.5417, stats_t263.txt)
  if (ref) { const m = ref.med, lo = ref.q.p025, hi = ref.q.p975, sg = ref.sdv; const ok = Math.abs(m - 1.5044) < 0.5 * sg && Math.abs(lo - 1.4783) < 0.5 * sg && Math.abs(hi - 1.5417) < 0.5 * sg; out.push(`G5a Pcnt 10^8 theta_psiE: mediana ${m.toFixed(4)} (T-263 FIXB 1.5044) p2,5 ${lo.toFixed(4)} (1.4783) p97,5 ${hi.toFixed(4)} (1.5417) sd ${sg.toFixed(4)} ; tolerancia 0.5*sd => ${ok ? "OK" : "DIVERGE (instrumento suspeito, estado erro)"}`); }
  // G5b: P=0.5 reproduz T-259 FIX (mediana 1.0428, p2,5 0.8403, p97,5 1.2395)
  const c5 = summ["P0.5-8-1"];
  if (c5) { const m = c5.med, lo = c5.q.p025, hi = c5.q.p975, sg = c5.sdv; const ok = Math.abs(m - 1.0428) < 0.5 * sg && Math.abs(lo - 0.8403) < 0.5 * sg && Math.abs(hi - 1.2395) < 0.5 * sg; out.push(`G5b P0.5 10^8 theta_psiE: mediana ${m.toFixed(4)} (T-259 FIX 1.0428) p2,5 ${lo.toFixed(4)} (0.8403) p97,5 ${hi.toFixed(4)} (1.2395) sd ${sg.toFixed(4)} ; tolerancia 0.5*sd => ${ok ? "OK" : "DIVERGE (instrumento suspeito, estado erro)"}`); }
  process.stdout.write(out.join("\n") + "\n");
}
module.exports = { main };
if (require.main === module) main();
