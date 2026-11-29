// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.pascal-porcentagem-barato
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-29
// atualizado_em: 2026-11-29

// F19: linha exata por aresta, mais barata que LISTA (F19-poli e a 1a tentativa, que nao bastou) (gerar cada clique uma vez).
// Pedido do Guilherme (2026-11-29): "agora deixe mais barato que a lista".
//
// Por que F18 perdia para LISTA (pascal-porcentagem-2026-11-28.md, §13):
//   (1) a linha inteira conta cada k-clique em C(k,2) arestas, e depois divide; LISTA conta cada um uma vez;
//   (2) a passada da §9 varre todo par ausente contra todo vertice, mesmo em grafo esparso.
// F19 tira as duas coisas e guarda o resto (linha por aresta, Pascal, componentes, ramificacao):
//   - cada clique e contado na sua PRIMEIRA aresta (u < w, os dois menores vertices dele);
//   - a linha da aresta e R_e[j] = cliques {u, w} + j vertices de P, P = vizinhos comuns maiores que w;
//   - c_{j+2} = soma_e R_e[j] (sem dividir), omega = 2 + maior grau de R_e;
//   - R_e = I(H_e; x), H_e = pares ausentes dentro de P; vertice sem ausente entra como (1+x) (linha de Pascal),
//     H partido em pedacos multiplica, senao ramifica no vertice v de mais ausentes: I(H-v) + x I(H-v-ausentes de v);
//   - memoria por conjunto de vertices, comum a todas as arestas (I de um conjunto nao depende da aresta).
// Os dois primeiros niveis (vertices e arestas, e o P de cada aresta) sao os MESMOS de LISTA, com as mesmas
// consultas. A diferenca toda esta abaixo da aresta: LISTA visita cada clique de P; F19 conta por polinomio.
//
// Passo (o mesmo modelo de LISTA, que conta 1 por consulta de adjacencia e 1 por clique visitado):
//   1 por consulta de adjacencia; 1 por coeficiente escrito, somado ou multiplicado (a*b conta |a|*|b|);
//   1 por vertice lido numa varredura (grau, pedacos, chave da memoria); 1 por vizinho de H lido.
//
// Uso: node pascal-porcentagem-barato.js [ns=7,10,15,20,25] [ps=0.3,0.5,0.8] [grafos=100] [seed=1]
//      node pascal-porcentagem-barato.js exaustivo [N=7]   (todo grafo rotulado com ate N vertices, ordem natural)
// Mesmos grafos de pascal-porcentagem-formas.js (mesmo gerador e mesma semente por linha).

if (process.argv[2] === 'exaustivo') process.env.EXAUSTIVO = process.argv[3] ?? '7';
const ns = (process.env.EXAUSTIVO ? '' : process.argv[2] ?? '7,10,15,20,25').split(',').map(Number);
const ps = (process.argv[3] ?? '0.3,0.5,0.8').split(',').map(Number);
const G = +(process.argv[4] ?? 100);
const seed = +(process.argv[5] ?? 1);

function rng(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function randomGraph(n, p, rand) {
  const A = Array.from({ length: n }, () => Array(n).fill(false));
  for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) if (rand() < p) A[i][k] = A[k][i] = true;
  return A;
}

// LISTA: copia de exato() de pascal-porcentagem-formas.js, mesmo custo
function lista(A) {
  const n = A.length, c = Array(n + 1).fill(0); c[0] = 1; let passos = 0;
  const rec = (cand, k) => {
    for (let i = 0; i < cand.length; i++) {
      c[k + 1]++; passos++;
      const v = cand[i], novo = [];
      for (let q = i + 1; q < cand.length; q++) { passos++; if (A[v][cand[q]]) novo.push(cand[q]); }
      rec(novo, k + 1);
    }
  };
  rec([...Array(n).keys()], 0);
  return { c, passos };
}

// binomiais prontos (a linha de Pascal de k vertices sem ausente); montar a tabela nao conta: e a mesma para todo grafo
const PASCAL = [[1]];
for (let k = 1; k <= 64; k++) { const r = [1]; for (let j = 1; j < k; j++) r.push(PASCAL[k - 1][j - 1] + PASCAL[k - 1][j]); r.push(1); PASCAL.push(r); }

