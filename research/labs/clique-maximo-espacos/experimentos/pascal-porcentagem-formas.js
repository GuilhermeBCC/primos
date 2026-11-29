// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.pascal-porcentagem-formas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-29
// atualizado_em: 2026-11-29

// Todas as formas levantadas de montar a linha da aresta depois de UMA passada pelos pares.
// Pedido do Guilherme (2026-11-29): "levante todas as formas de fazer isso, depois teste uma por uma, para resolver o erro".
//
// Uso: node pascal-porcentagem-formas.js [ns=7,10,15,20,25] [ps=0.3,0.5,0.8] [grafos=100] [seed=1] [D=12]
//
// A passada e a de pascal-porcentagem-uma-passada.js: cada par {x,y} lido uma vez. Ela junta, por aresta e:
//   m   = vizinhos comuns;   d = nao-arestas distantes (dentro dos vizinhos comuns);
//   cnt = quantas distantes encostam em cada vertice;  lista = as proprias distantes (so F8-F11 usam).
// Pergunta por aresta: L[j] = quantos j-subconjuntos S dos m vizinhos comuns nao tem par distante dentro.
// Com X = numero de pares distantes dentro de um S sorteado entre os C(m,j):
//   q2 = j(j-1)/(m(m-1)),  q3 = q2 (j-2)/(m-2),  q4 = q3 (j-3)/(m-3)
//   E[X] = d q2;   E[X(X-1)] = 2 (s q3 + t q4),   s = soma_v C(cnt_v,2),  t = C(d,2) - s.
// As formas (todas devolvem C(m,j) * P(X=0) estimado, preso em [0, C(m,j)]):
//   F1  R3: pares independentes                    (1 - q2)^d
//   F2  Bonferroni, 1a ordem (cota de baixo)       1 - d q2
//   F3  Bonferroni, 2a ordem (cota de cima) = R5   1 - d q2 + s q3 + t q4
//   F4  R5m: menor entre F1 e F3
//   F5  Poisson                                    exp(-d q2)
//   F6  cumulantes ate a 2a ordem                  exp(-k1 + k2/2), k1 = E[X], k2 = E[X(X-1)] - E[X]^2
//   F7  F6 presa entre F2 e F3 (as duas cotas de Bonferroni valem sempre)
//   F8  niveis baixos exatos + F7 acima: j<=2 e Bonferroni 1a ordem (exato); j=3 e
//       C(m,3) - d(m-2) + s - tri, tri = triangulos de distantes (exato); j>=4 usa F7
//   F9  modelo de configuracao: S com soma de graus D_S tem em media D_S(D_S-1)/(2(2d-1)) distantes dentro;
//       L[j] = soma_S exp(-isso), por programacao dinamica em (tamanho, soma de graus)
//   F10 exato (inclusao-exclusao da R4) quando d <= D, senao F1
//   F11 exato quando d <= D, senao F8
//   F12 niveis j<=4 exatos (j=4 por pascal-porcentagem-nivel4.js); j>=5: F7 limitada por j L[j] <= (m-j+1) L[j-1]
//   F13 como F12, mas F7 de j>=5 multiplicada pela razao exato/F7 medida no nivel 4 da propria aresta
//   F14 exato quando d <= D, senao F12;  F15 exato quando d <= D, senao F13
//   F16 F13 + topo exato (pascal-porcentagem-topo.js): acima do topo T tudo 0, L[T] exato, e os niveis 5..T-1
//       presos entre a cadeia de baixo (vinda do nivel 4) e a de cima (vinda do topo: L[j-1] >= j L[j] / (m-j+1),
//       e L[j] >= C(T,j), os subconjuntos de um clique do topo)
//   F17 exato quando d <= D, senao F16
//   F18 linha inteira exata (pascal-porcentagem-meio.js): I(H;x) por componentes e ramificacao, todos os niveis
// LISTA: o exato de referencia (gerar cada clique uma vez), com seus passos contados, para comparar custo.
// Passo = 1 consulta de adjacencia ou 1 conta. Base = a passada; cada forma soma o custo da sua leitura final.
// Exato de referencia: gerar cada clique uma vez (crescer).

