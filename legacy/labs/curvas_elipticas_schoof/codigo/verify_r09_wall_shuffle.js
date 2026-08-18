// Verificação do MURO R-09 (P-009 Claim 2) — controle de shuffle (§27).
// Estimador da P-009: S(X)=Σ_{p<=X} a_p/√p ; θ = expoente de |S(X)|~X^θ (deveria ser 1/2 sob GRH).
// TESTE: se embaralhar os a_p (mesma marginal, ordem/zeros destruídos) der o MESMO θ,
//        então θ mede a variância TRIVIAL O(X/lnX), não o sinal dos zeros → muro confirmado.

'use strict';
function sieve(L){const s=new Uint8Array(L+1),p=[];for(let i=2;i<=L;i++){if(!s[i]){p.push(i);for(let j=i*i;j<=L;j+=i)s[j]=1;}}return p;}
function legendre(a,p){a=((a%p)+p)%p;if(!a)return 0;let r=1,e=(p-1)>>1,b=a;while(e){if(e&1)r=r*b%p;b=b*b%p;e>>=1;}return r===1?1:-1;}
function ap_curve(p){ // a_p de y^2=x^3+7 por contagem de pontos (Legendre)
  let N=1; for(let x=0;x<p;x++) N+=1+legendre((x*x%p*x+7)%p,p);
  return p+1-N;
}
// expoente θ: regressão de log|S| vs log X sobre amostras log-espaçadas
function thetaOf(seq, primes){ // seq: array a_p alinhado com primes
  let S=0; const xs=[],ys=[];
  const Xmax=primes[primes.length-1]; let nextLog=Math.log(500), dLog=(Math.log(Xmax)-Math.log(500))/250;
  for(let i=0;i<primes.length;i++){
    S+=seq[i]/Math.sqrt(primes[i]);
    if(Math.log(primes[i])>=nextLog){ if(Math.abs(S)>1e-9){xs.push(Math.log(primes[i]));ys.push(Math.log(Math.abs(S)));} nextLog+=dLog; }
  }
  let n=xs.length,sx=0,sy=0,sxx=0,sxy=0;
  for(let i=0;i<n;i++){sx+=xs[i];sy+=ys[i];sxx+=xs[i]*xs[i];sxy+=xs[i]*ys[i];}
  return (n*sxy-sx*sy)/(n*sxx-sx*sx);
}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

const XMAX=20000;
const primesAll=sieve(XMAX).filter(p=>p!==2&&p!==3&&p!==7); // boa redução
console.log('Curva y²=x³+7 (secp256k1, CM d=-3). Primos (boa redução) ≤',XMAX,':',primesAll.length);
const ap=primesAll.map(ap_curve);
// sanity: inertes a_p=0
const inertZero=primesAll.filter((p,i)=>p%3===2&&ap[i]===0).length, inertTot=primesAll.filter(p=>p%3===2).length;
console.log('  sanity CM: inertes a_p=0 em',inertZero+'/'+inertTot);

const thReal=thetaOf(ap,primesAll);
const K=30, thShuf=[];
for(let k=0;k<K;k++) thShuf.push(thetaOf(shuffle(ap),primesAll));
const mean=thShuf.reduce((a,b)=>a+b,0)/K, sd=Math.sqrt(thShuf.reduce((a,b)=>a+(b-mean)**2,0)/K);
const lo=Math.min(...thShuf), hi=Math.max(...thShuf);

console.log('\n  θ (REAL, a_p ordenados)  =', thReal.toFixed(4));
console.log('  θ (SHUFFLE, '+K+' realizações) = '+mean.toFixed(4)+' ± '+sd.toFixed(4)+'  range ['+lo.toFixed(4)+', '+hi.toFixed(4)+']');
const inside = thReal>=lo-sd && thReal<=hi+sd;
console.log('\n  θ_real está dentro da distribuição do shuffle?', inside?'SIM':'NÃO');
console.log('  VEREDITO:', inside
  ? 'MURO R-09 CONFIRMADO ✅ — o embaralhamento (que destrói a ordem/zeros) dá o MESMO θ.\n            Logo θ mede a variância TRIVIAL da marginal, não o sinal GRH. C-076 não distingue\n            L(E,s) real de ruído sem estrutura. É resultado negativo CITÁVEL, não suspeita.'
  : 'INESPERADO — θ_real difere do shuffle; a ordem carrega sinal. Revisar (não é R-09).');
console.log('\n  (Sob modelo trivial iid: |S(X)|~√(X/lnX)=X^{1/2}/√lnX → θ≈0.5 puxado p/ baixo pelo log,');
console.log('   consistente com o 0.41–0.44 da P-009 — que é a assinatura da variância trivial.)');
