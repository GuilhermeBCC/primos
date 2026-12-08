// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.emparelhamento-remocao
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-07
// Pedido do Guilherme (2026-12-07): cruzar os emparelhamentos de arestas de K_n e medir como a remoção de arestas
// interfere no grafo, usando o índice do clique (combToIndex do lab) como referência.
// Convenção do lab (indice-por-arestas-2026-11-28 §0–§1): vértices 1..n; idx(S) começa em 0 dentro da camada k,
// ordem lexicográfica; o número da aresta é e(a,b) = (a−1)(2n−a)/2 + (b−a−1), que é o idx com k = 2.
// F = conjunto de arestas removidas de K_n; G = K_n − F. a_k = k-cliques de G; m_k = emparelhamentos de G com k arestas;
// M(n,k) = n!/(k!(n−2k)!2^k) = emparelhamentos de K_n com k arestas.
//  P0. confere idx contra a posição lexicográfica (todas as camadas).
//  P1. par de arestas (e1, e2), disjuntas ou incidentes: quantos k-cliques e quantos emparelhamentos contêm as duas.
//  P2. remover UMA aresta: que índices de k-clique somem e em quantos blocos contíguos eles caem.
//  P3. remover j arestas com formas diferentes (emparelhamento, estrela, caminho, triângulo): a_k, m_k, ω, ν.
//  P4. exaustivo em todo F ⊆ E(K_n): (i) ω(G) = n − τ(F) (τ = cobertura mínima de vértices de F);
//      (ii) inclusão-exclusão dos cliques  a_k = Σ_{S⊆F} (−1)^|S| C(n−|V(S)|, k−|V(S)|);
//      (iii) inclusão-exclusão dos emparelhamentos m_k = Σ_{S⊆F, S emparelhamento} (−1)^|S| M(n−2|S|, k−|S|);
//      (ii) e (iii) só para |F| ≤ LIM_IE (custo 2^|F|).
// Uso: node emparelhamento-remocao.js [n=7] [nTabela=6] [kTabela=3]
'use strict';
const n = +(process.argv[2] || 7), nT = +(process.argv[3] || 6), kT = +(process.argv[4] || 3);
const LIM_IE = 7;
// teto: máscara de arestas em int de 32 bits (n ≥ 9 estoura em silêncio) e P4 com 2^C(n,2) conjuntos (n = 8 inviável)
if (n > 7 || nT > 7) { console.error('n e nTabela vão até 7 (máscaras de 32 bits; P4 percorre 2^C(n,2) conjuntos)'); process.exit(2); }
const C = (a, b) => { if (b < 0 || a < 0 || b > a) return 0; let r = 1; for (let i = 0; i < b; i++) r = r * (a - i) / (i + 1); return Math.round(r); };
const fat = m => { let r = 1; for (let i = 2; i <= m; i++) r *= i; return r; };
const M = (m, k) => (k < 0 || 2 * k > m) ? 0 : fat(m) / (fat(k) * fat(m - 2 * k) * 2 ** k);
const pc = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };

// índice do lab: S ordenado, vértices 1..N
const idx = (S, N) => { const k = S.length; let r = 0, prev = 0; for (let i = 1; i <= k; i++) { for (let x = prev + 1; x <= S[i - 1] - 1; x++) r += C(N - x, k - i); prev = S[i - 1]; } return r; };
const eNum = (a, b, N) => (a - 1) * (2 * N - a) / 2 + (b - a - 1);
const combs = (N, k) => { const o = [], c = []; const rec = s => { if (c.length === k) { o.push(c.slice()); return; } for (let v = s; v <= N; v++) { c.push(v); rec(v + 1); c.pop(); } }; rec(1); return o; };

// ---------- P0 ----------
{ let ok = 0, tot = 0; for (let N = 2; N <= 9; N++) for (let k = 1; k <= N; k++) combs(N, k).forEach((S, p) => { tot++; if (idx(S, N) === p) ok++; });
  let okE = 0, totE = 0; for (let N = 2; N <= 9; N++) combs(N, 2).forEach(([a, b]) => { totE++; if (eNum(a, b, N) === idx([a, b], N)) okE++; });
  console.log(`P0 idx = posição lexicográfica: ${ok}/${tot} conjuntos (N=2..9); e(a,b) = idx com k=2: ${okE}/${totE}`); }

