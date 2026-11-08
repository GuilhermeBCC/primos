// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.meio-a-meio-particao
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Escolha do Guilherme: testar a escolha da partição no meio a meio (meio-a-meio-2026-11-08.md, ideia 2).
// Custo do meio a meio = 2^|B| (tabela) + cliques(G[A]) (lado A). Com A de poucas cliques, A pode crescer e B
// encolher. Escolhe A por guloso (vértice com menos vizinhos já em A), testa todo tamanho |A| e fica com o menor
// custo. O custo da escolha também é contado. Compara com metades iguais e confere a lista por tamanho.
function rng(sem) { let s = sem >>> 0 || 1; return () => ((s = (s ^ (s << 13)) >>> 0, s = (s ^ (s >>> 17)) >>> 0, s = (s ^ (s << 5)) >>> 0) / 4294967296); }
const vazio = n => [...Array(n)].map(() => Array(n).fill(false));
const liga = (adj, i, j) => { adj[i][j] = adj[j][i] = true; };
const familias = {
  'G(n,0.5)': (n, s) => { const r = rng(s), a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < .5) liga(a, i, j); return a; },
  'G(n,0.9)': (n, s) => { const r = rng(s), a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < .9) liga(a, i, j); return a; },
  'Kn-emp': n => { const a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!(j === i + 1 && i % 2 === 0)) liga(a, i, j); return a; },
  'Kn-C3s': n => { const a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.floor(i / 3) !== Math.floor(j / 3)) liga(a, i, j); return a; },
  'Kn': n => { const a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) liga(a, i, j); return a; },
};
function bruta(n, adj) { const a = Array(n + 1).fill(0); a[0] = 1;
  for (let S = 1; S < 2 ** n; S++) { const v = []; for (let i = 0; i < n; i++) if (S >> i & 1) v.push(i);
    let ok = true; for (let x = 0; x < v.length && ok; x++) for (let y = x + 1; y < v.length; y++) if (!adj[v[x]][v[y]]) { ok = false; break; }
    if (ok) a[v.length]++; } return a; }
// conta cliques de G[lista] parando em 'teto' (devolve passos gastos)
function cliquesAte(adj, lista, teto) { const k = lista.length, nb = lista.map((u, i) => { let m = 0; lista.forEach((w, j) => { if (j !== i && adj[u][w]) m |= 1 << j; }); return m; });
  let c = 0; const desce = cand => { if (++c > teto) return; let x = cand; while (x && c <= teto) { const v = 31 - Math.clz32(x); x &= ~(1 << v); desce(x & nb[v]); } };
  desce(k ? (1 << k) - 1 : 0); return c; }
function escolher(n, adj, modo) {
  let passosEscolha = 0;
  if (modo === 'metades') { const A = [...Array(n >> 1).keys()]; return { A, passosEscolha }; }
  // ordem gulosa: próximo vértice = o que tem menos vizinhos já em A
  const ordem = [], usado = Array(n).fill(false);
  for (let t = 0; t < n; t++) { let melhor = -1, mv = 1e9;
    for (let v = 0; v < n; v++) if (!usado[v]) { const d = ordem.filter(u => adj[u][v]).length; passosEscolha++; if (d < mv) { mv = d; melhor = v; } }
    usado[melhor] = true; ordem.push(melhor); }
  // começa em |A| = n/2 e só cresce A enquanto o custo cai (para no primeiro aumento); |A|, |B| ≤ 30 (bits)
  let melhor = { custo: Infinity, a: 0 };
  for (let a = Math.max(n >> 1, n - 30); a <= Math.min(n, 30); a++) {
    const teto = melhor.custo - 2 ** (n - a); if (teto <= 0) break;
    const c = cliquesAte(adj, ordem.slice(0, a), teto); passosEscolha += Math.min(c, teto);
    if (c <= teto && c + 2 ** (n - a) < melhor.custo) melhor = { custo: c + 2 ** (n - a), a }; else break;
  }
  return { A: ordem.slice(0, melhor.a), passosEscolha };
}
function meioAMeio(n, adj, A) {
  const emA = Array(n).fill(false); A.forEach(v => emA[v] = true); const B = [...Array(n).keys()].filter(v => !emA[v]);
  const na = A.length, nb = B.length, L = nb + 1;
  const nbB = B.map((u, i) => B.reduce((m, w, j) => j !== i && adj[u][w] ? m | 1 << j : m, 0));
  const numA = A.map(u => B.reduce((m, w, j) => adj[u][w] ? m | 1 << j : m, 0));
  const nbA = A.map((u, i) => A.reduce((m, w, j) => j !== i && adj[u][w] ? m | 1 << j : m, 0));
  const g = new Float64Array((2 ** nb) * L); g[0] = 1; let tabela = 0, ladoA = 0;
  for (let T = 1; T < 2 ** nb; T++) { const v = 31 - Math.clz32(T), sem = T & ~(1 << v), com = sem & nbB[v];
    for (let k = 0; k < L; k++) g[T * L + k] = g[sem * L + k] + (k ? g[com * L + k - 1] : 0); tabela++; }
  const res = Array(n + 1).fill(0), cheio = nb ? (2 ** nb - 1) | 0 : 0;
  const desce = (cand, mB, tam) => { ladoA++; for (let k = 0; k < L; k++) res[tam + k] += g[(mB >>> 0) * L + k];
    let c = cand; while (c) { const v = 31 - Math.clz32(c); c &= ~(1 << v); desce(c & nbA[v], mB & numA[v], tam + 1); } };
  desce(na ? (2 ** na - 1) | 0 : 0, cheio, 0);
  return { res, tabela, ladoA, na, nb };
}
let ok = 0, tot = 0;
for (let n = 3; n <= 18; n++) for (const [nome, f] of Object.entries(familias)) for (const modo of ['metades', 'guloso']) {
  const adj = f(n, n * 7 + 1), { A } = escolher(n, adj, modo); tot++; if (String(meioAMeio(n, adj, A).res) === String(bruta(n, adj))) ok++; }
console.log('conferencia: lista por tamanho = forca bruta em', ok, 'de', tot);
console.log('n | grafo | metades: total | guloso: |A| |B| tabela ladoA escolha total | razao metades/guloso | listas iguais');
for (const n of [24, 32, 40, 44]) for (const [nome, f] of Object.entries(familias)) {
  const adj = f(n, n * 7 + 1);
  const m = n - (n >> 1) <= 22 ? meioAMeio(n, adj, escolher(n, adj, 'metades').A) : null;
  const e = escolher(n, adj, 'guloso'), r = meioAMeio(n, adj, e.A);
  const tm = m ? m.tabela + m.ladoA : NaN, tg = r.tabela + r.ladoA + e.passosEscolha;
  console.log(`${n} | ${nome} | ${tm} | ${r.na} ${r.nb} ${r.tabela} ${r.ladoA} ${e.passosEscolha} ${tg} | ${(tm / tg).toFixed(2)} | ${m ? String(m.res) === String(r.res) : '-'}`);
}
