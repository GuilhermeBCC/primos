// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.formula-arestas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-28
// atualizado_em: 2026-11-28
// Pedido do Guilherme: escrever o indice (combToIndex) de um clique como funcao das ARESTAS.
// Confere cada formula contra indice(S) copiado de experimentos/indices-pares-4-cliques.js
// e contra combToIndex copiado de experimentos/cliques-duas-cores.html.
// Uso: node formula-arestas.js exaustivo NMAX | amostra NMAX Q SEMENTE | grau NMAX | testemunha
'use strict';
const [modo, A1, A2, A3] = process.argv.slice(2);

// ---------- copias literais das funcoes do lab ----------
function indiceLab(S, n, Ct) { // de indices-pares-4-cliques.js (a tabela C virou parametro Ct)
  const k = S.length; let r = 0, prev = 0;
  for (let i = 0; i < k; i++) { for (let x = prev + 1; x < S[i]; x++) r += Ct[n - x][k - i - 1]; prev = S[i]; }
  return r;
}
const Chtml = (n, k) => { if (k < 0 || k > n) return 0; let x = 1; for (let i = 0; i < k; i++) x = x * (n - i) / (i + 1); return Math.round(x); };
function combToIndex(termo, max) { // de cliques-duas-cores.html
  const tamanhoDaCombinacao = termo.length; let length = max, index = 0;
  for (let i = 0; i < tamanhoDaCombinacao; i++) {
    const indiceDoElemento = termo[i] - (termo[i - 1] + 1 || 1);
    for (let j = 0; j < indiceDoElemento; j++) index += Chtml(length - j - 1, tamanhoDaCombinacao - i - 1);
    length -= indiceDoElemento + 1;
  }
  return index;
}

// ---------- binomios genericos (Number ou BigInt) ----------
function tabela(N, big) {
  const z = big ? 0n : 0, u = big ? 1n : 1;
  const T = Array.from({ length: N + 2 }, () => new Array(N + 2).fill(z));
  for (let i = 0; i <= N + 1; i++) { T[i][0] = u; for (let j = 1; j <= i; j++) T[i][j] = T[i - 1][j - 1] + T[i - 1][j]; }
  return (a, b) => (b < 0 || a < 0 || b > a) ? z : T[a][b];
}
function indiceGen(S, n, C, z) { // mesma conta do lab, generica (BigInt)
  const k = S.length; let r = z, prev = 0;
  for (let i = 0; i < k; i++) { for (let x = prev + 1; x < S[i]; x++) r += C(n - x, k - i - 1); prev = S[i]; }
  return r;
}

