// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.fatia-central
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-03
// atualizado_em: 2026-12-03
// Pedido do Guilherme (2026-12-03): "teste a fatia central do clique no lab".
// Fonte do que se testa: Wegener 1987, §6.14 (Teoremas 14.1 e 14.2), lido em literatura-monotono-fatias-2026-12-03.md §3.
//
// Fatia de f com l arestas: f^l(G) = 0 se G tem menos de l arestas, 1 se tem mais, e f(G) se tem exatamente l.
// Pergunta: "G tem k-clique?" restrita aos grafos com exatamente l arestas.
//
// Modos:
//   conferir NMAX SEM  BK (bitset BigInt) contra força bruta em todos os subconjuntos, grafos sorteados n <= NMAX.
//   canonica NMAX SEM  fatia canônica: l = C(m,2). Confere a regra do Teorema 14.1 ("pelo menos m vértices com
//                      grau >= m-1") contra o BK, em grafos com exatamente C(m,2) arestas.
//   central  NLIST SEM fatia central pela redução de Dunne (Teorema 14.2): de H em n vértices (n par, l arestas,
//                      l >= C(n/2,2)) monta G' em 5n vértices com exatamente ceil(C(5n,2)/2) arestas, e
//                      omega(G') >= 5n/2 <=> omega(H) >= n/2. Mede, em G', os decisores por contagem do lab (grau,
//                      núcleo, cores, guloso) e o custo do BK em G' contra o custo em H.
//   NLIST: lista de n pares separada por vírgula (ex.: 10,12,14). SEM: sorteios por família e n.
// Acréscimo (2026-12-03, pedido "Sim, adaptar e testar"): TRECHO com teto interno CORES ou PECAS, portados de
// trechos-teto-interno.js para BigInt, na mesma ordem de vértices (menor primeiro) e com o mesmo limite de 60 C5.
//   conferir-trecho    teto TRECHO (descendo m, como o original) nas junções de C5 de trechos-teto-interno.js juncao;
//                      a saída deve repetir a do original.
//   trecho NLIST SEM [FAMS]  decisores "há k-clique?" em H (k = n/2) e em G' (k = 5n/2): CORES, TRECHO-CORES (TRC)
//                      e TRECHO-PECAS (TRP), cada um rodando só em m = k. FAMS: lista de famílias (padrão
//                      KM,C5C5M,PLANT,GNP75; também C5x3, C5x4, C7x4: ciclos ímpares com omega = n/2 - 1).
'use strict';
const MODO = process.argv[2] || 'conferir';

let passos = 0;
const B1 = 1n;
const bit = v => B1 << BigInt(v);
function pc(x) { let c = 0; while (x) { x &= x - B1; c++; } return c; }
function low(x) { let v = 0; while (!((x >> BigInt(v)) & B1)) v++; return v; }
function bits(x) { const o = []; let v = 0; while (x) { if (x & B1) o.push(v); x >>= B1; v++; } return o; }
const Cb = (a, b) => { if (b < 0 || b > a) return 0; let x = 1; for (let i = 0; i < b; i++) x = x * (a - i) / (i + 1); return Math.round(x); };
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function embaralha(a, r) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// ---- grafo ----
function vazio(n) { return { n, adj: new Array(n).fill(0n) }; }
function liga(G, u, v) { G.adj[u] |= bit(v); G.adj[v] |= bit(u); }
function tem(G, u, v) { return ((G.adj[u] >> BigInt(v)) & B1) === B1; }
function narestas(G) { let s = 0; for (const a of G.adj) s += pc(a); return s / 2; }
function todos(n) { return (B1 << BigInt(n)) - B1; }

// ---- cores gulosas (teto) e BK com pivô e corte por cores ----
function cores(adj, S) { let k = 0; while (S) { k++; let livre = S, cls = 0n; while (livre) { passos++; const v = low(livre); cls |= bit(v); livre &= ~(adj[v] | bit(v)); } S &= ~cls; } return k; }
function bk(G) {
  const adj = G.adj; let best = 0;
  (function rec(r, P, X) {
    passos++;
    if (!P) { if (!X) best = Math.max(best, r); return; }
    if (r + cores(adj, P) <= best) return;
    let piv = -1, m = -1; for (const u of bits(P | X)) { passos++; const g = pc(P & adj[u]); if (g > m) { m = g; piv = u; } }
    for (const v of bits(P & ~adj[piv])) { rec(r + 1, P & adj[v], X & adj[v]); P &= ~bit(v); X |= bit(v); }
  })(0, todos(G.n), 0n);
  return best;
}
function forcaBruta(G) { // só n <= 20
  const n = G.n; let best = 0;
  for (let S = 1; S < 1 << n; S++) { let ok = true; const vs = []; for (let v = 0; v < n; v++) if (S >> v & 1) vs.push(v);
    if (vs.length <= best) continue;
    for (let i = 0; i < vs.length && ok; i++) for (let j = i + 1; j < vs.length; j++) if (!tem(G, vs[i], vs[j])) { ok = false; break; }
    if (ok) best = vs.length; }
  return best;
}

