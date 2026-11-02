// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.descida-tempo
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Continuação de descida-dois-lados.js (ordem do Guilherme, 2026-11-02: "pode fazer"): medir TEMPO, não só nós, e em
// grafos maiores que 30 vértices, para saber se a vitória da descida nos densos (relatório §25) é de verdade.
// Mesmas regras R3 e R4 com limite pelas cores (o lado contrário), agora com bitsets de qualquer tamanho:
//   R3  ramifica no vértice com MAIS ausentes: "tira u" primeiro, depois "fica u"
//   R4  ramifica no vértice com MENOS ausentes (> 0): "fica u" primeiro, depois "tira u"
//   as duas com reduções P1/P2 em cadeia (vértice com uma só ausente {u,w} ⇒ tira w)
// Compara com a mesma ramificação MCQ de dobra-local.js. Teto de tempo por método.
// Uso: node descida-tempo.js [teto_ms, padrão 30000]
const TETO = +(process.argv[2] || 30000);
const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
const agora = () => Number(process.hrtime.bigint()) / 1e6;
class Estourou extends Error {}
function aleatorio(n, p, semente) { // idêntico ao de dobra-local.js
  let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const nw = Math.ceil(n / 32), adj = [...Array(n)].map(() => new Uint32Array(nw));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i][j >>> 5] |= 1 << (j & 31); adj[j][i >>> 5] |= 1 << (i & 31); }
  return { n, nw, adj };
}
const liga = (g, u, v) => (g.adj[u][v >>> 5] >>> (v & 31)) & 1;
const popB = P => { let c = 0; for (let i = 0; i < P.length; i++) c += pop(P[i]); return c; };
const cheio = g => { const C = new Uint32Array(g.nw); for (let v = 0; v < g.n; v++) C[v >>> 5] |= 1 << (v & 31); return C; };
function ramificacao(g) { // idêntica à de dobra-local.js
  const { nw, adj } = g, t0 = agora(); let best = 0, nos = 0;
  const vazio = P => P.every(x => x === 0);
  const expande = (tam, P) => {
    if ((++nos & 0x3FF) === 0 && agora() - t0 > TETO) throw new Estourou();
    if (vazio(P)) { if (tam > best) best = tam; return; }
    const ordem = [], cor = [], U = P.slice(); let c = 0;
    while (!vazio(U)) {
      c++; const Q = U.slice();
      for (let i = 0; i < nw; i++) while (Q[i]) { const b = Q[i] & -Q[i], v = i * 32 + 31 - Math.clz32(b); Q[i] &= ~b; U[i] &= ~b; for (let j = 0; j < nw; j++) Q[j] &= ~adj[v][j]; ordem.push(v); cor.push(c); }
    }
    for (let i = ordem.length - 1; i >= 0; i--) {
      if (tam + cor[i] <= best) return;
      const v = ordem[i], N = new Uint32Array(nw); for (let j = 0; j < nw; j++) N[j] = P[j] & adj[v][j];
      expande(tam + 1, N); P[v >>> 5] &= ~(1 << (v & 31));
    }
  };
  try { expande(0, cheio(g)); return { w: best, nos }; } catch (e) { if (e instanceof Estourou) return { w: null, nos }; throw e; }
}
function descida(g, regra) {
  const { nw, adj } = g, t0 = agora(); let best = 0, nos = 0;
  const A = new Uint32Array(nw);
  const ausentes = (S, u) => { for (let j = 0; j < nw; j++) A[j] = S[j] & ~adj[u][j]; A[u >>> 5] &= ~(1 << (u & 31)); return A; };
  const coresPassa = (S, lim) => { // cores gulosas de G[S]; para assim que passa de lim
    const U = S.slice(); let c = 0;
    for (let i0 = 0; i0 < nw; i0++) while (U[i0]) {
      if (++c > lim) return c;
      const Q = U.slice();
      for (let i = i0; i < nw; i++) while (Q[i]) { const b = Q[i] & -Q[i], v = i * 32 + 31 - Math.clz32(b); Q[i] &= ~b; U[i] &= ~b; const a = adj[v]; for (let j = i; j < nw; j++) Q[j] &= ~a[j]; }
    }
    return c;
  };
  const desce = S => {
    if ((++nos & 0xFF) === 0 && agora() - t0 > TETO) throw new Estourou();
    let mudou = true; // P2 em cadeia
    while (mudou) {
      mudou = false;
      for (let i = 0; i < nw; i++) { let x = S[i]; while (x) { const b = x & -x; x ^= b; const u = i * 32 + 31 - Math.clz32(b); if (!(S[i] & b)) continue;
        const a = ausentes(S, u); let m = 0, w = -1; for (let j = 0; j < nw && m < 2; j++) if (a[j]) { m += pop(a[j]); w = j * 32 + 31 - Math.clz32(a[j] & -a[j]); }
        if (m === 1) { S[w >>> 5] &= ~(1 << (w & 31)); mudou = true; } } }
    }
    const s = popB(S); if (s <= best) return;
    let u = -1, mu = regra === 4 ? 1e9 : -1;
    for (let i = 0; i < nw; i++) { let x = S[i]; while (x) { const b = x & -x; x ^= b; const v = i * 32 + 31 - Math.clz32(b); const m = popB(ausentes(S, v)); if (m === 0) continue; if (regra === 4 ? m < mu : m > mu) { mu = m; u = v; } } }
    if (u < 0) { best = s; return; } // S é clique
    if (coresPassa(S, best) <= best) return;
    const au = ausentes(S, u).slice();
    const tira = S.slice(); tira[u >>> 5] &= ~(1 << (u & 31));
    const fica = S.slice(); for (let j = 0; j < nw; j++) fica[j] &= ~au[j];
    if (regra === 4) { desce(fica); desce(tira); } else { desce(tira); desce(fica); }
  };
  try { desce(cheio(g)); return { w: best, nos }; } catch (e) { if (e instanceof Estourou) return { w: null, nos }; throw e; }
}
function mm(n) { const nw = Math.ceil(n / 32), adj = [...Array(n)].map(() => new Uint32Array(nw)); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && Math.floor(i / 3) !== Math.floor(j / 3)) adj[i][j >>> 5] |= 1 << (j & 31); return { n, nw, adj }; }
function plantado(n, p, k, semente) { const g = aleatorio(n, p, semente); for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) if (i !== j) { const a = i * 3, b = j * 3; g.adj[a][b >>> 5] |= 1 << (b & 31); } return g; }
let falhou = false;
for (const [n, q] of [[40, 90], [70, 45]]) {
  const lista = [...Array(q).keys()].map(s => aleatorio(n, [0.3, 0.6, 0.8][s % 3], s * 104729 + n));
  const ok = lista.every(g => { const r = ramificacao(g).w; return descida(g, 3).w === r && descida(g, 4).w === r; });
  if (!ok) falhou = true;
  console.log(`${q} grafos de ${n} vértices (densidades 0.3, 0.6, 0.8): R3 e R4 = ramificação → ${ok ? "sim" : "NÃO"}`);
}
const casos = [];
for (const n of [50, 100, 200]) for (const p of [0.5, 0.7, 0.9, 0.95]) casos.push([`G(${n}, ${p})`, aleatorio(n, p, 12345 + n)]);
casos.push(["G(100,0.5)+K20", plantado(100, 0.5, 20, 4242)], ["G(200,0.5)+K30", plantado(200, 0.5, 30, 4242)], ["Moon–Moser 60", mm(60)], ["Moon–Moser 90", mm(90)]);
console.log(`\nteto = ${TETO} ms por método; cada célula = ms (nós)`);
console.log("grafo           | ω   | ramificação MCQ        | descida R3 + cores     | descida R4 + cores     | mais rápido");
for (const [nome, g] of casos) {
  const cel = [], ts = [], ws = [];
  for (const f of [() => ramificacao(g), () => descida(g, 3), () => descida(g, 4)]) { const t = agora(), r = f(), ms = agora() - t; ws.push(r.w); ts.push(r.w === null ? Infinity : ms); cel.push(`${r.w === null ? "estourou" : ms.toFixed(1)} (${r.nos})`); }
  const certos = ws.filter(x => x !== null), ok = certos.every(x => x === certos[0]); if (!ok) falhou = true;
  const nomes = ["ramificação", "R3", "R4"], i = ts.indexOf(Math.min(...ts));
  console.log(`${nome.padEnd(15)} | ${String(certos[0] ?? "?").padStart(3)} | ${cel.map(x => x.padEnd(22)).join(" | ")} | ${ts[i] === Infinity ? "-" : nomes[i]}${ok ? "" : "  RESPOSTAS DIFERENTES"}`);
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU");
process.exit(falhou ? 1 : 0);
