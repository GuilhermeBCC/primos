// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.contador-aglomerados-escala
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-02
// Pedido do Guilherme (2026-12-01): "teste com mais sementes e grafos maiores" o contador por aglomerados
// (contador-aglomerados.js). Cinco sementes por grafo, n até 2560, grau médio de H (não-arestas) fixo perto de 6,4
// nos grafos esparsos em H.
// Referências independentes:
//  - listagem com bitsets (conferir-a5-bitset.js), só onde cabe (n ≤ 320);
//  - inclusão-exclusão nas não-arestas (a peneira feita por fórmula, K ≤ 6 desde 2026-12-02):
//      a_k = Σ_{F ⊆ E(H)} (−1)^|F| C(n − |V(F)|, k − |V(F)|) = Σ_W g(W)·C(n − |W|, k − |W|),
//      g(W) = Σ_{F ⊆ E(H[W]), V(F) = W} (−1)^|F|, que é zero se H[W] tem vértice isolado e é o produto sobre as
//      componentes de H[W]. Com |W| ≤ 5 as formas são: W conexo (2..5), duas arestas soltas (2+2) e aresta + conexo
//      de 3 (2+3). As formas desconexas são contadas por "arestas de H sem ponta em N[W]".
//    Não usa log, Möbius sobre subconjuntos nem a recorrência exponencial; enumera os conexos com código próprio.
// Uso: node contador-aglomerados-escala.js
const { contarAglomerados } = require('./contador-aglomerados.js');
const { contarBitset } = require('./conferir-a5-bitset.js');
const agora = () => Number(process.hrtime.bigint()) / 1e6;

function gerar(n, p, semente) { // mulberry32, aritmética inteira de 32 bits exata (Math.imul), uma semente por grafo.
  // Até 2026-12-02 usava o congruencial dos outros scripts, s·1103515245 em ponto flutuante: o produto passa de 2^53,
  // perde bits e os grafos de n ≥ 640 saíam com menos não-arestas que o p nominal.
  let s = semente >>> 0;
  const rnd = () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const H = new Uint8Array(n * n); let mH = 0;
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (!(rnd() < p)) { H[u * n + v] = H[v * n + u] = 1; mH++; }
  return { H, mH };
}

const binom = (a, b) => { if (b < 0 || a < b) return 0n; let r = 1n; for (let i = 1; i <= b; i++) r = r * BigInt(a - b + i) / BigInt(i); return r; };
function gDe(s, mask) { // g = Σ_{F ⊆ arestas, cobrindo os s vértices} (−1)^|F| = Σ_{I independente} (−1)^(s − |I|)
  // (inclusão-exclusão nos vértices descobertos U: Σ_{F ⊆ E(H[W∖U])} (−1)^|F| = [W∖U independente]). Custo 2^s.
  const adj = new Array(s).fill(0); let b = 0;
  for (let i = 0; i < s; i++) for (let j = i + 1; j < s; j++) { if (mask >> b & 1) { adj[i] |= 1 << j; adj[j] |= 1 << i; } b++; }
  let g = 0;
  for (let I = 0; I < 1 << s; I++) {
    let ok = true, t = 0; for (let v = 0; v < s && ok; v++) if (I >> v & 1) { t++; if (adj[v] & I) ok = false; }
    if (ok) g += (s - t) % 2 ? -1 : 1;
  }
  return g;
}

