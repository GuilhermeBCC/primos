// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.aresta-dois-lados-pascal
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-03
// atualizado_em: 2026-12-03

// Pedido do Guilherme (2026-12-03): "grafos possuem uma simetria (linha da tabela de pascal); para grafos aleatorios
// essa simetria se desloca para V-2 ... por causa da teoria de ramsey, o que acontece de um lado afeta o outro;
// partindo que vc sabe todos ids das arestas, faca um estudo de como essa aresta vai afetando os outros cliques
// (indo para direita na tabela de pascal) tanto para uma aresta quanto para uma nao aresta".
//
// Cada par {u,v} (id = posicao na ordem lexicografica dos C(n,2) pares) divide os outros V-2 vertices em tres:
//   a = vizinhos comuns (ligados a u e a v)          -> so servem aos cliques que passam por uv
//   b = nao-vizinhos comuns (soltos de u e de v)     -> so servem aos conjuntos independentes que passam por uv
//   s = divididos (ligados a exatamente um)          -> nao servem a nenhum dos dois lados
// Duas linhas por par:
//   A[j] = cliques de G com j vertices dentro dos a   (linha do lado "aresta")
//   B[j] = cliques do complemento com j vertices dentro dos b (linha do lado "nao-aresta")
// Se uv e aresta: A e real (c_{j+2} conta A[j] cliques por uv) e B e potencial (o que nasceria em independentes se
// uv saisse). Se uv e nao-aresta: o contrario. Trocar uv muda c_k por +-A[k-2] e i_k por -+B[k-2]
// (regra do relatorio-2026-10-29 §1). Em K_n: a = n-2, A[j] = C(n-2, j).
//
// Secoes da saida:
//   S0 exemplo n=10 com a tabela por id
//   S1 conferencias exatas (contagem dupla, troca recontada, quase-cliques, a+b+s=n-2)
//   S2 linhas medias "indo para a direita": aresta x nao-aresta, contra a esperanca de G(n,p) e contra Pascal
//   S3 pico e alcance das linhas (onde fica o eixo de simetria)
//   S4 Ramsey: descida que minimiza K_4 monocromaticos e o que acontece nos niveis vizinhos
// Uso: node aresta-dois-lados-pascal.js            (tudo, sementes fixas)

const pop = x => { x = x - ((x >>> 1) & 0x55555555); x = (x & 0x33333333) + ((x >>> 2) & 0x33333333); return (((x + (x >>> 4)) & 0x0F0F0F0F) * 0x01010101) >>> 24; };
function rng(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const C = (m, k) => { if (k < 0 || k > m) return 0; let r = 1; for (let i = 0; i < k; i++) r = r * (m - i) / (i + 1); return Math.round(r); };
const full = n => (n === 32 ? 0xFFFFFFFF : (1 << n) - 1) >>> 0;

function gnp(n, p, seed) { const r = rng(seed), adj = new Array(n).fill(0); for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) if (r() < p) { adj[u] |= 1 << v; adj[v] |= 1 << u; } return adj.map(x => x >>> 0); }
function completo(n) { const f = full(n); return Array.from({ length: n }, (_, v) => (f & ~(1 << v)) >>> 0); }
function paley(q) { const qr = new Set(); for (let x = 1; x < q; x++) qr.add(x * x % q); const adj = new Array(q).fill(0); for (let u = 0; u < q; u++) for (let v = 0; v < q; v++) if (u !== v && qr.has(((v - u) % q + q) % q)) adj[u] |= 1 << v; return adj.map(x => x >>> 0); }
function plantado(n, p, k, seed) { const adj = gnp(n, p, seed); for (let u = 0; u < k; u++) for (let v = u + 1; v < k; v++) { adj[u] |= 1 << v; adj[v] |= 1 << u; } return adj.map(x => x >>> 0); }
const comp = adj => { const f = full(adj.length); return adj.map((x, v) => (~x & f & ~(1 << v)) >>> 0); };

// linha de cliques (por tamanho) do subgrafo induzido por P; row[0] = 1 (conjunto vazio)
function linha(adj, P, row = [], d = 0) { row[d] = (row[d] || 0) + 1; while (P) { const b = P & -P, v = 31 - Math.clz32(b); P = (P & ~b) >>> 0; linha(adj, (P & adj[v]) >>> 0, row, d + 1); } return row; }
const pad = (r, L) => { const o = new Array(L).fill(0); r.forEach((x, i) => { if (i < L) o[i] = x || 0; }); return o; };

