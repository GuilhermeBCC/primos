// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.xor-identificadores
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Ideia do Guilherme (2026-11-02): o impacto de uma aresta no grafo. Cada aresta soma, em cada camada, números
// de identificação dos grupos (cliques possíveis) que ela toca — com 5 vértices são 1 3 3 1 grupos nas camadas
// 2, 3, 4, 5. Não se contam cliques: só se somam identificadores, numa operação em que os repetidos se eliminam,
// e uma operação no final diz se existe clique naquela camada.
// "Repetidos se eliminam" = XOR (somar sem vai-um: x XOR x = 0). Três versões, conferidas contra força bruta
// em TODOS os grafos de 6 vértices, camadas 3 a 6:
//   (X1) 1 bit por grupo, identificador = o bit do grupo: fica a paridade das arestas do grupo;
//   (XR) b bits por grupo; a aresta e soma, na casa do grupo S, um identificador sorteado id(S,e). O grupo é
//        clique se a casa termina igual ao alvo = XOR de id(S,e) para TODAS as arestas de S. Erro possível:
//        um grupo incompleto bater no alvo por acaso (chance 1/2^b por grupo);
//   (XU) um só número por camada (todas as casas somadas por XOR): o "teste final num número".
// Também confere que o impacto de uma aresta na camada k é C(n-2, k-2) grupos (1 3 3 1 com n = 5).
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const binom = (n, k) => { if (k < 0 || k > n) return 0; let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
function grupos(n, k) { const out = [], S = []; (function rec(i) { if (S.length === k) { out.push([...S]); return; } for (let v = i; v < n; v++) { S.push(v); rec(v + 1); S.pop(); } })(0); return out; }
// impacto da aresta: em quantos grupos de cada camada ela entra
{ const n = 5, linha = []; for (let k = 2; k <= n; k++) linha.push(grupos(n, k).filter(S => S.includes(0) && S.includes(1)).length);
  console.log(`IMPACTO | aresta {1,2} em 5 vertices | grupos tocados nas camadas 2..5: ${linha.join(" ")} | C(3, k-2): ${[2, 3, 4, 5].map(k => binom(3, k - 2)).join(" ")}`); }
const n = 6, pares = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pares.push([i, j]);
const r = rng(139);
for (const b of [1, 4, 8, 16]) {
  const G = {}, id = {}, alvo = {};
  for (let k = 3; k <= n; k++) { G[k] = grupos(n, k); id[k] = G[k].map(S => pares.map(([u, v]) => S.includes(u) && S.includes(v) ? Math.floor(r() * 2 ** b) : 0)); alvo[k] = id[k].map(l => l.reduce((x, y) => x ^ y, 0)); }
  const erroX1 = {}, erroXR = {}, erroXU = {}; let tot = 0;
  for (let g = 0; g < 1 << pares.length; g++) { tot++;
    for (let k = 3; k <= n; k++) { const casa = new Array(G[k].length).fill(0), par = new Array(G[k].length).fill(0);
      pares.forEach((_, e) => { if (g >> e & 1) G[k].forEach((S, i) => { if (id[k][i][e] !== undefined && pares[e].every(v => S.includes(v))) { casa[i] ^= id[k][i][e]; par[i] ^= 1; } }); });
      let existe = false; G[k].forEach(S => { let ok = true; for (let a = 0; a < k; a++) for (let c = a + 1; c < k; c++) if (!(g >> pares.findIndex(([u, v]) => u === S[a] && v === S[c]) & 1)) ok = false; if (ok) existe = true; });
      const X1 = par.some((p, i) => p === binom(k, 2) % 2 && true) , XR = casa.some((c, i) => c === alvo[k][i]);
      const XU = casa.reduce((x, y) => x ^ y, 0) === alvo[k].reduce((x, y) => x ^ y, 0);
      if (b === 1 && X1 !== existe) erroX1[k] = (erroX1[k] || 0) + 1; if (XR !== existe) erroXR[k] = (erroXR[k] || 0) + 1; if (XU !== existe) erroXU[k] = (erroXU[k] || 0) + 1; } }
  const f = o => [3, 4, 5, 6].map(k => (o[k] || 0)).join(" / ");
  if (b === 1) console.log(`X1 | 1 bit por grupo (paridade) | ${tot} grafos de 6v | erros nas camadas 3/4/5/6: ${f(erroX1)}`);
  console.log(`XR | ${b} bits por grupo, id sorteado | erros nas camadas 3/4/5/6: ${f(erroXR)}`);
  console.log(`XU | ${b} bits, TODAS as casas somadas num numero so | erros nas camadas 3/4/5/6: ${f(erroXU)}`); }
