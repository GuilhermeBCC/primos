// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.modelo2-emparelhamento
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// Pedido do Guilherme (2026-12-01): implementar e medir o algoritmo "enumeração + emparelhamento" registrado como hipótese em
// modelo2-omega-inteiros-2026-12-01.md. Modelo 2, S ⊂ {1..N}, aresta ⟺ mdc = 1, clique = números com conjuntos de primos
// disjuntos (todos os primos, pequenos e grandes; expoentes não importam).
//  leve  = número com 1 ou 2 primos distintos: vira aresta {p, q} ou {p, p'} (p' = vértice auxiliar só de p).
//  pesado = número com 3 ou mais primos: o menor é < N^(1/3), então um clique tem no máximo π(N^(1/3)) pesados.
//  EMP   ramificação e poda sobre os pesados. Cota de cima (relaxamento, polinomial): emparelhamento máximo (Edmonds) no
//        grafo das arestas leves + uma estrela por pesado (arestas do menor primo para cada outro primo dele). Toda estrela
//        tem centro comum, então cada número usa no máximo uma aresta, e o relaxamento nunca fica abaixo de ω.
//        Se o emparelhamento relaxado só usa arestas leves, ele já é um clique: o ramo fecha. Senão, ramifica num pesado
//        usado (entra no clique / sai de S).
//  Versão 2 (padrão; 'v1' na linha de comando desliga): mais uma cota e um piso, ambos de leitura direta.
//        piso: o emparelhamento só das arestas leves já é um clique → best ≥ escolhidos + ν(leves).
//        cota 2: os pesados que ainda entram têm menores primos distintos → ω ≤ escolhidos + nº de menores primos
//        distintos entre os candidatos + ν(leves). Vale porque ν(leves) só diminui quando um pesado entra.
//  Controles: ARIT (programação dinâmica de modelo2-omega-inteiros.js, N ≤ 4000) e MCQ (com teto de nós) quando |S| ≤ 5000.
//  O código de ARIT e de MCQ é cópia de modelo2-omega-inteiros.js (o MCQ ganhou só o teto de nós).
// Uso: node modelo2-emparelhamento.js [semente=1] [pequeno|v1|v2] [sem-mcq]   (sem-mcq: pula o controle MCQ, que é o mais caro)
//  pequeno: N = 30..400, 6 famílias, 5 repetições (a 1ª é a família inteira, as outras sorteiam 60% dela); EMP = ARIT = MCQ.
let seed = +(process.argv[2] || 1);
const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
const crivo = M => { const c = new Uint8Array(M + 1), o = []; for (let i = 2; i <= M; i++) if (!c[i]) { o.push(i); for (let j = i * i; j <= M; j += i) c[j] = 1; } return o; };
const PR = crivo(100000);
const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; };
const pc = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
const primos = v => { const o = []; for (const p of PR) { if (p * p > v) break; if (v % p === 0) { o.push(p); while (v % p === 0) v /= p; } } if (v > 1) o.push(v); return o; };