function pares(adj) {
  const n = adj.length, f = full(n), cadj = comp(adj), out = []; let id = 0;
  for (let u = 0; u < n; u++) for (let v = u + 1; v < n; v++) {
    const resto = (f & ~(1 << u) & ~(1 << v)) >>> 0;
    const Pa = (adj[u] & adj[v] & resto) >>> 0, Pb = (cadj[u] & cadj[v] & resto) >>> 0;
    const a = pop(Pa), b = pop(Pb);
    out.push({ id: id++, u, v, aresta: !!(adj[u] >>> v & 1), a, b, s: n - 2 - a - b,
      A: pad(linha(adj, Pa), n - 1), B: pad(linha(cadj, Pb), n - 1) });
  }
  return out;
}
const fmt = (x, d = 2) => (Number.isInteger(x) ? String(x) : x.toFixed(d));
const lin = arr => arr.map(x => fmt(x)).join(' ');
const out = [];
const P = (...s) => out.push(s.join(' '));

// ---------------- S0 exemplo
P('# S0 exemplo: G(10, 0.5), seed 7. Uma linha por id de par.');
{
  const adj = gnp(10, 0.5, 7), ps = pares(adj), cl = linha(adj, full(10)), il = linha(comp(adj), full(10));
  P('c_k(G) k=0..:', lin(cl), '| i_k(G):', lin(il));
  P('id u-v tipo  a b s | A[j] (cliques por uv, j=0..) | B[j] (independentes por uv)');
  for (const q of ps) {
    const tA = q.A.slice(0, q.A.findLastIndex(x => x > 0) + 1), tB = q.B.slice(0, q.B.findLastIndex(x => x > 0) + 1);
    P(String(q.id).padStart(2), `${q.u}-${q.v}`, q.aresta ? 'ARES' : 'nao ', q.a, q.b, q.s, '|', lin(tA), '|', lin(tB));
  }
}

// ---------------- S1 conferencias
P('\n# S1 conferencias exatas');
{
  let casos = 0, errDupla = 0, errTroca = 0, errQuase = 0, errSoma = 0, errCota = 0;
  for (let seed = 1; seed <= 60; seed++) {
    const n = 8 + (seed % 9), p = [0.3, 0.5, 0.7, 0.9][seed % 4];
    const adj = gnp(n, p, seed), cadj = comp(adj), ps = pares(adj);
    const cl = pad(linha(adj, full(n)), n + 1), il = pad(linha(cadj, full(n)), n + 1);
    for (let k = 2; k <= n; k++) {
      let sA = 0, sB = 0; for (const q of ps) { if (q.aresta) sA += q.A[k - 2]; else sB += q.B[k - 2]; }
      if (sA !== C(k, 2) * cl[k] || sB !== C(k, 2) * il[k]) errDupla++;
    }
    for (const q of ps) {
      casos++;
      if (q.a + q.b + q.s !== n - 2 || q.s < 0) errSoma++;
      for (let j = 0; j <= n - 2; j++) if (q.A[j] > C(q.a, j) || q.B[j] > C(q.b, j)) errCota++;
      const t = adj.slice(); t[q.u] ^= 1 << q.v; t[q.v] ^= 1 << q.u; t[q.u] >>>= 0; t[q.v] >>>= 0;
      const cl2 = pad(linha(t, full(n)), n + 1), il2 = pad(linha(comp(t), full(n)), n + 1), sg = q.aresta ? -1 : 1;
      for (let k = 2; k <= n; k++) if (cl2[k] - cl[k] !== sg * q.A[k - 2] || il2[k] - il[k] !== -sg * q.B[k - 2]) { errTroca++; break; }
    }
    if (n <= 16) { // quase-cliques: k-conjuntos com exatamente um par ausente = soma de A[k-2] nas nao-arestas
      const quase = new Array(n + 1).fill(0);
      for (let S = 1; S < (1 << n); S++) { let falta = 0, T = S; while (T && falta < 2) { const b = T & -T, v = 31 - Math.clz32(b); T &= ~b; falta += pop((T & ~adj[v]) >>> 0); } if (falta === 1) quase[pop(S)]++; }
      for (let k = 2; k <= n; k++) { let s = 0; for (const q of ps) if (!q.aresta) s += q.A[k - 2]; if (s !== quase[k]) errQuase++; }
    }
  }
  P(`pares=${casos} erros: contagem_dupla=${errDupla} troca_recontada=${errTroca} quase_cliques=${errQuase} a+b+s=${errSoma} A<=C(a,j),B<=C(b,j)=${errCota}`);
}

