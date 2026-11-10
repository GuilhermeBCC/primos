// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.omega-geral-uniao-cliques
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pedido do Guilherme (2026-11-09, "achar grafo ω≥6"; consolidado §6o; achado 1 de RC-T-284; OP-972).
// Procura grafos com ω = k ≥ 6 que cumprem a hipótese do Teorema Ck: c_j² ≥ 4c_{j−1}c_{j+1} para 2 ≤ j ≤ k−1.
// Família: união disjunta de N_s cópias de K_s (s = 2..k, N_k ≥ 1). Então c_0 = 1 e c_j = Σ_s N_s·C(s, j) para j ≥ 1.
// Busca em profundidade de cima para baixo: escolhido N_k..N_j, a condição j limita c_{j−1} por cima
// (c_{j−1} ≤ c_j²/(4c_{j+1})), e N_{j−1} é escolhido numa grade geométrica abaixo desse teto (teto/2^p, p = 0..passos).
// N_{k−1} não tem teto e varre 2^p, p = 0..40. Guarda o de menor n achado: é um exemplo, não o mínimo provado.
// Aritmética exata em BigInt. Depois confere raízes reais por Sturm exato (BigInt, frações) no melhor de cada k.
// Uso: node omega-geral-uniao-cliques.js <k mínimo> <k máximo> <passos da grade> [construcao]
//   (com "construcao", roda só a construção explícita, para k de <k mínimo> a <k máximo>; os passos são ignorados)
//   (com "moinho", usa o grafo conexo: os blocos colados num vértice comum; pode combinar com "construcao")
//   (com "anel", usa o grafo 2-conexo: os blocos em ciclo; pode combinar com "construcao")
//   (com "forca", confere a fórmula dos c_j em grafos de blocos pequenos — moinho, árvore e anel —, contando cliques
//    um a um, e mede a 2-conexidade)
'use strict';
const [K0, K1, PG] = process.argv.slice(2).map(Number); const PASSOS = PG || 12;
const FLAGS = process.argv.slice(5); const CONSTRUCAO = FLAGS.includes('construcao'), ANEL = FLAGS.includes('anel'), MOINHO = FLAGS.includes('moinho') || ANEL;
// ANEL: os blocos em ciclo (o bloco b divide um vértice com o b−1 e outro com o b+1), grafo 2-conexo com ≥ 4 blocos.
// Para j ≥ 2 os c_j não mudam; c_1 = Σ N_s(s − 1), um a menos que no moinho.
// MOINHO: os mesmos blocos colados num só vértice comum (grafo conexo). Para j ≥ 2 os c_j não mudam; c_1 = 1 + Σ N_s(s − 1).
const binom = (s, j) => { if (j < 0 || j > s) return 0n; let r = 1n; for (let i = 0; i < j; i++) r = r * BigInt(s - i) / BigInt(i + 1); return r; };
const coefs = (N, k) => { const c = [1n]; for (let j = 1; j <= k; j++) { let t = 0n; for (let s = 2; s <= k; s++) t += N[s] * (MOINHO && j === 1 ? BigInt(s - 1) : binom(s, j)); if (MOINHO && !ANEL && j === 1) t += 1n; c.push(t); } return c; };
const cumpre = (c, k) => { for (let j = 2; j <= k - 1; j++) if (c[j] * c[j] < 4n * c[j - 1] * c[j + 1]) return j; return 0; };
// c_j restrito às cliques de tamanho ≥ m (as já escolhidas)
const parcial = (N, k, m, j) => { let t = 0n; for (let s = m; s <= k; s++) t += N[s] * binom(s, j); return t; };

function busca(k) {
  let melhor = null; const N = Array(k + 1).fill(0n);
  const n = () => { let t = MOINHO && !ANEL ? 1n : 0n; for (let s = 2; s <= k; s++) t += BigInt(MOINHO ? s - 1 : s) * N[s]; return t; };
  function desce(s) { // escolhe N_s, já fixados N_{s+1..k}
    if (s < 2) { const c = coefs(N, k); if (!cumpre(c, k)) { const v = n(); if (!melhor || v < melhor.n) melhor = { n: v, N: N.slice(), c }; } return; }
    // teto pela condição j = s+1 (2 ≤ s+1 ≤ k−1): c_s ≤ c_{s+1}²/(4c_{s+2}); c_{s+1}, c_{s+2} já são finais
    const j = s + 1; let teto = null;
    if (j >= 2 && j <= k - 1) { const cj = parcial(N, k, s + 1, j), cj1 = parcial(N, k, s + 1, j + 1);
      const lim = cj * cj / (4n * cj1); const ja = parcial(N, k, s + 1, s); teto = lim - ja; if (teto < 0n) return; }
    if (s === k) { N[k] = 1n; desce(k - 1); return; }
    const vistos = new Set();
    const cand = []; if (teto === null) { for (let p = 0; p <= 40; p++) cand.push(1n << BigInt(p)); } else for (let p = 0; p <= PASSOS; p++) cand.push(teto >> BigInt(p));
    for (const v of cand) { if (vistos.has(v)) continue; vistos.add(v); N[s] = v; desce(s - 1); }
    N[s] = 0n;
  }
  desce(k); return melhor;
}

