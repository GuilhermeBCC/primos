// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.remocao-conferencia
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-05
// atualizado_em: 2026-11-05
// Ideia do Guilherme (2026-11-05): remover aresta no grafo. Confere por forca bruta (n=2..6) que ha n(n-1)/2 pares,
// 2^pares grafos, e que os k-cliques perdidos ao remover uv sao os (k-2)-cliques em N(u)∩N(v). Uso: node remocao-conferencia.js
// confere: (a) pares = n(n-1)/2, grafos = 2^pares; (b) k-cliques perdidos ao remover uv = (k-2)-cliques em N(u)∩N(v)
function cliques(n,adj,k,cand){let c=0;const rec=(s,start,size)=>{if(size===k){c++;return}for(let i=start;i<s.length;i++){if(s.slice(0,0).length===0){} }};
 const arr=cand;const go=(chosen,idx)=>{if(chosen.length===k){c++;return}for(let i=idx;i<arr.length;i++){const v=arr[i];if(chosen.every(w=>adj[v][w]))go([...chosen,v],i+1)}};go([],0);return c}
let falhas=0,testes=0;
for(let n=2;n<=6;n++){const pares=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pares.push([i,j]);
 let grafos=0;
 for(let m=0;m<(1<<pares.length);m++){grafos++;const adj=Array.from({length:n},()=>Array(n).fill(false));
  pares.forEach(([a,b],t)=>{if(m>>t&1)adj[a][b]=adj[b][a]=true});
  const todos=[...Array(n).keys()];
  pares.forEach(([u,v],t)=>{if(!(m>>t&1))return;
   for(let k=2;k<=n;k++){const antes=cliques(n,adj,k,todos);adj[u][v]=adj[v][u]=false;const depois=cliques(n,adj,k,todos);adj[u][v]=adj[v][u]=true;
    const comum=todos.filter(w=>adj[u][w]&&adj[v][w]);const prev=cliques(n,adj,k-2,comum);testes++;if(antes-depois!==prev)falhas++}})}
 console.log(`n=${n} pares=${pares.length} n(n-1)/2=${n*(n-1)/2} grafos=${grafos} 2^pares=${2**pares.length}`)}
console.log(`formula clique: testes=${testes} falhas=${falhas}`)
