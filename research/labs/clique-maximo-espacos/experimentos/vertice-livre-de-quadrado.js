// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.vertice-livre-de-quadrado
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// Pedido do Guilherme (2026-11-30): testar um texto que propõe cada vértice ser um número livre de quadrado, com dois
// modelos de aresta: M1 aresta <=> mdc > 1 (fator em comum) e M2 aresta <=> mdc = 1 (coprimos). Testa as afirmações
// do texto (T1..T4) e as perguntas que importam para a inclusão-exclusão (Q1..Q4).
// Uso: node vertice-livre-de-quadrado.js [ensaios=300] [semente=1]
const ENS = +(process.argv[2] || 300);
let seed = +(process.argv[3] || 1);
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
const PR = []; for (let x = 2n; PR.length < 64; x++) if (PR.every(p => x % p)) PR.push(x);
const livreQ = x => PR.every(p => x % (p * p) !== 0n);
const comb = (n, k) => { const o = []; const r = (s, c) => { if (c.length === k) return o.push(c.slice()); for (let i = s; i < n; i++) { c.push(i); r(i + 1, c); c.pop(); } }; r(0, []); return o; };
const sub = n => { const o = []; for (let m = 1; m < 1 << n; m++) { const S = []; for (let i = 0; i < n; i++) if (m >> i & 1) S.push(i); o.push(S); } return o; };
const grafoAleat = (n, p) => { const A = Array.from({ length: n }, () => Array(n).fill(false)); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) A[i][j] = A[j][i] = true; return A; };
const ehClique = (A, S) => S.every((u, i) => S.slice(i + 1).every(v => A[u][v]));
const M1 = V => V.map((a, i) => V.map((b, j) => i !== j && gcd(a, b) > 1n));
const M2 = V => V.map((a, i) => V.map((b, j) => i !== j && gcd(a, b) === 1n));
const igual = (A, B) => A.every((r, i) => r.every((x, j) => x === B[i][j]));
const ok = (nome, cond, det = '') => console.log(`${cond ? 'OK  ' : 'FALHA'} ${nome}${det ? ' — ' + det : ''}`);

console.log('== Afirmações do texto ==');
// T1: {6,10,15} é triângulo em M1, cada aresta por um primo diferente, mdc dos três = 1
{ const V = [6n, 10n, 15n], A = M1(V);
  ok('T1 {6,10,15} triângulo em M1', ehClique(A, [0, 1, 2]), `mdc(6,10)=${gcd(6n, 10n)} mdc(6,15)=${gcd(6n, 15n)} mdc(10,15)=${gcd(10n, 15n)} mdc(6,10,15)=${gcd(gcd(6n, 10n), 15n)}`); }
// T2: {2,3,5} e {6,35,11} triângulos em M2; produto livre de quadrado; mmc = produto
for (const V of [[2n, 3n, 5n], [6n, 35n, 11n]]) {
  const pr = V.reduce((a, b) => a * b), mmc = V.reduce((a, b) => a / gcd(a, b) * b);
  ok(`T2 {${V}} triângulo em M2`, ehClique(M2(V), [0, 1, 2]), `produto=${pr} livre de quadrado=${livreQ(pr)} mmc=produto: ${mmc === pr}`); }
// T3: tirar o 5 do 10 em {6,10,15}: vira {6,2,15}, com 2-6 e 6-15 e sem 2-15
{ const A = M1([6n, 2n, 15n]); ok('T3 {6,2,15} em M1 = caminho 2-6-15', A[0][1] && A[0][2] && !A[1][2]); }
// T4: "o fator precisa sair de pelo menos um deles" — vale só se for o único primo em comum, e mexe em outras arestas
{ let precisaTodos = 0, efeitoColateral = 0, tent = 0;
  for (let t = 0; t < ENS; t++) {
    const n = 5 + t % 4, V = Array.from({ length: n }, () => { let x = 1n; for (const p of PR.slice(0, 6)) if (rnd() < .35) x *= p; return x; });
    const A = M1(V);
    for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (A[u][v]) {
      tent++; const g = gcd(V[u], V[v]); const fatores = PR.filter(p => g % p === 0n);
      if (fatores.length > 1) precisaTodos++;
      // tirar todos os primos comuns de u (a remoção mínima que o texto descreve)
      const W = V.slice(); W[u] = V[u] / g; const B = M1(W);
      let colat = false; for (let w = 0; w < n; w++) if (w !== v && w !== u && A[u][w] !== B[u][w]) colat = true;
      if (colat) efeitoColateral++;
    } }
  ok('T4a basta tirar UM primo', precisaTodos === 0, `${precisaTodos}/${tent} arestas tinham mais de um primo em comum`);
  ok('T4b remoção é local (só some a aresta uv)', efeitoColateral === 0, `${efeitoColateral}/${tent} remoções apagaram outras arestas de u`); }

