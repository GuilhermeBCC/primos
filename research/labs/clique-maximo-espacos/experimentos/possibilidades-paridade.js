// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.possibilidades-paridade
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// Pedido do Guilherme (2026-12-01): antes de destrinchar as frentes do de-para, levantar todas as possibilidades, com
// tradução perfeita; palpite dele: usar primos especiais em vez da sequência normal. Este script confere as bases do
// levantamento (não mede nenhuma frente):
//  P1 trocar os primos por outros quaisquer (primos "especiais", grandes, embaralhados) não muda o grafo do modelo 2
//  P2 os mesmos números lidos com mdc > 1 dão exatamente o complemento (modelo 2 ↔ modelo 1)
//  P3 um primo por não-aresta: S independente ⟺ produto de S tem exatamente C(|S|,2) primos ao quadrado
//  P4 um primo por conjunto independente maximal: codificação exata, todo conjunto independente tem primo comum
//     (Helly), α = maior classe; conta quantos primos isso gasta contra a cobertura gulosa
//  P5 sequências de divisibilidade forte: mdc(2^a − 1, 2^b − 1) = 2^mdc(a,b) − 1 e mdc(F_a, F_b) = F_mdc(a,b)
// Uso: node possibilidades-paridade.js [semente=1]
let seed = +(process.argv[2] || 1);
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
const crivo = M => { const c = new Uint8Array(M + 1), o = []; for (let i = 2; i <= M; i++) if (!c[i]) { o.push(i); for (let j = i * i; j <= M; j += i) c[j] = 1; } return o; };
const PR = crivo(200000).map(BigInt);
const pc = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
function grafo(n, p) { const A = Array.from({ length: n }, () => new Uint8Array(n)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) A[i][j] = A[j][i] = 1; return A; }
function coberturaGulosa(n, A) {                    // cópia de modelo2-coprimos.js
  const coberta = Array.from({ length: n }, () => new Uint8Array(n)), grupos = [];
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!A[u][v] && !coberta[u][v]) {
    const I = [u, v];
    for (;;) { let melhor = -1, ganho = -1;
      for (let w = 0; w < n; w++) if (!I.includes(w) && I.every(x => !A[x][w])) { const g = I.filter(x => !coberta[x][w]).length; if (g > ganho) { ganho = g; melhor = w; } }
      if (melhor < 0) break; I.push(melhor); }
    for (const a of I) for (const b of I) if (a !== b) coberta[a][b] = 1;
    grupos.push(I);
  }
  return grupos;
}
const numeros = (n, grupos, primos) => { const V = Array(n).fill(1n); grupos.forEach((I, i) => I.forEach(x => { V[x] *= primos[i]; })); return V; };
const gcdB = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
const confere = (n, A, V, regra) => { for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) { const c = gcdB(V[u], V[v]) === 1n; if ((regra === 'mdc=1' ? c : !c) !== (A[u][v] === 1)) return false; } return true; };