const ns = (process.argv[2] ?? '7,10,15,20,25').split(',').map(Number);
const ps = (process.argv[3] ?? '0.3,0.5,0.8').split(',').map(Number);
const G = +(process.argv[4] ?? 100);
const seed = +(process.argv[5] ?? 1);
const DMAX = +(process.argv[6] ?? 12);
const FORMAS = ['F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12', 'F13', 'F14', 'F15', 'F16', 'F17', 'F18'];
const { linhaExata } = require('./pascal-porcentagem-meio.js');
const { topo } = require('./pascal-porcentagem-topo.js');
const { nivel4 } = require('./pascal-porcentagem-nivel4.js');
const NOME = {
  F1: 'R3 (independentes)', F2: 'Bonferroni 1a', F3: 'Bonferroni 2a (R5)', F4: 'R5m (menor F1,F3)', F5: 'Poisson',
  F6: 'cumulantes 2a', F7: 'F6 entre cotas', F8: 'baixos exatos + F7', F9: 'modelo de configuracao',
  F10: `exato se d<=${DMAX}, senao F1`, F11: `exato se d<=${DMAX}, senao F8`,
  F12: 'nivel 4 exato + cadeia', F13: 'F12 calibrada no nivel 4',
  F14: `exato se d<=${DMAX}, senao F12`, F15: `exato se d<=${DMAX}, senao F13`,
  F16: 'F13 + topo exato', F17: `exato se d<=${DMAX}, senao F16`, F18: 'linha inteira exata',
};

function rng(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const C = (a, b) => { if (b < 0 || a < 0 || b > a) return 0; let r = 1; for (let i = 0; i < b; i++) r = r * (a - i) / (i + 1); return r; };
function randomGraph(n, p, rand) {
  const A = Array.from({ length: n }, () => Array(n).fill(false));
  for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) if (rand() < p) A[i][k] = A[k][i] = true;
  return A;
}
let passosLista = 0;
function exato(A) {
  const n = A.length, c = Array(n + 1).fill(0); c[0] = 1;
  const rec = (cand, k) => {
    for (let i = 0; i < cand.length; i++) {
      c[k + 1]++; passosLista++; // visitar o clique tambem conta (pedido do revisor do §13)
      const v = cand[i], novo = [];
      for (let q = i + 1; q < cand.length; q++) { passosLista++; if (A[v][cand[q]]) novo.push(cand[q]); }
      rec(novo, k + 1);
    }
  };
  rec([...Array(n).keys()], 0);
  return c;
}

// ---- a passada (cada par lido uma vez) ----
function passada(A) {
  const n = A.length, M = n - 2, id = (a, b) => a < b ? a * n + b : b * n + a;
  const E = new Map(); let passos = 0;
  for (let u = 0; u < n; u++) for (let w = u + 1; w < n; w++) if (A[u][w]) E.set(id(u, w), { fora: new Set(), d: 0, cnt: new Map(), lista: [] });
  for (let x = 0; x < n; x++) for (let y = x + 1; y < n; y++) {
    passos++;
    if (A[x][y]) continue;
    for (let w = 0; w < n; w++) {
      if (w === x || w === y) continue;
      passos += 2;
      if (A[x][w]) { E.get(id(x, w)).fora.add(y); passos++; }
      if (A[y][w]) { E.get(id(y, w)).fora.add(x); passos++; }
    }
    const N = [];
    for (let v = 0; v < n; v++) { if (v === x || v === y) continue; passos += 2; if (A[x][v] && A[y][v]) N.push(v); }
    for (let i = 0; i < N.length; i++) for (let k = i + 1; k < N.length; k++) {
      passos++;
      if (!A[N[i]][N[k]]) continue;
      const e = E.get(id(N[i], N[k]));
      e.d++; e.cnt.set(x, (e.cnt.get(x) || 0) + 1); e.cnt.set(y, (e.cnt.get(y) || 0) + 1); e.lista.push([x, y]);
      passos += 4;
    }
  }
  for (const e of E.values()) e.m = M - e.fora.size;
  return { E, passos, M };
}

