// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.andador-clique-maximo
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-10
// atualizado_em: 2026-11-10
// Pedido do Guilherme (2026-11-10; item 5 do §6 de aresta-pascal-vizinhanca-2026-11-08.md): versão do andador F do §5q
// (experimentos/aresta-pascal-ausentes.js) SÓ para o clique máximo. ω(G) = α(A), A = grafo das arestas AUSENTES de G.
//
//  W0(A): o mesmo andador (eliminação de vértices de A; a fronteira N(v) = vizinhos posteriores de v no grafo
//     preenchido; estado = subconjunto X de N(v) independente em A), mas cada estado guarda um inteiro (max-mais):
//       valor(X) = maior |I|, I ⊆ D(v) independente em A e sem aresta de A para X,
//     onde D(v) = v mais os vértices já eliminados cujos fatores entraram no fator de v. A fronteira NÃO entra no
//     valor (como em F, ela é contada quando sair). Fim: ω = soma dos valores dos fatores de escopo vazio.
//     estados = soma dos tamanhos das tabelas guardadas (como pedido); gerados = candidatos X montados até o fim
//     (folhas da enumeração; em W0 é igual a `estados` de F do §5q, conferido contra os números impressos no §5q).
//     O trabalho de W é `gerados`, não `estados`: um corte que tira um estado de uma tabela só economiza depois,
//     quando a enumeração do passo seguinte é podada por chave ausente (ver "poda por prefixo" abaixo).
//  W(A): W0 com cortes, cada um ligável por flag:
//   DOM  (dominância). X é descartado se existe X' ⊊ X na mesma tabela com val(X') ≥ val(X) + |X∖X'|.
//        Prova (para a definição de valor acima). Seja t(I) = Σ_{u∈I} 2^pos(u) e I* o conjunto independente máximo
//        de A com t mínimo. Por indução na ordem, a chave X = I*∩N(v) está guardada com val ≥ |I*∩D(v)|: as chaves
//        filhas existem por indução, logo a soma ≥ |I*∩D(v)|. Se X fosse descartado por X', tome I'_D que realiza
//        val(X') (val guardado ≤ verdadeiro, então |I'_D| ≥ |I*∩D(v)| + |X∖X'|). I' = I'_D ∪ X' ∪ (I*∖(D(v)∪N(v)))
//        é independente: I'_D não tem aresta para X' (definição) e todo vizinho em A de um vértice de D(v) está em
//        D(v) ∪ N(v) (propriedade da eliminação: a aresta é do grafo preenchido, e o escopo do fator que chega a v
//        está em N(v) ∪ {v}); X' ∪ resto ⊆ I*. |I'| ≥ |I*|, logo I' é máximo; e I' difere de I* acima de pos(v) só por
//        perder X∖X' ≠ ∅ (D(v) fica abaixo de pos(v)), então t(I') < t(I*). Contradição. ∎  A regra pedida é a certa
//        (com ≥, empates incluídos, graças ao desempate por t). Sem o "+|X∖X'|" ela seria falsa: val é monótono
//        (X' ⊆ X ⇒ val(X') ≥ val(X)) e a regra sem o termo cortaria quase tudo.
//        Custo: para |X| ≤ 12 testa todos os subconjuntos próprios guardados; acima, só X∖{u} e ∅ (corte mais fraco,
//        ainda correto). Testa contra os já mantidos (dominância é transitiva).
//   COTA. Piso global L = k − cob, cob = cobertura gulosa das ausentes (zona-intermediaria §7); L sobe durante a
//        corrida: todo estado guardado realiza um conjunto independente de tamanho val(X) + |X|, então
//        L ← max(L, val(X) + |X|) (o piso é sempre um clique de verdade).
//        Teto por estado = val(X) + |X| + teto(R), R = V ∖ (D(v) ∪ N(v)) (o que falta), com
//        teto(R) = min(|R| − emparelhamento guloso de A[R], cobertura gulosa de A[R] por cliques de A = coloração
//        gulosa de G[R]); um conjunto independente de A usa no máximo 1 vértice por aresta emparelhada / por clique.
//        teto(R) é calculado uma vez por v (não por estado). Descarta se teto ≤ L, e no fim ω = max(L, resultado).
//        Correto: se ω > L, todo estado no caminho de I* tem teto ≥ |I*| = ω > L; se ω = L, a resposta é L.
//        Mais duas peças da mesma COTA: (a) antes de andar, U = teto(V); se L ≥ U, ω = L sem andar (o caso cob = emp
//        da zona-intermediaria §7); (b) teto parcial durante a enumeração: com j posições de N decididas e s escolhido,
//        qualquer folha tem val ≤ Σ_t max(tabela filha t) + 1 e |X| ≤ |s| + (|N| − j); se isso + teto(R) ≤ L, o ramo
//        morre antes de chegar à folha (assim a COTA também reduz `gerados`, não só `estados`).
//   COMP. Descasca A antes (vértice isolado entra; folha u com vizinho w: u entra, w sai — troca padrão) e parte o
//        resto pelos componentes de A (ω soma). Repete o descasque até não haver grau ≤ 1.
//   ORD. Ordem de eliminação: mf = min-fill (cópia da de aresta-pascal-ausentes.js) ou mg = menor grau no grafo
//        preenchido (empate: menor índice).
//   Poda por prefixo: a enumeração de X decide os vértices de N(v) um a um; assim que o escopo de uma tabela filha
//        fica decidido, se a chave não está guardada (para v fora e para v dentro), o ramo morre. Em W0 nenhuma chave
//        falta, e a poda não faz nada.
//  custo = unidade aproximada do §31 (pior-caso-passos.js): +1 por nó da enumeração, +|escopo| por chave montada,
//     +1 por teste de dominância, e pc(conjunto) por operação de conjunto em cob/teto/descasque.
//  Referência MCQ: ramifica-e-corta de clique máximo em G com coloração gulosa (Tomita), mesma regra de
//     experimentos/pior-caso-passos.js (cores gulosas, ramifica do último vértice pintado, corta se tam + cor ≤
//     recorde), reescrita com máscara BigInt porque aquele script usa 32 bits e roda o placar ao ser carregado.
//     nós = nós da árvore (como lá); custo = unidade do §31 de lá (|X| por operação de conjunto). MCQ+L = o mesmo com
//     recorde inicial L = n − cob (o mesmo piso de COTA; o custo de cob entra no custo, não nos nós).
// Uso: node andador-clique-maximo.js conferir
//      node andador-clique-maximo.js todos <n>                 (n = 6, 7)
//      node andador-clique-maximo.js amostra "n:p:Q;..."
//      node andador-clique-maximo.js familias [nomes,separados] [arquivos DIMACS .clq/.clq.b]
// Ambiente: TEMPO_MS (prazo por execução, padrão 20000), CAP_CLIQUES (contagem de cliques, padrão 2000000).
'use strict';
const fs = require('fs'), path = require('path');
const Z = 0n, B1 = 1n, M32 = 0xffffffffn, BIT = []; for (let i = 0; i < 512; i++) BIT.push(B1 << BigInt(i));
const pc32 = x => { x -= (x >>> 1) & 0x55555555; x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24; };
const pc = x => { let c = 0; while (x) { c += pc32(Number(x & M32)); x >>= 32n; } return c; };
const baixo = x => { let k = 0; while (!(x & M32)) { x >>= 32n; k += 32; } const w = Number(x & M32); return k + 31 - Math.clz32(w & -w); };
const bits = x => { const r = []; while (x) { const v = baixo(x); r.push(v); x &= ~BIT[v]; } return r; };
const cheio = k => BIT[k] - B1;
function mulberry32(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const aleat = (n, p, sem) => { const r = mulberry32(sem), g = Array(n).fill(Z); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { g[i] |= BIT[j]; g[j] |= BIT[i]; } return g; };
const mk = (n, E) => { const g = Array(n).fill(Z); for (const [i, j] of E) { g[i] |= BIT[j]; g[j] |= BIT[i]; } return g; };
const compl = g => g.map((m, i) => cheio(g.length) & ~m & ~BIT[i]);
const naoArestas = g => { const r = []; for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) if (!(g[i] & BIT[j])) r.push([i, j]); return r; };
function induz(h, S) { const vs = bits(S), idx = new Map(vs.map((v, i) => [v, i]));
  return vs.map(v => { let m = Z; for (const w of bits(h[v] & S)) m |= BIT[idx.get(w)]; return m; }); }
