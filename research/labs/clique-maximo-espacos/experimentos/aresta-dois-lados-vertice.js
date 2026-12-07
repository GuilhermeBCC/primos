// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-dois-lados-vertice
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-07

// Pergunta do Guilherme (2026-12-07): "qual o resultado de cruzar os resultados das arestas de um vertice contra as
// nao arestas?". Continua aresta-dois-lados-pascal.js (linhas A e B de cada par).
//
// Para cada vertice v, somando as linhas dos pares que tocam v:
//   RA(v)[j] = soma de A_vw[j] nas ARESTAS vw      -> cliques reais por v   (= (j+1) * c_{j+1}(G[N(v)]))
//   PA(v)[j] = soma de A_vw[j] nas NAO-ARESTAS vw  -> cliques em potencial por v: conjuntos de j+2 vertices com v aos
//              quais falta so um par, e esse par toca v
//   RB, PB: o mesmo no complemento (independentes reais e em potencial por v)
// O cruzamento por media de par: mA_E(v)[j] = RA/d e mA_N(v)[j] = PA/(n-1-d). Em G(n,p), dado d = |N(v)|, a aresta vw
// procura vizinhos comuns entre d-1 candidatos (w ja ocupa uma vaga de N(v)) e a nao-aresta entre d. Entao
// E[A_vw[j]] = C(d-1,j) p^(j+C(j,2)) na aresta e C(d,j) p^(j+C(j,2)) na nao-aresta: razao (d-j)/d. V2 confere.
//
// Secoes:
//   V1 conferencias exatas (RA = (j+1) c_{j+1}(G[N(v)]); PA = quase-cliques por v, forca bruta n<=14)
//   V2 cruzamento em G(n,p): media por aresta x media por nao-aresta, e quanto a diferenca explica alem do grau
//   V3 cruzamento com estrutura: Paley(29) e clique plantado; o placar do cruzamento acha os vertices do clique?
//   V4 o alcance: maior clique real por v (rA+2) contra maior clique que v ganharia com UMA aresta nova (pA+2)
// Uso: node aresta-dois-lados-vertice.js

const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const full = n => (n === 32 ? 0xFFFFFFFF : (1 << n) - 1) >>> 0;
function gnp(n, p, seed) { const r = rng(seed), adj = new Array(n).fill(0); for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (r() < p) { adj[u] |= 1 << v; adj[v] |= 1 << u; } return adj.map(x => x >>> 0); }
function paley(q) { const qr = new Set(); for (let x = 1; x < q; x++) qr.add(x * x % q); const adj = new Array(q).fill(0); for (let u = 0; u < q; u++) for (let v = 0; v < q; v++) if (u !== v && qr.has(((v - u) % q + q) % q)) adj[u] |= 1 << v; return adj.map(x => x >>> 0); }
// clique plantado num conjunto sorteado de k vertices (nao 0..k-1, para o id nao entregar a resposta)
function plantado(n, p, k, seed) { const adj = gnp(n, p, seed), r = rng(seed + 77), ids = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ids[i], ids[j]] = [ids[j], ids[i]]; } const S = ids.slice(0, k); for (const u of S) for (const v of S) if (u !== v) adj[u] |= 1 << v; return { adj: adj.map(x => x >>> 0), S: new Set(S) }; }
const comp = adj => { const f = full(adj.length); return adj.map((x, v) => (~x & f & ~(1 << v)) >>> 0); };
function linha(adj, P, row = [], d = 0) { row[d] = (row[d] || 0) + 1; while (P) { const b = P & -P, v = 31 - Math.clz32(b); P = (P & ~b) >>> 0; linha(adj, (P & adj[v]) >>> 0, row, d + 1); } return row; }
const pad = (r, L) => { const o = new Array(L).fill(0); r.forEach((x, i) => { if (i < L) o[i] = x || 0; }); return o; };
const ultimo = r => r.findLastIndex(x => x > 0);

