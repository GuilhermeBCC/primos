// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.primeiro-momento-gnp
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-10
// atualizado_em: 2026-12-10
// Pedido do Guilherme (2026-12-10): algoritmo de chute + avaliacao; qual o melhor chute em grafo aleatorio.
// Uso: node primeiro-momento-gnp.js  (sem argumentos). Lido em literatura-chute-inicial-2026-12-10.md.
// maior k com E[#k-cliques] = C(n,k) p^{C(k,2)} >= 1 (primeiro momento exato, em log)
const lg=x=>{let s=0;for(let i=2;i<=x;i++)s+=Math.log(i);return s};
for(const [n,p] of [[500,0.9],[1000,0.9],[2000,0.9],[1000,0.5],[4000,0.5]]){
 let k=1;while(true){const k1=k+1;const le=lg(n)-lg(k1)-lg(n-k1)+(k1*(k1-1)/2)*Math.log(p);if(le<0)break;k=k1;}
 console.log(`n=${n} p=${p} k_max(E>=1)=${k}`);}
