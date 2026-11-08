// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.meio-a-meio-omega-a
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Escolha do Guilherme: atacar o gargalo do lado A do meio a meio só até ω (meio-a-meio-omega.js).
// Lá o corte no lado A era |C| + |candidatos| + |máscara B|, fraco quando os candidatos não são clique.
// Aqui o corte é |C| + ω(candidatos em A) + ω(máscara em B), com as duas ω vindas de tabelas preguiçosas com
// memória (mesma recorrência nos dois lados). Compara com (a) a versão anterior, (b) B&B simples e (c) B&B com
// cota por coloração gulosa (estilo MCQ de Tomita [relato: de memória, NÃO LIDO]) — ainda escritos por nós (X14).
function rng(sem) { let s = sem >>> 0 || 1; return () => ((s = (s ^ (s << 13)) >>> 0, s = (s ^ (s >>> 17)) >>> 0, s = (s ^ (s << 5)) >>> 0) / 4294967296); }
const vazio = n => [...Array(n)].map(() => Array(n).fill(false));
const liga = (a, i, j) => { a[i][j] = a[j][i] = true; };
const fam = {
  'G(n,0.5)': (n, s) => { const r = rng(s), a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < .5) liga(a, i, j); return a; },
  'G(n,0.9)': (n, s) => { const r = rng(s), a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < .9) liga(a, i, j); return a; },
  'Kn-emp': n => { const a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!(j === i + 1 && i % 2 === 0)) liga(a, i, j); return a; },
  'Kn-C3s': n => { const a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.floor(i / 3) !== Math.floor(j / 3)) liga(a, i, j); return a; },
  'Kn': n => { const a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) liga(a, i, j); return a; },
  'plantado': (n, s) => { const r = rng(s), a = vazio(n), k = Math.floor(n / 3); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < .5 || j < k) liga(a, i, j); return a; },
};
const pc = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
const mascaras = (adj, de, para) => de.map((u, i) => para.reduce((m, w, j) => w !== u && adj[u][w] ? (m | 1 << j) >>> 0 : m, 0));
function bruta(n, adj) { let best = 0;
  for (let S = 1; S < 2 ** n; S++) { const v = []; for (let i = 0; i < n; i++) if (S >> i & 1) v.push(i); if (v.length <= best) continue;
    let ok = true; for (let x = 0; x < v.length && ok; x++) for (let y = x + 1; y < v.length; y++) if (!adj[v[x]][v[y]]) { ok = false; break; }
    if (ok) best = v.length; } return best; }
// (b) ramifica-e-limita simples: escolhe o maior vértice, corta por |C| + |cand| <= recorde
function bb(n, adj) { const V = [...Array(n).keys()], lo = n > 32 ? null : null; let best = 0, nos = 0;
  const nb = V.map(u => V.filter(w => w !== u && adj[u][w]));
  const desce = (tam, cand) => { nos++; if (tam > best) best = tam; for (let i = cand.length - 1; i >= 0; i--) {
    if (tam + i + 1 <= best) return; const v = cand[i]; desce(tam + 1, cand.slice(0, i).filter(w => adj[v][w])); } };
  desce(0, V); return { omega: best, nos }; }
function tabela(nb) { const memo = new Map(); const st = { estados: 0 };
  const w = T => { if (T === 0) return 0; const m = memo.get(T); if (m !== undefined) return m; st.estados++;
    const v = 31 - Math.clz32(T), sem = (T & ~(1 << v)) >>> 0, r = Math.max(w(sem), 1 + w((sem & nb[v]) >>> 0)); memo.set(T, r); return r; };
  return { w, st }; }
