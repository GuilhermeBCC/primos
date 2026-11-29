// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.pascal-porcentagem-uma-passada
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-28
// atualizado_em: 2026-11-28

// Uma passada pelos pares: cada par {x,y} e lido UMA vez.
// Pedido do Guilherme (2026-11-28): "temos que passar apenas uma vez por cada aresta" -> versao aproximada (R3).
//
// Uso: node pascal-porcentagem-uma-passada.js [ns=7,10,15,20,25] [ps=0.3,0.5,0.8] [grafos=200] [seed=1]
//
// A passada (mesmo formato da parte 1 de algoritmo-em-construcao.md):
//   para cada par {x,y} (1 passo para olhar se e aresta); se o par FALTA:
//     (a) vizinhas: para cada w, se (x,w) e aresta, o vertice y sai da linha de (x,w); idem (y,w) e x.
//         Cada aresta guarda quais vertices ja sairam (mascara), entao (u,v) e (w,v) faltando tiram v uma vez so.
//     (b) distantes: para cada aresta (u,w) com u,w vizinhos de x e de y, conta d_e += 1 e
//         cnt_e[x] += 1, cnt_e[y] += 1 (quantas nao-arestas distantes encostam em cada vertice).
//   leitura final, por aresta: m = (n-2) - (vertices que sairam), e a linha vem de m, d e cnt.
// Memoria por aresta: a linha, uma mascara de n bits e cnt (n inteiros). Nenhuma lista de subconjuntos.
//
// Linhas comparadas:
//   R3p: C(m,j) * (1 - j(j-1)/(m(m-1)))^d             (a R3, calculada pela passada; confere igual a R3)
//   R5 : C(m,j) - d C(m-2,j-2) + s C(m-3,j-3) + t C(m-4,j-4), cortada em 0
//        s = pares de nao-arestas distantes com um vertice em comum = soma_v C(cnt[v],2)
//        t = pares sem vertice em comum = C(d,2) - s
//        (inclusao-exclusao da R4 cortada na 2a ordem, como Bonferroni)
//   R5m: o menor entre R3p e R5 em cada nivel (R3p tende a sobrar, R5 a faltar; medir, nao supor)
// Exato: gera cada clique uma vez (crescer), por tamanho.
// Passo = 1 consulta de adjacencia ou 1 conta num nivel/contador. Contado por formula das iteracoes.

const ns = (process.argv[2] ?? '7,10,15,20,25').split(',').map(Number);
const ps = (process.argv[3] ?? '0.3,0.5,0.8').split(',').map(Number);
const G = +(process.argv[4] ?? 200);
const seed = +(process.argv[5] ?? 1);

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

function exato(A) { // crescer: cada clique uma vez
  const n = A.length, c = Array(n + 1).fill(0); c[0] = 1;
  const rec = (cand, k) => {
    for (let i = 0; i < cand.length; i++) {
      c[k + 1]++;
      const v = cand[i], novo = [];
      for (let q = i + 1; q < cand.length; q++) if (A[v][cand[q]]) novo.push(cand[q]);
      rec(novo, k + 1);
    }
  };
  rec([...Array(n).keys()], 0);
  return c;
}

// R3 do jeito antigo (laco por aresta), so para conferir que a passada da o mesmo numero
function r3Antiga(A) {
  const n = A.length, M = n - 2, c = Array(n + 1).fill(0); c[0] = 1; c[1] = n;
  for (let u = 0; u < n; u++) for (let w = u + 1; w < n; w++) {
    if (!A[u][w]) continue;
    const N = []; for (let v = 0; v < n; v++) if (v !== u && v !== w && A[u][v] && A[w][v]) N.push(v);
    const m = N.length; let d = 0;
    for (let i = 0; i < m; i++) for (let k = i + 1; k < m; k++) if (!A[N[i]][N[k]]) d++;
    for (let j = 0; j <= M; j++) c[j + 2] += C(m, j) * (m > 1 ? (1 - j * (j - 1) / (m * (m - 1))) ** d : 1) / C(j + 2, 2);
  }
  return c;
}

