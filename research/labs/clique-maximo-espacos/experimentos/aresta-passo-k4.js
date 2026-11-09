// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-passo-k4
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-09
// Pergunta do Guilherme: "se usarmos 4-cliques?". Continuação de aresta-pascal-vizinhanca-2026-11-08.md §5c, onde
// o C4 induzido força uma aresta ruim em qualquer ordem de UMA aresta por vez.
// Passo de 4-clique: tirar de uma vez um conjunto F de arestas (presentes, não-arestas de G) dentro de um mesmo
// 4-conjunto de vértices. Número do passo (cliques destruídas), por inclusão-exclusão, no grafo ANTES do passo:
//   Σ_{∅≠F'⊆F} (−1)^{|F'|+1} x^{|V(F')|} C(N(V(F'))),  termo nulo se V(F') não é clique.
// Passo bom: toda vizinhança comum N(V(F')) dos termos não nulos é clique → o número é soma de linhas de Pascal.
// Modos de passo: 'aresta' (só |F| = 1), 'par' (|F| = 1, ou as 2 diagonais disjuntas de um 4-conjunto),
// 'k4' (qualquer F dentro de um 4-conjunto).
// 2026-11-09 (pedido "pode seguir", item 3): regra 'multi' — o termo é bom se a vizinhança comum é multipartida
// completa (C = Π(1 + s_i x), aresta-pascal-vizinhanca §5g), em vez de exigir clique. Modo 'juntas' compara.
// Uso: node aresta-passo-k4.js conferir | fecha | minimo | juntas
function rng(sem) { let s = sem >>> 0 || 1; return () => ((s = (s ^ (s << 13)) >>> 0, s = (s ^ (s >>> 17)) >>> 0, s = (s ^ (s << 5)) >>> 0) / 4294967296); }
const pc = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
// grafos em máscaras Number (n ≤ 30)
const ehClique = (h, S) => { let x = S; while (x) { const v = 31 - Math.clz32(x); x &= ~(1 << v); if (x & ~h[v]) return false; } return true; };
const viz = (h, T) => { let S = -1 >>> 0; let x = T; while (x) { const v = 31 - Math.clz32(x); x &= ~(1 << v); S &= h[v]; } return (S & ~T) >>> 0; };
function polC(h, S) { const a = []; const rec = (P, k) => { a[k] = (a[k] || 0) + 1; let Q = P; while (Q) { const v = 31 - Math.clz32(Q); Q &= ~(1 << v); rec(Q & h[v], k + 1); } }; rec(S, 0); return a; }
const pascal = c => { const r = [1]; for (let j = 1; j <= c; j++) r.push(r[j - 1] * (c - j + 1) / j); return r; };
const aleat = (n, p, s) => { const r = rng(s), g = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { g[i] |= 1 << j; g[j] |= 1 << i; } return g; };
const completo = n => Array(n).fill(0).map((_, i) => ((2 ** n - 1) & ~(1 << i)) >>> 0);
const naoArestas = g => { const r = []; for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) if (!(g[i] >> j & 1)) r.push([i, j]); return r; };
// partes da multipartida completa (cada parte sem arestas dentro, todas ligadas entre si), ou null
function partes(h, S) { const r = []; let R = S;
  while (R) { const v = 31 - Math.clz32(R), C = (S & ~h[v]) >>> 0; let x = C; while (x) { const w = 31 - Math.clz32(x); x &= ~(1 << w); if (((S & ~h[w]) >>> 0) !== C) return null; } r.push(pc(C)); R = (R & ~C) >>> 0; }
  return r; }
const bomS = (h, S, regra) => regra === 'multi' ? partes(h, S) !== null : ehClique(h, S);
// avalia um passo F (lista de pares) no grafo h: { boa, termos: [[sinal, |V|, h-clone p/ C, S]] }
function avalia(h, F, regra = 'clique') { let boa = true; const termos = [];
  for (let m = 1; m < 1 << F.length; m++) { let T = 0, k = 0; for (let i = 0; i < F.length; i++) if (m >> i & 1) { T |= 1 << F[i][0] | 1 << F[i][1]; k++; }
    if (!ehClique(h, T)) continue; const S = viz(h, T); if (!bomS(h, S, regra)) boa = false; termos.push([k % 2 ? 1 : -1, pc(T), S]); }
  return { boa, termos }; }