// ---------- emparelhamento máximo em grafo geral (Edmonds, contração de flores) ----------
function emparelhamento(n, arestas) {
  const adj = Array.from({ length: n }, () => []); for (const [a, b] of arestas) { adj[a].push(b); adj[b].push(a); }
  const match = new Int32Array(n).fill(-1), p = new Int32Array(n), base = new Int32Array(n), usado = new Uint8Array(n), flor = new Uint8Array(n), marca = new Uint8Array(n);
  const lca = (a, b) => { marca.fill(0); for (;;) { a = base[a]; marca[a] = 1; if (match[a] < 0) break; a = p[match[a]]; } for (;;) { b = base[b]; if (marca[b]) return b; b = p[match[b]]; } };
  const caminho = (v, b, filho) => { while (base[v] !== b) { flor[base[v]] = flor[base[match[v]]] = 1; p[v] = filho; filho = match[v]; v = p[match[v]]; } };
  const busca = raiz => {
    usado.fill(0); p.fill(-1); for (let i = 0; i < n; i++) base[i] = i; usado[raiz] = 1; const q = [raiz];
    for (let h = 0; h < q.length; h++) { const v = q[h];
      for (const to of adj[v]) {
        if (base[v] === base[to] || match[v] === to) continue;
        if (to === raiz || (match[to] >= 0 && p[match[to]] >= 0)) {
          const b = lca(v, to); flor.fill(0); caminho(v, b, to); caminho(to, b, v);
          for (let i = 0; i < n; i++) if (flor[base[i]]) { base[i] = b; if (!usado[i]) { usado[i] = 1; q.push(i); } }
        } else if (p[to] < 0) { p[to] = v; if (match[to] < 0) return to; usado[match[to]] = 1; q.push(match[to]); }
      } }
    return -1;
  };
  for (const [a, b] of arestas) if (match[a] < 0 && match[b] < 0) { match[a] = b; match[b] = a; }   // guloso, leves primeiro
  for (let v = 0; v < n; v++) if (match[v] < 0) { let u = busca(v); while (u >= 0) { const pv = p[u], ppv = match[pv]; match[u] = pv; match[pv] = u; u = ppv; } }
  const pares = []; for (let v = 0; v < n; v++) if (match[v] > v) pares.push([v, match[v]]); return pares;
}

// ---------- EMP: ramificação e poda sobre os pesados, cota = emparelhamento relaxado ----------
const V2 = process.argv[3] !== 'v1';
function omegaEmp(S, TETO = 2e5) {
  let um = 0; const leves = [], pesados = [];
  const vistos = new Set();
  for (const v of S) { if (v === 1) { um = 1; continue; } const P = primos(v), ch = P.join('.'); if (vistos.has(ch)) continue; vistos.add(ch); (P.length <= 2 ? leves : pesados).push(P); }
  let best = 0, nos = 0, emps = 0, profMax = 0;
  const resolver = (usados, cand, escolhidos, prof) => {
    if (++nos > TETO) throw new Error('teto');
    profMax = Math.max(profMax, prof);
    const id = new Map(), vid = x => { if (!id.has(x)) id.set(x, id.size); return id.get(x); }, dono = new Map(), arestas = [];
    const chave = (a, b) => a < b ? a + ',' + b : b + ',' + a;
    for (const P of leves) { if (P.some(x => usados.has(x))) continue;
      const a = vid(P[0]), b = P.length === 2 ? vid(P[1]) : vid('aux' + P[0]); const k = chave(a, b); if (!dono.has(k)) { dono.set(k, -1); arestas.push([a, b]); } }
    cand.forEach((h, i) => { const a = vid(h[0]); for (let j = 1; j < h.length; j++) { const b = vid(h[j]), k = chave(a, b); if (!dono.has(k)) { dono.set(k, i); arestas.push([a, b]); } } });
    if (V2) { const nl = arestas.findIndex((_, i) => dono.get(chave(...arestas[i])) >= 0); const leve = nl < 0 ? arestas : arestas.slice(0, nl);
      emps++; const L = emparelhamento(id.size, leve).length;                       // arestas leves vêm antes das estrelas
      if (escolhidos + L > best) best = escolhidos + L;                                // piso: clique de verdade
      if (escolhidos + new Set(cand.map(h => h[0])).size + L <= best) return; }       // cota 2: menores primos + leves
    emps++; const M = emparelhamento(id.size, arestas);
    if (escolhidos + M.length <= best) return;
    const pesadoUsado = M.map(([a, b]) => dono.get(chave(a, b))).find(d => d >= 0);
    if (pesadoUsado === undefined) { best = escolhidos + M.length; return; }      // só arestas leves: é clique de verdade
    const h = cand[pesadoUsado], resto = cand.filter((_, i) => i !== pesadoUsado);
    const us2 = new Set(usados); h.forEach(x => us2.add(x));
    resolver(us2, resto.filter(g => !g.some(x => us2.has(x))), escolhidos + 1, prof + 1);   // h entra
    resolver(usados, resto, escolhidos, prof + 1);                                         // h sai
  };
  resolver(new Set(), pesados, 0, 0);
  return { omega: best + um, nos, emps, profMax, leves: leves.length, pesados: pesados.length };
}

