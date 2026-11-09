// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-janela
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Pedido do Guilherme: "descubra o quanto essa janela cresce" (aresta-pascal-vizinhanca-2026-11-08.md §5e).
// Janela de G, w(G) = menor k tal que existe ordem de K_n até G em que todo passo tira um conjunto F de arestas com
// |V(F)| ≤ k e todo passo é bom (número do passo avaliado antes dele, como no §5d). w(G) ≤ n sempre: um passo só,
// em K_n, tem toda vizinhança comum clique.
// Piso (§5e): se u, v não são vizinhos e N(u) ∩ N(v) tem conjunto independente de tamanho s ≥ 2, então w(G) ≥ s + 2.
// Uso: node aresta-janela.js pequeno      (janela exata x piso, n ≤ 7, até 9 não-arestas)
//      node aresta-janela.js grande "n:p;..." [arquivos DIMACS ...]   (piso s + 2 em grafo grande)
const fs = require('fs'), path = require('path');
function rng(sem) { let s = sem >>> 0 || 1; return () => ((s = (s ^ (s << 13)) >>> 0, s = (s ^ (s >>> 17)) >>> 0, s = (s ^ (s << 5)) >>> 0) / 4294967296); }
const pc = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
// ---- parte exata, máscaras Number ----
const ehClique = (h, S) => { let x = S; while (x) { const v = 31 - Math.clz32(x); x &= ~(1 << v); if (x & ~h[v]) return false; } return true; };
const viz = (h, T) => { let S = -1 >>> 0, x = T; while (x) { const v = 31 - Math.clz32(x); x &= ~(1 << v); S &= h[v]; } return (S & ~T) >>> 0; };
function passoBom(h, F) { for (let m = 1; m < 1 << F.length; m++) { let T = 0; for (let i = 0; i < F.length; i++) if (m >> i & 1) T |= 1 << F[i][0] | 1 << F[i][1];
    if (ehClique(h, T) && !ehClique(h, viz(h, T))) return false; } return true; }
function fechaCom(g, k) { const n = g.length, ne = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!(g[i] >> j & 1)) ne.push([i, j]);
  const M = ne.length, falha = new Set(), cheio = 2 ** n - 1;
  const grafo = S => { const h = Array(n).fill(0).map((_, i) => (cheio & ~(1 << i)) >>> 0); for (let t = 0; t < M; t++) if (S >> t & 1) { const [u, v] = ne[t]; h[u] &= ~(1 << v); h[v] &= ~(1 << u); } return h; };
  const vf = ne.map(([u, v]) => 1 << u | 1 << v);
  const dfs = S => { if (S === 2 ** M - 1) return true; if (falha.has(S)) return false; const h = grafo(S), pend = []; for (let t = 0; t < M; t++) if (!(S >> t & 1)) pend.push(t);
    for (let m = 1; m < 1 << pend.length; m++) { let V = 0; const F = []; for (let i = 0; i < pend.length; i++) if (m >> i & 1) { V |= vf[pend[i]]; F.push(ne[pend[i]]); }
      if (pc(V) > k) continue; if (!passoBom(h, F)) continue; let T = S; for (let i = 0; i < pend.length; i++) if (m >> i & 1) T |= 1 << pend[i]; if (dfs(T)) return true; }
    falha.add(S); return false; };
  return dfs(0); }
function janela(g) { for (let k = 2; k <= g.length; k++) if (fechaCom(g, k)) return k; return g.length; }
function alfaN(h, S) { let best = 0; const rec = (P, t) => { if (t > best) best = t; if (t + pc(P) <= best) return; let Q = P; while (Q) { const v = 31 - Math.clz32(Q); Q &= ~(1 << v); rec(Q & ~h[v], t + 1); if (t + 1 + pc(Q) <= best) return; } }; rec(S, 0); return best; }
function pisoN(g) { const n = g.length; let s = 0; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!(g[u] >> v & 1)) s = Math.max(s, alfaN(g, g[u] & g[v])); return s >= 2 ? s + 2 : 2; }
function cordal(h) { const n = h.length; let vivo = 2 ** n - 1;
  for (;;) { if (!vivo) return true; let a = -1; for (let v = 0; v < n; v++) if (vivo >> v & 1 && ehClique(h, h[v] & vivo)) { a = v; break; } if (a < 0) return false; vivo &= ~(1 << a); } }
// ---- parte grande, BigInt ----
const B1 = 1n, Z = 0n, M32 = 0xffffffffn, bit = i => B1 << BigInt(i);
const pc32 = x => { x -= (x >>> 1) & 0x55555555; x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24; };
const pcB = x => { let c = 0; while (x) { c += pc32(Number(x & M32)); x >>= 32n; } return c; };
const baixo = x => { let k = 0; while (!(x & M32)) { x >>= 32n; k += 32; } const w = Number(x & M32); return k + 31 - Math.clz32(w & -w); };
function alfaB(g, S, alvo) {   // maior independente dentro de S (B&B com cota por cobertura gulosa de cliques)
  let best = 0;
  const cota = P => { let U = P, k = 0; while (U) { k++; let Q = U; while (Q) { const v = baixo(Q); Q &= g[v]; U &= ~bit(v); Q &= ~bit(v); } } return k; };
  const rec = (P, t) => { if (t > best) best = t; if (!P || best >= alvo) return; if (t + cota(P) <= best) return;
    let Q = P; while (Q) { const v = baixo(Q); Q &= ~bit(v); rec(Q & ~g[v], t + 1); if (best >= alvo) return; } };
  rec(S, 0); return best; }
