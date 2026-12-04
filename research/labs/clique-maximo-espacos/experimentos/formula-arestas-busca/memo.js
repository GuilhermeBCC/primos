// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.formula-arestas-busca.memo
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// Memo por candidatos e poda pelo irmao (pedido do Guilherme, 2026-11-30). Ver indice-por-arestas-2026-11-28.md §11.
// Memo por conjunto de candidatos P nas buscas A, A-degen e MCQ (pedido do Guilherme, 2026-11-30: "Sim, testar").
// Autor intelectual: Guilherme Farias Lima. Codigo de trabalho (scratchpad coord34).
// FATO EXATO guardado: ao sair do no (k, P), toda clique S u T (T subset P) tem tamanho <= best_saida,
//   logo  omega(P) <= u(P) := best_saida - k.  Vale mesmo se o no foi cortado por cota (o corte so garante isso).
// Uso do fato num no (k', P'):  se P' subset Q e k' + u(Q) <= best atual  =>  corta (nada em P' supera o recorde).
// Formas:  memo='P'    : chave = P (igualdade), valor u(P)
//          memo='Ptam' : chave = (P, k), valor u; so acerta com o mesmo k (forma "(P,tam) visto com recorde")
//          sub='irm1'  : P_filho(u) subset P_filho(irmao anterior ja resolvido)  (IRM1)
//          sub='irmaos': idem contra todos os irmaos anteriores ja resolvidos
//          sub='global': idem contra toda entrada guardada (varredura linear)
// O custo da memo fica FORA de C.cons/C.passos (que reproduzem a regua do lab); contadores em M, modelos em custoMemo().
// MUTANTE_MEMO: 'menos1' (guarda u-1), 'semk' (corta qualquer P repetido sem checar k), 'subinv' (inclusao invertida),
//               'alias' (MCQ: guarda em irm o proprio P2, que o filho encolhe -- o defeito de coord34 v3, achado por rev34).
// CHECA_IRM=1: assercao de integridade -- todo conjunto guardado (irm, lista da subGlobal) tem o mesmo popcount de quando
//              foi guardado; violacoes contadas em M.irmViolado (o irm guarda o P RESOLVIDO, nao o encolhido).
// v4 (2026-11-30): MCQ guarda copia de P2 em irm (cobrada em M.copias/M.copiaBits). Na base A o filho nao altera P2
//              (filho() escreve num array novo e rec() nao muda P), entao nao ha copia; a assercao confere isso.
// MUTANTE_CUSTO: 'FROUXO' (afrouxa a cota em 1: omega igual, custo maior) -- para o controle de regressao de custo.
'use strict';
const L = require('./lib.js');
const { C, popc, vazio, tem, desliga, maior, menor, popcAcima } = L;
class Estouro extends Error {}
const LIM = { nos: +(process.env.LIM_NOS || 2e8) };
const MUTM = process.env.MUTANTE_MEMO || '';
const MUTC = process.env.MUTANTE_CUSTO || '';
const CHECA = process.env.CHECA_IRM === '1';
function confereIrm(irm, pop, M) { if (!CHECA) return; for (let j = 0; j < irm.length; j++) if (popc(irm[j]) !== pop[j]) M.irmViolado++; }
function cheio(n, W) { const m = new Uint32Array(W); for (let v = 0; v < n; v++) m[v >>> 5] |= 1 << (v & 31); return m; }

function novoM() { return { look: 0, lookBits: 0, store: 0, storeBits: 0, cmpPal: 0, cmpEnt: 0, podaMemo: 0, podaSub: 0, maxEnt: 0, nos: 0, copias: 0, copiaBits: 0, irmViolado: 0, nCons: 0 }; }
// P subset Q ?  conta palavras lidas (para no primeiro excesso)
function contido(P, Q, M) { for (let i = 0; i < P.length; i++) { M.cmpPal++; if (P[i] & ~Q[i]) return false; } return true; }