// ---- decisores baratos para "há k-clique?" ----
// GRAU: regra do Teorema 14.1 (pelo menos k vértices com grau >= k-1). Necessária sempre; suficiente na fatia canônica.
function grauDiz(G, k) { let c = 0; for (const a of G.adj) if (pc(a) >= k - 1) c++; return c >= k; }
// NUCLEO: descasca vértices de grau < k-1 até parar; sobra >= k vértices é necessário para k-clique.
function nucleoDiz(G, k) {
  let V = todos(G.n);
  for (;;) { let tirou = false; for (const v of bits(V)) { passos++; if (pc(G.adj[v] & V) < k - 1) { V &= ~bit(v); tirou = true; } } if (!tirou) break; }
  return pc(V) >= k;
}
function coresDiz(G, k) { return cores(G.adj, todos(G.n)) >= k; }
// GULOSO: piso. Começa por cada vértice, junta sempre o candidato de maior grau no que resta.
function gulosoPiso(G) {
  let best = 0;
  for (let s = 0; s < G.n; s++) { let C = 1, P = G.adj[s];
    while (P) { let mv = -1, mg = -1; for (const u of bits(P)) { passos++; const g = pc(P & G.adj[u]); if (g > mg) { mg = g; mv = u; } } C++; P &= G.adj[mv]; }
    best = Math.max(best, C); }
  return best;
}

// ---- famílias de H ----
function gnp(n, p, r) { const G = vazio(n); for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (r() < p) liga(G, u, v); return G; }
function comArestas(n, l, r) { const pares = []; for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) pares.push([u, v]); embaralha(pares, r); const G = vazio(n); for (let i = 0; i < l; i++) liga(G, ...pares[i]); return G; }
function complemento(G) { const H = vazio(G.n); for (let u = 0; u < G.n; u++) for (let v = u + 1; v < G.n; v++) if (!tem(G, u, v)) liga(H, u, v); return H; }
function permuta(G, r) { const p = embaralha([...Array(G.n).keys()], r), H = vazio(G.n); for (let u = 0; u < G.n; u++) for (let v = u + 1; v < G.n; v++) if (tem(G, u, v)) liga(H, p[u], p[v]); return H; }
// KM: K_n menos emparelhamento perfeito. omega = n/2 (sim). Família da barriga do lab (3^(n/2) cliques).
function famKM(n, r) { const B = vazio(n); for (let i = 0; i < n; i += 2) liga(B, i, i + 1); return permuta(complemento(B), r); }
// C5C5M: complemento de (C5 + C5 + emparelhamento no resto). omega = 2 + 2 + (n-10)/2 = n/2 - 1 (não). n >= 10.
function famC5C5M(n, r) { const B = vazio(n); for (const o of [0, 5]) for (let i = 0; i < 5; i++) liga(B, o + i, o + (i + 1) % 5); for (let i = 10; i < n; i += 2) liga(B, i, i + 1); return permuta(complemento(B), r); }
// C5xT: complemento de (t C5 + (t-2) vértices isolados + emparelhamento no resto). alfa do complemento =
// 2t + (t-2) + (n - 5t - (t-2))/2 = n/2 - 1, então omega = n/2 - 1 (não). Exige n >= 6t - 2 e n - (6t - 2) par.
// Em H é a junção de t C5, t-2 vértices universais e pares sem aresta: a obstrução em que TRECHO com cores erra
// a partir de t = 4 (trechos-teto-interno.js juncao).
// Generalização para ciclo ímpar de tamanho L (C7: a peça que PECAS não conhece): t C_L + (t-2) isolados +
// emparelhamento; alfa = t(L-1)/2 + (t-2) + (n - Lt - t + 2)/2 = n/2 - 1. Exige n >= (L+1)t - 2, diferença par.
function famCiclo(L, t) { return (n, r) => { const B = vazio(n); for (let c = 0; c < t; c++) for (let i = 0; i < L; i++) liga(B, L * c + i, L * c + (i + 1) % L); for (let i = (L + 1) * t - 2; i < n; i += 2) liga(B, i, i + 1); return permuta(complemento(B), r); }; }
const famC5x = t => famCiclo(5, t);
// PLANT: G(n,1/2) com n/2-clique plantado (sim).
function famPLANT(n, r) { const G = gnp(n, 0.5, r); const S = embaralha([...Array(n).keys()], r).slice(0, n / 2); for (let i = 0; i < S.length; i++) for (let j = i + 1; j < S.length; j++) liga(G, S[i], S[j]); return G; }
// GNP75: G(n, 0.75), resposta varia com n.
function famGNP75(n, r) { return gnp(n, 0.75, r); }

