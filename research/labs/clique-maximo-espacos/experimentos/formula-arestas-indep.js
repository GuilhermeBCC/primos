// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.formula-arestas-indep
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-28
// atualizado_em: 2026-11-28
// Teste independente (revisor-critico) das formulas de formula-arestas.js. Uso: node formula-arestas-indep.js NMAX
// revisor-critico, teste independente (nao reaproveita codigo de coord32). BigInt em tudo.
'use strict';
const NMAX = +(process.argv[2] || 12);
const Cm = new Map();
function C(a, b) { a = Number(a); b = Number(b); if (b < 0 || a < 0 || b > a) return 0n; const key = a * 1000 + b; if (Cm.has(key)) return Cm.get(key); let r = 1n; for (let i = 0; i < b; i++) r = r * BigInt(a - i) / BigInt(i + 1); Cm.set(key, r); return r; }
// gera k-subconjuntos em ordem lex por recursao
function lexList(n, k) { const out = []; (function rec(start, acc) { if (acc.length === k) { out.push(acc.slice()); return; } for (let v = start; v <= n - (k - acc.length) + 1; v++) { acc.push(v); rec(v + 1, acc); acc.pop(); } })(1, []); return out; }
function colexList(n, k) { const L = lexList(n, k).map(s => s.slice()); L.sort((x, y) => { for (let i = k - 1; i >= 0; i--) if (x[i] !== y[i]) return x[i] - y[i]; return 0; }); return L; }
let seed = 12345; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
const fails = {}; const cnt = {};
const chk = (nm, ok, info) => { cnt[nm] = (cnt[nm] || 0) + 1; if (!ok) { fails[nm] = (fails[nm] || 0) + 1; if (fails[nm] <= 3) console.log('FALHA', nm, info); } };
for (let n = 1; n <= NMAX; n++) for (let k = 1; k <= n; k++) {
  const L = lexList(n, k), rank = new Map(L.map((s, i) => [s.join(','), BigInt(i)]));
  const CL = colexList(n, k), crank = new Map(CL.map((s, i) => [s.join(','), BigInt(i)]));
  const Nk = C(n, k);
  for (const S of L) {
    const idx = rank.get(S.join(','));
    // 1. numero da aresta
    if (k === 2) { const [a, b] = S; chk('1_e(a,b)', BigInt((a - 1) * (2 * n - a)) / 2n + BigInt(b - a - 1) === idx, S); chk('1_par', ((a - 1) * (2 * n - a)) % 2 === 0, S); }
    // 2. so pelas arestas embaralhadas
    if (k >= 2) {
      const E = []; for (let i = 0; i < k; i++) for (let j = i + 1; j < k; j++) E.push(rnd() < .5 ? [S[i], S[j]] : [S[j], S[i]]);
      for (let i = E.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [E[i], E[j]] = [E[j], E[i]]; }
      // recupera k: m = k(k-1)/2 -> resolve por busca
      let kk = 1; while (kk * (kk - 1) / 2 < E.length) kk++;
      const down = {}; for (const [x, y] of E) { const lo = Math.min(x, y), hi = Math.max(x, y); down[hi] = (down[hi] || 0) + 1; down[lo] = down[lo] || 0; }
      const pos = v => 1 + down[v];
      let s = 0n;
      for (const [x, y] of E) { const a = Math.min(x, y), b = Math.max(x, y); if (pos(b) !== pos(a) + 1) continue; const i = pos(b); s += C(n - a, kk - i + 1) - C(n - b + 1, kk - i + 1); if (pos(a) === 1) s += C(n, kk) - C(n - a + 1, kk); }
      chk('2_soArestas', s === idx, S);
      chk('2_k', kk === k, S);
      // posicao = 1 + descidas
      chk('2_pos', S.every((v, i) => pos(v) === i + 1), S);
      // 3. telescopada via descidas
      let t = Nk - 1n; for (const v of Object.keys(down)) t -= C(n - +v, k - down[v]); chk('3_telesc_descidas', t === idx, S);
    }
    let t2 = Nk - 1n; S.forEach((v, i) => { t2 -= C(n - v, k - (i + 1) + 1); }); chk('3_telesc', t2 === idx, S);
    // 3. espelho colex, com colex tirado da ORDEM colex por forca bruta
    const M = S.map(v => n + 1 - v).sort((a, b) => a - b);
    chk('3_colex_espelho', Nk - 1n - crank.get(M.join(',')) === idx, S);
    let cf = 0n; S.forEach((v, i) => { cf += C(v - 1, i + 1); }); chk('3_colex_formula', cf === crank.get(S.join(',')), S);
    // 6. Moebius gama, soma literal sobre subconjuntos nao vazios
    if (k <= 12) {
      const gama = (v, j) => { let r = 0n; for (let l = 0; l <= j; l++) { const tt = C(j, l) * C(n - v, k - l); r += ((j - l) % 2 === 0) ? -tt : tt; } return r; };
      let g = Nk - 1n; for (let m = 1; m < (1 << k); m++) { let mx = 0, sz = 0; for (let j = 0; j < k; j++) if (m >> j & 1) { mx = S[j]; sz++; } g += gama(mx, sz - 1); }
      chk('6_gama', g === idx, S);
      if (k >= 2) chk('6_gama_aresta', gama(S[1], 1) === C(n - S[1], k) - C(n - S[1], k - 1), S);
    }
    // 6. mudanca de camada lex na frente: u = S[0], S' = resto (k-1)
    if (k >= 2) {
      const u = S[0], Sp = S.slice(1), kp = k - 1;
      const rp = new Map(lexList(n, kp).map((s, i) => [s.join(','), BigInt(i)])).get(Sp.join(','));
      const pred = rp + (C(n, kp + 1) - C(n - u + 1, kp + 1)) - (C(n, kp) - C(n - u, kp));
      chk('6_lex_frente', pred === idx, S);
      const Sm = S.slice(0, -1), v = S[k - 1];
      const cm = new Map(colexList(n, k - 1).map((s, i) => [s.join(','), BigInt(i)])).get(Sm.join(','));
      chk('6_colex_fim', cm + C(v - 1, k) === crank.get(S.join(',')), S);
    }
  }
}
console.log(`indep n=1..${NMAX}`); for (const k of Object.keys(cnt)) console.log(`  ${k}: ${cnt[k]} conferencias, falhas ${fails[k] || 0}`);
