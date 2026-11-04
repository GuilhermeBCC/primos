// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.subida-fita
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-04
// atualizado_em: 2026-11-04
// Pedido do Guilherme (2026-11-04): partir do grafo original, tirar os 4-cliques que usam aresta faltante, e ver
// "como fica a fita quando vamos subindo os cliques", tratando o 4-clique como unidade.
// Regra de subida (dedução, D1 do lab): um (k+1)-conjunto é clique se e só se TODOS os seus k-subconjuntos são cliques.
// Subida camada a camada:
//   1. LIGAR: dois k-cliques que dividem k−1 vértices (para k = 4, a ligação "4-clique: triângulo") dão um
//      candidato a (k+1)-clique: a união dos dois.
//   2. CONFERIR: o candidato só sobe se os OUTROS k−1 subconjuntos dele também estão na camada k.
// Para não ligar o mesmo par duas vezes, junta só os k-cliques com o mesmo "prefixo" (os k−1 menores vértices).
// Passo = 1 por candidato + 1 por conferência. Camada 2 vem do grafo (1 passo por par de vértices).
// ω = última camada não vazia. Referência: BK com corte por cores (mesma contagem de representacoes-4-cliques.js).
// Uso: node subida-fita.js exemplo N AUSENTES | denso N Q | emparelhamento NMAX | familia NMAX Q
'use strict';
const [modo, a1, a2] = process.argv.slice(2);
let passos = 0;
const pc = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
const bits = m => { const o = []; while (m) { const v = 31 - Math.clz32(m & -m); o.push(v); m &= m - 1; } return o; };
const nome = m => bits(m).map(v => v + 1).join('');
function subir(adj, n, mostrar) {
  const tabela = [];
  let L = []; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { passos++; if (adj[a] >> b & 1) L.push(1 << a | 1 << b); }
  tabela.push({ k: 2, vivos: L.length, cand: n * (n - 1) / 2, falhou: 0, passos });
  let k = 2;
  while (L.length) {
    const p0 = passos, S = new Set(L), grupo = new Map();
    for (const m of L) { const top = 31 - Math.clz32(m), pre = m & ~(1 << top); if (!grupo.has(pre)) grupo.set(pre, []); grupo.get(pre).push(top); }
    const prox = []; let cand = 0, falhou = 0, exFalha = null;
    for (const [pre, tops] of grupo) for (let i = 0; i < tops.length; i++) for (let j = i + 1; j < tops.length; j++) {
      passos++; cand++; const c = pre | 1 << tops[i] | 1 << tops[j]; let ok = true;
      for (const x of bits(pre)) { passos++; if (!S.has(c & ~(1 << x))) { ok = false; if (!exFalha) exFalha = [pre | 1 << tops[i], pre | 1 << tops[j], c & ~(1 << x)]; break; } }
      if (ok) prox.push(c); else falhou++;
    }
    k++;
    if (prox.length || cand) tabela.push({ k, vivos: prox.length, cand, falhou, passos: passos - p0, exFalha });
    if (!prox.length) break;
    L = prox;
    if (mostrar && k === 5) tabela[tabela.length - 1].lista = prox.map(nome);
  }
  return { omega: k - 1 >= 2 ? (L.length ? k : k - 1) : 1, tabela };
}
function cores(adj, S) { let k = 0; while (S) { k++; let livre = S, cls = 0; while (livre) { passos++; const v = 31 - Math.clz32(livre & -livre); cls |= 1 << v; livre &= ~(adj[v] | 1 << v); } S &= ~cls; } return k; }
function bk(adj, V) {
  let best = 0;
  (function rec(r, P, X) {
    passos++;
    if (!P) { if (!X) best = Math.max(best, r); return; }
    if (r + cores(adj, P) <= best) return;
    let piv = -1, m = -1; for (const u of bits(P | X)) { passos++; const g = pc(P & adj[u]); if (g > m) { m = g; piv = u; } }
    for (const v of bits(P & ~adj[piv])) { rec(r + 1, P & adj[v], X & adj[v]); P &= ~(1 << v); X |= 1 << v; }
  })(0, V, 0);
  return best;
}
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const adjDeAus = (N, aus) => { const a = new Array(N).fill((1 << N) - 1).map((x, i) => x & ~(1 << i)); if (aus) for (const s of aus.split(',')) { const [x, y] = s.split('-').map(t => +t - 1); a[x] &= ~(1 << y); a[y] &= ~(1 << x); } return a; };
function medir(adj, n) {
  passos = 0; const r = subir(adj, n); const fita = passos;
  passos = 0; const w = bk(adj, (1 << n) - 1); const b = passos;
  // ω da subida: maior k com camada viva
  let om = 0; for (const t of r.tabela) if (t.vivos) om = t.k;
  if (om !== w) throw new Error(`subida deu ${om}, BK deu ${w}`);
  return { om, fita, bk: b, tabela: r.tabela };
}
if (modo === 'exemplo') {
  const n = +a1, adj = adjDeAus(n, a2 || ''); passos = 0;
  const r = subir(adj, n, true);
  console.log(`EXEMPLO n=${n} ausentes=${a2 || '-'}`);
  console.log('camada k | vivos | candidatos (pares ligados) | falharam na conferência | passos | exemplo de falha (par ligado, subconjunto que falta)');
  for (const t of r.tabela) console.log(`${t.k} | ${t.vivos} | ${t.cand} | ${t.falhou} | ${t.passos} | ${t.exFalha ? t.exFalha.map(nome).join(' + ') : '-'}`);
  const v5 = r.tabela.find(t => t.k === 5); if (v5 && v5.lista) console.log('5-cliques:', v5.lista.join(' '));
  passos = 0; console.log(`ω = ${bk(adj, (1 << n) - 1)} (BK, ${passos} passos)`);
} else if (modo === 'denso') {
  const n = +a1, Q = +a2, r = rng(4321 + n); let sf = 0, mf = 0, sb = 0, mb = 0, piorCamadas = null;
  for (let i = 0; i < Q; i++) {
    const q = 0.3 + 0.68 * r(), adj = new Array(n).fill(0);
    for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (r() < q) { adj[a] |= 1 << b; adj[b] |= 1 << a; }
    const m = medir(adj, n); sf += m.fita; sb += m.bk; if (m.fita > mf) { mf = m.fita; piorCamadas = m; } mb = Math.max(mb, m.bk);
  }
  console.log(`DENSO n=${n} grafos=${Q} | subida e BK deram o mesmo ω em todos | passos medio/MAXIMO: SUBIDA ${(sf / Q).toFixed(0)}/${mf} | BK ${(sb / Q).toFixed(0)}/${mb}`);
  console.log(`  pior grafo da subida (ω=${piorCamadas.om}), vivos por camada: ${piorCamadas.tabela.map(t => `L${t.k}=${t.vivos}`).join(' ')}`);
} else if (modo === 'emparelhamento') {
  console.log('n | m | ω | SUBIDA passos | BK passos | vivos por camada');
  for (let N = 8; N <= +a1; N += 4) for (const m of [N / 4, N / 2].map(Math.floor)) {
    const aus = []; for (let i = 0; i < m; i++) aus.push(`${2 * i + 1}-${2 * i + 2}`);
    const r = medir(adjDeAus(N, aus.join(',')), N);
    console.log(`${N} | ${m} | ${r.om} | ${r.fita} | ${r.bk} | ${r.tabela.map(t => `L${t.k}=${t.vivos}`).join(' ')}`);
  }
}