// ---------- controles (cópias de modelo2-omega-inteiros.js) ----------
function omegaArit(S, N) {
  const r = Math.floor(Math.sqrt(N)), peq = PR.filter(p => p <= r), k = peq.length;
  const grupos = new Map(), suaves = []; let um = 0;
  for (const v of S) {
    if (v === 1) { um = 1; continue; }
    let x = v, m = 0; peq.forEach((p, i) => { if (x % p === 0) { m |= 1 << i; while (x % p === 0) x /= p; } });
    if (x > 1) { if (!grupos.has(x)) grupos.set(x, []); grupos.get(x).push(m); } else suaves.push([m]);
  }
  let f = new Int32Array(1 << k).fill(-1); f[0] = 0;
  for (const g of [...grupos.values(), ...suaves]) { const nf = f.slice(); for (const s of new Set(g)) for (let m = 0; m < 1 << k; m++) if (f[m] >= 0 && !(m & s) && f[m] + 1 > nf[m | s]) nf[m | s] = f[m] + 1; f = nf; }
  return f.reduce((a, b) => Math.max(a, b), 0) + um;
}
function omegaMCQ(S, TETO = 2e7) {
  const n = S.length, W = (n + 31) >> 5, adj = Array.from({ length: n }, () => new Uint32Array(W));
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (gcd(S[i], S[j]) === 1) { adj[i][j >> 5] |= 1 << (j & 31); adj[j][i >> 5] |= 1 << (i & 31); }
  let best = 0, nos = 0;
  const lista = B => { const o = []; for (let w = 0; w < W; w++) { let x = B[w]; while (x) { const b = x & -x; o.push((w << 5) + 31 - Math.clz32(b)); x ^= b; } } return o; };
  const expandir = (tam, C) => {
    const ord = [], col = []; let resto = C.slice(), cor = 0; const total = C.reduce((s, x) => s + pc(x), 0);
    while (ord.length < total) { cor++; const Q = resto.slice(); for (const v of lista(Q)) if (Q[v >> 5] >>> (v & 31) & 1) { ord.push(v); col.push(cor); resto[v >> 5] &= ~(1 << (v & 31)); for (let w = 0; w < W; w++) Q[w] &= ~adj[v][w]; Q[v >> 5] &= ~(1 << (v & 31)); } }
    for (let i = ord.length - 1; i >= 0; i--) {
      if (tam + col[i] <= best) return;
      const v = ord[i]; if (++nos > TETO) throw new Error('teto');
      const novo = new Uint32Array(W); let vazio = true;
      for (let j = 0; j < i; j++) { const u = ord[j]; if (adj[v][u >> 5] >>> (u & 31) & 1) { novo[u >> 5] |= 1 << (u & 31); vazio = false; } }
      if (vazio) { if (tam + 1 > best) best = tam + 1; } else expandir(tam + 1, novo);
    }
  };
  const C = new Uint32Array(W); for (let i = 0; i < n; i++) C[i >> 5] |= 1 << (i & 31);
  expandir(0, C); return { omega: best, nos };
}

