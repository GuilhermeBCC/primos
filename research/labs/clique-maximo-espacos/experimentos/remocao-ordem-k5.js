// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.remocao-ordem-k5
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Pergunta do Guilherme: gerando todas as remoções de arestas de K5, dá para saber a quantidade final de cliques
// só olhando a ordem de remoção pelos índices? Enumera os 1024 conjuntos, conta cliques (total, ω, maximais) e
// confere uma fórmula de inclusão-exclusão que usa só as arestas removidas.
const n=5, E=[]; for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
function stats(rem){ // rem = bitmask of removed edges
  const adj=Array(n).fill(0).map(()=>Array(n).fill(true));
  E.forEach(([a,b],k)=>{ if(rem>>k&1){adj[a][b]=adj[b][a]=false;} });
  let total=0, omega=0; const cl=[];
  for(let S=1;S<1<<n;S++){const v=[];for(let i=0;i<n;i++)if(S>>i&1)v.push(i);
    let ok=true;for(let x=0;x<v.length&&ok;x++)for(let y=x+1;y<v.length;y++)if(!adj[v[x]][v[y]]){ok=false;break;}
    if(ok){total++;omega=Math.max(omega,v.length);cl.push(S);}}
  const maxl=cl.filter(S=>!cl.some(T=>T!==S&&(T&S)===S)).length;
  return {total,omega,maxl};
}
// formula só com as arestas removidas: inclusão-exclusão
function formula(rem){ const R=[];E.forEach((e,k)=>{if(rem>>k&1)R.push(e)});
  let s=0; for(let F=0;F<1<<R.length;F++){let V=0,c=0;R.forEach((e,k)=>{if(F>>k&1){c++;V|=1<<e[0]|1<<e[1];}});
    let pv=0;for(let i=0;i<n;i++)if(V>>i&1)pv++; s+=(c%2?-1:1)*2**(n-pv);} return s-1; }
let ok=0; const byCount={};
for(let r=0;r<1024;r++){const s=stats(r); if(formula(r)===s.total)ok++;
  const c=r.toString(2).split('1').length-1; (byCount[c]??={om:new Set(),tot:new Set(),maxl:new Set()});
  byCount[c].om.add(s.omega);byCount[c].tot.add(s.total);byCount[c].maxl.add(s.maxl);}
console.log('conjuntos:',1024,' formula bate em',ok);
for(const c in byCount)console.log('removidas',c,'omega',[...byCount[c].om],'total',[...byCount[c].tot].sort((a,b)=>a-b).join(','),'maximais',[...byCount[c].maxl]);
// ordem: em toda permutação do mesmo conjunto o grafo final é igual
console.log('ex. 2 removidas: (0,1)+(0,2) ->',stats(0b11),' (0,1)+(2,3) ->',stats(1|1<<7));
// delta de cada passo depende da ordem?
function delta(seq){let m=0,out=[];let prev=stats(0).total;for(const k of seq){m|=1<<k;const t=stats(m).total;out.push(prev-t);prev=t;}return out;}
console.log('ordem [0,1,4]',delta([0,1,4]),' ordem [4,1,0]',delta([4,1,0]), ' finais', stats(1|2|16).total);
console.log('indices:',E.map((e,k)=>k+'=('+e.join(',')+')').join(' '));
