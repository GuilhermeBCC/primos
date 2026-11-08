// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.literatura-bbmc-variantes
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Pedido do Guilherme: buscar e testar técnicas da literatura. Reimplementação (em bits, BigInt) dos algoritmos
// de San Segundo, Nikolaev, Batsyn e Pardalos, "Improved Infra-Chromatic Bound for Exact Maximum Clique Search",
// Informatica 27(2):463–487, 2016, DOI 10.15388/Informatica.2016.95 [LIDO — pp. 463–478: §1–§4, Alg. 1–8]
// [relato: referência lida no cabeçalho do PDF, renderizado como imagem]:
//   STD      REFCLQ + UPPERBOUND padrão (Alg. 1, 2), ordem minimum-degree-last, limiar k_min    (≈ BBMC)
//   STD+R    + DO_RECOL (Alg. 3, recoloração de MCS/BBMCR)                                        (≈ BBMCR)
//   SEL      REFCLQ_S + UPPERBOUND_S (Alg. 4, 5): coloração seletiva                               (≈ BBMCL)
//   SEL+X    + DO_ITER/FILTER_INFRACHROM_S (Alg. 6, 7): cota infra-cromática                       (≈ BBMCX_S)
//   SEL+XR   + FILTER_RECOL_INFRACHROM_S (Alg. 8): recoloração + infra-cromática                   (≈ BBMCXR_S)
// e o "nosso BBMC" de meio-a-meio-vs-bbmc.js (grau decrescente, coloração inteira em todo nó).
// Limiar: k_min = |S_max| − |S| + 1 com S já contendo v (cor c só melhora se |S| + c > |S_max|); lendo o Alg. 1
// o texto parece dar |S_max| − |S|, que deixa passar uma cor a mais — conferido contra força bruta abaixo.
// Unidade: cada primitiva sobre uma palavra (AND, AND-NOT, OR, menor/maior bit, teste de vazio/unitário) conta 1.
// Não é a implementação dos autores: comparar com o código deles (X14) continua pendente.
function rng(sem) { let s = sem >>> 0 || 1; return () => ((s = (s ^ (s << 13)) >>> 0, s = (s ^ (s >>> 17)) >>> 0, s = (s ^ (s << 5)) >>> 0) / 4294967296); }
const vazio = n => [...Array(n)].map(() => Array(n).fill(false));
const liga = (a, i, j) => { a[i][j] = a[j][i] = true; };
const aleat = p => (n, s) => { const r = rng(s), a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) liga(a, i, j); return a; };
const fam = {
  'G(n,0.5)': aleat(.5), 'G(n,0.7)': aleat(.7), 'G(n,0.9)': aleat(.9),
  'Kn-emp': n => { const a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (!(j === i + 1 && i % 2 === 0)) liga(a, i, j); return a; },
  'Kn-C3s': n => { const a = vazio(n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (Math.floor(i / 3) !== Math.floor(j / 3)) liga(a, i, j); return a; },
  'plantado': (n, s) => { const r = rng(s), a = vazio(n), k = Math.floor(n / 3); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < .5 || j < k) liga(a, i, j); return a; },
};
const CAP = Number(process.env.CAP || 3e7); class Teto extends Error {}
const B1 = 1n, Z = 0n, bit = i => B1 << BigInt(i);
const M32 = 0xffffffffn, alto = x => { const h = Number(x >> 32n); return h ? 63 - Math.clz32(h) : 31 - Math.clz32(Number(x & M32)); }, baixo = x => alto(x & -x);
function bruta(n, adj) { let best = 0;
  for (let S = 1; S < 2 ** n; S++) { const v = []; for (let i = 0; i < n; i++) if (S >> i & 1) v.push(i); if (v.length <= best) continue;
    let ok = true; for (let x = 0; x < v.length && ok; x++) for (let y = x + 1; y < v.length; y++) if (!adj[v[x]][v[y]]) { ok = false; break; }
    if (ok) best = v.length; } return best; }