const CONTA_MF = process.env.CONTA_MF === "1"; // item 8 do §6 (§5u): conta a ordem de eliminação no custo (padrão desligado, para o §5r reproduzir)
// min-fill: cópia da de aresta-pascal-ausentes.js (com confere() para o prazo valer também aqui)
function minFill(g) { const k = g.length, h = g.slice(), ordem = []; let vivo = cheio(k), larg = 0;
  while (vivo) { let v = -1, bf = Infinity, bd = Infinity;
    for (const w of bits(vivo)) { const S = h[w] & vivo; let f = 0; const bS = bits(S); if (CONTA_MF) ST.custo += 1 + bS.length; confere(); for (const a of bS) f += pc(S & ~h[a] & ~BIT[a]); f /= 2; const d = pc(S);
      if (f < bf || (f === bf && d < bd)) { bf = f; bd = d; v = w; } }
    ordem.push(v); const S = bits(h[v] & vivo); if (S.length > larg) larg = S.length;
    if (CONTA_MF) ST.custo += S.length * S.length; for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) if (!(h[S[i]] & BIT[S[j]])) { h[S[i]] |= BIT[S[j]]; h[S[j]] |= BIT[S[i]]; }
    vivo &= ~BIT[v]; }
  return { H: h, ordem, larg }; }
