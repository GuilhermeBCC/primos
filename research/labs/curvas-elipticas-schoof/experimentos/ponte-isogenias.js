// research-meta
// id: research.labs.curvas-elipticas-schoof.experimentos.ponte-isogenias
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-03
// atualizado_em: 2026-12-03
// Ponte curva elíptica -> primo -> grafo. Para cada primo p (ímpar, > 3) constrói o grafo de 2-isogenias sobre F_p
// (vértices = j-invariantes em F_p; aresta j -> j' por raiz em F_p de Phi_2(j, Y), com multiplicidade ignorada),
// e mede (A) a estrutura de vulcão contra a profundidade prevista v_2(f), D = a^2 - 4p = f^2 d_K  [Kohel];
// (B) para curvas CM fixas sobre Q, a ligação entre N_p = p+1-a_p, o grau do vértice j(E mod p) e a ressonância rho(2,d).
// Uso: node ponte-isogenias.js [pMax=600]      Saída: JSON em stdout (modo --json) ou tabelas.
'use strict';

const PMAX = Number(process.argv.find(a => /^\d+$/.test(a)) || 600);
const JSON_OUT = process.argv.includes('--json');

function primos(n) {
  const s = new Uint8Array(n + 1), r = [];
  for (let i = 2; i <= n; i++) { if (!s[i]) { r.push(i); for (let j = i * i; j <= n; j += i) s[j] = 1; } }
  return r;
}
const mod = (a, p) => ((a % p) + p) % p;
function mulmod(a, b, p) { return Number((BigInt(a) * BigInt(b)) % BigInt(p)); }

// Phi_2(X,Y) avaliado em F_p (coeficientes clássicos, reduzidos mod p com BigInt).
function phi2(X, Y, p) {
  const P = BigInt(p), x = BigInt(X), y = BigInt(Y);
  const m = v => ((v % P) + P) % P;
  const v =
    x ** 3n + y ** 3n - x * x * y * y + 1488n * (x * x * y + x * y * y) - 162000n * (x * x + y * y)
    + 40773375n * x * y + 8748000000n * (x + y) - 157464000000000n;
  return Number(m(v));
}

// Para p, devolve {chi, traceOfJ[j], adj[j] = lista de j'}.
function grafoP(p) {
  const chi = new Int8Array(p);
  for (let x = 1; x < p; x++) chi[(x * x) % p] = 1;
  for (let x = 1; x < p; x++) if (chi[x] === 1) { /* resíduo */ }
  const leg = v => { v = mod(v, p); return v === 0 ? 0 : (chi[v] === 1 ? 1 : -1); };
  const traco = (A, B) => { let s = 0; for (let x = 0; x < p; x++) s += leg(mulmod(mulmod(x, x, p), x, p) + mulmod(A, x, p) + B); return -s; };
  const modelo = j => {
    if (j === 0) return [0, 1];
    if (j === 1728 % p) return [mod(-1, p), 0];
    const k = mod(1728 - j, p);
    return [mod(3 * mulmod(j, k, p), p), mod(2 * mulmod(j, mulmod(k, k, p), p), p)];
  };
  const tr = new Int32Array(p), adj = [];
  for (let j = 0; j < p; j++) {
    const [A, B] = modelo(j);
    tr[j] = traco(A, B);
    const viz = [];
    for (let y = 0; y < p; y++) if (phi2(j, y, p) === 0) viz.push(y);
    adj.push(viz);
  }
  return { tr, adj, modelo, leg, traco };
}

function componentes(p, adj) {
  const comp = new Int32Array(p).fill(-1), lista = [];
  for (let s = 0; s < p; s++) {
    if (comp[s] >= 0) continue;
    const id = lista.length, q = [s]; comp[s] = id; const vs = [];
    while (q.length) { const u = q.pop(); vs.push(u); for (const w of adj[u]) if (comp[w] < 0) { comp[w] = id; q.push(w); } }
    lista.push(vs);
  }
  return { comp, lista };
}

// Grafo simples não orientado (j~j', sem laços), descasca folhas: rodadas = profundidade do vulcão.
// Vértice com laço fica protegido (cratera de um vértice com h(O_K)=1 e 2 decomposto, onde as arestas horizontais são laços).
function descascar(vs, adj) {
  const set = new Set(vs), nb = new Map();
  for (const u of vs) nb.set(u, new Set());
  for (const u of vs) for (const w of adj[u]) if (w !== u && set.has(w)) { nb.get(u).add(w); nb.get(w).add(u); }
  const alive = new Set(vs), nivel = new Map(); let rodada = 0;
  const laco = new Set(vs.filter(u => adj[u].includes(u))); // laço (j -> j) só ocorre na superfície: protege da descasca
  for (;;) {
    const folhas = [...alive].filter(u => !laco.has(u) && [...nb.get(u)].filter(w => alive.has(w)).length <= 1);
    if (!folhas.length || (folhas.length === alive.size && !laco.size)) break;
    rodada++; for (const u of folhas) { alive.delete(u); nivel.set(u, rodada); }
  }
  return { profundidade: rodada, cratera: alive.size, nivel, nb };
}

