// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.grafo-por-arestas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Como montar o número do grafo a partir dos números das arestas (aresta uv = p_u * p_v).
//  mmc das arestas      = produto dos vértices que têm aresta  (o "número do grafo" de antes)
//  produto das arestas  = produto de p_x^grau(x)               (só guarda graus -> colide)
//  teste: S é clique  <=>  produto das arestas dentro de S == id(S)^(|S|-1)
//  número único do grafo: cada PAR de vértices ganha seu próprio primo q_uv; grafo = produto dos q das arestas
const P = [2n, 3n, 5n, 7n, 11n, 13n];
const gcd = (a, b) => b ? gcd(b, a % b) : a, lcm = (a, b) => a / gcd(a, b) * b;
const pairs = n => { const o = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) o.push([i, j]); return o; };
const Q = []; for (let k = 2; Q.length < 15; k++) if (Q.every(q => BigInt(k) % q)) Q.push(BigInt(k)); // primo de cada par
const pairIndex = (n, i, j) => pairs(n).findIndex(([a, b]) => a === i && b === j);
function show(nome, n, E) {
  const nums = E.map(([i, j]) => P[i] * P[j]);
  const M = nums.reduce(lcm, 1n), Pr = nums.reduce((a, b) => a * b, 1n);
  const id = P.slice(0, n).reduce((a, b) => a * b, 1n);
  const unico = E.reduce((a, [i, j]) => a * Q[pairIndex(n, i, j)], 1n);
  const bin = E.reduce((a, [i, j]) => a + (1n << BigInt(pairIndex(n, i, j))), 0n);
  console.log(`${nome}: arestas=${nums.join(",")} | mmc=${M} | produto=${Pr} | id^(n-1)=${id ** BigInt(n - 1)} | clique_pelo_teste=${Pr === id ** BigInt(n - 1)} | unico_primos_de_par=${unico} | unico_binario=${bin}`);
}
const K5 = pairs(5), B = K5.filter(([i, j]) => !(i === 3 && j === 4));
show("K5", 5, K5);
show("B (K5 sem 7-11)", 5, B);
show("C6", 6, [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [0, 5]]);
show("dois triangulos", 6, [[0, 1], [1, 2], [0, 2], [3, 4], [4, 5], [3, 5]]);

// confere o teste de clique por produto de arestas contra força bruta
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const r = rng(1); let testes = 0, falhas = 0;
for (let g = 0; g < 100; g++) {
  const n = 6, A = Array.from({ length: n }, () => Array(n).fill(false));
  for (const [i, j] of pairs(n)) if (r() < 0.6) A[i][j] = A[j][i] = true;
  for (let m = 1; m < 1 << n; m++) {
    const S = [...Array(n).keys()].filter(i => m >> i & 1);
    let prod = 1n; for (const [i, j] of pairs(n)) if (m >> i & 1 && m >> j & 1 && A[i][j]) prod *= P[i] * P[j];
    const id = S.reduce((a, i) => a * P[i], 1n);
    const bruto = S.every(x => S.every(y => x === y || A[x][y]));
    testes++; if (bruto !== (prod === id ** BigInt(S.length - 1))) falhas++;
  }
}
console.log(`teste de clique por produto de arestas: testes=${testes} falhas=${falhas}`);