// menor grau no grafo preenchido
function minGrau(g) { const k = g.length, h = g.slice(), ordem = []; let vivo = cheio(k), larg = 0;
  while (vivo) { let v = -1, bd = Infinity;
    for (const w of bits(vivo)) { if (CONTA_MF) { ST.custo++; confere(); } const d = pc(h[w] & vivo); if (d < bd) { bd = d; v = w; } }
    ordem.push(v); const S = bits(h[v] & vivo); if (S.length > larg) larg = S.length;
    if (CONTA_MF) ST.custo += S.length * S.length; for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) if (!(h[S[i]] & BIT[S[j]])) { h[S[i]] |= BIT[S[j]]; h[S[j]] |= BIT[S[i]]; }
    vivo &= ~BIT[v]; }
  return { H: h, ordem, larg }; }
// ---------- contadores, prazo ----------
let ST, PRAZO = Infinity, TEMPO = Number(process.env.TEMPO_MS || 20000), tick = 0;
const novoST = () => ({ estados: 0, gerados: 0, custo: 0, larg: 0, cortaDom: 0, cortaCota: 0, descascados: 0, pedacos: 0, fechouSemAndar: 0 });
let LIMC = Infinity; // orçamento de custo (misto-andador-cores.js, corrida): estourou → Error('ORC')
const confere = () => { if (ST && ST.custo > LIMC) throw new Error('ORC'); if ((++tick & 1023) === 0 && Date.now() > PRAZO) throw new Error('LIMITE'); };
// cobertura gulosa das ausentes de A[R]: tira sempre o vértice com mais ausentes restantes (zona-intermediaria §7)
// (graus calculados uma vez, custo |R| cada; a cada retirada, |R| para achar o maior e grau(v) para atualizar)
function cobGulosa(A, R) { let cob = 0; const vs = bits(R), deg = new Map(); for (const w of vs) { deg.set(w, pc(A[w] & R)); ST.custo += vs.length; }
  for (;;) { let v = -1, bd = 0; for (const w of vs) { ST.custo++; if (!(R & BIT[w])) continue; const d = deg.get(w); if (d > bd) { bd = d; v = w; } }
    if (v < 0) return cob; cob++; R &= ~BIT[v]; for (const u of bits(A[v] & R)) { ST.custo++; deg.set(u, deg.get(u) - 1); } } }
// teto de α(A[R]): min(|R| − emparelhamento guloso, cobertura gulosa por cliques de A)
function tetoResto(A, R) { const m = pc(R); if (m <= 1) return m;
  let U = R, M = 0; while (U) { const v = baixo(U); U &= ~BIT[v]; const nb = A[v] & U; ST.custo += 1 + pc(U); if (nb) { U &= ~BIT[baixo(nb)]; M++; } }
  let cl = 0; U = R; while (U) { cl++; let C = U; while (C) { const v = baixo(C); U &= ~BIT[v]; ST.custo += pc(C); C &= ~BIT[v] & A[v]; } }
  return Math.min(m - M, cl); }
