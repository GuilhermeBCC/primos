/* research-meta
id: COD-T-294-VAALER
tipo_documento: codigo.script
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-294
*/
// HIPOTESE: o Teorema 18 de Vaaler (Bull. AMS 12 (1985) 183-216, p. 210, eqs. (7.13)-(7.15)), transcrito da pagina
//   do original (leitura de imagem do PDF, sha256 e606ccef...cd4c1a), vale pontualmente, e as tres formas usadas
//   em RES-T-292 4.2(i)/4.3(a) (R_H = (2H+2)^-1 sum (1-|h|/(H+1)) e(hx)) e em RES-T-293 4.1 (sin/cos com rho)
//   sao ALGEBRICAMENTE IDENTICAS a (7.14) com N=H e J^ de (2.28).
// PREDICAO: (a) 0 violacoes de (7.13),(7.14),(7.15) com psi de Vaaler (psi=0 nos inteiros, eq. (6.6));
//   (b) o mesmo vale com psi_std(t)={t}-1/2 (=-1/2 nos inteiros), com igualdade em x inteiro; (c) as tres formas
//   coincidem a 1e-12; (d) rho=J^ em [0,1] e nao negativo e decrescente (Teorema 6); (e) p_N(0)=1/2 so com
//   coeficiente (2N+2)^-1 (nao (2N+1)^-1 como impresso na linha "Moreover" de p. 210).
// CRITERIO DE SUCESSO: (a)-(e) como previstos. CRITERIO DE MORTE: qualquer violacao pontual de (7.14) com psi de
//   Vaaler, ou divergencia > 1e-9 entre as formas: o enunciado transcrito ou o uso em T-292/T-293 estaria errado.
// O QUE EXERCITA: a desigualdade pontual transcrita e a equivalencia de forma; NAO exercita a prova de Vaaler.
function principal() {
function pi(n){const s=new Uint8Array(n+1);let c=0;for(let i=2;i<=n;i++){if(!s[i]){c++;for(let j=i*i;j<=n;j+=i)s[j]=1}}return c}
const P=pi(1e6);console.log(`ground truth pi(10^6)=${P} ${P===78498?'OK':'FALHA'}`);if(P!==78498)process.exit(2);
const TAU=2*Math.PI;
// J^ de Vaaler (2.28): 1 se t=0; pi t (1-|t|) cot(pi t) + |t| se 0<|t|<1; 0 se |t|>=1
const Jh=t=>{t=Math.abs(t);if(t===0)return 1;if(t>=1)return 0;return Math.PI*t*(1-t)/Math.tan(Math.PI*t)+t};
// psi de Vaaler (6.6) e psi_std
const psiV=x=>{const f=x-Math.floor(x);return f===0?0:f-0.5};
const psiS=x=>x-Math.floor(x)-0.5;
// (7.4)/(Thm 18): psi*j_N(x) = sum_{0<|n|<=N} (-2 pi i n)^-1 J^_{N+1}(n) e(nx), em aritmetica complexa
function PNcomplexo(N,x){let re=0,im=0;for(let n=-N;n<=N;n++){if(n===0)continue;const J=Jh(n/(N+1));// (-2 pi i n)^-1 = i/(2 pi n)
  const cr=0,ci=1/(TAU*n);const ph=TAU*n*x;const er=Math.cos(ph),ei=Math.sin(ph);re+=J*(cr*er-ci*ei);im+=J*(cr*ei+ci*er)}return {re,im}}
// forma real de RES-T-293: psi*j_N = - sum_{h=1}^N rho(h/(N+1))/(pi h) sin(2 pi h x)
function PNseno(N,x){let s=0;for(let h=1;h<=N;h++)s-=Jh(h/(N+1))/(Math.PI*h)*Math.sin(TAU*h*x);return s}
// k_N (6.5): serie e forma de Fejer
const kSerie=(N,x)=>{let s=1;for(let h=1;h<=N;h++)s+=2*(1-h/(N+1))*Math.cos(TAU*h*x);return s};
const kFejer=(N,x)=>{const sn=Math.sin(Math.PI*x);if(Math.abs(sn)<1e-12)return N+1;return Math.pow(Math.sin(Math.PI*(N+1)*x)/sn,2)/(N+1)};
// (d) Teorema 6: J^ nao negativa, estritamente decrescente em [0,1]
{let mono=true,nonneg=true,prev=2;for(let i=0;i<=100000;i++){const t=i/100000;const v=Jh(t);if(v<-1e-15)nonneg=false;if(!(v<prev+1e-15))mono=false;prev=v}
 console.log(`(d) J^ em [0,1], 100001 pontos: nao-negativa=${nonneg} decrescente=${mono} J^(0)=${Jh(0)} J^(1-)=${Jh(1-1e-9).toExponential(2)} (Teorema 6, p.192)`)}
// (c) equivalencia das formas e (a),(b) desigualdades
let seed=20261124;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
let violV=0,violS=0,viol15=0,viol13=0,pts=0,maxFormDiff=0,maxKdiff=0,maxEqS=0;
for(const N of [1,2,3,5,10,40,100]){
  const xs=[];for(let i=0;i<=20000;i++)xs.push(i/20000);for(let i=0;i<2000;i++)xs.push(rnd()*40-20);
  for(const k of [-3,-1,0,1,2,7])xs.push(k);                    // inteiros exatos (saltos de psi)
  for(const x of xs){
    const p=PNcomplexo(N,x),ps=PNseno(N,x);
    maxFormDiff=Math.max(maxFormDiff,Math.abs(p.re-ps),Math.abs(p.im));
    const kN=kSerie(N,x);maxKdiff=Math.max(maxKdiff,Math.abs(kN-kFejer(N,x)));
    const maj=kN/(2*N+2);
    // forma de RES-T-293: 1/(2H+2)+sum (1/(H+1))(1-h/(H+1))cos
    let m293=1/(2*N+2);for(let h=1;h<=N;h++)m293+=(1/(N+1))*(1-h/(N+1))*Math.cos(TAU*h*x);
    maxFormDiff=Math.max(maxFormDiff,Math.abs(maj-m293));
    pts++;
    if(Math.abs(ps-psiV(x))>maj+1e-12)violV++;
    if(Math.abs(ps-psiS(x))>maj+1e-12)violS++;
    if(Math.abs(ps)>Math.abs(psiV(x))+1e-12)viol15++;
    if(psiV(x)!==0&&Math.abs(psiV(x))>1e-9&&Math.sign(ps)!==Math.sign(psiV(x))&&Math.abs(ps)>1e-12)viol13++;
    if(Number.isInteger(x))maxEqS=Math.max(maxEqS,Math.abs(Math.abs(ps-psiS(x))-maj));
  }
}
console.log(`(a) psi de Vaaler (6.6): pontos=${pts} violacoes de (7.14)=${violV}; de (7.15)=${viol15}; de (7.13)=${viol13}`);
console.log(`(b) psi_std={t}-1/2: violacoes de (7.14)=${violS}; em x inteiro |psi_std - psi*j_N| = majorante (=1/2) com erro max ${maxEqS.toExponential(2)}`);
console.log(`(c) max diferenca entre forma complexa (7.4), forma sin (RES-T-293), majorante R_H (RES-T-292) e 1/(2H+2)+sum cos: ${maxFormDiff.toExponential(3)}; serie k_N vs Fejer fechado: ${maxKdiff.toExponential(3)}`);
// convolucao numerica independente: psi*j_N(x)=int_{-1/2}^{1/2} psi(x-xi) j_N(xi) dxi, j_N(xi)=sum_{|n|<=N} J^_{N+1}(n) e(n xi)  (7.2)
{let maxd=0;for(const N of [2,5,12]){for(const x of [0.13,0.31,0.5,0.77,0.9]){const M=400000;let s=0;for(let i=0;i<M;i++){const xi=-0.5+(i+0.5)/M;let j=1;for(let n=1;n<=N;n++)j+=2*Jh(n/(N+1))*Math.cos(TAU*n*xi);s+=psiV(x-xi)*j/M}
  maxd=Math.max(maxd,Math.abs(s-PNseno(N,x)))}}
  console.log(`(f) convolucao numerica (ponto medio, 400000 nos) vs serie de Theorem 18: max |diferenca| = ${maxd.toExponential(2)} (esperado <~1e-4, erro de quadratura do salto)`)}
// (e) p_N(0) e a integral de p_N - psi para os dois coeficientes
for(const N of [1,5,40]){const k0=N+1;console.log(`(e) N=${N}: p_N(0) com (2N+2)^-1 k_N = ${(k0/(2*N+2)).toFixed(6)} (exigido: 1/2, eq. (7.21)); com (2N+1)^-1 k_N = ${(k0/(2*N+1)).toFixed(6)}; integral de p_N-psi (k_N tem media 1, psi tem media 0) = coeficiente: ${(1/(2*N+2)).toExponential(4)} com (2N+2)^-1 [igual ao piso (7.16), 1/(2N+2) = ${(1/(2*N+2)).toExponential(4)}], ${(1/(2*N+1)).toExponential(4)} com (2N+1)^-1 [acima do piso: nao e extremal]`)}
// coeficientes: |c_h| = J^(h/(H+1))/(2 pi h) <= 1/(2 pi h); monotonia (para soma parcial)
{let maxr=0,dec=true;for(const H of [1,2,5,17,100,400]){let prev=Infinity;for(let h=1;h<=H;h++){const c=Jh(h/(H+1))/(TAU*h);maxr=Math.max(maxr,c*TAU*h);if(!(c<=prev+1e-18))dec=false;prev=c}}
 console.log(`coeficientes c_h = J^(h/(H+1))/(2 pi h): max 2 pi h |c_h| = ${maxr.toFixed(6)} (<=1 esperado); c_h positivo e decrescente em h, H em {1,2,5,17,100,400}: ${dec}`)}
if(violV||viol15||viol13||maxFormDiff>1e-9)console.log('RESULTADO: CRITERIO DE MORTE DISPAROU');else console.log('RESULTADO: criterio de sucesso atendido (nenhuma violacao)');
}
module.exports = { principal };
if (require.main === module) principal();
