// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.vertice-primo-mdc
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-01
// atualizado_em: 2026-11-01
// Ajuste na relação aresta-primo pedido pelo Guilherme (2026-11-01), depois de uma-operacao-primos-5v.js mostrar
// que, com um primo por ARESTA, um mod só faz "E" (todas as arestas de um clique) e não o "OU" (algum clique).
// Ideia tirada do próprio lab (relatório §6, regra R1): primo por VÉRTICE, e o rótulo de x é
// L_x = p_x · Π p_y dos vizinhos y. Então mdc(L_u, L_v) = p_u · p_v · Π (vizinhos comuns de u e v), e
//   existe triângulo com a aresta uv ⟺ mdc(L_u, L_v) / (p_u p_v) > 1.
// O mdc faz sozinho o "OU" sobre o terceiro vértice. Para o 4-clique, mais um mdc com o rótulo do terceiro:
//   C = mdc(L_u, L_v)/(p_u p_v); para cada primo p_w de C: mdc(C, L_w)/p_w > 1 ⟺ existe 4-clique {u,v,w,·}.
// Compara o número de operações com o primo por aresta (um mod por candidato) em todos os 1024 grafos de 5
// vértices e em grafos aleatórios de 8 a 12 vértices; confere as respostas contra a força bruta.
// Uso: node vertice-primo-mdc.js
const P = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37];
const mdc = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
const pop = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
function bruto(n, adj, k) { for (let T = 0; T < 1 << n; T++) if (pop(T) === k) { let ok = true; for (let v = 0; v < n && ok; v++) if (T >> v & 1) { const r = T & ~(1 << v); if ((adj[v] & r) !== r) ok = false; } if (ok) return true; } return false; }
function porAresta(n, adj, k) { // um primo por aresta; um mod por candidato, até achar
  const ix = (i, j) => { let r = 0; for (let a = 0; a < i; a++) r += n - 1 - a; return r + (j - i - 1); };
  const primos = []; for (let x = 2; primos.length < n * (n - 1) / 2; x++) if (primos.every(p => x % p)) primos.push(x);
  let N = 1n; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (adj[i] >> j & 1) N *= BigInt(primos[ix(i, j)]);
  let ops = 0;
  for (let T = 0; T < 1 << n; T++) if (pop(T) === k) {
    let PS = 1n; const v = []; for (let x = 0; x < n; x++) if (T >> x & 1) v.push(x);
    for (let a = 0; a < k; a++) for (let b = a + 1; b < k; b++) PS *= BigInt(primos[ix(v[a], v[b])]);
    ops++; if (N % PS === 0n) return { tem: true, ops };
  }
  return { tem: false, ops };
}
function porVertice(n, adj, k) { // um primo por vértice; rótulo L_x; mdc por aresta (e por terceiro vértice no K4)
  const L = [...Array(n).keys()].map(x => { let l = P[x]; for (let y = 0; y < n; y++) if (adj[x] >> y & 1) l *= P[y]; return l; });
  let ops = 0;
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) {
    if (L[u] % P[v]) continue; // não é aresta (a lista de arestas já vem do rótulo; não conta como operação de busca)
    ops++; const C = mdc(L[u], L[v]) / (P[u] * P[v]);
    if (C === 1) continue;
    if (k === 3) return { tem: true, ops };
    for (let w = 0; w < n; w++) if (C % P[w] === 0) { ops++; if (mdc(C, L[w]) / P[w] > 1) return { tem: true, ops }; }
  }
  return { tem: false, ops };
}
function aleatorio(n, p, semente) { let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; const adj = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i] |= 1 << j; adj[j] |= 1 << i; } return adj; }
let falhou = false;
const casos = [["todos os 1024 grafos de 5 vértices", 5, [...Array(1024).keys()].map(g => { const adj = Array(5).fill(0); let e = 0; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++, e++) if (g >> e & 1) { adj[i] |= 1 << j; adj[j] |= 1 << i; } return adj; })]];
for (const n of [8, 10, 12]) casos.push([`G(${n}, 0.5), 300 grafos`, n, [...Array(300).keys()].map(s => aleatorio(n, 0.5, s * 7919 + n))]);
console.log("caso                                 | k | grafos com | primo por aresta: mods (média / pior) | primo por vértice: mdcs (média / pior) | respostas = força bruta");
for (const [nome, n, lista] of casos) for (const k of [3, 4]) {
  let com = 0, sa = 0, pa = 0, sv = 0, pv = 0, ok = true;
  for (const adj of lista) {
    const b = bruto(n, adj, k), a = porAresta(n, adj, k), v = porVertice(n, adj, k);
    if (a.tem !== b || v.tem !== b) ok = false;
    com += b; sa += a.ops; pa = Math.max(pa, a.ops); sv += v.ops; pv = Math.max(pv, v.ops);
  }
  if (!ok) falhou = true;
  console.log(`${nome.padEnd(36)} | ${k} | ${String(com).padStart(10)} | ${((sa / lista.length).toFixed(1) + " / " + pa).padStart(37)} | ${((sv / lista.length).toFixed(1) + " / " + pv).padStart(38)} | ${ok ? "sim" : "NÃO"}`);
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU");
process.exit(falhou ? 1 : 0);