// ---- leitura final de uma aresta, para cada forma ----
function linhas(e, M) {
  const { m, d, cnt, lista } = e;
  let s = 0; for (const v of cnt.values()) s += v * (v - 1) / 2;
  const t = d * (d - 1) / 2 - s;
  const custo = {}; for (const f of FORMAS) custo[f] = 0;
  const L = {}; for (const f of FORMAS) L[f] = Array(M + 1).fill(0);
  const prende = (x, cm) => Math.min(cm, Math.max(0, x));
  // triangulos de distantes (F8, F11)
  let tri = 0;
  if (d >= 3) {
    const tem = new Set(lista.map(([a, b]) => a < b ? `${a},${b}` : `${b},${a}`));
    const k = (a, b) => a < b ? `${a},${b}` : `${b},${a}`;
    const viz = new Map();
    for (const [a, b] of lista) { (viz.get(a) || viz.set(a, []).get(a)).push(b); (viz.get(b) || viz.set(b, []).get(b)).push(a); }
    for (const [a, b] of lista) for (const c of viz.get(a)) if (c !== b && tem.has(k(b, c))) tri++;
    tri /= 3;
    custo.F8 += 2 * d * m; custo.F11 += 2 * d * m;
  }
  // F9: programacao dinamica em (tamanho, soma de graus)
  let F9 = null;
  if (d > 0) {
    const D = 2 * d, graus = [...cnt.values()]; while (graus.length < m) graus.push(0);
    let f = Array.from({ length: m + 1 }, () => new Float64Array(D + 1)); f[0][0] = 1;
    for (const g of graus) {
      for (let j = m - 1; j >= 0; j--) for (let q = D - g; q >= 0; q--) if (f[j][q]) f[j + 1][q + g] += f[j][q];
      custo.F9 += m * (D + 1);
    }
    F9 = Array(M + 1).fill(0);
    for (let j = 0; j <= m; j++) for (let q = 0; q <= D; q++) if (f[j][q]) F9[j] += f[j][q] * Math.exp(-q * (q - 1) / (2 * (D - 1)));
  }
  // exato por inclusao-exclusao quando d <= DMAX
  let EX = null;
  if (d <= DMAX) {
    const idx = new Map(); for (const [a, b] of lista) { if (!idx.has(a)) idx.set(a, idx.size); if (!idx.has(b)) idx.set(b, idx.size); }
    const mask = lista.map(([a, b]) => (1 << idx.get(a)) | (1 << idx.get(b)));
    EX = Array(M + 1).fill(0);
    for (let T = 0; T < 1 << d; T++) {
      let u = 0, bits = 0; for (let i = 0; i < d; i++) if (T >> i & 1) { u |= mask[i]; bits++; }
      let k = 0; for (let x = u; x; x &= x - 1) k++;
      const sg = bits % 2 ? -1 : 1;
      for (let j = k; j <= m; j++) EX[j] += sg * C(m - k, j - k);
    }
    custo.F10 += (2 ** d) * (m + 1); custo.F11 += (2 ** d) * (m + 1);
  }
  for (let j = 0; j <= M; j++) {
    const cm = C(m, j);
    if (cm === 0) continue;
    const q2 = m > 1 ? j * (j - 1) / (m * (m - 1)) : 0;
    const q3 = m > 2 ? q2 * (j - 2) / (m - 2) : 0;
    const q4 = m > 3 ? q3 * (j - 3) / (m - 3) : 0;
    const k1 = d * q2, fat2 = 2 * (s * q3 + t * q4), k2 = fat2 - k1 * k1;
    const f1 = cm * (1 - q2) ** d, f2 = cm * (1 - k1), f3 = cm * (1 - k1 + fat2 / 2);
    const f5 = cm * Math.exp(-k1), f6 = cm * Math.min(1, Math.exp(-k1 + k2 / 2));
    const f7 = Math.min(prende(f3, cm), Math.max(prende(f2, cm), prende(f6, cm)));
    let f8 = f7;
    if (j <= 2) f8 = cm * (1 - k1); else if (j === 3) f8 = cm - d * (m - 2) + s - tri;
    L.F1[j] = prende(f1, cm); L.F2[j] = prende(f2, cm); L.F3[j] = prende(f3, cm);
    L.F4[j] = Math.min(L.F1[j], L.F3[j]); L.F5[j] = prende(f5, cm); L.F6[j] = prende(f6, cm); L.F7[j] = f7;
    L.F8[j] = prende(f8, cm); L.F9[j] = F9 ? prende(F9[j], cm) : cm;
    L.F10[j] = EX ? EX[j] : L.F1[j]; L.F11[j] = EX ? EX[j] : L.F8[j];
    for (const f of FORMAS) custo[f] += 6;
  }
  // F12-F15: nivel 4 exato (pascal-porcentagem-nivel4.js); acima dele, F7 limitada pela cadeia
  // j L[j] <= (m-j+1) L[j-1] (cada j-clique tem j sub-cliques de tamanho j-1; cada uma cresce no maximo m-j+1 vezes)
  const n4 = nivel4(m, lista);
  for (const f of ['F12', 'F13', 'F14', 'F15']) custo[f] += n4.passos + 2 * d * m;
  for (const f of ['F12', 'F13']) { for (let j = 0; j <= Math.min(3, M); j++) L[f][j] = L.F8[j]; if (M >= 4) L[f][4] = Math.max(0, n4.L4); }
  // se F7[4] = 0 a razao fica 1 (sem calibracao); quantas arestas caem nisso nao foi contado
  const r = L.F7[4] > 0 ? (M >= 4 ? L.F12[4] / L.F7[4] : 1) : 1;
  for (let j = 5; j <= M; j++) {
    const teto = j <= m ? (m - j + 1) / j : 0;
    L.F12[j] = Math.min(L.F7[j], L.F12[j - 1] * teto);
    L.F13[j] = Math.min(C(m, j), L.F7[j] * r, L.F13[j - 1] * teto);
  }
  for (let j = 0; j <= M; j++) { L.F14[j] = EX ? EX[j] : L.F12[j]; L.F15[j] = EX ? EX[j] : L.F13[j]; }
  if (EX) { custo.F14 += (2 ** d) * (m + 1); custo.F15 += (2 ** d) * (m + 1); }
  // F16-F17: topo exato
  const tp = topo(m, lista), T = tp.topo;
  custo.F16 += custo.F13 + tp.passos; custo.F17 += custo.F13 + tp.passos;
  const piso = Array(M + 1).fill(0);
  if (T <= M) { piso[T] = tp.quantos; for (let j = T; j >= 1; j--) piso[j - 1] = Math.max(piso[j - 1], C(T, j - 1), piso[j] * j / (m - j + 1)); }
  for (let j = 0; j <= M; j++) {
    let v;
    if (j > T) v = 0; else if (j === T) v = tp.quantos; else if (j <= 4) v = L.F13[j]; else v = Math.max(piso[j], L.F13[j]);
    L.F16[j] = v;
  }
  for (let j = 0; j <= M; j++) L.F17[j] = EX ? EX[j] : L.F16[j];
  if (EX) custo.F17 += (2 ** d) * (m + 1);
  // F18: linha inteira exata
  const le = linhaExata(m, lista);
  custo.F18 += le.passos;
  for (let j = 0; j <= M; j++) L.F18[j] = le.L[j] || 0;
  return { L, custo, exata: d <= DMAX };
}

