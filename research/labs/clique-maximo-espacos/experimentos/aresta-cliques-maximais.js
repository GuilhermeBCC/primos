// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-cliques-maximais
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// Ideia do Guilherme (2026-12-01): o número de cada aresta deve representar o clique a que ela pertence, e esse clique
// já representa os menores. No K4 as 6 arestas têm o mesmo valor ("clique-4"); tirando uma aresta sobram 5 arestas que
// representam o que restou: 2 cliques de 3 e 5 cliques de 2.
// Forma usada: um primo P_M por clique MAXIMAL M; rótulo da aresta e = ∏ P_M sobre os maximais que contêm e. Os cliques
// menores ficam implícitos: são os subconjuntos dos maximais (no número do clique, ∏ q_v por vértice, são os divisores).
//  R1 o exemplo do K4, com os números
//  R2 cliques por tamanho lidos só dos maximais (união dos subconjuntos) contra força bruta
//  R3 tirar a aresta uv: todo maximal M ∋ u, v vira M − u e M − v (fica quem continua maximal); contra recalcular
//  R4 acrescentar o vértice v: M ⊆ N(v) cresce para M + v; os outros ficam; os novos são v + (maximais de {M ∩ N(v)});
//     contra recalcular; custo por passo; quantos maximais existem conforme n cresce (aleatório e pior caso Moon–Moser)
//  R5 vértice V_v = ∏ P_M dos maximais que o contêm (modelo 1, aresta ⟺ mdc > 1): rótulo(uv) = mdc(V_u, V_v), e S é
//     clique ⟺ mdc de todos os V de S > 1 (todo clique cabe num maximal)
// Uso: node aresta-cliques-maximais.js [semente=1]
let seed = +(process.argv[2] || 1);
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const crivo = M => { const c = new Uint8Array(M + 1), o = []; for (let i = 2; i <= M; i++) if (!c[i]) { o.push(i); for (let j = i * i; j <= M; j += i) c[j] = 1; } return o; };
const PR = crivo(1000).map(BigInt);
const B = i => 1n << BigInt(i);
const pc = x => { let c = 0; while (x) { x &= x - 1n; c++; } return c; };
const bits = x => { const o = []; for (let i = 0; x; i++, x >>= 1n) if (x & 1n) o.push(i); return o; };
// Bron–Kerbosch com pivô, conjuntos em BigInt (controle)
function maximais(n, adj, V = (B(n) - 1n)) {
  const out = [];
  const bk = (R, P, X) => { if (!P && !X) { out.push(R); return; }
    let piv = -1, best = -1; for (const u of bits(P | X)) { const c = pc(P & adj[u]); if (c > best) { best = c; piv = u; } }
    for (const v of bits(P & ~adj[piv])) { bk(R | B(v), P & adj[v], X & adj[v]); P &= ~B(v); X |= B(v); } };
  bk(0n, V, 0n); return out;
}
const soMaximais = L => { const U = [...new Set(L)]; return U.filter(a => a && !U.some(b => b !== a && (a & b) === a)); };
const mesmoConjunto = (a, b) => a.length === b.length && new Set(a).size === new Set([...a, ...b]).size;
function grafo(n, p) { const adj = Array(n).fill(0n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i] |= B(j); adj[j] |= B(i); } return adj; }
const rotulos = (n, adj, M) => { const r = new Map(); M.forEach((m, i) => { const vs = bits(m); for (let a = 0; a < vs.length; a++) for (let b = a + 1; b < vs.length; b++) { const k = vs[a] + '-' + vs[b]; r.set(k, (r.get(k) || 1n) * PR[i]); } }); return r; };