function f19poli(A) {
  const n = A.length, c = Array(n + 1).fill(0); c[0] = 1;
  let passos = 0;
  const memo = new Map();
  const mult = (a, b) => {
    if (a.length === 1) return b; if (b.length === 1) return a; // multiplicar por [1] nao e conta
    const r = Array(a.length + b.length - 1).fill(0);
    for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) r[i + j] += a[i] * b[j];
    passos += a.length * b.length; return r;
  };
  // I(H[S]; x) para S (lista em ordem crescente), H dado por Hl (ausentes de cada vertice dentro do P da aresta)
  let Hl = null;
  const I = S => {
    if (S.length === 0) return [1];
    if (S.length <= 2) { // 1 vertice: 1+x;  2 vertices: 1+2x+x^2 ou, se ausentes um do outro, 1+2x
      passos += S.length;
      if (S.length === 1) return [1, 1];
      const [a, b] = S; passos++;
      return Hl.get(a).includes(b) ? [1, 2] : [1, 2, 1];
    }
    const chave = S.join(','); passos += S.length;
    const ja = memo.get(chave); if (ja) return ja;
    const vivo = new Set(S);
    const g = new Map(); let iso = 0, v = -1, gv = 0;
    for (const x of S) {
      let k = 0; for (const y of Hl.get(x)) { passos++; if (vivo.has(y)) k++; }
      passos++; g.set(x, k);
      if (k === 0) iso++; else if (k > gv) { gv = k; v = x; }
    }
    let r;
    if (v === -1) { r = PASCAL[S.length]; passos += r.length; }
    else {
      // pedacos de H[S] sem os isolados
      const visto = new Set(), pedacos = [];
      for (const s of S) {
        if (g.get(s) === 0 || visto.has(s)) continue;
        const pc = [], pilha = [s]; visto.add(s);
        while (pilha.length) { const x = pilha.pop(); pc.push(x); for (const y of Hl.get(x)) { passos++; if (vivo.has(y) && !visto.has(y)) { visto.add(y); pilha.push(y); } } }
        pedacos.push(pc.sort((a, b) => a - b));
      }
      r = PASCAL[iso]; passos += r.length;
      if (pedacos.length > 1) for (const pc of pedacos) r = mult(r, I(pc));
      else {
        const pc = pedacos[0];
        // ramifica no vertice v de mais ausentes
        const semV = pc.filter(x => x !== v); passos += pc.length;
        const tira = new Set(Hl.get(v)); passos += tira.size;
        const comV = semV.filter(x => !tira.has(x)); passos += semV.length;
        const a = I(semV), b = I(comV);
        const s = Array(Math.max(a.length, b.length + 1)).fill(0);
        a.forEach((x, i) => { s[i] += x; }); b.forEach((x, i) => { s[i + 1] += x; });
        passos += a.length + b.length;
        r = mult(r, s);
      }
    }
    memo.set(chave, r);
    return r;
  };
  // os dois primeiros niveis: os mesmos de LISTA
  const viz = [];
  for (let u = 0; u < n; u++) {
    c[1]++; passos++;
    const Nu = []; for (let w = u + 1; w < n; w++) { passos++; if (A[u][w]) Nu.push(w); }
    viz.push(Nu);
  }
  let omega = n > 0 ? 1 : 0;
  for (let u = 0; u < n; u++) {
    const Nu = viz[u];
    for (let i = 0; i < Nu.length; i++) {
      const w = Nu[i], P = [];
      for (let q = i + 1; q < Nu.length; q++) { passos++; if (A[w][Nu[q]]) P.push(Nu[q]); }
      // a linha da aresta {u, w}
      let R;
      if (P.length === 0) R = [1];
      else {
        // H_e: pares ausentes dentro de P (as mesmas consultas que LISTA faz no 3o nivel)
        Hl = new Map(P.map(x => [x, []]));
        for (let a = 0; a < P.length; a++) for (let b = a + 1; b < P.length; b++) {
          passos++; if (!A[P[a]][P[b]]) { Hl.get(P[a]).push(P[b]); Hl.get(P[b]).push(P[a]); }
        }
        // com memoria comum, o mesmo conjunto tem o mesmo H em qualquer aresta (H = ausentes de G)
        R = I(P);
      }
      for (let j = 0; j < R.length; j++) c[j + 2] += R[j];
      passos += R.length;
      omega = Math.max(omega, R.length + 1);
    }
  }
  return { c, passos, omega };
}