// ordem minimum-degree-last: tira o de menor grau e põe no fim; devolve N em bits na nova ordem
function preparar(n, adj, ordemMDL) {
  let ordem;
  if (ordemMDL) { const vivo = Array(n).fill(true), grau = adj.map(r => r.filter(Boolean).length), fim = [];
    for (let t = 0; t < n; t++) { let m = -1; for (let v = 0; v < n; v++) if (vivo[v] && (m < 0 || grau[v] < grau[m])) m = v;
      vivo[m] = false; fim.push(m); for (let w = 0; w < n; w++) if (vivo[w] && adj[m][w]) grau[w]--; }
    ordem = fim.reverse(); }                                   // primeiro removido = último da ordem
  else ordem = [...Array(n).keys()].sort((a, b) => adj[b].filter(Boolean).length - adj[a].filter(Boolean).length);
  return ordem.map(u => ordem.reduce((m, w, j) => w !== u && adj[u][w] ? m | bit(j) : m, Z));
}
// ---------- nosso BBMC (meio-a-meio-vs-bbmc.js) ----------
function nossoBBMC(n, adj) { const N = preparar(n, adj, false); let ops = 0, best = 0;
  const desce = (P, tam) => { if (ops > CAP) throw new Teto(); if (tam > best) best = tam; const vs = [], cor = []; let U = P, k = 0;
    while (U) { k++; let Q = U; ops++; while (Q) { const v = baixo(Q); ops++; Q &= ~N[v] & ~bit(v); U &= ~bit(v); ops += 2; vs.push(v); cor.push(k); } }
    let R = P; for (let i = vs.length - 1; i >= 0; i--) { if (tam + cor[i] <= best) return; const v = vs[i]; ops++; desce(R & N[v], tam + 1); R &= ~bit(v); ops++; } };
  desce((B1 << BigInt(n)) - B1, 0); return { omega: best, ops }; }
// ---------- moldura padrão (Alg. 1, 2, 3) ----------
function padrao(n, adj, recol) { const N = preparar(n, adj, true); let ops = 0, best = 0;
  const um = x => (ops++, x !== Z && (x & (x - B1)) === Z);    // |x| = 1
  const doRecol = (v, C, kmin) => {                            // Alg. 3; C[1..kmin-1]
    for (let k1 = 1; k1 <= kmin - 2; k1++) { const x = C[k1] & N[v]; ops++;
      if (um(x)) { const w = alto(x);
        for (let k2 = k1 + 1; k2 <= kmin - 1; k2++) { ops++; if ((C[k2] & N[w]) === Z) { C[k1] = (C[k1] | bit(v)) & ~bit(w); C[k2] |= bit(w); ops += 3; return true; } } }
      else if (x === Z) { C[k1] |= bit(v); ops++; return true; } }
    return false; };
  const upper = (Uv, kmin) => { let U = Uv, k = 1; const C = [], L = [], cor = [];   // Alg. 2
    while (U) { let Q = U, cls = Z; ops++;
      while (Q) { const v = baixo(Q); ops++; Q &= ~bit(v); U &= ~bit(v); ops += 2;
        if (k >= kmin && recol && doRecol(v, C, kmin)) continue;
        cls |= bit(v); Q &= ~N[v]; ops += 2; }
      C[k] = cls; k++; }
    for (let i = kmin; i < k; i++) { let x = C[i]; while (x) { const v = baixo(x); x &= ~bit(v); ops += 2; L.push(v); cor.push(i); } }
    return { L, cor }; };
  const refclq = (U, S, L, cor) => {                            // Alg. 1
    if (ops > CAP) throw new Teto();
    for (let i = L.length - 1; i >= 0; i--) { const v = L[i];
      if (S + cor[i] <= best) return;
      U &= ~bit(v); const Uv = U & N[v]; ops += 2;
      if (Uv) { const kmin = Math.max(best - (S + 1) + 1, 1), r = upper(Uv, kmin); refclq(Uv, S + 1, r.L, r.cor); }
      else if (S + 1 > best) best = S + 1; } };
  const Delta = Math.max(...N.map(x => x.toString(2).split('1').length - 1));
  const L0 = [...Array(n).keys()], c0 = L0.map(i => Math.min(i + 1, Delta + 1));
  refclq((B1 << BigInt(n)) - B1, 0, L0, c0); return { omega: best, ops }; }
