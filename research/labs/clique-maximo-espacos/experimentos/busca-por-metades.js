// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.busca-por-metades
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Desenho do Guilherme (2026-11-02): analisar a camada central diz se existe clique daquele tamanho; se existe, procura
// acima (camada 3/4), se não, abaixo (camada 1/4), sempre dividindo por dois. Sem dividir o grafo (X20).
// Mostra o rastro pergunta por pergunta: camada perguntada, resposta e nós gastos; e compara o total com a ramificação
// MCQ que acha ω de uma vez. D(k) = MCQ com recorde inicial k − 1, parando no primeiro clique de k vértices (igual a
// centro-para-fora.js).
// Uso: node busca-por-metades.js
const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
class Achou extends Error {}
function aleatorio(n, p, semente) {
  let s = semente; const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  const nw = Math.ceil(n / 32), adj = [...Array(n)].map(() => new Uint32Array(nw));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (rnd() < p) { adj[i][j >>> 5] |= 1 << (j & 31); adj[j][i >>> 5] |= 1 << (i & 31); }
  return { n, nw, adj };
}
function mm(n) { const nw = Math.ceil(n / 32), adj = [...Array(n)].map(() => new Uint32Array(nw)); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && Math.floor(i / 3) !== Math.floor(j / 3)) adj[i][j >>> 5] |= 1 << (j & 31); return { n, nw, adj }; }
const cheio = g => { const C = new Uint32Array(g.nw); for (let v = 0; v < g.n; v++) C[v >>> 5] |= 1 << (v & 31); return C; };
function mcq(g, piso, alvo, cont) {
  const { nw, adj } = g; let best = piso;
  const vazio = P => P.every(x => x === 0);
  const expande = (tam, P) => {
    cont.nos++;
    if (vazio(P)) { if (tam > best) { best = tam; if (alvo && best >= alvo) throw new Achou(); } return; }
    const ordem = [], cor = [], U = P.slice(); let c = 0;
    while (!vazio(U)) { c++; const Q = U.slice(); for (let i = 0; i < nw; i++) while (Q[i]) { const b = Q[i] & -Q[i], v = i * 32 + 31 - Math.clz32(b); Q[i] &= ~b; U[i] &= ~b; for (let j = 0; j < nw; j++) Q[j] &= ~adj[v][j]; ordem.push(v); cor.push(c); } }
    for (let i = ordem.length - 1; i >= 0; i--) { if (tam + cor[i] <= best) return; const v = ordem[i], N = new Uint32Array(nw); for (let j = 0; j < nw; j++) N[j] = P[j] & adj[v][j]; expande(tam + 1, N); P[v >>> 5] &= ~(1 << (v & 31)); }
  };
  try { expande(0, cheio(g)); return best; } catch (e) { if (e instanceof Achou) return best; throw e; }
}
function porMetades(g) { // intervalo [lo, hi] com lo ≤ ω ≤ hi; pergunta sempre no meio
  let lo = 1, hi = g.n, total = 0; const rastro = [];
  while (lo < hi) {
    const k = Math.ceil((lo + hi) / 2), c = { nos: 0 }, sim = mcq(g, k - 1, k, c) >= k;
    total += c.nos; rastro.push(`K${k}:${sim ? "sim" : "não"},${c.nos}`);
    if (sim) lo = k; else hi = k - 1;
  }
  return { w: lo, total, rastro };
}
let falhou = false;
{ let ok = true; for (const n of [12, 20, 30]) for (let s = 0; s < 60; s++) { const g = aleatorio(n, [0.3, 0.6, 0.9][s % 3], s * 7919 + n); if (porMetades(g).w !== mcq(g, 0, 0, { nos: 0 })) ok = false; }
  if (!ok) falhou = true; console.log(`180 grafos de 12, 20 e 30 vértices: busca por metades = ramificação → ${ok ? "sim" : "NÃO"}\n`); }
const casos = [["G(51, 0.5)", aleatorio(51, 0.5, 999)], ["G(51, 0.9)", aleatorio(51, 0.9, 999)], ["G(100, 0.7)", aleatorio(100, 0.7, 999)], ["G(100, 0.9)", aleatorio(100, 0.9, 2126)], ["Moon–Moser 60", mm(60)]];
for (const [nome, g] of casos) {
  const c = { nos: 0 }, w = mcq(g, 0, 0, c), r = porMetades(g);
  if (r.w !== w) falhou = true;
  const cw = { nos: 0 }, cw1 = { nos: 0 }; mcq(g, w - 1, w, cw); mcq(g, w, w + 1, cw1);
  console.log(`${nome} (ω = ${w})`);
  console.log(`  perguntas: ${r.rastro.join("  ")}`);
  console.log(`  total por metades: ${r.total} nós em ${r.rastro.length} perguntas | só as duas do limiar, K${w} e K${w + 1}: ${cw.nos} + ${cw1.nos} = ${cw.nos + cw1.nos} | ramificação MCQ de uma vez: ${c.nos}`);
}
console.log(falhou ? "\nFALHOU" : "\nPASSOU");
process.exit(falhou ? 1 : 0);