// Folhas de Pascal com pivo (a arvore SCT de Jain e Seshadhri, WSDM 2020, com pivo = o primeiro de S).
// Num conjunto S de candidatos, toma p = o primeiro de S e le os ausentes de p em S. Dois passos possiveis:
//   PIVO: todo clique de S cai em um caso so:
//     (a) nao usa nenhum ausente de p: vive em {p} + (S e vizinhos de p); p entra ou nao, fator (1+x),
//         e p vira "pivo" (conta no expoente da linha de Pascal, sem abrir galho);
//     (b) usa algum ausente de p: pega o primeiro, v_i; ele fica "preso", e o resto vive em
//         S e vizinhos de v_i, sem p e sem v_1..v_{i-1}.
//   LISTA: o passo de LISTA no primeiro vertice: p preso (S e vizinhos de p) ou p fora (S sem p).
// limite = ate quantos ausentes de p o PIVO e usado; acima disso, o passo LISTA.
//   limite = Infinity: sempre pivo (F19-piv).  limite = 1: F19, a que fica; com ela F19 <= LISTA em todo grafo
//   (prova em pascal-porcentagem-2026-11-28.md, §14).
// Quando S esvazia, a folha vale x^presos (1+x)^pivos: uma linha de Pascal deslocada, somada de uma vez em c.
// Nao ha polinomio para multiplicar: cada folha escreve so a sua linha.
function f19(A, limite = 1) {
  const n = A.length, c = Array(n + 1).fill(0); c[0] = 1;
  let passos = 0, omega = n > 0 ? 1 : 0;
  const folha = (h, q) => { const r = PASCAL[q]; for (let j = 0; j < r.length; j++) c[h + 2 + j] += r[j]; passos += r.length; omega = Math.max(omega, h + q + 2); };
  const rec = (S, h, q) => {
    if (S.length === 0) { folha(h, q); return; }
    const p = S[0], Np = [], aus = [];
    for (let i = 1; i < S.length; i++) { passos++; if (A[p][S[i]]) Np.push(S[i]); else aus.push(S[i]); }
    if (aus.length > limite) { rec(Np, h + 1, q); rec(S.slice(1), h, q); return; } // passo LISTA
    rec(Np, h, q + 1);
    const fora = new Set([p]);
    for (const v of aus) {
      const C = [];
      for (const x of S) { if (x === v || fora.has(x)) continue; passos++; if (A[v][x]) C.push(x); }
      rec(C, h + 1, q); fora.add(v);
    }
  };
  // os dois primeiros niveis: os mesmos de LISTA, com as mesmas consultas
  const viz = [];
  for (let u = 0; u < n; u++) {
    c[1]++; passos++;
    const Nu = []; for (let w = u + 1; w < n; w++) { passos++; if (A[u][w]) Nu.push(w); }
    viz.push(Nu);
  }
  for (let u = 0; u < n; u++) {
    const Nu = viz[u];
    for (let i = 0; i < Nu.length; i++) {
      const w = Nu[i], P = [];
      for (let q = i + 1; q < Nu.length; q++) { passos++; if (A[w][Nu[q]]) P.push(Nu[q]); }
      rec(P, 0, 0); // a linha da aresta {u, w} = soma das folhas abaixo dela
    }
  }
  return { c, passos, omega };
}

const igual = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
const corta = c => { const r = c.slice(); while (r.length > 1 && r[r.length - 1] === 0) r.pop(); return r; };