// Formas de W (|W| ≤ 6, H[W] sem vértice isolado), cada componente conexo de tamanho ≥ 2; g(W) = Π g(componente):
//  conexo 2..6; 2+2; 2+3; 2+4; 3+3; 2+2+2. "Livre": A e B disjuntos e sem aresta de H entre eles (A ∩ N[B] = ∅).
//  P22  = pares livres de arestas                     = ½ Σ_e livres(e)
//  Q23  = Σ_{B conexo de 3} g(B)·livres(B)             (2+3, sinal −)
//  S24  = Σ_{A conexo de 4} g(A)·livres(A)             (2+4, sinal −)
//  S33  = ½ Σ_B g(B)·(Σ_{B'} g(B') − Σ_{B' toca N[B]} g(B'))     (3+3, sinal +)
//  P222 = ⅓ Σ_{pares livres {e,f}} livres(e ∪ f)       (2+2+2, sinal −), com
//         livres(e ∪ f) = m − t(e) − t(f) + b(e,f), t(X) = nº de arestas que tocam N[X], b = nº das que tocam os dois.
//         Σ dos três primeiros termos sai de somas por aresta; Σ b troca a ordem: para cada aresta h, conta os pares
//         livres dentro de L(h) = {arestas que tocam N[h]}.
function contarInclusaoExclusao(n, H, K) {
  if (K > 6) throw new Error('forma fechada escrita só para K <= 6');
  const viz = Array.from({ length: n }, () => []);
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (H[u * n + v]) { viz[u].push(v); viz[v].push(u); }
  const ar = []; for (let u = 0; u < n; u++) for (const v of viz[u]) if (v > u) ar.push([u, v]);
  const m = ar.length, idAresta = new Map(); ar.forEach(([u, v], i) => idAresta.set(u * n + v, i));
  const marca = new Int32Array(n); let carimbo = 0;
  const vizFechada = W => { carimbo++; const NW = []; for (const u of W) { if (marca[u] !== carimbo) { marca[u] = carimbo; NW.push(u); } for (const x of viz[u]) if (marca[x] !== carimbo) { marca[x] = carimbo; NW.push(x); } } return NW; };
  const livres = W => { // arestas de H sem ponta em N[W]
    const NW = vizFechada(W); let somaGrau = 0, dentro2 = 0;
    for (const u of NW) { somaGrau += viz[u].length; for (const x of viz[u]) if (marca[x] === carimbo) dentro2++; }
    return m - (somaGrau - dentro2 / 2);
  };
  const tocam = W => { // ids das arestas com ponta em N[W]
    const NW = vizFechada(W), ids = [];
    for (const u of NW) for (const x of viz[u]) if (marca[x] !== carimbo || u < x) ids.push(idAresta.get(Math.min(u, x) * n + Math.max(u, x)));
    return ids;
  };
  const livrePar = (i, j) => { const [a, b] = ar[i], [c, d] = ar[j];
    return a !== c && a !== d && b !== c && b !== d && !H[a * n + c] && !H[a * n + d] && !H[b * n + c] && !H[b * n + d]; };

  const Gs = new Array(K + 1).fill(0), memo = new Map(); let P22x2 = 0, Q23 = 0, S24 = 0, conjuntos = 0;
  const tres = [], gTres = [];
  const processar = T => {
    conjuntos++; const s = T.length; let mask = 0, b = 0;
    for (let i = 0; i < s; i++) for (let j = i + 1; j < s; j++) { if (H[T[i] * n + T[j]]) mask |= 1 << b; b++; }
    const key = mask * 16 + s; let g = memo.get(key); if (g === undefined) { g = gDe(s, mask); memo.set(key, g); }
    Gs[s] += g;
    if (s === 2 && K >= 4) P22x2 += livres(T);
    if (s === 3 && K >= 5) Q23 += g * livres(T);
    if (s === 3 && K >= 6) { tres.push(T); gTres.push(g); }
    if (s === 4 && K >= 6) S24 += g * livres(T);
  };
  for (let v = 0; v < n; v++) { // conexos com menor vértice v, por camadas, sem repetir (chave ordenada)
    let camada = [[v]];
    for (let s = 2; s <= K; s++) {
      const vistos = new Set(), prox = [];
      for (const S of camada) for (const u of S) for (const x of viz[u]) {
        if (x <= v || S.includes(x)) continue;
        const T = [...S, x].sort((a, b) => a - b), chave = T.join(',');
        if (vistos.has(chave)) continue; vistos.add(chave); prox.push(T); processar(T);
      }
      camada = prox;
    }
  }
  let S33x2 = 0, P222x3 = 0;
  if (K >= 6) {
    // 3+3
    const porVertice = Array.from({ length: n }, () => []); tres.forEach((T, i) => { for (const x of T) porVertice[x].push(i); });
    const G3 = gTres.reduce((s, g) => s + g, 0), visto = new Int32Array(tres.length); let selo = 0;
    tres.forEach((T, i) => {
      selo++; let perto = 0;
      for (const x of vizFechada(T)) for (const j of porVertice[x]) if (visto[j] !== selo) { visto[j] = selo; perto += gTres[j]; }
      S33x2 += gTres[i] * (G3 - perto);
    });
    // 2+2+2
    const t = new Array(m), L = new Array(m); let T = 0;
    for (let i = 0; i < m; i++) { L[i] = tocam(ar[i]); t[i] = L[i].length; T += t[i]; }
    let soma3x2 = 0;     // Σ_e Σ_{f livre de e} (m − t(e) − t(f)), cada par duas vezes
    for (let i = 0; i < m; i++) { const F = m - t[i]; let tPerto = 0; for (const j of L[i]) tPerto += t[j]; soma3x2 += (m - t[i]) * F - (T - tPerto); }
    let somaB = 0;       // Σ_h nº de pares livres {e, f} ⊆ L(h)
    for (let h = 0; h < m; h++) { const Lh = L[h]; for (let x = 0; x < Lh.length; x++) for (let y = x + 1; y < Lh.length; y++) if (livrePar(Lh[x], Lh[y])) somaB++; }
    P222x3 = soma3x2 / 2 + somaB;
  }
  const a = [1n];
  for (let k = 1; k <= K; k++) {
    let x = binom(n, k);
    for (let s = 2; s <= K; s++) x += BigInt(Gs[s]) * binom(n - s, k - s);
    x += BigInt(P22x2 / 2) * binom(n - 4, k - 4) - BigInt(Q23) * binom(n - 5, k - 5);
    x += (BigInt(S33x2 / 2) - BigInt(S24) - BigInt(P222x3 / 3)) * binom(n - 6, k - 6);
    a.push(x);
  }
  return { a, conjuntos, m };
}
module.exports = { contarInclusaoExclusao, gerar };