// ---------------- S2 / S3 linhas medias e pico
function perfil(nome, gerar, reps, n, p) {
  const L = n - 1, soma = { E: { A: new Array(L).fill(0), B: new Array(L).fill(0), a: 0, b: 0, s: 0, m: 0, picoA: 0, alcA: 0, picoB: 0, alcB: 0 }, N: { A: new Array(L).fill(0), B: new Array(L).fill(0), a: 0, b: 0, s: 0, m: 0, picoA: 0, alcA: 0, picoB: 0, alcB: 0 } };
  let covab = 0, ma = 0, mb = 0, np_ = 0; const abs = [];
  for (let r = 0; r < reps; r++) for (const q of pares(gerar(r))) {
    const S = soma[q.aresta ? 'E' : 'N']; S.m++; S.a += q.a; S.b += q.b; S.s += q.s;
    for (let j = 0; j < L; j++) { S.A[j] += q.A[j]; S.B[j] += q.B[j]; }
    S.picoA += q.A.indexOf(Math.max(...q.A)); S.alcA += q.A.findLastIndex(x => x > 0);
    S.picoB += q.B.indexOf(Math.max(...q.B)); S.alcB += q.B.findLastIndex(x => x > 0);
    abs.push([q.a, q.b]);
  }
  for (const [a, b] of abs) { ma += a; mb += b; np_++; } ma /= np_; mb /= np_;
  for (const [a, b] of abs) covab += (a - ma) * (b - mb); covab /= np_;
  P(`\n## ${nome} (n=${n}${p !== null ? `, p=${p}` : ''}, ${reps} grafo(s))`);
  P(`cov(a,b) medida = ${covab.toFixed(3)}` + (p !== null ? ` | multinomial -(n-2)p^2q^2 = ${(-(n - 2) * p * p * (1 - p) * (1 - p)).toFixed(3)}` : ''));
  for (const t of ['E', 'N']) {
    const S = soma[t]; if (!S.m) { P(`${t === 'E' ? 'arestas' : 'nao-arestas'}: nenhuma`); continue; }
    const fim = Math.max(S.A.findLastIndex(x => x > 0), S.B.findLastIndex(x => x > 0)) + 1;
    P(`${t === 'E' ? 'ARESTAS' : 'NAO-ARESTAS'}: pares=${S.m} media a=${(S.a / S.m).toFixed(2)} b=${(S.b / S.m).toFixed(2)} s=${(S.s / S.m).toFixed(2)} | pico medio A=${(S.picoA / S.m).toFixed(2)} alcance medio A=${(S.alcA / S.m).toFixed(2)} | pico medio B=${(S.picoB / S.m).toFixed(2)} alcance medio B=${(S.alcB / S.m).toFixed(2)}`);
    P('  j      :', Array.from({ length: fim }, (_, j) => String(j).padStart(9)).join(''));
    P('  A medio:', S.A.slice(0, fim).map(x => fmt(x / S.m).padStart(9)).join(''));
    if (p !== null) P('  E[A]   :', Array.from({ length: fim }, (_, j) => fmt(C(n - 2, j) * p ** (2 * j + C(j, 2))).padStart(9)).join(''));
    P('  B medio:', S.B.slice(0, fim).map(x => fmt(x / S.m).padStart(9)).join(''));
    if (p !== null) P('  E[B]   :', Array.from({ length: fim }, (_, j) => fmt(C(n - 2, j) * (1 - p) ** (2 * j + C(j, 2))).padStart(9)).join(''));
    P('  Pascal :', Array.from({ length: fim }, (_, j) => String(C(n - 2, j)).padStart(9)).join(''));
    P('  A/Pasc :', S.A.slice(0, fim).map((x, j) => fmt(x / S.m / C(n - 2, j), 4).padStart(9)).join(''));
    P('  A[j+1]/A[j]:', S.A.slice(0, fim - 1).map((x, j) => (x ? fmt(S.A[j + 1] / x, 3) : '-').padStart(9)).join(''));
  }
}
P('\n# S2/S3 linhas medias por tipo de par, indo para a direita (j = vertices alem de u e v; k = j+2)');
perfil('K_n (controle)', () => completo(12), 1, 12, null);
for (const p of [0.3, 0.5, 0.7, 0.9]) perfil('G(n,p)', r => gnp(24, p, 1000 + r), 10, 24, p);
perfil('Paley(29)', () => paley(29), 1, 29, null);
perfil('plantado: G(30,0.5) + clique em 0..9', r => plantado(30, 0.5, 10, 2000 + r), 5, 30, null);

