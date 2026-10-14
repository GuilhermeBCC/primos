// research-meta
// id: research.tarefas.t-263.stats
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// Estatisticas do nulo de T-263 (a_p do ORIGINAL). Uso: node stats-t263.js <out_nulo.txt> [B]
// Quantis tipo 7 (indice p*(n-1)); sd amostral (n-1); bootstrap percentil dos quantis (B=10000 por padrao,
// xorshift64, semente 20261014 = data 2026-10-14 sem hifens, definicao arbitraria do pre-registro).
// Replica invalida = algum dos tres S com n<3 pontos na regressao (theta=-1): contada e excluida (pre-registro de T-263, herdado de T-256).
"use strict";
const fs = require("fs");
const q7 = (s, p) => { const i = p * (s.length - 1), lo = Math.floor(i); return s[lo] + (s[Math.min(lo + 1, s.length - 1)] - s[lo]) * (i - lo); };
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const sd = (a) => { const m = mean(a); return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / (a.length - 1)); };
function rng(seed) { let x = BigInt(seed) | 1n; const M = (1n << 64n) - 1n; return () => { x ^= (x << 13n) & M; x ^= x >> 7n; x ^= (x << 17n) & M; return Number(x >> 11n) / 2 ** 53; }; }
const NOMES = ["S1", "psiE", "S3"];
const ESPERADO = { // T-248 resumo.tsv, programa ORIGINAL (theta, 4 decimais; R2_psiE)
  7: { th: [1.4180, 1.5025, 0.9113], r2psi: 0.9997 },
  8: { th: [1.4225, 1.5001, 0.9175], r2psi: 0.9999 },
};
const PUBLICADO = [1.423, 1.500, 0.918]; // T-248 resumo.tsv linha 'publicado' (documento)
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
  for (let b = 0; b < B; b++) {
    const s = new Float64Array(n);
    for (let i = 0; i < n; i++) s[i] = sorted[Math.floor(rand() * n)];
    s.sort();
    v.push(q7(Array.from(s), p));
  }
  v.sort((x, y) => x - y);
  return [q7(v, 0.025), q7(v, 0.975)];
}
function main() {
  const [f, Bs] = process.argv.slice(2);
  const B = Bs ? +Bs : 10000;
  const { L, fam } = parse(f);
  const rand = rng(20261014); // uma unica instancia, consumida em ordem (pre-registro de T-263, herdado de T-256)
  const out = [];
  for (const l of L) if (/^(GT|G1|sum_a2|SNAPS|S1_FINAL_REAL|G3|FIM_FAMILIA|Tempo total)/.test(l)) out.push(l);
  // G2 controle positivo
  const real = fam.REAL;
  let g2 = true;
  for (const esc of [7, 8]) {
    const r = real[esc][0];
    for (let k = 0; k < 3; k++) { const ok = r.th[k].toFixed(4) === ESPERADO[esc].th[k].toFixed(4); if (!ok) g2 = false; out.push(`G2 escala 10^${esc} theta_${NOMES[k]} orig medido ${r.th[k].toFixed(4)} esperado(T-248) ${ESPERADO[esc].th[k].toFixed(4)} ${ok ? "OK" : "DIVERGE"}`); }
    const okr = r.r2[1].toFixed(4) === ESPERADO[esc].r2psi.toFixed(4); if (!okr) g2 = false;
    out.push(`G2 escala 10^${esc} R2_psiE orig medido ${r.r2[1].toFixed(4)} esperado ${ESPERADO[esc].r2psi.toFixed(4)} ${okr ? "OK" : "DIVERGE"}`);
  }
  out.push(`G2 RESULTADO: ${g2 ? "controle positivo reproduz os seis theta e os dois R2 do ORIGINAL de T-248" : "INSTRUMENTO INVALIDO (estado erro)"}`);
  const summ = {};
  for (const F of ["FIXB", "MTB", "CTRL", "FIXW"]) {
    if (!fam[F]) continue;
    for (const esc of [7, 8]) {
      const all = fam[F][esc];
      const val = all.filter((x) => x.n.every((n) => n >= 3));
      out.push(`${F} 10^${esc}: replicas ${all.length}, validas ${val.length}, invalidas ${all.length - val.length}`);
      const r = real[esc][0];
      const cols = [];
      for (let k = 0; k < 3; k++) {
        const a = val.map((x) => x.th[k]), s = [...a].sort((x, y) => x - y);
        const q = { p025: q7(s, 0.025), p975: q7(s, 0.975), p005: q7(s, 0.005), p995: q7(s, 0.995), med: q7(s, 0.5) };
        const m = mean(a), sdv = sd(a);
        const ci025 = boot(s, 0.025, F !== "MTB" ? B : Math.min(B, 2000), rand), ci975 = boot(s, 0.975, F !== "MTB" ? B : Math.min(B, 2000), rand);
        const t = r.th[k];
        const f_le = s.filter((x) => x <= t).length / s.length;
        const pbil = 2 * Math.min(f_le, 1 - f_le);
        const fora = t < q.p025 || t > q.p975;
        const fora99 = t < q.p005 || t > q.p995;
        const r2s = val.map((x) => x.r2[k]).sort((x, y) => x - y);
        out.push(`${F} 10^${esc} theta_${NOMES[k]}: orig=${t.toFixed(4)} | nulo media ${m.toFixed(4)} sd ${sdv.toFixed(4)} mediana ${q.med.toFixed(4)} p2,5 ${q.p025.toFixed(4)} [boot ${ci025[0].toFixed(4)};${ci025[1].toFixed(4)}] p97,5 ${q.p975.toFixed(4)} [boot ${ci975[0].toFixed(4)};${ci975[1].toFixed(4)}] p0,5 ${q.p005.toFixed(4)} p99,5 ${q.p995.toFixed(4)} min ${s[0].toFixed(4)} max ${s[s.length - 1].toFixed(4)} | frac(theta_nulo<=orig) ${f_le.toFixed(4)} p_bilateral_emp ${pbil.toFixed(4)} z ${((t - m) / sdv).toFixed(3)} | FORA[p2,5;p97,5]=${fora} FORA[p0,5;p99,5]=${fora99} | R2 nulo p2,5 ${q7(r2s, 0.025).toFixed(4)} med ${q7(r2s, 0.5).toFixed(4)} p97,5 ${q7(r2s, 0.975).toFixed(4)} R2 orig ${r.r2[k].toFixed(4)} | publicado ${PUBLICADO[k].toFixed(3)} (esc 8 apenas informativo) | n_nulo>=orig ${s.filter((x) => x >= t).length} de ${s.length} ; n_nulo<=orig ${s.filter((x) => x <= t).length}`);
        cols.push({ s, q, t, fora, fora99, esc, k, a });
        summ[`${F}-${esc}-${k}`] = { fora, fora99, t, q };
      }
      // taxa conjunta de falso alarme sob o proprio nulo (dentro da amostra): >=1 dos 3 theta fora de [p2,5;p97,5] nesta escala
      let alguma = 0;
      for (let i = 0; i < val.length; i++) { let o = false; for (let k = 0; k < 3; k++) { const c = cols[k]; if (val[i].th[k] < c.q.p025 || val[i].th[k] > c.q.p975) o = true; } if (o) alguma++; }
      out.push(`${F} 10^${esc}: fracao das replicas com >=1 dos 3 theta fora de [p2,5;p97,5] (falso alarme conjunto, nesta escala, dentro da amostra) ${(alguma / val.length).toFixed(4)}`);
      summ[`${F}-${esc}-conj`] = alguma / val.length;
    }
    // falso alarme conjunto nas duas escalas (6 celulas), por replica comum (mesma semente nas duas escalas)
    const a7 = fam[F][7], a8 = fam[F][8];
    const ok = (x) => x.n.every((n) => n >= 3);
    const cut = {};
    for (const esc of [7, 8]) cut[esc] = [0, 1, 2].map((k) => { const s = fam[F][esc].filter(ok).map((x) => x.th[k]).sort((x, y) => x - y); return [q7(s, 0.025), q7(s, 0.975)]; });
    let n6 = 0, alg6 = 0;
    for (let i = 0; i < a7.length; i++) {
      if (!ok(a7[i]) || !ok(a8[i])) continue; n6++;
      let o = false; for (const [esc, x] of [[7, a7[i]], [8, a8[i]]]) for (let k = 0; k < 3; k++) if (x.th[k] < cut[esc][k][0] || x.th[k] > cut[esc][k][1]) o = true;
      if (o) alg6++;
    }
    out.push(`${F}: fracao das replicas com >=1 das 6 celulas (3 theta x 2 escalas) fora de [p2,5;p97,5] (falso alarme conjunto das 6 celulas, dentro da amostra) ${(alg6 / n6).toFixed(4)} de ${n6}`);
    summ[`${F}-conj6`] = alg6 / n6;
  }
  // CRITERIO DE MORTE (FIXB primaria): theta_psiE do original a 10^8 dentro de [p2,5;p97,5] do nulo
  const cm = summ["FIXB-8-1"];
  out.push(`CRITERIO DE MORTE (FIXB, M=${fam.FIXB[8].length}): theta_psiE orig 10^8 = ${cm.t.toFixed(4)} ; [p2,5;p97,5] = [${cm.q.p025.toFixed(4)};${cm.q.p975.toFixed(4)}] => ${cm.fora ? "FORA do nulo com vies: DISPARA (leitura 'o vies medio de sinal de a_p do original explica o theta publicado' abandonada)" : "DENTRO do nulo com vies: o criterio NAO dispara (leitura sobrevive)"}`);
  const resto = []; for (const esc of [7, 8]) for (let k = 0; k < 3; k++) { const c = summ[`FIXB-${esc}-${k}`]; resto.push(`10^${esc} ${NOMES[k]}: ${c.fora ? "fora" : "dentro"}`); }
  out.push("INFORMATIVO (seis celulas, FIXB): " + resto.join(" ; "));
  // G4 FIXB x MTB
  if (fam.MTB) for (const esc of [7, 8]) for (let k = 0; k < 3; k++) {
    const a = fam.FIXB[esc].filter((x) => x.n.every((n) => n >= 3)).map((x) => x.th[k]).sort((x, y) => x - y), b = fam.MTB[esc].filter((x) => x.n.every((n) => n >= 3)).map((x) => x.th[k]).sort((x, y) => x - y);
    out.push(`G4 10^${esc} theta_${NOMES[k]}: mediana FIXB ${q7(a, 0.5).toFixed(4)} MTB ${q7(b, 0.5).toFixed(4)} (dif/sd_FIX ${((q7(a, 0.5) - q7(b, 0.5)) / sd(a)).toFixed(3)}) ; sd FIXB ${sd(a).toFixed(4)} MTB ${sd(b).toFixed(4)} ; p2,5 FIXB ${q7(a, 0.025).toFixed(4)} MTB ${q7(b, 0.025).toFixed(4)} ; p97,5 FIXB ${q7(a, 0.975).toFixed(4)} MTB ${q7(b, 0.975).toFixed(4)}`);
  }
  // G5 controle: CTRL (P=1/2, mesmo codigo) deve reproduzir o nulo simetrico de T-259 (FIX 10^8 theta_psiE: mediana 1.0428, p2,5 0.8403, p97,5 1.2395, stats_t259.txt)
  if (fam.CTRL) { const s = fam.CTRL[8].filter((x) => x.n.every((n) => n >= 3)).map((x) => x.th[1]).sort((x, y) => x - y); const m = q7(s, 0.5), lo = q7(s, 0.025), hi = q7(s, 0.975), sg = sd(s); const ok = Math.abs(m - 1.0428) < 0.5 * sg && Math.abs(lo - 0.8403) < 0.5 * sg && Math.abs(hi - 1.2395) < 0.5 * sg; out.push(`G5 CTRL(P=1/2) 10^8 theta_psiE: mediana ${m.toFixed(4)} (T-259 1.0428) p2,5 ${lo.toFixed(4)} (0.8403) p97,5 ${hi.toFixed(4)} (1.2395) sd ${sg.toFixed(4)} ; tolerancia 0.5*sd => ${ok ? "OK" : "DIVERGE (instrumento suspeito, estado erro)"}`); }
  process.stdout.write(out.join("\n") + "\n");
}
module.exports = { main };
if (require.main === module) main();
