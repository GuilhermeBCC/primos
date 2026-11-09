// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-multipartida
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-09
// Pedido do Guilherme ("Sim, testa", sobre deixar o número da aresta ter sinal; eth-tensores-2026-11-08.md §3.2).
// Se a vizinhança comum S da aresta tirada é multipartida completa, com partes de tamanhos s_1..s_r (cada parte
// sem arestas dentro, toda parte ligada a toda outra), então C(G[S]) = Π (1 + s_i x): escolhe-se no máximo um
// vértice por parte. O número da aresta é x² · Π (1 + s_i x): uma lista de inteiros pequenos. A linha de Pascal é o
// caso de todas as partes com tamanho 1. É a forma fechada da soma com sinal (1+x)^c − x²(1+x)^(c−2) + ...
// Pergunta: com esse número mais largo, o C4 deixa de travar? Quem fecha? Quantas ruins sobram em grafo grande?
// Uso: node aresta-multipartida.js conferir | fecha | minimo | grande "n:p;..." [arquivos DIMACS]
const fs = require('fs'), path = require('path');
function rng(sem) { let s = sem >>> 0 || 1; return () => ((s = (s ^ (s << 13)) >>> 0, s = (s ^ (s >>> 17)) >>> 0, s = (s ^ (s << 5)) >>> 0) / 4294967296); }
const B1 = 1n, Z = 0n, M32 = 0xffffffffn, bit = i => B1 << BigInt(i);
const pc32 = x => { x -= (x >>> 1) & 0x55555555; x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24; };
const pc = x => { let c = 0; while (x) { c += pc32(Number(x & M32)); x >>= 32n; } return c; };
const baixo = x => { let k = 0; while (!(x & M32)) { x >>= 32n; k += 32; } const w = Number(x & M32); return k + 31 - Math.clz32(w & -w); };
const ehClique = (h, S) => { let x = S; while (x) { const v = baixo(x); x &= ~bit(v); if (x & ~h[v]) return false; } return true; };
// partes da multipartida completa, ou null
function partes(h, S) { const r = []; let R = S;
  while (R) { const v = baixo(R), C = S & ~h[v]; let x = C; while (x) { const w = baixo(x); x &= ~bit(w); if ((S & ~h[w]) !== C) return null; } r.push(pc(C)); R &= ~C; }
  return r; }
const aleat = (n, p, s) => { const r = rng(s), g = Array(n).fill(Z); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { g[i] |= bit(j); g[j] |= bit(i); } return g; };
const completo = n => Array(n).fill(0).map((_, i) => ((B1 << BigInt(n)) - B1) & ~bit(i));
const naoArestas = g => { const r = []; for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) if (!(g[i] & bit(j))) r.push([i, j]); return r; };
function polC(h, S) { const a = []; const rec = (P, k) => { a[k] = (a[k] || 0) + 1; let Q = P; while (Q) { const v = baixo(Q); Q &= ~bit(v); rec(Q & h[v], k + 1); } }; rec(S, 0); return a; }
const prodPartes = ps => ps.reduce((a, s) => { const b = Array(a.length + 1).fill(0); a.forEach((c, k) => { b[k] += c; b[k + 1] += c * s; }); return b; }, [1]);
const pascal = c => prodPartes(Array(c).fill(1));
const boa = (h, u, v, regra) => { const S = h[u] & h[v]; return regra === 'clique' ? ehClique(h, S) : partes(h, S) !== null; };
function minRuins(g, regra) { const n = g.length, ne = naoArestas(g), m = ne.length, alvo = 2 ** m - 1, dist = new Map([[0, 0]]), dq = [0];
  const grafo = S => { const h = completo(n); for (let k = 0; k < m; k++) if (S >> k & 1) { const [u, v] = ne[k]; h[u] &= ~bit(v); h[v] &= ~bit(u); } return h; };
  while (dq.length) { const S = dq.shift(), d = dist.get(S); if (S === alvo) return d; const h = grafo(S);
    for (let k = 0; k < m; k++) if (!(S >> k & 1)) { const [u, v] = ne[k], c = boa(h, u, v, regra) ? 0 : 1, T = S | 1 << k, dt = dist.get(T);
      if (dt === undefined || d + c < dt) { dist.set(T, d + c); c ? dq.push(T) : dq.unshift(T); } } }
  return null; }
