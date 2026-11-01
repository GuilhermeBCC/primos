// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.benchmark-quatro-metodos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-01
// atualizado_em: 2026-11-01
// Pedido do Guilherme (2026-11-01): "o custo por operação pode compensar? faça um benchmark com força bruta, o melhor
// algoritmo, peneira-bits e Primos-mod". Quatro métodos acham o tamanho do clique máximo no mesmo grafo:
//   força bruta  — de cima para baixo por tamanho k; cada subconjunto conferido com bits (adj[v] & T); para no 1º clique
//   primos-mod   — mesma ordem; cada subconjunto conferido com N mod P_S (N = Π primos das arestas, P_S = Π das de S)
//   peneira-bits — um bit por subconjunto; cada aresta ausente apaga com AND em palavras de 32 bits; maior popcount
//   ramificação  — ramificar e podar com limite por coloração gulosa (família MCQ de Tomita); é o melhor desta lista,
//                  NÃO um resolvedor de ponta (MoMC, LMC etc. não foram implementados)
// Cada método tem um teto de tempo; ao estourar, informa quantas operações fez e o custo por operação até ali.
// Uso: node benchmark-quatro-metodos.js [teto_ms, padrão 10000]
const TETO = +(process.argv[2] || 10000);
const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
const agora = () => Number(process.hrtime.bigint()) / 1e6;
const M = new Uint32Array(32); for (let s = 0; s < 32; s++) { let m = 0; for (let t = 0; t < 32; t++) if ((t & s) === s) m |= 1 << t; M[s] = m >>> 0; }
function* tamanhoK(n, k) { if (k === 0) return; let x = (1 << k) - 1; const lim = 1 << n; while (x < lim) { yield x; const c = x & -x, r = x + c; x = (((r ^ x) >>> 2) / c) | r; } }
function forcaBruta(n, adj) {
  const t0 = agora(); let ops = 0;
  for (let k = n; k >= 1; k--) for (const T of tamanhoK(n, k)) {
    ops++; if ((ops & 0xFFFF) === 0 && agora() - t0 > TETO) return { w: null, ops };
    let ok = true, R = T; while (R) { const b = R & -R, v = 31 - Math.clz32(b); R ^= b; if ((adj[v] & T) !== (T ^ b)) { ok = false; break; } }
    if (ok) return { w: k, ops };
  }
  return { w: 0, ops };
}
function primosMod(n, adj) {
  const P = []; for (let x = 2; P.length < n * (n - 1) / 2; x++) if (P.every(p => x % p)) P.push(x);
  const pr = []; let e = 0; for (let i = 0; i < n; i++) { pr.push([]); } for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++, e++) { pr[i][j] = BigInt(P[e]); }
  let N = 1n; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (adj[i] >> j & 1) N *= pr[i][j];
  const t0 = agora(); let ops = 0;
  for (let k = n; k >= 1; k--) for (const T of tamanhoK(n, k)) {
    ops++; if ((ops & 0xFF) === 0 && agora() - t0 > TETO) return { w: null, ops };
    const v = []; for (let x = 0; x < n; x++) if (T >> x & 1) v.push(x);
    let PS = 1n; for (let a = 0; a < v.length; a++) for (let b = a + 1; b < v.length; b++) PS *= pr[v[a]][v[b]];
    if (N % PS === 0n) return { w: k, ops };
  }
  return { w: 0, ops };
}
function peneira(n, adj) {
  if (n > 30) return { w: null, ops: 0 };
  const W = 2 ** Math.max(0, n - 5), B = new Uint32Array(W).fill(n >= 5 ? 0xFFFFFFFF : (2 ** (2 ** n) - 1)); let ops = 0;
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!(adj[u] >> v & 1)) {
    const S = (1 << u) | (1 << v), m = ~M[S & 31], hi = S >>> 5;
    for (let w = hi; w < W; w = (w + 1) | hi) { B[w] &= m; ops++; }
  }
  let best = 0;
  for (let w = 0; w < W; w++) { ops++; let x = B[w] | 0; if (!x) continue; const pw = pop(w); if (pw + 5 <= best) continue; while (x) { const b = x & -x; x ^= b; const k = pw + pop(31 - Math.clz32(b)); if (k > best) best = k; } }
  return { w: best, ops };
}
function ramificacao(n, adj) {
  let best = 0, ops = 0, estourou = false; const t0 = agora();
  const expande = (tam, P) => {
    ops++; if ((ops & 0xFFF) === 0 && agora() - t0 > TETO) estourou = true;
    if (estourou) return;
    if (!P) { if (tam > best) best = tam; return; }
    const ordem = [], cor = []; let U = P, c = 0;
    while (U) { c++; let Q = U; while (Q) { const b = Q & -Q, v = 31 - Math.clz32(b); Q &= ~b & ~adj[v]; U &= ~b; ordem.push(v); cor.push(c); } }
    for (let i = ordem.length - 1; i >= 0; i--) { if (tam + cor[i] <= best) return; const v = ordem[i]; expande(tam + 1, P & adj[v]); P &= ~(1 << v); }
  };
  expande(0, n === 31 ? -1 : (1 << n) - 1);
  return { w: estourou ? null : best, ops };
}
const METODOS = [["força bruta", forcaBruta], ["primos-mod", primosMod], ["peneira-bits", peneira], ["ramificação", ramificacao]];
function aleatorio(n, p, semente) { let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; const adj = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i] |= 1 << j; adj[j] |= 1 << i; } return adj; }
let falhou = false;
// 1) os quatro dão a mesma resposta
const g5 = [...Array(1024).keys()].map(g => { const adj = Array(5).fill(0); let e = 0; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++, e++) if (g >> e & 1) { adj[i] |= 1 << j; adj[j] |= 1 << i; } return adj; });
for (const [nome, n, lista] of [["todos os 1024 grafos de 5 vértices", 5, g5], ["300 grafos G(10, 0.5)", 10, [...Array(300).keys()].map(s => aleatorio(10, 0.5, s * 7919 + 10))]]) {
  const ok = lista.every(adj => { const r = METODOS.map(([, f]) => f(n, adj).w); return r.every(x => x === r[0]); });
  if (!ok) falhou = true;
  console.log(`${nome}: os quatro métodos dão o mesmo clique máximo → ${ok ? "sim" : "NÃO"}`);
}
// 2) medição
const mm = n => { const adj = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && Math.floor(i / 3) !== Math.floor(j / 3)) adj[i] |= 1 << j; return adj; };
const casos = [];
for (const n of [12, 16, 20, 24, 27]) for (const p of [0.5, 0.9]) casos.push([`G(${n}, ${p})`, n, aleatorio(n, p, 12345 + n)]);
casos.push(["Moon–Moser", 27, mm(27)]);
console.log(`\nteto por método: ${TETO} ms. "op" = subconjunto conferido (bruta, primos), palavra de 32 bits tocada (peneira), nó da busca (ramificação)`);
console.log("grafo         | n  | método       | clique máx | ms        | operações   | ns por op");
for (const [nome, n, adj] of casos) {
  const resp = [];
  for (const [mn, f] of METODOS) {
    f(Math.min(n, 8), adj.slice(0, Math.min(n, 8)).map(a => a & ((1 << Math.min(n, 8)) - 1))); // aquece
    const t = agora(), r = f(n, adj), ms = agora() - t;
    if (r.w !== null) resp.push(r.w);
    console.log(`${nome.padEnd(13)} | ${String(n).padStart(2)} | ${mn.padEnd(12)} | ${(r.w === null ? "estourou" : String(r.w)).padStart(10)} | ${ms.toFixed(1).padStart(9)} | ${String(r.ops).padStart(11)} | ${(r.ops ? (ms * 1e6 / r.ops).toFixed(1) : "-").padStart(9)}`);
  }
  if (!resp.every(x => x === resp[0])) { falhou = true; console.log("  RESPOSTAS DIFERENTES"); }
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU");
process.exit(falhou ? 1 : 0);