// ---------- famílias ----------
function familia(fam, N) {
  const r = Math.floor(Math.sqrt(N)), S = [];
  for (let v = 1; v <= N; v++) {
    const P = v > 1 ? primos(v) : [], livre = P.reduce((a, b) => a * b, 1) === v;
    if (fam === 'cheio') S.push(v);
    else if (fam === 'q=0.5') { if (rnd() < 0.5) S.push(v); }
    else if (fam === 'pares') { if (livre && P.length === 2 && P[1] <= r) S.push(v); }
    else if (fam === 'triplos-livre') { if (livre && P.length === 3) S.push(v); }
    else if (fam === 'mix') { if (livre && (P.length === 2 || P.length === 3) && P[P.length - 1] <= r) S.push(v); }
    else if (fam === 'mix-grandes') { if (livre && P[P.length - 1] <= r && ((P.length === 2 && P[0] ** 3 > N) || P.length === 3)) S.push(v); }
  }
  return S;
}
const t = f => { const a = process.hrtime.bigint(); let r; try { r = f(); } catch (e) { if (e.message !== 'teto') throw e; r = null; } return [r, Number(process.hrtime.bigint() - a) / 1e6]; };
module.exports = { emparelhamento };
if (require.main === module) {
if (process.argv[3] === 'pequeno') {
  let ok = 0, tot = 0, nosMax = 0;
  for (const N of [30, 60, 100, 200, 400]) for (const fam of ['cheio', 'q=0.5', 'pares', 'triplos-livre', 'mix', 'mix-grandes']) for (let rep = 0; rep < 5; rep++) {
    let S = familia(fam, N); if (rep > 0) S = S.filter(() => rnd() < 0.6);
    const e = omegaEmp(S), a = omegaArit(S, N), m = omegaMCQ(S); tot++; if (e.omega === a && a === m.omega) ok++; else console.log('DIVERGE', fam, N, rep, e.omega, a, m.omega); nosMax = Math.max(nosMax, e.nos);
  }
  console.log('teste pequeno:', ok + '/' + tot, 'iguais (EMP = ARIT = MCQ); maior nº de nós EMP =', nosMax); process.exit(0);
}
console.log('família        N      |S|    leves  pesados | ω EMP  ω ARIT  ω MCQ   | nós EMP  emp.  prof | ms EMP    ms ARIT   ms MCQ    nós MCQ   | bate');
let ok = 0, tot = 0;
for (const N of [1000, 3000, 4000, 10000, 30000]) for (const fam of ['cheio', 'q=0.5', 'pares', 'triplos-livre', 'mix', 'mix-grandes']) {
  const S = familia(fam, N);
  const [e, te] = t(() => omegaEmp(S));
  const [a, ta] = N <= 4000 ? t(() => omegaArit(S, N)) : [undefined, NaN];
  const [m, tm] = S.length <= 5000 && process.argv[4] !== 'sem-mcq' ? t(() => omegaMCQ(S)) : [undefined, NaN];
  const piN = PR.filter(p => p <= N).length;
  const refs = [a, m && m.omega, fam === 'cheio' ? piN + 1 : undefined].filter(x => x !== undefined && x !== null);
  const bate = e !== null && refs.length > 0 && refs.every(x => x === e.omega);
  tot++; if (bate) ok++;
  const f = (x, w) => String(x === undefined ? '-' : x === null ? 'teto' : x).padEnd(w);
  console.log(`${fam.padEnd(14)} ${String(N).padEnd(6)} ${String(S.length).padEnd(6)} ${f(e && e.leves, 6)} ${f(e && e.pesados, 7)} | ${f(e && e.omega, 6)} ${f(a, 7)} ${f(m === undefined ? undefined : m && m.omega, 7)} | ${f(e && e.nos, 8)} ${f(e && e.emps, 5)} ${f(e && e.profMax, 4)} | ${te.toFixed(1).padEnd(9)} ${(isNaN(ta) ? '-' : ta.toFixed(1)).padEnd(9)} ${(isNaN(tm) ? '-' : tm.toFixed(1)).padEnd(9)} ${f(m === undefined ? undefined : m && m.nos, 9)} | ${bate ? 'sim' : '<<< DIVERGE ou sem controle'}`);
}
console.log(`\nresumo: ${ok}/${tot} linhas com ω EMP igual a todos os controles disponíveis (ARIT se N ≤ 4000, MCQ se |S| ≤ 5000 e sem teto, π(N)+1 em cheio)`);
}