function guloso(n, g, regra) { const h = completo(n), pend = naoArestas(g), ruins = []; let boas = 0;
  while (pend.length) { let k = -1, kr = -1, m = Infinity;
    for (let i = 0; i < pend.length; i++) { const [u, v] = pend[i]; if (boa(h, u, v, regra)) { k = i; break; } const c = pc(h[u] & h[v]); if (c < m) { m = c; kr = i; } }
    const j = k >= 0 ? k : kr, [u, v] = pend[j]; pend[j] = pend[pend.length - 1]; pend.pop();
    if (k >= 0) boas++; else ruins.push(pc(h[u] & h[v])); h[u] &= ~bit(v); h[v] &= ~bit(u); }
  return { ruins, boas }; }
function lerDimacs(arq) { const buf = fs.readFileSync(arq); let n = 0, g; const poe = (i, j) => { g[i] |= bit(j); g[j] |= bit(i); };
  if (arq.endsWith('.b')) { const nl = buf.indexOf(10), L = Number(buf.slice(0, nl).toString()), pre = buf.slice(nl + 1, nl + 1 + L).toString();
    n = Number(/^p\s+\S+\s+(\d+)/m.exec(pre)[1]); g = Array(n).fill(Z); let q = nl + 1 + L;
    for (let i = 0; i < n; i++) { for (let j = 0; j < i; j++) if (buf[q + (j >> 3)] & (128 >> (j & 7))) poe(i, j); q += (i >> 3) + 1; } }
  else for (const lin of buf.toString().split(/\r?\n/)) { const t = lin.trim().split(/\s+/); if (t[0] === 'p') { n = Number(t[2]); g = Array(n).fill(Z); } else if (t[0] === 'e' && t[1] !== t[2]) poe(t[1] - 1, t[2] - 1); }
  return { n, g }; }