const aleatB = (n, p, s) => { const r = rng(s), g = Array(n).fill(Z); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { g[i] |= bit(j); g[j] |= bit(i); } return g; };
function lerDimacs(arq) { const buf = fs.readFileSync(arq); let n = 0, g; const poe = (i, j) => { g[i] |= bit(j); g[j] |= bit(i); };
  if (arq.endsWith('.b')) { const nl = buf.indexOf(10), L = Number(buf.slice(0, nl).toString()), pre = buf.slice(nl + 1, nl + 1 + L).toString();
    n = Number(/^p\s+\S+\s+(\d+)/m.exec(pre)[1]); g = Array(n).fill(Z); let q = nl + 1 + L;
    for (let i = 0; i < n; i++) { for (let j = 0; j < i; j++) if (buf[q + (j >> 3)] & (128 >> (j & 7))) poe(i, j); q += (i >> 3) + 1; } }
  else for (const lin of buf.toString().split(/\r?\n/)) { const t = lin.trim().split(/\s+/); if (t[0] === 'p') { n = Number(t[2]); g = Array(n).fill(Z); } else if (t[0] === 'e' && t[1] !== t[2]) poe(t[1] - 1, t[2] - 1); }
  return { n, g }; }
// piso em grafo grande: maior α(N(u) ∩ N(v)) sobre pares não vizinhos; até maxPares pares (os de maior vizinhança comum)
function pisoB(n, g, maxPares) { const pares = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!(g[u] & bit(v))) pares.push([u, v, pcB(g[u] & g[v])]);
  pares.sort((a, b) => b[2] - a[2]); let s = 0, usados = 0;
  for (const [u, v, c] of pares.slice(0, maxPares)) { if (c <= s) break; usados++; s = Math.max(s, alfaB(g, g[u] & g[v], c)); }
  return { s, usados, total: pares.length, cnMax: pares.length ? pares[0][2] : 0 }; }
const modo = process.argv[2];
if (modo === 'pequeno') {
  console.log('n | grafos testados | janela = piso | janela > piso | janela < piso (impossivel) | distribuicao da janela | cordais com janela 2');
  for (const n of [4, 5, 6, 7]) { const pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]);
    const r = rng(n * 1009), dist = {}, maior = []; let t = 0, ig = 0, ac = 0, ab = 0, cord = 0, cordOk = 0;
    const lim = n <= 5 ? 2 ** pares.length : 3000;
    for (let z = 0; z < lim && t < 600; z++) { const E = n <= 5 ? z : Math.floor(r() * 2 ** pares.length), g = Array(n).fill(0);
      pares.forEach(([i, j], k) => { if (E >> k & 1) { g[i] |= 1 << j; g[j] |= 1 << i; } });
      if (pares.length - pc(E) > 9) continue; t++;
      const w = janela(g), lb = pisoN(g); dist[w] = (dist[w] || 0) + 1; if (w === lb) ig++; else if (w > lb) { ac++; if (maior.length < 3) maior.push(JSON.stringify(g) + ' w=' + w + ' piso=' + lb); } else ab++;
      if (cordal(g)) { cord++; if (w === 2) cordOk++; } }
    console.log(`${n} | ${t} | ${ig} | ${ac} | ${ab} | ${JSON.stringify(dist)} | ${cordOk} de ${cord}`); if (maior.length) console.log('   janela > piso, exemplos:', maior.join(' ; ')); }
} else if (modo === 'familias') {   // janela exata de famílias fixas
  const ciclo = m => Array(m).fill(0).map((_, i) => (1 << ((i + 1) % m)) | (1 << ((i + m - 1) % m)));
  const k2s = s => { const n = s + 2, g = Array(n).fill(0); for (let x = 2; x < n; x++) for (const a of [0, 1]) { g[a] |= 1 << x; g[x] |= 1 << a; } return g; };
  const casos = [['C4', ciclo(4)], ['C5', ciclo(5)], ['C6', ciclo(6)], ['K_{2,2}', k2s(2)], ['K_{2,3}', k2s(3)], ['K_{2,4}', k2s(4)]];
  for (const [nome, g] of casos) { const t0 = Date.now(); console.log(`${nome} | n=${g.length} | janela ${janela(g)} | piso K2s ${pisoN(g)} | ${Date.now() - t0} ms`); }
} else if (modo === 'grande') {
  const maxPares = Number(process.env.PARES || 4000), casos = [];
  for (const s of (process.argv[3] || '').split(';').filter(Boolean)) { const [n, p] = s.split(':').map(Number); casos.push([`G(${n},${p})`, n, p, aleatB(n, p, n * 31 + 1)]); }
  for (const arq of process.argv.slice(4)) { const { n, g } = lerDimacs(arq); let m = 0; for (let i = 0; i < n; i++) m += pcB(g[i]); casos.push([path.basename(arq), n, m / (n * (n - 1)), g]); }
  console.log('grafo | n | p | maior viz. comum de nao-vizinhos | pares olhados | s (maior K_{2,s}) | piso da janela s+2 | ms');
  for (const [nome, n, p, g] of casos) { const t0 = Date.now(), r = pisoB(n, g, maxPares);
    console.log(`${nome} | ${n} | ${p.toFixed(3)} | ${r.cnMax} | ${r.usados} de ${r.total} | ${r.s} | ${r.s >= 2 ? r.s + 2 : 2} | ${Date.now() - t0}`); }
} else console.log('uso: pequeno | grande "n:p;..." [arquivos DIMACS]');
