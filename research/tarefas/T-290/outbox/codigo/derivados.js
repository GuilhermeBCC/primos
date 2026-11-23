// research-meta
// id: COD-T-290-DERIVADOS
// tipo_documento: investigacao.codigo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientista-t290)
// criado_em: 2026-11-23
// Recalcula, a partir de tabelas/*.saida.txt, os numeros derivados citados em resultado.md (razoes rms/nulo, max/rms, razoes do diagnostico, comparacao com o nulo simulado, expoentes).
function principal() {
const fs = require('fs'); const d = __dirname + '/../tabelas/';
const A = fs.readFileSync(d + 'h1star-pontual.saida.txt', 'utf8').split('\n');
const linhas = A.filter(l => /^\d(\.\d+)?e\+\d+\t\d+\t/.test(l)).map(l => l.split('\t'));
console.log('TABELA A: X, rms/nulo (col 7 da saida), max/rms');
for (const t of linhas) console.log(t[0], t[6], (Number(t[4]) / Number(t[3])).toFixed(2));
const r = linhas.map(t => Number(t[6])); console.log('rms/nulo min..max', Math.min(...r), Math.max(...r));
const mr = linhas.map(t => Number(t[4]) / Number(t[3])); console.log('max/rms min..max', Math.min(...mr).toFixed(2), Math.max(...mr).toFixed(2));
const rms14 = 3.450e-4, mu = 3.543e-4, sd = 4.49e-5; console.log('rms(1e14) vs nulo simulado: dif relativa ' + (100 * (rms14 - mu) / mu).toFixed(2) + ' %, em dp: ' + ((rms14 - mu) / sd).toFixed(2));
const D = fs.readFileSync(d + 'h1star-adversarial-diagnostico.saida.txt', 'utf8').split('\n').filter(l => /^1e\+1\d\t/.test(l)).map(l => l.split('\t'));
console.log('DIAGNOSTICO: X K rms(cL)/rms(aleat) media');
for (const t of D) console.log(t[0], t[1], (Number(t[4]) / Number(t[6])).toFixed(3), t[8]);
const dd = D.map(t => Number(t[4]) / Number(t[6])); console.log('razao min..max', Math.min(...dd).toFixed(3), Math.max(...dd).toFixed(3));
console.log('1/2-6/13 = ' + (0.5 - 6 / 13).toFixed(5) + ' ; 1/26 = ' + (1 / 26).toFixed(5));
let L = 1; const g = (a, b) => b ? g(b, a % b) : a; for (let k = 2; k <= 10; k++) L = L / g(L, k) * k;
console.log('L(10)=' + L + ' theta(10)/2/sqrt(1e10) = ' + (Math.log(L) / 2 / 1e5).toExponential(2) + ' (cota grosseira do vies CRT: (1/2) ln lcm / sqrt x, pois ln lcm(1..10) = theta-pronto)');
}
if (require.main === module) principal();
module.exports = { principal };
