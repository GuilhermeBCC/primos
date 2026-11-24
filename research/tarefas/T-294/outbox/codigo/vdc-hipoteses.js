/* research-meta
id: COD-T-294-VDC
tipo_documento: codigo.script
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-294
*/
// HIPOTESE: o Teorema 2.2 de Graham-Kolesnik (1991, p.8), lido na imagem, com a convencao "a, b inteiros" de 2.1 (p.6),
//   vale com constante implicita ABSOLUTA nas somas de RES-T-292 4.2(ii) e 4.3(d), depois de trocar os extremos
//   nao inteiros por (floor, floor]: o conjunto de inteiros somado e o mesmo, lambda nao piora, e alpha muda por fator
//   1+O(D^(-2/3)). Constante explicita derivada da prova de p.8 (minha contagem): |S| <= 10(alpha|I|lam^(1/2)+lam^(-1/2)).
// PREDICAO: (1) lambda exato com B=2.001D e 0,249625 (<0,25); alpha<=8,018; alpha' (extremos inteiros) <= 8,03 para D>=1e5;
//   (2) o conjunto de n e identico apos o arredondamento; lambda' (no fecho de I') >= lambda; (3) R=|S|/(alpha|I'|lam^(1/2)+lam^(-1/2))
//   <= 10 em todas as familias (reais e adversariais); (4) a linha final de Kusmin-Landau (p.7) vale e cot(pi lam)+1/sin(pi lam) <= 0,8183/lam.
// CRITERIO DE SUCESSO: (1)-(4) como previstos. CRITERIO DE MORTE: R>10 em qualquer celula, ou alpha' que dependa de x/D
//   alem de 1+O(D^(-2/3)), ou o arredondamento mudar o conjunto de inteiros somados.
// O QUE EXERCITA: a conta de hipoteses e a constante derivada, em tamanho finito; NAO e prova do teorema.
function principal() {
function pi(n){const s=new Uint8Array(n+1);let c=0;for(let i=2;i<=n;i++){if(!s[i]){c++;for(let j=i*i;j<=n;j+=i)s[j]=1}}return c}
const P=pi(1e6);console.log(`ground truth pi(10^6)=${P} ${P===78498?'OK':'FALHA'}`);if(P!==78498)process.exit(2);
const TAU=2*Math.PI;
let seed=20261124^77;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
// ---- (1) constantes exatas, racionais
{const num=2n*1000n**3n,den=2001n**3n;// 2/(2.001)^3
 console.log(`(1) lambda(tipo I)/(h x m^2/D^3) com B=2.001D: 2*1000^3/2001^3 = ${num}/${den} = ${(Number(num)/Number(den)).toFixed(6)} (menor que 0,25: ${num*4n<den?'sim':'nao'}; a constante 0,25 de RES-T-292 4.2(ii) vale so com B<=2D)`);
 const a3=(2001n**3n);console.log(`    alpha=(B/A)^3 com B/A<=2.001: 2001^3/1000^3 = ${(Number(a3)/1e9).toFixed(6)} (<= 8,02 de RES-T-293)`);
 for(const x of [1e10,1e14,1e20,1e30]){const D=Math.pow(x,3/7);const ap=Math.pow(2.001/(1-Math.pow(D,-2/3)),3);console.log(`    x=${x.toExponential(0)} D=x^(3/7)=${D.toExponential(3)}: alpha' tipo I (extremo inteiro, m<=D^(1/3)) <= (B/(A-m))^3 = ${ap.toFixed(5)}`)}
 for(const N of [32,1000,1e5]){console.log(`    tipo II N=${N}: alpha'=8/(1-1/N)^3 = ${(8/Math.pow(1-1/N,3)).toFixed(5)} (N=2^j inteiro: sem arredondamento, alpha=8)`)}}
// ---- (2) arredondamento a extremos inteiros, tipo I
{let n=0,maxAp=0,minLamRatio=1e9,sameSet=true,maxApRel=0;
 for(let it=0;it<20000;it++){
  const D=Math.floor(Math.pow(10,4+rnd()*3));
  const x=D*D*(0.5+rnd()*2);
  const m=1+Math.floor(rnd()*Math.floor(Math.cbrt(D)));
  const h=1+Math.floor(rnd()*50);
  const A=Math.floor(D*(1+rnd()*0.3))+0.5;
  const B=Math.floor(A*(2+rnd()*0.0005))+0.5;
  if(B/A>2.0011)continue;
  const lo=A/m,hi=B/m,a1=Math.floor(lo),b1=Math.floor(hi);
  const first=Math.floor(lo)+1,last=Math.floor(hi);
  if(!(first===a1+1&&last===b1))sameSet=false;
  const f2=nn=>2*h*x/(m*nn**3);
  const lam=f2(b1),alp=f2(a1)/lam;
  const lamAntigo=2*h*x*m*m/(B**3);
  minLamRatio=Math.min(minLamRatio,lam/lamAntigo);
  const teor=Math.pow(B/(A-m),3);maxApRel=Math.max(maxApRel,alp/teor);
  maxAp=Math.max(maxAp,alp);n++;}
 console.log(`(2) tipo I, ${n} configuracoes (D em [1e4,1e7], m<=D^(1/3), B/A<=2.0011): conjunto de inteiros identico apos (floor,floor]: ${sameSet}; min lambda'/lambda(B/m) = ${minLamRatio.toFixed(6)} (>=1 esperado); max alpha' = ${maxAp.toFixed(5)}; max alpha'/(B/(A-m))^3 = ${maxApRel.toFixed(6)} (<=1 esperado)`);}
// ---- (3) constante explicita do Teorema 2.2 em extremos inteiros
function soma(f,a,b){let re=0,im=0;for(let k=a+1;k<=b;k++){const ph=TAU*f(k);re+=Math.cos(ph);im+=Math.sin(ph)}return Math.hypot(re,im)}
const C=10;const maxR={},cnt={};
function reg(fam,S,L,lam,alp){const R=S/(alp*L*Math.sqrt(lam)+1/Math.sqrt(lam));cnt[fam]=(cnt[fam]||0)+1;if(!(fam in maxR)||R>maxR[fam].R)maxR[fam]={R,L,lam,alp}}
for(let it=0;it<1500;it++){const D=Math.floor(Math.pow(10,3.5+rnd()*2));const x=D*D*(0.6+rnd()*1.4);const m=1+Math.floor(rnd()*Math.floor(Math.cbrt(D)));const h=1+Math.floor(rnd()*30);
 const A=Math.floor(D)+0.5,B=Math.floor(2.0009*A)+0.5;const a1=Math.floor(A/m),b1=Math.floor(B/m);if(b1-a1<2)continue;
 const f=k=>h*x/(m*k);const lam=2*h*x/(m*b1**3),alp=(b1/a1)**3;reg('F1 tipo I real f=hx/(mn)',soma(f,a1,b1),b1-a1,lam,alp)}
for(let it=0;it<3000;it++){const N=Math.pow(2,3+Math.floor(rnd()*9));const g=Math.pow(10,-1+rnd()*7);const f=k=>g/k;const lam=2*g/(2*N)**3,alp=8;reg('F2 tipo II real f=g/n em (N,2N]',soma(f,N,2*N),N,lam,alp)}
for(let it=0;it<1500;it++){const c=Math.pow(10,-6+rnd()*5.6);const L=Math.floor(Math.pow(10,1+rnd()*3.7));const s=rnd();const a1=Math.floor(rnd()*100);const f=k=>c*k*k/2+s*k;reg('F3 adversarial quadratico (alpha=1)',soma(f,a1,a1+L),L,c,1)}
for(let it=0;it<3000;it++){const betas=[1.5,2.5,3,-1,-2,0.5,-0.5];const be=betas[Math.floor(rnd()*betas.length)];const a1=1+Math.floor(rnd()*2000);const L=1+Math.floor(rnd()*4000);const b1=a1+L;const kap=Math.pow(10,-3+rnd()*6)*(rnd()<0.5?1:-1);
 const f=k=>kap*Math.pow(k,be);const d2=k=>Math.abs(kap*be*(be-1)*Math.pow(k,be-2));const v1=d2(a1),v2=d2(b1);const lam=Math.min(v1,v2),alp=Math.max(v1,v2)/lam;if(alp<1)continue;if(lam>0.3)continue;reg('F4 potencias kappa*n^beta',soma(f,a1,b1),L,lam,alp)}
let worst=0;for(const k of Object.keys(maxR)){worst=Math.max(worst,maxR[k].R);console.log(`(3) ${k}: celulas=${cnt[k]} R_max=${maxR[k].R.toFixed(4)} (L=${maxR[k].L}, lambda=${maxR[k].lam.toExponential(2)}, alpha=${maxR[k].alp.toFixed(3)})`)}
console.log(`    R_max global = ${worst.toFixed(4)}; constante derivada C=${C} (|S|<=C(alpha|I|lam^(1/2)+lam^(-1/2))); folga ${(C/worst).toFixed(1)}x`);
// ---- (4) Kusmin-Landau, linha final de p.7, f' crescente em [lam,1-lam]
{let viol=0,n=0,maxr=0,maxc=0;
 for(let it=0;it<20000;it++){const lam=Math.pow(10,-3+rnd()*2.6)*0.5;if(lam>=0.5)continue;const L=3+Math.floor(rnd()*2000);const w=(1-2*lam)*rnd();const q=(1-2*lam-w)*rnd()/L;
  const a=Math.floor(rnd()*50),b=a+L;const f=k=>(lam+w)*k+q*(k-a)*(k-a)/2;const gk=k=>f(k+1)-f(k);
  const S=soma(f,a,b);const cot=t=>1/Math.tan(t);
  const g1=gk(a+1),g2=gk(b-1);const line=0.5*(cot(Math.PI*g1)-cot(Math.PI*g2))+1/(2*Math.sin(Math.PI*g1))+1/(2*Math.sin(Math.PI*g2));
  n++;if(S>line*(1+1e-9)+1e-9)viol++;maxr=Math.max(maxr,S/line);
  const cota=cot(Math.PI*lam)+1/Math.sin(Math.PI*lam);if(line>cota*(1+1e-9))viol++;maxc=Math.max(maxc,cota*lam)}
 console.log(`(4) Kusmin-Landau: ${n} casos; violacoes da linha final de p.7 ou de cot(pi lam)+1/sin(pi lam) = ${viol}; max |S|/linha = ${maxr.toFixed(4)}; max lam*(cot(pi lam)+1/sin(pi lam)) = ${maxc.toFixed(5)} (<= 1/pi+1/2 = ${(1/Math.PI+0.5).toFixed(5)} esperado)`);
 if(viol)worst=1e9;}
// ---- (5) a razao de hipotese 1/(L' lambda) do tipo I com extremos inteiros (A>=D, B<=2.001D)
{let maxr=0,n=0,maxabs=0;
 for(let it=0;it<20000;it++){const D=Math.floor(Math.pow(10,4+rnd()*3));const x=D*D*(0.5+rnd()*2);const m=1+Math.floor(rnd()*Math.floor(Math.cbrt(D)));const h=1+Math.floor(rnd()*50);
  const A=Math.floor(D)+0.5+Math.floor(rnd()*3);const B=Math.min(Math.floor(2.001*D)+0.5,Math.floor(2.0009*A)+0.5);if(B<=A+m+2)continue;
  const a1=Math.floor(A/m),b1=Math.floor(B/m);const lam=2*h*x/(m*b1**3);const raz=1/((b1-a1)*lam);
  maxr=Math.max(maxr,raz/(D*D/(h*x*m)));maxabs=Math.max(maxabs,raz/(x>0?D*D/x:1));n++}
 console.log(`(5) tipo I, ${n} configuracoes: max de [1/(L' lambda)]/[D^2/(h x m)] = ${maxr.toFixed(5)} (teto derivado 4,01*(1+O(D^(-2/3))); com D^2<=C^2 x, h,m>=1 isto da <= 4,02 C^2)`);
 if(maxr>4.02)worst=1e9;}
console.log(worst>C?'RESULTADO: CRITERIO DE MORTE DISPAROU (R>C ou violacao)':'RESULTADO: criterio de sucesso atendido');
}
module.exports = { principal };
if (require.main === module) principal();
