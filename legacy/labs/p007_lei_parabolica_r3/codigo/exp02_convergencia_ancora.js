// P-007 R3 — exp02: a medição de C(θ) converge para a âncora exata quando bem-averaged?
// Estimador: média de ln_S(n)/sqrt(mn) sobre janela larga [0.5N, N], 20000 amostras (averaging pesado).
// Foco em θ=1/2 (única âncora exata: C=1/2+η(1/2)=1.1048986) + extrapolação vs 1/ln(mN).

'use strict';
const ZETA_HALF=-1.4603545088095868;
const ANCHOR=0.5+(1-Math.SQRT2)*ZETA_HALF;
function sieve(L){const s=new Uint8Array(L+1),p=[];for(let i=2;i<=L;i++){if(!s[i]){p.push(i);for(let j=i*i;j<=L;j+=i)s[j]=1;}}return p;}
function vfac(N,p){let r=0;while(N>0){N=Math.floor(N/p);r+=N;}return r;}
function vbin(M,R,p){return vfac(M,p)-vfac(R,p)-vfac(M-R,p);}
const PRIMES=sieve(6000);
function ratio(m,r,n){const M=m*n,bnd=Math.sqrt(M);let s=0;for(const p of PRIMES){if(p>bnd)break;s+=vbin(M,r*n,p)*Math.log(p);}return s/Math.sqrt(M);}
function meanRatio(m,r,N,SAMP=20000){const n0=Math.max(2,(N>>1)),step=Math.max(1,Math.floor((N-n0)/SAMP));let acc=0,c=0;for(let n=n0;n<=N;n+=step){acc+=ratio(m,r,n);c++;}return acc/c;}
function fit(xs,ys){let n=xs.length,sx=0,sy=0,sxx=0,sxy=0;for(let i=0;i<n;i++){sx+=xs[i];sy+=ys[i];sxx+=xs[i]*xs[i];sxy+=xs[i]*ys[i];}const a=(n*sxy-sx*sy)/(n*sxx-sx*sx);return{Cinf:(sy-a*sx)/n,a};}

const scales=[10000,30000,100000,300000,1000000,3000000];
console.log('Âncora C(1/2) =',ANCHOR.toFixed(7),'\n');
console.log('  N          C(1/2, N) [média janela]   erro% vs âncora');
const ys=[],xs=[];
for(const N of scales){const v=meanRatio(2,1,N);ys.push(v);xs.push(1/Math.log(2*N));console.log('  '+String(N).padStart(9)+'      '+v.toFixed(5)+'                  '+(Math.abs(v-ANCHOR)/ANCHOR*100).toFixed(2)+'%');}
const {Cinf,a}=fit(xs,ys),err=Math.abs(Cinf-ANCHOR)/ANCHOR*100;
console.log('\n  C∞ extrapolado (vs 1/ln mN):',Cinf.toFixed(5),'| erro',err.toFixed(2)+'% | a='+a.toFixed(3));
// só as 3 maiores escalas (regime assintótico mais limpo)
const {Cinf:C3,a:a3}=fit(xs.slice(-3),ys.slice(-3)),e3=Math.abs(C3-ANCHOR)/ANCHOR*100;
console.log('  C∞ (só 3 maiores escalas):  ',C3.toFixed(5),'| erro',e3.toFixed(2)+'% | a='+a3.toFixed(3));
console.log('\n  Interpretação: se C(1/2,N)->âncora monotonicamente e o extrap. bate <0.5%,');
console.log('  a medição é sã e a extrapolação ancorada é a receita para R3.');