let ok1 = 0, ok2 = 0, ok3 = 0, ok4 = 0, tot = 0; const p4 = [];
for (const n of [8, 10, 12, 14]) for (const p of [0.3, 0.5, 0.7]) for (let r = 0; r < 3; r++) {
  const A = grafo(n, p), G = coberturaGulosa(n, A); tot++;
  // P1: sequência normal × primos grandes embaralhados
  const normal = PR.slice(0, G.length), especiais = PR.slice(10000, 10000 + G.length).sort(() => rnd() - 0.5);
  if (confere(n, A, numeros(n, G, normal), 'mdc=1') && confere(n, A, numeros(n, G, especiais), 'mdc=1')) ok1++;
  // P2: mesmos números, regra mdc > 1 → complemento
  const Ac = A.map((l, i) => l.map((x, j) => i === j ? 0 : 1 - x));
  if (confere(n, Ac, numeros(n, G, normal), 'mdc>1')) ok2++;
  // P3: um primo por não-aresta; S independente ⟺ C(|S|,2) primos ao quadrado no produto
  const NA = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!A[u][v]) NA.push([u, v]);
  const V3 = numeros(n, NA, PR.slice(0, NA.length)); let bate3 = true;
  for (let S = 1; S < 1 << n && bate3; S++) { const X = []; for (let i = 0; i < n; i++) if (S >> i & 1) X.push(i);
    let ind = true; for (let i = 0; i < X.length && ind; i++) for (let j = i + 1; j < X.length; j++) if (A[X[i]][X[j]]) { ind = false; break; }
    const prod = X.reduce((a, i) => a * V3[i], 1n); let quad = 0; NA.forEach(([u, v], i) => { if (prod % (PR[i] * PR[i]) === 0n) quad++; });
    if (ind !== (quad === X.length * (X.length - 1) / 2)) bate3 = false; }
  if (bate3) ok3++;
  // P4: um primo por conjunto independente maximal
  const MIS = []; const Na = A.map(l => l.reduce((m, x, j) => x ? m | 1 << j : m, 0));
  const bk = (R, P, X) => { if (!P && !X) { MIS.push(R); return; } let c = P; while (c) { const b = c & -c, v = 31 - Math.clz32(b); c ^= b; bk(R | b, P & ~Na[v] & ~b, X & ~Na[v] & ~b); P &= ~b; X |= b; } };
  bk(0, (1 << n) - 1, 0);
  const G4 = MIS.filter(m => pc(m) >= 2).map(m => { const I = []; for (let i = 0; i < n; i++) if (m >> i & 1) I.push(i); return I; });
  const V4 = numeros(n, G4, PR.slice(0, G4.length)); let helly = true, alfa = 0, alfaClasse = Math.max(1, ...G4.map(I => I.length));
  for (let S = 1; S < 1 << n; S++) { const X = []; for (let i = 0; i < n; i++) if (S >> i & 1) X.push(i);
    let ind = true; for (let i = 0; i < X.length && ind; i++) for (let j = i + 1; j < X.length; j++) if (A[X[i]][X[j]]) { ind = false; break; }
    if (!ind) continue; alfa = Math.max(alfa, X.length); if (X.length >= 2 && X.map(i => V4[i]).reduce(gcdB) === 1n) helly = false; }
  if (confere(n, A, V4, 'mdc=1') && helly && alfa === alfaClasse) ok4++;
  p4.push({ n, p, gul: G.length, mis: G4.length });
}
console.log(`P1 primos trocados (sequência normal e primos grandes embaralhados) dão o mesmo grafo: ${ok1}/${tot}`);
console.log(`P2 mesmos números com mdc > 1 dão o complemento: ${ok2}/${tot}`);
console.log(`P3 um primo por não-aresta: independente ⟺ C(|S|,2) primos ao quadrado, em todos os subconjuntos: ${ok3}/${tot}`);
console.log(`P4 um primo por independente maximal: exato, Helly e α = maior classe: ${ok4}/${tot}`);
console.log('   primos gastos (média por n): n  gulosa  maximais');
for (const n of [8, 10, 12, 14]) { const L = p4.filter(x => x.n === n); console.log(`   ${String(n).padEnd(3)} ${(L.reduce((s, x) => s + x.gul, 0) / L.length).toFixed(1).padEnd(7)} ${(L.reduce((s, x) => s + x.mis, 0) / L.length).toFixed(1)}`); }

let ok5 = 0, tot5 = 0; const F = [0n, 1n]; for (let i = 2; i <= 90; i++) F.push(F[i - 1] + F[i - 2]);
for (let a = 1; a <= 60; a++) for (let b = 1; b <= 60; b++) { tot5++; const g = gcd(a, b);
  if (gcdB((1n << BigInt(a)) - 1n, (1n << BigInt(b)) - 1n) === (1n << BigInt(g)) - 1n && gcdB(F[a], F[b]) === F[g]) ok5++; }
console.log(`P5 mdc(2^a−1, 2^b−1) = 2^mdc(a,b)−1 e mdc(F_a, F_b) = F_mdc(a,b), a, b ≤ 60: ${ok5}/${tot5}`);
