// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.pascal-porcentagem-conferir-j3
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-29
// atualizado_em: 2026-11-29
// Uso: node pascal-porcentagem-conferir-j3.js
// Confere a formula exata do nivel j=3 (F8): C(m,3) - d(m-2) + s - tri, aresta por aresta, contra contagem direta.
function rng(a){return()=>{a|=0;a=(a+0x6d2b79f5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t))^t;return((t^(t>>>14))>>>0)/4294967296;};}
const C=(a,b)=>{if(b<0||a<0||b>a)return 0;let r=1;for(let i=0;i<b;i++)r=r*(a-i)/(i+1);return r;};
const rand=rng(7);let arestas=0,certas=0;
for(let g=0;g<300;g++){const n=12,p=[0.3,0.5,0.8][g%3];
 const A=Array.from({length:n},()=>Array(n).fill(false));
 for(let i=0;i<n;i++)for(let k=i+1;k<n;k++)if(rand()<p)A[i][k]=A[k][i]=true;
 for(let u=0;u<n;u++)for(let w=u+1;w<n;w++){if(!A[u][w])continue;arestas++;
  const N=[];for(let v=0;v<n;v++)if(v!==u&&v!==w&&A[u][v]&&A[w][v])N.push(v);
  const m=N.length;let d=0,tri=0,direto=0;const cnt=Array(n).fill(0);
  for(let i=0;i<m;i++)for(let k=i+1;k<m;k++)if(!A[N[i]][N[k]]){d++;cnt[N[i]]++;cnt[N[k]]++;}
  for(let i=0;i<m;i++)for(let k=i+1;k<m;k++)for(let l=k+1;l<m;l++){const a=N[i],b=N[k],c=N[l];
   const f=[A[a][b],A[a][c],A[b][c]];if(f.every(x=>x))direto++;if(f.every(x=>!x))tri++;}
  const s=cnt.reduce((x,c)=>x+c*(c-1)/2,0);
  if(C(m,3)-d*(m-2)+s-tri===direto)certas++;}}
console.log(`nivel j=3: formula certa em ${certas} de ${arestas} arestas`);