function Tabela(op, M) {
  const tab = (op.memo === 'P' || op.memo === 'Ptam') ? new Map() : null, tmin = op.tmin || 0, lista = op.sub === 'global' ? [] : null;
  const chave = (P, k) => op.memo === 'Ptam' ? P.join(',') + '|' + k : P.join(',');
  return {
    ativa: !!(tab || lista),
    confereLista() { if (CHECA && lista) for (const e of lista) if (popc(e.Q) !== e.pop) M.irmViolado++; },
    corta(k, P, best) {
      if (tab && popc(P) >= tmin) { M.look++; M.lookBits += popc(P); const u = tab.get(chave(P, k));
        if (u !== undefined && (MUTM === 'semk' || k + u <= best)) { M.podaMemo++; return true; } }
      if (lista) { for (const e of lista) { M.cmpEnt++; if (k + e.u > best) continue;
          if (MUTM === 'subinv' ? contido(e.Q, P, M) : contido(P, e.Q, M)) { M.podaSub++; return true; } } }
      return false;
    },
    guarda(k, P, best) {
      const u = best - k - (MUTM === 'menos1' ? 1 : 0);
      if (tab && popc(P) >= tmin) { const key = chave(P, k), v = tab.get(key);
        M.store++; M.storeBits += popc(P); if (v === undefined || u < v) tab.set(key, u); if (tab.size > M.maxEnt) M.maxEnt = tab.size; }
      if (lista) { M.store++; M.storeBits += popc(P); lista.push({ Q: P, u, pop: CHECA ? popc(P) : 0 }); if (lista.length > M.maxEnt) M.maxEnt = lista.length; }
    },
  };
}
// irm: P_filho ja resolvidos neste no. Corte valido: o irmao resolvido deixou u <= best-(k+1), e best so sobe.
// Forma N (irm1N/irmaosN): mesmo corte sem guardar conjunto. P so perde vertices depois que o irmao v foi resolvido e P2 subset P,
//   logo P2 subset (P_v inter N(v)) <=> P2 subset N(v). Custo: |P2| consultas por comparacao (pares (v,w) lidos), em M.nCons.
function cortaIrmao(op, irm, P2, M, irmV, G) {
  if (op.sub === 'irm1N' || op.sub === 'irmaosN') { const ini = op.sub === 'irm1N' ? Math.max(0, irmV.length - 1) : 0, np = popc(P2);
    for (let j = irmV.length - 1; j >= ini; j--) { M.cmpEnt++; M.nCons += np; const r = G.row[irmV[j]]; let dentro = true; for (let i = 0; i < P2.length; i++) if (P2[i] & ~r[i]) { dentro = false; break; } if (dentro) { M.podaSub++; return true; } }
    return false; }
  if (op.sub !== 'irm1' && op.sub !== 'irmaos') return false;
  const ini = op.sub === 'irm1' ? Math.max(0, irm.length - 1) : 0;
  for (let j = irm.length - 1; j >= ini; j--) { M.cmpEnt++; if (MUTM === 'subinv' ? contido(irm[j], P2, M) : contido(P2, irm[j], M)) { M.podaSub++; return true; } }
  return false;
}

// ===== A (busca crescente, cores tirando o MAIOR rotulo primeiro), linhas em bits. Regua = buscaA(G,{linhas:true,indice:false}) =====
function buscaAM(G, op = {}) {
  const n = G.n, W = G.W, b1 = new Uint32Array(W), b2 = new Uint32Array(W), col = new Int32Array(n), M = novoM(), T = Tabela(op, M);
  let best = 0, nos = 0;
  function filho(P, v, dst) { dst.fill(0); C.passos++; C.cons += popcAcima(P, v); const r = G.row[v]; for (let i = 0; i < W; i++) dst[i] = P[i] & r[i]; for (let u = 0; u <= v; u++) desliga(dst, u); }
  function colorir(P) { b1.set(P); let k = 0;
    while (!vazio(b1)) { k++; b2.set(b1);
      while (!vazio(b2)) { C.passos++; const v = maior(b2); desliga(b2, v); desliga(b1, v); col[v] = k;
        C.cons += popc(b2); const r = G.row[v]; for (let i = 0; i < W; i++) b2[i] &= ~r[i]; } }
    return k; }
  (function rec(k, P) {
    C.passos++; if (++nos > LIM.nos) throw new Estouro();
    if (k > best) best = k;
    if (vazio(P)) return;
    if (T.ativa && T.corta(k, P, best)) return;
    colorir(P);
    const vs = [], ub = []; let m = 0;
    for (let v = n - 1; v >= 0; v--) if (tem(P, v)) { if (col[v] > m) m = col[v]; vs.push(v); ub.push(m); }
    const lim = MUTC === 'FROUXO' ? -1 : 0, irm = [], pop = [], irmV = [];
    for (let i = vs.length - 1; i >= 0; i--) {
      if (k + ub[i] - lim <= best) break;
      const v = vs[i], P2 = new Uint32Array(W); filho(P, v, P2);
      if (cortaIrmao(op, irm, P2, M, irmV, G)) continue;
      const p0 = CHECA ? popc(P2) : 0; rec(k + 1, P2); irm.push(P2); irmV.push(v); pop.push(p0); confereIrm(irm, pop, M);
    }
    if (T.ativa) T.guarda(k, P, best);
  })(0, cheio(n, W));
  T.confereLista(); M.nos = nos; return { omega: best, nos, M };
}