// passos possíveis a partir de h, dado o conjunto de não-arestas pendentes (índices em ne)
function passos(h, ne, pend, modo) { const out = [], idx = new Map(ne.map(([u, v], k) => [u * 32 + v, k])), n = h.length;
  for (const k of pend) out.push([k]);
  if (modo === 'aresta') return out;
  const pendSet = new Set(pend);
  for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) for (let d = c + 1; d < n; d++) { const Q = [a, b, c, d], ks = [];
    for (let i = 0; i < 4; i++) for (let j = i + 1; j < 4; j++) { const k = idx.get(Q[i] * 32 + Q[j]); if (k !== undefined && pendSet.has(k)) ks.push(k); }
    if (ks.length < 2) continue;
    if (modo === 'par') { for (let i = 0; i < ks.length; i++) for (let j = i + 1; j < ks.length; j++) { const [p, q] = [ne[ks[i]], ne[ks[j]]];
        if (p[0] !== q[0] && p[0] !== q[1] && p[1] !== q[0] && p[1] !== q[1]) out.push([ks[i], ks[j]]); } }
    else for (let m = 1; m < 1 << ks.length; m++) if (pc(m) >= 2) out.push(ks.filter((_, i) => m >> i & 1)); }
  return out.map(s => [...new Set(s)].sort((x, y) => x - y)).filter((s, i, arr) => arr.findIndex(t => t.join() === s.join()) === i); }
// mínimo de passos ruins de K_n até G (busca 0-1 sobre conjuntos de não-arestas já tiradas)
function minRuins(g, modo, regra = 'clique') { const n = g.length, ne = naoArestas(g), m = ne.length, alvo = 2 ** m - 1, dist = new Map([[0, 0]]), dq = [0];
  const grafo = S => { const h = completo(n); for (let k = 0; k < m; k++) if (S >> k & 1) { const [u, v] = ne[k]; h[u] &= ~(1 << v); h[v] &= ~(1 << u); } return h; };
  while (dq.length) { const S = dq.shift(), d = dist.get(S); if (S === alvo) return d; const h = grafo(S), pend = []; for (let k = 0; k < m; k++) if (!(S >> k & 1)) pend.push(k);
    for (const st of passos(h, ne, pend, modo)) { const c = avalia(h, st.map(k => ne[k]), regra).boa ? 0 : 1; let T = S; for (const k of st) T |= 1 << k; const dt = dist.get(T);
      if (dt === undefined || d + c < dt) { dist.set(T, d + c); c ? dq.push(T) : dq.unshift(T); } } }
  return null; }
function cordal(h) { const n = h.length; let vivo = 2 ** n - 1;
  for (;;) { if (!vivo) return true; let a = -1; for (let v = 0; v < n; v++) if (vivo >> v & 1 && ehClique(h, h[v] & vivo)) { a = v; break; } if (a < 0) return false; vivo &= ~(1 << a); } }
function cicloInduzidoMin(h, kmin) {  // existe ciclo induzido com ≥ kmin vértices? (força bruta, n pequeno)
  const n = h.length;
  for (let S = 0; S < 2 ** n; S++) { const k = pc(S); if (k < kmin) continue; let ok = true; for (let v = 0; v < n && ok; v++) if (S >> v & 1 && pc(h[v] & S) !== 2) ok = false; if (!ok) continue;
    // 2-regular induzido: conexo?
    const v0 = 31 - Math.clz32(S); let vis = 1 << v0, fr = [v0]; while (fr.length) { const v = fr.pop(); let x = h[v] & S & ~vis; while (x) { const w = 31 - Math.clz32(x); x &= ~(1 << w); vis |= 1 << w; fr.push(w); } }
    if (vis === S) return true; }
  return false; }
