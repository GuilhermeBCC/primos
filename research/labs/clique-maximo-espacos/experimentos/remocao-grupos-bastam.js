// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.remocao-grupos-bastam
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-05
// atualizado_em: 2026-11-05
// Hipotese (2026-11-05): os grupos de vertices (orbitas por simetria) + os * bastam para prever os * do passo
// seguinte? Exaustivo. Uso: node remocao-grupos-bastam.js N   (N = 5, 6)
// Os grupos de vertices (orbitas por simetria) + os * bastam para prever os * do passo seguinte?
// Exaustivo sobre todo H (arestas removidas) em n vertices e toda aresta nova.
const n=+process.argv[2]||6;const P=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)P.push([i,j]);const NE=P.length;
const idx=new Map();P.forEach(([a,b],e)=>idx.set(a*n+b,e));const eid=(a,b)=>idx.get(a<b?a*n+b:b*n+a);
const perms=[];(function p(a,r){if(!r.length){perms.push(a);return}r.forEach((x,i)=>p([...a,x],[...r.slice(0,i),...r.slice(i+1)]))})([],[...Array(n).keys()]);
const pm=perms.map(p=>P.map(([a,b])=>eid(p[a],p[b])));
const pc=m=>{let c=0;while(m){c+=m&1;m>>=1}return c};
const tau=new Int8Array(1<<NE),Z=new Int32Array(1<<NE);
for(let h=0;h<(1<<NE);h++){let t=99,z=0;for(let m=0;m<(1<<n);m++){let ok=true;for(let e=0;e<NE&&ok;e++)if(h>>e&1&&!(m>>P[e][0]&1)&&!(m>>P[e][1]&1))ok=false;if(!ok)continue;const c=pc(m);if(c<t){t=c;z=0}if(c===t)z|=m}tau[h]=t;Z[h]=z}
const L='ABCDEFG',es=h=>P.filter((_,e)=>h>>e&1).map(([a,b])=>L[a]+L[b]).join(',')||'-',vs=m=>[...Array(n).keys()].filter(i=>m>>i&1).map(i=>L[i]).join('')||'-';
function grupos(h){const aut=[];for(let q=0;q<perms.length;q++){let ok=true;for(let e=0;e<NE&&ok;e++)if(h>>e&1&&!(h>>pm[q][e]&1))ok=false;if(ok)aut.push(perms[q])}
 const rep=new Array(n);for(let x=0;x<n;x++){let r=x;for(const p of aut)if(p[x]<r)r=p[x];rep[x]=r}return rep}
const G=new Array(1<<NE);for(let h=0;h<(1<<NE);h++)G[h]=grupos(h);
// chave 1: grupos + * + aresta. chave 2: chave 1 + quantas arestas removidas ha entre cada par de grupos (e dentro de cada grupo)
function quoc(h){const g=G[h],c=new Map();for(let e=0;e<NE;e++)if(h>>e&1){const[a,b]=P[e];const k=Math.min(g[a],g[b])+'-'+Math.max(g[a],g[b]);c.set(k,(c.get(k)||0)+1)}return[...c].sort().join(';')}
for(const nivel of [1,2]){const mp=new Map();let tot=0,conf=0,ex=null;const grafosPorChave=new Map();
 for(let h=0;h<(1<<NE);h++){const base=G[h].join('')+'|'+Z[h]+(nivel===2?'|'+quoc(h):'');if(!grafosPorChave.has(base))grafosPorChave.set(base,0);grafosPorChave.set(base,grafosPorChave.get(base)+1);
  for(let e=0;e<NE;e++){if(h>>e&1)continue;const h2=h|1<<e;tot++;const k=base+'|'+e;
   if(mp.has(k)){const o=mp.get(k);if(o.z!==Z[h2]){conf++;if(!ex)ex=`aresta nova ${L[P[e][0]]+L[P[e][1]]}: H=${o.h} da *=${vs(o.z)}; H=${es(h)} da *=${vs(Z[h2])}`}}else mp.set(k,{z:Z[h2],h:es(h)})}}
 const vals=[...grafosPorChave.values()];const um=vals.filter(x=>x===1).length;
 console.log(`n=${n} chave ${nivel===1?'grupos + *':'grupos + * + contagem de arestas removidas entre grupos'}: casos=${tot} conflitos=${conf} | chaves=${vals.length} para ${1<<NE} grafos, chaves que apontam 1 grafo so=${um} | ex: ${ex}`)}