const tot = c => c.reduce((s, x) => s + x, 0);
const omega = c => { let k = c.length - 1; while (k > 0 && c[k] < 0.5) k--; return k; };
const pct = x => (100 * x).toFixed(1) + '%';
const fmt = x => x >= 1e6 ? x.toExponential(2) : Math.round(x).toString();

console.log(`Formas de montar a linha da aresta depois de uma passada: ${G} grafos G(n,p) por linha, seed=${seed}, D=${DMAX}`);
console.log('erro = |total - exato| / exato (media e maximo); omega certo = maior k com valor >= 0.5 igual ao exato\n');
const resumo = {}; for (const f of FORMAS) resumo[f] = { err: 0, omega: 0, linhas: 0 };
for (const n of ns) for (const p of ps) {
  const rand = rng(seed * 1000 + n * 10 + Math.round(p * 10));
  const S = {}; for (const f of FORMAS) S[f] = { err: 0, max: 0, om: 0, passos: 0 };
  let arestas = 0, exatas = 0, lista = 0;
  for (let g = 0; g < G; g++) {
    const A = randomGraph(n, p, rand); passosLista = 0; const ex = exato(A), Et = tot(ex), w = omega(ex); lista += passosLista;
    const { E, passos, M } = passada(A);
    const c = {}; for (const f of FORMAS) { c[f] = Array(n + 1).fill(0); c[f][0] = 1; c[f][1] = n; S[f].passos += passos; }
    for (const e of E.values()) {
      const r = linhas(e, M); arestas++; if (r.exata) exatas++;
      for (const f of FORMAS) { for (let j = 0; j <= M; j++) c[f][j + 2] += r.L[f][j] / C(j + 2, 2); S[f].passos += r.custo[f]; }
    }
    for (const f of FORMAS) {
      const er = Math.abs(tot(c[f]) - Et) / Et;
      S[f].err += er; S[f].max = Math.max(S[f].max, er); if (omega(c[f]) === w) S[f].om++;
    }
  }
  console.log(`--- n=${n} p=${p}   (arestas com d<=${DMAX}: ${pct(exatas / Math.max(1, arestas))};  LISTA, gerar cada clique uma vez: ${fmt(lista / G)} passos medios)`);
  console.log('forma  nome                        erro medio  erro max   omega certo   passos medios');
  for (const f of FORMAS) {
    const s = S[f];
    console.log(`${f.padEnd(5)}  ${NOME[f].padEnd(26)}  ${pct(s.err / G).padStart(10)}  ${pct(s.max).padStart(8)}  ${pct(s.om / G).padStart(11)}  ${fmt(s.passos / G).padStart(14)}`);
    resumo[f].err += s.err / G; resumo[f].omega += s.om / G; resumo[f].linhas++;
  }
  console.log('');
}
console.log('=== Resumo: media das linhas acima ===');
console.log('forma  nome                        erro medio   omega certo');
for (const f of FORMAS) { const r = resumo[f]; console.log(`${f.padEnd(5)}  ${NOME[f].padEnd(26)}  ${pct(r.err / r.linhas).padStart(10)}  ${pct(r.omega / r.linhas).padStart(11)}`); }
