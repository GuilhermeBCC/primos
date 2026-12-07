// research-meta
// id: research.tarefas.T-320.outbox.codigo.resumir-cota
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-07
// T-320. Resume tabelas/cota-*.tsv (saida de reexecutar-cota.js): contagens, maximos das cotas, menores razoes margem/cota.
// Uso: node resumir-cota.js arquivo.tsv
'use strict';
function main() {
const fs = require('fs'); const NL = String.fromCharCode(10), TB = String.fromCharCode(9);
const L = fs.readFileSync(process.argv[2], 'utf8').trim().split(NL); const h = L[0].split(TB);
const R = L.slice(1).map(l => { const c = l.split(TB), o = {}; h.forEach((k, i) => o[k] = c[i]); return o; });
const num = k => R.map(r => +r[k]); const mx = a => a.reduce((x, y) => Math.max(x, y), -Infinity), mn = a => a.reduce((x, y) => Math.min(x, y), Infinity);
const quem = (k, f) => R.find(r => +r[k] === f(num(k))).chave;
console.log(`nos ${R.length} | m de ${mn(num('m'))} a ${mx(num('m'))} | certificado_theta true ${R.filter(r => r.certificado_theta === 'true').length} | cholesky_propria true ${R.filter(r => r.cholesky_propria === 'true').length} | M_estrutura_ok true ${R.filter(r => r.M_estrutura_ok === 'true').length} | hipotese (m+1)u<0,1 true ${R.filter(r => r.hipotese_m1u_pequeno === 'true').length}`);
console.log(`lambda e iteracoes iguais ao TSV: lambda ${R.filter(r => r.lambda_ritz === r.lambda_tsv).length} de ${R.length} | iteracoes ${R.filter(r => r.it === r.it_tsv).length} de ${R.length}`);
console.log(`cota a priori: maxima ${mx(num('cota_apriori')).toExponential(4)} (no ${quem('cota_apriori', mx)}) | cota a posteriori (normaInf F + erro de formacao): maxima ${mx(num('cota_aposteriori_normaInf_F')).toExponential(4)} (no ${quem('cota_aposteriori_normaInf_F', mx)})`);
console.log(`margem efetiva (a+1) - t: minima ${mn(num('margem_delta_efetiva')).toExponential(6)} | maxima ${mx(num('margem_delta_efetiva')).toExponential(6)}`);
console.log(`menor razao margem/cota a priori ${mn(num('razao_margem_apriori')).toExponential(3)} (no ${quem('razao_margem_apriori', mn)}) | menor razao margem/cota a posteriori ${mn(num('razao_margem_aposteriori')).toExponential(3)} (no ${quem('razao_margem_aposteriori', mn)})`);
console.log(`nos com lambdamax_menor_que (cota < margem nas duas, estrutura ok, Cholesky igual a de theta-escala) true: ${R.filter(r => r.lambdamax_menor_que === 'true').length} de ${R.length}`);
}
module.exports = { main };
if (require.main === module) main();
