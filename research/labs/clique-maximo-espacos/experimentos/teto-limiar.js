// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.teto-limiar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Continuação da §28 (ordem do Guilherme, 2026-11-02: "pode seguir"): a busca por metades gasta quase tudo em duas
// perguntas, "existe K_ω?" e "existe K_{ω+1}?". Aqui se ataca a segunda (provar "não") com tetos mais fortes que as
// cores gulosas. Como na decisão o alvo k é conhecido, dá para usar o núcleo: num nó com tam vértices escolhidos, faltam
// r = k − tam; um vértice com menos de r − 1 vizinhos dentro do conjunto de candidatos P nunca entra, e sai (em cadeia).
//   T0  cores gulosas (MCQ)                                   — linha de base
//   T1  T0 + núcleo com alvo
//   T2  cores DSATUR (escolhe o vértice com mais cores vizinhas) + núcleo
//   T3  cores gulosas com recoloração (MCS: vértice que passaria do limite tenta trocar de classe) + núcleo
// Mede nós e ms de D(ω+1) (o "não" caro) e de D(ω), e confere as respostas contra a ramificação.
// Uso: node teto-limiar.js [teto_ms, padrão 60000]
const TETO = +(process.argv[2] || 60000);
const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
const agora = () => Number(process.hrtime.bigint()) / 1e6;
class Achou extends Error {}
class Estourou extends Error {}
function aleatorio(n, p, semente) {
  let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const nw = Math.ceil(n / 32), adj = [...Array(n)].map(() => new Uint32Array(nw));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i][j >>> 5] |= 1 << (j & 31); adj[j][i >>> 5] |= 1 << (i & 31); }
  return { n, nw, adj };
}
function mm(n) { const nw = Math.ceil(n / 32), adj = [...Array(n)].map(() => new Uint32Array(nw)); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && Math.floor(i / 3) !== Math.floor(j / 3)) adj[i][j >>> 5] |= 1 << (j & 31); return { n, nw, adj }; }
function plantado(n, p, k, semente) { const g = aleatorio(n, p, semente); for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) if (i !== j) { const a = i * 3, b = j * 3; g.adj[a][b >>> 5] |= 1 << (b & 31); } return g; }
const cheio = g => { const C = new Uint32Array(g.nw); for (let v = 0; v < g.n; v++) C[v >>> 5] |= 1 << (v & 31); return C; };
const popB = P => { let c = 0; for (let i = 0; i < P.length; i++) c += pop(P[i]); return c; };
const lista = P => { const o = []; for (let i = 0; i < P.length; i++) { let x = P[i]; while (x) { const b = x & -x; x ^= b; o.push(i * 32 + 31 - Math.clz32(b)); } } return o; };
const tem = (P, v) => (P[v >>> 5] >>> (v & 31)) & 1;
const grauEm = (g, v, P) => { let d = 0; const a = g.adj[v]; for (let j = 0; j < g.nw; j++) d += pop(a[j] & P[j]); return d; };
// colorações: devolvem [ordem, cor] com cor crescente
function guloso(g, P) {
  const { nw, adj } = g, ordem = [], cor = [], U = P.slice(); let c = 0;
  while (popB(U)) { c++; const Q = U.slice(); for (let i = 0; i < nw; i++) while (Q[i]) { const b = Q[i] & -Q[i], v = i * 32 + 31 - Math.clz32(b); Q[i] &= ~b; U[i] &= ~b; for (let j = 0; j < nw; j++) Q[j] &= ~adj[v][j]; ordem.push(v); cor.push(c); } }
  return [ordem, cor];
}
function dsatur(g, P) {
  const vs = lista(P), m = vs.length, corDe = new Map(), sat = new Map(vs.map(v => [v, new Set()]));
  for (let t = 0; t < m; t++) {
    let melhor = -1, ms = -1, md = -1;
    for (const v of vs) if (!corDe.has(v)) { const s = sat.get(v).size; if (s > ms || (s === ms && grauEm(g, v, P) > md)) { ms = s; md = grauEm(g, v, P); melhor = v; } }
    let c = 1; while (sat.get(melhor).has(c)) c++;
    corDe.set(melhor, c);
    for (const u of vs) if (!corDe.has(u) && tem(g.adj[melhor], u)) sat.get(u).add(c);
  }
  const par = vs.map(v => [v, corDe.get(v)]).sort((a, b) => a[1] - b[1]);
  return [par.map(x => x[0]), par.map(x => x[1])];
}
function recolore(g, P, kmin) { // gulosa por vértice, com troca de classe para quem passaria de kmin (MCS Re-NUMBER)
  const { nw, adj } = g, classes = [];
  const vizNa = (v, C) => { let k = 0, w = -1; for (let j = 0; j < nw; j++) { const x = adj[v][j] & C[j]; if (x) { k += pop(x); w = j * 32 + 31 - Math.clz32(x & -x); if (k > 1) break; } } return [k, w]; };
  const poe = (v, C) => { C[v >>> 5] |= 1 << (v & 31); };
  for (const v of lista(P)) {
    let k = classes.findIndex(C => vizNa(v, C)[0] === 0);
    if (k < 0) { k = classes.length; classes.push(new Uint32Array(nw)); }
    if (k + 1 >= kmin && kmin > 0) { // tenta: classe i < kmin−1 com um só vizinho w; w vai para classe j > i sem vizinhos dele
      let feito = false;
      for (let i = 0; i < Math.min(kmin - 1, classes.length) && !feito; i++) {
        const [q, w] = vizNa(v, classes[i]); if (q !== 1) continue;
        for (let j = i + 1; j < Math.min(kmin - 1, classes.length); j++) if (vizNa(w, classes[j])[0] === 0) { classes[i][w >>> 5] &= ~(1 << (w & 31)); poe(w, classes[j]); poe(v, classes[i]); feito = true; break; }
      }
      if (feito) { if (k === classes.length - 1 && popB(classes[k]) === 0) classes.pop(); continue; }
    }
    poe(v, classes[k]);
  }
  const ordem = [], cor = []; classes.forEach((C, i) => { for (const v of lista(C)) { ordem.push(v); cor.push(i + 1); } });
  return [ordem, cor];
}
// D(k): existe clique com k vértices?
function decide(g, k, teto) {
  const { nw, adj } = g, t0 = agora(); let nos = 0;
  const expande = (tam, P0) => {
    if ((++nos & 0xFF) === 0 && agora() - t0 > TETO) throw new Estourou();
    if (tam >= k) throw new Achou();
    const r = k - tam, P = P0;
    if (teto !== "T0") { // núcleo com alvo
      let mudou = true; while (mudou) { mudou = false; for (const v of lista(P)) if (grauEm(g, v, P) < r - 1) { P[v >>> 5] &= ~(1 << (v & 31)); mudou = true; } }
    }
    if (popB(P) < r) return;
    const [ordem, cor] = teto === "T2" ? dsatur(g, P) : teto === "T3" ? recolore(g, P, r) : guloso(g, P);
    for (let i = ordem.length - 1; i >= 0; i--) {
      if (tam + cor[i] < k) return;
      const v = ordem[i], N = new Uint32Array(nw); for (let j = 0; j < nw; j++) N[j] = P[j] & adj[v][j];
      expande(tam + 1, N); P[v >>> 5] &= ~(1 << (v & 31));
    }
  };
  try { expande(0, cheio(g)); return { sim: false, nos }; } catch (e) { if (e instanceof Achou) return { sim: true, nos }; if (e instanceof Estourou) return { sim: null, nos }; throw e; }
}
function omega(g) { let w = 0; while (decide(g, w + 1, "T1").sim) w++; return w; } // só para os grafos pequenos
const TETOS = ["T0", "T1", "T2", "T3"];
let falhou = false;
{ let ok = true;
  for (const n of [12, 20, 30, 45]) for (let s = 0; s < 40; s++) { const g = aleatorio(n, [0.3, 0.6, 0.8, 0.95][s % 4], s * 7919 + n);
    let w = 0; while (decide(g, w + 1, "T0").sim) w++;
    for (const t of TETOS) { if (decide(g, w, t).sim !== true || decide(g, w + 1, t).sim !== false) ok = false; } }
  if (!ok) falhou = true; console.log(`160 grafos de 12 a 45 vértices: D(ω) = sim e D(ω+1) = não nos quatro tetos → ${ok ? "sim" : "NÃO"}\n`); }
