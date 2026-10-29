// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.primos-vs-bits
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
// Caminho 1 (pedido do Guilherme): os primos sabem algo sobre o clique máximo que os bits não sabem?
//
// PARTE 1 — só divisibilidade (divide, mdc, mmc). Mesma busca de clique escrita em duas línguas:
//   primos: candidatos = número; "w é candidato" = p_w divide; "candidatos ∩ vizinhos" = mdc.
//   bits:   candidatos = máscara; "w é candidato" = bit ligado; "∩" = AND.
//   Se os passos forem idênticos em todos os grafos, a língua dos primos é só tradução nesse uso.
//
// PARTE 2 — aritmética que NÃO é divisibilidade (soma de produtos). Todos os grafos de 6 vértices.
//   Para cada número-resumo, mede:
//     muda_com_rotulo = em quantas classes de isomorfismo o número muda só de renomear os vértices
//                       (omega não muda; então o que muda é ruído do rótulo, não do grafo);
//     valores = quantos números distintos;
//     ambiguos = grafos que dividem o número com outro de omega diferente.
//   Resumos:
//     graus          : lista ordenada dos graus (sem primos, referência)
//     soma_arestas_P : soma de p_u*p_v nas arestas, primo = índice do vértice
//     soma_arestas_Pg: idem, mas os primos menores vão para os vértices de MAIOR grau
//     soma_arestas_Bg: análogo em bits: soma de 2^(r_u + r_v), com a mesma ordem por grau
//     soma_L_Pg      : soma dos L_x (produto de N[x]) com primos por grau
//     multiconj_N_g  : lista ordenada das máscaras de N[x] com a ordem por grau (só conjuntos, sem soma)
//     soma_L_H?g     : controle: soma de um número ALEATÓRIO por conjunto N[x] (hash), 3 sementes
//     soma_L_Bg      : análogo em bits: soma de 2^(soma dos r de N[x])
const P = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n, 41n, 43n, 47n, 53n, 59n, 61n, 67n, 71n];
const gcd = (a, b) => b ? gcd(b, a % b) : a;
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const r = rng(1);
const pop = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };

// ---------- PARTE 1 ----------
function buscaBits(n, adj) {
  let best = 0, passos = [];
  (function rec(cand, s) {
    passos.push(s + ":" + pop(cand)); if (s > best) best = s; if (s + pop(cand) <= best) return;
    for (let v = 0; v < n; v++) { if (!(cand >> v & 1)) continue; if (s + pop(cand) <= best) return; cand &= ~(1 << v); rec(cand & adj[v], s + 1); }
  })((1 << n) - 1, 0);
  return { best, passos };
}
function buscaPrimos(n, L) { // L[v] = produto dos vizinhos (abertos) de v
  const omegaP = x => P.slice(0, n).filter(p => x % p === 0n).length;
  let best = 0, passos = [];
  (function rec(cand, s) {
    const c = omegaP(cand); passos.push(s + ":" + c); if (s > best) best = s; if (s + c <= best) return;
    for (let v = 0; v < n; v++) { if (cand % P[v] !== 0n) continue; if (s + omegaP(cand) <= best) return; cand /= P[v]; rec(gcd(cand, L[v]), s + 1); }
  })(P.slice(0, n).reduce((a, b) => a * b, 1n), 0);
  return { best, passos };
}
let iguais = 0, total = 0, tB = 0n, tP = 0n;
for (let g = 0; g < 200; g++) {
  const n = 6 + Math.floor(r() * 13), p = 0.3 + 0.6 * r(), adj = Array(n).fill(0);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { adj[i] |= 1 << j; adj[j] |= 1 << i; }
  const L = adj.map(m => [...Array(n).keys()].filter(y => m >> y & 1).reduce((a, y) => a * P[y], 1n));
  let t0 = process.hrtime.bigint(); const b = buscaBits(n, adj); tB += process.hrtime.bigint() - t0;
  t0 = process.hrtime.bigint(); const q = buscaPrimos(n, L); tP += process.hrtime.bigint() - t0;
  total++; if (b.best === q.best && b.passos.join() === q.passos.join()) iguais++;
}
console.log(`PARTE 1 | grafos=${total} | mesma_resposta_e_mesmos_passos=${iguais}/${total} | tempo_bits_ms=${(Number(tB) / 1e6).toFixed(1)} | tempo_primos_ms=${(Number(tP) / 1e6).toFixed(1)}`);