// Sturm exato: polinômios com coeficientes racionais como [num, den] BigInt; conta raízes reais distintas e compara com o grau
const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
const fr = (n, d = 1n) => { if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; return [n / g, d / g]; };
const sub = (x, y) => fr(x[0] * y[1] - y[0] * x[1], x[1] * y[1]); const mul = (x, y) => fr(x[0] * y[0], x[1] * y[1]); const dv = (x, y) => fr(x[0] * y[1], x[1] * y[0]);
const trim = (p) => { while (p.length && p[p.length - 1][0] === 0n) p.pop(); return p; };
const rem = (a, b) => { a = a.map((x) => x.slice()); while (a.length >= b.length) { const q = dv(a[a.length - 1], b[b.length - 1]), off = a.length - b.length; for (let i = 0; i < b.length; i++) a[off + i] = sub(a[off + i], mul(q, b[i])); a.pop(); trim(a); } return a; };
const deriv = (p) => p.slice(1).map((x, i) => mul(x, fr(BigInt(i + 1))));
const sgnInf = (p, neg) => { const lc = p[p.length - 1][0]; const s = lc > 0n ? 1 : -1; return neg && (p.length - 1) % 2 ? -s : s; };
function raizesReaisDistintas(c) { const p = c.map((x) => fr(x)); const seq = [p, deriv(p)];
  while (true) { const r = rem(seq[seq.length - 2], seq[seq.length - 1]); if (!r.length) break; seq.push(r.map((x) => fr(-x[0], x[1]))); }
  const var_ = (neg) => { let v = 0, ant = 0; for (const q of seq) { const s = sgnInf(q, neg); if (ant && s !== ant) v++; ant = s; } return v; };
  const g = seq[seq.length - 1]; return { distintas: var_(true) - var_(false), grauMdc: g.length - 1 }; }

if (!CONSTRUCAO) for (let k = K0; k <= K1; k++) {
  const m = busca(k);
  if (!m) { console.log(`k=${k}: nenhum na grade`); continue; }
  const st = raizesReaisDistintas(m.c);
  console.log(`k=${k}: n=${m.n}  N_s (s=2..k) = [${m.N.slice(2).join(', ')}]`);
  console.log(`   c = [${m.c.join(', ')}]`);
  console.log(`   razões c_j²/(c_{j−1}c_{j+1}), j=2..k−1: ${Array.from({ length: k - 2 }, (_, i) => { const j = i + 2; return (Number(m.c[j] * m.c[j] * 1000n / (m.c[j - 1] * m.c[j + 1])) / 1000).toFixed(3); }).join(' ')}`);
  console.log(`   Sturm: ${st.distintas} raízes reais distintas, grau do mdc(P,P') = ${st.grauMdc}, grau ${k} → ${st.distintas + st.grauMdc >= k ? 'consistente com só reais' : 'TEM RAIZ NÃO REAL'}`);
}

// Construção explícita (Proposição V do §6o): N_s = M^{k−s} / 8^{(k−s)(k−s−1)/2}, s = 2..k, com M = 8^k·2^{k+3}.
// Confere, para k = K0..K1, que N_s é inteiro, que a hipótese Ck vale (razões impressas) e conta raízes por Sturm.
if (CONSTRUCAO) {
  console.log('--- construção explícita');
  for (let k = K0; k <= K1; k++) {
    const M = (8n ** BigInt(k)) * (2n ** BigInt(k + 3)); const N = Array(k + 1).fill(0n);
    for (let s = 2; s <= k; s++) { const a = BigInt(k - s), num = M ** a, den = 8n ** (a * (a - 1n) / 2n); if (num % den) throw new Error('não inteiro'); N[s] = num / den; }
    const c = coefs(N, k), falha = cumpre(c, k), st = raizesReaisDistintas(c);
    const raz = Array.from({ length: k - 2 }, (_, i) => { const j = i + 2; return (Number(c[j] * c[j] * 1000n / (c[j - 1] * c[j + 1])) / 1000).toFixed(3); });
    console.log(`k=${k}: N_k=${N[k]}, n tem ${String(c[1]).length} dígitos; Ck ${falha ? 'FALHA em j=' + falha : 'vale'}; razões ${raz.join(' ')}; Sturm ${st.distintas} reais distintas de ${k} (mdc grau ${st.grauMdc})`);
  }
}