// ---- redução de Dunne (Wegener 1987, prova do Teorema 14.2) ----
// Vértices: V = 0..n-1 (H), w_1..w_4n = n..5n-1. w_1..w_2n: 2n-clique, ligados a todo V.
// (w_i, w_2n+i) ausentes. Das 8n^2-3n arestas restantes que tocam W, exatamente r existem (sorteadas).
// Total: l + C(2n,2) + 2n^2 + r = ceil(C(5n,2)/2).
function dunne(H, r) {
  const n = H.n, N = 5 * n, G = vazio(N), w = i => n + i - 1; // w(1..4n)
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (tem(H, u, v)) liga(G, u, v);
  for (let i = 1; i <= 2 * n; i++) { for (let j = i + 1; j <= 2 * n; j++) liga(G, w(i), w(j)); for (let v = 0; v < n; v++) liga(G, w(i), v); }
  const variaveis = [];
  for (let j = 2 * n + 1; j <= 4 * n; j++) {
    for (let k = j + 1; k <= 4 * n; k++) variaveis.push([w(j), w(k)]);
    for (let i = 1; i <= 2 * n; i++) if (i !== j - 2 * n) variaveis.push([w(j), w(i)]);
    for (let v = 0; v < n; v++) variaveis.push([w(j), v]);
  }
  const l = narestas(H), alvo = Math.ceil(Cb(N, 2) / 2), rr = alvo - l - (Cb(2 * n, 2) + 2 * n * n);
  if (variaveis.length !== 8 * n * n - 3 * n) throw new Error('contagem de variáveis errada');
  if (rr < 0 || rr > variaveis.length) return null; // fora da faixa de l do teorema
  embaralha(variaveis, r); for (let i = 0; i < rr; i++) liga(G, ...variaveis[i]);
  if (narestas(G) !== alvo) throw new Error('G não está na fatia central');
  return { G, l, r: rr, alvo };
}

