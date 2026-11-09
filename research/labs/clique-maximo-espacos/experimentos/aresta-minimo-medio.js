// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-minimo-medio
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pedido do Guilherme ("pode seguir", item 4): o mínimo VERDADEIRO de arestas ruins (regra de Pascal, uma aresta
// por vez) em grafos de 10 a 20 vértices, onde a busca sobre todos os subconjuntos (2^M) não cabe.
// Busca A* sobre o conjunto S de não-arestas já tiradas, com cota inferior admissível:
//   (a) e pendente com alguma f já tirada e as duas pontas de f em N_G(e) é ruim com certeza (f fica na vizinhança
//       comum de e, que sempre contém N_G(e));
//   (b) entre as pendentes restantes, um emparelhamento em Γ (e ~ f quando f tem as pontas em N_G(e)): de cada par,
//       a que sai depois é ruim.
// Cota superior: melhor de vários gulosos aleatorizados. Compara mínimo exato, piso (cota em S = ∅) e guloso.
// Uso: node aresta-minimo-medio.js conferir | medir "n:p:sementes;..." [LIMITE_ESTADOS]
const ARESTA = require('./aresta-passo-k4.js');
function rng(sem) { let s = sem >>> 0 || 1; return () => ((s = (s ^ (s << 13)) >>> 0, s = (s ^ (s >>> 17)) >>> 0, s = (s ^ (s << 5)) >>> 0) / 4294967296); }
const aleat = (n, p, s) => { const r = rng(s), g = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { g[i] |= 1 << j; g[j] |= 1 << i; } return g; };
const ehClique = (h, S) => { let x = S; while (x) { const v = 31 - Math.clz32(x); x &= ~(1 << v); if (x & ~h[v]) return false; } return true; };
const naoArestas = g => { const r = []; for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) if (!(g[i] >> j & 1)) r.push([i, j]); return r; };
const B1 = 1n, bitB = k => B1 << BigInt(k);
function preparar(g) { const n = g.length, ne = naoArestas(g), M = ne.length;
  const conf = ne.map(([u, v]) => { const S = g[u] & g[v]; let m = 0n; ne.forEach(([a, b], k) => { if (S >> a & 1 && S >> b & 1) m |= bitB(k); }); return m; });
  const viz = conf.map(m => { const r = []; for (let k = 0; k < M; k++) if (m >> BigInt(k) & 1n) r.push(k); return r; });
  return { n, ne, M, conf, viz }; }
const grafoDe = (P, S) => { const h = Array(P.n).fill(0).map((_, i) => ((2 ** P.n - 1) & ~(1 << i)) >>> 0);
  for (let k = 0; k < P.M; k++) if (S >> BigInt(k) & 1n) { const [u, v] = P.ne[k]; h[u] &= ~(1 << v); h[v] &= ~(1 << u); } return h; };
function cota(P, S) { let forc = 0; const resto = [];
  for (let k = 0; k < P.M; k++) { if (S >> BigInt(k) & 1n) continue; if (P.conf[k] & S) forc++; else resto.push(k); }
  // (b') as boas entre as pendentes livres formam conjunto independente em Γ: ruins >= |resto| − α(Γ[resto]), α exato
  let R = 0n; for (const k of resto) R |= bitB(k);
  return forc + resto.length - alfa(P, R); }
const pcB = x => { let c = 0; while (x) { x &= x - 1n; c++; } return c; };
function alfa(P, R) { // maior conjunto independente de Γ dentro de R (ramifica no vértice de maior grau)
  if (!R) return 0; let v = -1, dv = -1, iso = 0, x = R;
  while (x) { const k = pcB((x & -x) - 1n); x &= x - 1n; const d = pcB(P.conf[k] & R & ~bitB(k)); if (d === 0) iso++; else if (d > dv) { dv = d; v = k; } }
  if (v < 0) return iso;
  let semIso = R; x = R; while (x) { const k = pcB((x & -x) - 1n); x &= x - 1n; if (!(P.conf[k] & R & ~bitB(k))) semIso &= ~bitB(k); }
  const sem = semIso & ~bitB(v), com = semIso & ~bitB(v) & ~P.conf[v];
  return iso + Math.max(alfa(P, sem), 1 + alfa(P, com)); }
function guloso(P, r) { let S = 0n, ruins = 0; const h = grafoDe(P, 0n), pend = [...Array(P.M).keys()];
  while (pend.length) { const boas = [], todos = [];
    for (let i = 0; i < pend.length; i++) { const [u, v] = P.ne[pend[i]]; if (ehClique(h, h[u] & h[v])) boas.push(i); todos.push(i); }
    const lista = boas.length ? boas : todos, i = lista[Math.floor(r() * lista.length)], k = pend[i], [u, v] = P.ne[k];
    if (!boas.length) ruins++; pend[i] = pend[pend.length - 1]; pend.pop(); h[u] &= ~(1 << v); h[v] &= ~(1 << u); S |= bitB(k); }
  return ruins; }
// Fecho seguro: e = uv boa agora e nenhuma pendente f com u e v em N_h(f). Vizinhança comum só encolhe com o tempo,
// então e nunca entra na vizinhança de ninguém; tirá-la já custa 0 e só encolhe vizinhanças alheias (subconjunto de
// clique é clique). Logo existe ordem ótima que a tira agora: não precisa ramificar.
function fecho(P, S) { const h = grafoDe(P, S); let mudou = true;
  while (mudou) { mudou = false;
    for (let k = 0; k < P.M; k++) { if (S >> BigInt(k) & 1n) continue; const [u, v] = P.ne[k]; if (!ehClique(h, h[u] & h[v])) continue;
      let livre = true; for (let j = 0; j < P.M && livre; j++) { if (j === k || S >> BigInt(j) & 1n) continue; const [a, b] = P.ne[j], N = h[a] & h[b]; if (N >> u & 1 && N >> v & 1) livre = false; }
      if (livre) { S |= bitB(k); h[u] &= ~(1 << v); h[v] &= ~(1 << u); mudou = true; } } }
  return S; }
