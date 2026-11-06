// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.arvore-subida
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-05
// atualizado_em: 2026-11-05
// Ideia do Guilherme (2026-11-05): "seguir uma linha de verificação partindo do clique menor e sempre tentando chegar
// no clique maior", numa árvore. Esta árvore só lê o que a parte 1 deixou: a fita L4 (4-cliques vivos) e as ligações
// vivas. Nada do grafo é olhado de novo.
//   Raiz: os 4-cliques vivos, em ordem de índice.
//   Filho de S (clique com |S| ≥ 4): S + v, com v > maior vértice de S. Regra dos m − 3 (flor-de-4-cliques.js, conferida
//   72900/72900): com C = os 3 menores de S, S + v é clique ⇔ C+v é 4-clique vivo E a ligação (C+v, C+e) está viva para
//   todo e em S − C. Custo: 1 + (|S| − 3) leituras de bit.
//   Cada clique aparece uma vez só (vértices sempre em ordem crescente). ω = andar mais fundo.
//   Poda opcional (CORTE): só desce se |S| + (quantos v ainda servem) > melhor achado.
// Uso: node arvore-subida.js exemplo | medir Q
'use strict';
const [modo, a1] = process.argv.slice(2);
let passos = 0;
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const bits = m => { const o = []; while (m) { const v = 31 - Math.clz32(m & -m); o.push(v); m &= m - 1; } return o; };
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
// "fita" da parte 1: conjunto de 4-cliques vivos e função de ligação viva (par de fora é aresta e pontas vivas)
function fita(adj, n) {
  const vivo = new Set();
  for (let m = 0; m < 1 << n; m++) if (pc(m) === 4 && bits(m).every(v => (adj[v] & m) === (m & ~(1 << v)))) vivo.add(m);
  const liga = (A, B) => vivo.has(A) && vivo.has(B) && pc(A & B) === 3 && (() => { const [u, v] = bits((A | B) & ~(A & B)); return (adj[u] >> v & 1) === 1; })();
  return { vivo, liga };
}
function arvore(F, n, corte, guardar) {
  let melhor = 0, nos = 0; const linhas = [];
  const filhos = S => { // lista de v que servem, lendo só a fita
    const s = bits(S), C = (1 << s[0]) | (1 << s[1]) | (1 << s[2]), resto = s.slice(3), top = s[s.length - 1], out = [];
    for (let v = top + 1; v < n; v++) {
      passos++; if (!F.vivo.has(C | 1 << v)) continue;
      let ok = true; for (const e of resto) { passos++; if (!F.liga(C | 1 << v, C | 1 << e)) { ok = false; break; } }
      if (ok) out.push(v);
    }
    return out;
  };
  const raizes = [...F.vivo].sort((a, b) => { const x = bits(a), y = bits(b); for (let i = 0; i < 4; i++) if (x[i] !== y[i]) return x[i] - y[i]; return 0; });
  for (const P of raizes) { passos++; (function desce(S, prof) {
    nos++; const k = pc(S); if (k > melhor) melhor = k;
    const f = filhos(S);
    if (guardar) linhas.push(`${'  '.repeat(prof)}{${bits(S).map(x => x + 1).join(',')}}${f.length ? ` → ${f.length} filho(s)` : '  (folha)'}`);
    if (corte && k + f.length <= melhor) return;
    for (const v of f) desce(S | 1 << v, prof + 1);
  })(P, 0); }
  return { melhor: F.vivo.size ? melhor : 0, nos, linhas };
}
function cores(adj, S) { let k = 0; while (S) { k++; let livre = S, cls = 0; while (livre) { passos++; const v = 31 - Math.clz32(livre & -livre); cls |= 1 << v; livre &= ~(adj[v] | 1 << v); } S &= ~cls; } return k; }
function bk(adj, V) {
  let best = 0;
  (function rec(r, P, X) {
    passos++;
    if (!P) { if (!X) best = Math.max(best, r); return; }
    if (r + cores(adj, P) <= best) return;
    let piv = -1, m = -1; for (const u of bits(P | X)) { passos++; const g = pc(P & adj[u]); if (g > m) { m = g; piv = u; } }
    for (const v of bits(P & ~adj[piv])) { rec(r + 1, P & adj[v], X & adj[v]); P &= ~(1 << v); X |= 1 << v; }
  })(0, V, 0);
  return best;
}
function gnp(n, q, r) { const adj = new Array(n).fill(0); for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (r() < q) { adj[a] |= 1 << b; adj[b] |= 1 << a; } return adj; }
function emparelhamento(n) { const adj = new Array(n).fill(0).map((_, i) => ((1 << n) - 1) & ~(1 << i)); for (let i = 0; i + 1 < n; i += 2) { adj[i] &= ~(1 << i + 1); adj[i + 1] &= ~(1 << i); } return adj; }
if (modo === 'exemplo') {
  // K7 sem as arestas {1,2} e {5,7}: ω = 5 ({1,3,4,5,6}, {2,3,4,5,6}, {1,3,4,6,7}, {2,3,4,6,7})
  const n = 7, adj = new Array(n).fill(0).map((_, i) => ((1 << n) - 1) & ~(1 << i));
  for (const [a, b] of [[1, 2], [5, 7]]) { adj[a - 1] &= ~(1 << b - 1); adj[b - 1] &= ~(1 << a - 1); }
  const F = fita(adj, n); passos = 0; const R = arvore(F, n, false, true);
  console.log(`K7 sem {1,2} e {5,7} | 4-cliques vivos: ${F.vivo.size} | nós: ${R.nos} | ω pela árvore: ${R.melhor} | leituras da fita: ${passos}`);
  console.log(R.linhas.join('\n'));
} else if (modo === 'medir') {
  const Q = +a1;
  console.log(`${Q} grafos por linha; MAX = pior caso | família | n | ω med | nós da árvore MAX (= cliques de 4+) | leituras SEM corte MAX | leituras COM corte MAX | passos BK MAX`);
  const linhas = [];
  for (const [nome, gerar, ns, q] of [['G(n,0.5)', (n, r) => gnp(n, 0.5, r), [12, 16, 20, 24]], ['G(n,0.9)', (n, r) => gnp(n, 0.9, r), [12, 16, 20, 24]], ['K_n − emparelhamento', n => emparelhamento(n), [10, 14, 18, 22]]]) for (const n of ns) {
    const r = rng(2026 + n), A = [], Qx = nome.startsWith('K_n') ? 1 : Q;
    for (let i = 0; i < Qx; i++) {
      const adj = gerar(n, r), F = fita(adj, n); if (!F.vivo.size) continue;
      passos = 0; const s = arvore(F, n, false, false), lS = passos;
      passos = 0; const c = arvore(F, n, true, false), lC = passos;
      passos = 0; const w = bk(adj, (1 << n) - 1), lB = passos;
      if (s.melhor !== w || c.melhor !== w) throw new Error(`árvore ${s.melhor}/${c.melhor} ≠ BK ${w}`);
      A.push({ w, nos: s.nos, lS, lC, lB });
    }
    const mx = k => Math.max(...A.map(x => x[k])), L = { nome, n, lS: mx('lS'), lC: mx('lC'), lB: mx('lB') }; linhas.push(L);
    console.log(`${nome} | ${n} | ${A.map(x => x.w).sort((a, b) => a - b)[A.length >> 1]} | ${mx('nos')} | ${L.lS} | ${L.lC} | ${L.lB}`);
  }
  console.log('\nexpoente local p do pior caso: SEM corte | COM corte | BK');
  for (let i = 1; i < linhas.length; i++) { const a = linhas[i - 1], b = linhas[i]; if (a.nome !== b.nome) continue; const p = k => (Math.log(b[k] / a[k]) / Math.log(b.n / a.n)).toFixed(1); console.log(`${b.nome} ${a.n}→${b.n} | ${p('lS')} | ${p('lC')} | ${p('lB')}`); }
}