// ---------- moldura seletiva (Alg. 4–8) ----------
function seletiva(n, adj, filtro) { const N = preparar(n, adj, true); let ops = 0, best = 0;
  const um = x => (ops++, x !== Z && (x & (x - B1)) === Z);
  const fX = (v, C, kmin, F) => {                               // Alg. 7
    for (let k1 = 1; k1 <= kmin - 1; k1++) { if (F.has(k1)) continue; const x = C[k1] & N[v]; ops++;
      if (um(x)) { const w = alto(x);
        for (let k2 = 1; k2 <= kmin - 1; k2++) { if (k2 === k1 || F.has(k2)) continue; ops += 2;
          if ((C[k2] & N[w] & N[v]) === Z) { F.add(k1); F.add(k2); return true; } } } }
    return false; };
  const fXR = (v, C, kmin, F) => {                              // Alg. 8
    for (let k1 = 1; k1 <= kmin - 1; k1++) { if (F.has(k1)) continue; const x = C[k1] & N[v]; ops++;
      if (um(x)) { const w = alto(x);
        for (let k2 = 1; k2 <= kmin - 1; k2++) { if (k2 === k1 || F.has(k2)) continue; const y = C[k2] & N[w]; ops++;
          if (y !== Z) { ops++; if ((y & N[v]) === Z) { F.add(k1); F.add(k2); return true; } }
          else { C[k1] = (C[k1] | bit(v)) & ~bit(w); C[k2] |= bit(w); ops += 3; return true; } } }
      else if (x === Z) { C[k1] |= bit(v); ops++; return true; } }
    return false; };
  const upperS = (Uv, kmin) => { let U = Uv; const C = [];       // Alg. 5
    for (let k = 1; k < kmin && U; k++) { let Q = U, cls = Z; ops++;
      while (Q) { const v = baixo(Q); ops++; cls |= bit(v); Q &= ~N[v] & ~bit(v); U &= ~bit(v); ops += 3; }
      C[k] = cls; }
    let L = U;
    if (filtro && L) { const F = new Set(); let x = L;              // Alg. 6 (DO_ITER), em ordem de índice
      while (x) { const v = baixo(x); x &= ~bit(v); ops += 2; if ((filtro === 'X' ? fX : fXR)(v, C, Math.min(kmin, C.length), F)) { L &= ~bit(v); ops++; } } }
    return L; };
  const refclqS = (U, S, L) => {                                // Alg. 4
    if (ops > CAP) throw new Teto();
    while (L) { const v = alto(L); L &= ~bit(v); U &= ~bit(v); const Uv = U & N[v]; ops += 4;
      if (Uv) { const kmin = Math.max(best - (S + 1) + 1, 1), Lv = upperS(Uv, kmin); if (Lv) refclqS(Uv, S + 1, Lv); }
      else if (S + 1 > best) best = S + 1; } };
  const T = (B1 << BigInt(n)) - B1; refclqS(T, 0, T); return { omega: best, ops }; }

const metodos = {
  'nosso BBMC': nossoBBMC, 'STD': (n, a) => padrao(n, a, false), 'STD+R': (n, a) => padrao(n, a, true),
  'SEL': (n, a) => seletiva(n, a, null), 'SEL+X': (n, a) => seletiva(n, a, 'X'), 'SEL+XR': (n, a) => seletiva(n, a, 'XR'),
};
let ok = 0, tot = 0;
for (let n = 2; n <= 16; n++) for (const f of Object.values(fam)) for (let s = 0; s < 3; s++) { const adj = f(n, n * 31 + s + 1), o = bruta(n, adj);
  tot++; if (Object.values(metodos).every(m => m(n, adj).omega === o)) ok++; }
console.log('conferencia: omega dos 6 metodos = forca bruta em', ok, 'de', tot);
const nomes = Object.keys(metodos);
console.log('n | grafo | omega | ' + nomes.join(' | ') + ' | melhor');
// n <= 64: alto() lê no máximo duas palavras de 32 bits
const ns = process.argv[2] ? process.argv[2].split(',').map(Number) : [40, 56, 80, 100];
const filtroFam = process.argv[3] ? process.argv[3].split(";") : null;   // nomes têm vírgula: separar por ;
for (const n of ns) for (const [nome, f] of Object.entries(fam)) { if (filtroFam && !filtroFam.includes(nome)) continue; const adj = f(n, n * 31 + 1);
  const r = nomes.map(m => { try { return metodos[m](n, adj); } catch (e) { if (e instanceof Teto) return { omega: null, ops: Infinity }; throw e; } }); if (new Set(r.filter(x => x.omega !== null).map(x => x.omega)).size > 1) console.log('DIVERGE', n, nome, r.map(x => x.omega));
  const m = r.reduce((a, x, i) => x.ops < r[a].ops ? i : a, 0);
  console.log(`${n} | ${nome} | ${(r.find(x => x.omega !== null) || {}).omega} | ${r.map(x => x.ops === Infinity ? '>' + CAP : x.ops).join(' | ')} | ${nomes[m]}`); }