// ---- TRECHO e PECAS (porte de trechos-teto-interno.js) ----
function* c5s(adj, S) {
  for (const v1 of bits(S)) { const acima = S & ~((2n << BigInt(v1)) - B1), N1 = adj[v1];
    for (const v2 of bits(N1 & acima)) for (const v3 of bits(adj[v2] & acima & ~N1 & ~bit(v1))) {
      passos++;
      for (const v4 of bits(adj[v3] & acima & ~N1 & ~adj[v2] & ~bit(v2))) for (const v5 of bits(adj[v4] & N1 & acima & ~adj[v2] & ~adj[v3] & ~bit(v2) & ~bit(v3))) { passos++; yield bit(v1) | bit(v2) | bit(v3) | bit(v4) | bit(v5); }
    } }
}
function tetoPecas(adj, S) {
  let soma = 0, R = S, cR = cores(adj, R), tent = 0;
  for (;;) {
    let achou = false;
    for (const P of c5s(adj, R)) { if (++tent > 60) break; const c = cores(adj, R & ~P); if (2 + c < cR) { soma += 2; R &= ~P; cR = c; achou = true; break; } }
    if (!achou || tent > 60) break;
  }
  return soma + cR;
}
function triangulos(adj, S) { const T = []; for (const a of bits(S)) for (const b of bits(adj[a] & S & ~((2n << BigInt(a)) - B1))) for (const c of bits(adj[a] & adj[b] & S & ~((2n << BigInt(b)) - B1))) T.push([a, b, c]); return T; }
const chave = (a, b, c) => { const t = [a, b, c].sort((x, y) => x - y); return (t[0] * 128 + t[1]) * 128 + t[2]; };
// Sobrevive algum triângulo forte para m? (m >= 4). É o laço interno de trecho() do original, para um m só.
function trechoVive(adj, S, m, tInt, T) {
  T = T || triangulos(adj, S); const id = new Map(); T.forEach(([a, b, c], i) => id.set(chave(a, b, c), i));
  const forte = new Uint8Array(T.length).fill(1); let mudou = true, vivos = T.length;
  while (mudou && vivos) {
    mudou = false;
    for (let i = 0; i < T.length; i++) {
      if (!forte[i]) continue;
      const [a, b, c] = T[i]; let Xb = 0n;
      for (const x of bits(adj[a] & adj[b] & adj[c] & S)) { passos += 3; if (forte[id.get(chave(a, b, x))] && forte[id.get(chave(a, c, x))] && forte[id.get(chave(b, c, x))]) Xb |= bit(x); }
      if (pc(Xb) < m - 3 || tInt(adj, Xb, m - 3) < m - 3) { forte[i] = 0; vivos--; mudou = true; }
    }
  }
  return vivos > 0;
}
function trecho(adj, S, tMax, tInt) { // teto, como o original
  if (pc(S) <= 3) return pc(S) === 3 && triangulos(adj, S).length ? 3 : Math.min(pc(S), cores(adj, S));
  const T = triangulos(adj, S); if (!T.length) return Math.min(2, cores(adj, S));
  for (let m = tMax; m >= 4; m--) if (trechoVive(adj, S, m, tInt, T)) return m;
  return 3;
}
const INT = { CORES: (adj, X) => cores(adj, X), PECAS: (adj, X) => tetoPecas(adj, X) };
// "há k-clique?" por TRECHO: falso só se nenhum triângulo forte sobrevive em m = k (teto < k).
function trechoDiz(G, k, tInt) { if (k <= 3) return true; return trechoVive(G.adj, todos(G.n), k, tInt); }
// junção de t C5 como em trechos-teto-interno.js (mesma ordem de sorteio para tirar arestas)
function juncaoC5(t, tirar, r) {
  const n = 5 * t, G = vazio(n);
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (Math.floor(u / 5) !== Math.floor(v / 5) || (u - v + 5) % 5 === 1 || (v - u + 5) % 5 === 1) liga(G, u, v);
  for (let k = 0; k < tirar;) { const u = Math.floor(r() * n), v = Math.floor(r() * n); if (u !== v && Math.floor(u / 5) !== Math.floor(v / 5) && tem(G, u, v)) { G.adj[u] &= ~bit(v); G.adj[v] &= ~bit(u); k++; } }
  return G;
}

function linha(cols, w) { return cols.map((c, i) => String(c).padStart(w[i])).join(' '); }