const NEG = -Infinity;
// ---------- o andador max-mais ----------
function andar(A, o) {
  const k = A.length; if (k === 0) return 0;
  const { H, ordem } = o.ord === 'mg' ? minGrau(A) : minFill(A);
  const pos = new Array(k); ordem.forEach((v, i) => pos[v] = i);
  const todos = cheio(k);
  let L = NEG; if (o.cota) { L = k - cobGulosa(A, todos); if (o.piso !== undefined && o.piso > L) L = o.piso; /* piso externo (misto): resposta vira max(α, piso) */ if (L >= tetoResto(A, todos)) { ST.fechouSemAndar++; return L; } }
  let fatores = []; // {esc, tab: Map<chave local, valor>, D}
  for (const v of ordem) {
    const N = bits(H[v]).filter(w => pos[w] > pos[v]), Ln = N.length, idxN = new Map(N.map((w, j) => [w, j]));
    if (Ln > ST.larg) ST.larg = Ln;
    const BG = Ln > 30, Z0 = BG ? 0n : 0, b_ = BG ? (j => BIT[j]) : (j => 1 << j), tem = BG ? ((s, j) => (s & BIT[j]) !== 0n) : ((s, j) => ((s >> j) & 1) === 1);
    const pcl = BG ? pc : pc32;
    const usa = [], fica = []; for (const f of fatores) (f.esc.includes(v) ? usa : fica).push(f);
    let Dv = BIT[v]; for (const f of usa) Dv |= f.D;
    let Nm = Z; for (const w of N) Nm |= BIT[w];
    const tetoR = o.cota ? tetoResto(A, todos & ~Dv & ~Nm) : 0;
    let maxF = 1; for (const f of usa) { let m = NEG; for (const x of f.tab.values()) if (x > m) m = x; maxF += m; } // teto parcial de val
    const mapas = usa.map(f => f.esc.map(w => w === v ? -1 : idxN.get(w)));
    const porUlt = Array.from({ length: Ln + 1 }, () => []); // filhos cujo escopo fica decidido na profundidade j
    mapas.forEach((mp, t) => { let u = -1; for (const j of mp) if (j > u) u = j; porUlt[u + 1].push(t); });
    const adjN = N.map(w => { let m = Z0; N.forEach((u, j) => { if (A[w] & BIT[u]) m |= b_(j); }); return m; });
    let adjV = Z0; N.forEach((u, j) => { if (A[v] & BIT[u]) adjV |= b_(j); });
    const chave = (t, s, vb) => { const mp = mapas[t]; ST.custo += mp.length; // a chave tem o tipo da tabela filha (Number até 30 bits, BigInt acima)
      if (usa[t].BG) { let key = 0n; for (let q = 0; q < mp.length; q++) { const j = mp[q]; if (j < 0 ? vb : tem(s, j)) key |= BIT[q]; } return key; }
      let key = 0; for (let q = 0; q < mp.length; q++) { const j = mp[q]; if (j < 0 ? vb : tem(s, j)) key |= 1 << q; } return key; };
    const valor = (s, vb) => { let r = 0; for (let t = 0; t < usa.length; t++) { const x = usa[t].tab.get(chave(t, s, vb)); if (x === undefined) return NEG; r += x; } return r; };
    const tab = new Map();
    const gera = (j, s, d0, d1) => { ST.custo++; confere();
      for (const t of porUlt[j]) { if (!d0 && !usa[t].tab.has(chave(t, s, 0))) d0 = true; if (!d1 && !usa[t].tab.has(chave(t, s, 1))) d1 = true; }
      if (d0 && d1) return;
      if (o.cota && maxF + pcl(s) + (Ln - j) + tetoR <= L) { ST.cortaCota++; return; }
      if (j === Ln) { ST.gerados++;
        const r0 = d0 ? NEG : valor(s, 0), r1 = d1 ? NEG : 1 + valor(s, 1), r = r0 > r1 ? r0 : r1;
        if (r === NEG) return;
        if (o.cota) { const tam = r + pcl(s); if (tam > L) L = tam; if (tam + tetoR <= L) { ST.cortaCota++; return; } }
        tab.set(s, r); return; }
      gera(j + 1, s, d0, d1);
      if ((s & adjN[j]) === Z0) gera(j + 1, s | b_(j), d0, d1 || tem(adjV, j)); };
    gera(0, Z0, false, false);
    let fim = tab;
    if (o.dom && tab.size > 1) { fim = new Map(); const ent = [...tab.entries()].map(([s, r]) => [s, r, pcl(s)]).sort((a, b) => a[2] - b[2]);
      for (const [s, r, c] of ent) { let morto = false;
        if (c > 0) {
          if (c <= 12) { for (let sub = (s - (BG ? 1n : 1)) & s; ; sub = (sub - (BG ? 1n : 1)) & s) { ST.custo++; confere(); const x = fim.get(sub); if (x !== undefined && x >= r + c - pcl(sub)) { morto = true; break; } if (sub === Z0) break; } }
          else { let x = fim.get(Z0); ST.custo++; if (x !== undefined && x >= r + c) morto = true;
            for (let j = 0; j < Ln && !morto; j++) if (tem(s, j)) { ST.custo++; confere(); x = fim.get(s & ~b_(j)); if (x !== undefined && x >= r + 1) morto = true; } } }
        if (morto) ST.cortaDom++; else fim.set(s, r); } }
    ST.estados += fim.size;
    fica.push({ esc: N, tab: fim, D: Dv, BG }); fatores = fica; }
  let tot = 0; for (const f of fatores) { const x = f.tab.get(0); if (x === undefined) { tot = NEG; break; } tot += x; }
  return Math.max(tot, L); }
