// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.brinquedos.folgas-bebe
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Teste de brinquedo do estudo da prova anunciada da RH: mecanismo isolado, nao verifica a prova.
// Bebe da soma viva das folgas: loss_bound + size_{cp,prime_low,prime_high,or}_bucket_bound (SizeWindowBrackets).
// A. fato sobre primos usado: soma(p<=X) log p <= log(4) X, em todo X inteiro.
// B. os quatro baldes, divididos por b, na escolha de WindowsSat com eps=1/52, e=40, C=K=1.
//    b = exp(x^eps), X' = exp(x^(eps/3)). Tudo em logaritmo, ponto flutuante: confere ordem de grandeza, nao prova.
'use strict';
const N = 10000000, comp = new Uint8Array(N + 1);
let th = 0, pior = 0, falhasA = 0, mutA = 0;
for (let i = 2; i <= N; i++) {
  if (!comp[i]) { th += Math.log(i); for (let j = i * i; j <= N; j += i) comp[j] = 1; }
  if (th > Math.log(4) * i) falhasA++;
  if (th > 0.9 * i) mutA++; // mutante: constante pequena demais
  pior = Math.max(pior, th / i);
}
console.log(`A: X ate ${N} falhas=${falhasA} pior theta/X=${pior.toFixed(4)} teto=${Math.log(4).toFixed(4)} | mutante teto 0.9 quebra=${mutA}`);

const eps = 1 / 52, e = 40, l4 = Math.log(4);
const soma = (...v) => { const M = Math.max(...v); return M + Math.log(v.reduce((s, t) => s + Math.exp(t - M), 0)); };
function janela(L) { // L = log x
  const z = Math.exp(L * eps), u = Math.exp(L * eps / 3), s = Math.exp(L * eps / 4);
  const ok = Math.log(100) + 4 * eps * L <= L && Math.log(100) + (4 * e + 4) * L <= u &&
    Math.log(100) + (4 * e + 4) * L + u + s <= z / 2;
  const k = (4.5 + 10 * eps) * L, n = (2 + 8 * eps) * L, p0 = 2 * k + 26 * L, K0 = 2 * k + 78 * L, Sk = soma(s, k, s);
  const b = {
    cp: Math.log(2) + Sk + Math.log(Math.log(2) + L + z) + L + n + (u - z),            // primos ate X'' = x n X'
    baixo: Math.log(2 * l4) + p0 + L + Math.log(L) - u,                                // p < p0, bp = x b/X'
    altoResto: Math.log(2 * l4) + soma(u - z + soma(s, s), Math.log(L) + eps * L / 8 + soma(-n, e * L + u - z), u - z / 2),
    impar: Math.log(2 * L) + L + soma(soma(eps * L - k, -K0) + Math.log(u + l4), Math.log(2 * (p0 + 1)) - p0),
  };
  const sg = Math.log(100) + 4 * eps * L - L;
  const mut = {
    'p0 grande como X linha': Math.log(2 * l4) + u + L + Math.log(L) - u,
    'bo do tamanho de b': Math.log(2 * l4) + u,
    'k pequeno (x^0)': Math.log(2 * L) + L + eps * L + Math.log(u + l4),
  };
  return { ok, b, sg, mut };
}
let L0 = 1; while (!janela(L0).ok) L0++;
let casos = 0, falhasB = 0; const q = {};
for (let L = L0; L <= 20000; L++) {
  const r = janela(L); if (!r.ok) continue;
  casos++;
  for (const v of Object.values(r.b)) if (!(v <= r.sg)) falhasB++;
  for (const [m, v] of Object.entries(r.mut)) if (v > r.sg) q[m] = (q[m] || 0) + 1;
}
console.log(`B: primeira janela log x=${L0} casos=${casos} falhas=${falhasB} | ` + Object.entries(q).map(([m, v]) => `mutante ${m} quebra=${v}`).join(' | '));
console.log(`B: parte que nao some = 2 log 4 C = ${(2 * l4).toFixed(4)} C vezes b, por topo e por lift`);
