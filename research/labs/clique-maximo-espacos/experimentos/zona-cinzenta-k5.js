// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.zona-cinzenta-k5
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-07
// atualizado_em: 2026-11-07
// Pedido do Guilherme (2026-11-07): fazer todas as remocoes possiveis de arestas a partir de K5, mantendo
// atualizada a contagem de grupos em cada zona (G, cinzenta, complemento) e analisar o que a zona cinzenta informa.
// Cada grupo S (k>=2) guarda a(S) = ausentes dentro. Remover uv soma 1 em a(S) so nos grupos que contem u e v
// (1 3 3 1 grupos). Percorre os 1024 grafos a partir de K5 (cada grafo alcancado por uma remocao), atualizando
// so esses grupos, e confere contra a contagem direta. Uso: node zona-cinzenta-k5.js [n=5|6]
'use strict';
const n = +(process.argv[2] || 5), L = 'ABCDEFG', NG = 1 << n;
const P = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) P.push([i, j]);
const popc = m => { let k = 0; while (m) { k += m & 1; m >>= 1; } return k; };
const C2 = k => k * (k - 1) / 2;
const grupos = []; for (let m = 0; m < NG; m++) if (popc(m) >= 2) grupos.push(m);
const contem = P.map(([u, v]) => grupos.filter(m => (m >> u & 1) && (m >> v & 1)));
// 1. percorre: estado = mascara das ausentes (10 bits); a(S) atualizado so nos grupos afetados
const estado = new Map(); const a0 = new Array(NG).fill(0); estado.set(0, a0);
let atualizacoes = 0, fila = [0], qi = 0;
while (qi < fila.length) { const g = fila[qi++]; const a = estado.get(g);
  P.forEach((e, i) => { if (g >> i & 1) return; const h = g | 1 << i; if (estado.has(h)) return;
    const b = a.slice(); for (const m of contem[i]) { b[m]++; atualizacoes++; } estado.set(h, b); fila.push(h); }); }
let falhas = 0;
for (const [g, a] of estado) for (const m of grupos) { let d = 0; P.forEach(([u, v], i) => { if ((g >> i & 1) && (m >> u & 1) && (m >> v & 1)) d++; }); if (d !== a[m]) falhas++; }
console.log(`PERCURSO grafos=${estado.size} atualizacoes=${atualizacoes} (por remocao: ${contem[0].length}) falhas_contra_contagem_direta=${falhas}`);
// histograma h[k][a] por grafo
const hist = a => { const h = {}; for (let k = 2; k <= n; k++) h[k] = new Array(C2(k) + 1).fill(0); for (const m of grupos) h[popc(m)][a[m]]++; return h; };
const omega = a => { let w = 1; for (const m of grupos) if (a[m] === 0) w = Math.max(w, popc(m)); return w; };
// isomorfismo pelo grafo das ausentes
const perms = []; (function p(x, r) { if (!r.length) { perms.push(x); return; } r.forEach((y, i) => p([...x, y], [...r.slice(0, i), ...r.slice(i + 1)])); })([], [...Array(n).keys()]);
const IDX = []; for (let u = 0; u < n; u++) { IDX.push([]); for (let v = 0; v < n; v++) IDX[u].push(P.findIndex(([x, y]) => (x === u && y === v) || (x === v && y === u))); }
const idx = (u, v) => IDX[u][v];
const canon = g => { let best = Infinity; for (const p of perms) { let c = 0; P.forEach(([u, v], i) => { if (g >> i & 1) c |= 1 << idx(p[u], p[v]); }); best = Math.min(best, c); } return best; };
const KS = []; for (let k = 3; k <= n; k++) KS.push(k);
const binom = (a, b) => { let r = 1; for (let i = 0; i < b; i++) r = r * (a - i) / (i + 1); return r; };
const linhas = [];
for (const [g, a] of estado) { const h = hist(a);
  const cinza = []; for (let k = 3; k <= n; k++) cinza.push(h[k].slice(1, C2(k)).join('.'));
  linhas.push({ g, m: popc(g), w: omega(a), cls: canon(g), h, cinza: cinza.join('|'),
    nG: KS.map(k => h[k][0]).join('.'), nComp: KS.map(k => h[k][C2(k)]).join('.'),
    cinza1: KS.map(k => h[k][1]).join('.'), soma: KS.map(k => h[k].reduce((s, x, j) => s + j * x, 0)) }); }
// 2. tabela por classe de isomorfismo
const porCls = new Map(); for (const l of linhas) if (!porCls.has(l.cls)) porCls.set(l.cls, l);
const cls = [...porCls.values()].sort((x, y) => x.m - y.m || y.w - x.w);
const nomeAus = g => P.filter((_, i) => g >> i & 1).map(([u, v]) => L[u] + L[v]).join(',') || '-';
console.log(`CLASSES ${cls.length}`);
if (n === 5) {
console.log('  m  w  exemplo(ausentes)        G(k3.k4.k5)  cinza k3[a1.a2] | k4[a1..a5] | k5[a1..a9]          comp(k3.k4.k5)');
for (const l of cls) console.log(`  ${String(l.m).padStart(2)} ${l.w}  ${nomeAus(l.g).padEnd(24)} ${l.nG.padEnd(12)} ${l.cinza.padEnd(36)} ${l.nComp}`);
}
// 3. o que a zona cinzenta determina
function determina(chave, alvo, nome) { const mp = new Map(); for (const l of linhas) { const c = chave(l); if (!mp.has(c)) mp.set(c, new Set()); mp.get(c).add(alvo(l)); }
  const amb = [...mp.values()].filter(s => s.size > 1).length; console.log(`DETERMINA ${nome}: chaves=${mp.size} ambiguas=${amb}`);
  for (const [c, st] of mp) if (st.size > 1 && amb <= 3) console.log(`   ambigua: chave ${c} -> ${[...st].join(' , ')}`); }
determina(l => l.cinza, l => l.w, 'cinza inteira -> omega');
determina(l => l.cinza, l => l.cls, 'cinza inteira -> classe');
determina(l => l.cinza, l => l.nG, 'cinza inteira -> zona G');
determina(l => l.h[3].slice(1, 3).join('.'), l => l.w, 'cinza so k=3 -> omega');
determina(l => l.cinza1, l => l.w, 'so a=1 (k=3..n) -> omega');
determina(l => l.m, l => l.w, 'so numero de ausentes -> omega');
determina(l => l.m + '/' + l.h[3].slice(1, 3).join('.'), l => l.w, 'ausentes + cinza k=3 -> omega');
determina(l => l.nG + '/' + l.nComp + '/' + l.m, l => l.cinza, 'G + comp + m -> cinza');
// 4. lei linear: soma de a(S) na camada k = m*C(n-2,k-2)
let lin = 0; for (const l of linhas) KS.forEach((k, i) => { if (l.soma[i] !== l.m * binom(n - 2, k - 2)) lin++; });
console.log(`LEI soma a(S) na camada k = m*C(n-2,k-2): falhas=${lin} em ${linhas.length * KS.length}`);
// 5. omega pela zona cinzenta: maior k com algum grupo de a=1 da limite inferior k-1
let inf = 0, igual = 0; for (const l of linhas) { let kk = 1; for (let k = 2; k <= n; k++) if (l.h[k][1] > 0) kk = Math.max(kk, k - 1); if (kk > l.w) inf++; if (Math.max(kk, l.w) === l.w && kk === l.w) igual++; }
console.log(`PISO "maior k com a=1, menos 1" <= omega: falhas=${inf}; igual a omega em ${igual}/${linhas.length}`);
