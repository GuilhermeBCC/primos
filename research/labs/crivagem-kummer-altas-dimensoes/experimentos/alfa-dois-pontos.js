// research-meta
// id: research.labs.crivagem-kummer-altas-dimensoes.experimentos.alfa-dois-pontos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Refaz o "alpha ~ 1.4359" de 25_densidade_nula_3d.py (research/tarefas/T-144/outbox/codigo/), fonte do
// 1,44 de C-073: inclinacao log-log de DOIS pontos, d(N) e d(3N), densidade squarefree de trinomiais
// (x+y+z <= N, mesmo objeto e mesmo teste de Legendre do script). Depois mede o MESMO estimador em N maior.
// Uso: node alfa-dois-pontos.js [NMAX=1800]   (NMAX=1800 leva alguns minutos)
'use strict';
function densidades(NMAX) {
  const P = []; for (let i = 2; i <= NMAX; i++) if (P.every(p => p * p > i || i % p)) P.push(i);
  const vf = (n, p) => { let r = 0; while (n) { n = Math.floor(n / p); r += n; } return r; };
  const d = []; let a = 0, t = 0;
  for (let s = 0; s <= NMAX; s++) {
    const ps = P.filter(p => p <= s);
    for (let x = 0; x <= s; x++) for (let y = 0; y <= s - x; y++) {
      const z = s - x - y; t++;
      let ok = true;
      for (const p of ps) if (vf(s, p) - vf(x, p) - vf(y, p) - vf(z, p) >= 2) { ok = false; break; }
      if (ok) a++;
    }
    d[s] = a / t;
  }
  return d;
}
const alfa = (d, n1, n2) => -(Math.log(d[n2]) - Math.log(d[n1])) / (Math.log(n2) - Math.log(n1));
module.exports = { densidades, alfa };
if (require.main === module) {
  const NMAX = +process.argv[2] || 1800, d = densidades(NMAX);
  console.log(`densidade N=40 ${(100 * d[40]).toFixed(4)}% N=120 ${(100 * d[120]).toFixed(4)}%`);
  console.log(`alpha_script(40,120)=${alfa(d, 40, 120).toFixed(4)}`);
  for (const n of [10, 20, 40, 60, 80, 100, 120, 150, 200, 300, 400, 500, 600]) if (3 * n <= NMAX) console.log(`alpha(${n},${3 * n})=${alfa(d, n, 3 * n).toFixed(4)}`);
}
