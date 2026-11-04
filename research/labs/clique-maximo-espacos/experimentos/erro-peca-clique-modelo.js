// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.erro-peca-clique-modelo
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-03
// atualizado_em: 2026-11-03
// Pergunta do Guilherme (2026-11-03): o erro de "maior peça que é clique" (maior-peca-clique.js) tem comportamento
// previsível? Parte 1: razões de crescimento e um modelo ingênuo por ω (um clique máximo, arestas independentes).
// dados copiados das saídas de maior-peca-clique.js (p=1/2)
const err={7:0.0871,8:0.1421,9:0.2523,10:0.4916,11:0.9163};
for(let n=8;n<=11;n++)console.log(`razao ${n}/${n-1} = ${(err[n]/err[n-1]).toFixed(3)}`);
const porOm={8:{3:[142458868,135646],4:[110940707,237027],5:[10151470,8820]},
 9:{3:[380425,204],4:[540161,2049],5:[73753,269]},
 10:{3:[241713,85],4:[625844,3548],5:[127021,1257],6:[4823,26]},
 11:{3:[135790,24],4:[656965,4832],5:[197190,4170],6:[9859,136]}};
// modelo [hipotese]: um clique máximo K de tamanho k; cada aresta de K "estraga" se algum vértice fora de K
// é vizinho das duas pontas (chance 1/4 por vértice, independente). Falha = todas as C(k,2) arestas estragadas.
const modelo=(n,k)=>Math.pow(1-Math.pow(3/4,n-k),k*(k-1)/2);
for(const n in porOm)for(const k in porOm[n]){const [t,e]=porOm[n][k];
 console.log(`n=${n} ω=${k}: medido=${(100*e/t).toFixed(3)}%  modelo=${(100*modelo(+n,+k)).toFixed(3)}%`);}
console.log("---");
// por clique máximo K: K "salva" se alguma aresta uv de K tem vizinhos comuns só dentro de K.
// pergunta: falha do grafo ≈ produto das falhas de cada clique máximo (cliques independentes)?
const pc=m=>{let c=0;while(m){m&=m-1;c++}return c};
function rng(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
for(const n of [8,9,10,11]){const r=rng(7+n),Q=200000;let falhas=0,somaPrev=0,cliques=0,cliquesFalham=0;const porM=new Map();
 for(let i=0;i<Q;i++){const adj=new Array(n).fill(0);for(let b=1;b<n;b++)for(let a=0;a<b;a++)if(r()<.5){adj[a]|=1<<b;adj[b]|=1<<a}
  const max=[];(function bk(R,P,X){if(!P&&!X){max.push(R);return}let Pv=P;while(Pv){const v=31-Math.clz32(Pv&-Pv);Pv&=Pv-1;bk(R|1<<v,P&adj[v],X&adj[v]);P&=~(1<<v);X|=1<<v}})(0,(1<<n)-1,0);
  const om=Math.max(...max.map(pc)),K=max.filter(m=>pc(m)===om);
  const salva=k=>{for(let b=0;b<n;b++)if(k>>b&1)for(let a=0;a<b;a++)if(k>>a&1){if(((adj[a]&adj[b])&~k)===0)return true}return false};
  const f=K.map(k=>!salva(k));const falha=f.every(x=>x);
  // chance de UM clique de tamanho om falhar, estimada abaixo; aqui guarda M
  const e=porM.get(K.length)||[0,0];e[0]++;if(falha)e[1]++;porM.set(K.length,e);
  cliques+=K.length;cliquesFalham+=f.filter(x=>x).length;if(falha)falhas++;}
 const q=cliquesFalham/cliques;
 let prev=0;for(const [M,[t]] of porM)prev+=t*Math.pow(q,M);
 console.log(`n=${n} | falha medida=${(100*falhas/Q).toFixed(3)}% | falha por clique max q=${(100*q).toFixed(2)}% | prev q^M=${(100*prev/Q).toFixed(3)}%`);
 console.log(`   por numero de cliques maximos M (grafos/falhas): ${[...porM].sort((a,b)=>a[0]-b[0]).slice(0,8).map(([M,[t,e]])=>`M${M}=${t}/${e}`).join(' ')}`);}
