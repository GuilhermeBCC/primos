// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.remocao-atualiza-marcaveis
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-05
// atualizado_em: 2026-11-05
// Pergunta (2026-11-05): os vertices * (uniao das coberturas minimas) se atualizam localmente ao remover
// mais uma aresta? Exaustivo sobre todo H e toda aresta nova. Uso: node remocao-atualiza-marcaveis.js N   (N = 5, 6)
// Testa se os vertices marcaveis (Z = uniao das coberturas minimas) se atualizam localmente ao remover mais uma aresta.
// Exaustivo: todo grafo H de arestas removidas em n vertices, toda aresta nova e fora de H.
const n=+process.argv[2]||6;const P=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)P.push([i,j]);const NE=P.length;
const pc=m=>{let c=0;while(m){c+=m&1;m>>=1}return c};
const tau=new Int8Array(1<<NE),Z=new Int32Array(1<<NE),F=new Array(1<<NE);
for(let h=0;h<(1<<NE);h++){let t=99,z=0,f=[];for(let m=0;m<(1<<n);m++){let ok=true;for(let e=0;e<NE&&ok;e++)if(h>>e&1&&!(m>>P[e][0]&1)&&!(m>>P[e][1]&1))ok=false;if(!ok)continue;const c=pc(m);if(c<t){t=c;z=0;f=[]}if(c===t){z|=m;f.push(m)}}tau[h]=t;Z[h]=z;F[h]=f}
let tot=0,cai=0,fica=0,errA=0,errB=0,errFam=0,exA=null,exB=null;const det=new Map();let naoDet=0,exDet=null;
const L='ABCDEFG',vs=m=>[...Array(n).keys()].filter(i=>m>>i&1).map(i=>L[i]).join('')||'-',es=h=>P.filter((_,e)=>h>>e&1).map(([a,b])=>L[a]+L[b]).join(',');
for(let h=0;h<(1<<NE);h++)for(let e=0;e<NE;e++){if(h>>e&1)continue;const h2=h|1<<e,[u,v]=P[e],uv=1<<u|1<<v;tot++;
 const drop=tau[h2]>tau[h];const toca=(Z[h]&uv)!==0;
 if(drop){cai++;const pred=Z[h]|uv;if(pred!==Z[h2]){errA++;if(!exA)exA=`H=${es(h)} +${L[u]+L[v]}: Z=${vs(Z[h])} previsto ${vs(pred)} real ${vs(Z[h2])}`}}
 else{fica++;const pred=Z[h];if(pred!==Z[h2]){errB++;if(!exB)exB=`H=${es(h)} +${L[u]+L[v]}: Z=${vs(Z[h])} previsto ${vs(pred)} real ${vs(Z[h2])}`}
  // com a familia inteira: Z' = uniao das coberturas minimas que tocam a aresta
  const pf=F[h].filter(c=>c&uv).reduce((a,c)=>a|c,0);if(pf!==Z[h2])errFam++}
 const k=`${Z[h]}|${tau[h]}|${e}`;if(det.has(k)){if(det.get(k).z!==Z[h2]){naoDet++;if(!exDet){const o=det.get(k);exDet=`mesmo Z=${vs(Z[h])} e mesma aresta ${L[u]+L[v]}: H=${o.h} da Z'=${vs(o.z)}; H=${es(h)} da Z'=${vs(Z[h2])}`}}}else det.set(k,{z:Z[h2],h:es(h)})}
console.log(`n=${n} | pares (H, aresta nova) testados=${tot} | w cai=${cai} | w fica=${fica}`);
console.log(`regra "cai": Z' = Z + as duas pontas      -> erra ${errA}/${cai}   ex: ${exA}`);
console.log(`regra "fica": Z' = Z (nada muda)          -> erra ${errB}/${fica}   ex: ${exB}`);
console.log(`regra "fica" com as coberturas guardadas  -> erra ${errFam}/${fica}`);
console.log(`Z' depende so de (Z, tamanho, aresta)?    -> casos em conflito: ${naoDet}   ex: ${exDet}`);
// Z' depende so da familia de coberturas minimas + aresta? (separado por cai/fica)
const d2=new Map();let conf={cai:0,fica:0},ex2=null;
for(let h=0;h<(1<<NE);h++)for(let e=0;e<NE;e++){if(h>>e&1)continue;const h2=h|1<<e;const k=F[h].join(',')+'|'+e;const drop=tau[h2]>tau[h]?'cai':'fica';
 if(d2.has(k)){const o=d2.get(k);if(o.z!==Z[h2]){conf[drop]++;if(!ex2&&drop==='cai')ex2=`coberturas minimas iguais (${F[h].map(vs).join(' ou ')}), aresta ${L[P[e][0]]+L[P[e][1]]}: H=${o.h} da Z'=${vs(o.z)}; H=${es(h)} da Z'=${vs(Z[h2])}`}}else d2.set(k,{z:Z[h2],h:es(h)})}
console.log(`Z' depende so de (coberturas minimas, aresta)? conflitos quando w cai=${conf.cai}, quando w fica=${conf.fica}   ex: ${ex2}`);