const casos = [["G(100, 0.7)", aleatorio(100, 0.7, 999), 14], ["G(100, 0.9)", aleatorio(100, 0.9, 2126), 31], ["G(200, 0.5)", aleatorio(200, 0.5, 12345 + 200), 11],
  ["G(200, 0.7)", aleatorio(200, 0.7, 12345 + 200), 19], ["G(150, 0.9)", aleatorio(150, 0.9, 77), null], ["G(200,0.5)+K30", plantado(200, 0.5, 30, 4242), 30], ["Moon–Moser 90", mm(90), 30]];
console.log(`teto ${TETO} ms por pergunta; cada célula = nós (ms)`);
console.log("grafo           | ω   | pergunta | " + ["T0 cores", "T1 cores+núcleo", "T2 DSATUR+núcleo", "T3 recolore+núcleo"].map(x => x.padEnd(20)).join(" | "));
for (const [nome, g, w0] of casos) {
  let w = w0;
  if (w === null) { const t = agora(); w = 0; while (true) { const r = decide(g, w + 1, "T1"); if (r.sim !== true) break; w++; } }
  for (const k of [w + 1, w]) {
    const cel = [], res = [];
    for (const t of TETOS) { const t0 = agora(), r = decide(g, k, t); res.push(r.sim); cel.push(`${r.sim === null ? "estourou" : r.nos} (${(agora() - t0).toFixed(1)})`); }
    const certos = res.filter(x => x !== null); if (!certos.every(x => x === (k === w))) { falhou = true; cel.push("RESPOSTA ERRADA"); }
    console.log(`${nome.padEnd(15)} | ${String(w).padStart(3)} | K${String(k).padEnd(3)} ${k === w ? "sim" : "não"} | ${cel.map(x => x.padEnd(20)).join(" | ")}`);
  }
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU");
process.exit(falhou ? 1 : 0);