function mamOmegaA(n, adj) {
  const na = n >> 1, A = [...Array(na).keys()], B = [...Array(n - na).keys()].map(i => i + na);
  const tB = tabela(mascaras(adj, B, B)), tA = tabela(mascaras(adj, A, A)), numA = mascaras(adj, A, B), nbA = mascaras(adj, A, A);
  let best = 0, nosA = 0, iter = 0;
  const desce = (cand, mB, tam) => { nosA++;
    const r = tam + tB.w(mB); if (r > best) best = r;
    let c = cand; while (c) { const v = 31 - Math.clz32(c); c = (c & ~(1 << v)) >>> 0;
      iter++; const c2 = (c & nbA[v]) >>> 0, m2 = (mB & numA[v]) >>> 0;
      if (tam + 1 + pc(c2) + pc(m2) <= best) continue;              // corte barato primeiro
      if (tam + 1 + tA.w(c2) + tB.w(m2) <= best) continue;          // corte pelas duas ω
      desce(c2, m2, tam + 1); } };
  desce(na ? (2 ** na - 1) >>> 0 : 0, B.length ? (2 ** B.length - 1) >>> 0 : 0, 0);
  return { omega: best, estadosB: tB.st.estados, estadosA: tA.st.estados, nosA, iter };
}
// B&B com cota por coloração gulosa
function bbCor(n, adj) { let best = 0, nos = 0, ops = 0; const ad = (u, v) => (ops++, adj[u][v]);
  const desce = (tam, cand) => { nos++; if (tam > best) best = tam; if (!cand.length) return;
    const cor = [], ordem = []; let resto = cand.slice(), k = 0;
    while (resto.length) { k++; const classe = [], fora = []; for (const v of resto) (classe.every(u => !ad(u, v)) ? classe : fora).push(v);
      for (const v of classe) { ordem.push(v); cor.push(k); } resto = fora; }
    for (let i = ordem.length - 1; i >= 0; i--) { if (tam + cor[i] <= best) return; const v = ordem[i];
      desce(tam + 1, ordem.slice(0, i).filter(w => ad(v, w))); } };
  desce(0, [...Array(n).keys()]); return { omega: best, nos, ops }; }
// meio a meio só até ω, tabela preguiçosa
function mamOmega(n, adj) {
  const na = n >> 1, A = [...Array(na).keys()], B = [...Array(n - na).keys()].map(i => i + na);
  const nbB = mascaras(adj, B, B), numA = mascaras(adj, A, B), nbA = mascaras(adj, A, A);
  const memo = new Map(); let estados = 0;
  const w = T => { if (T === 0) return 0; const m = memo.get(T); if (m !== undefined) return m; estados++;
    const v = 31 - Math.clz32(T), sem = (T & ~(1 << v)) >>> 0, r = Math.max(w(sem), 1 + w((sem & nbB[v]) >>> 0)); memo.set(T, r); return r; };
  let best = 0, nosA = 0;
  const desce = (cand, mB, tam) => { nosA++;
    if (tam + pc(cand) + pc(mB) <= best) return;
    const r = tam + w(mB); if (r > best) best = r;
    let c = cand; while (c) { const v = 31 - Math.clz32(c); c = (c & ~(1 << v)) >>> 0;
      if (tam + 1 + pc(c) + pc(mB & numA[v]) <= best) continue; desce((c & nbA[v]) >>> 0, (mB & numA[v]) >>> 0, tam + 1); } };
  desce(na ? (2 ** na - 1) >>> 0 : 0, B.length ? (2 ** B.length - 1) >>> 0 : 0, 0);
  return { omega: best, estados, nosA, listaInteira: 2 ** B.length - 1 };
}
let ok = 0, tot = 0;
for (let n = 2; n <= 18; n++) for (const f of Object.values(fam)) for (let s = 0; s < 3; s++) { const adj = f(n, n * 31 + s + 1), o = bruta(n, adj);
  tot++; if (mamOmegaA(n, adj).omega === o && bbCor(n, adj).omega === o) ok++; }
console.log('conferencia: omega (lado A com tabela e B&B com cores) = forca bruta em', ok, 'de', tot);
console.log('n | grafo | omega | anterior total | novo: estadosB estadosA nosA total | B&B simples nos | B&B cores nos | OPERACOES: novo (estados+iteracoes, cada uma 1 AND de palavra) | B&B cores (consultas de adjacencia)');
for (const n of [24, 32, 40, 44]) for (const [nome, f] of Object.entries(fam)) { const adj = f(n, n * 31 + 1);
  const r0 = mamOmega(n, adj), r = mamOmegaA(n, adj), b = bb(n, adj), c = bbCor(n, adj), t = r.estadosB + r.estadosA + r.nosA;
  if (new Set([r0.omega, r.omega, b.omega, c.omega]).size > 1) console.log('DIVERGE', n, nome, r0.omega, r.omega, b.omega, c.omega);
  console.log(`${n} | ${nome} | ${r.omega} | ${r0.estados + r0.nosA} | ${r.estadosB} ${r.estadosA} ${r.nosA} ${t} | ${b.nos} | ${c.nos} | ${r.estadosB + r.estadosA + r.iter} | ${c.ops}`); }
