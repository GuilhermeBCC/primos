// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.identidade-quadrados
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Pedido do Guilherme: testar a versão de 1 bit da identidade dos oito quadrados (eth-tensores-2026-11-08.md §2).
// Identidade (Claude/Anthropic, hexagon:2610.00577v1, §2.4, Eq. 12), para cadeias de λ bits:
//   2·[x = v][y = u] = [x ⊕ y ⊕ u ⊕ v = 0] · (σ(x,y)σ(v,u) + σ(x,u)σ(v,y)),  σ: {0,1}^λ × {0,1}^λ → {−1, 1}.
// λ = 1, 2: busca exaustiva de σ. λ = 3: confere o σ do artigo, σ(p,q) = (−1)^φ, com
//   φ(p,q) = Σ_{k≤k'} p_k q_k' + q1 p2 p3 + p1 q2 p3 + p1 p2 q3.
// Uso: node identidade-quadrados.js
function vale(lam, sig) { const N = 1 << lam;
  for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) for (let u = 0; u < N; u++) for (let v = 0; v < N; v++) {
    const esq = 2 * (x === v && y === u ? 1 : 0), dir = ((x ^ y ^ u ^ v) === 0 ? 1 : 0) * (sig(x, y) * sig(v, u) + sig(x, u) * sig(v, y));
    if (esq !== dir) return false; } return true; }
for (const lam of [1, 2]) { const N = 1 << lam, E = N * N; let achou = 0, ex = null;
  for (let t = 0; t < 2 ** E; t++) { const sig = (p, q) => (t >> (p * N + q) & 1) ? -1 : 1; if (vale(lam, sig)) { achou++; if (!ex) ex = t; } }
  console.log(`lambda=${lam}: funcoes sigma testadas ${2 ** E} | que satisfazem a identidade ${achou}` + (ex !== null ? ` | exemplo (tabela de sinais, linha p, coluna q): ${[...Array(N)].map((_, p) => [...Array(N)].map((_, q) => (ex >> (p * N + q) & 1) ? '-' : '+').join('')).join(' ')}` : '')); }
const b = (z, i) => (z >> (i - 1)) & 1;
const phi = (p, q) => { let s = 0; for (let k = 1; k <= 3; k++) for (let k2 = k; k2 <= 3; k2++) s += b(p, k) * b(q, k2); return s + b(q, 1) * b(p, 2) * b(p, 3) + b(p, 1) * b(q, 2) * b(p, 3) + b(p, 1) * b(p, 2) * b(q, 3); };
console.log('lambda=3: sigma do artigo satisfaz a identidade nas 4096 escolhas?', vale(3, (p, q) => (phi(p, q) % 2 ? -1 : 1)));
// custo: bits que cruzam o corte entre linhas, antes e depois (por termo), e número de termos
for (const lam of [1, 2, 3]) console.log(`lambda=${lam}: antes 2 testes = ${2 * lam} bits no corte, 1 termo | depois ${lam} bits por termo, 2 termos (com o fator 2) | ganho liquido 2^${2 * lam}/(2*2^${lam}) = ${2 ** (2 * lam) / (2 * 2 ** lam)}`);