if (MODO === 'conferir') {
  const NMAX = +process.argv[3] || 14, SEM = +process.argv[4] || 30; let tot = 0, err = 0;
  for (let n = 4; n <= NMAX; n++) for (const p of [0.3, 0.5, 0.7, 0.9]) for (let s = 1; s <= SEM; s++) {
    const G = gnp(n, p, rng(1000 * n + 100 * p + s)); tot++; if (bk(G) !== forcaBruta(G)) err++;
  }
  console.log(`conferir: ${tot} grafos (n = 4..${NMAX}, p = 0.3/0.5/0.7/0.9, ${SEM} sementes), BK != força bruta: ${err}`);
} else if (MODO === 'canonica') {
  const NMAX = +process.argv[3] || 14, SEM = +process.argv[4] || 50;
  let tot = 0, err = 0, sim = 0;
  for (let n = 6; n <= NMAX; n++) for (let m = 3; m <= n; m++) {
    const M = Cb(m, 2); if (M > Cb(n, 2)) continue;
    for (let s = 1; s <= SEM; s++) {
      const r = rng(7919 * n + 131 * m + s); let G;
      if (s % 3 === 0) { // o m-clique exato: único grafo da fatia com m-clique (até isomorfismo)
        G = vazio(n); const S = embaralha([...Array(n).keys()], r).slice(0, m); for (let i = 0; i < m; i++) for (let j = i + 1; j < m; j++) liga(G, S[i], S[j]);
      } else if (s % 3 === 1 && m >= 3 && n > m) { // quase: m-clique sem uma aresta, mais uma aresta para fora
        G = vazio(n); const S = embaralha([...Array(n).keys()], r); const A = S.slice(0, m);
        for (let i = 0; i < m; i++) for (let j = i + 1; j < m; j++) if (!(i === 0 && j === 1)) liga(G, A[i], A[j]);
        liga(G, A[0], S[m]);
      } else G = comArestas(n, M, r);
      if (narestas(G) !== M) throw new Error('fora da fatia');
      const verdade = bk(G) >= m, regra = grauDiz(G, m); tot++; if (verdade) sim++; if (verdade !== regra) err++;
    }
  }
  console.log(`canonica: ${tot} grafos com exatamente C(m,2) arestas (n = 6..${NMAX}, m = 3..n, ${SEM} por par), com m-clique: ${sim}, regra do grau != BK: ${err}`);
} else if (MODO === 'central') {
  const NL = (process.argv[3] || '10,12,14').split(',').map(Number), SEM = +process.argv[4] || 10;
  const fams = { KM: famKM, C5C5M: famC5C5M, PLANT: famPLANT, GNP75: famGNP75 };
  const W = [6, 3, 4, 5, 5, 4, 4, 5, 5, 5, 5, 6, 9, 9];
  console.log(linha(['fam', 'n', "n'", 'l', 'r', 'sim', 'red', 'GRAU', 'NUCL', 'CORES', 'GUL', 'fecha', 'BK(H)', "BK(G')"], W));
  console.log('# sim = quantos G\' têm 5n/2-clique; red = redução certa (omega(G\')>=5n/2 <=> omega(H)>=n/2);');
  console.log('# GRAU/NUCL/CORES = quantas vezes o teto barato respondeu certo; GUL = piso guloso >= 5n/2 nos "sim";');
  console.log('# fecha = decididos sem busca (piso >= k ou algum teto < k); BK = passos, pior caso entre as sementes.');
  for (const n of NL) for (const [nome, f] of Object.entries(fams)) {
    if (nome === 'C5C5M' && n < 10) continue;
    let k = 5 * n / 2, sim = 0, red = 0, cG = 0, cN = 0, cC = 0, gul = 0, fecha = 0, bH = 0, bG = 0, cont = 0, lMin = 1e9, rMin = 1e9;
    for (let s = 1; s <= SEM; s++) {
      const r = rng(104729 * n + 7 * s + nome.length * 1009);
      const H = f(n, r), D = dunne(H, r); if (!D) continue; cont++;
      lMin = Math.min(lMin, D.l); rMin = Math.min(rMin, D.r);
      passos = 0; const wH = bk(H); bH = Math.max(bH, passos);
      passos = 0; const wG = bk(D.G); bG = Math.max(bG, passos);
      const verdade = wG >= k; if (verdade) sim++; if (verdade === (wH >= n / 2)) red++;
      const g = grauDiz(D.G, k), nu = nucleoDiz(D.G, k), co = coresDiz(D.G, k), pi = gulosoPiso(D.G);
      if (g === verdade) cG++; if (nu === verdade) cN++; if (co === verdade) cC++; if (verdade && pi >= k) gul++;
      if (pi >= k || !g || !nu || !co) fecha++;
    }
    console.log(linha([nome, n, 5 * n, lMin, rMin, `${sim}/${cont}`, `${red}/${cont}`, `${cG}/${cont}`, `${cN}/${cont}`, `${cC}/${cont}`, `${gul}/${sim}`, `${fecha}/${cont}`, bH, bG], W));
  }
  // linha de base: grafo uniforme na fatia central de 5n vértices, sem estrutura
  for (const n of NL) {
    const N = 5 * n, k = N / 2, alvo = Math.ceil(Cb(N, 2) / 2); let sim = 0, cC = 0, fecha = 0, bG = 0;
    for (let s = 1; s <= SEM; s++) { const G = comArestas(N, alvo, rng(99991 * n + s)); passos = 0; const w = bk(G); bG = Math.max(bG, passos); if (w >= k) sim++; const co = coresDiz(G, k); if (co === (w >= k)) cC++; if (!co || !grauDiz(G, k) || !nucleoDiz(G, k)) fecha++; }
    console.log(`base: uniforme na fatia central, n' = ${N}, ${SEM} sorteios: com ${k}-clique ${sim}, CORES certo ${cC}/${SEM}, fecha sem busca ${fecha}/${SEM}, BK pior ${bG}`);
  }
} else if (MODO === 'conferir-trecho') {
  // mesma tabela de "node trechos-teto-interno.js juncao" (sem NIVEL2): grafo | n | ω | cores em G | TRECHO com CORES / PECAS
  console.log('grafo | n | ω | cores em G | TRECHO com CORES / PECAS');
  const r = rng(5150);
  for (const [t, tirar] of [[2, 0], [3, 0], [4, 0], [5, 0], [6, 0], [4, 4], [5, 5], [6, 6]]) {
    const G = juncaoC5(t, tirar, r), V = todos(G.n), om = bk(G), c = cores(G.adj, V);
    const tc = trecho(G.adj, V, c, INT.CORES), tp = trecho(G.adj, V, c, INT.PECAS);
    if (tc < om || tp < om) throw new Error('teto abaixo de ω');
    console.log(`junção de ${t} C5${tirar ? ` sem ${tirar} arestas entre cópias` : ''} | ${5 * t} | ${om} | ${c} | ${tc} / ${tp}`);
  }
} else if (MODO === 'trecho') {
  const NL = (process.argv[3] || '10,12').split(',').map(Number), SEM = +process.argv[4] || 10;
  const todasF = { KM: famKM, C5C5M: famC5C5M, PLANT: famPLANT, GNP75: famGNP75, C5x3: famC5x(3), C5x4: famC5x(4), C7x4: famCiclo(7, 4) };
  const pedidas = (process.argv[5] || 'KM,C5C5M,PLANT,GNP75').split(','); // 5º argumento: famílias
  const fams = Object.fromEntries(pedidas.map(k => [k, todasF[k]]));
  const minN = { C5x3: 16, C5x4: 22, C7x4: 30 };
  const W = [6, 3, 6, 6, 7, 7, 7, 7, 7, 7, 10, 10, 6];
  console.log(linha(['fam', 'n', 'sim', 'COR:H', 'TRC:H', 'TRP:H', "COR:G'", "TRC:G'", "TRP:G'", 'red', "pTRC:G'", "pTRP:G'", 'seg'], W));
  console.log('# X:H = acertos do decisor X em H (k = n/2); X:G\' = acertos em G\' (k = 5n/2); "certo" = igual ao BK.');
  console.log('# COR = cores gulosas >= k; TRC = TRECHO com cores dentro; TRP = TRECHO com PECAS dentro; p = passos, pior caso.');
  for (const n of NL) for (const [nome, f] of Object.entries(fams)) {
    if (nome === 'C5C5M' && n < 10) continue;
    if (minN[nome] && (n < minN[nome] || (n - minN[nome]) % 2)) continue;
    const t0 = Date.now(); let cont = 0, sim = 0, red = 0, pTC = 0, pTP = 0; const ac = { CH: 0, TCH: 0, TPH: 0, CG: 0, TCG: 0, TPG: 0 };
    for (let s = 1; s <= SEM; s++) {
      const r = rng(104729 * n + 7 * s + nome.length * 1009); // mesmas sementes do modo central
      const H = f(n, r), D = dunne(H, r); if (!D) continue; cont++;
      const kH = n / 2, kG = 5 * n / 2, vH = bk(H) >= kH, vG = bk(D.G) >= kG; if (vG) sim++; if (vG === vH) red++;
      if (coresDiz(H, kH) === vH) ac.CH++; if (trechoDiz(H, kH, INT.CORES) === vH) ac.TCH++; if (trechoDiz(H, kH, INT.PECAS) === vH) ac.TPH++;
      if (coresDiz(D.G, kG) === vG) ac.CG++;
      passos = 0; const tcg = trechoDiz(D.G, kG, INT.CORES); pTC = Math.max(pTC, passos); if (tcg === vG) ac.TCG++;
      passos = 0; const tpg = trechoDiz(D.G, kG, INT.PECAS); pTP = Math.max(pTP, passos); if (tpg === vG) ac.TPG++;
      if ((!tcg && vG) || (!tpg && vG)) throw new Error('TRECHO disse não num sim: teto abaixo de ω');
    }
    const q = x => `${x}/${cont}`;
    console.log(linha([nome, n, q(sim), q(ac.CH), q(ac.TCH), q(ac.TPH), q(ac.CG), q(ac.TCG), q(ac.TPG), q(red), pTC, pTP, ((Date.now() - t0) / 1000).toFixed(0)], W));
  }
} else { console.error('modo desconhecido: ' + MODO); process.exit(2); }
