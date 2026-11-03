// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.simetria-orbitas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Pedido do Guilherme (2026-11-02): descascar-niveis.js mostrou que nos grafos simétricos (Paley, Moon–Moser)
// contar peças vira força bruta, porque a simetria iguala todas as contagens. Explorar o que USA a simetria.
// Base: o argumento de órbitas da OP-970 (Relação 2): num circulante com p primo, os cliques andam em rodas de p.
// Consequência para o "não": se existe K_m, existe um K_m em cada posição da roda, então basta procurar um que
// passe por um ponto fixo. Quatro provas de ω, todas exatas e conferidas entre si:
//   (a) ramificação com cores (a da §28 do relatório), sem simetria;
//   (b) fixar vértice: grafo de vértices todos iguais => ω = 1 + ω(vizinhos de 0);
//   (c) fixar aresta: arestas todas iguais (Paley) => ω = 2 + ω(vizinhos comuns de 0 e 1);
//   (d) ramificação por órbitas: em cada nó, o grupo H das simetrias que preservam o nó (escolhidos S e
//       candidatos P) separa P em órbitas; ramifica em "v entra" e "ninguém da órbita de v entra".
//       Vale porque, se um u da órbita está num clique ótimo, uma simetria de H leva u em v.
//   (e) descascar (de descascar-niveis.js) no pedaço que sobra depois de fixar a aresta, pedindo K_{ω-1}.
// Grupos dados por fórmula: Paley x -> a x + b (a quadrado); circulante x -> ±x + b; Moon–Moser: trocar as
// partes entre si e os vértices dentro de cada parte (lista explícita).
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function paley(p) { const qr = new Set(); for (let x = 1; x < p; x++) qr.add(x * x % p); const A = Array.from({ length: p }, (_, i) => Array.from({ length: p }, (_, j) => i !== j && qr.has(((i - j) % p + p) % p) ? 1 : 0));
  const G = []; for (const a of qr) for (let b = 0; b < p; b++) G.push(Array.from({ length: p }, (_, x) => (a * x + b) % p)); return { A, G, aresta: true }; }
function circulante(p, r) { const D = new Set(); for (let d = 1; d <= (p - 1) / 2; d++) if (r() < 0.5) { D.add(d); D.add(p - d); } const A = Array.from({ length: p }, (_, i) => Array.from({ length: p }, (_, j) => i !== j && D.has(((i - j) % p + p) % p) ? 1 : 0));
  const G = []; for (const a of [1, p - 1]) for (let b = 0; b < p; b++) G.push(Array.from({ length: p }, (_, x) => (a * x + b) % p)); return { A, G, aresta: false }; }
function moonMoser(k) { const n = 3 * k, A = Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => i !== j && Math.floor(i / 3) !== Math.floor(j / 3) ? 1 : 0));
  const perms = a => a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(r => [x, ...r]));
  const P3 = perms([0, 1, 2]), Pk = perms([...Array(k).keys()]); let dentro = [[]]; for (let i = 0; i < k; i++) dentro = dentro.flatMap(d => P3.map(q => [...d, q]));
  const G = []; for (const pk of Pk) for (const d of dentro) G.push(Array.from({ length: n }, (_, x) => 3 * pk[Math.floor(x / 3)] + d[Math.floor(x / 3)][x % 3])); return { A, G, aresta: false }; }
function cores(A, P) { const cl = []; for (const v of P) { let c = 0; while (cl[c] && cl[c].some(u => A[v][u])) c++; (cl[c] = cl[c] || []).push(v); } const o = []; cl.forEach((x, c) => x.forEach(v => o.push([v, c + 1]))); return o; }
function ramificacao(A, P0) { let best = 0, nos = 0;
  (function rec(t, P) { nos++; if (!P.length) { if (t > best) best = t; return; } const o = cores(A, P); for (let i = o.length - 1; i >= 0; i--) { const [v, c] = o[i]; if (t + c <= best) return; rec(t + 1, o.slice(0, i).map(([u]) => u).filter(u => A[v][u])); } })(0, P0); return { w: best, nos }; }
function orbital(A, G) { const n = A.length; let best = 0, nos = 0;
  (function rec(S, P, Hpai) { nos++; if (!P.length) { if (S.length > best) best = S.length; return; }
    const o = cores(A, P); if (S.length + o[o.length - 1][1] <= best) return;
    const emP = new Uint8Array(n); for (const v of P) emP[v] = 1;
    const H = Hpai.filter(g => P.every(v => emP[g[v]]));            // preserva P (S já é preservado por Hpai)
    const v = o[o.length - 1][0], orb = new Set(H.map(g => g[v]));
    const emS = new Uint8Array(n); for (const u of S) emS[u] = 1; emS[v] = 1;
    const Nv = P.filter(u => u !== v && A[v][u]), emN = new Uint8Array(n); for (const u of Nv) emN[u] = 1;
    rec([...S, v], Nv, H.filter(g => g[v] === v || (emS[g[v]] && [...S, v].every(u => emS[g[u]]))).filter(g => Nv.every(u => emN[g[u]])));
    rec(S, P.filter(u => !orb.has(u)), H); })([], [...Array(n).keys()], G); return { w: best, nos }; }