function v2f(t, p) { // D = t^2 - 4p = f^2 d_K ; devolve v_2(f) segundo o discriminante fundamental
  let D = t * t - 4 * p; if (D === 0) return null;
  let a = -D, f2 = 1; // a > 0
  for (let q = 2; q * q <= a; q++) { while (a % (q * q) === 0) { a /= q * q; f2 *= q * q ? q : 1; } }
  const d0 = -a; // parte livre de quadrados de |D|, com sinal
  // corrige: se d0 !== 1 mod 4 o discriminante fundamental é 4*d0
  const fund = ((d0 % 4) + 4) % 4 === 1 ? d0 : 4 * d0;
  const f = Math.sqrt(D / fund); return { f, v2: f % 2 === 0 ? Math.log2(f & -f) : 0, dK: fund };
}

function parteA(primosLista) {
  const linhas = []; let ok = 0, ruim = 0, ignorados = 0; const exemplos = [];
  for (const p of primosLista) {
    const { tr, adj } = grafoP(p);
    const { lista } = componentes(p, adj);
    for (const vs of lista) {
      const t = Math.abs(tr[vs[0]]);
      const mesmaT = vs.every(u => Math.abs(tr[u]) === t);
      const toca = vs.includes(0) || vs.includes(1728 % p);
      const ord = t % p !== 0;
      if (!ord || toca || vs.length < 1) { ignorados++; continue; }
      const pr = v2f(t, p); const d = descascar(vs, adj);
      const bate = mesmaT && d.profundidade === pr.v2;
      if (bate) ok++; else { ruim++; if (exemplos.length < 8) exemplos.push({ p, t, tamanho: vs.length, mesmaT, prof_medida: d.profundidade, v2f_previsto: pr.v2 }); }
      linhas.push({ p, t, tamanho: vs.length, prof: d.profundidade, v2f: pr.v2, cratera: d.cratera });
    }
  }
  return { ok, ruim, ignorados, exemplos, total: ok + ruim, linhas };
}

// B: curvas CM fixas (modelo por j), p variando.
const CM = [
  { d: -3, j: 0 }, { d: -4, j: 1728 }, { d: -7, j: -3375 }, { d: -8, j: 8000 },
  { d: -11, j: -32768 }, { d: -19, j: -884736 }, { d: -43, j: -884736000 }, { d: 'controle(sem CM)', j: 5 },
];
const kron2 = d => (typeof d !== 'number' ? null : (d % 2 === 0 ? 0 : (((d % 8) + 8) % 8 === 1 ? 1 : -1)));

function parteB(primosLista) {
  const out = CM.map(c => ({ ...c, n: 0, par: 0, g0: 0, g1: 0, g3: 0, g2: 0, naCratera: 0, ordin: 0, noChao: 0 }));
  for (const p of primosLista) {
    const G = grafoP(p);
    const { lista, comp } = componentes(p, G.adj);
    const desc = lista.map(vs => descascar(vs, G.adj));
    for (const o of out) {
      const j = mod(o.j, p), t = G.tr[j], N = p + 1 - t;
      if (t % p === 0) continue; // supersingular fora (primos supersingulares tratados em separado)
      o.ordin++; o.n++;
      if (N % 2 === 0) o.par++;
      const deg = new Set(G.adj[j].filter(w => w !== j)).size + (G.adj[j].includes(j) ? 0 : 0);
      if (deg === 0) o.g0++; else if (deg === 1) o.g1++; else if (deg === 2) o.g2++; else o.g3++;
      const D = desc[comp[j]];
      if (!D.nivel.has(j)) o.naCratera++; else if (D.nivel.get(j) === D.profundidade) o.noChao++;
    }
  }
  return out.map(o => ({
    d: o.d, j: o.j, primos_ordinarios: o.n, freq_N_par: o.par / o.n, rho_2: (o.par / o.n) / 0.5,
    sinal_kronecker_d_sobre_2: kron2(o.d), frac_grau0: o.g0 / o.n, frac_grau1: o.g1 / o.n, frac_grau2: o.g2 / o.n, frac_grau3: o.g3 / o.n,
    frac_na_cratera: o.naCratera / o.n, frac_no_chao: o.noChao / o.n,
  }));
}

const lista = primos(PMAX).filter(p => p > 3);
const A = parteA(lista), B = parteB(lista);
if (JSON_OUT) console.log(JSON.stringify({ pMax: PMAX, nPrimos: lista.length, A: { ...A, linhas: undefined }, B }, null, 1));
else {
  console.log(`primos 5..${PMAX} (n=${lista.length})`);
  console.log(`A: componentes ordinárias testadas=${A.total}; profundidade==v2(f) em ${A.ok}; falham ${A.ruim}; ignoradas(supersing., j=0,1728)=${A.ignorados}`);
  console.log(A.exemplos);
  console.table(B);
}