// Conferência por força bruta (flag "forca"): monta grafos de blocos pequenos de verdade e conta cliques vértice a vértice.
// Dois modos de colagem: todos os blocos num vértice comum (moinho) e árvore aleatória de blocos (cada bloco novo
// cola um vértice seu num vértice já existente). Compara com c_j = Σ N_s·C(s, j) (j ≥ 2) e c_1 = 1 + Σ N_s(s − 1).
if (FLAGS.includes('forca')) {
  let seed = 12345; const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = seed; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  // 2-conexo: conexo e continua conexo sem qualquer um dos vértices
  const conexoSem = (adj, fora) => { const n = adj.length, ini = fora === 0 ? 1 : 0, vis = new Set([ini]), pilha = [ini];
    while (pilha.length) { const v = pilha.pop(); for (const u of adj[v]) if (u !== fora && !vis.has(u)) { vis.add(u); pilha.push(u); } }
    return vis.size === n - (fora >= 0 ? 1 : 0); };
  const doisConexo = (adj) => { if (!conexoSem(adj, -1)) return false; for (let v = 0; v < adj.length; v++) if (!conexoSem(adj, v)) return false; return true; };
  const res = {};
  for (let it = 0; it < 400; it++) for (const modo of ['moinho', 'arvore', 'anel']) {
    const N = [0, 0]; for (let s = 2; s <= 6; s++) N.push(Math.floor(rnd() * 4));
    const blocos = []; for (let s = 2; s <= 6; s++) for (let r = 0; r < N[s]; r++) blocos.push(s);
    if (modo === 'anel') { while (blocos.length < 4) { N[3]++; blocos.push(3); } } else if (!blocos.length) { N[3] = 1; blocos.push(3); }
    for (let i = blocos.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [blocos[i], blocos[j]] = [blocos[j], blocos[i]]; }
    let adj; const B = blocos.length;
    if (modo === 'anel') { // vértices de colagem 0..B−1 em ciclo; o bloco b contém b e (b+1) mod B, mais s − 2 vértices novos
      adj = Array.from({ length: B }, () => new Set());
      blocos.forEach((s, b) => { const vs = [b, (b + 1) % B]; for (let i = 2; i < s; i++) { adj.push(new Set()); vs.push(adj.length - 1); } for (const a of vs) for (const c of vs) if (a !== c) adj[a].add(c); });
    } else { adj = [new Set()];
      for (const s of blocos) { const ancora = modo === 'moinho' ? 0 : Math.floor(rnd() * adj.length); const vs = [ancora];
        for (let i = 1; i < s; i++) { adj.push(new Set()); vs.push(adj.length - 1); } for (const a of vs) for (const b of vs) if (a !== b) adj[a].add(b); } }
    const n = adj.length, cont = Array(8).fill(0);
    const rec = (cl, cand) => { cont[cl.length]++; for (const v of cand) { if (cl.length && v <= cl[cl.length - 1]) continue; rec([...cl, v], [...cand].filter((u) => adj[v].has(u))); } };
    rec([], [...Array(n).keys()]);
    // c_1 pela fórmula: árvore/moinho 1 + Σ N_s(s − 1); anel Σ N_s(s − 1). c_j (j ≥ 2) = Σ N_s·C(s, j). Compara c_0..c_7.
    let um = modo === 'anel' ? 0 : 1; for (let s = 2; s <= 6; s++) um += N[s] * (s - 1);
    const esper = [1, um];
    for (let j = 2; j <= 7; j++) { let t = 0; for (let s = 2; s <= 6; s++) t += N[s] * Number(binom(s, j)); esper.push(t); }
    if (esper.length !== 8) throw new Error('esper incompleto');
    const r = res[modo] || (res[modo] = { casos: 0, erros: 0, doisCon: 0 }); r.casos++; if (doisConexo(adj)) r.doisCon++;
    if (esper.some((x, j) => x !== cont[j])) { r.erros++; if (r.erros < 4) console.log('DIVERGE', modo, N.join(','), cont.join(','), esper.join(',')); }
  }
  for (const [m, r] of Object.entries(res)) console.log(`--- força bruta ${m}: ${r.casos} grafos, ${r.erros} divergências da fórmula (c_0..c_7), ${r.doisCon} 2-conexos`);
}
