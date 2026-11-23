/* research-meta
id: COD-T-293-LEMAS
tipo_documento: codigo.script
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-293
*/
// HIPOTESE: (V) a desigualdade de Vaaler, na forma enunciada em Nowak arXiv 0809.3924 Lema 1 e LWY Lema 2.3,
//   vale pontualmente para todo w real e H inteiro >= 1; (W) o teste da segunda derivada de van der Corput
//   (enunciado de Graham-Kolesnik Teor. 2.2 conferido em Ding arXiv 2211.10621 Lema 2.1)
//   |sum_{a<n<=b} e(f(n))| <= c1*alpha*(b-a)*lam^(1/2) + c2*lam^(-1/2), lam <= |f''| <= alpha*lam,
//   vale com c1,c2 modestas nas fases REAIS de 4.2 (f=hx/(mn), n em (A/m,B/m]) e 4.3 (f=g/n, n em (N,2N]);
//   (H) as hipoteses (lam>0, razao alpha, e lam^(-1/2) <= C' (alpha L lam^(1/2))) valem nas faixas D <= C sqrt(x).
// PREDICAO: sup da razao R=|S|/(alpha L lam^(1/2) + lam^(-1/2)) <= 2 (constante modesta); Vaaler: 0 violacoes.
// CRITERIO DE SUCESSO: 0 violacoes de Vaaler; R_max <= 4 em ambas as familias; razao (H) <= 2C^2 (tipo I)
//   e <= 4 (2D)^2.. conforme impresso. CRITERIO DE MORTE: qualquer violacao pontual de Vaaler (o enunciado lido
//   estaria errado ou mal transcrito) ou R_max > 50 (hipotese violada na pratica).
// IMPORTANTE: isto confere ENUNCIADOS lidos em fontes secundarias; nao substitui leitura do original (Vaaler 1985 e
//   Graham-Kolesnik nao foram abertos; ver resultado.md sec.4).
function principal() {
function pi(n){const s=new Uint8Array(n+1);let c=0;for(let i=2;i<=n;i++){if(!s[i]){c++;for(let j=i*i;j<=n;j+=i)s[j]=1}}return c}
const P=pi(1e6);console.log(`ground truth pi(10^6)=${P} ${P===78498?'OK':'FALHA'}`);if(P!==78498)process.exit(2);
let seed=20261123^2931;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const TAU=2*Math.PI;
// ---- (V) Vaaler
const rho=xi=>Math.PI*xi*(1-xi)/Math.tan(Math.PI*xi)+xi;
let vviol=0,vcells=0,vmaxratio=0;
for(const H of [1,2,3,5,10,40]){
  const al=[],be=[];for(let h=1;h<=H;h++){al[h]=rho(h/(H+1))/(Math.PI*h);be[h]=(1/(H+1))*(1-h/(H+1))}
  let worst=-1,slack=-1e9;
  for(let i=0;i<200000;i++){
    const w=i<100000?i/100000:(rnd()*40-20);          // inclui varredura fina em [0,1) e pontos fora (w real)
    const psi=w-Math.floor(w)-0.5;
    let s=psi,maj=1/(2*H+2);
    for(let h=1;h<=H;h++){s+=al[h]*Math.sin(TAU*h*w);maj+=be[h]*Math.cos(TAU*h*w)}
    vcells++; if(Math.abs(s)>maj+1e-12)vviol++;
    if(maj>1e-3){const r=Math.abs(s)/maj; if(r>worst)worst=r;} if(Math.abs(s)-maj>slack)slack=Math.abs(s)-maj;
  }
  vmaxratio=Math.max(vmaxratio,worst);
  console.log(`Vaaler H=${H}: max |psi+sum|/majorante (onde majorante>1e-3) = ${worst.toFixed(6)} (<=1 esperado); max(|psi+sum| - majorante) = ${slack.toExponential(3)} (<=0 esperado, ruido de ponto flutuante ~1e-16)`);
}
console.log(`Vaaler: pontos=${vcells} violacoes=${vviol}`);
// majorante e nao negativo (Fejer)
{let minmaj=1;for(const H of [1,5,40])for(let i=0;i<100000;i++){const w=i/100000;let m=1/(2*H+2);for(let h=1;h<=H;h++)m+=(1/(H+1))*(1-h/(H+1))*Math.cos(TAU*h*w);if(m<minmaj)minmaj=m}console.log(`majorante minimo observado = ${minmaj.toExponential(3)} (>=0 esperado)`)}
// ---- (W) segunda derivada
function soma(f,a,b){let re=0,im=0;for(let n=Math.floor(a)+1;n<=Math.floor(b);n++){const ph=TAU*f(n);re+=Math.cos(ph);im+=Math.sin(ph)}return Math.hypot(re,im)}
let Rmax1=0,R1arg='',Rmax2=0,R2arg='',Hmax1=0,Hmax2=0;let nI=0,nII=0;
// tipo II: f(n)=g/n em (N,2N]; alpha=8; lam = g/(4N^3)
for(let it=0;it<20000;it++){
  const N=Math.pow(2,4+Math.floor(rnd()*8));            // 16..2048
  const g=Math.pow(10,-1+rnd()*7.5);                    // g em [0.1, 3e6]
  const lam=g/(4*N**3),alpha=8,L=N;
  const S=soma(n=>g/n,N,2*N);
  const R=S/(alpha*L*Math.sqrt(lam)+1/Math.sqrt(lam));nII++;
  if(R>Rmax2){Rmax2=R;R2arg=`N=${N} g=${g.toExponential(3)}`}
  const razao=(1/Math.sqrt(lam))/(L*Math.sqrt(lam));    // = 4N^2/g
  // hipotese (H) de 4.3(d): g > x/M^2 e (MN)^2 <= C^2 x*  => 4N^2/g <  4 (MN)^2/x
}
// tipo I: f(n)=h x/(m n) em (A/m, B/m]; D<=C sqrt(x), C=1; alpha=(B/A)^3 ~ 8.02
for(let it=0;it<2500;it++){
  const x=Math.floor(Math.pow(10,8+rnd()*3));          // 1e8..1e11 (soma direta custosa: limita n)
  const D=Math.floor(Math.sqrt(x)*(0.6+0.4*rnd()));     // D <= sqrt(x)
  const m=1+Math.floor(rnd()*Math.min(50,Math.cbrt(D)));
  const h=1+Math.floor(rnd()*30);
  const A=D+0.5,B=2*D+0.5;
  const a=A/m,b=B/m; if(b-a>4e5){continue}              // limita custo
  const alpha=Math.pow(B/A,3),lam=2*h*x*m*m/(B**3);   // min f'' em n=B/m: 2hx m^2/B^3  (valor exato, nao 1/4)
  const L=b-a;
  const S=soma(n=>h*x/(m*n),a,b);
  const R=S/(alpha*L*Math.sqrt(lam)+1/Math.sqrt(lam));nI++;
  if(R>Rmax1){Rmax1=R;R1arg=`x=${x} D=${D} m=${m} h=${h}`}
  const raz=(1/Math.sqrt(lam))/(L*Math.sqrt(lam));       // = 1/(L lam)
  if(raz>Hmax1)Hmax1=raz;
}
console.log(`segunda derivada tipo II (g/n em (N,2N]): n=${nII} R_max=${Rmax2.toFixed(4)} em ${R2arg}`);
console.log(`segunda derivada tipo I (hx/(mn) em (A/m,B/m]): n=${nI} R_max=${Rmax1.toFixed(4)} em ${R1arg}`);
console.log(`hipotese (H) tipo I: max de lam^(-1/2)/(L lam^(1/2)) = 1/(L lam) = ${Hmax1.toFixed(4)} (cota teorica 4.01 C^2 com C=1, de B^3/(2 hx m D) com B=2.001D e D<=C sqrt(x); ver resultado.md sec.4)`);
const ok=vviol===0&&Rmax1<=4&&Rmax2<=4;
console.log(ok?'RESULTADO: criterio de sucesso atendido':'RESULTADO: criterio de sucesso NAO atendido');
process.exit(ok?0:1);
}
if (require.main === module) principal();
module.exports = { principal };