const TEMPO = Number(process.env.TEMPO_MS || 60000);
function exato(P, UB, LIMITE) { const t0 = Date.now(); const alvo = (B1 << BigInt(P.M)) - B1, g = new Map([[0n, 0]]), baldes = []; let estados = 0, atual = 0;
  const poe = (S0, gS) => { const S = fecho(P, S0); const old = g.get(S); if (S !== S0) { if (old !== undefined && old <= gS) return; g.set(S, gS); } const f = Math.max(gS + cota(P, S), atual); if (f >= UB) return; (baldes[f] = baldes[f] || []).push([S, gS]); };
  poe(0n, 0);
  for (let f = 0; f < UB; f++) { atual = f; const B = baldes[f]; if (!B) continue;
    while (B.length) { const [S, gS] = B.pop(); if (g.get(S) !== gS) continue; if (S === alvo) return { val: gS, estados };
      if (++estados > LIMITE || g.size > 1.5e7 || (estados % 500 === 0 && Date.now() - t0 > TEMPO)) return { val: null, estados, lb: f }; const h = grafoDe(P, S);
      for (let k = 0; k < P.M; k++) { if (S >> BigInt(k) & 1n) continue; const [u, v] = P.ne[k], c = ehClique(h, h[u] & h[v]) ? 0 : 1, T = S | bitB(k), gT = gS + c, old = g.get(T);
        if (old === undefined || gT < old) { g.set(T, gT); poe(T, gT); } } } }
  return { val: UB - 1, estados };   // nada abaixo de UB − 1 (o melhor guloso): ele já era ótimo
}
module.exports = { preparar, cota, exato, guloso, rng };
const modo = require.main === module ? process.argv[2] : 'lib';
if (modo === 'conferir') {   // A* = busca 0-1 antiga (aresta-passo-k4.js, modo aresta) em grafos com até 14 não-arestas
  let ok = 0, t = 0, okL = 0;
  for (const n of [6, 7, 8, 9]) for (const p of [.4, .6, .8]) for (let s = 1; s <= 40 && t < 400; s++) { const g = aleat(n, p, n * 211 + s * 13 + p * 10); if (naoArestas(g).length > 14) continue;
    const P = preparar(g), r = rng(s), UB = Math.min(...Array(20).fill(0).map(() => guloso(P, r))) + 1, e = exato(P, UB, 1e7).val, ref = ARESTA.minRuins(g, 'aresta'); t++;
    if (e === ref) ok++; else console.log('ERRO', n, p, s, e, ref); if (cota(P, 0n) <= ref) okL++; }
  console.log('conferencia: A* = busca exata antiga em', ok, 'de', t, '| cota <= minimo em', okL, 'de', t);
} else if (modo === 'medir') {
  const LIMITE = Number(process.argv[4] || 3e6);
  console.log('n | p | semente | M | piso (cota em vazio) | minimo exato | melhor de 200 gulosos | guloso medio | estados | ms');
  for (const s0 of process.argv[3].split(';').filter(Boolean)) { const [n, p, ns] = s0.split(':').map(Number);
    for (let s = 1; s <= ns; s++) { const g = aleat(n, p, n * 977 + s * 31 + Math.round(p * 100)), P = preparar(g), r = rng(s * 7 + n), t0 = Date.now();
      const gs = Array(200).fill(0).map(() => guloso(P, r)), melhor = Math.min(...gs), medio = gs.reduce((a, b) => a + b, 0) / gs.length;
      const { val, estados, lb } = exato(P, melhor + 1, LIMITE);
      console.log(`${n} | ${p} | ${s} | ${P.M} | ${cota(P, 0n)} | ${val === null ? 'entre ' + lb + ' e ' + melhor : val} | ${melhor} | ${medio.toFixed(1)} | ${estados} | ${Date.now() - t0}`); } }
} else if (modo === 'igualdade') {   // hipótese: mínimo de ruins = M − α(Γ) (a cota em S = ∅) — todos os grafos n ≤ 6, amostra n = 7..9
  for (const n of [4, 5, 6, 7, 8, 9]) { const pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]);
    const tot = 2 ** pares.length, amostra = n <= 6 ? null : 400, r = rng(500 + n); let t = 0, ig = 0, dmax = 0; const contra = [];
    for (let q = 0; q < (amostra || tot); q++) { const E = amostra ? Math.floor(r() * tot) : q, g = Array(n).fill(0);
      pares.forEach(([i, j], k) => { if (Math.floor(E / 2 ** k) % 2) { g[i] |= 1 << j; g[j] |= 1 << i; } });
      const P = preparar(g); if (amostra && P.M > 16) continue; t++; const lb = cota(P, 0n), e = ARESTA.minRuins(g, 'aresta');
      dmax = Math.max(dmax, e - lb); if (lb === e) ig++; else if (contra.length < 3) contra.push(JSON.stringify(g) + ' piso ' + lb + ' min ' + e); }
    console.log('n=' + n + (amostra ? ' amostra (M<=16) ' : ' todos ') + t + ' | minimo = M - alfa(Gamma) em ' + ig + ' | maior diferenca ' + dmax + (contra.length ? ' | contraexemplos: ' + contra.join(' ; ') : '')); }
} else if (modo !== 'lib') console.log('uso: conferir | igualdade | medir "n:p:sementes;..." [LIMITE_ESTADOS]');
