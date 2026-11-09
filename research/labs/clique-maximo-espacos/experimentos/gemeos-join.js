// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.gemeos-join
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pedido do Guilherme (2026-11-09): quem são os gêmeos de um join? (polinomio-de-cliques-consolidado §6c, §6f; OP-972)
// Visão do complemento H: P(G) = I(H) (polinômio de independência); G é join ⟺ H desconexo. Gêmeo = H conexo com
// I(H) igual ao de algum H' desconexo.
//   G1  por n: H conexos; com I(H;-1)=0 (fator 1+x); gêmeos; gêmeos com parceiro K1 ∪ Y; I(-1)=0 SEM parceiro;
//       gêmeos sem parceiro K1 e os tipos (tamanhos das componentes) das uniões parceiras.
//   G2  lema da folha: H com folha w (N(w)={u}) e z ∉ N[u] com N(z) ⊆ N(u) ⇒ I(H) = (1+x)·I(Y), Y = H − w + aresta uz.
//       Confere a identidade em todo H conexo e conta quantos gêmeos K1∪Y ela explica.
// Uso: node gemeos-join.js <pasta das classes c<n>.bin> <NMAX> [geral]
//   "geral": troca a folha por "w vizinho de u com N(w) ⊆ N[u]" (generalização ingênua; a identidade deve FALHAR).
'use strict';
const fs=require("fs");const dir=process.argv[2],NMAX=+process.argv[3],GERAL=process.argv[4]==="geral";
const pc=m=>{let c=0;while(m){m&=m-1;c++}return c};
const ler=n=>{const b=fs.readFileSync(dir+'/c'+n+'.bin'),o=[];for(let i=0;i<b.length;i+=8)o.push(b.readBigUInt64LE(i));return o};
const adjDe=(n,mask)=>{const a=new Array(n).fill(0);for(let b=1;b<n;b++)for(let x=0;x<b;x++)if((mask>>BigInt(b*(b-1)/2+x))&1n){a[x]|=1<<b;a[b]|=1<<x}return a};
const conexo=(n,a)=>{let vis=1,fr=1;while(fr){let nx=0;for(let x=fr;x;x&=x-1)nx|=a[31-Math.clz32(x&-x)];nx&=~vis;vis|=nx;fr=nx}return vis===(1<<n)-1};
function indep(n,a){const N=1<<n,ok=new Uint8Array(N);ok[0]=1;const I=new Array(n+1).fill(0);I[0]=1;for(let S=1;S<N;S++){const i=31-Math.clz32(S),R=S^(1<<i);ok[S]=ok[R]&&!(a[i]&R)?1:0;if(ok[S])I[pc(S)]++}while(I.length>1&&!I[I.length-1])I.pop();return I}
const mul1=I=>{const r=new Array(I.length+1).fill(0);I.forEach((c,k)=>{r[k]+=c;r[k+1]+=c});return r};
function folha(n,h){for(let w=0;w<n;w++)for(let u=0;u<n;u++)if(GERAL?((h[w]>>u&1)&&(h[w]&~(h[u]|(1<<u)))===0):(h[w]===(1<<u))){const Nu=h[u]|(1<<u);
  for(let z=0;z<n;z++)if(!(Nu>>z&1)&&(h[z]&~h[u])===0){ // Y: remove w, acrescenta u–z, reindexa
    const keep=[...Array(n).keys()].filter(v=>v!==w),idx=new Map(keep.map((v,i)=>[v,i])),y=new Array(n-1).fill(0);
    for(const v of keep)for(const t of keep)if(h[v]>>t&1)y[idx.get(v)]|=1<<idx.get(t);
    y[idx.get(u)]|=1<<idx.get(z);y[idx.get(z)]|=1<<idx.get(u);return {w,u,z,y}}}return null}
function comps(n,a){let vis=0,cs=[];for(let s=0;s<n;s++)if(!(vis>>s&1)){let c=1<<s,f=[s];vis|=1<<s;while(f.length){const v=f.pop();let x=a[v]&~vis;while(x){const w=31-Math.clz32(x&-x);x&=x-1;vis|=1<<w;c|=1<<w;f.push(w)}}cs.push(pc(c))}return cs.sort((a,b)=>a-b)}
for(let n=2;n<=NMAX;n++){const cl=new Map(),hs=[];
 for(const mask of ler(n)){const g=adjDe(n,mask),all=(1<<n)-1,h=g.map((x,i)=>all&~x&~(1<<i)),I=indep(n,h),k=I.join(','),cs=comps(n,h);
  if(!cl.has(k))cl.set(k,[]);cl.get(k).push(cs);hs.push({h,k,cs,em1:I.reduce((s,c,j)=>s+(j%2?-c:c),0)})}
 let conexos=0,A=0,B=0,C=0,AnaoB=0,semK1=0,lema=0,falhaId=0,expl=0;const tipos=new Map();
 for(const x of hs){if(x.cs.length>1)continue;conexos++;if(x.em1===0)A++;
  const un=cl.get(x.k).filter(c=>c.length>1),temK1=un.some(c=>c[0]===1);
  const F=n>=3?folha(n,x.h):null;if(F){lema++;if(mul1(indep(n-1,F.y)).join(',')!==x.k)falhaId++}
  if(un.length){B++;if(temK1){C++;if(F)expl++}else{semK1++;for(const c of un){const t=c.join('+');tipos.set(t,(tipos.get(t)||0)+1)}}}else if(x.em1===0)AnaoB++}
 console.log(`G1 n=${n}: H conexos=${conexos} | I(-1)=0: ${A} | gêmeos: ${B} | com parceiro K1∪Y: ${C} | I(-1)=0 sem parceiro: ${AnaoB} | gêmeos sem K1: ${semK1} | tipos das uniões parceiras (contagem de pares): ${JSON.stringify([...tipos])}`);
 console.log(`G2 n=${n}: lema da folha se aplica a ${lema} H conexos, identidade falhou em ${falhaId}; explica ${expl} de ${C} gêmeos K1∪Y`)}
