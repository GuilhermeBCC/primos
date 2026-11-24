// research-meta
// id: research.labs.clique-maximo-espacos.forma-das-ausentes.experimentos.gabarito-pcx107
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-23
// atualizado_em: 2026-11-23
// OP-988: compara as folhas da cadeia (cadeia-omega.js, carregada do proprio arquivo, sem copia) com o gabarito
// externo L-pcx-107 (pequalnp.com, checked pelo site, Lean nao compilado aqui): menor numero de folhas de arvore
// de decisao em vertices que refuta "H tem cobertura de tamanho tau-1", isto e, certifica omega(G) com G = compl(H).
//   L(P_n) = F(floor(n/2)+4) - 2 (n >= 2);  L(C_n) = F(ceil(n/2)+4) - 2 (n >= 4);  aranha de k pernas de 2: 2^k + k;
//   emparelhamento de t arestas: 2^(t+1) - 1 (cota de cima atingida).  F(1) = F(2) = 1.
// Tambem conta as folhas de "so ramificar" (regra do passo 5 da cadeia, sem cortes, sem descascar, sem largura),
// ate H[S] ficar sem arestas. ATENCAO: folha de busca nao e folha de certificado; a comparacao e de ordem de grandeza.
// Uso: node gabarito-pcx107.js
'use strict';
const fs = require('fs'), path = require('path');
const fonte = fs.readFileSync(path.join(__dirname, 'cadeia-omega.js'), 'utf8');
const corte = fonte.indexOf('function bk(G)');
const { cadeia, compl } = new Function(fonte.slice(0, corte).replace(/^const modo = .*$/m, '') + '\nreturn { cadeia, compl };')();
const B = BigInt, um = 1n;
const pc = m => { let c = 0; while (m) { m &= m - 1n; c++; } return c; };
const bits = m => { const r = []; let i = 0; while (m) { if (m & 1n) r.push(i); m >>= 1n; i++; } return r; };
const fib = k => { let a = 0n, b = 1n; for (let i = 0; i < k; i++) [a, b] = [b, a + b]; return a; };
function grafo(n, arestas) { const H = Array(n).fill(0n); for (const [i, j] of arestas) { H[i] |= um << B(j); H[j] |= um << B(i); } return H; }
const caminho = n => grafo(n, Array.from({ length: n - 1 }, (_, i) => [i, i + 1]));
const ciclo = n => grafo(n, Array.from({ length: n }, (_, i) => [i, (i + 1) % n]));
const aranha = k => grafo(2 * k + 1, Array.from({ length: k }, (_, i) => [[0, 2 * i + 1], [2 * i + 1, 2 * i + 2]]).flat());
const emparelhamento = t => grafo(2 * t, Array.from({ length: t }, (_, i) => [2 * i, 2 * i + 1]));
function soRamificar(H) { // folhas da recursao do passo 5, sem nenhum outro passo
  let folhas = 0;
  const rec = S => { let v = -1, dv = 0; for (const x of bits(S)) { const d = pc(H[x] & S); if (d > dv) { dv = d; v = x; } }
    if (v < 0) { folhas++; return pc(S); } const bv = um << B(v); return Math.max(rec(S & ~bv), 1 + rec(S & ~bv & ~H[v])); };
  const alfa = rec((um << B(H.length)) - um); return { alfa, folhas };
}
console.log('familia de H | n | tau(H) | omega(G) cadeia | folhas cadeia K=8 | ramos K=8 | folhas cadeia K=0 | ramos K=0 | folhas so-ramificar | L gabarito L-pcx-107');
const casos = [];
for (const n of [4, 8, 12, 16, 20, 24]) casos.push([`caminho P_${n}`, caminho(n), fib(Math.floor(n / 2) + 4) - 2n]);
for (const n of [4, 8, 12, 16, 20, 24]) casos.push([`ciclo C_${n}`, ciclo(n), fib(Math.ceil(n / 2) + 4) - 2n]);
for (const k of [2, 4, 6, 8]) casos.push([`aranha ${k} pernas de 2`, aranha(k), (1n << B(k)) + B(k)]);
for (const t of [2, 4, 8, 12]) casos.push([`emparelhamento ${t} arestas`, emparelhamento(t), (1n << B(t + 1)) - 1n]);
for (const [nome, H, L] of casos) {
  const G = compl(H), n = H.length, c8 = cadeia(G, 8), c0 = cadeia(G, 0), s = soRamificar(H);
  if (c8.omega !== c0.omega || c8.omega !== s.alfa) console.log('ERRO omega', nome, c8.omega, c0.omega, s.alfa);
  console.log(`${nome} | ${n} | ${n - c8.omega} | ${c8.omega} | ${c8.folhas} | ${c8.ramos} | ${c0.folhas} | ${c0.ramos} | ${s.folhas} | ${L}`);
}
