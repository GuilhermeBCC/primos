// research-meta: T-182 | resume a Fase 2 de uma saida de np_cm_transition (media, dp, min, max do excesso por classe, q>3)
// uso: node fase2_resumo.js <saida.txt>
"use strict";
const fs = require("fs");

function lerFase2(txt) {
  const rows = [];
  for (const line of txt.split(/\r?\n/)) {
    const m = line.match(/^\s+(\d+)\s+(-?\d)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)\s+(RESS|INERT)/);
    if (m) rows.push({ q: +m[1], leg: +m[2], frac: +m[3], exc: +m[6] });
  }
  return rows;
}

function estat(a) {
  const n = a.length, mu = a.reduce((s, x) => s + x, 0) / n;
  const sd = Math.sqrt(a.reduce((s, x) => s + (x - mu) ** 2, 0) / (n - 1));
  return { n, media: +mu.toFixed(4), dp: +sd.toFixed(4), min: Math.min(...a), max: Math.max(...a) };
}

function resumir(txt) {
  const rows = lerFase2(txt);
  const R = rows.filter((r) => r.q > 3 && r.leg === 1).map((r) => r.exc);
  const N = rows.filter((r) => r.q > 3 && r.leg === -1).map((r) => r.exc);
  return {
    linhas_fase2: rows.length, ressonante: estat(R), nao_ressonante: estat(N),
    ress_fora_1_40_pm_0_02: rows.filter((r) => r.q > 3 && r.leg === 1 && Math.abs(r.exc - 1.40) > 0.02).map((r) => [r.q, r.exc]),
    non_fora_0_60_pm_0_02: rows.filter((r) => r.q > 3 && r.leg === -1 && Math.abs(r.exc - 0.60) > 0.02).map((r) => [r.q, r.exc]),
  };
}

module.exports = { lerFase2, estat, resumir };

if (require.main === module) {
  console.log(JSON.stringify(resumir(fs.readFileSync(process.argv[2], "utf8")), null, 1));
}