function resolveW(g, o) { const A = compl(g), k = A.length;
  if (!o.comp) return andar(A, o);
  let vivo = cheio(k), ans = 0, mudou = true;
  while (mudou) { mudou = false;
    for (const v of bits(vivo)) { if (!(vivo & BIT[v])) continue; const d = A[v] & vivo; ST.custo += pc(vivo);
      if (d === Z) { ans++; vivo &= ~BIT[v]; ST.descascados++; mudou = true; }
      else if ((d & (d - B1)) === Z) { ans++; vivo &= ~BIT[v] & ~d; ST.descascados += 2; mudou = true; } } }
  let R = vivo; while (R) { const v = baixo(R); let C = BIT[v], fr = BIT[v]; R &= ~BIT[v];
    while (fr) { const w = baixo(fr); fr &= ~BIT[w]; const nv = R & A[w]; C |= nv; fr |= nv; R &= ~nv; ST.custo += pc(R); }
    ST.pedacos++; ans += andar(induz(A, C), o); }
  return ans; }
// ---------- referência MCQ (BigInt), regra de pior-caso-passos.js ----------
let MC;
function gulosaCores(P, g) { const ordem = [], cor = []; let U = P, c = 0;
  while (U) { c++; let Q = U; while (Q) { const v = baixo(Q); MC.custo += 1 + pc(Q); Q &= ~(g[v] | BIT[v]); U &= ~BIT[v]; MC.custo++; ordem.push(v); cor.push(c); } }
  return [ordem, cor]; }
function mcq(g, piso) { let best = piso; MC = { nos: 0, custo: 0 };
  const expande = (tam, P) => { MC.nos++; confere();
    if (!P) { if (tam > best) best = tam; return; }
    const [ordem, cor] = gulosaCores(P, g);
    for (let i = ordem.length - 1; i >= 0; i--) { if (tam + cor[i] <= best) return; const v = ordem[i]; MC.custo += pc(P); expande(tam + 1, P & g[v]); P &= ~BIT[v]; MC.custo++; } };
  expande(0, cheio(g.length)); return best; }
// ---------- execuções com prazo ----------
function rodaW(g, o) { ST = novoST(); PRAZO = Date.now() + TEMPO; const t0 = Date.now(); let w = null;
  try { w = resolveW(g, o); } catch (e) { if (e.message !== 'LIMITE' && !(e instanceof RangeError)) throw e; } // RangeError = tabela passou do limite do Map (16777216): conta como estouro
  return { w, st: ST, ms: Date.now() - t0, est: w === null }; }
function rodaM(g, comL) { ST = novoST(); PRAZO = Date.now() + TEMPO; const t0 = Date.now(); let w = null, L = 0;
  if (comL) L = g.length - cobGulosa(compl(g), cheio(g.length));
  try { w = mcq(g, L); } catch (e) { if (e.message !== 'LIMITE') throw e; }
  return { w, nos: MC.nos, custo: MC.custo + ST.custo, ms: Date.now() - t0, est: w === null }; } // custo de MCQ+L inclui o da cobertura gulosa
function contaCliques(g, cap) { let c = 0; const rec = P => { c++; if (c > cap) throw new Error('CAP'); while (P) { const v = baixo(P); P &= ~BIT[v]; rec(P & g[v]); } };
  try { rec(cheio(g.length)); return String(c); } catch (e) { if (e.message !== 'CAP') throw e; return '>' + cap; } }
function omegaBruta(g) { const n = g.length, adj = g.map(Number); let best = 0;
  const rec = (P, k) => { if (k > best) best = k; while (P) { const v = 31 - Math.clz32(P & -P); P &= ~(1 << v); rec(P & adj[v], k + 1); } }; rec((1 << n) - 1, 0); return best; }
const O = (dom, cota, comp, ord) => ({ dom, cota, comp, ord });
const W0 = O(0, 0, 0, 'mf');
const nomeO = o => (o.dom || o.cota || o.comp) ? `W[${[o.dom && 'DOM', o.cota && 'COTA', o.comp && 'COMP'].filter(Boolean).join('+')},${o.ord}]` : `W0[${o.ord}]`;
const COLS = [W0, O(1, 0, 0, 'mf'), O(0, 1, 0, 'mf'), O(0, 0, 1, 'mf'), O(1, 1, 1, 'mf'), O(0, 0, 0, 'mg'), O(1, 1, 1, 'mg')];
function lerDimacs(arq) { const buf = fs.readFileSync(arq); let n = 0, g; const poe = (i, j) => { g[i] |= BIT[j]; g[j] |= BIT[i]; };
  if (arq.endsWith('.b')) { const nl = buf.indexOf(10), L = Number(buf.slice(0, nl).toString()), pre = buf.slice(nl + 1, nl + 1 + L).toString();
    n = Number(/^p\s+\S+\s+(\d+)/m.exec(pre)[1]); g = Array(n).fill(Z); let q = nl + 1 + L;
    for (let i = 0; i < n; i++) { for (let j = 0; j < i; j++) if (buf[q + (j >> 3)] & (128 >> (j & 7))) poe(i, j); q += (i >> 3) + 1; } }
  else for (const lin of buf.toString().split(/\r?\n/)) { const t = lin.trim().split(/\s+/); if (t[0] === 'p') { n = Number(t[2]); g = Array(n).fill(Z); } else if (t[0] === 'e' && t[1] !== t[2]) poe(t[1] - 1, t[2] - 1); }
  return g; }