// ---------- PARTE 2 ----------
// controle: hash aleatório de cada conjunto N[x] (tabela de 64 entradas, ~2^40), três sementes
const tabela = sem => { const h = rng(sem); return Array.from({ length: 64 }, () => BigInt(Math.floor(h() * 2 ** 20)) * 1048576n + BigInt(Math.floor(h() * 2 ** 20))); };
const H1 = tabela(11), H2 = tabela(22), H3 = tabela(33);
const n = 6, pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]);
const perms = []; (function pr(a, rest) { if (!rest.length) { perms.push(a); return; } rest.forEach((x, i) => pr([...a, x], rest.filter((_, k) => k !== i))); })([], [...Array(n).keys()]);
const pairIdx = Array.from({ length: n }, () => Array(n).fill(-1)); pares.forEach(([i, j], k) => { pairIdx[i][j] = pairIdx[j][i] = k; });
const permMask = (m, pi) => { let o = 0; pares.forEach(([i, j], k) => { if (m >> k & 1) o |= 1 << pairIdx[pi[i]][pi[j]]; }); return o; };
const total2 = 1 << pares.length, canon = new Int32Array(total2).fill(-1);
for (let m = 0; m < total2; m++) if (canon[m] < 0) { const orb = perms.map(pi => permMask(m, pi)); const c = Math.min(...orb); for (const x of orb) canon[x] = c; }
function dados(m) {
  const adj = Array(n).fill(0); pares.forEach(([i, j], k) => { if (m >> k & 1) { adj[i] |= 1 << j; adj[j] |= 1 << i; } });
  const deg = adj.map(pop), ordem = [...Array(n).keys()].sort((a, b) => deg[b] - deg[a] || a - b), rank = Array(n); ordem.forEach((v, i) => rank[v] = i);
  const ar = pares.filter((_, k) => m >> k & 1);
  const Nf = v => [v, ...[...Array(n).keys()].filter(y => adj[v] >> y & 1)];
  return {
    omega: buscaBits(n, adj).best,
    resumos: {
      graus: [...deg].sort((a, b) => a - b).join(","),
      soma_arestas_P: String(ar.reduce((s, [u, v]) => s + P[u] * P[v], 0n)),
      soma_arestas_Pg: String(ar.reduce((s, [u, v]) => s + P[rank[u]] * P[rank[v]], 0n)),
      soma_arestas_Bg: String(ar.reduce((s, [u, v]) => s + (1n << BigInt(rank[u] + rank[v])), 0n)),
      soma_L_Pg: String([...Array(n).keys()].reduce((s, v) => s + Nf(v).reduce((a, y) => a * P[rank[y]], 1n), 0n)),
      multiconj_N_g: [...Array(n).keys()].map(v => Nf(v).reduce((a, y) => a | 1 << rank[y], 0)).sort((a, b) => a - b).join(','),
      soma_L_H1g: String([...Array(n).keys()].reduce((s, v) => s + H1[Nf(v).reduce((a, y) => a | 1 << rank[y], 0)], 0n)),
      soma_L_H2g: String([...Array(n).keys()].reduce((s, v) => s + H2[Nf(v).reduce((a, y) => a | 1 << rank[y], 0)], 0n)),
      soma_L_H3g: String([...Array(n).keys()].reduce((s, v) => s + H3[Nf(v).reduce((a, y) => a | 1 << rank[y], 0)], 0n)),
      soma_L_Bg: String([...Array(n).keys()].reduce((s, v) => s + (1n << BigInt(Nf(v).reduce((a, y) => a + rank[y], 0))), 0n)),
    },
  };
}
const D = []; for (let m = 0; m < total2; m++) D.push(dados(m));
const classes = new Set(canon).size;
console.log(`PARTE 2 | n=6 | grafos=${total2} | classes_de_isomorfismo=${classes}`);
console.log("PARTE 2 | resumo | classes_onde_muda_com_rotulo | valores_distintos | grafos_ambiguos_em_omega");
for (const nome of Object.keys(D[0].resumos)) {
  const porClasse = new Map(), porValor = new Map();
  D.forEach((d, m) => { const v = d.resumos[nome]; (porClasse.get(canon[m]) || porClasse.set(canon[m], new Set()).get(canon[m])).add(v); (porValor.get(v) || porValor.set(v, { om: new Set(), c: 0 }).get(v)); const g = porValor.get(v); g.om.add(d.omega); g.c++; });
  const muda = [...porClasse.values()].filter(s => s.size > 1).length, amb = [...porValor.values()].filter(g => g.om.size > 1).reduce((a, g) => a + g.c, 0);
  console.log(`PARTE 2 | ${nome} | ${muda}/${classes} | ${porValor.size} | ${amb}`);
}
