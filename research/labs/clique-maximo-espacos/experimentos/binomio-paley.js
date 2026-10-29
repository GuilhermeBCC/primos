// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.binomio-paley
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// "Binômio no Paley" (pedido do Guilherme, 2026-10-29).
// No Paley as arestas ausentes formam outro Paley (x -> n*x, n não-resíduo, troca grafo e complemento).
// Aplicar o binômio corrigido (inclusão-exclusão nas ausentes) a um grafo autocomplementar equivale,
// conjunto a conjunto, a dizer: para todo tipo F de subgrafo induzido, ind(F) = ind(complemento de F).
//
// Pergunta: quantos números NOVOS cada camada k pede, sabendo tudo das camadas abaixo?
//   Incógnitas da camada k: ind(F) para cada classe F de grafo com k vértices.
//   Equações:
//     (L) subida: para cada classe F' com k-1 vértices, soma_F a(F,F') ind(F) = (p-k+1) ind(F'),
//         a(F,F') = quantos (k-1)-subconjuntos de F induzem F' (lemma de Kocay; a camada de baixo é conhecida);
//     (S) autocomplemento: ind(F) = ind(F barra).
//   números novos na camada k = classes_k - posto(equações).  Calculado sem (S) (grafo qualquer) e com (S).
// Conferência: em Paley reais (p = 13, 17, 29), conta ind(F) direto e verifica (L) e (S).
const MOD = [1000003, 999983];
function classes(k) {
  const pares = []; for (let i = 0; i < k; i++) for (let j = i + 1; j < k; j++) pares.push([i, j]);
  const idx = Array.from({ length: k }, () => Array(k).fill(-1)); pares.forEach(([i, j], t) => { idx[i][j] = idx[j][i] = t; });
  const perms = []; (function pr(a, rest) { if (!rest.length) { perms.push(a); return; } rest.forEach((x, i) => pr([...a, x], rest.filter((_, t) => t !== i))); })([], [...Array(k).keys()]);
  const total = 1 << pares.length, canon = new Int32Array(total).fill(-1);
  for (let m = 0; m < total; m++) if (canon[m] < 0) { const orb = perms.map(pi => { let o = 0; pares.forEach(([i, j], t) => { if (m >> t & 1) o |= 1 << idx[pi[i]][pi[j]]; }); return o; }); const c = Math.min(...orb); for (const x of orb) canon[x] = c; }
  const reps = [...new Set(canon)].sort((a, b) => a - b), id = new Map(reps.map((c, i) => [c, i]));
  return { k, pares, idx, canon, reps, id, full: total - 1 };
}
function apaga(C, Cm, m, v) { // máscara da camada k -> máscara canônica da camada k-1 tirando o vértice v
  const keep = [...Array(C.k).keys()].filter(x => x !== v); let o = 0;
  Cm.pares.forEach(([i, j], t) => { if (m >> C.idx[keep[i]][keep[j]] & 1) o |= 1 << t; });
  return Cm.canon[o];
}
function posto(rows, ncol, mod) {
  const M = rows.map(r => r.map(x => ((x % mod) + mod) % mod)); let rk = 0;
  const inv = a => { let r = 1, b = a, e = mod - 2; while (e) { if (e & 1) r = Number(BigInt(r) * BigInt(b) % BigInt(mod)); b = Number(BigInt(b) * BigInt(b) % BigInt(mod)); e >>= 1; } return r; };
  for (let c = 0; c < ncol && rk < M.length; c++) {
    let piv = M.findIndex((r, i) => i >= rk && r[c] !== 0); if (piv < 0) continue;
    [M[rk], M[piv]] = [M[piv], M[rk]]; const iv = inv(M[rk][c]);
    for (let i = 0; i < M.length; i++) if (i !== rk && M[i][c]) { const f = Number(BigInt(M[i][c]) * BigInt(iv) % BigInt(mod)); for (let j = c; j < ncol; j++) M[i][j] = (M[i][j] - Number(BigInt(f) * BigInt(M[rk][j]) % BigInt(mod)) + mod) % mod; }
    rk++;
  }
  return rk;
}
const CL = [null, null, classes(2), classes(3), classes(4), classes(5), classes(6)];
console.log("camada k | classes | numeros_novos_grafo_qualquer | numeros_novos_autocomplementar | classes_autocomplementares");
for (let k = 3; k <= 6; k++) {
  const C = CL[k], Cm = CL[k - 1], n = C.reps.length, a = Array.from({ length: Cm.reps.length }, () => Array(n).fill(0));
  C.reps.forEach((m, f) => { for (let v = 0; v < k; v++) a[Cm.id.get(apaga(C, Cm, m, v))][f]++; });
  const L = a, S = [];
  C.reps.forEach((m, f) => { const g = C.id.get(C.canon[C.full & ~m]); if (g > f) { const r = Array(n).fill(0); r[f] = 1; r[g] = -1; S.push(r); } });
  const autoc = C.reps.filter(m => C.canon[C.full & ~m] === m).length;
  const pq = MOD.map(md => posto(L, n, md)), ps = MOD.map(md => posto([...L, ...S], n, md));
  console.log(`${k} | ${n} | ${n - pq[0]} (posto ${pq.join("/")}) | ${n - ps[0]} (posto ${ps.join("/")}) | ${autoc}`);
}

// conferência em Paley reais
const sq = p => { const s = new Set(); for (let x = 1; x < p; x++) s.add(x * x % p); return s; };
for (const p of [13, 17, 29]) {
  const Q = sq(p), A = (i, j) => i !== j && Q.has(((i - j) % p + p) % p);
  const ind = {}; let okS = true, okL = true;
  for (let k = 2; k <= 6; k++) {
    const C = CL[k]; ind[k] = Array(C.reps.length).fill(0);
    (function rec(s, S) {
      if (S.length === k) { let m = 0; C.pares.forEach(([i, j], t) => { if (A(S[i], S[j])) m |= 1 << t; }); ind[k][C.id.get(C.canon[m])]++; return; }
      for (let v = s; v <= p - (k - S.length); v++) rec(v + 1, [...S, v]);
    })(0, []);
    C.reps.forEach((m, f) => { if (ind[k][f] !== ind[k][C.id.get(C.canon[C.full & ~m])]) okS = false; });
    if (k >= 3) { const Cm = CL[k - 1], tot = Array(Cm.reps.length).fill(0); C.reps.forEach((m, f) => { for (let v = 0; v < k; v++) tot[Cm.id.get(apaga(C, Cm, m, v))] += ind[k][f]; }); tot.forEach((x, g) => { if (x !== (p - k + 1) * ind[k - 1][g]) okL = false; }); }
  }
  console.log(`PALEY p=${p} | ind(F)=ind(Fbarra) em k=2..6: ${okS} | subida (L) em k=3..6: ${okL} | c3..c6 = ${[3, 4, 5, 6].map(k => ind[k][ind[k].length - 1]).join(", ")}`);
}