console.log('\n== Perguntas para a inclusão-exclusão ==');
let q1 = 0, q1t = 0, q2 = 0, q3a = 0, q3b = 0, q3t = 0, q4ok = 0, q4tot = 0, q4mult = 0, q4multTot = 0, q4cobre = 0;
for (let t = 0; t < ENS; t++) {
  const n = 5 + t % 4, A = grafoAleat(n, .5);
  // Q1: todo grafo cabe em M1 com um primo por aresta (vértice = produto dos primos das arestas incidentes; isolado = 1)
  const pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (A[i][j]) pares.push([i, j]);
  const V1 = Array(n).fill(1n); pares.forEach(([i, j], k) => { V1[i] *= PR[k]; V1[j] *= PR[k]; });
  q1t++; if (igual(M1(V1), A)) q1++;
  // Q2: M2 com um primo por NÃO-aresta; S é clique de A  <=>  produto de S é livre de quadrado
  const nao = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!A[i][j]) nao.push([i, j]);
  const V2 = Array(n).fill(1n); nao.forEach(([i, j], k) => { V2[i] *= PR[k]; V2[j] *= PR[k]; });
  const subs = sub(n);
  if (igual(M2(V2), A) && subs.every(S => ehClique(A, S) === livreQ(S.reduce((a, x) => a * V2[x], 1n)))) q2++;
  // Q3: em M1 com primo por aresta, quantos cliques de tamanho >= 3 têm primo comum? (Helly)
  for (const S of subs) if (S.length >= 3 && ehClique(A, S)) { q3t++; if (S.reduce((a, x) => gcd(a, V1[x]), 0n) > 1n) q3a++; }
  // ... e com um primo por clique MAXIMAL: todo clique tem primo comum
  const maxi = subs.filter(S => ehClique(A, S) && !Array.from({ length: n }, (_, w) => w).some(w => !S.includes(w) && S.every(x => A[x][w])));
  const Vm = Array(n).fill(1n); maxi.forEach((S, k) => S.forEach(x => { Vm[x] *= PR[k]; }));
  for (const S of subs) if (S.length >= 3 && ehClique(A, S) && S.reduce((a, x) => gcd(a, Vm[x]), 0n) > 1n) q3b++;
  // Q4: produto de Euler. Contagem de k-cliques por k = coeficientes de prod_p (1 + |V_p| x) * (1+x)^{#vértices = 1}
  //     vale quando cada vértice tem no máximo UM primo (grupos V_p disjuntos = complemento é união de cliques disjuntas)
  const testaProd = V => {
    const N = V.length, B = M2(V), cont = Array(N + 1).fill(0); cont[0] = 1;
    for (const S of sub(N)) if (ehClique(B, S)) cont[S.length]++;
    let pol = [1n]; const mult = (c) => { const o = Array(pol.length + 1).fill(0n); pol.forEach((a, i) => { o[i] += a; o[i + 1] += a * c; }); pol = o; };
    const grupos = new Map(); let uns = 0;
    for (const v of V) { if (v === 1n) { uns++; continue; } for (const p of PR) if (v % p === 0n) grupos.set(p, (grupos.get(p) || 0) + 1); }
    for (let i = 0; i < uns; i++) mult(1n); for (const c of grupos.values()) mult(BigInt(c));
    return cont.every((c, k) => BigInt(c) === (pol[k] || 0n));
  };
  // grupos disjuntos: cada vértice recebe 1 ou um único primo
  const Vd = Array.from({ length: n }, () => rnd() < .2 ? 1n : PR[Math.floor(rnd() * 3)]);
  q4tot++; if (testaProd(Vd)) q4ok++;
  // grupos que se cruzam: um vértice com dois primos
  const Vx = Vd.slice(); Vx[0] = PR[0] * PR[1]; Vx[1] = PR[1] * PR[2];
  q4multTot++; if (testaProd(Vx)) q4mult++;
}
ok('Q1 todo grafo aleatório cabe em M1 (um primo por aresta)', q1 === q1t, `${q1}/${q1t}`);
ok('Q2 em M2 (um primo por não-aresta): clique <=> produto livre de quadrado', q2 === ENS, `${q2}/${ENS} grafos, todos os subconjuntos`);
console.log(`     Q3 M1 primo-por-aresta: cliques com >=3 vértices que têm primo comum = ${q3a}/${q3t}`);
console.log(`     Q3 M1 primo-por-clique-maximal: cliques com >=3 vértices que têm primo comum = ${q3b}/${q3t}`);
ok('Q4a produto de Euler com grupos disjuntos (1 primo por vértice)', q4ok === q4tot, `${q4ok}/${q4tot}`);
console.log(`     Q4b produto de Euler com grupos que se cruzam: bate em ${q4mult}/${q4multTot}`);
