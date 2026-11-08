// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.conferir-exemplo-k4-uw
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Conferencia independente (JS) de um exemplo impresso por propagacao-aresta-k4-uw.c.
// Uso: node conferir-exemplo-k4-uw.js n codigo   (codigo = g*4096 + u*256 + v*16 + w)
const n=+process.argv[2], code=BigInt(process.argv[3]);
const g=code/4096n, u=Number(code/256n%16n), v=Number(code/16n%16n), w=Number(code%16n);
const P=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)P.push([a,b]);
const adj=Array.from({length:n},()=>new Set());P.forEach(([a,b],i)=>{if((g>>BigInt(i))&1n){adj[a].add(b);adj[b].add(a);}});
const X=[...Array(n).keys()].filter(x=>x!==u&&x!==v&&x!==w&&adj[u].has(x)&&adj[v].has(x)&&adj[w].has(x));
const ed=[];for(let i=0;i<X.length;i++)for(let j=i+1;j<X.length;j++)if(adj[X[i]].has(X[j]))ed.push(X[i]+'-'+X[j]);
const L=(a,b)=>{const C=[...Array(n).keys()].filter(x=>x!==a&&x!==b&&adj[a].has(x)&&adj[b].has(x));const c=new Array(n+1).fill(0);
 for(let m=0;m<1<<C.length;m++){const S=C.filter((_,i)=>m>>i&1);if(S.every((x,i)=>S.every((y,j)=>i===j||adj[x].has(y))))c[S.length+2]++;}return c.slice(2).join('.');};
console.log(`remove {${u},${v}}, w=${w}: aresta uv? ${adj[u].has(v)} | x comuns aos 3 = [${X}] | arestas entre os x: [${ed}]`);
console.log(`  c_uv=${L(u,v)} c_uw=${L(u,w)} c_vw=${L(v,w)}`);