// ---------------- S4 Ramsey
P('\n# S4 Ramsey: descida que troca o par de maior queda em K_4 monocromaticos (c_4 + i_4), ate nenhum par baixar');
function descida(n, seed, kAlvo) {
  let adj = gnp(n, 0.5, seed), passos = 0;
  const mono = a => { const c = pad(linha(a, full(n)), n + 1), i = pad(linha(comp(a), full(n)), n + 1); return c.map((x, k) => x + i[k]); };
  const m0 = mono(adj);
  for (;;) {
    let melhor = null, dmin = 0;
    for (const q of pares(adj)) { const d = q.aresta ? q.B[kAlvo - 2] - q.A[kAlvo - 2] : q.A[kAlvo - 2] - q.B[kAlvo - 2]; if (d < dmin) { dmin = d; melhor = q; } }
    if (!melhor) break;
    adj = adj.slice(); adj[melhor.u] = (adj[melhor.u] ^ (1 << melhor.v)) >>> 0; adj[melhor.v] = (adj[melhor.v] ^ (1 << melhor.u)) >>> 0; passos++;
  }
  return { adj, passos, m0, m1: mono(adj) };
}
for (const [n, kAlvo] of [[18, 3], [18, 4], [24, 4], [24, 5]]) {
  const reps = 5, acc = { passos: 0, m0: new Array(n + 1).fill(0), m1: new Array(n + 1).fill(0) };
  const sinais = {}; // por nivel k: [arestas com B>=A, arestas, nao-arestas com A>=B, nao-arestas]
  for (let r = 0; r < reps; r++) {
    const R = descida(n, 3000 + r, kAlvo); acc.passos += R.passos;
    for (let k = 0; k <= n; k++) { acc.m0[k] += R.m0[k]; acc.m1[k] += R.m1[k]; }
    for (const q of pares(R.adj)) for (let k = 3; k <= Math.min(n, 7); k++) {
      const s = sinais[k] || (sinais[k] = [0, 0, 0, 0]);
      if (q.aresta) { s[1]++; if (q.B[k - 2] >= q.A[k - 2]) s[0]++; } else { s[3]++; if (q.A[k - 2] >= q.B[k - 2]) s[2]++; }
    }
  }
  P(`\n## n=${n}, alvo K_${kAlvo}, ${reps} grafos G(n,1/2), passos medios=${(acc.passos / reps).toFixed(1)}`);
  P('k              :', Array.from({ length: 8 }, (_, k) => String(k).padStart(9)).join(''));
  P('mono antes     :', acc.m0.slice(0, 8).map(x => fmt(x / reps, 1).padStart(9)).join(''));
  P('mono depois    :', acc.m1.slice(0, 8).map(x => fmt(x / reps, 1).padStart(9)).join(''));
  P('aleatorio 2C(n,k)2^-C(k,2):', Array.from({ length: 8 }, (_, k) => fmt(k < 2 ? NaN : 2 * C(n, k) * 2 ** -C(k, 2), 1).padStart(9)).join(''));
  P('pares estaveis no nivel k (troca nao baixa mono_k):');
  for (let k = 3; k <= Math.min(n, 7); k++) { const s = sinais[k]; P(`  k=${k}: arestas ${s[0]}/${s[1]} (${(100 * s[0] / s[1]).toFixed(1)}%)  nao-arestas ${s[2]}/${s[3]} (${(100 * s[2] / s[3]).toFixed(1)}%)`); }
}

console.log(out.join('\n'));