if (process.env.EXAUSTIVO) {
  const N = +process.env.EXAUSTIVO; let tot = 0, errado = 0;
  const conta = { 'F19-piv': [0, 0, null], F19: [0, 0, null] }; // [acima de LISTA, pior razao, grafo do pior]
  for (let n = 1; n <= N; n++) {
    const pares = []; for (let i = 0; i < n; i++) for (let k = i + 1; k < n; k++) pares.push([i, k]);
    for (let mask = 0; mask < 2 ** pares.length; mask++) {
      const A = Array.from({ length: n }, () => Array(n).fill(false));
      pares.forEach(([i, k], b) => { if (mask >> b & 1) A[i][k] = A[k][i] = true; });
      const L = lista(A), cl = corta(L.c); tot++;
      for (const [nome, lim] of [['F19-piv', Infinity], ['F19', 1]]) {
        const F = f19(A, lim); if (!igual(cl, corta(F.c))) errado++;
        const r = F.passos / L.passos, t = conta[nome];
        if (F.passos > L.passos) t[0]++; if (r > t[1]) { t[1] = r; t[2] = { n, ausentes: pares.filter((_, b) => !(mask >> b & 1)), LISTA: L.passos, F: F.passos }; }
      }
    }
  }
  console.log(`exaustivo: todo grafo rotulado com 1 a ${N} vertices (${tot} grafos), ordem natural dos vertices`);
  console.log(`contagens erradas (F19-piv e F19 juntas): ${errado}`);
  for (const [nome, [ac, pior, g]] of Object.entries(conta)) console.log(`${nome.padEnd(8)} gastou mais que LISTA em ${ac} grafos; pior razao ${pior.toFixed(4)}; pior grafo ${JSON.stringify(g)}`);
  process.exit(0);
}
console.log(`F19 contra LISTA: ${G} grafos G(n,p) por linha, seed=${seed} (mesmos grafos de pascal-porcentagem-formas.js)`);
console.log('F19-poli = 1a tentativa (polinomio por aresta, com memoria);  F19-piv = folhas de Pascal, sempre pivo;');
console.log('F19 = folhas de Pascal, pivo so com ate 1 ausente, senao passo LISTA (a que fica)');
console.log('pior = maior razao F19/LISTA num grafo so;  acima = grafos em que F19 gastou MAIS que LISTA\n');
console.log('n   p         LISTA   F19-poli    F19-piv        F19   LISTA/F19   pior   acima   F19 exata   omega certo');
let todasCertas = true, linhasPerdidas = 0, grafosAcima = 0, grafos = 0, piorGeral = 0;
for (const n of ns) for (const p of ps) {
  const rand = rng(seed * 1000 + n * 10 + Math.round(p * 10));
  let pl = 0, pp = 0, pv = 0, pf = 0, certas = 0, om = 0, pior = 0, acima = 0;
  for (let g = 0; g < G; g++) {
    const A = randomGraph(n, p, rand);
    const L = lista(A), Fp = f19poli(A), Fv = f19(A, Infinity), F = f19(A, 1);
    pl += L.passos; pp += Fp.passos; pv += Fv.passos; pf += F.passos; grafos++;
    pior = Math.max(pior, F.passos / L.passos); if (F.passos > L.passos) acima++;
    const cl = corta(L.c);
    if (igual(cl, corta(F.c)) && igual(cl, corta(Fp.c)) && igual(cl, corta(Fv.c))) certas++; else todasCertas = false;
    if (F.omega === cl.length - 1) om++;
  }
  if (pf >= pl) linhasPerdidas++; grafosAcima += acima; piorGeral = Math.max(piorGeral, pior);
  console.log(`${String(n).padEnd(3)} ${p.toFixed(2)}  ${String(Math.round(pl / G)).padStart(12)}  ${String(Math.round(pp / G)).padStart(9)}  ${String(Math.round(pv / G)).padStart(9)}  ${String(Math.round(pf / G)).padStart(9)}  ${(pl / pf).toFixed(2).padStart(9)}  ${pior.toFixed(3).padStart(5)}  ${String(acima).padStart(5)}   ${String(certas).padStart(4)}/${G}    ${String(om).padStart(4)}/${G}`);
}
console.log(`\ntodas as linhas exatas (F19, F19-piv e F19-poli): ${todasCertas ? 'sim' : 'NAO'}`);
console.log(`linhas em que a media de F19 nao ficou abaixo da de LISTA: ${linhasPerdidas} de ${ns.length * ps.length}`);
console.log(`grafos em que F19 gastou mais que LISTA: ${grafosAcima} de ${grafos};  pior razao F19/LISTA num grafo: ${piorGeral.toFixed(3)}`);
