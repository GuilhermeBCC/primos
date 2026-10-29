// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.binomio-corrigido
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Ideia do Guilherme: partir do grafo completo (só binômios) e corrigir olhando apenas as arestas
// AUSENTES, sem listar cliques.
// Fórmula (inclusão-exclusão): c_k = soma sobre conjuntos S de ausentes de (-1)^|S| * C(n - v(S), k - v(S)),
// onde v(S) = quantos vértices as ausentes de S tocam. Termo com v(S) > k vale zero, então só entram
// conjuntos de ausentes que cabem em k vértices.
// Ordem t = usar só conjuntos com |S| <= t (ordem 1 = "binômio menos uma correção por ausente").
// Compara com contagem direta dos cliques e mede quantos termos foram usados.
const SEED = +(process.argv[2] || 1);
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const r = rng(SEED);
const C = (n, k) => { if (k < 0 || k > n) return 0; let x = 1; for (let i = 0; i < k; i++) x = x * (n - i) / (i + 1); return Math.round(x); };
const pop = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
function contaDireto(n, adj) { const c = Array(n + 1).fill(0); (function rec(cand, s) { c[s]++; for (let x = cand; x; x &= x - 1) { const v = 31 - Math.clz32(x & -x); rec(cand & adj[v] & ~((2 << v) - 1), s + 1); } })((1 << n) - 1, 0); return c; }
// percorre conjuntos de ausentes que tocam <= k vértices; devolve soma por ordem |S|
function inclusaoExclusao(n, aus, k) {
  const porOrdem = [], termos = { n: 0 };
  (function rec(i, mascV, tam) {
    const v = pop(mascV); if (v > k) return;
    porOrdem[tam] = (porOrdem[tam] || 0) + (tam % 2 ? -1 : 1) * C(n - v, k - v); termos.n++;
    for (let j = i; j < aus.length; j++) rec(j + 1, mascV | 1 << aus[j][0] | 1 << aus[j][1], tam + 1);
  })(0, 0, 0);
  return { porOrdem, termos: termos.n };
}
const ausDe = (n, adj) => { const o = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!(adj[i] >> j & 1)) o.push([i, j]); return o; };

// exemplo: K5 (primos 2,3,5,7,11 = vértices 0..4) sem 7-11 e sem 2-3
{
  const n = 5, aus = [[3, 4], [0, 1]], adj = Array(n).fill(0);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && !aus.some(([a, b]) => (a === i && b === j) || (a === j && b === i))) adj[i] |= 1 << j;
  const dir = contaDireto(n, adj);
  for (let k = 2; k <= 5; k++) { const ie = inclusaoExclusao(n, aus, k); console.log(`EXEMPLO k=${k} | termos por ordem: ${ie.porOrdem.map((x, t) => `ordem${t}:${x}`).join(" ")} | soma=${ie.porOrdem.reduce((a, b) => a + b, 0)} | direto=${dir[k]}`); }
}

// aleatórios: erro de cada truncamento e quantos termos a conta exata usa
console.log("ALEATORIOS | n | p | grafos | k | exato_igual_direto | erro_medio_ordem1 | erro_medio_ordem2 | erro_medio_ordem3 | termos_medios | cliques_medios");
for (const [n, p] of [[10, 0.9], [12, 0.8], [12, 0.6], [16, 0.9]]) {
  const G = 30, acc = {};
  for (let g = 0; g < G; g++) {
    const adj = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { adj[i] |= 1 << j; adj[j] |= 1 << i; }
    const dir = contaDireto(n, adj), aus = ausDe(n, adj);
    for (const k of [3, 4, 5, 6]) {
      const ie = inclusaoExclusao(n, aus, k), a = acc[k] ||= { ok: 0, e1: 0, e2: 0, e3: 0, termos: 0, cl: 0 };
      const trunc = t => ie.porOrdem.slice(0, t + 1).reduce((x, y) => x + (y || 0), 0);
      a.ok += trunc(ie.porOrdem.length) === dir[k]; a.e1 += Math.abs(trunc(1) - dir[k]); a.e2 += Math.abs(trunc(2) - dir[k]); a.e3 += Math.abs(trunc(3) - dir[k]); a.termos += ie.termos; a.cl += dir[k];
    }
  }
  for (const k of [3, 4, 5, 6]) { const a = acc[k]; console.log(`ALEATORIOS | ${n} | ${p} | ${G} | ${k} | ${a.ok}/${G} | ${(a.e1 / G).toFixed(1)} | ${(a.e2 / G).toFixed(1)} | ${(a.e3 / G).toFixed(1)} | ${(a.termos / G).toFixed(0)} | ${(a.cl / G).toFixed(0)}`); }
}
