// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.chute-avaliacao
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-10
// atualizado_em: 2026-12-10
// Pedido do Guilherme (2026-12-10): "a partir de um grafo aleatório, dar um bom chute, avaliar o chute".
// Fronteira: fronteira.md §7 (alvo: clique de 58 em C500.9 ou 69 em C1000.9).
// Literatura: literatura-chute-inicial-2026-12-10.md. A busca local com troca 1-por-1 e tabu é a de
// Grosso-Locatelli-Pullan / DLS-MC [NÃO LIDO — só resultado de busca]; aqui é a linha de base, não método novo.
//
// Uso:
//   node chute-avaliacao.js guloso ARQ.clq R SEMENTE         R chutes gulosos de três tipos; histograma do tamanho
//   node chute-avaliacao.js local  ARQ.clq PASSOS SEMENTE TT  busca local a partir do chute; TT = tabu (passos)
//
// "Avaliar o chute" K: para cada v fora de K, falta(v) = |K \ N(v)|.
//   falta 0: v aumenta K (o chute não era maximal);
//   falta 1: v troca com um vértice de K (platô);
//   o tamanho de C0 ∪ C1 é a avaliação do chute (quanto espaço de melhora ele deixa).
// Todo clique impresso é conferido par a par contra a lista de arestas antes de sair.

'use strict';
const fs = require('fs');

function ler(arq) {
  const linhas = fs.readFileSync(arq, 'utf8').split(/\r?\n/);
  let n = 0; const ar = [];
  for (const l of linhas) {
    if (l[0] === 'p') n = +l.trim().split(/\s+/)[2];
    else if (l[0] === 'e') { const [, a, b] = l.trim().split(/\s+/); ar.push([+a - 1, +b - 1]); }
  }
  const adj = Array.from({ length: n }, () => new Uint8Array(n));
  for (const [a, b] of ar) { if (a !== b) { adj[a][b] = 1; adj[b][a] = 1; } }
  const nao = Array.from({ length: n }, (_, v) => { const r = []; for (let w = 0; w < n; w++) if (w !== v && !adj[v][w]) r.push(w); return Int32Array.from(r); });
  const grau = adj.map(r => r.reduce((s, x) => s + x, 0));
  return { n, m: ar.length, adj, nao, grau };
}

function rng(s) { let x = (s >>> 0) || 88172645; return () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; }; }

function conferir(G, K) {
  for (let i = 0; i < K.length; i++) for (let j = i + 1; j < K.length; j++) if (!G.adj[K[i]][K[j]]) return false;
  return new Set(K).size === K.length;
}

// Três chutes gulosos. cand = vértices adjacentes a todo o K atual.
//   aleatorio: escolhe qualquer candidato;
//   grau:      o de maior grau no grafo inteiro (empate aleatório);
//   vizinhanca: o que deixa mais candidatos depois de entrar (|cand ∩ N(v)|), o "best-in".
function guloso(G, tipo, r) {
  let cand = []; for (let v = 0; v < G.n; v++) cand.push(v);
  const K = [];
  while (cand.length) {
    let v;
    if (tipo === 'aleatorio') v = cand[Math.floor(r() * cand.length)];
    else {
      let melhor = -1, lista = [];
      for (const u of cand) {
        let s;
        if (tipo === 'grau') s = G.grau[u];
        else { s = 0; const a = G.adj[u]; for (const w of cand) s += a[w]; }
        if (s > melhor) { melhor = s; lista = [u]; } else if (s === melhor) lista.push(u);
      }
      v = lista[Math.floor(r() * lista.length)];
    }
    K.push(v);
    const a = G.adj[v]; cand = cand.filter(w => a[w]);
  }
  return K;
}

function modoGuloso(G, R, sem) {
  const r = rng(sem);
  for (const tipo of ['aleatorio', 'grau', 'vizinhanca']) {
    const hist = {}; let max = 0; const t0 = Date.now();
    for (let i = 0; i < R; i++) {
      const K = guloso(G, tipo, r);
      if (!conferir(G, K)) throw new Error('guloso devolveu não-clique');
      hist[K.length] = (hist[K.length] || 0) + 1; if (K.length > max) max = K.length;
    }
    const media = Object.entries(hist).reduce((s, [k, c]) => s + k * c, 0) / R;
    console.log(`guloso tipo=${tipo} R=${R} media=${media.toFixed(2)} max=${max} ms=${Date.now() - t0} hist=${JSON.stringify(hist)}`);
  }
}

// Busca local: chute guloso "vizinhanca", depois a cada passo
//   1. se C0 (falta 0, fora do tabu) não é vazio: entra o de C0 com mais vizinhos em C0 ∪ C1 (avaliação local);
//   2. senão, se C1 (falta 1, fora do tabu) não é vazio: troca aleatória; quem sai fica tabu por TT passos;
//   3. senão: perturba, tirando um vértice aleatório de K (fica tabu).
function modoLocal(G, PASSOS, sem, TT) {
  const r = rng(sem); const n = G.n;
  const inK = new Uint8Array(n), falta = new Int32Array(n), tabu = new Float64Array(n).fill(-1);
  let K = [];
  const entra = v => { inK[v] = 1; K.push(v); for (const w of G.nao[v]) falta[w]++; };
  const sai = (v, p) => { inK[v] = 0; K.splice(K.indexOf(v), 1); for (const w of G.nao[v]) falta[w]--; tabu[v] = p + TT; };
  for (const v of guloso(G, 'vizinhanca', r)) entra(v);
  let melhor = K.slice(); const inicio = K.length; let passoMelhor = 0; const t0 = Date.now();
  const marcos = [];
  for (let p = 0; p < PASSOS; p++) {
    const C0 = [], C1 = [];
    for (let v = 0; v < n; v++) if (!inK[v] && tabu[v] < p) { if (falta[v] === 0) C0.push(v); else if (falta[v] === 1) C1.push(v); }
    if (C0.length) {
      let best = -1, lista = [];
      for (const u of C0) { let s = 0; const a = G.adj[u]; for (const w of C0) s += a[w]; for (const w of C1) s += a[w]; if (s > best) { best = s; lista = [u]; } else if (s === best) lista.push(u); }
      entra(lista[Math.floor(r() * lista.length)]);
    } else if (C1.length) {
      const v = C1[Math.floor(r() * C1.length)];
      let fora = -1; for (const u of K) if (!G.adj[v][u]) { fora = u; break; }
      sai(fora, p); entra(v);
    } else {
      sai(K[Math.floor(r() * K.length)], p);
    }
    if (K.length > melhor.length) { melhor = K.slice(); passoMelhor = p; marcos.push(`${K.length}@${p}`); }
  }
  if (!conferir(G, melhor)) throw new Error('busca local devolveu não-clique');
  console.log(`local semente=${sem} TT=${TT} passos=${PASSOS} inicio=${inicio} melhor=${melhor.length} passo_melhor=${passoMelhor} s=${((Date.now() - t0) / 1000).toFixed(1)} marcos=${marcos.join(',')}`);
  console.log(`clique ${melhor.map(v => v + 1).sort((a, b) => a - b).join(' ')}`);
}

const [modo, arq, a, b, c] = process.argv.slice(2);
const G = ler(arq);
console.log(`grafo ${arq.split(/[\\/]/).pop()} n=${G.n} m=${G.m}`);
if (modo === 'guloso') modoGuloso(G, +a || 200, +b || 1);
else if (modo === 'local') modoLocal(G, +a || 100000, +b || 1, +c || 7);
else { console.error('modo: guloso | local'); process.exit(2); }
