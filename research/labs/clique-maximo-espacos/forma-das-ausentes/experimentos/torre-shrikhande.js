// research-meta
// id: research.labs.clique-maximo-espacos.forma-das-ausentes.experimentos.torre-shrikhande
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-10
// atualizado_em: 2026-11-10
// §6 de forma-das-ausentes-2026-11-10.md. Pedido do Guilherme: ver se claims fora do lab ajudam.
// Confere o caso de C-112 (REGISTRY legado): torre 4x4 e Shrikhande, ambos SRG(16,6,2,2). Imprime graus,
// traço de A^k (passeios fechados, k = 2..6), cliques por tamanho e omega.
// Uso: node torre-shrikhande.js
const V=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++)V.push([a,b]);
const S=[[1,0],[3,0],[0,1],[0,3],[1,1],[3,3]];
const shr=(x,y)=>S.some(([p,q])=>(x[0]+p)%4===y[0]&&(x[1]+q)%4===y[1]);
const rook=(x,y)=>(x[0]===y[0])!==(x[1]===y[1]);
function G(f){return V.map(x=>V.reduce((m,y,j)=>f(x,y)?m|(1<<j):m,0));}
function cliques(g){const c=Array(17).fill(0);(function r(i,k,cand){c[k]++;for(let v=i;v<16;v++)if(cand>>v&1)r(v+1,k+1,cand&g[v]);})(0,0,0xffff);while(!c[c.length-1])c.pop();return c;}
function tr(g,k){let M=g.map((m,i)=>V.map((_,j)=>m>>j&1));const A=M.map(r=>r.slice());let P=M;for(let t=1;t<k;t++)P=P.map(r=>A[0].map((_,j)=>r.reduce((s,x,l)=>s+x*A[l][j],0)));return P.reduce((s,r,i)=>s+r[i],0);}
for(const [n,f] of [['Shrikhande',shr],['torre 4x4',rook]]){const g=G(f);const graus=g.map(m=>m.toString(2).split('1').length-1);console.log(n,'| graus',[...new Set(graus)].join(','),'| tr(A^k) k=2..6:',[2,3,4,5,6].map(k=>tr(g,k)).join(' '),'| cliques por tamanho:',cliques(g).join(' '),'| omega',cliques(g).length-1);}
