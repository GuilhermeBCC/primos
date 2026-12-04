// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.omega-contagem-vs-mis
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-02
// atualizado_em: 2026-12-02
// Pedido do Guilherme (2026-12-02, "Faça", passo 2 de contador-aglomerados-escala-2026-12-01): o contador por
// aglomerados acha ω? ω(G) = α(H), H = complemento de G. Três métodos, nos mesmos grafos:
//  contagem: a_K pelos aglomerados (contador-aglomerados.js) com K = 1, 2, ... até a_K = 0 (então ω = K − 1).
//            Para quando um K passa de LIMITE_K_MS (o próximo custaria uma ordem de grandeza a mais) ou em K = 8
//            (limite da máscara de 32 bits do contador); aí só dá ω ≥ último K com a_K > 0.
//  mis:      branch-and-reduce simples para conjunto independente máximo em H, com bitsets. Reduções: vértice de grau
//            0 ou 1 entra. Ramifica no vértice de maior grau (entra / sai). Poda: tamanho + cobertura gulosa de H[R]
//            por cliques ≤ melhor. Orçamento de tempo; o conjunto achado é conferido como independente.
//  mcq:      clique máximo em G por branch-and-bound com cota de coloração gulosa (estilo Tomita), código separado,
//            para conferir o mis. Mesmo orçamento.
// Uso: node omega-contagem-vs-mis.js
const { contarAglomerados } = require('./contador-aglomerados.js');
const { gerar } = require('./contador-aglomerados-escala.js');
const agora = () => Number(process.hrtime.bigint()) / 1e6;
const pc = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
const LIMITE_K_MS = 1500, ORCAMENTO_MS = 30000;

function bitsets(n, H, deH) { // deH: vizinhos em H; senão vizinhos em G
  const W = Math.ceil(n / 32), nb = Array.from({ length: n }, () => new Uint32Array(W));
  for (let u = 0; u < n; u++) for (let v = 0; v < n; v++) if (u !== v && (H[u * n + v] ? deH : !deH)) nb[u][v >> 5] |= 1 << (v & 31);
  return { W, nb };
}
const primeiro = (B, W) => { for (let w = 0; w < W; w++) if (B[w]) return (w << 5) + (31 - Math.clz32(B[w] & -B[w])); return -1; };
const contar = (B, W) => { let s = 0; for (let w = 0; w < W; w++) s += pc(B[w]); return s; };

function misExato(n, H) {
  const { W, nb } = bitsets(n, H, true);
  let melhor = 0, melhorConj = [], nos = 0, estourou = false; const t0 = agora(), cur = [];
  const cobertura = R => { // nº de cliques numa cobertura gulosa de H[R]: cota superior de α(H[R])
    const U = R.slice(); let c = 0, v;
    while ((v = primeiro(U, W)) >= 0) {
      c++; U[v >> 5] &= ~(1 << (v & 31)); const cand = new Uint32Array(W); for (let w = 0; w < W; w++) cand[w] = nb[v][w] & U[w];
      let u; while ((u = primeiro(cand, W)) >= 0) { U[u >> 5] &= ~(1 << (u & 31)); for (let w = 0; w < W; w++) cand[w] &= nb[u][w]; }
    }
    return c;
  };
  (function rec(R0) {
    if ((++nos & 1023) === 0 && agora() - t0 > ORCAMENTO_MS) estourou = true;
    if (estourou) return;
    const R = R0.slice(); let tomados = 0, mudou = true;
    while (mudou) {
      mudou = false;
      for (let w = 0; w < W; w++) { let bits = R[w]; while (bits) { const low = bits & -bits, v = (w << 5) + (31 - Math.clz32(low)); bits ^= low;
        if (!(R[v >> 5] >>> (v & 31) & 1)) continue;
        let d = 0; for (let i = 0; i < W; i++) d += pc(nb[v][i] & R[i]);
        if (d <= 1) { cur.push(v); tomados++; R[v >> 5] &= ~(1 << (v & 31)); for (let i = 0; i < W; i++) R[i] &= ~nb[v][i]; mudou = true; bits &= R[w]; }
      } }
    }
    const r = contar(R, W);
    if (r === 0) { if (cur.length > melhor) { melhor = cur.length; melhorConj = cur.slice(); } }
    else if (cur.length + cobertura(R) > melhor) {
      let v = -1, dv = -1; // maior grau em H[R]
      for (let w = 0; w < W; w++) { let bits = R[w]; while (bits) { const low = bits & -bits, x = (w << 5) + (31 - Math.clz32(low)); bits ^= low; let d = 0; for (let i = 0; i < W; i++) d += pc(nb[x][i] & R[i]); if (d > dv) { dv = d; v = x; } } }
      const R1 = R.slice(); R1[v >> 5] &= ~(1 << (v & 31)); for (let i = 0; i < W; i++) R1[i] &= ~nb[v][i];
      cur.push(v); rec(R1); cur.pop();
      const R2 = R.slice(); R2[v >> 5] &= ~(1 << (v & 31)); rec(R2);
    }
    cur.length -= tomados;
  })((() => { const R = new Uint32Array(W); for (let v = 0; v < n; v++) R[v >> 5] |= 1 << (v & 31); return R; })());
  let independente = true; for (const a of melhorConj) for (const b of melhorConj) if (a < b && H[a * n + b]) independente = false;
  return { alfa: melhor, nos, ms: agora() - t0, completo: !estourou, independente };
}