function umaPassada(A) {
  const n = A.length, M = n - 2;
  const id = (a, b) => a < b ? a * n + b : b * n + a;
  const fora = new Map(), d = new Map(), cnt = new Map();
  let passos = 0;
  for (let u = 0; u < n; u++) for (let w = u + 1; w < n; w++) if (A[u][w]) {
    const k = id(u, w); fora.set(k, new Set()); d.set(k, 0); cnt.set(k, new Map());
  }
  // a passada: cada par lido uma vez
  for (let x = 0; x < n; x++) for (let y = x + 1; y < n; y++) {
    passos++; // olhar se {x,y} e aresta
    if (A[x][y]) continue;
    // (a) vizinhas
    for (let w = 0; w < n; w++) {
      if (w === x || w === y) continue;
      passos += 2;
      if (A[x][w]) { fora.get(id(x, w)).add(y); passos++; }
      if (A[y][w]) { fora.get(id(y, w)).add(x); passos++; }
    }
    // (b) distantes: arestas dentro dos vizinhos comuns de x e y
    const N = [];
    for (let v = 0; v < n; v++) { if (v === x || v === y) continue; passos += 2; if (A[x][v] && A[y][v]) N.push(v); }
    for (let i = 0; i < N.length; i++) for (let k = i + 1; k < N.length; k++) {
      passos++;
      if (!A[N[i]][N[k]]) continue;
      const e = id(N[i], N[k]), ce = cnt.get(e);
      d.set(e, d.get(e) + 1); ce.set(x, (ce.get(x) || 0) + 1); ce.set(y, (ce.get(y) || 0) + 1); passos += 3;
    }
  }
  // leitura final por aresta
  const out = { R3p: Array(n + 1).fill(0), R5: Array(n + 1).fill(0), R5m: Array(n + 1).fill(0) };
  for (const o of Object.values(out)) { o[0] = 1; o[1] = n; }
  for (const [e, f] of fora) {
    const m = M - f.size, de = d.get(e);
    let s = 0; for (const v of cnt.get(e).values()) { s += v * (v - 1) / 2; passos++; }
    const t = de * (de - 1) / 2 - s;
    for (let j = 0; j <= M; j++) {
      const a = C(m, j) * (m > 1 ? (1 - j * (j - 1) / (m * (m - 1))) ** de : 1);
      const b = Math.max(0, C(m, j) - de * C(m - 2, j - 2) + s * C(m - 3, j - 3) + t * C(m - 4, j - 4));
      const w = C(j + 2, 2);
      out.R3p[j + 2] += a / w; out.R5[j + 2] += b / w; out.R5m[j + 2] += Math.min(a, b) / w;
      passos += 4;
    }
  }
  return { ...out, passos };
}

const tot = c => c.reduce((s, x) => s + x, 0);
const omega = (c, corte) => { let k = c.length - 1; while (k > 0 && c[k] < corte) k--; return k; };
const pct = x => (100 * x).toFixed(1).padStart(6) + '%';
const fmt = x => x >= 1e6 ? x.toExponential(2) : Math.round(x).toString();
const REG = ['R3p', 'R5', 'R5m'];

console.log(`Uma passada pelos pares: media de ${G} grafos G(n,p) por linha, seed=${seed}`);
console.log('erro = |total da regra - total exato| / total exato;  omega certo = maior k com valor >= 0.5 igual ao exato\n');
console.log('  n    p   passos(1 passada)  passos/C(n,2)  R3p=R3?   erro R3p   erro R5   erro R5m   omega R3p  omega R5  omega R5m');
for (const n of ns) for (const p of ps) {
  const rand = rng(seed * 1000 + n * 10 + Math.round(p * 10));
  const err = { R3p: 0, R5: 0, R5m: 0 }, om = { R3p: 0, R5: 0, R5m: 0 };
  let passos = 0, iguais = 0;
  for (let g = 0; g < G; g++) {
    const A = randomGraph(n, p, rand), ex = exato(A), r = umaPassada(A), r3 = r3Antiga(A);
    if (r3.every((x, i) => Math.abs(x - r.R3p[i]) < 1e-6 * Math.max(1, x))) iguais++;
    const E = tot(ex), w = omega(ex, 0.5);
    for (const k of REG) { err[k] += Math.abs(tot(r[k]) - E) / E; if (omega(r[k], 0.5) === w) om[k]++; }
    passos += r.passos;
  }
  console.log(`${String(n).padStart(3)}  ${p.toFixed(1)}  ${fmt(passos / G).padStart(17)}  ${(passos / G / C(n, 2)).toFixed(1).padStart(13)}  ${(iguais + '/' + G).padStart(7)}` +
    REG.map(k => pct(err[k] / G).padStart(10)).join('') + REG.map(k => pct(om[k] / G).padStart(10)).join(''));
}