// ---------- formulas ----------
// F1: numero da aresta, forma fechada: e(a,b) = (a-1)(2n-a)/2 + (b-a-1)
const eAresta = (a, b, n, big) => big ? (BigInt(a - 1) * BigInt(2 * n - a)) / 2n + BigInt(b - a - 1) : (a - 1) * (2 * n - a) / 2 + (b - a - 1);
// peso da aresta consecutiva (a,b) na posicao i (taco de hoquei): w_i(a,b) = C(n-a, k-i+1) - C(n-b+1, k-i+1)
const w = (i, a, b, n, k, C) => C(n - a, k - i + 1) - C(n - b + 1, k - i + 1) + (process.env.MUTANTE && i === 3 && b - a === 2 ? C(1, 1) : C(1, 2));
// F2a: soma sobre a corrente, vertices conhecidos (s_0 = 0)
function corrente(S, n, C, z) { let r = z, prev = 0; for (let i = 1; i <= S.length; i++) { r += w(i, prev, S[i - 1], n, S.length, C); prev = S[i - 1]; } return r; }
// F2a': forma telescopada  idx = C(n,k) - 1 - sum_i C(n - s_i, k - i + 1)
function telescopada(S, n, C, u) { const k = S.length; let r = C(n, k) - u; for (let i = 1; i <= k; i++) r -= C(n - S[i - 1], k - i + 1); return r; }
// F2a'': SO A LISTA DE ARESTAS (embaralhada, pontas em ordem qualquer).
// k sai de m = k(k-1)/2; posicao de b = 1 + (arestas do clique que descem de b);
// (a,b) e da corrente sse pos(b) = pos(a) + 1.
function descidas(E) {
  const d = new Map();
  for (const [x, y] of E) { const hi = Math.max(x, y), lo = Math.min(x, y); d.set(hi, (d.get(hi) || 0) + 1); if (!d.has(lo)) d.set(lo, 0); }
  return d;
}
function soArestas(E, n, C, z) {
  const m = E.length, k = Math.round((1 + Math.sqrt(1 + 8 * m)) / 2), d = descidas(E);
  let r = z;
  for (const [x, y] of E) {
    const a = Math.min(x, y), b = Math.max(x, y), ia = d.get(a) + 1, ib = d.get(b) + 1;
    if (ib !== ia + 1) continue;              // so arestas consecutivas da corrente
    r += w(ib, a, b, n, k, C);                // peso da aresta na posicao ib
    if (ia === 1) r += w(1, 0, a, n, k, C);   // o termo do primeiro vertice vai junto com a primeira aresta
  }
  return r;
}
// F2a''': todas as arestas, combinacao nao aditiva: idx = C(n,k)-1-sum_v C(n-v, k-d(v)), d(v) = arestas que descem de v
function grausDescida(E, n, C, u) {
  const m = E.length, k = Math.round((1 + Math.sqrt(1 + 8 * m)) / 2), d = descidas(E);
  let r = C(n, k) - u; for (const [v, dv] of d) r -= C(n - v, k - dv); return r;
}
// F2c: recorrencia, poe u < min S na frente: lex_{k+1}(u+S) = lex_k(S) + C(n,k+1) - C(n-u+1,k+1) - C(n,k) + C(n-u,k)
const frente = (lexS, u, n, k, C) => lexS + C(n, k + 1) - C(n - u + 1, k + 1) - C(n, k) + C(n - u, k);
// F2d: colex (alternativa): colex(S) = sum_i C(s_i - 1, i); por v > max S no fim: + C(v-1, k+1)
function colex(S, C, z) { let r = z; for (let i = 1; i <= S.length; i++) r += C(S[i - 1] - 1, i); return r; }
// lex <-> colex: lex(S) = C(n,k) - 1 - colex(n+1-S)
const espelho = (S, n) => S.map(s => n + 1 - s).reverse();
// indice global: arestas primeiro
function offset(n, k, C, z) { let o = z; for (let j = 2; j < k; j++) o += C(n, j); return o; }
// F2b: expansao de Moebius explicita por vertice, aresta, triangulo, ...:
// idx(S) = C(n,k) - 1 + sum_{U subconjunto de S, U nao vazio} gama(max U, |U| - 1),
// gama(v, j) = - sum_{l=0}^{j} (-1)^{j-l} C(j,l) C(n-v, k-l)   (so depende do maior vertice e do tamanho)
function gama(v, j, n, k, C, z) { let r = z; for (let l = 0; l <= j; l++) { const t = C(j, l) * C(n - v, k - l); r += ((j - l) % 2) ? t : -t; } return r; }
function moebiusSubconjuntos(S, n, C, u) { // soma literal sobre os 2^k - 1 subconjuntos (k pequeno)
  const k = S.length; let r = C(n, k) - u;
  for (let m = 1; m < (1 << k); m++) { let mx = 0, sz = 0; for (let j = 0; j < k; j++) if ((m >> j) & 1) { mx = S[j]; sz++; } r += gama(mx, sz - 1, n, k, C, u - u); }
  return r;
}
function moebiusAgrupada(S, n, C, u) { // mesma soma, agrupada: o vertice s_i tem C(i-1, j) subconjuntos de tamanho j+1 com maximo s_i
  const k = S.length; let r = C(n, k) - u;
  for (let i = 1; i <= k; i++) for (let j = 0; j < i; j++) r += C(i - 1, j) * gama(S[i - 1], j, n, k, C, u - u);
  return r;
}

