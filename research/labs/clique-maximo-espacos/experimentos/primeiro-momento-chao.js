// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.primeiro-momento-chao
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-10
// atualizado_em: 2026-12-10
// Pedido do Guilherme (2026-12-10): algoritmo de chute + avaliacao; qual o melhor chute em grafo aleatorio.
// Uso: node primeiro-momento-chao.js  (sem argumentos). Lido em literatura-chute-inicial-2026-12-10.md.
// E[#k-cliques] em G(n,p) com p = densidade medida da instancia (fronteira.md: 0.9005, 0.9011, 0.9002)
const lg=x=>{let s=0;for(let i=2;i<=x;i++)s+=Math.log(i);return s};
for(const [nome,n,p,chao] of [["C500.9",500,0.9005,57],["C1000.9",1000,0.9011,68],["C2000.9",2000,0.9002,80]]){
 for(const k of [chao-1,chao,chao+1,chao+2]){const le=lg(n)-lg(k)-lg(n-k)+(k*(k-1)/2)*Math.log(p);
 console.log(`${nome} p=${p} k=${k} log10 E=${(le/Math.LN10).toFixed(2)}`);}}