// estruturas de K_n
const build = N => {
  const E = combs(N, 2); const ne = E.length; const bit = {}; E.forEach(([a, b], i) => { bit[a + ',' + b] = i; });
  const pairMask = new Int32Array(1 << N); // arestas internas do subconjunto de vértices (bit i = aresta de índice i)
  for (let s = 1; s < (1 << N); s++) { let m = 0; for (let a = 0; a < N; a++) if (s >> a & 1) for (let b = a + 1; b < N; b++) if (s >> b & 1) m |= 1 << bit[(a + 1) + ',' + (b + 1)]; pairMask[s] = m; }
  const vMask = E.map(([a, b]) => (1 << (a - 1)) | (1 << (b - 1)));
  const matchings = []; // [máscara de arestas, tamanho]
  const rec = (i, used, mask, sz) => { if (i === ne) { matchings.push([mask, sz]); return; } rec(i + 1, used, mask, sz); if (!(used & vMask[i])) rec(i + 1, used | vMask[i], mask | (1 << i), sz + 1); };
  rec(0, 0, 0, 0);
  return { E, ne, bit, pairMask, vMask, matchings };
};
const perfil = (N, K, F) => { // a_k, m_k, ω, ν de K_N − F
  const a = new Array(N + 1).fill(0), m = new Array((N >> 1) + 1).fill(0); let w = 0, nu = 0;
  for (let s = 0; s < (1 << N); s++) if ((K.pairMask[s] & F) === 0) { const c = pc(s); a[c]++; if (c > w) w = c; }
  for (const [mk, sz] of K.matchings) if ((mk & F) === 0) { m[sz]++; if (sz > nu) nu = sz; }
  return { a, m, w, nu };
};

// ---------- P1: par de arestas ----------
{ const K = build(n); const res = {};
  for (let i = 0; i < K.ne; i++) for (let j = i + 1; j < K.ne; j++) {
    const tipo = (K.vMask[i] & K.vMask[j]) ? 'incidentes' : 'disjuntas'; const V = pc(K.vMask[i] | K.vMask[j]);
    const both = (1 << i) | (1 << j);
    const ck = new Array(n + 1).fill(0); for (let s = 0; s < (1 << n); s++) if ((K.pairMask[s] & both) === both) ck[pc(s)]++;
    const mk = new Array((n >> 1) + 1).fill(0); for (const [mm, sz] of K.matchings) if ((mm & both) === both) mk[sz]++;
    const fc = ck.every((x, k) => x === C(n - V, k - V)), fm = mk.every((x, k) => x === (tipo === 'disjuntas' ? M(n - 4, k - 2) : 0));
    const r = res[tipo] = res[tipo] || { pares: 0, ok: 0, ck, mk }; r.pares++; if (fc && fm) r.ok++;
  }
  console.log(`\nP1 n=${n}: pares de arestas de K_n; quantos k-cliques / emparelhamentos de tamanho k contêm AS DUAS`);
  for (const t of ['disjuntas', 'incidentes']) { const r = res[t]; console.log(`  ${t.padEnd(10)} pares=${r.pares} fórmula ok=${r.ok}/${r.pares}  cliques por k=${r.ck.join(',')}  emparelhamentos por k=${r.mk.join(',')}`); }
  console.log(`  fórmulas: cliques C(n−|V|, k−|V|), |V| = 4 (disjuntas) ou 3 (incidentes); emparelhamentos M(n−4, k−2) (disjuntas) ou 0 (incidentes)`);
}

// ---------- P2: remover uma aresta, índices que somem ----------
{ const N = nT, k = kT, todos = combs(N, k);
  console.log(`\nP2 n=${N}, k=${k}: remover a aresta de número e(a,b) mata os k-cliques que contêm {a,b}; idx dos mortos e blocos contíguos`);
  let somaBlocos = 0; const E = combs(N, 2);
  for (const [a, b] of E) { const mortos = todos.filter(S => S.includes(a) && S.includes(b)).map(S => idx(S, N));
    let blocos = 0; mortos.forEach((x, i) => { if (i === 0 || x !== mortos[i - 1] + 1) blocos++; }); somaBlocos += blocos;
    console.log(`  e(${a},${b})=${String(eNum(a, b, N)).padStart(2)}  mortos=${mortos.length} [${mortos.join(',')}]  blocos=${blocos}`); }
  console.log(`  total de blocos=${somaBlocos} em ${E.length} arestas; cada aresta mata C(n−2,k−2)=${C(N - 2, k - 2)} de C(n,k)=${C(N, k)}`);
}

// ---------- P3: formas de remover j arestas ----------
{ const N = nT, K = build(N); const ed = (a, b) => 1 << K.bit[a + ',' + b];
  const formas = [
    ['nenhuma', []],
    ['1 aresta', [[1, 2]]],
    ['emparelhamento j=2', [[1, 2], [3, 4]]],
    ['estrela j=2', [[1, 2], [1, 3]]],
    ['emparelhamento j=3', [[1, 2], [3, 4], [5, 6]]],
    ['estrela j=3', [[1, 2], [1, 3], [1, 4]]],
    ['caminho j=3', [[1, 2], [2, 3], [3, 4]]],
    ['triângulo j=3', [[1, 2], [1, 3], [2, 3]]],
  ].filter(([, es]) => es.every(([a, b]) => b <= N));
  console.log(`\nP3 n=${N}: G = K_n − F; a_k = k-cliques (k=0..n), m_k = emparelhamentos com k arestas, ω, ν`);
  for (const [nome, es] of formas) { const F = es.reduce((x, [a, b]) => x | ed(a, b), 0); const p = perfil(N, K, F);
    const ids = es.map(([a, b]) => eNum(a, b, N)).join(',');
    console.log(`  ${nome.padEnd(20)} F={${ids}}  a=${p.a.join(',')}  ω=${p.w}  m=${p.m.join(',')}  ν=${p.nu}  total emp.=${p.m.reduce((x, y) => x + y, 0)}`); }
}