// ---------- modos ----------
const modo = require.main === module ? process.argv[2] : null; // carregado por require (misto-andador-cores.js): não roda modo
module.exports = { andar, compl, induz, mk, aleat, mulberry32, naoArestas, omegaBruta, lerDimacs, cobGulosa, bits, baixo, pc, cheio, BIT, Z,
  setST: s => { ST = s; }, getST: () => ST, novoST, setPrazo: t => { PRAZO = t; }, confere, rodaM, rodaW, setLimCusto: c => { LIMC = c; } };
if (modo === 'conferir') {
  TEMPO = 1e9; let tot = 0, nG = 0; const combos = [];
  for (const ord of ['mf', 'mg']) for (let d = 0; d < 2; d++) for (let c = 0; c < 2; c++) for (let p = 0; p < 2; p++) combos.push(O(d, c, p, ord));
  const testa = (g, rot) => { const ref = omegaBruta(g); nG++;
    for (const o of combos) { const r = rodaW(g, o); tot++; if (r.w !== ref) { console.log('ERRO', nomeO(o), rot, JSON.stringify(naoArestas(g)), r.w, ref); process.exit(1); } }
    for (const comL of [false, true]) { const m = rodaM(g, comL); tot++; if (m.w !== ref) { console.log('ERRO MCQ', comL, rot, m.w, ref); process.exit(1); } } };
  for (let n = 1; n <= 6; n++) { const pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]); let c = 0;
    for (let E = 0; E < 2 ** pares.length; E++) { testa(mk(n, pares.filter((_, k) => E >> k & 1)), `n=${n} E=${E}`); c++; }
    console.log(`n=${n}: ${c} grafos rotulados (todos): ${combos.length} combinacoes de W + MCQ + MCQ+L = forca bruta`); }
  let am = 0; const rr = mulberry32(20261110);
  for (let q = 0; q < 2000; q++) { const n = 7 + (q % 8), p = 0.05 + 0.9 * rr(); testa(aleat(n, p, 7000000 + q), `n=${n} p=${p.toFixed(3)} sem=${7000000 + q}`); am++; }
  console.log(`amostra: ${am} grafos aleatorios, n = 7..14 (250 por n), p uniforme em [0,05; 0,95] (mulberry32 20261110), sementes 7000000+q`);
  // controle: W0[mf] gerados = estados de F impressos no §5q
  const ciclo = vs => vs.map((v, i) => [v, vs[(i + 1) % vs.length]]); const rng = (a, b) => Array.from({ length: b - a }, (_, i) => a + i);
  const paley = q => { const R = new Set(); for (let x = 1; x < q; x++) R.add(x * x % q); const E = []; for (let a = 0; a < q; a++) for (let b = a + 1; b < q; b++) if (R.has(b - a)) E.push([a, b]); return mk(q, E); };
  for (const [nm, g, esp] of [['compl C_38', compl(mk(38, ciclo(rng(0, 38)))), 146], ['Paley P_29', paley(29), 4124], ['Paley P_53', paley(53), 65661]]) {
    const r = rodaW(g, W0); console.log(`controle ${nm}: W0[mf] gerados = ${r.st.gerados} (F do §5q: ${esp}) ${r.st.gerados === esp ? 'IGUAL' : 'DIFERENTE'}`); }
  console.log(`conferencia: ${tot} execucoes em ${nG} grafos, todas = forca bruta; combinacoes: ${combos.map(nomeO).join(' ')}`);
} else if (modo === 'todos') {
  TEMPO = 1e9; const n = +process.argv[3], pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]);
  const cols = [...COLS.map(o => [nomeO(o), g => { const r = rodaW(g, o); return [r.st.gerados, r.st.estados, r.st.custo, r.w]; }]),
    ['MCQ', g => { const m = rodaM(g, false); return [m.nos, m.nos, m.custo, m.w]; }], ['MCQ+L', g => { const m = rodaM(g, true); return [m.nos, m.nos, m.custo, m.w]; }]];
  const est = cols.map(() => ({ s: 0, m: -1, pior: null, se: 0, me: 0, sc: 0, mc: 0, piorC: null })); const t0 = Date.now(); let N = 0;
  for (let E = 0; E < 2 ** pares.length; E++) { const g = mk(n, pares.filter((_, k) => E >> k & 1)); N++; let w0 = null;
    cols.forEach(([, f], i) => { const [a, b, c, w] = f(g); if (w0 === null) w0 = w; else if (w !== w0) { console.log('ERRO discordam', E); process.exit(1); }
      const s = est[i]; s.s += a; if (a > s.m) { s.m = a; s.pior = g; } s.se += b; if (b > s.me) s.me = b; s.sc += c; if (c > s.mc) { s.mc = c; s.piorC = g; } }); }
  console.log(`== todos n=${n}: ${N} grafos rotulados, ${Date.now() - t0} ms`);
  console.log('variante | gerados (MCQ: nos) medio | max | estados guardados medio/max | custo medio | custo max | pior grafo em gerados/nos: omega, ausentes');
  cols.forEach(([nm], i) => { const s = est[i]; console.log(`${nm} | ${(s.s / N).toFixed(3)} | ${s.m} | ${(s.se / N).toFixed(3)}/${s.me} | ${(s.sc / N).toFixed(2)} | ${s.mc} | ${omegaBruta(s.pior)}, ${JSON.stringify(naoArestas(s.pior))}`); });
} else if (modo === 'amostra') {
  const CAP = Number(process.env.CAP_CLIQUES || 2000000);
  const cols = [...COLS.map(o => [nomeO(o), g => { const r = rodaW(g, o); return { est: r.est, a: r.st.gerados, c: r.st.custo, e: r.st.estados, w: r.w, ms: r.ms, larg: r.st.larg }; }]),
    ['MCQ', g => { const m = rodaM(g, false); return { est: m.est, a: m.nos, c: m.custo, e: 0, w: m.w, ms: m.ms }; }], ['MCQ+L', g => { const m = rodaM(g, true); return { est: m.est, a: m.nos, c: m.custo, e: 0, w: m.w, ms: m.ms }; }]];
  console.log(`TEMPO_MS=${TEMPO}; celula = medio / MAX de gerados (W) ou nos (MCQ) [custo medio / MAX] (estouros); grafos = aleat(n,p,n*100003+round(1000p)*101+q), as sementes de aresta-pascal-ausentes.js`);
  console.log('n | p | Q | omega medio/max | largA(W0) medio/max | cliques medio/max | ' + cols.map(c => c[0]).join(' | ') + ' | ms');
  for (const lin of (process.argv[3] || '').split(';').filter(Boolean)) { const [n, p, Q] = lin.split(':').map(Number); const t0 = Date.now();
    const S = cols.map(() => ({ s: 0, m: 0, sc: 0, mc: 0, ok: 0, e: 0 })); let sw = 0, mw = 0, sl = 0, ml = 0, cl = [];
    for (let q = 1; q <= Q; q++) { const g = aleat(n, p, n * 100003 + Math.round(p * 1000) * 101 + q); let ref = null;
      cols.forEach(([, f], i) => { const r = f(g), o = S[i]; if (r.est) { o.e++; return; } o.ok++; o.s += r.a; o.m = Math.max(o.m, r.a); o.sc += r.c; o.mc = Math.max(o.mc, r.c);
        if (i === 0) { sl += r.larg; ml = Math.max(ml, r.larg); }
        if (ref === null) ref = r.w; else if (r.w !== ref) { console.log('ERRO discordam', n, p, q, cols[i][0], r.w, ref); process.exit(1); } });
      if (ref !== null) { sw += ref; mw = Math.max(mw, ref); }
      cl.push(contaCliques(g, CAP)); }
    const num = cl.filter(x => x[0] !== '>').map(Number), clS = num.length === Q ? `${(num.reduce((a, b) => a + b, 0) / Q).toFixed(0)} / ${Math.max(...num)}` : `${Q - num.length} de ${Q} > ${CAP}`;
    const cel = o => o.ok ? `${(o.s / o.ok).toFixed(1)} / ${o.m} [${(o.sc / o.ok).toFixed(0)} / ${o.mc}]${o.e ? ` (${o.e})` : ''}` : `- (${o.e})`;
    console.log(`${n} | ${p} | ${Q} | ${(sw / Q).toFixed(2)}/${mw} | ${(sl / Q).toFixed(1)}/${ml} | ${clS} | ${S.map(cel).join(' | ')} | ${Date.now() - t0}`); }
} else if (modo === 'familias') {
  const ciclo = vs => vs.map((v, i) => [v, vs[(i + 1) % vs.length]]);
  const range = (a, b, s = 1) => { const r = []; for (let i = a; i < b; i += s) r.push(i); return r; };
  const ehQR = q => { const s = new Set(); for (let x = 1; x < q; x++) s.add(x * x % q); return s; };
  const Fs = {
    'Paley P_q': { tam: [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113, 137, 149], g: q => { const R = ehQR(q), E = []; for (let a = 0; a < q; a++) for (let b = a + 1; b < q; b++) if (R.has(b - a)) E.push([a, b]); return mk(q, E); } },
    'complemento de C_n': { tam: [10, 20, 30, 40, 60, 80, 120, 160, 200], g: n => compl(mk(n, ciclo(range(0, n)))) },
    'complemento de grade k x k': { tam: range(3, 13), g: k => { const E = []; for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) { if (i + 1 < k) E.push([i * k + j, (i + 1) * k + j]); if (j + 1 < k) E.push([i * k + j, i * k + j + 1]); } return compl(mk(k * k, E)); } },
    'K_{2,...,2} (n=2m)': { tam: [5, 10, 15, 20, 30, 40, 60, 100], g: m => compl(mk(2 * m, range(0, m).map(i => [2 * i, 2 * i + 1]))) },
    'juncao de t C5 (n=5t)': { tam: [2, 4, 6, 8, 10, 14, 20, 30], g: t => { const E = range(0, t).flatMap(i => ciclo(range(5 * i, 5 * i + 5))); for (let a = 0; a < 5 * t; a++) for (let b = a + 1; b < 5 * t; b++) if (Math.floor(a / 5) !== Math.floor(b / 5)) E.push([a, b]); return mk(5 * t, E); } },
    'G(n, 0.5)': { tam: range(20, 121, 10), g: n => aleat(n, .5, n * 100003 + 500 * 101 + 1) },
  };
  const arqs = process.argv.slice(4); if (arqs.length) Fs['DIMACS'] = { tam: arqs, g: a => lerDimacs(a), nome: a => path.basename(a) };
  const sel = process.argv[3] && process.argv[3] !== 'todas' ? process.argv[3].split(',') : Object.keys(Fs);
  const cols = [W0, O(1, 1, 1, 'mf'), O(1, 1, 1, 'mg')];
  console.log(`TEMPO_MS = ${TEMPO} por execucao; uma coluna que estoura deixa de rodar nas linhas seguintes. W: gerados, estados, custo, ms; MCQ: nos, custo, ms`);
  for (const nome of Object.keys(Fs)) { if (!sel.some(s => nome.startsWith(s))) continue; const f = Fs[nome];
    console.log(`== ${nome}`); console.log(`param | n | ausentes | omega | ${cols.map(nomeO).join(' | ')} | MCQ | MCQ+L | largA(mf) | larg(mg)`);
    const para = Array(cols.length + 2).fill(false);
    for (const t of f.tam) { const g = f.g(t), n = g.length; let ref = null; const cel = []; let lmf = '?', lmg = '?';
      cols.forEach((o, i) => { if (para[i]) { cel.push('-'); return; } const r = rodaW(g, o); if (r.est) { para[i] = true; cel.push(`estourou (${r.ms} ms)`); return; }
        if (ref === null) ref = r.w; else if (r.w !== ref) { console.log('ERRO discordam', nome, t); process.exit(1); }
        if (i === 0) lmf = r.st.larg; if (i === 2) lmg = r.st.larg;
        cel.push(`${r.st.gerados}, ${r.st.estados}, ${r.st.custo}, ${r.ms}`); });
      [false, true].forEach((comL, j) => { const i = cols.length + j; if (para[i]) { cel.push('-'); return; } const m = rodaM(g, comL); if (m.est) { para[i] = true; cel.push(`estourou (${m.ms} ms)`); return; }
        if (ref === null) ref = m.w; else if (m.w !== ref) { console.log('ERRO MCQ discorda', nome, t, m.w, ref); process.exit(1); }
        cel.push(`${m.nos}, ${m.custo}, ${m.ms}`); });
      console.log(`${f.nome ? f.nome(t) : t} | ${n} | ${naoArestas(g).length} | ${ref ?? '?'} | ${cel.join(' | ')} | ${lmf} | ${lmg}`);
      if (para.every(Boolean)) break; } }
} else if (modo !== null) console.log('uso: conferir | todos <n> | amostra "n:p:Q;..." | familias [nomes] [arquivos DIMACS]');