// ---------- utilitarios ----------
function* kconj(n, k) { if (k === 0) { yield []; return; } const S = Array.from({ length: k }, (_, i) => i + 1); while (true) { yield S.slice(); let i = k - 1; while (i >= 0 && S[i] === n - k + i + 1) i--; if (i < 0) return; S[i]++; for (let j = i + 1; j < k; j++) S[j] = S[j - 1] + 1; } }
function arestasDe(S, rnd) { const E = []; for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) E.push(rnd() < 0.5 ? [S[i], S[j]] : [S[j], S[i]]); for (let i = E.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [E[i], E[j]] = [E[j], E[i]]; } return E; }
function mulberry(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function popc(m) { let c = 0; while (m) { c += m & 1; m >>= 1; } return c; }
function* subs(S, t, ini = 0, acc = []) { if (acc.length === t) { yield acc.slice(); return; } for (let i = ini; i < S.length; i++) { acc.push(S[i]); yield* subs(S, t, i + 1, acc); acc.pop(); } }

function conferir(S, n, C, big, rnd, Ct, cont, falhas) {
  const z = big ? 0n : 0, u = big ? 1n : 1, k = S.length;
  const ref = big ? indiceGen(S, n, C, z) : indiceLab(S, n, Ct);
  const chk = (nome, v, r = ref) => { cont[nome] = (cont[nome] || 0) + 1; if (v !== r) falhas.push(`${nome} n=${n} S=${S} ref=${r} deu=${v}`); };
  if (!big) chk('combToIndex_html', combToIndex(S, n));
  if (k === 2) chk('F1_aresta', eAresta(S[0], S[1], n, big));
  chk('F2a_corrente', corrente(S, n, C, z));
  chk('F2a_telescopada', telescopada(S, n, C, u));
  chk('F2d_colex_espelho', C(n, k) - u - colex(espelho(S, n), C, z));
  if (k <= 14) chk('F2b_moebius_subconjuntos', moebiusSubconjuntos(S, n, C, u));
  chk('F2b_moebius_agrupada', moebiusAgrupada(S, n, C, u));
  if (k >= 2) {
    const E = arestasDe(S, rnd);
    chk('F2a_so_arestas', soArestas(E, n, C, z));
    chk('F2a_graus_descida', grausDescida(E, n, C, u));
    const Sf = S.slice(1); chk('F2c_frente', frente(big ? indiceGen(Sf, n, C, z) : indiceLab(Sf, n, Ct), S[0], n, k - 1, C));
    const Sm = S.slice(0, -1); chk('F2d_colex_fim', colex(Sm, C, z) + C(S[k - 1] - 1, k), colex(S, C, z));
  }
}

if (modo === 'exaustivo') {
  const NMAX = +A1, rnd = mulberry(1), cont = {}, falhas = []; let tot = 0;
  for (let n = 1; n <= NMAX; n++) {
    const C = tabela(n + 2, false), Ct = Array.from({ length: n + 2 }, (_, a) => Array.from({ length: n + 2 }, (_, b) => C(a, b)));
    for (let k = 1; k <= n; k++) {
      let esperado = 0;
      for (const S of kconj(n, k)) {
        conferir(S, n, C, false, rnd, Ct, cont, falhas); tot++;
        if (n === 2 * k) { cont.complemento_n2k = (cont.complemento_n2k || 0) + 1; const Sc = []; for (let v = 1; v <= n; v++) if (!S.includes(v)) Sc.push(v); if (indiceLab(Sc, n, Ct) !== C(n, k) - 1 - indiceLab(S, n, Ct)) falhas.push(`complemento n=${n} S=${S}`); }
        cont.posicao_lex = (cont.posicao_lex || 0) + 1; if (indiceLab(S, n, Ct) !== esperado) falhas.push(`posicao n=${n} S=${S}`); esperado++;
      }
      if (k >= 2 && k < n) { cont.offset_global = (cont.offset_global || 0) + 1; if (offset(n, k + 1, C, 0) !== offset(n, k, C, 0) + C(n, k)) falhas.push(`offset n=${n} k=${k}`); }
    }
  }
  console.log(`exaustivo n=1..${NMAX}: ${tot} k-conjuntos (todos os k)`);
  for (const [k, v] of Object.entries(cont)) console.log(`  ${k}: ${v} conferencias`);
  console.log(`  falhas: ${falhas.length}`); falhas.slice(0, 10).forEach(f => console.log('   ', f));
} else if (modo === 'amostra') {
  const NMAX = +A1, Q = +A2, sem = +A3 || 7, rnd = mulberry(sem), cont = {}, falhas = [];
  for (let n = 15; n <= NMAX; n++) {
    const C = tabela(n + 2, true);
    for (let q = 0; q < Q; q++) {
      const k = 1 + Math.floor(rnd() * n), P = Array.from({ length: n }, (_, i) => i + 1);
      for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [P[i], P[j]] = [P[j], P[i]]; }
      conferir(P.slice(0, k).sort((a, b) => a - b), n, C, true, rnd, null, cont, falhas);
    }
  }
  console.log(`amostra BigInt n=15..${NMAX}, ${Q} k-conjuntos por n (k sorteado), semente ${sem}`);
  for (const [k, v] of Object.entries(cont)) console.log(`  ${k}: ${v} conferencias`);
  console.log(`  falhas: ${falhas.length}`); falhas.slice(0, 10).forEach(f => console.log('   ', f));
} else if (modo === 'grau') {
  // menor ordem t tal que idx(S) = soma de pesos sobre os t-subconjuntos de S (inversao de Moebius truncada);
  // teste: y no espaco das colunas da matriz de inclusao (k-conjuntos x t-conjuntos), rank mod dois primos
  const NMAX = +A1, LIM = +A2 || 1800, primos = [1000003, 998244353];
  console.log(`n k | menor t (primo ${primos[0]}, primo ${primos[1]}) | min(k,n-k)   [so casos com C(n,k) <= ${LIM}]`);
  for (let n = 2; n <= NMAX; n++) {
    const C = tabela(n + 2, false), Ct = Array.from({ length: n + 2 }, (_, a) => Array.from({ length: n + 2 }, (_, b) => C(a, b)));
    for (let k = 1; k <= n - 1; k++) {
      if (C(n, k) > LIM) continue;
      const linhas = [...kconj(n, k)], y = linhas.map(S => indiceLab(S, n, Ct));
      const res = primos.map(p => { for (let t = 0; t <= k; t++) if (cabe(linhas, y, n, t, p)) return t; return -1; });
      console.log(`${n} ${k} | ${res.join(', ')} | ${Math.min(k, n - k)}`);
    }
  }
} else if (modo === 'testemunha') {
  // diferenca cruzada de ordem k sobre k pares disjuntos {x_j, y_j}:
  // D = sum_{eps} (-1)^{#y escolhidos} idx(S_eps). Anula toda funcao que e soma sobre (k-1)-subconjuntos.
  for (const [n, k, pares] of [[6, 3, [[1, 4], [2, 5], [3, 6]]], [6, 3, [[1, 6], [2, 5], [3, 4]]], [8, 4, [[1, 8], [2, 7], [3, 6], [4, 5]]], [8, 4, [[1, 5], [2, 6], [3, 7], [4, 8]]], [6, 3, [[1, 2], [3, 4], [5, 6]]]]) {
    const C = tabela(n + 2, false), Ct = Array.from({ length: n + 2 }, (_, a) => Array.from({ length: n + 2 }, (_, b) => C(a, b)));
    let D = 0; const det = [];
    for (let m = 0; m < (1 << k); m++) {
      const S = pares.map((p, j) => p[(m >> j) & 1]).sort((a, b) => a - b), s = (popc(m) % 2) ? -1 : 1, v = indiceLab(S, n, Ct);
      D += s * v; det.push(`${s > 0 ? '+' : '-'}${v}{${S.join('')}}`);
    }
    console.log(`n=${n} k=${k} pares=${JSON.stringify(pares)} D=${D} :: ${det.join(' ')}`);
  }
}

