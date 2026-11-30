// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-pedacos-exato
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-26
// atualizado_em: 2026-11-26
// §86 de claims-certas (etapa 4 do roteiro-2026-11-23): ω(W) EXATO pela fatoração aproximada da §84, contado em consultas.
// 1. Lê todos os pares de W (cada leitura conta 1). H = complemento de G[W]. F = ausências sem vizinho comum em H.
//    Pedaços W1..Wr = componentes de H − F. Fx = cortes de F entre pedaços diferentes.
// 2. Todo clique de G[W] evita os pares de Fx (são ausências), então seus vértices em V(Fx) formam um conjunto
//    independente do grafo de Fx, contido num MAXIMAL I. Fora de Fx, entre pedaços não há ausência. Logo
//    ω(W) = max sobre I maximal de Σ_i ω(Wi − (V(Fx) − I)).
// 3. Cada ω(Wi − R) vem de um B&B da literatura (SEL+X ou STD, de literatura-consultas.js), com as consultas dele
//    contadas (inclusive as leituras de adj da preparação, que repetem pares já lidos no passo 1: conta a mais, contra nós).
//    Memo por (pedaço, R ∩ pedaço). Poda: soma parcial + ω dos pedaços inteiros ainda não vistos ≤ melhor → corta.
// Compara com o mesmo B&B direto em G[W].
// Uso: MET=SEL+X node aresta-pedacos-exato.js inteiro <json>      (W = todos os vértices)
//      MET=SEL+X AMOSTRA=20 node aresta-pedacos-exato.js arestas <json>   (W = N(u) ∩ N(v), arestas sorteadas)
// §88: CORTE=c corta a ausência com até c vizinhos comuns no complemento (padrão 0, o da §84; a exatidão não depende
//      do critério, só os ramos). ROTULOS=1 põe cada pedaço na ordem dos rótulos (a §87 mostrou que a ordem da busca em
//      profundidade muda o custo do B&B).
//      SO_PEDACOS=1 pula o B&B direto (§86: ele estoura o tempo nas junções de G(n,p) grandes)
//      CONFERE=1 node aresta-pedacos-exato.js   (ω por pedaços = força bruta)
const fs = require("fs"), lit = require("./literatura-consultas.js");
const MET = process.env.MET || "SEL+X", bb = lit.metodos[MET];
const CORTE = +(process.env.CORTE || 0), ROTULOS = !!process.env.ROTULOS; // §88
let CQ = 0; // consultas da partição; as do B&B ficam em lit.consultas()
function rng(s) { s = s >>> 0 || 1; return () => ((s = (s ^ (s << 13)) >>> 0, s = (s ^ (s >>> 17)) >>> 0, s = (s ^ (s << 5)) >>> 0) / 4294967296); }
const sub = (A, V) => V.map(x => V.map(y => x !== y && A[x][y]));
function direto(A, W) { lit.zera(); const w = bb(W.length, sub(A, W)); return { w, q: lit.consultas() }; }
function porPedacos(A, W, lb = -1) { // §89: lb opcional; com lb ≥ 0 devolve max(ω(W), lb)
  CQ = 0; lit.zera(); const m = W.length, aus = [...Array(m)].map(() => new Array(m).fill(false));
  for (let i = 0; i < m; i++) for (let j = i + 1; j < m; j++) { CQ++; if (!A[W[i]][W[j]]) aus[i][j] = aus[j][i] = true; }
  const corta = new Set();
  for (let i = 0; i < m; i++) for (let j = i + 1; j < m; j++) if (aus[i][j]) {
    let c = 0; for (let z = 0; z < m && c <= CORTE; z++) if (aus[i][z] && aus[j][z]) c++; if (c <= CORTE) corta.add(i * m + j); }
  const qual = new Array(m).fill(-1), comps = [];
  for (let s = 0; s < m; s++) { if (qual[s] >= 0) continue; const p = [s], c = []; qual[s] = comps.length;
    while (p.length) { const i = p.pop(); c.push(i); for (let j = 0; j < m; j++) if (qual[j] < 0 && aus[i][j] && !corta.has(Math.min(i, j) * m + Math.max(i, j))) { qual[j] = comps.length; p.push(j); } }
    comps.push(ROTULOS ? c.sort((x, y) => x - y) : c); }
  const nbF = new Map(); let nFx = 0;
  for (const k of corta) { const i = Math.floor(k / m), j = k % m; if (qual[i] === qual[j]) continue; nFx++;
    for (const [a, b] of [[i, j], [j, i]]) { if (!nbF.has(a)) nbF.set(a, new Set()); nbF.get(a).add(b); } }
  // componentes do grafo de Fx, e os conjuntos independentes maximais de cada uma (Bron–Kerbosch com pivô)
  const vf = [...nbF.keys()], vist = new Set(), compF = [];
  for (const s of vf) { if (vist.has(s)) continue; const c = [], p = [s]; vist.add(s);
    while (p.length) { const x = p.pop(); c.push(x); for (const y of nbF.get(x)) if (!vist.has(y)) { vist.add(y); p.push(y); } }
    const ix = new Map(c.map((x, k) => [x, k])), Nf = c.map(x => [...nbF.get(x)].reduce((a, y) => a | 1n << BigInt(ix.get(y)), 0n) | 1n << BigInt(ix.get(x)));
    const maxi = [], rec = (R, P, X) => { if (!P && !X) { maxi.push(R); return; }
      let u = -1, best = -1; for (let k = 0; k < c.length; k++) if ((P | X) >> BigInt(k) & 1n) { let q = P & Nf[k], t = 0; while (q) { q &= q - 1n; t++; } if (t > best) { best = t; u = k; } }
      let cand = P & Nf[u];
      while (cand) { const b = cand & -cand, k = b.toString(2).length - 1; cand &= ~b;
        rec(R | b, P & ~Nf[k], X & ~Nf[k]); P &= ~b; X |= b; } };
    rec(0n, (1n << BigInt(c.length)) - 1n, 0n);
    compF.push({ c, maxi }); }
  // cada pedaço: vértices de Fx que ele tem
  const memo = comps.map(() => new Map()), omegaPedaco = (k, tirar) => { // tirar: Set de índices locais de W
    const chave = comps[k].filter(i => tirar.has(i)).join(","); let v = memo[k].get(chave);
    if (v === undefined) { const V = comps[k].filter(i => !tirar.has(i)).map(i => W[i]); v = V.length ? bb(V.length, sub(A, V)) : 0; memo[k].set(chave, v); }
    return v; };
  const inteiro = comps.map((_, k) => omegaPedaco(k, new Set()));
  let melhor = lb, ramos = 0;
  const desce = (t, tirar) => {
    if (t === compF.length) { ramos++; let s = 0; for (let k = 0; k < comps.length; k++) s += omegaPedaco(k, tirar); if (s > melhor) melhor = s; return; }
    const teto = inteiro.reduce((a, b) => a + b, 0); if (teto <= melhor) return; // sem tirar ninguém é o teto de qualquer ramo
    const { c, maxi } = compF[t];
    for (const R of maxi) { const fora = c.filter((_, k) => !(R >> BigInt(k) & 1n)), novo = new Set(tirar); fora.forEach(x => novo.add(x)); desce(t + 1, novo); } };
  desce(0, new Set());
  const ramosPossiveis = compF.reduce((a, f) => a * f.maxi.length, 1);
  return { w: melhor, q: CQ + lit.consultas(), qPart: CQ, qBB: lit.consultas(), pedacos: comps.length, maior: Math.max(...comps.map(c => c.length)), Fx: nFx, ramos, ramosPossiveis, memo: memo.reduce((a, x) => a + x.size, 0) }; }