// ===== MCQ (ramifica na ordem das cores). Regua = mcq() de algos.js =====
function mcqM(G, op = {}) {
  const n = G.n, W = G.W, b1 = new Uint32Array(W), b2 = new Uint32Array(W), M = novoM(), T = Tabela(op, M);
  let best = 0, nos = 0;
  (function rec(k, P) {
    C.passos++; if (++nos > LIM.nos) throw new Estouro();
    if (k > best) best = k;
    if (vazio(P)) return;
    if (T.ativa && T.corta(k, P, best)) return;
    const P0 = T.ativa ? P.slice() : null;
    b1.set(P); const ord = [], cor = []; let c = 0;
    while (!vazio(b1)) { c++; b2.set(b1);
      while (!vazio(b2)) { C.passos++; const v = menor(b2); desliga(b2, v); desliga(b1, v); ord.push(v); cor.push(c);
        C.cons += popc(b2); for (let i = 0; i < W; i++) b2[i] &= ~G.row[v][i]; } }
    const irm = [], pop = [], irmV = [], lim = MUTC === 'FROUXO' ? -1 : 0, usaIrm = op.sub === 'irm1' || op.sub === 'irmaos';
    for (let i = ord.length - 1; i >= 0; i--) {
      if (k + cor[i] - lim <= best) break;
      const v = ord[i], P2 = new Uint32Array(W); C.passos++; C.cons += popc(P); for (let j = 0; j < W; j++) P2[j] = P[j] & G.row[v][j];
      if (!cortaIrmao(op, irm, P2, M, irmV, G)) {
        let keep = P2; const p0 = popc(P2);
        if (usaIrm && MUTM !== 'alias') { keep = P2.slice(); M.copias++; M.copiaBits += p0; }
        rec(k + 1, P2); irmV.push(v); if (usaIrm) { irm.push(keep); pop.push(p0); confereIrm(irm, pop, M); } }
      desliga(P, v);
    }
    if (T.ativa) T.guarda(k, P0, best);
  })(0, cheio(n, W));
  T.confereLista(); M.nos = nos; return { omega: best, nos, M };
}

// Modelos de custo da memo, em unidades somadas a C.cons:
//  pal : montar a chave = W palavras; cada consulta a tabela +1; cada gravacao W; subsuncao = palavras comparadas + 1 por entrada examinada
//  P   : montar a chave = |P| consultas; consulta +1; gravacao |P|; subsuncao idem a pal
//  P2  : chave 2|P| (montar + conferir igualdade no acerto/colisao, pior caso); gravacao 2|P| (hash + copia);
//        subsuncao: cada palavra comparada vale 32 (pior caso: 32 pares decididos por palavra) + 1 por entrada
// Unidades do lab: cons0 (consultas: a memo nao le par nenhum, custa 0) e passosM (passos: +1 por consulta a tabela, por gravacao,
//   por entrada examinada e por copia). pal, P e P2 sao MODELOS DE MAQUINA (custo de trabalho somado as consultas), nao a regua.
// Copia de P2 no MCQ (v4): pal W, P |P2|, P2 2|P2|.
function custoMemo(M, W, modelo) {
  if (modelo === 'cons0') return M.nCons;
  if (modelo === 'pal') return M.look * (W + 1) + M.store * W + M.cmpPal + M.cmpEnt + M.copias * W + M.nCons;
  if (modelo === 'P') return M.lookBits + M.look + M.storeBits + M.cmpPal + M.cmpEnt + M.copiaBits + M.nCons;
  if (modelo === 'Psc') return M.lookBits + M.look + M.storeBits + M.cmpPal + M.cmpEnt + M.nCons; // P sem cobrar a copia (comparavel a irm1c de rev34)
  if (modelo === 'P2') return 2 * M.lookBits + M.look + 2 * M.storeBits + 32 * M.cmpPal + M.cmpEnt + 2 * M.copiaBits + M.nCons;
  if (modelo === 'passosM') return M.look + M.store + M.cmpEnt + M.copias;
  throw new Error(modelo);
}
const BASES = {
  'A': (G, op) => buscaAM(G, op),
  'A-degen': (G, op) => buscaAM(L.reordenar(G, L.ordem(G, 'degen')), op),
  'MCQ': (G, op) => mcqM(G, op),
};
const FORMAS = { 'sem': {}, 'memoP': { memo: 'P' }, 'memoPtam': { memo: 'Ptam' }, 'memoP8': { memo: 'P', tmin: 8 }, 'irm1': { sub: 'irm1' }, 'irmaos': { sub: 'irmaos' }, 'subGlobal': { sub: 'global' }, 'irm1N': { sub: 'irm1N' }, 'irmaosN': { sub: 'irmaosN' } };
module.exports = { buscaAM, mcqM, custoMemo, BASES, FORMAS, Estouro, LIM };
