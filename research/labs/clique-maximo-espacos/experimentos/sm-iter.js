// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.sm-iter
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-21
// atualizado_em: 2026-12-21
// Pedido do Guilherme ("Sim, seguir", 2026-12-21). Método de Marino e Kirkpatrick, Sci Rep 2023 (arXiv:2209.04824 §1),
// lido em literatura-marino-kirkpatrick-2026-12-21.md:
//   SM0: guloso que, a cada passo, põe o candidato com mais vizinhos entre os candidatos (empate aleatório);
//   SMi: SM0 a partir de cada i-clique do grafo (aqui: i = 1 ou 2, fatiado entre workers);
//   iter[SMi] a partir de um clique C: SM0 a partir de cada i-subconjunto de C; se sai clique maior, recomeça dele.
//
// Uso:
//   node sm-iter.js sm   ARQ.clq I W NW SEMENTE                 SMi completo, fatia W de NW
//   node sm-iter.js iter ARQ.clq SAIDA.txt I W NW SEMENTE       iter[SMi] a partir de cada clique "clique ..." de SAIDA.txt
// Imprime histograma dos tamanhos, e cada clique de tamanho >= ALVO-1 (variável ALVO, padrão 0 = nenhum) com a
// sobreposição com o clique de partida. Todo clique impresso é conferido par a par.
'use strict';
const fs = require('fs');

function ler(arq) {
  let n = 0; const E = [];
  for (const l of fs.readFileSync(arq, 'utf8').split(/\r?\n/)) {
    if (l[0] === 'p') n = +l.trim().split(/\s+/)[2];
    else if (l[0] === 'e') { const [, a, b] = l.trim().split(/\s+/); E.push([+a - 1, +b - 1]); }
  }
  const W = (n + 31) >>> 5;
  const A = Array.from({ length: n }, () => new Uint32Array(W));
  for (const [a, b] of E) { if (a !== b) { A[a][b >>> 5] |= 1 << (b & 31); A[b][a >>> 5] |= 1 << (a & 31); } }
  return { n, W, A };
}
const pop = x => { x -= (x >>> 1) & 0x55555555; x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
const tem = (S, v) => (S[v >>> 5] >>> (v & 31)) & 1;
function rng(s) { let x = (s >>> 0) || 88172645; return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; }

// SM0 a partir da semente (lista de vértices que já formam clique). Devolve o clique completo.
function sm0(G, semente, r) {
  const { W, A } = G; const cand = new Uint32Array(W).fill(0xFFFFFFFF);
  const resto = G.n & 31; if (resto) cand[W - 1] = (1 << resto) - 1;
  const K = semente.slice();
  for (const v of K) { for (let w = 0; w < W; w++) cand[w] &= A[v][w]; }
  for (const v of K) cand[v >>> 5] &= ~(1 << (v & 31));
  for (;;) {
    let melhor = -1, lista = [];
    for (let w = 0; w < W; w++) { let x = cand[w]; while (x) { const b = x & -x; const u = (w << 5) + (31 - Math.clz32(b)); x ^= b;
      let s = 0; const Au = A[u]; for (let z = 0; z < W; z++) s += pop(cand[z] & Au[z]);
      if (s > melhor) { melhor = s; lista = [u]; } else if (s === melhor) lista.push(u); } }
    if (melhor < 0) break;
    const u = lista[Math.floor(r() * lista.length)];
    K.push(u); for (let z = 0; z < W; z++) cand[z] &= A[u][z];
  }
  return K;
}
function conferir(G, K) { for (let i = 0; i < K.length; i++) for (let j = i + 1; j < K.length; j++) if (!tem(G.A[K[i]], K[j])) return false; return new Set(K).size === K.length; }
function* subconjuntos(L, i, ini = 0, acc = []) { if (acc.length === i) { yield acc.slice(); return; } for (let a = ini; a < L.length; a++) { acc.push(L[a]); yield* subconjuntos(L, i, a + 1, acc); acc.pop(); } }

const ALVO = +(process.env.ALVO || 0);
const [modo, arq, ...rest] = process.argv.slice(2);
const G = ler(arq); const t0 = Date.now();
const hist = {}; let melhor = []; let cont = 0; const impressos = new Set();
function anotar(K, origem) {
  hist[K.length] = (hist[K.length] || 0) + 1; cont++;
  if (K.length > melhor.length) melhor = K.slice();
  if (ALVO && K.length >= ALVO - 1) {
    const ch = K.slice().sort((a, b) => a - b).join(','); if (impressos.has(ch)) return; impressos.add(ch);
    if (!conferir(G, K)) throw new Error('não-clique');
    const sob = origem ? K.filter(v => origem.has(v)).length : -1;
    console.log(`achado k=${K.length} sobreposicao_com_partida=${sob} clique ${K.map(v => v + 1).sort((a, b) => a - b).join(' ')}`);
  }
}
if (modo === 'sm') {
  const [I, Wk, NW, sem] = rest.map(Number); const r = rng(sem * 7919 + Wk);
  let idx = 0;
  if (I === 1) { for (let v = 0; v < G.n; v++) if (idx++ % NW === Wk) anotar(sm0(G, [v], r), null); }
  else if (I === 2) { for (let a = 0; a < G.n; a++) for (let b = a + 1; b < G.n; b++) if (tem(G.A[a], b) && idx++ % NW === Wk) anotar(sm0(G, [a, b], r), null); }
  console.log(`sm I=${I} fatia=${Wk}/${NW} execucoes=${cont} melhor=${melhor.length} s=${((Date.now() - t0) / 1000).toFixed(1)} hist=${JSON.stringify(hist)}`);
} else if (modo === 'iter') {
  const [saida, I, Wk, NW, sem] = [rest[0], ...rest.slice(1).map(Number)]; const r = rng(sem * 7919 + Wk);
  const vistos = new Set();
  for (const l of fs.readFileSync(saida, 'utf8').split(/\r?\n/)) {
    if (!l.startsWith('clique ')) continue;
    let C = l.slice(7).trim().split(' ').map(x => +x - 1); const ch = C.join(','); if (vistos.has(ch)) continue; vistos.add(ch);
    const origem = new Set(C); let rodada = 0;
    for (;;) {
      rodada++; let maior = null; let idx = 0;
      for (const S of subconjuntos(C, I)) { if (idx++ % NW !== Wk) continue; const K = sm0(G, S, r); anotar(K, origem); if (K.length > C.length && (!maior || K.length > maior.length)) maior = K; }
      if (!maior) break;
      console.log(`iter clique#${vistos.size} rodada=${rodada} subiu ${C.length}->${maior.length}`); C = maior;
    }
  }
  console.log(`iter I=${I} fatia=${Wk}/${NW} execucoes=${cont} melhor=${melhor.length} s=${((Date.now() - t0) / 1000).toFixed(1)} hist=${JSON.stringify(hist)}`);
} else { console.error('modo: sm | iter'); process.exit(2); }
