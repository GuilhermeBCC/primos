// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.gargalo-dobra
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Pergunta do Guilherme (2026-11-02): na peneira por dobra (sem repetição, §15–§16), onde está o gargalo?
// Mede, na mesma dobra de peneira-com-poda.js (lista de palavras vivas, ordem natural), para onde vai o trabalho:
//   - leituras de palavra: quantas acharam palavra vazia (desperdício) e quantas escreveram;
//   - cliques guardados (bits ligados) por tamanho: em que camada fica a maior parte;
//   - por vértice: quanto do trabalho fica no vértice mais caro;
//   - com corte por cores: quantos cliques guardados tinham tamanho < ω (só servem de degrau).
// Uso: node gargalo-dobra.js
const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
const SUB = new Uint32Array(32), CAMADA = new Uint32Array(6);
for (let s = 0; s < 32; s++) { let b = 0; for (let t = 0; t < 32; t++) if ((t & ~s) === 0) b |= 1 << t; SUB[s] = b >>> 0; }
for (let t = 0; t < 32; t++) CAMADA[pop(t)] |= 1 << t;
const maiorNaPalavra = x => { for (let k = 5; k >= 0; k--) if (x & CAMADA[k]) return k; return -1; };
const cores = (P, adj) => { let c = 0; while (P) { c++; let Q = P; while (Q) { const b = Q & -Q, v = 31 - Math.clz32(b); Q &= ~b & ~adj[v]; P &= ~b; } } return c; };
function guloso(n, adj) { let best = 0; for (let s = 0; s < n; s++) { let P = adj[s], t = 1; while (P) { let m = -1, mg = -1, Q = P; while (Q) { const b = Q & -Q, v = 31 - Math.clz32(b); Q ^= b; const g = pop(adj[v] & P); if (g > mg) { mg = g; m = v; } } t++; P &= adj[m]; } if (t > best) best = t; } return best; }
function dobra(n, adj, podar) {
  const chi = [...Array(n).keys()].map(k => cores(adj[k] & ((1 << n) - 1) & ~((2 << k) - 1), adj));
  let best = podar ? guloso(n, adj) : 0;
  const W = 2 ** (n - 5), B = new Uint32Array(W), m = { leituras: 0, vazias: 0, escritas: 0, podadas: 0, porVertice: Array(n).fill(0) };
  let w0 = 1;
  for (let k = 0; k < 5; k++) { const A = adj[k] & ((1 << k) - 1); let novo = 0; for (let t = 0; t < 1 << k; t++) if (w0 >> t & 1 && (t & ~A) === 0) { const c = pop(t) + 1; if (podar && c + chi[k] <= best) continue; novo |= 1 << (t | 1 << k); if (c > best) best = c; } w0 |= novo; m.leituras++; m.porVertice[k]++; }
  B[0] = w0 >>> 0; const vivas = [0];
  for (let k = 5; k < n; k++) {
    const A = adj[k] & ((1 << k) - 1), lo = SUB[A & 31], hi = A >>> 5, off = 1 << (k - 5), novas = [];
    const tenta = w => {
      const x = B[w] & lo; m.leituras++; m.porVertice[k]++;
      if (!x) { m.vazias++; return; }
      const c = pop(w + off) + maiorNaPalavra(x);
      if (podar && c + chi[k] <= best) { m.podadas++; return; }
      B[w + off] = x; novas.push(w + off); m.escritas++; if (c > best) best = c;
    };
    if (2 ** pop(hi) <= vivas.length) { for (let w = hi; ; w = (w - 1) & hi) { tenta(w); if (w === 0) break; } }
    else for (const w of vivas) { if ((w & ~hi) === 0) tenta(w); else { m.leituras++; m.porVertice[k]++; m.vazias++; } }
    for (const w of novas) vivas.push(w);
  }
  const porTamanho = Array(n + 1).fill(0);
  for (const w of vivas) { let x = B[w] | 0; const pw = pop(w); while (x) { const b = x & -x; x ^= b; porTamanho[pw + pop(31 - Math.clz32(b))]++; } }
  porTamanho[0] = 0;
  return { w: best, ...m, porTamanho };
}
function aleatorio(n, p, semente) { let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; const adj = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i] |= 1 << j; adj[j] |= 1 << i; } return adj; }
const mm = n => { const adj = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && Math.floor(i / 3) !== Math.floor(j / 3)) adj[i] |= 1 << j; return adj; };
const pct = (a, b) => (b ? ((100 * a) / b).toFixed(1) + "%" : "-");
const casos = [];
for (const p of [0.5, 0.7, 0.9]) casos.push([`G(30, ${p})`, aleatorio(30, p, 12345 + 30)]);
casos.push(["Moon–Moser 30", mm(30)]);
for (const podar of [false, true]) {
  console.log(`\n=== dobra ${podar ? "COM" : "SEM"} corte por cores ===`);
  console.log("grafo          | ω  | leituras   | vazias (desperdício) | escritas   | cliques guardados | tamanho com mais cliques | cliques < ω     | vértice mais caro");
  for (const [nome, adj] of casos) {
    const r = dobra(30, adj, podar);
    const total = r.porTamanho.reduce((s, c) => s + c, 0), pico = r.porTamanho.indexOf(Math.max(...r.porTamanho));
    const menores = r.porTamanho.slice(0, r.w).reduce((s, c) => s + c, 0);
    const caro = Math.max(...r.porVertice), vk = r.porVertice.indexOf(caro);
    console.log(`${nome.padEnd(14)} | ${String(r.w).padStart(2)} | ${String(r.leituras).padStart(10)} | ${(r.vazias + " (" + pct(r.vazias, r.leituras) + ")").padStart(20)} | ${String(r.escritas).padStart(10)} | ${String(total).padStart(17)} | ${(pico + " (" + r.porTamanho[pico] + ")").padStart(24)} | ${(menores + " (" + pct(menores, total) + ")").padStart(15)} | v${vk}: ${pct(caro, r.leituras)}`);
    if (!podar) console.log(`${"".padEnd(14)}   cliques por tamanho 1..ω: ${r.porTamanho.slice(1, r.w + 1).join(" ")}`);
  }
}
