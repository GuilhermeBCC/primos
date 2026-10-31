// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.posicoes-3d
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-31
// atualizado_em: 2026-10-31
// Gera a tabela U3 da aba "Todos os cliques em 3D" de cliques-duas-cores.html (versão 29): uma direção 3D por vértice,
// para n = 4 … 8, escolhida ao acaso (semente fixa 777, 4000 tentativas) para afastar os nós do mesmo andar.
// Nota = menor distância 3D entre dois nós do mesmo andar / maior raio horizontal de andar. Imprime também a
// maior espessura do andar (meia altura), para escolher o espaço entre andares.
const combs = (n, k) => { const o = []; (function r(s, c) { if (c.length === k) { o.push(c); return; } for (let v = s; v < n; v++) r(v + 1, [...c, v]); })(0, []); return o; };
let s = 777; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
function medir(u) {
  const n = u.length, S = u.reduce((a, v) => a.map((x, k) => x + v[k]), [0, 0, 0]); let pior = Infinity, raio = 0, esp = 0;
  for (let m = 2; m <= n; m++) {
    const P = combs(n, m).map(T => { const p = [0, 0, 0]; for (const v of T) for (let k = 0; k < 3; k++) p[k] += u[v][k]; return p.map((x, k) => x - m / n * S[k]); });
    for (const p of P) { raio = Math.max(raio, Math.hypot(p[0], p[2])); esp = Math.max(esp, Math.abs(p[1])); }
    for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) pior = Math.min(pior, Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1], P[i][2] - P[j][2]));
  }
  return { q: pior / raio, raio, esp };
}
const melhor = {};
for (let n = 4; n <= 8; n++) {
  let best = null;
  for (let t = 0; t < 4000; t++) {
    const u = [...Array(n).keys()].map(i => { const a = 2 * Math.PI * i / n + (rnd() - 0.5) * 0.9, r = 0.7 + rnd() * 0.6, h = (rnd() - 0.5) * 0.7; return [+(r * Math.cos(a)).toFixed(3), +h.toFixed(3), +(r * Math.sin(a)).toFixed(3)]; });
    const m = medir(u);
    if (!best || m.q > best.m.q) best = { u, m };
  }
  melhor[n] = best.u;
  console.log(`n=${n} nota=${best.m.q.toFixed(3)} raio=${best.m.raio.toFixed(2)} meia_espessura=${best.m.esp.toFixed(2)}`);
}
console.log(JSON.stringify(melhor));
