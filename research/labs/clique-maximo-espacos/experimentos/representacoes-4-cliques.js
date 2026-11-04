// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.representacoes-4-cliques
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-04
// atualizado_em: 2026-11-04
// Pedido do Guilherme (2026-11-04): "talvez a matriz de adjacência não seja a melhor; procure formas diferentes de
// olhar os 4-cliques e teste qual seria a melhor". Cada forma de guardar os 4-cliques vira um método, e todos são
// medidos na mesma unidade de passo (critério do lab: passos no MÁXIMO, média ao lado).
//   BASE      BK com corte por cores no grafo G (sem representação nova; referência).
//   ARESTA    lista por aresta: cada aresta uv guarda o "link" L(uv) = N(u)∩N(v); os 4-cliques com uv são as
//             arestas de L(uv). ω = 2 + maior ω(L(uv)). Arestas em ordem de |L| decrescente; para quando 2+|L| <= melhor.
//   TRIANGULO lista por triângulo: cada triângulo t guarda ext(t) = vértices que o completam a 4-clique.
//             ω = 3 + maior ω(G[ext(t)]). Mesma ordem e mesmo corte.
//   PESOS     matriz n×n de pesos W(u,v) = quantos 4-cliques contêm a aresta uv (é Mᵀ·M, M = incidência
//             4-clique × vértice). Usa W para um piso guloso (junta o vértice de maior peso para o clique atual) e
//             depois roda BASE com esse piso.
//   AUSENTES  complemento: os 4-cliques são os 4-conjuntos sem nenhuma aresta ausente. ω = n − (menor cobertura
//             das arestas ausentes). Cobertura por ramificação (põe v, ou põe todos os vizinhos-ausentes de v),
//             corte por emparelhamento guloso.
//   MS4       contínuo (não exato): maximiza L(x) = Σ sobre 4-cliques de x_a·x_b·x_c·x_d no simplex, com a regra
//             x_i ← x_i·∂L/∂x_i / (4L) (sobe sempre, desigualdade de Baum–Eagon [relato — de memória]). Lê o suporte,
//             completa a clique maximal, e conta acerto se der ω. MS2 é o mesmo com arestas (Motzkin–Straus).
// Uso: node representacoes-4-cliques.js denso N Q | emparelhamento NMAX | testemunhas
'use strict';
const [modo, a1, a2] = process.argv.slice(2);
let passos = 0, n = 0, TUDO = 0;
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const bits = m => { const o = []; while (m) { const v = 31 - Math.clz32(m & -m); o.push(v); m &= m - 1; } return o; };
function cores(adj, S) { let k = 0; while (S) { k++; let livre = S, cls = 0; while (livre) { passos++; const v = 31 - Math.clz32(livre & -livre); cls |= 1 << v; livre &= ~(adj[v] | 1 << v); } S &= ~cls; } return k; }
function bk(adj, V, piso = 0) { // devolve max(piso, ω(G[V]))
  let best = piso;
  (function rec(r, P, X) {
    passos++;
    if (!P) { if (!X) best = Math.max(best, r); return; }
    if (r + cores(adj, P) <= best) return;
    let piv = -1, m = -1; for (const u of bits(P | X)) { passos++; const g = pc(P & adj[u]); if (g > m) { m = g; piv = u; } }
    for (const v of bits(P & ~adj[piv])) { rec(r + 1, P & adj[v], X & adj[v]); P &= ~(1 << v); X |= 1 << v; }
  })(0, V, 0);
  return best;
}
const base = adj => bk(adj, TUDO);
function aresta(adj) {
  const L = []; for (let u = 0; u < n; u++) for (const v of bits(adj[u] & ~((2 << u) - 1))) { passos++; L.push(adj[u] & adj[v]); }
  if (!L.length) return n ? 1 : 0;
  L.sort((x, y) => pc(y) - pc(x)); let best = 2;
  for (const P of L) { passos++; if (2 + pc(P) <= best) break; best = 2 + bk(adj, P, best - 2); }
  return best;
}
function triangulo(adj) {
  const L = []; for (let a = 0; a < n; a++) for (const b of bits(adj[a] & ~((2 << a) - 1))) for (const c of bits(adj[a] & adj[b] & ~((2 << b) - 1))) { passos++; L.push(adj[a] & adj[b] & adj[c]); }
  if (!L.length) return aresta(adj);
  L.sort((x, y) => pc(y) - pc(x)); let best = 3;
  for (const P of L) { passos++; if (3 + pc(P) <= best) break; best = 3 + bk(adj, P, best - 3); }
  return best;
}
function lista4(adj) { const Q = []; for (let a = 0; a < n; a++) for (const b of bits(adj[a] & ~((2 << a) - 1))) { const N = adj[a] & adj[b]; for (const c of bits(N & ~((2 << b) - 1))) for (const d of bits(N & adj[c] & ~((2 << c) - 1))) { passos++; Q.push([a, b, c, d]); } } return Q; }
function pesos(adj) {
  const W = Array.from({ length: n }, () => new Array(n).fill(0));
  for (const q of lista4(adj)) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (i !== j) W[q[i]][q[j]]++;
  let piso = 0;
  for (let s = 0; s < n; s++) { // piso guloso a partir de cada vértice, guiado por W
    let R = [s], P = adj[s];
    while (P) { let v = -1, g = -1; for (const u of bits(P)) { passos++; let w = 0; for (const r of R) w += W[u][r]; w = w * n + pc(adj[u] & P); if (w > g) { g = w; v = u; } } R.push(v); P &= adj[v]; }
    piso = Math.max(piso, R.length);
  }
  return bk(adj, TUDO, piso);
}
function ausentes(adj) {
  const cadj = adj.map((m, i) => ~m & TUDO & ~(1 << i));
  let melhor = n;
  (function vc(S, k) {
    passos++;
    let lb = 0, livre = S; // emparelhamento guloso nas arestas ausentes dentro de S: cada uma pede um vértice
    while (livre) { passos++; const u = 31 - Math.clz32(livre & -livre); livre &= ~(1 << u); const w = cadj[u] & livre; if (w) { lb++; livre &= ~(w & -w); } }
    if (k + lb >= melhor) return;
    let v = -1, g = 0; for (const u of bits(S)) { passos++; const d = pc(cadj[u] & S); if (d > g) { g = d; v = u; } }
    if (g === 0) { melhor = k; return; }
    vc(S & ~(1 << v), k + 1);                                   // v entra na cobertura
    const N = cadj[v] & S; vc(S & ~(1 << v) & ~N, k + pc(N));   // v fica no clique: todos os vizinhos-ausentes saem
  })(TUDO, 0);
  return n - melhor;
}
function ms(adj, r) { // r = 2 (arestas) ou 4 (4-cliques); devolve o tamanho do clique lido do suporte
  const H = r === 4 ? lista4(adj) : (() => { const E = []; for (let u = 0; u < n; u++) for (const v of bits(adj[u] & ~((2 << u) - 1))) E.push([u, v]); return E; })();
  if (!H.length) return r === 4 ? null : 1;
  let x = new Array(n).fill(1 / n);
  for (let it = 0; it < 3000; it++) {
    const g = new Array(n).fill(0); let L = 0;
    for (const h of H) { passos++; let p = 1; for (const v of h) p *= x[v]; L += p; for (const v of h) if (x[v] > 0) g[v] += p / x[v]; }
    if (L <= 0) break; let mud = 0; const y = x.map((xi, i) => xi * g[i] / (r * L)); for (let i = 0; i < n; i++) mud = Math.max(mud, Math.abs(y[i] - x[i])); x = y;
    if (mud < 1e-10) break;
  }
  const ord = x.map((v, i) => [v, i]).sort((a, b) => b[0] - a[0]); let R = 0;
  for (const [, i] of ord) if ((adj[i] & R) === R) R |= 1 << i; // completa em ordem de peso
  return pc(R);
}
const EXATOS = { BASE: base, ARESTA: aresta, TRIANGULO: triangulo, PESOS: pesos, AUSENTES: ausentes };
function novo() { const S = {}; for (const k in EXATOS) S[k] = { soma: 0, max: 0 }; S.MS2 = { ok: 0, max: 0 }; S.MS4 = { ok: 0, max: 0, tot: 0 }; S.total = 0; return S; }
function medir(adj, S) {
  S.total++; let om = null;
  for (const [k, f] of Object.entries(EXATOS)) { passos = 0; const w = f(adj); if (om === null) om = w; else if (w !== om) throw new Error(`${k} deu ${w}, BASE deu ${om}`); S[k].soma += passos; S[k].max = Math.max(S[k].max, passos); }
  passos = 0; if (ms(adj, 2) === om) S.MS2.ok++; S.MS2.max = Math.max(S.MS2.max, passos);
  if (om >= 4) { passos = 0; S.MS4.tot++; if (ms(adj, 4) === om) S.MS4.ok++; S.MS4.max = Math.max(S.MS4.max, passos); }
  return om;
}
const linha = S => Object.keys(EXATOS).map(k => `${k}=${(S[k].soma / S.total).toFixed(0)}/${S[k].max}`).join(' | ');
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const adjDeAus = (N, aus) => { const a = new Array(N).fill(N === 32 ? -1 : (1 << N) - 1).map((x, i) => x & ~(1 << i)); if (aus) for (const s of aus.split(',')) { const [x, y] = s.split('-').map(t => +t - 1); a[x] &= ~(1 << y); a[y] &= ~(1 << x); } return a; };
const t0 = Date.now();
if (modo === 'denso') {
  n = +a1; TUDO = (1 << n) - 1; const Q = +a2, r = rng(4321 + n), S = novo();
  for (let i = 0; i < Q; i++) { const q = 0.3 + 0.68 * r(), adj = new Array(n).fill(0); for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (r() < q) { adj[a] |= 1 << b; adj[b] |= 1 << a; } medir(adj, S); }
  console.log(`DENSO | n=${n} | grafos=${S.total} | os 5 exatos deram o mesmo ω | ${((Date.now() - t0) / 1000).toFixed(1)} s`);
  console.log(`  passos medio/MAXIMO: ${linha(S)}`);
  console.log(`  nao exatos, acerto: MS2 ${S.MS2.ok}/${S.total} (passos MAX ${S.MS2.max}) | MS4 ${S.MS4.ok}/${S.MS4.tot} com ω>=4 (passos MAX ${S.MS4.max})`);
} else if (modo === 'emparelhamento') { // K_n sem m arestas que não se tocam
  console.log('n | m | ω | passos: BASE | ARESTA | TRIANGULO | PESOS | AUSENTES | MS2 acerta | MS4 acerta');
  for (let N = 8; N <= +a1; N += 2) for (const m of [N / 4, N / 2].map(Math.floor)) {
    n = N; TUDO = (1 << n) - 1; const aus = []; for (let i = 0; i < m; i++) aus.push(`${2 * i + 1}-${2 * i + 2}`);
    const S = novo(), om = medir(adjDeAus(N, aus.join(',')), S);
    console.log(`${N} | ${m} | ${om} | ${Object.keys(EXATOS).map(k => S[k].max).join(' | ')} | ${S.MS2.ok ? 'sim' : 'nao'} | ${S.MS4.tot ? (S.MS4.ok ? 'sim' : 'nao') : '-'}`);
  }
} else if (modo === 'testemunhas') { // grafos que enganaram núcleo e sinais locais (lab, 2026-11-03/04)
  for (const [N, aus] of [[10, '1-2,2-3,3-4,1-5,2-5,2-6,3-6,4-7,4-8,8-9,4-10,7-10'],
    [12, '1-2,2-4,2-5,2-7,5-7,2-8,3-8,4-9,2-10,6-10,1-11,3-11,4-11,5-11,6-11,10-11,1-12'],
    [14, '2-3,3-4,3-5,1-7,3-7,4-7,5-7,2-8,7-8,3-9,4-9,1-10,5-11,7-11,6-12,7-12,1-13,2-13,3-13,4-13,6-13,8-13,9-13,1-14,3-14,5-14,8-14,9-14,10-14,12-14'],
    [12, '1-2,2-4,3-5,4-5,3-6,4-6,2-7,4-7,6-7,2-8,4-8,5-8,1-9,2-9,3-9,4-9,7-9,8-9,2-10,3-10,4-10,6-10,7-10,8-10,9-10,4-11,7-12,11-12'],
    [12, '2-4,1-5,2-5,3-5,4-5,2-7,4-7,3-8,6-8,4-9,5-9,2-10,7-10,8-10,2-11,5-11,7-11,9-11,3-12,5-12,6-12,7-12,11-12']]) {
    n = N; TUDO = (1 << n) - 1; const S = novo(), om = medir(adjDeAus(N, aus), S);
    console.log(`TESTEMUNHA n=${N} ω=${om} | passos: ${Object.keys(EXATOS).map(k => `${k} ${S[k].max}`).join(' | ')} | MS2 ${S.MS2.ok ? 'acerta' : 'erra'} | MS4 ${S.MS4.tot ? (S.MS4.ok ? 'acerta' : 'erra') : '-'}`);
  }
}
