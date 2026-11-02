// research-meta
// id: research.evidencias.ramsey-pascal-paley
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Pergunta do Guilherme (2026-11-02): há relação entre Pascal/potências de 2/primos e números de Ramsey?
// R(k,k) > n  <=>  existe grafo com n vértices sem K_k e sem k vértices independentes.
// (1) Cota de Erdős (Pascal + potências de 2): se C(n,k) * 2^(1 - C(k,2)) < 1, então R(k,k) > n.
// (2) Cota pelos primos (Paley): o Paley é autocomplementar; se omega(P_p) < k, então R(k,k) > p.
// (3) Triângulos do Paley: c3 = p(p-1)(p-5)/48 zera exatamente em p = 5 (R(3,3) = 6).
const C = (n, k) => { let x = 1; for (let i = 0; i < k; i++) x = x * (n - i) / (i + 1); return x; };
function paley(p) { const Q = new Set(); for (let x = 1; x < p; x++) Q.add(x * x % p); return Array.from({ length: p }, (_, i) => { let m = 0n; for (let j = 0; j < p; j++) if (i !== j && Q.has(((j - i) % p + p) % p)) m |= 1n << BigInt(j); return m; }); }
const pop = m => { let c = 0; while (m) { m &= m - 1n; c++; } return c; };
function omega(adj) { // vértice 0 está em algum clique máximo (transitividade): busca só a partir dele
  let best = 0;
  (function rec(cand, s) { if (s > best) best = s; if (s + pop(cand) <= best) return; while (cand) { if (s + pop(cand) <= best) return; const v = BigInt(cand.toString(2).length - 1); cand &= ~(1n << v); rec(cand & adj[Number(v)], s + 1); } })(adj[0], 1);
  return best;
}
const isPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
const om = [];
for (let p = 5; p <= 113; p++) if (isPrime(p) && p % 4 === 1) om.push([p, omega(paley(p))]);
console.log("Paley: " + om.map(([p, w]) => `p=${p}:omega=${w}`).join(" "));
console.log("k | Erdos: maior n com C(n,k)*2^(1-C(k,2)) < 1 | Paley: maior p (<=113) com omega(P_p) < k");
for (let k = 3; k <= 7; k++) {
  let n = k; while (C(n + 1, k) * 2 ** (1 - C(k, 2)) < 1) n++;
  const ps = om.filter(([, w]) => w < k).map(([p]) => p);
  console.log(`${k} | R(${k},${k}) > ${C(k, k) * 2 ** (1 - C(k, 2)) < 1 ? n : "-"} | R(${k},${k}) > ${ps.length ? Math.max(...ps) : "-"}`);
}
for (const p of [5, 13, 17, 29]) console.log(`c3(P_${p}) = p(p-1)(p-5)/48 = ${p * (p - 1) * (p - 5) / 48}`);
