// Paper 10 §4 — TESTE ESPECTRAL do resíduo da margem de Nicolas.
//
// A margem X_n ~ 2e^γ/√(lnN) (lei suave, determinística). O RESÍDUO em torno dela deve conter as
// flutuações de primos: θ(x)-x = -Σ_ρ x^ρ/ρ (fórmula explícita) → oscilações de frequência γ em u=ln x.
// TESTE: o espectro de potência do resíduo (em u=ln x) tem picos nas frequências dos ZEROS γ?
//   Se sim → o termômetro é um teste espectral genuíno (a margem "é" os zeros). Conecta a §4 ao C-042.
// CUIDADO §27/R-10: detrend pode criar picos. Discriminador = os picos caem nos γ REAIS, não em freq. aleatórias.

'use strict';
const G=0.5772156649015328606, EG=Math.exp(G);
// primeiros zeros não triviais de ζ (parte imaginária γ)
const ZEROS=[14.134725,21.022040,25.010858,30.424876,32.935062,37.586178,40.918719,43.327073,48.005151,49.773832];

function sieve(L){const s=new Uint8Array(L+1),p=[];for(let i=2;i<=L;i++){if(!s[i]){p.push(i);for(let j=i*i;j<=L;j+=i)s[j]=1;}}return p;}

const X=2e7;
console.time('sieve'); const P=sieve(X); console.timeEnd('sieve');
// c(u) = margem·√(lnN)/e^γ  (→2), em u=ln(p)
const U=[], C=[]; let ratio=1,lnN=0,comp=0;
for(let k=0;k<P.length;k++){const p=P[k];ratio*=p/(p-1);const y=Math.log(p)-comp,t=lnN+y;comp=(t-lnN)-y;lnN=t;
  if(lnN<=Math.E)continue; const margin=ratio-EG*Math.log(lnN); U.push(Math.log(p)); C.push(margin*Math.sqrt(lnN)/EG);}
const u0=U[0], u1=U[U.length-1];
console.log('pontos:',U.length.toLocaleString(),' u∈['+u0.toFixed(2)+','+u1.toFixed(2)+']  (range '+(u1-u0).toFixed(1)+')');

// reamostra em grade uniforme de u (interp linear) — necessário p/ espectro limpo
const NG=131072, Cg=new Float64Array(NG), Ug=new Float64Array(NG), du=(u1-u0)/(NG-1);
{let j=0; for(let i=0;i<NG;i++){const u=u0+i*du; while(j<U.length-2 && U[j+1]<u)j++; const w=(u-U[j])/(U[j+1]-U[j]+1e-30); Ug[i]=u; Cg[i]=C[j]+w*(C[j+1]-C[j]);}}

// detrend: high-pass por média móvel larga em u (janela Wu — remove tendência lenta, mantém oscilações de período < Wu)
function highpass(arr,Wu){const w=Math.max(3,Math.round(Wu/du))|1, h=w>>1, n=arr.length, out=new Float64Array(n);
  let s=0; for(let i=0;i<Math.min(w,n);i++)s+=arr[i]; // média móvel simples
  const ma=new Float64Array(n);
  let acc=0; const pref=new Float64Array(n+1); for(let i=0;i<n;i++)pref[i+1]=pref[i]+arr[i];
  for(let i=0;i<n;i++){const a=Math.max(0,i-h),b=Math.min(n,i+h+1); ma[i]=(pref[b]-pref[a])/(b-a);}
  for(let i=0;i<n;i++)out[i]=arr[i]-ma[i]; return out;}
const O=highpass(Cg,2.0); // janela 2.0 em u (γ₁ tem período 2π/14≈0.45)

// potência DFT numa frequência f: |Σ O e^{-i f u}|² / N
function power(f){let re=0,im=0; for(let i=0;i<NG;i++){const ph=f*Ug[i]; re+=O[i]*Math.cos(ph); im-=O[i]*Math.sin(ph);} return (re*re+im*im)/NG;}

// espectro num grid + background (mediana)
const grid=[]; for(let f=8;f<=52;f+=0.15)grid.push([f,power(f)]);
const bg=[...grid.map(g=>g[1])].sort((a,b)=>a-b)[Math.floor(grid.length/2)]; // mediana = ruído de fundo

console.log('\n  Potência nos ZEROS de ζ vs background (mediana do grid):');
console.log('  zero γ      P(γ)/background');
let hits=0; for(const g of ZEROS){const p=power(g); const r=p/bg; if(r>3)hits++; console.log('  γ='+g.toFixed(3).padStart(8)+'    '+r.toFixed(1)+(r>3?'  ◄ pico':''));}
// pico local mais forte do grid e se coincide com um zero
const peaks=grid.filter(([f,p])=>p/bg>3).sort((a,b)=>b[1]-a[1]).slice(0,6);
console.log('\n  6 maiores picos do espectro (f, P/bg):');
for(const [f,p] of peaks){const near=ZEROS.reduce((a,z)=>Math.abs(z-f)<Math.abs(a-f)?z:a,999); console.log('  f='+f.toFixed(2).padStart(7)+'   P/bg='+(p/bg).toFixed(1).padStart(6)+'   zero mais próximo γ='+near.toFixed(2)+' (Δ='+Math.abs(near-f).toFixed(2)+')');}

console.log('\n  VEREDITO:', hits>=2
  ? '✅ ≥2 zeros aparecem como picos → resíduo carrega as frequências dos zeros (teste espectral).'
  : (hits===1?'⚠️ 1 zero como pico — sinal fraco/ambíguo nesta escala.'
             :'❌ nenhum zero se destaca — inconclusivo (escala/detrend). Reportar honestamente.'));

// === CONTROLE §27: embaralhar O(u) destrói a estrutura sequencial. Se os picos nos zeros
//     forem reais (não artefato do detrend), eles DEVEM sumir no embaralhado. ===
const Osh=Float64Array.from(O); for(let i=Osh.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));const t=Osh[i];Osh[i]=Osh[j];Osh[j]=t;}
function powerArr(arr,f){let re=0,im=0;for(let i=0;i<NG;i++){const ph=f*Ug[i];re+=arr[i]*Math.cos(ph);im-=arr[i]*Math.sin(ph);}return(re*re+im*im)/NG;}
const bgSh=[...grid.map(g=>powerArr(Osh,g[0]))].sort((a,b)=>a-b)[Math.floor(grid.length/2)];
console.log('\n  CONTROLE (resíduo EMBARALHADO) — P(γ)/bg deve cair para ~1:');
for(const g of [14.134725,21.022040,25.010858]){console.log('  γ='+g.toFixed(3)+'    real '+(power(g)/bg).toFixed(1)+'×  →  embaralhado '+(powerArr(Osh,g)/bgSh).toFixed(1)+'×');}
console.log('\n  Se o embaralhado achata os picos, o sinal nos zeros é REAL (não artefato de detrend).');