function porVertice(adj) {
  const n = adj.length, f = full(n), cadj = comp(adj), L = n - 1;
  const V = Array.from({ length: n }, () => ({ RA: new Array(L).fill(0), PA: new Array(L).fill(0), RB: new Array(L).fill(0), PB: new Array(L).fill(0), d: 0 }));
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) {
    const resto = (f & ~(1 << u) & ~(1 << v)) >>> 0, ar = !!(adj[u] >>> v & 1);
    const A = pad(linha(adj, (adj[u] & adj[v] & resto) >>> 0), L), B = pad(linha(cadj, (cadj[u] & cadj[v] & resto) >>> 0), L);
    for (const x of [u, v]) { const X = V[x]; if (ar) X.d++; for (let j = 0; j < L; j++) { if (ar) { X.RA[j] += A[j]; X.PB[j] += B[j]; } else { X.PA[j] += A[j]; X.RB[j] += B[j]; } } }
  }
  return V;
}
const out = [], P = (...s) => out.push(s.join(' '));
const f2 = x => (Number.isInteger(x) ? String(x) : x.toFixed(2));
function auc(scores, pos) { // probabilidade de um positivo ter placar maior que um negativo (empate = 1/2)
  let s = 0, m = 0; for (let i = 0; i < scores.length; i++) if (pos[i]) for (let k = 0; k < scores.length; k++) if (!pos[k]) { m++; s += scores[i] > scores[k] ? 1 : scores[i] === scores[k] ? 0.5 : 0; } return s / m;
}
function corr(x, y) { const n = x.length, mx = x.reduce((a, b) => a + b) / n, my = y.reduce((a, b) => a + b) / n; let sxy = 0, sxx = 0, syy = 0; for (let i = 0; i < n; i++) { sxy += (x[i] - mx) * (y[i] - my); sxx += (x[i] - mx) ** 2; syy += (y[i] - my) ** 2; } return sxy / Math.sqrt(sxx * syy); }

// ---------- V1
P('# V1 conferencias exatas por vertice');
{
  let vs = 0, eRA = 0, ePA = 0, eRB = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const n = 8 + (seed % 7), p = [0.3, 0.5, 0.7, 0.9][seed % 4], adj = gnp(n, p, seed), cadj = comp(adj), V = porVertice(adj);
    for (let v = 0; v < n; v++) {
      vs++;
      const lv = pad(linha(adj, adj[v]), n + 1), lb = pad(linha(cadj, cadj[v]), n + 1);
      for (let j = 0; j < n - 1; j++) { if (V[v].RA[j] !== (j + 1) * lv[j + 1]) eRA++; if (V[v].RB[j] !== (j + 1) * lb[j + 1]) eRB++; }
      // PA por forca bruta: conjuntos S com v, |S| = j+2, faltando exatamente um par, e esse par toca v
      const quase = new Array(n + 1).fill(0);
      for (let S = 0; S < (1 << n); S++) {
        if (!(S >>> v & 1)) continue; let falta = 0, tocaV = false, T = S;
        while (T && falta < 2) { const b = T & -T, x = 31 - Math.clz32(b); T &= ~b; const miss = pop((T & ~adj[x]) >>> 0); if (miss) { falta += miss; if (x === v || (T & ~adj[x] & (1 << v))) tocaV = true; } }
        if (falta === 1 && tocaV) quase[pop(S)]++;
      }
      for (let j = 0; j < n - 1; j++) if (V[v].PA[j] !== quase[j + 2]) ePA++;
    }
  }
  P(`vertices=${vs} erros: RA=(j+1)c_{j+1}(G[N(v)]) ${eRA} | RB no complemento ${eRB} | PA=quase-cliques por v ${ePA}`);
}

// ---------- V2
function cruzaGnp(n, p, reps, j) {
  let sCdm1 = 0, sCd = 0; const Cb = (m, k) => { if (k < 0 || k > m) return 0; let r = 1; for (let i = 0; i < k; i++) r = r * (m - i) / (i + 1); return r; };
  const dif = [], grau = [], mE = [], mN = [], rRA = [], rPA = [];
  for (let r = 0; r < reps; r++) { const adj = gnp(n, p, 5000 + r), V = porVertice(adj); for (const X of V) { if (X.d === 0 || X.d === n - 1) continue; sCdm1 += Cb(X.d - 1, j); sCd += Cb(X.d, j); const a = X.RA[j] / X.d, b = X.PA[j] / (n - 1 - X.d); mE.push(a); mN.push(b); dif.push(a - b); grau.push(X.d); rRA.push(X.RA[j]); rPA.push(X.PA[j]); } }
  const media = v => v.reduce((s, x) => s + x, 0) / v.length;
  P(`G(${n},${p}) j=${j} (nivel k=${j + 2}), ${reps} grafos, ${grau.length} vertices: media por aresta=${f2(media(mE))} media por nao-aresta=${f2(media(mN))} razao medida=${(media(mE) / media(mN)).toFixed(3)} razao prevista soma C(d-1,j)/soma C(d,j)=${(sCdm1 / sCd).toFixed(3)} | corr(diferenca, grau)=${corr(dif, grau).toFixed(3)} corr(RA, grau)=${corr(rRA, grau).toFixed(3)} corr(PA, grau)=${corr(rPA, grau).toFixed(3)} corr(RA/d, PA/(n-1-d))=${corr(mE, mN).toFixed(3)}`);
}
P('\n# V2 cruzamento em G(n,p): media da linha por aresta de v contra media por nao-aresta de v');
for (const [p, j] of [[0.5, 1], [0.5, 2], [0.5, 3], [0.9, 4], [0.9, 8]]) cruzaGnp(24, p, 10, j);