if (require.main === module) {
  const CASOS = [[40, 0.7, 5], [80, 0.95, 6], [160, 0.95, 5], [320, 0.98, 5], [640, 0.99, 5], [1280, 0.995, 5], [2560, 0.9975, 5],
    [40, 0.7, 6], [160, 0.95, 6], [320, 0.98, 6], [640, 0.99, 6]];   // linhas de K = 6 acrescentadas em 2026-12-02
  const SEMENTES = [2026, 2027, 2028, 2029, 2030];
  const med = xs => { const s = [...xs].sort((a, b) => a - b); return s[s.length >> 1]; };
  const resumo = [];
  for (const [n, p, K] of CASOS) {
    const tAg = [], tBi = [], tIE = [], conj = []; let iguais = 0, conferidos = 0;
    for (const semente of SEMENTES) {
      const { H, mH } = gerar(n, p, semente);
      let t = agora(); const ag = contarAglomerados(n, H, K); tAg.push(agora() - t); conj.push(ag.conjuntos);
      const ak = ag.a.slice(1).join(' '); let linha = `G(${n},${p}) semente=${semente} nao-arestas=${mH} (esperado ${((1 - p) * n * (n - 1) / 2).toFixed(0)}) K=${K}: aglomerados ${tAg.at(-1).toFixed(0)} ms (${ag.conjuntos} conexos), a_k = ${ak}`;
      let ok = true;
      if (n <= (K >= 6 ? 160 : 320)) {   // bitset com K = 6 visita todos os 5-cliques
        t = agora(); const bi = contarBitset(n, H, K); tBi.push(agora() - t);
        const igual = bi.slice(1).join(' ') === ak; ok = ok && igual;
        linha += `; bitset ${tBi.at(-1).toFixed(0)} ms ${igual ? 'igual' : 'DIFERENTE: ' + bi.slice(1).join(' ')}`;
      }
      if (K <= 6) {
        t = agora(); const ie = contarInclusaoExclusao(n, H, K); tIE.push(agora() - t);
        const igual = ie.a.slice(1).join(' ') === ak; ok = ok && igual;
        linha += `; incl-excl ${tIE.at(-1).toFixed(0)} ms ${igual ? 'igual' : 'DIFERENTE: ' + ie.a.slice(1).join(' ')}`;
      }
      conferidos++; if (ok) iguais++;
      console.log(linha);
    }
    const f = xs => xs.length ? `${med(xs).toFixed(0)} ms (min ${Math.min(...xs).toFixed(0)}, max ${Math.max(...xs).toFixed(0)})` : '-';
    resumo.push(`G(${n},${p}) K=${K}: ${iguais}/${conferidos} sementes com todas as referencias iguais; mediana aglomerados ${f(tAg)}; bitset ${f(tBi)}; incl-excl ${f(tIE)}; conexos mediana ${med(conj)}`);
  }
  console.log('\nRESUMO (mediana de 5 sementes)'); resumo.forEach(l => console.log(l));
}