// ---------- P4: exaustivo ----------
{ const K = build(n); const tot = 1 << K.ne; let okW = 0, nIE = 0, okA = 0, okM = 0;
  const tau = F => { let best = n; for (let s = 0; s < (1 << n); s++) { const c = pc(s); if (c >= best) continue; let cobre = true; for (let i = 0; i < K.ne && cobre; i++) if ((F >> i & 1) && !(K.vMask[i] & s)) cobre = false; if (cobre) best = c; } return best; };
  const t0 = Date.now();
  for (let F = 0; F < tot; F++) {
    const p = perfil(n, K, F);
    if (p.w === n - tau(F)) okW++;
    if (pc(F) <= LIM_IE) { nIE++;
      const ids = []; for (let i = 0; i < K.ne; i++) if (F >> i & 1) ids.push(i);
      const ieA = new Array(n + 1).fill(0), ieM = new Array((n >> 1) + 1).fill(0);
      for (let t = 0; t < (1 << ids.length); t++) { let vm = 0, sz = 0, emp = true;
        for (let q = 0; q < ids.length; q++) if (t >> q & 1) { if (vm & K.vMask[ids[q]]) emp = false; vm |= K.vMask[ids[q]]; sz++; }
        const V = pc(vm), sg = sz % 2 ? -1 : 1;
        for (let k = 0; k <= n; k++) ieA[k] += sg * C(n - V, k - V);
        if (emp) for (let k = 0; k <= (n >> 1); k++) ieM[k] += sg * M(n - 2 * sz, k - sz); }
      if (ieA.every((x, k) => x === p.a[k])) okA++; if (ieM.every((x, k) => x === p.m[k])) okM++; }
  }
  console.log(`\nP4 n=${n}, todos os ${tot} conjuntos F ⊆ E(K_n) (${((Date.now() - t0) / 1000).toFixed(1)} s):`);
  console.log(`  ω(K_n − F) = n − τ(F): ${okW}/${tot}`);
  console.log(`  inclusão-exclusão dos cliques (|F| ≤ ${LIM_IE}): ${okA}/${nIE};  dos emparelhamentos (só S emparelhamento): ${okM}/${nIE}`);
}

// ---------- P5: o par (a_k, m_k) separa as formas de F? (n = nTabela, classes de isomorfismo de F) ----------
// Pergunta aberta na §6 da nota, levantada pelo revisor em chat (2026-12-07). Forma canônica de F = menor máscara sob as
// N! permutações dos vértices.
{ const N = nT, K = build(N);
  const perms = []; const pr = (a, u) => { if (a.length === N) { perms.push(a.slice()); return; } for (let v = 0; v < N; v++) if (!(u >> v & 1)) { a.push(v); pr(a, u | 1 << v); a.pop(); } }; pr([], 0);
  const eMap = perms.map(p => K.E.map(([a, b]) => { const x = p[a - 1] + 1, y = p[b - 1] + 1; return K.bit[Math.min(x, y) + ',' + Math.max(x, y)]; }));
  const canon = F => { let best = F; for (const mp of eMap) { let g = 0; for (let i = 0; i < K.ne; i++) if (F >> i & 1) g |= 1 << mp[i]; if (g < best) best = g; } return best; };
  const classes = new Map(); for (let F = 0; F < (1 << K.ne); F++) { const c = canon(F); if (!classes.has(c)) classes.set(c, perfil(N, K, c)); }
  const grupo = chave => { const g = new Map(); for (const [c, p] of classes) { const s = chave(p); if (!g.has(s)) g.set(s, []); g.get(s).push(c); } return g; };
  const gAM = grupo(p => p.a + '|' + p.m), gA = grupo(p => '' + p.a), gM = grupo(p => '' + p.m);
  const col = [...gAM.values()].filter(v => v.length > 1);
  const ids = F => { const o = []; for (let i = 0; i < K.ne; i++) if (F >> i & 1) o.push(i); return '{' + o.join(',') + '}'; };
  const menor = col.map(v => [Math.min(...v.map(pc)), v]).sort((x, y) => x[0] - y[0]);
  console.log(`\nP5 n=${N}: ${classes.size} classes de isomorfismo de F ⊆ E(K_n); perfis distintos: (a,m)=${gAM.size}, só a=${gA.size}, só m=${gM.size}`);
  console.log(`  perfis (a,m) com mais de uma classe: ${col.length}, juntando ${col.reduce((x, v) => x + v.length, 0)} classes; menor |F| numa colisão = ${menor[0] ? menor[0][0] : '-'}`);
  if (menor[0]) { const v = menor[0][1], p = classes.get(v[0]); console.log(`  exemplo: F = ${v.map(ids).join(' e ')} (números e), ambos a=${p.a.join(',')} m=${p.m.join(',')}`); }
}
