// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.gemeos-pendente
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-09
// atualizado_em: 2026-11-09
// Pedido do Guilherme (2026-11-09): lema irmão do lema da folha para o fator (1+2x) (consolidado §6f, §6g; OP-972).
// Lema do pendente (lema provado no §6g): u vértice de H; X ⊆ N(u) é uma componente de H − u; Z é uma componente
// de H − N[u] com I(Z) = I(X). Y = H − X mais as arestas u–z (z ∈ Z). Então I(H) = I(X)·I(Y).
// Também o lema do caminho pendurado (§6g), fator (1+2x), contado junto no fator I=1,2.
// X = um vértice: lema da folha. X = uma aresta: "triângulo pendurado" em u, fator (1+2x).
//   G3  para todo H conexo até NMAX: procura (u, X, Z), monta Y, CONFERE a identidade, e conta, por fator f = I(X),
//       quantos gêmeos com parceiro de componente de polinômio f o lema explica.
// Uso: node gemeos-pendente.js <pasta das classes c<n>.bin> <NMAX>
'use strict';
const fs=require("fs");const dir=process.argv[2],NMAX=+process.argv[3];
const pc=m=>{let c=0;while(m){m&=m-1;c++}return c};
const ler=n=>{const b=fs.readFileSync(dir+'/c'+n+'.bin'),o=[];for(let i=0;i<b.length;i+=8)o.push(b.readBigUInt64LE(i));return o};
const adjDe=(n,mask)=>{const a=new Array(n).fill(0);for(let b=1;b<n;b++)for(let x=0;x<b;x++)if((mask>>BigInt(b*(b-1)/2+x))&1n){a[x]|=1<<b;a[b]|=1<<x}return a};
const conexo=(n,a)=>{let vis=1,fr=1;while(fr){let nx=0;for(let x=fr;x;x&=x-1)nx|=a[31-Math.clz32(x&-x)];nx&=~vis;vis|=nx;fr=nx}return vis===(1<<n)-1};
function indep(n,a){const N=1<<n,ok=new Uint8Array(N);ok[0]=1;const I=new Array(n+1).fill(0);I[0]=1;for(let S=1;S<N;S++){const i=31-Math.clz32(S),R=S^(1<<i);ok[S]=ok[R]&&!(a[i]&R)?1:0;if(ok[S])I[pc(S)]++}while(I.length>1&&!I[I.length-1])I.pop();return I}
const mulP=(a,b)=>{const r=new Array(a.length+b.length-1).fill(0);a.forEach((x,i)=>b.forEach((y,j)=>{r[i+j]+=x*y}));return r};
// componentes do subgrafo induzido por 'viva' (máscara)
function compsMask(a,viva){const cs=[];let rest=viva;while(rest){const s=31-Math.clz32(rest&-rest);let c=1<<s,fr=1<<s;while(fr){let nx=0;for(let x=fr;x;x&=x-1)nx|=a[31-Math.clz32(x&-x)];nx&=viva&~c;c|=nx;fr=nx}cs.push(c);rest&=~c}return cs}
function sub(a,S){const vs=[];for(let v=0;v<32;v++)if(S>>v&1)vs.push(v);const idx=new Map(vs.map((v,i)=>[v,i]));return {k:vs.length,adj:vs.map(v=>{let m=0;for(const t of vs)if(a[v]>>t&1)m|=1<<idx.get(t);return m})}}
const Ipoly=(a,S)=>{const s=sub(a,S);return indep(s.k,s.adj)};
// devolve todos os fatores f (como string) que o lema produz para H, conferindo a identidade
function pendente(n,h,Ih,falhas){const todos=(1<<n)-1,achados=new Set();
 for(let u=0;u<n;u++){const Nu=h[u]|(1<<u);const Xs=compsMask(h,todos&~(1<<u)).filter(X=>(X&~h[u])===0&&X!==(todos&~(1<<u)));if(!Xs.length)continue;
  const Zs=compsMask(h,todos&~Nu);
  for(const X of Xs){const fx=Ipoly(h,X).join(',');for(const Z of Zs){if(Ipoly(h,Z).join(',')!==fx)continue;
    const y=h.slice();for(let z=0;z<n;z++)if(Z>>z&1){y[u]|=1<<z;y[z]|=1<<u}
    const Iy=Ipoly(y,todos&~X);if(mulP(fx.split(',').map(Number),Iy).join(',')!==Ih)falhas.n++;achados.add(fx);break}}}
 return achados}
// Lema do caminho pendurado: caminho u–a–b com N(b)={a}, N(a)={u,b}; aresta c–d com c,d ∉ N[u] e
// N(c), N(d) ⊆ N(u) ∪ {c,d}. Y = H − a − b mais a aresta u–d. Então I(H) = (1+2x)·I(Y). Devolve true se achou.
function caminho(n,h,Ih,falhas){const todos=(1<<n)-1;
 for(let b=0;b<n;b++){if(pc(h[b])!==1)continue;const a=31-Math.clz32(h[b]);if(pc(h[a])!==2)continue;const u=31-Math.clz32(h[a]&~(1<<b));
  const Nu=h[u]|(1<<u),fora=todos&~Nu;
  for(let c=0;c<n;c++)if(fora>>c&1)for(let d=0;d<n;d++)if(d!==c&&(fora>>d&1)&&(h[c]>>d&1)&&(h[c]&~(h[u]|(1<<d)))===0&&(h[d]&~(h[u]|(1<<c)))===0){
   const y=h.slice();y[u]|=1<<d;y[d]|=1<<u;const Iy=Ipoly(y,todos&~(1<<a)&~(1<<b));if(mulP([1,2],Iy).join(',')!==Ih)falhas.n++;return true}}
 return false}
for(let n=2;n<=NMAX;n++){const cl=new Map(),hs=[];
 for(const mask of ler(n)){const g=adjDe(n,mask),all=(1<<n)-1,h=g.map((x,i)=>all&~x&~(1<<i)),I=indep(n,h),k=I.join(',');
  const cs=compsMask(h,all);if(!cl.has(k))cl.set(k,new Set());if(cs.length>1)for(const c of cs)cl.get(k).add(Ipoly(h,c).join(','));hs.push({h,k,cx:cs.length===1})}
 const falhas={n:0},falhasB={n:0},porF=new Map();let ambos=0,caminhoAplica=0,gemeos=0,explQualquer=0,aplica=0;
 for(const x of hs){if(!x.cx)continue;const fs_=cl.get(x.k);const ach=pendente(n,x.h,x.k,falhas);const pk2=ach.has("1,2");if(caminho(n,x.h,x.k,falhasB)){ach.add("1,2");caminhoAplica++;if(pk2)ambos++}if(ach.size)aplica++;
  if(!fs_.size)continue;gemeos++;if(ach.size)explQualquer++;
  for(const f of fs_){if(!porF.has(f))porF.set(f,[0,0]);porF.get(f)[0]++;if(ach.has(f))porF.get(f)[1]++}}
 const lin=[...porF].filter(([f,v])=>v[0]>0).sort((a,b)=>b[1][0]-a[1][0]).filter((e,i)=>i<6||e[1][1]>0).map(([f,v])=>`I=${f}: ${v[1]}/${v[0]}`).join(' ; ');
 console.log(`G3 n=${n}: lema se aplica a ${aplica} H conexos, identidade falhou ${falhas.n}x | caminho pendurado se aplica a ${caminhoAplica} (${ambos} também com triângulo pendurado), identidade falhou ${falhasB.n}x | gêmeos ${gemeos}, explicados por algum fator ${explQualquer} | por fator (explicados/gêmeos com esse fator no parceiro): ${lin}`)}
