// research-meta
// id: COD-T-290-EXPOENTES-P41
// tipo_documento: investigacao.codigo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientista-t290)
// criado_em: 2026-11-23
// Aritmetica de expoentes de Liu-Wu-Yang (arXiv 2105.10844 v1), eq. (4.2) com pares (kappa,lambda)=(kappa',lambda')=(1/2,1/2), D = x^d:
//  T1=(x^{2k} D^{3+l})^{1/(4k+4)}, T2=D^{5/6}, T3=(x^{3k'} D^{-2k'+2l'+1})^{1/(3k'+3)}, T4=(x^{3k'} D^{-5k'+2l'+1})^{1/3}. Confere que (4.3) T1=(x^2 D^7)^{1/12} domina em d in [6/13, 2/3]
//  e que em d=1/2 o expoente e 11/24 < 1/2. Nao e prova do teorema do artigo; e conferencia da algebra dos expoentes que usei.
function principal() {
const k = 0.5, l = 0.5;
const T = d => [ (2 * k + (3 + l) * d) / (4 * k + 4), 5 * d / 6, (3 * k + (-2 * k + 2 * l + 1) * d) / (3 * k + 3), (3 * k + (-5 * k + 2 * l + 1) * d) / 3, (2 + 7 * d) / 12 ];
console.log('d\tT1\tT2\tT3\tT4\t(x^2D^7)^(1/12)\tmax(T1..T4)==T5?');
for (const d of [6 / 13, 0.47, 0.5, 0.55, 2 / 3]) { const t = T(d); console.log([d.toFixed(5), ...t.map(v => v.toFixed(5)), Math.max(...t.slice(0, 4)) <= t[4] + 1e-12].join('\t')); }
console.log('11/24 = ' + (11 / 24).toFixed(5) + '; 6/13 = ' + (6 / 13).toFixed(5) + '; (2+7*6/13)/12 = ' + ((2 + 42 / 13) / 12).toFixed(5));
}
if (require.main === module) principal();
module.exports = { principal };