// (e) descascar (descascar-niveis.js) dentro do pedaço que sobra depois de fixar a aresta: o pedaço ainda é simétrico?
const LIMITE = 2e6;
function cliquesAte(A, J) { const n = A.length, niveis = [null, [...Array(n).keys()].map(v => [v])]; let tot = n;
  for (let i = 2; i <= J; i++) { const prox = []; for (const S of niveis[i - 1]) for (let w = S[S.length - 1] + 1; w < n; w++) { let ok = true; for (const u of S) if (!A[u][w]) { ok = false; break; } if (ok) prox.push([...S, w]); } tot += prox.length; if (tot > LIMITE) return null; niveis.push(prox); }
  return { niveis, tot }; }
function descascar(A, m, J, C) { const n = A.length, vivo = [null]; for (let i = 1; i <= J; i++) vivo.push(new Set(C.niveis[i].map(S => S.join(","))));
  const chave = arr => arr.slice().sort((a, b) => a - b).join(",");
  let mudou = true; while (mudou) { mudou = false;
    for (let i = J; i >= 1; i--) { for (const k of [...vivo[i]]) { const S = k.split(",").map(Number); let s = 0;
        for (let w = 0; w < n && s < m - i; w++) { if (S.includes(w)) continue; let adj = true; for (const u of S) if (!A[u][w]) { adj = false; break; } if (!adj) continue;
          if (i < J) { if (vivo[i + 1].has(chave([...S, w]))) s++; }
          else { let todos = true; for (let x = 0; x < S.length && todos; x++) if (!vivo[J].has(chave([...S.filter((_, y) => y !== x), w]))) todos = false; if (todos) s++; } }
        if (s < m - i) { vivo[i].delete(k); mudou = true; } } } }
  return vivo[1].size; }
function nivelLocal(A) { const n = A.length, w = ramificacao(A, [...Array(n).keys()]).w; for (let J = 1; J <= w; J++) { const C = cliquesAte(A, J); if (!C) return "> " + (J - 1); if (descascar(A, w + 1, J, C) === 0) return J + " de ω=" + w; } return "-"; }
const r = rng(127);
console.log("CASO | grafo | simetrias | ω | (a) ramificação nós/ms | (b) fixar vértice nós/ms | (c) fixar aresta nós/ms | (d) órbitas nós/ms | (e) descascar no pedaço da aresta: n do pedaço, menor nível");
const casos = [];
for (const p of [29, 37, 41, 53, 61, 73, 89, 97, 101, 109, 113]) casos.push(["Paley " + p, paley(p)]);
for (const p of [61, 101, 151]) casos.push(["circulante " + p, circulante(p, r)]);
for (const k of [3, 4]) casos.push(["Moon-Moser " + 3 * k, moonMoser(k)]);
const T = f => { const t0 = performance.now(); const x = f(); return [x, performance.now() - t0]; };
for (const [nome, { A, G, aresta }] of casos) { const n = A.length;
  const [a, ma] = T(() => ramificacao(A, [...Array(n).keys()]));
  const [b, mb] = T(() => { const x = ramificacao(A, [...Array(n).keys()].filter(u => A[0][u])); return { w: x.w + 1, nos: x.nos }; });
  let c = null, mc = 0; if (aresta) [c, mc] = T(() => { const x = ramificacao(A, [...Array(n).keys()].filter(u => A[0][u] && A[1][u])); return { w: x.w + 2, nos: x.nos }; });
  const [d, md] = T(() => orbital(A, G));
  let e = "-"; if (aresta) { const V = [...Array(n).keys()].filter(u => A[0][u] && A[1][u]); const B = V.map(i => V.map(j => A[i][j])); e = V.length + ", " + nivelLocal(B); }
  for (const x of [b, c, d]) if (x && x.w !== a.w) throw new Error(`${nome}: ω diferente ${x.w} != ${a.w}`);
  if (nome.startsWith("Moon") || nome.startsWith("circ")) { if (!G.every(g => A.every((l, i) => l.every((x, j) => x === A[g[i]][g[j]])))) throw new Error("grupo errado"); }
  console.log(`CASO | ${nome} | ${G.length} | ${a.w} | ${a.nos} / ${ma.toFixed(1)} | ${b.nos} / ${mb.toFixed(1)} | ${c ? c.nos + " / " + mc.toFixed(1) : "-"} | ${d.nos} / ${md.toFixed(1)} | ${e}`); }