function cliqueMaximo(n, H) {
  const { W, nb } = bitsets(n, H, false);
  let melhor = 0, nos = 0, estourou = false; const t0 = agora();
  (function expandir(P0, tam) {
    if ((++nos & 1023) === 0 && agora() - t0 > ORCAMENTO_MS) estourou = true;
    if (estourou) return;
    const P = P0.slice(), U = P0.slice(), ordem = [], cor = []; let k = 0;
    while (contar(U, W)) { k++; const Q = U.slice(); let v; while ((v = primeiro(Q, W)) >= 0) { U[v >> 5] &= ~(1 << (v & 31)); Q[v >> 5] &= ~(1 << (v & 31)); for (let i = 0; i < W; i++) Q[i] &= ~nb[v][i]; ordem.push(v); cor.push(k); } }
    for (let i = ordem.length - 1; i >= 0; i--) {
      if (tam + cor[i] <= melhor || estourou) return;
      const v = ordem[i], NP = new Uint32Array(W); let vazio = true; for (let j = 0; j < W; j++) { NP[j] = P[j] & nb[v][j]; if (NP[j]) vazio = false; }
      if (vazio) { if (tam + 1 > melhor) melhor = tam + 1; } else expandir(NP, tam + 1);
      P[v >> 5] &= ~(1 << (v & 31));
    }
  })((() => { const R = new Uint32Array(W); for (let v = 0; v < n; v++) R[v >> 5] |= 1 << (v & 31); return R; })(), 0);
  return { omega: melhor, nos, ms: agora() - t0, completo: !estourou };
}

function omegaPorContagem(n, H) {
  let ultimoPositivo = 0, total = 0, tUltimo = 0, conjUltimo = 0;
  for (let K = 1; K <= 8; K++) {
    const t = agora(); const r = contarAglomerados(n, H, K); tUltimo = agora() - t; total += tUltimo; conjUltimo = r.conjuntos;
    if (r.a[K] === 0n) return { exato: true, omega: K - 1, msTotal: total, K, msUltimo: tUltimo, conjUltimo };
    ultimoPositivo = K;
    if (tUltimo > LIMITE_K_MS) break;
  }
  return { exato: false, omega: ultimoPositivo, msTotal: total, K: ultimoPositivo, msUltimo: tUltimo, conjUltimo };
}

const CASOS = [[60, 0.5], [100, 0.7], [80, 0.9], [160, 0.95], [320, 0.98]];
const SEMENTES = [2026, 2027, 2028, 2029, 2030];
for (const [n, p] of CASOS) for (const semente of SEMENTES) {
  const { H, mH } = gerar(n, p, semente);
  const c = omegaPorContagem(n, H), m = misExato(n, H), q = cliqueMaximo(n, H);
  const contagem = c.exato ? `omega = ${c.omega} (a_${c.K} = 0), ${c.msTotal.toFixed(0)} ms`
    : `parou em K = ${c.K} (a_K > 0, so omega >= ${c.omega}); ${c.msTotal.toFixed(0)} ms, ultimo K ${c.msUltimo.toFixed(0)} ms com ${c.conjUltimo} conexos`;
  const bate = m.completo && q.completo ? (m.alfa === q.omega ? 'mis = mcq' : 'MIS != MCQ') : 'algum nao terminou';
  console.log(`G(${n},${p}) semente=${semente} nao-arestas=${mH}: contagem ${contagem} | mis alfa(H) = ${m.alfa}${m.completo ? '' : ' (INCOMPLETO, so cota inferior)'}, ${m.ms.toFixed(0)} ms, ${m.nos} nos, conjunto independente: ${m.independente ? 'sim' : 'NAO'} | mcq omega = ${q.omega}${q.completo ? '' : ' (INCOMPLETO)'}, ${q.ms.toFixed(0)} ms, ${q.nos} nos | ${bate}`);
}
