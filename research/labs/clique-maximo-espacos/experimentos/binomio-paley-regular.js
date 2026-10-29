// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.binomio-paley-regular
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Continuação de binomio-paley.js: acrescenta a regularidade do Paley ao modelo.
// O Paley é transitivo nos vértices, nas arestas e nas não-arestas (x -> a + b x, b resíduo; e o mapa
// do autocomplemento). Consequência: toda contagem ENRAIZADA (num vértice, numa aresta ou numa
// não-aresta) é igual para todas as raízes. Daí saem equações "de produto":
//   para tipos enraizados F1 (a vértices) e F2 (b vértices) com a mesma raiz R (|R| = 1 ou 2):
//   soma_R r_R(F1) * r_R(F2) = (nº de raízes) * r(F1) * r(F2)   (transitividade)
//   e o lado esquerdo = soma_F c(F; F1, F2) ind(F)  +  termos com sobreposição maior (camadas de baixo, conhecidos),
//   onde F tem k = a + b - |R| vértices.  Os lados direitos vêm das camadas de baixo, então
//   cada par (F1, F2) dá uma equação LINEAR nas incógnitas da camada k.
// Mede: números novos por camada com (L) subida, (S) autocomplemento, (V) raiz vértice,
// (E) raiz aresta, (N) raiz não-aresta. Controles esperados: camada 3 -> 0 (Goodman);
// camada 4 -> 1 (EPS 1981: só k4 / f(p) é novo).
const MOD = [1000003, 999983];
function perms(t) { const o = []; (function pr(a, rest) { if (!rest.length) { o.push(a); return; } rest.forEach((x, i) => pr([...a, x], rest.filter((_, j) => j !== i))); })([], [...Array(t).keys()]); return o; }
const PERMS = [0, 1, 2, 3, 4, 5, 6].map(perms);
function classes(k) {
  const pares = []; for (let i = 0; i < k; i++) for (let j = i + 1; j < k; j++) pares.push([i, j]);
  const idx = Array.from({ length: k }, () => Array(k).fill(-1)); pares.forEach(([i, j], t) => { idx[i][j] = idx[j][i] = t; });
  const total = 1 << pares.length, canon = new Int32Array(total).fill(-1);
  for (let m = 0; m < total; m++) if (canon[m] < 0) { const orb = PERMS[k].map(pi => { let o = 0; pares.forEach(([i, j], t) => { if (m >> t & 1) o |= 1 << idx[pi[i]][pi[j]]; }); return o; }); const c = Math.min(...orb); for (const x of orb) canon[x] = c; }
  const reps = [...new Set(canon)].sort((a, b) => a - b), id = new Map(reps.map((c, i) => [c, i]));
  return { k, pares, idx, canon, reps, id, full: total - 1 };
}
const adjOf = (C, m) => (i, j) => i !== j && (m >> C.idx[i][j] & 1) === 1;
// forma canônica de um subgrafo enraizado: vértices `vs` (as r primeiras posições são a raiz)
const memo = new Map();
function canonRooted(adj, vs, r) {
  const t = vs.length; let key = ""; for (let i = 0; i < t; i++) for (let j = i + 1; j < t; j++) key += adj(vs[i], vs[j]) ? "1" : "0";
  const mk = t + ":" + r + ":" + key; if (memo.has(mk)) return memo.get(mk);
  const bit = (i, j) => { if (i > j) [i, j] = [j, i]; let p = 0; for (let a = 0; a < i; a++) p += t - 1 - a; return key[p + j - i - 1] === "1"; };
  let best = null;
  for (const pi of PERMS[t]) {
    if (!pi.slice(0, r).every(x => x < r)) continue; // raiz vai para raiz
    let s = ""; const inv = Array(t); pi.forEach((x, i) => inv[x] = i);
    for (let i = 0; i < t; i++) for (let j = i + 1; j < t; j++) s += bit(inv[i], inv[j]) ? "1" : "0";
    if (best === null || s < best) best = s;
  }
  const out = t + ":" + r + ":" + best; memo.set(mk, out); return out;
}
function subsets(arr, s) { const o = []; (function rec(i, cur) { if (cur.length === s) { o.push(cur); return; } for (let j = i; j < arr.length; j++) rec(j + 1, [...cur, arr[j]]); })(0, []); return o; }
function apaga(C, Cm, m, v) { const keep = [...Array(C.k).keys()].filter(x => x !== v); let o = 0; Cm.pares.forEach(([i, j], t) => { if (m >> C.idx[keep[i]][keep[j]] & 1) o |= 1 << t; }); return Cm.canon[o]; }
function posto(rows, ncol, mod) {
  const M = rows.map(r => r.map(x => ((x % mod) + mod) % mod)); let rk = 0; const B = BigInt(mod);
  const inv = a => { let r = 1n, b = BigInt(a), e = mod - 2; while (e) { if (e & 1) r = r * b % B; b = b * b % B; e >>= 1; } return Number(r); };
  for (let c = 0; c < ncol && rk < M.length; c++) {
    const piv = M.findIndex((r, i) => i >= rk && r[c] !== 0); if (piv < 0) continue;
    [M[rk], M[piv]] = [M[piv], M[rk]]; const iv = inv(M[rk][c]);
    for (let i = 0; i < M.length; i++) if (i !== rk && M[i][c]) { const f = BigInt(M[i][c]) * BigInt(iv) % B; for (let j = c; j < ncol; j++) M[i][j] = Number((BigInt(M[i][j]) - f * BigInt(M[rk][j]) % B + B) % B); }
    rk++;
  }
  return rk;
}
// equações de produto para raiz de tipo `raiz` ("V" vértice, "E" aresta, "N" não-aresta)
function produto(C, raiz) {
  const k = C.k, r = raiz === "V" ? 1 : 2, linhas = new Map();
  C.reps.forEach((m, f) => {
    const adj = adjOf(C, m), raizes = [];
    if (r === 1) for (let v = 0; v < k; v++) raizes.push([v]);
    else for (let u = 0; u < k; u++) for (let w = u + 1; w < k; w++) if (adj(u, w) === (raiz === "E")) raizes.push([u, w]);
    for (const R of raizes) {
      const resto = [...Array(k).keys()].filter(x => !R.includes(x));
      for (let a1 = 1; a1 < resto.length; a1++) for (const A of subsets(resto, a1)) {
        const Bs = resto.filter(x => !A.includes(x));
        const t1 = canonRooted(adj, [...R, ...A], r), t2 = canonRooted(adj, [...R, ...Bs], r);
        const chave = t1 < t2 ? t1 + "|" + t2 : t2 + "|" + t1;
        if (!linhas.has(chave)) linhas.set(chave, Array(C.reps.length).fill(0));
        linhas.get(chave)[f]++;
      }
    }
  });
  return [...linhas.values()];
}
const CL = [null, null, classes(2), classes(3), classes(4), classes(5), classes(6)];
console.log("camada k | tipos | L | L+S | L+S+V | L+S+V+E | L+S+V+E+N   (numeros novos; posto mod 2 primos)");
for (let k = 3; k <= 6; k++) {
  const C = CL[k], Cm = CL[k - 1], n = C.reps.length;
  const L = Array.from({ length: Cm.reps.length }, () => Array(n).fill(0));
  C.reps.forEach((m, f) => { for (let v = 0; v < k; v++) L[Cm.id.get(apaga(C, Cm, m, v))][f]++; });
  const S = []; C.reps.forEach((m, f) => { const g = C.id.get(C.canon[C.full & ~m]); if (g > f) { const r = Array(n).fill(0); r[f] = 1; r[g] = -1; S.push(r); } });
  const V = produto(C, "V"), E = produto(C, "E"), N = produto(C, "N");
  const conj = [L, [...L, ...S], [...L, ...S, ...V], [...L, ...S, ...V, ...E], [...L, ...S, ...V, ...E, ...N]];
  const out = conj.map(rows => { const ps = MOD.map(md => posto(rows, n, md)); return `${n - ps[0]}${ps[0] === ps[1] ? "" : "(?)"}`; });
  console.log(`${k} | ${n} | ${out.join(" | ")}`);
}
