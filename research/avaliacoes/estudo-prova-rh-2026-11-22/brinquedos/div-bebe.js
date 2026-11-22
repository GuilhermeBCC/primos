// research-meta
// id: research.avaliacoes.estudo-prova-rh-2026-11-22.brinquedos.div-bebe
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-22
// Teste de brinquedo do estudo da prova anunciada da RH: mecanismo isolado, nao verifica a prova.
// Bebe da clausula DIV (classico, analogia; NAO e o objeto do Lean):
//   y inteiro, cada p divide y pelo menos v_p(M) vezes  =>  y = 0 ou |y| >= M  =>  log M <= tamanho de y.
// y = Vandermonde de n inteiros em [0,X]; M = 0! 1! ... (n-1)!.
'use strict';
const abs = v => (v < 0n ? -v : v);
function vand(a) { let y = 1n; for (let i = 0; i < a.length; i++) for (let j = i + 1; j < a.length; j++) y *= BigInt(a[j] - a[i]); return y; }
function superfat(n) { let M = 1n, f = 1n; for (let j = 1; j < n; j++) { f *= BigInt(j); M *= f; } return M; }
function tuplas(n, X, fn, a = []) {
  if (a.length === n) return fn(a);
  for (let v = 0; v <= X; v++) { a.push(v); tuplas(n, X, fn, a); a.pop(); }
}
for (const [n, X] of [[3, 12], [4, 10], [5, 8], [6, 7], [6, 4]]) {
  const M = superfat(n);
  let total = 0, zeros = 0, falha = 0, iguais = 0, semZero = 0, maisUm = 0;
  tuplas(n, X, a => {
    const y = vand(a); total++;
    if (y % M !== 0n) falha++;
    if (abs(y) < M) semZero++;              // mutante: esquecer o "y = 0 ou"
    if (y === 0n) { zeros++; return; }
    if (abs(y) < M) falha++;
    if (abs(y) === M) iguais++;
    if (y % (2n * M) !== 0n) maisUm++;      // mutante: prometer um fator 2 a mais
  });
  console.log(`n=${n} X=${X} M=${M} casos=${total} zeros=${zeros} falhas=${falha} iguais_a_M=${iguais} | mutante sem 'zero ou' quebra=${semZero} | mutante fator 2 a mais quebra=${maisUm}`);
}
