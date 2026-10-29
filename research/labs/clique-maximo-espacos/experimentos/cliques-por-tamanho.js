// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.cliques-por-tamanho
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Análise por tamanho de clique na linguagem dos primos (ideia do Guilherme).
// Cada vértice x recebe um primo p_x. Um conjunto S tem id(S) = produto dos primos.
// L_x = produto dos primos da vizinhança fechada N[x].
// Para cada tamanho j, o "nível j" é a lista de ids dos j-cliques.
//
// Regras testadas contra força bruta (contar com a matriz de adjacência):
//   P1 extensões:  ext(C) = mdc(L_x : x em C) / id(C) é o produto dos vizinhos comuns de C;
//                  o número de extensões é Omega(ext(C)) (quantidade de primos).
//   P2 maximal:    C é clique maximal  <=>  mdc(L_x : x em C) == id(C).
//   P3 subida:     para j >= 2, D (j+1 primos) é clique  <=>  D/p está no nível j para todo p | D.
//                  (o nível j+1 sai só do nível j, sem olhar o grafo.)
//   P4 contagem:   soma sobre o nível j de Omega(ext(C)) = (j+1) * |nível j+1|.
//   P5 expoente:   no produto de todos os ids do nível j, o expoente de p_x é o número de j-cliques com x.
// Depois imprime a tabela por tamanho de um exemplo e de um grafo aleatório.
const P = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n, 41n, 43n];
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const omegaP = x => P.filter(p => x % p === 0n).length; // x livre de quadrados aqui
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const r = rng(+(process.argv[2] || 1));

function niveis(n, A) {
  const L = [...Array(n).keys()].map(x => [...Array(n).keys()].filter(y => y === x || A[x][y]).reduce((a, y) => a * P[y], 1n));
  const nivel = [null, [...Array(n).keys()].map(x => [x])]; // nível j = lista de cliques (vértices) de tamanho j
  while (true) {
    const prox = []; for (const C of nivel[nivel.length - 1]) for (let w = C[C.length - 1] + 1; w < n; w++) if (C.every(x => A[x][w])) prox.push([...C, w]);
    if (!prox.length) break; nivel.push(prox);
  }
  const id = C => C.reduce((a, x) => a * P[x], 1n), mdcL = C => C.reduce((a, x) => gcd(a, L[x]), 0n);
  return { L, nivel, id, mdcL };
}

let falhas = { P1: 0, P2: 0, P3: 0, P4: 0, P5: 0 }, testes = 0;
for (let g = 0; g < 400; g++) {
  const n = 4 + Math.floor(r() * 9), dens = 0.3 + 0.6 * r();
  const A = Array.from({ length: n }, () => Array(n).fill(false));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < dens) A[i][j] = A[j][i] = true;
  const { nivel, id, mdcL } = niveis(n, A); testes++;
  for (let j = 1; j < nivel.length; j++) {
    const ids = new Set(nivel[j].map(C => String(id(C)))); let somaExt = 0;
    for (const C of nivel[j]) {
      const ext = mdcL(C) / id(C), comuns = [...Array(n).keys()].filter(w => !C.includes(w) && C.every(x => A[x][w]));
      if (ext !== comuns.reduce((a, w) => a * P[w], 1n)) falhas.P1++;
      if ((mdcL(C) === id(C)) !== (comuns.length === 0)) falhas.P2++;
      somaExt += omegaP(ext);
    }
    if (somaExt !== (j + 1) * (nivel[j + 1] ? nivel[j + 1].length : 0)) falhas.P4++;
    const prod = nivel[j].reduce((a, C) => a * id(C), 1n);
    for (let x = 0; x < n; x++) { let e = 0, q = prod; while (q % P[x] === 0n) { q /= P[x]; e++; } if (e !== nivel[j].filter(C => C.includes(x)).length) falhas.P5++; }
    if (j >= 2) { // P3: todos os conjuntos de j+1 vértices
      const idsProx = new Set((nivel[j + 1] || []).map(C => String(id(C))));
      (function rec(s, S) {
        if (S.length === j + 1) { const D = id(S), pelaRegra = S.every(x => ids.has(String(D / P[x]))); if (pelaRegra !== idsProx.has(String(D))) falhas.P3++; return; }
        for (let v = s; v < n; v++) rec(v + 1, [...S, v]);
      })(0, []);
    }
  }
}
console.log(`grafos=${testes} falhas: ` + Object.entries(falhas).map(([k, v]) => `${k}=${v}`).join(" "));

function tabela(nome, n, A) {
  const { L, nivel, id, mdcL } = niveis(n, A);
  console.log(`\n${nome}: L = ${L.join(", ")}`);
  console.log("j | quantos | ids | extensoes Omega(ext) por clique | maximais | mmc do nivel");
  for (let j = 1; j < nivel.length; j++) {
    const ids = nivel[j].map(id), ext = nivel[j].map(C => omegaP(mdcL(C) / id(C))), max = nivel[j].filter(C => mdcL(C) === id(C)).map(id);
    const lista = v => v.length > 12 ? v.slice(0, 12).join(",") + ",..." : v.join(",");
    console.log(`${j} | ${ids.length} | ${lista(ids)} | ${lista(ext)} | ${max.length ? lista(max) : "-"} | ${ids.reduce((a, b) => a / gcd(a, b) * b, 1n)}`);
  }
}
// exemplo B do relatório: K5 nos primos 2,3,5,7,11 sem a aresta 7-11
const B = Array.from({ length: 5 }, (_, i) => Array.from({ length: 5 }, (_, j) => i !== j && !((i === 3 && j === 4) || (i === 4 && j === 3))));
tabela("Grafo B (K5 sem 7-11)", 5, B);
const n = 10, R = Array.from({ length: n }, () => Array(n).fill(false));
for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < 0.6) R[i][j] = R[j][i] = true;
tabela("Aleatorio G(10,0.6)", n, R);
