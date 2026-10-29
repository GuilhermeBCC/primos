// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.niveis-gerais
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Testa as hipóteses levantadas na comparação de níveis (2026-10-29):
//   H-a: para decidir "existe K_k?", o primeiro nível que nunca erra é o dos cliques de k-1 vértices.
//   H-b: o nível dos triângulos (j=3) é enganado ao procurar K5, assim como as arestas (j=2) ao procurar K4.
//   H-c: o custo cresce com o número de cliques do nível usado.
//
// Filtro geral do nível j para o alvo k (1 <= j <= k-1):
//   cada j-clique C fica vivo se existem >= k-j vértices w ligados a todo C tais que
//   todos os j-subconjuntos de C+{w} que contêm w também estão vivos. Repete até parar.
//   Resposta do nível: "talvez exista K_k" se sobrar algum j-clique vivo; "não existe" se não sobrar.
//   j=1 é o k-core, j=2 o k-truss, j=3 o filtro de triângulos da comparação.
// O filtro nunca apaga um j-clique que está dentro de um K_k (dentro do K_k ele tem k-j extensões vivas),
// então o único erro possível é dizer "talvez" quando não existe K_k (falso positivo).
//
// Grafos: adjacência como máscara de bits (n <= 30).
const MODO = process.argv[2] || "tudo", SEED = +(process.argv[3] || 1);
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const r = rng(SEED);
const bits = m => { const o = []; for (let i = 0; m; i++, m >>>= 1) if (m & 1) o.push(i); return o; };
function cliquesDe(adj, j) { // todas as máscaras de j-cliques
  const n = adj.length, out = [];
  (function rec(mask, cand, s) {
    if (s === j) { out.push(mask); return; }
    for (let c = cand; c; c &= c - 1) { const v = 31 - Math.clz32(c & -c); rec(mask | 1 << v, cand & adj[v] & ~((2 << v) - 1), s + 1); }
  })(0, (1 << n) - 1 >>> 0 || -1 >>> 0, 0);
  return out;
}
function omega(adj) {
  let best = 0;
  (function rec(cand, s) { if (s > best) best = s; if (s + bits(cand).length <= best) return; for (let c = cand; c; c &= c - 1) { const v = 31 - Math.clz32(c & -c); rec(cand & adj[v] & ~((2 << v) - 1), s + 1); } })((1 << adj.length) - 1 >>> 0, 0);
  return best;
}
function filtro(adj, k, j) { // devolve quantos j-cliques sobram
  const n = adj.length, lista = cliquesDe(adj, j), vivo = new Set(lista);
  let mudou = true;
  while (mudou) {
    mudou = false;
    for (const C of lista) {
      if (!vivo.has(C)) continue;
      const cs = bits(C); let comum = (1 << n) - 1 >>> 0; for (const v of cs) comum &= adj[v];
      let ext = 0;
      for (const w of bits(comum)) {
        let ok = true;
        for (const tira of cs) if (!vivo.has((C & ~(1 << tira)) | 1 << w)) { ok = false; break; }
        if (ok && ++ext >= k - j) break;
      }
      if (ext < k - j) { vivo.delete(C); mudou = true; }
    }
  }
  return vivo.size;
}
const deMatriz = (n, ed) => { const adj = Array(n).fill(0); for (const [u, v] of ed) { adj[u] |= 1 << v; adj[v] |= 1 << u; } return adj; };
function gnp(n, p) { const ed = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) ed.push([i, j]); return deMatriz(n, ed); }
// tabela de erros: para cada (k, j), em quantos grafos SEM K_k o nível j diz "talvez"
function tabela(titulo, grafos, kMax) {
  const err = {}, sem = {};
  for (const adj of grafos) {
    const w = omega(adj);
    for (let k = 3; k <= kMax; k++) {
      if (w >= k) continue;
      sem[k] = (sem[k] || 0) + 1;
      for (let j = 1; j <= k - 1; j++) if (filtro(adj, k, j) > 0) err[k + "," + j] = (err[k + "," + j] || 0) + 1;
    }
  }
  for (let k = 3; k <= kMax; k++) console.log(`${titulo} | k=${k} | grafos_sem_K${k}=${sem[k] || 0} | ` + [...Array(k - 1).keys()].map(i => `erros_nivel_j=${i + 1}:${err[k + "," + (i + 1)] || 0}`).join(" "));
}

if (MODO === "tudo" || MODO === "exaustivo") {
  for (const n of [5, 6]) {
    const pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]);
    const gs = []; for (let m = 0; m < 1 << pares.length; m++) gs.push(deMatriz(n, pares.filter((_, k) => m >> k & 1)));
    tabela(`EXAUSTIVO n=${n} grafos=${gs.length}`, gs, n);
  }
}
if (MODO === "tudo" || MODO === "aleatorio") {
  for (const [n, p, q] of [[12, 0.5, 300], [12, 0.8, 300], [16, 0.7, 150]]) {
    const gs = []; for (let t = 0; t < q; t++) gs.push(gnp(n, p));
    tabela(`ALEATORIO G(${n},${p}) grafos=${q}`, gs, 7);
  }
}
if (MODO === "tudo" || MODO === "armadilha") {
  // politopo cruzado K_{2,2,...,2} com m partes: 2m vértices, liga tudo menos o "par" de cada parte; omega = m
  for (let m = 2; m <= 6; m++) {
    const n = 2 * m, ed = []; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) if (a >> 1 !== b >> 1) ed.push([a, b]);
    const adj = deMatriz(n, ed), k = m + 1;
    console.log(`ARMADILHA K_{2x${m}} | omega=${omega(adj)} | procura K${k} | ` + [...Array(k - 1).keys()].map(i => `nivel_j=${i + 1}:${filtro(adj, k, i + 1) > 0 ? "talvez(erro)" : "nao_existe(certo)"}`).join(" "));
  }
}
if (MODO === "tudo" || MODO === "custo") {
  // quantos j-cliques existem (tamanho do espaço do nível j) em G(n,1/2), média de 3 grafos
  for (const n of [15, 20, 25, 30]) {
    const soma = {}; let ws = 0;
    for (let t = 0; t < 3; t++) { const adj = gnp(n, 0.5); ws += omega(adj); for (let j = 1; j <= 7; j++) soma[j] = (soma[j] || 0) + cliquesDe(adj, j).length; }
    console.log(`CUSTO G(${n},0.5) omega_medio=${(ws / 3).toFixed(1)} | ` + Object.entries(soma).map(([j, s]) => `j=${j}:${Math.round(s / 3)}`).join(" "));
  }
}