const modo = process.argv[2];
if (modo === 'conferir') {   // (1) C(multipartida) = Π(1 + s x); (2) telescópio com números multipartidos = força bruta
  let ok1 = 0, t1 = 0, ok2 = 0, t2 = 0;
  for (let n = 3; n <= 11; n++) for (const p of [.3, .5, .7, .9]) for (let s = 1; s <= 4; s++) { const g = aleat(n, p, n * 53 + s * 7 + p * 10), ne = naoArestas(g), r = rng(n * 3 + s);
    // (1) em toda vizinhança comum multipartida que aparecer numa ordem aleatória
    let h = completo(n), soma = pascal(n).slice(), so = true; t2++;
    for (const [u, v] of ne.sort(() => r() - .5)) { const S = h[u] & h[v], ps = partes(h, S), c = polC(h, S);
      if (ps) { t1++; const f = prodPartes(ps); if (f.length === c.length && f.every((x, k) => x === c[k])) ok1++; else console.log('ERRO produto', n, p, s); }
      for (let k = 0; k < c.length; k++) soma[k + 2] = (soma[k + 2] || 0) - c[k]; h[u] &= ~bit(v); h[v] &= ~bit(u); }
    const ref = polC(g, (B1 << BigInt(n)) - B1); if (ref.every((x, k) => x === soma[k]) && soma.slice(ref.length).every(x => !x)) ok2++; else console.log('ERRO telescopio', n, p, s); }
  console.log('conferencia: C(multipartida) = produto (1 + s x) em', ok1, 'de', t1, '| telescopio = forca bruta em', ok2, 'de', t2, '(n=3..11)');
} else if (modo === 'fecha') {
  for (const n of [4, 5, 6]) { const pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]);
    let tot = 0, fc = 0, fm = 0; const contra = [];
    for (let E = 0; E < 2 ** pares.length; E++) { const g = Array(n).fill(Z); pares.forEach(([i, j], k) => { if (E >> k & 1) { g[i] |= bit(j); g[j] |= bit(i); } });
      tot++; const a = minRuins(g, 'clique') === 0, b = minRuins(g, 'multi') === 0; fc += a; fm += b; if (!b && contra.length < 3) contra.push(g.map(Number)); }
    console.log(`n=${n}: grafos ${tot} | fecham com Pascal (clique) ${fc} | fecham com multipartido ${fm} | exemplos que nao fecham: ${contra.map(x => JSON.stringify(x)).join(' ')}`); }
} else if (modo === 'minimo') {
  console.log('n | p | grafos | soma min ruins: clique | multipartido');
  for (const n of [6, 7, 8]) for (const p of [.4, .6, .8]) { let t = 0, a = 0, b = 0;
    for (let s = 1; s <= 60 && t < 30; s++) { const g = aleat(n, p, n * 389 + s * 17 + p * 10); if (naoArestas(g).length > 16) continue; t++; a += minRuins(g, 'clique'); b += minRuins(g, 'multi'); }
    console.log(`${n} | ${p} | ${t} | ${a} | ${b}`); }
} else if (modo === 'grande') {
  const casos = [];
  for (const s of (process.argv[3] || '').split(';').filter(Boolean)) { const [n, p] = s.split(':').map(Number); casos.push([`G(${n},${p})`, n, aleat(n, p, n * 31 + 1)]); }
  for (const arq of process.argv.slice(4)) { const { n, g } = lerDimacs(arq); casos.push([path.basename(arq), n, g]); }
  console.log('grafo | n | M | ruins guloso clique | /M | ruins guloso multipartido | /M | ms');
  for (const [nome, n, g] of casos) { const t0 = Date.now(), a = guloso(n, g, 'clique').ruins.length, b = guloso(n, g, 'multi').ruins.length, M = naoArestas(g).length;
    console.log(`${nome} | ${n} | ${M} | ${a} | ${(a / M).toFixed(3)} | ${b} | ${(b / M).toFixed(3)} | ${Date.now() - t0}`); }
} else if (modo === 'piso' || modo === 'piso-conferir') {
  // Piso para a regra multipartida, qualquer ordem. H = arestas tiradas. Um P3 induzido de H é a–c–b com ac, bc em H
  // e ab em G. Se dois P3 induzidos A e B de H têm as 9 ligações entre eles em G, o P3 que se completa por último
  // tem, na vizinhança comum da sua última aresta, o outro P3 já completo: a vizinhança não é multipartida, passo
  // ruim. Pares (A, B) com as 4 arestas disjuntas de outros pares forçam ruins distintas: um empacotamento é piso.
  const piso = (n, g, voltas = 2) => { const Hn = g.map((m, v) => ((B1 << BigInt(n)) - B1) & ~m & ~bit(v)); let melhor = 0;
    for (let t = 0; t < voltas; t++) { const r = rng(t * 131 + n), used = Array(n).fill(Z), ordC = [...Array(n).keys()].sort(() => r() - .5); let k = 0;
      const livre = (a, b) => !(used[a] & bit(b));
      const usa = (a, b) => { used[a] |= bit(b); used[b] |= bit(a); };
      for (const c of ordC) { let X = Hn[c] & ~used[c];
        while (X) { const a = baixo(X); X &= ~bit(a); let Y = X & g[a]; let feito = false;
          while (Y && !feito) { const b = baixo(Y); Y &= ~bit(b); if (!livre(c, a) || !livre(c, b)) break;
            const J = g[a] & g[b] & g[c];   // vértices ligados em G aos três de A
            let Cs = J; while (Cs && !feito) { const c2 = baixo(Cs); Cs &= ~bit(c2); let X2 = Hn[c2] & J & ~used[c2];
              while (X2 && !feito) { const a2 = baixo(X2); X2 &= ~bit(a2); const Y2 = X2 & g[a2]; if (Y2) { const b2 = baixo(Y2); usa(c, a); usa(c, b); usa(c2, a2); usa(c2, b2); k++; feito = true; } } } }
          if (!livre(c, a)) X &= ~used[c]; } }
      if (k > melhor) melhor = k; }
    return melhor; };
  if (modo === 'piso-conferir') { let ok = 0, t = 0;
    for (const n of [6, 7, 8]) for (const p of [.4, .6, .8]) for (let s = 1; s <= 60; s++) { const g = aleat(n, p, n * 389 + s * 17 + p * 10); if (naoArestas(g).length > 16) continue; t++;
      const lb = piso(n, g), e = minRuins(g, 'multi'); if (lb <= e) ok++; else console.log('ERRO piso', n, p, s, lb, e); }
    console.log('conferencia: piso multipartido <= minimo exato em', ok, 'de', t);
  } else { const casos = [];
    for (const s of (process.argv[3] || '').split(';').filter(Boolean)) { const [n, p] = s.split(':').map(Number); casos.push([`G(${n},${p})`, n, aleat(n, p, n * 31 + 1)]); }
    for (const arq of process.argv.slice(4)) { const { n, g } = lerDimacs(arq); casos.push([path.basename(arq), n, g]); }
    console.log('grafo | n | M | piso ruins multipartido | /M | ms');
    for (const [nome, n, g] of casos) { const t0 = Date.now(), lb = piso(n, g), M = naoArestas(g).length; console.log(`${nome} | ${n} | ${M} | ${lb} | ${(lb / M).toFixed(3)} | ${Date.now() - t0}`); } }
} else if (modo === 'piso2' || modo === 'piso2-conferir') {
  // Piso por contagem (2026-11-09, pedido "pode seguir para proxima ideia"). Γ: não-arestas e ~ f quando f tem as
  // duas pontas em N_G(e) (equivale a C4 induzido; relação simétrica). d(e) = grau em Γ = arestas de H em N_G(e).
  // Se e é boa (regra multipartida), as f ~ e tiradas ANTES de e formam, dentro de N_G(e), um grafo de grupos
  // (união disjunta de cliques de H), senão há P3 induzido na vizinhança. Então antes(e) ≤ K(e), com
  // K(e) ≤ |N_G(e)|·(w(e) − 1)/2 e w(e) = maior clique de H[N_G(e)], exata.
  // Somando sobre as boas I: Σ_I d = Σ_I antes + Σ_I depois ≤ Σ_I K + (arestas de Γ[I]) + e(I, B)
  //                                ≤ 2 Σ_I K + Σ_B d.
  // Logo Σ_I (d − 2K) ≤ Σ_B d, e |B| é pelo menos o menor número de não-arestas cuja soma de d cobre o resto.
  const piso2 = (n, g) => { const Hn = g.map((m, v) => ((B1 << BigInt(n)) - B1) & ~m & ~bit(v)), ne = naoArestas(g), d = [], K = [];
    // w(e) = maior clique de H em N_G(e), exata (ramifica e poda pela coloração gulosa)
    const omega = S => { let best = 0; const rec = (P, k) => { if (!P) { if (k > best) best = k; return; }
        const vs = [], cs = []; let R = P, c = 0; while (R) { c++; let Q = R; while (Q) { const v = baixo(Q); Q &= ~bit(v); R &= ~bit(v); Q &= ~Hn[v]; vs.push(v); cs.push(c); } }
        for (let i = vs.length - 1; i >= 0; i--) { if (k + cs[i] <= best) return; const v = vs[i]; rec(P & Hn[v], k + 1); P &= ~bit(v); } };
      rec(S, 0); return best; };
    for (const [u, v] of ne) { const S = g[u] & g[v]; let x = S, de = 0;
      while (x) { const a = baixo(x); x &= ~bit(a); de += pc(Hn[a] & S); }
      const w = omega(S);
      d.push(de / 2); K.push(pc(S) * Math.max(w - 1, 0) / 2); }
    // escolhe B pelos maiores (d + (d − 2K)) : trocar e de I para B soma d(e) à direita e tira d(e) − 2K(e) da esquerda
    const ord = d.map((_, i) => i).sort((i, j) => (2 * d[j] - 2 * K[j]) - (2 * d[i] - 2 * K[i]));
    let esq = d.reduce((s, x, i) => s + x - 2 * K[i], 0), dir = 0, b = 0;   // sem truncar: a desigualdade usa d − 2K com sinal
    for (const i of ord) { if (dir >= esq) break; dir += d[i]; esq -= d[i] - 2 * K[i]; b++; }   // ganho 2d − 2K, maior primeiro: mínimo de |B|
    const md = d.reduce((a, x) => a + x, 0) / d.length, mK = K.reduce((a, x) => a + x, 0) / K.length;
    return { b, M: ne.length, md, mK }; };
  if (modo === 'piso2-conferir') { let ok = 0, t = 0;
    for (const n of [6, 7, 8]) for (const p of [.4, .6, .8]) for (let s = 1; s <= 60; s++) { const g = aleat(n, p, n * 389 + s * 17 + p * 10); if (naoArestas(g).length > 16) continue; t++;
      const lb = piso2(n, g).b, e = minRuins(g, 'multi'); if (lb <= e) ok++; else console.log('ERRO piso2', n, p, s, lb, e); }
    console.log('conferencia: piso2 multipartido <= minimo exato em', ok, 'de', t);
  } else { const casos = [];
    for (const s of (process.argv[3] || '').split(';').filter(Boolean)) { const [n, p] = s.split(':').map(Number); casos.push([`G(${n},${p})`, n, aleat(n, p, n * 31 + 1)]); }
    for (const arq of process.argv.slice(4)) { const { n, g } = lerDimacs(arq); casos.push([path.basename(arq), n, g]); }
    console.log('grafo | n | M | media d (grau em Γ) | media K | piso2 ruins | /M | ms');
    for (const [nome, n, g] of casos) { const t0 = Date.now(), r = piso2(n, g); console.log(`${nome} | ${n} | ${r.M} | ${r.md.toFixed(1)} | ${r.mK.toFixed(1)} | ${r.b} | ${(r.b / r.M).toFixed(3)} | ${Date.now() - t0}`); } }
} else console.log('uso: conferir | fecha | minimo | grande "n:p;..." | piso-conferir | piso "n:p;..." | piso2-conferir | piso2 "n:p;..." [arquivos DIMACS]');
