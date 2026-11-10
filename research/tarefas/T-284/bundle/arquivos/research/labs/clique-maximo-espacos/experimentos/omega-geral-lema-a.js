// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.omega-geral-lema-a
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09 (gerador trocado)
// Pedido do Guilherme (2026-11-09, "generalizar para todo ω"; consolidado §6o; OP-972).
// Teste abstrato do "Lema A geral": sequências positivas c_0 = 1, c_1, …, c_k com razões r_l = c_{l+1}/c_l tais que
//   r_l ≤ r_{l−1}/4 para 2 ≤ l ≤ k − 1   (hipótese Ck)   e   r_1 ≤ r_0/2   (fato de grafo: c_2 < n²/2).
// Sorteia razões no limite e dentro dele (log-uniforme no fator) e confere se P(u_j), u_j = −c_j/(2c_{j+1}),
// tem sinal (−1)^j para j = 2..k−1, e se P tem só raízes reais. Aritmética em double, com margem relativa.
// Uso: node omega-geral-lema-a.js <k máximo> <sorteios por k> [semente]
'use strict';
const [KS, NS, SEM] = process.argv.slice(2); const KMAX = +KS, N = +NS; let seed = +(SEM || 777);
// gerador mulberry32 (32 bits, Math.imul); o LCG em double anterior tinha período ~10⁴ (achado do subagente revisor)
const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
for (let k = 4; k <= KMAX; k++) { let falhaSinal = 0, pior = Infinity, ex = '';
  const distintos = new Set();
  for (let it = 0; it < N; it++) {
    const r = [1 + rnd() * 1e3]; // r_0 = n
    r.push(r[0] / 2 / Math.exp(rnd() * rnd() * 5)); // r_1 ≤ r_0/2
    for (let l = 2; l < k; l++) r.push(r[l - 1] / 4 / (rnd() < 0.5 ? 1 : Math.exp(rnd() * 3)));
    const c = [1]; for (let l = 0; l < k; l++) c.push(c[l] * r[l]);
    for (let j = 2; j <= k - 1; j++) { const u = -c[j] / (2 * c[j + 1]); let s = 0, mag = 0;
      for (let i = 0; i <= k; i++) { const t = c[i] * u ** i; s += t; mag += Math.abs(t); }
      const rel = s * (j % 2 ? -1 : 1) / mag; if (rel < pior) { pior = rel; ex = `j=${j} razões=[${r.map(x => x.toPrecision(3))}]`; }
      if (rel <= 1e-12) { falhaSinal++; break; } } distintos.add(r.map(x => x.toPrecision(12)).join(",")); }
  console.log(`k=${k}: ${N} sorteios (${distintos.size} distintos); sinal errado em algum u_j: ${falhaSinal}; menor margem relativa ${pior.toExponential(3)} (${ex})`); }