console.log('== R1. O exemplo do K4 ==');
{ const n = 4, nomes = 'abcd'; let adj = Array(4).fill(0n); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) if (i !== j) adj[i] |= B(j);
  const mostra = (titulo, adj) => { const M = maximais(n, adj), r = rotulos(n, adj, M);
    const porTam = [0, 0, 0, 0, 0]; for (let S = 1; S < 16; S++) if (M.some(m => (m & BigInt(S)) === BigInt(S))) porTam[pc(BigInt(S))]++;
    console.log(`${titulo}: maximais = ${M.map(m => '{' + bits(m).map(i => nomes[i]).join('') + '}=' + PR[M.indexOf(m)]).join(', ')}`);
    console.log(`   rótulos: ${[...r].map(([k, v]) => k.split('-').map(i => nomes[+i]).join('') + '=' + v).join('  ')}`);
    console.log(`   cliques lidos dos maximais, por tamanho 2/3/4: ${porTam[2]} / ${porTam[3]} / ${porTam[4]}`); };
  mostra('K4', adj); adj[2] &= ~B(3); adj[3] &= ~B(2); mostra('K4 sem cd', adj); }

console.log('\n== R2. Cliques por tamanho lidos dos maximais = força bruta ==');
{ let ok = 0, tot = 0;
  for (const n of [6, 8, 10, 12]) for (const p of [0.3, 0.5, 0.7, 0.9]) for (let r = 0; r < 3; r++) {
    const adj = grafo(n, p), M = maximais(n, adj), a = Array(n + 1).fill(0), b = Array(n + 1).fill(0);
    for (let S = 1n; S < B(n); S++) { const vs = bits(S); if (vs.every(u => (adj[u] & S) === (S & ~B(u)))) a[vs.length]++; if (M.some(m => (m & S) === S)) b[vs.length]++; }
    tot++; if (a.join() === b.join()) ok++; }
  console.log(`iguais em ${ok}/${tot} grafos`); }

console.log('\n== R3. Tirar arestas uma a uma (até esvaziar): regra local contra recalcular ==');
console.log('n   p    remoções  regra=recalculo  maximais tocados por remoção (média / máx)  rótulos de aresta que mudam (média / máx)  maximais (início → pico)');
for (const n of [10, 16, 24]) for (const p of [0.5, 0.9]) {
  const adj = grafo(n, p); let M = maximais(n, adj), ok = 0, tot = 0, tocS = 0, tocM = 0, rotS = 0, rotM = 0; const ini = M.length; let pico = ini;
  const E = []; for (let i = 0; i < n; i++) for (const j of bits(adj[i])) if (j > i) E.push([i, j]);
  E.sort(() => rnd() - 0.5);
  for (const [u, v] of E) {
    const uv = B(u) | B(v), tocados = M.filter(m => (m & uv) === uv), resto = M.filter(m => (m & uv) !== uv);
    adj[u] &= ~B(v); adj[v] &= ~B(u);
    const cand = tocados.flatMap(m => [m & ~B(u), m & ~B(v)]);
    const novos = soMaximais([...resto, ...cand]);
    const isolados = []; for (let w = 0; w < n; w++) if (!adj[w] && !novos.some(m => m & B(w))) isolados.push(B(w));   // vértice sem aresta: maximal {w}
    const N2 = soMaximais([...novos, ...isolados]), ctrl = maximais(n, adj);
    tot++; if (mesmoConjunto(N2.map(String), ctrl.map(String))) ok++;
    let mud = 0; for (const m of tocados) mud += pc(m) * (pc(m) - 1) / 2;
    tocS += tocados.length; tocM = Math.max(tocM, tocados.length); rotS += mud; rotM = Math.max(rotM, mud); M = N2; pico = Math.max(pico, M.length);
  }
  console.log(`${String(n).padEnd(3)} ${p.toFixed(1)}  ${String(tot).padEnd(9)} ${String(ok + '/' + tot).padEnd(16)} ${((tocS / tot).toFixed(2) + ' / ' + tocM).padEnd(44)} ${((rotS / tot).toFixed(1) + ' / ' + rotM).padEnd(42)} ${ini} → ${pico}`);
}