function omegaFB(A, V) { let b = 0; const n = V.length; for (let S = 1; S < 1 << n; S++) { const v = []; for (let i = 0; i < n; i++) if (S >> i & 1) v.push(V[i]); if (v.length > b && v.every((x, a) => v.slice(a + 1).every(y => A[x][y]))) b = v.length; } return b; }
module.exports = { porPedacos, direto }; // §89: usado por aresta-por-aresta.js
if (require.main === module) {
if (process.env.CONFERE) { const r = rng(5); let ok = 0, tot = 0, comFx = 0;
  for (let t = 0; t < 500; t++) { const n = 4 + (t % 11), A = [...Array(n)].map(() => Array(n).fill(false)), peca = [...Array(n)].map(() => Math.floor(r() * (1 + t % 4)));
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const p = peca[i] === peca[j] ? 0.4 + 0.4 * r() : 0.9 + 0.1 * r(); if (r() < p) A[i][j] = A[j][i] = true; }
    const V = [...Array(n).keys()], a = porPedacos(A, V); tot++; if (a.Fx) comFx++; if (a.w === omegaFB(A, V)) ok++; }
  console.log(`CONFERE | ${MET} por pedacos = forca bruta em ${ok} de ${tot} (com cortes entre pedacos em ${comFx})`); process.exit(0); }
const modo = process.argv[2], arq = process.argv[3], g = JSON.parse(fs.readFileSync(arq, "utf8")), A = g.linhas.map(l => [...l].map(c => c === "1")), n = A.length;
const teto = f => { try { return f(); } catch (e) { if (e.constructor.name !== "Teto") throw e; return { w: "-", q: ">" + (process.env.CAP || 1.3e11), qPart: "-", qBB: "-", pedacos: "-", maior: "-", Fx: "-", ramos: "-", ramosPossiveis: "-", memo: "-" }; } }; // CAP de literatura-consultas.js
const linha = (rot, W) => { const t0 = Date.now(), d = process.env.SO_PEDACOS ? { w: "-", q: "nao medido" } : teto(() => direto(A, W)), t1 = Date.now(), p = teto(() => porPedacos(A, W)), t2 = Date.now();
  console.log(`PEDACOS | ${g.nome} | ${rot} | |W| ${W.length} | ${MET} | omega direto ${d.w} pedacos ${p.w} ${d.w === p.w ? "igual" : "DIFERENTE"} | consultas direto ${d.q} pedacos ${p.q} (particao ${p.qPart}, B&B ${p.qBB}) | razao ${(p.q / Math.max(d.q, 1)).toFixed(4)} | pedacos ${p.pedacos}, maior ${p.maior}, cortes ${p.Fx}, ramos ${p.ramos} de ${p.ramosPossiveis}, memo ${p.memo} | ms ${t1 - t0} / ${t2 - t1}`); return { d, p }; };
if (modo === "inteiro") linha("inteiro", [...Array(n).keys()]);
else { const ar = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (A[u][v]) ar.push([u, v]);
  const r = rng(17); for (let i = ar.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ar[i], ar[j]] = [ar[j], ar[i]]; }
  let sd = 0, sp = 0; for (const [u, v] of ar.slice(0, +(process.env.AMOSTRA || 20))) { const W = []; for (let w = 0; w < n; w++) if (w !== u && w !== v && A[u][w] && A[v][w]) W.push(w);
    const { d, p } = linha(`aresta ${u}-${v}`, W); sd += d.q; sp += p.q; }
  console.log(`SOMA | ${g.nome} | ${MET} | consultas direto ${sd} pedacos ${sp} | razao ${(sp / sd).toFixed(4)}`); }
}