module.exports = { naoArestas, minRuins };
const modo = require.main === module ? process.argv[2] : 'lib';
if (modo === 'conferir') {   // telescópio com passos de 4-clique aleatórios = força bruta
  let ok = 0, tot = 0;
  for (let n = 4; n <= 11; n++) for (const p of [.3, .5, .7]) for (let s = 1; s <= 4; s++) { const g = aleat(n, p, n * 71 + s * 3 + p * 10), ne = naoArestas(g), r = rng(n * 5 + s);
    let h = completo(n), pend = ne.map((_, k) => k), soma = pascal(n).slice(); tot++;
    while (pend.length) { const ps = passos(h, ne, pend, 'k4'), st = ps[Math.floor(r() * ps.length)];
      for (const [sg, t, S] of avalia(h, st.map(k => ne[k])).termos) { const c = polC(h, S); for (let j = 0; j < c.length; j++) soma[j + t] -= sg * (c[j] || 0); }
      for (const k of st) { const [u, v] = ne[k]; h[u] &= ~(1 << v); h[v] &= ~(1 << u); } pend = pend.filter(k => !st.includes(k)); }
    const ref = polC(g, 2 ** n - 1); if (ref.every((x, j) => x === soma[j]) && soma.slice(ref.length).every(x => !x)) ok++; else console.log('ERRO', n, p, s); }
  console.log('conferencia: telescopio com passos de 4-clique aleatorios = forca bruta em', ok, 'de', tot, '(n=4..11)');
} else if (modo === 'fecha') {   // quais grafos têm ordem sem nenhum passo ruim?
  for (const n of [4, 5, 6]) { const pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]);
    const tot = 2 ** pares.length, amostra = n <= 5 ? null : 1500, r = rng(99);
    const cont = { aresta: 0, par: 0, k4: 0 }, classe = { cordal: 0, semC5mais: 0 }, bate = { cordal_aresta: 0, semC5_par: 0, semC5_k4: 0 }, contra = {}; let vistos = 0;
    for (let t = 0; t < (amostra || tot); t++) { const E = amostra ? Math.floor(r() * tot) : t, g = Array(n).fill(0);
      pares.forEach(([i, j], k) => { if (E >> k & 1) { g[i] |= 1 << j; g[j] |= 1 << i; } }); vistos++;
      const za = minRuins(g, 'aresta') === 0, zp = minRuins(g, 'par') === 0, zk = minRuins(g, 'k4') === 0, c = cordal(g), s5 = !cicloInduzidoMin(g, 5);
      cont.aresta += za; cont.par += zp; cont.k4 += zk; classe.cordal += c; classe.semC5mais += s5;
      if (za === c) bate.cordal_aresta++; if (zp === s5) bate.semC5_par++; else if (!contra.par) contra.par = JSON.stringify(g); if (zk === s5) bate.semC5_k4++; else if (!contra.k4) contra.k4 = JSON.stringify(g); }
    console.log(`n=${n} ${amostra ? 'amostra ' + vistos : 'todos ' + vistos} | fecham: aresta ${cont.aresta}, par ${cont.par}, k4 ${cont.k4} | cordais ${classe.cordal}, sem ciclo induzido >=5: ${classe.semC5mais}`);
    console.log(`   (fecha aresta)=(cordal) ${bate.cordal_aresta} | (fecha par)=(sem ciclo>=5) ${bate.semC5_par} | (fecha k4)=(sem ciclo>=5) ${bate.semC5_k4}`, contra.par ? 'contraex par ' + contra.par : '', contra.k4 ? 'contraex k4 ' + contra.k4 : ''); }
} else if (modo === 'minimo') {
  console.log('n | p | grafos | soma min ruins: aresta | par | k4 | grafos em que k4 < aresta');
  for (const n of [5, 6, 7]) for (const p of [.4, .6, .8]) { let t = 0, a = 0, b = 0, c = 0, m = 0;
    for (let s = 1; s <= 40 && t < 25; s++) { const g = aleat(n, p, n * 389 + s * 17 + p * 10); if (naoArestas(g).length > 12) continue; t++;
      const x = minRuins(g, 'aresta'), y = minRuins(g, 'par'), z = minRuins(g, 'k4'); a += x; b += y; c += z; if (z < x) m++; }
    console.log(`${n} | ${p} | ${t} | ${a} | ${b} | ${c} | ${m}`); }
} else if (modo === 'juntas') {   // aresta+clique, k4+clique, aresta+multi, k4+multi
  const regras = [['aresta', 'clique'], ['k4', 'clique'], ['aresta', 'multi'], ['k4', 'multi']];
  // (0) conferência: nos passos de 4-clique, todo termo com vizinhança multipartida tem C = Π(1 + s x)
  let okP = 0, tP = 0;
  for (let n = 4; n <= 10; n++) for (const p of [.3, .5, .7]) for (let s = 1; s <= 4; s++) { const g = aleat(n, p, n * 71 + s * 3 + p * 10), ne = naoArestas(g), r = rng(n * 5 + s);
    let h = completo(n), pend = ne.map((_, k) => k);
    while (pend.length) { const ps = passos(h, ne, pend, 'k4'), st = ps[Math.floor(r() * ps.length)];
      for (const [, , S] of avalia(h, st.map(k => ne[k])).termos) { const ps2 = partes(h, S); if (!ps2) continue; tP++;
        const f = ps2.reduce((a, x) => { const b = Array(a.length + 1).fill(0); a.forEach((c, k) => { b[k] += c; b[k + 1] += c * x; }); return b; }, [1]), c = polC(h, S);
        if (f.length === c.length && f.every((x, k) => x === c[k])) okP++; else console.log('ERRO produto', n, p, s); }
      for (const k of st) { const [u, v] = ne[k]; h[u] &= ~(1 << v); h[v] &= ~(1 << u); } pend = pend.filter(k => !st.includes(k)); } }
  console.log('conferencia: termo multipartido = produto (1 + s x) em', okP, 'de', tP);
  // (1) quem fecha
  for (const n of [5, 6, 7]) { const pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]);
    const tot = 2 ** pares.length, amostra = n <= 5 ? null : (n === 6 ? 3000 : 600), r = rng(77 + n), cont = regras.map(() => 0), contra = [];
    for (let t = 0; t < (amostra || tot); t++) { const E = amostra ? Math.floor(r() * tot) : t, g = Array(n).fill(0);
      pares.forEach(([i, j], k) => { if (E >> k & 1) { g[i] |= 1 << j; g[j] |= 1 << i; } });
      const z = regras.map(([m, rg]) => minRuins(g, m, rg) === 0); z.forEach((x, i) => cont[i] += x); if (!z[3] && contra.length < 3) contra.push(JSON.stringify(g)); }
    console.log(`n=${n} ${amostra ? 'amostra ' + amostra : 'todos ' + tot} | fecham: ${regras.map((x, i) => x.join('+') + ' ' + cont[i]).join(', ')} | nao fecham com k4+multi: ${contra.join(' ')}`); }
  // (2) mínimo de passos ruins
  console.log('n | p | grafos | soma min ruins: ' + regras.map(x => x.join('+')).join(' | '));
  for (const n of [6, 7, 8]) for (const p of [.4, .6, .8]) { let t = 0; const a = regras.map(() => 0);
    for (let s = 1; s <= 60 && t < 25; s++) { const g = aleat(n, p, n * 389 + s * 17 + p * 10); if (naoArestas(g).length > 12) continue; t++; regras.forEach(([m, rg], i) => a[i] += minRuins(g, m, rg)); }
    console.log(`${n} | ${p} | ${t} | ${a.join(' | ')}`); }
} else if (modo !== 'lib') console.log('uso: conferir | fecha | minimo | juntas');