if (modo === 'testemunha2') {
  // familia geral: F = {1..k-3}, pares (k-2,k+1), (k-1,k+2), (k,k+3); previsto D = -(N^2 - 5N + 2)/2, N = n-k-1
  const NMAX = +A1; let casos = 0, ruins = 0, zeros = 0;
  for (let n = 6; n <= NMAX; n++) {
    const C = tabela(n + 2, true);
    for (let k = 3; k <= n - 3; k++) {
      const F = Array.from({ length: k - 3 }, (_, i) => i + 1), pares = [[k - 2, k + 1], [k - 1, k + 2], [k, k + 3]];
      let D = 0n;
      for (let m = 0; m < 8; m++) { const S = [...F, ...pares.map((p, j) => p[(m >> j) & 1])].sort((a, b) => a - b); const v = indiceGen(S, n, C, 0n); D += (popc(m) % 2) ? -v : v; }
      const N = BigInt(n - k - 1), prev = -(N * N - 5n * N + 2n) / 2n;
      casos++; if (D !== prev) ruins++; if (D === 0n) zeros++;
    }
  }
  console.log(`testemunha2 n=6..${NMAX}, 3<=k<=n-3: ${casos} casos, D diferente do previsto: ${ruins}, D = 0: ${zeros}`);
}

function cabe(linhas, y, n, t, p) {
  if (t === 0) return y.every(v => v === y[0]);
  const cols = [...kconj(n, t)].map(T => T.join(',')), id = new Map(cols.map((c, i) => [c, i])), Cn = cols.length, R = linhas.length;
  const M = linhas.map((S, r) => { const row = new Array(Cn + 1).fill(0); for (const T of subs(S, t)) row[id.get(T.join(','))] = 1; row[Cn] = y[r] % p; return row; });
  const P = BigInt(p), mul = (a, b) => Number((BigInt(a) * BigInt(b)) % P);
  const inv = a => { let r = 1n, b = BigInt(a), e = P - 2n; while (e) { if (e & 1n) r = r * b % P; b = b * b % P; e >>= 1n; } return Number(r); };
  let rank = 0;
  for (let c = 0; c < Cn && rank < R; c++) {
    let piv = -1; for (let r = rank; r < R; r++) if (M[r][c]) { piv = r; break; }
    if (piv < 0) continue;
    [M[rank], M[piv]] = [M[piv], M[rank]];
    const iv = inv(M[rank][c]); for (let j = c; j <= Cn; j++) M[rank][j] = mul(M[rank][j], iv);
    for (let r = 0; r < R; r++) if (r !== rank && M[r][c]) { const f = M[r][c]; for (let j = c; j <= Cn; j++) if (M[rank][j]) M[r][j] = (M[r][j] - mul(f, M[rank][j]) + p) % p; }
    rank++;
  }
  for (let r = rank; r < R; r++) if (M[r][Cn]) return false;
  return true;
}
