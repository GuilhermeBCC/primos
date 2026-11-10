// research-meta
// id: research.labs.clique-maximo-espacos.forma-das-ausentes.experimentos.memo-vizinhanca
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-10
// atualizado_em: 2026-11-10
// §4 de forma-das-ausentes-2026-11-10.md. Conceito do artigo da ETH (Definição 1): o custo de um corte é o nº de
// "linhas distintas" / posto. Para cliques, duas cliques parciais X, X' são iguais para o futuro quando têm a mesma
// vizinhança comum no que falta (CN(X) ∩ resto). Busca: ω(P) = máx(ω(P − v), 1 + ω(P ∩ N(v))), v = menor de P, com
// memória na chave P (= CN(X) ∩ resto). Conta estados distintos (com memória) contra chamadas sem memória.
// Uso: node memo-vizinhanca.js "n:p:Q;..." [LIMITE]
function rng(s) { s = s >>> 0 || 1; return () => ((s ^= s << 13, s >>>= 0, s ^= s >>> 17, s ^= s << 5, s >>>= 0) / 4294967296); }
const B = BigInt;
function aleat(n, p, r) { const G = Array(n).fill(0n); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (r() < p) { G[i] |= 1n << B(j); G[j] |= 1n << B(i); } return G; }
const menor = P => { let i = 0; while (!(P >> B(i) & 1n)) i++; return i; };
const LIM = Number(process.argv[3] || 2e7);
function comMemo(G) { const memo = new Map(); const om = P => { if (!P) return 0; const k = memo.get(P); if (k !== undefined) return k; if (memo.size > LIM) throw 0;
  const v = menor(P), bv = 1n << B(v), r = Math.max(om(P & ~bv), 1 + om(P & G[v])); memo.set(P, r); return r; };
  const n = G.length; return { omega: om((1n << B(n)) - 1n), estados: memo.size }; }
function semMemo(G) { let ch = 0; const om = P => { ch++; if (ch > LIM) throw 0; if (!P) return 0; const v = menor(P), bv = 1n << B(v); return Math.max(om(P & ~bv), 1 + om(P & G[v])); };
  const n = G.length; return { omega: om((1n << B(n)) - 1n), chamadas: ch }; }
console.log('n | p | grafos | omega | log2 estados com memoria (media) | log2 chamadas sem memoria (media) | sem memoria estourou');
for (const s0 of process.argv[2].split(';').filter(Boolean)) { const [n, p, Q] = s0.split(':').map(Number), r = rng(n * 977 + Math.round(p * 100));
  let om = 0, le = 0, lc = 0, nc = 0, est = 0, okc = 0;
  for (let q = 0; q < Q; q++) { const G = aleat(n, p, r); let a; try { a = comMemo(G); } catch (e) { est++; continue; } om += a.omega; le += Math.log2(a.estados);
    try { const b = semMemo(G); if (b.omega !== a.omega) console.log('ERRO'); lc += Math.log2(b.chamadas); okc++; } catch (e) { nc++; } }
  const Q2 = Q - est; console.log(`${n} | ${p} | ${Q2}${est ? ' (' + est + ' com memoria estouraram)' : ''} | ${(om / Q2).toFixed(1)} | ${(le / Q2).toFixed(2)} | ${okc ? (lc / okc).toFixed(2) : '-'} | ${nc}`); }