console.log('\n== R4. Acrescentar vértices um a um: regra local contra recalcular ==');
function cresce(n, adjFinal, verifica) {
  let M = [], ok = 0, passos = 0, custo = 0, pior = 0; const adj = Array(n).fill(0n);
  for (let v = 0; v < n; v++) {
    const Nv = adjFinal[v] & (B(v) - 1n); adj[v] = Nv; for (const u of bits(Nv)) adj[u] |= B(v);
    const ficam = [], cand = []; let c = 0;
    for (const m of M) { c++; if ((m & Nv) === m) cand.push(m); else { ficam.push(m); cand.push(m & Nv); } }
    const comV = soMaximais(cand).map(x => x | B(v)); if (!comV.length) comV.push(B(v));
    c += cand.length * cand.length;                    // filtro de maximalidade, quadrático no número de candidatos
    M = [...ficam, ...comV]; passos++; custo += c; pior = Math.max(pior, c);
    if (verifica) { if (mesmoConjunto(M.map(String), maximais(v + 1, adj, B(v + 1) - 1n).map(String))) ok++; }
  }
  return { M, ok, passos, custo, pior };
}
console.log('grafo                 n    regra=recalculo  maximais no fim  maior clique  operações (total / pior passo)   2^n            3^(n/3)');
const linha = (nome, n, adj, verifica) => { const r = cresce(n, adj, verifica);
  console.log(`${nome.padEnd(21)} ${String(n).padEnd(4)} ${(verifica ? r.ok + '/' + r.passos : '-').padEnd(16)} ${String(r.M.length).padEnd(16)} ${String(Math.max(...r.M.map(pc))).padEnd(13)} ${(r.custo + ' / ' + r.pior).padEnd(32)} ${String(2 ** n).padEnd(14)} ${Math.round(3 ** (n / 3))}`); };
for (const n of [10, 20, 30, 40, 50, 60]) for (const p of [0.5, 0.9]) if (!(n === 60 && p === 0.9)) linha(`G(n, ${p})`, n, grafo(n, p), n <= 30);
for (const n of [9, 12, 15, 18, 21, 24]) {   // n = 60 denso e Moon–Moser acima de 24 passam de 10 min (filtro quadrático)
  const adj = Array(n).fill(0n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && Math.floor(i / 3) !== Math.floor(j / 3)) adj[i] |= B(j);
  linha('Moon–Moser (K3,3,..)', n, adj, n <= 21); }

console.log('\n== R5. Vértice = produto dos primos dos seus maximais (modelo 1): rótulo da aresta = mdc dos vértices ==');
{ const gcdB = (a, b) => { while (b) [a, b] = [b, a % b]; return a; }; let okR = 0, okC = 0, tot = 0;
  for (const n of [6, 8, 10, 12]) for (const p of [0.3, 0.5, 0.7, 0.9]) for (let r = 0; r < 3; r++) {
    const adj = grafo(n, p), M = maximais(n, adj), rot = rotulos(n, adj, M), V = Array(n).fill(1n);
    M.forEach((m, i) => bits(m).forEach(v => { V[v] *= PR[i]; }));
    let bateR = true; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) { const g = gcdB(V[u], V[v]), e = (adj[u] >> BigInt(v)) & 1n; if (e ? rot.get(u + '-' + v) !== g : g !== 1n) bateR = false; }
    let bateC = true; for (let S = 1n; S < B(n); S++) { const vs = bits(S); if (vs.length < 2) continue; const clq = vs.every(u => (adj[u] & S) === (S & ~B(u))); if (clq !== (vs.map(i => V[i]).reduce(gcdB) > 1n)) { bateC = false; break; } }
    tot++; if (bateR) okR++; if (bateC) okC++; }
  console.log(`rótulo(uv) = mdc(V_u, V_v) e sem aresta ⟺ mdc = 1: ${okR}/${tot}; S (|S| ≥ 2) é clique ⟺ mdc de todos > 1: ${okC}/${tot}`); }