// ---------- V3
P('\n# V3 cruzamento com estrutura');
{
  const adj = paley(29), V = porVertice(adj), X = V[0], n = 29;
  P(`Paley(29), vertice 0 (todos iguais por transitividade? conferido: ${V.every(Y => Y.RA.join() === X.RA.join() && Y.PA.join() === X.PA.join())})`);
  P('  j            :', [0, 1, 2, 3].map(j => String(j).padStart(7)).join(''));
  P('  media/aresta :', [0, 1, 2, 3].map(j => f2(X.RA[j] / X.d).padStart(7)).join(''));
  P('  media/nao-ar.:', [0, 1, 2, 3].map(j => f2(X.PA[j] / (n - 1 - X.d)).padStart(7)).join(''));
}
P('\nclique plantado de 10 vertices sorteados em G(30, 0.5), 20 grafos: AUC de cada placar para achar os vertices do clique (1 = separa tudo, 0.5 = acaso)');
{
  const n = 30, k = 10, reps = 20, nomes = ['grau', 'RA[j]', 'PA[j]', 'RA/d - PA/(n-1-d)', 'RA/d / (PA/(n-1-d))', 'RA[j] - PA[j]'];
  for (const j of [2, 3, 4, 5, 6]) {
    const acc = new Array(nomes.length).fill(0); let pre = new Array(nomes.length).fill(0);
    for (let r = 0; r < reps; r++) {
      const { adj, S } = plantado(n, 0.5, k, 7000 + r), V = porVertice(adj), pos = V.map((_, v) => S.has(v));
      const sc = [V.map(X => X.d), V.map(X => X.RA[j]), V.map(X => X.PA[j]), V.map(X => X.RA[j] / X.d - X.PA[j] / (n - 1 - X.d)), V.map(X => (X.RA[j] / X.d) / (X.PA[j] / (n - 1 - X.d) + 1e-9)), V.map(X => X.RA[j] - X.PA[j])];
      sc.forEach((s, i) => { acc[i] += auc(s, pos); const top = [...s.keys()].sort((a, b) => s[b] - s[a]).slice(0, k); pre[i] += top.filter(v => pos[v]).length / k; });
    }
    P(`  j=${j} (k=${j + 2}): ` + nomes.map((nm, i) => `${nm}: AUC ${(acc[i] / reps).toFixed(3)} top10 ${(pre[i] / reps).toFixed(3)}`).join(' | '));
  }
}

// ---------- V4
P('\n# V4 alcance por vertice: rA+2 = maior clique real com v; pA+2 = maior clique com v que nasce de UMA aresta nova em v');
for (const [nome, ger, reps] of [['G(24,0.5)', r => gnp(24, 0.5, 5000 + r), 10], ['G(24,0.9)', r => gnp(24, 0.9, 5000 + r), 10], ['plantado G(30,0.5)+K10', r => plantado(30, 0.5, 10, 7000 + r).adj, 20], ['Paley(29)', () => paley(29), 1]]) {
  const hist = {}; let vs = 0, ganha = 0, ganhaOmega = 0, noMax = 0;
  for (let r = 0; r < reps; r++) {
    const adj = ger(r), V = porVertice(adj), omega = ultimo(linha(adj, full(adj.length)));
    for (const X of V) { vs++; const rA = ultimo(X.RA) + 2, pA = ultimo(X.PA) + 2, key = `${pA - rA}`; hist[key] = (hist[key] || 0) + 1; if (pA > rA) ganha++; if (pA > omega) ganhaOmega++; if (rA === omega) noMax++; }
  }
  P(`${nome}: vertices=${vs} | v num clique maximo: ${noMax} | pA>rA (uma aresta nova aumenta o maior clique de v): ${ganha} | pA>omega (uma aresta nova em v aumenta omega): ${ganhaOmega} | histograma pA-rA: ${Object.keys(hist).sort((a, b) => a - b).map(k => `${k}:${hist[k]}`).join(' ')}`);
}
console.log(out.join('\n'));
