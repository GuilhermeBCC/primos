// P-007 R3 — Passo 1: extrapolação assintótica ANCORADA da constante de ruído C(θ).
//
// C(θ): ln(parte lisa de C(mn,rn)) ~ C(θ)·sqrt(mn), θ=r/m, somando v_p·ln p sobre p<=sqrt(mn).
// Estimador robusto: SLOPE de regressão local de ln_S vs sqrt(mn) numa janela ALTA [0.5N, N]
//   (invariante a offset constante; mede a inclinação assintótica local).
// Extrapolação: slope_local(N) = C∞ + a/ln(mN)  ->  regressão vs 1/ln(mN).
// Âncora exata (θ=1/2): C = 1/2 + η(1/2) = 1.1048986.
// CRITÉRIO: C∞(1/2) extrapolado bate a âncora com erro < 0.5%.

'use strict';
const ZETA_HALF = -1.4603545088095868;
const ANCHOR = 0.5 + (1 - Math.SQRT2) * ZETA_HALF;      // 1.1048986...

function sieve(L){const s=new Uint8Array(L+1),p=[];for(let i=2;i<=L;i++){if(!s[i]){p.push(i);for(let j=i*i;j<=L;j+=i)s[j]=1;}}return p;}
function vfac(N,p){let r=0;while(N>0){N=Math.floor(N/p);r+=N;}return r;}
function vbin(M,R,p){return vfac(M,p)-vfac(R,p)-vfac(M-R,p);}
const PRIMES=sieve(6000);

function lnSmooth(m,r,n){ // ln(parte lisa) = sum_{p<=sqrt(mn)} v_p·ln p
  const M=m*n,R=r*n,bnd=Math.sqrt(M); let s=0;
  for(const p of PRIMES){ if(p>bnd) break; s+=vbin(M,R,p)*Math.log(p); }
  return s;
}
// slope de regressão de y=ln_S contra x=sqrt(mn) na janela [n0, N], ~POINTS amostras
function localSlope(m,r,N,POINTS=800){
  const n0=Math.max(2,Math.floor(0.5*N)), step=Math.max(1,Math.floor((N-n0)/POINTS));
  let sx=0,sy=0,sxx=0,sxy=0,c=0;
  for(let n=n0;n<=N;n+=step){ const x=Math.sqrt(m*n), y=lnSmooth(m,r,n); sx+=x;sy+=y;sxx+=x*x;sxy+=x*y;c++; }
  return (c*sxy-sx*sy)/(c*sxx-sx*sx);
}
function fit(xs,ys){let n=xs.length,sx=0,sy=0,sxx=0,sxy=0;for(let i=0;i<n;i++){sx+=xs[i];sy+=ys[i];sxx+=xs[i]*xs[i];sxy+=xs[i]*ys[i];}const a=(n*sxy-sx*sy)/(n*sxx-sx*sx);return{Cinf:(sy-a*sx)/n,a};}

const scales=[3000,10000,30000,100000,300000,1000000];
const cases=[
  {th:'1/2',m:2,r:1},{th:'1/3',m:3,r:1},{th:'1/4',m:4,r:1},
  {th:'1/5',m:5,r:1},{th:'2/5 [r>1 OUT-OF-SAMPLE]',m:5,r:2},{th:'3/7 [r>1 OUT-OF-SAMPLE]',m:7,r:3},
];

console.log('Âncora exata C(1/2) = 1/2 + η(1/2) =',ANCHOR.toFixed(7),'\n');
console.log('θ'.padEnd(26)+scales.map(s=>('n='+(s>=1e6?'1e6':(s/1e3)+'k'))).map(x=>x.padStart(9)).join('')+'   C∞(extrap)');
const results={};
for(const c of cases){
  const ys=scales.map(N=>localSlope(c.m,c.r,N));
  const xs=scales.map(N=>1/Math.log(c.m*N));
  const {Cinf}=fit(xs,ys); results[c.th]=Cinf;
  console.log(c.th.padEnd(26)+ys.map(v=>v.toFixed(4).padStart(9)).join('')+'    '+Cinf.toFixed(5));
}
{
  const ys=scales.map(N=>localSlope(2,1,N)), xs=scales.map(N=>1/Math.log(2*N));
  const {Cinf,a}=fit(xs,ys), err=Math.abs(Cinf-ANCHOR)/ANCHOR*100;
  console.log('\n--- Validação da âncora (θ=1/2) ---');
  console.log('  slope local n=1e6:',ys[ys.length-1].toFixed(5));
  console.log('  C∞ extrapolado:   ',Cinf.toFixed(5),'| âncora',ANCHOR.toFixed(5),'| erro '+err.toFixed(2)+'% | a='+a.toFixed(3));
  console.log('  CRITÉRIO (<0.5%):',err<0.5?'PASSOU ✅':'FALHOU ❌');
}
// Passo 2 (exploração de forma fechada): comparar C∞(θ) medido com candidatos
console.log('\n--- Passo 2: forma fechada? C∞(θ) medido vs candidatos ---');
const eta=s=>{ // η(s) por soma alternada acelerada (só p/ s=1/2 aqui via valor conhecido)
  return (1-Math.pow(2,1-s))* (s===0.5? ZETA_HALF : NaN);
};
console.log('  θ       C∞(medido)   1/2+η(1/2)·g(θ)?   (g=1 em θ=1/2)');
for(const th of ['1/2','1/3','1/4','1/5']){
  const [a,b]=th.split('/').map(Number), theta=a/b; // th='1/2' -> a=1,b=2
  const g = results[th]!==undefined ? (results[th]-0.5)/(ANCHOR-0.5) : NaN; // razão sobre a parte η
  console.log('  '+th+'     '+(results[th]||NaN).toFixed(5)+'      g='+g.toFixed(4));
}