// Família fixa (pedido de 2026-11-04: medir crescimento numa família fixa e difícil): G(n,1/2) com semente fixa,
// MEDIANA de Q grafos por n (a mediana não pula como o máximo); e Paley P(p), p primo ≡ 1 (mod 4), a ≡ b quando a − b é
// resíduo quadrático. Expoente local p entre n e o próximo n: ln(razão)/ln(n2/n1).
function gnp(n, r) { const adj = new Array(n).fill(0); for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if (r() < 0.5) { adj[a] |= 1 << b; adj[b] |= 1 << a; } return adj; }
function paley(p) { const R = new Set(); for (let x = 1; x < p; x++) R.add(x * x % p); const adj = new Array(p).fill(0); for (let a = 0; a < p; a++) for (let b = 0; b < p; b++) if (a !== b && R.has(((a - b) % p + p) % p)) adj[a] |= 1 << b; return adj; }
const mediana = v => { const s = [...v].sort((x, y) => x - y); return s[s.length >> 1]; };
const expo = (y1, y2, n1, n2) => (Math.log(y2 / y1) / Math.log(n2 / n1)).toFixed(1);

if (modo === 'familia') {
  console.log('G(n,1/2), mediana de Q grafos | n | SUBIDA | BK | p SUBIDA | p BK');
  let ant = null;
  for (let n = 8; n <= +a1; n += 2) {
    const r = rng(2026 + n), S = [], B = [];
    for (let i = 0; i < +a2; i++) { const x = medir(gnp(n, r), n); S.push(x.fita); B.push(x.bk); }
    const s = mediana(S), b = mediana(B);
    console.log(`GNP | ${n} | ${s} | ${b} | ${ant ? expo(ant.s, s, ant.n, n) : '-'} | ${ant ? expo(ant.b, b, ant.n, n) : '-'}`);
    ant = { n, s, b };
  }
  ant = null;
  for (const p of [5, 13, 17, 29]) { const x = medir(paley(p), p); console.log(`PALEY | ${p} | ω=${x.om} | SUBIDA ${x.fita} | BK ${x.bk} | p SUBIDA ${ant ? expo(ant.s, x.fita, ant.n, p) : '-'} | p BK ${ant ? expo(ant.b, x.bk, ant.n, p) : '-'}`); ant = { n: p, s: x.fita, b: x.bk }; }
}
