/* research-meta
id: COD-T-293-PERRON
tipo_documento: codigo.script
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-293
*/
// HIPOTESE: a formula de Perron truncada, com extremos Y meio-inteiros, c = 1/ln x e T = D^2, satisfaz
//   |Soma_direta - Soma_Perron| <= sum_k |w_k| (Y/k)^c / (pi T |ln(Y/k)|)   (cota por termo, provada em
//   RES-T-293 sec.2, sem min(1,.) porque T|ln(Y/k)| >= D/16 >> 1), com w_k = sum_{mn=k} a_m b_n psi(x/k).
// PREDICAO: razao erro_real / cota_por_termo <= 1 em todas as celulas; erro_real ~ 1e-3 ou menos com T = D^2.
// CRITERIO DE SUCESSO: 0 violacoes da cota por termo em todas as celulas.
// CRITERIO DE MORTE: qualquer celula com erro_real > cota_por_termo, ou erro_real de T=D^2 >= x^(11/24)/10.
// Ground truth: pi(10^6) = 78498; e identidade Perron em y>>1 e y<<1 (I(y)->1, 0) com T grande.
// Quantidades: erro_real = |direta - Perron| (absoluto); cota = soma das cotas por termo (absoluta);
//   ambos dos mesmos coeficientes. Seeds fixas.
function principal() {
function pi(n){const s=new Uint8Array(n+1);let c=0;for(let i=2;i<=n;i++){if(!s[i]){c++;for(let j=i*i;j<=n;j+=i)s[j]=1}}return c}
const P=pi(1e6);console.log(`ground truth pi(10^6)=${P} ${P===78498?'OK':'FALHA'}`);if(P!==78498)process.exit(2);
let seed=20261123^293;function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const psi=(x,k)=>{const r=x%k;return r/k-0.5};            // psi(x/k) exato para x,k inteiros: {x/k}=(x mod k)/k
// I(y) = (1/2pi) int_{-T}^{T} y^{c+it}/(c+it) dt , por Simpson em t com passo fino
function I(y,c,T){const ly=Math.log(y);const h=Math.min(0.02,0.1/Math.max(1e-9,Math.abs(ly)));let n=Math.ceil(T/h);if(n%2)n++;const hh=T/n;
  const g=t=>{const m=Math.exp(c*ly)/(c*c+t*t);return m*(c*Math.cos(t*ly)+t*Math.sin(t*ly))}; // Re[y^{c+it}/(c+it)]
  let s=g(0)+g(T);for(let i=1;i<n;i++)s+=g(i*hh)*(i%2?4:2);return (s*hh/3)/Math.PI}
// controle: y grande e pequeno
{const c=0.1,T=2000;console.log(`controle I(50)=${I(50,c,T).toFixed(4)} (esperado ~1), I(1/50)=${I(1/50,c,T).toFixed(4)} (esperado ~0)`);}
let viol=0,cells=0;const rows=[];
for(const x of [3001,4999,12007]){
  const c=1/Math.log(x);
  const Dc=Math.round(Math.sqrt(x)/2);   // bloco (A,B] com A ~ sqrt(x)/2
  for(const r of [1,0.6,0.4]){
    const M=Math.max(1,Math.round(Math.sqrt(Dc/1.5)*r)),N=Math.max(1,Math.round(Dc/1.5/M));   // caixa (M,2M]x(N,2N] com M N ~ D/1.5: cruza A e B
    const A=Dc+0.5,B=2*Dc+0.5;
    const a=[],b=[];for(let i=0;i<=2*M;i++)a[i]=rnd()<0.5?1:-1;for(let i=0;i<=2*N;i++)b[i]=rnd()<0.5?1:-1;
    const w=new Map();
    for(let m=M+1;m<=2*M;m++)for(let n=N+1;n<=2*N;n++){const k=m*n;w.set(k,(w.get(k)||0)+a[m]*b[n]*psi(x,k))}
    let direta=0;for(const [k,v] of w)if(k>A&&k<=B)direta+=v;
    for(const [tname,T] of [['D',Dc],['D^2',Dc*Dc]]){
      let perron=0,cota=0;
      for(const [k,v] of w){perron+=v*(I(B/k,c,T)-I(A/k,c,T));
        for(const Y of [A,B]){const y=Y/k,ly=Math.abs(Math.log(y));cota+=Math.abs(v)*Math.pow(y,c)/(Math.PI*T*ly)}}
      const err=Math.abs(direta-perron);cells++;if(err>cota)viol++;
      rows.push(`x=${x} M=${M} N=${N} A=${A} B=${B} T=${tname}(${T}) direta=${direta.toFixed(4)} perron=${perron.toFixed(4)} erro=${err.toExponential(3)} cota=${cota.toExponential(3)} razao=${(err/cota).toFixed(4)} x^(11/24)=${Math.pow(x,11/24).toFixed(2)}`)}
  }
}
console.log(rows.join('\n'));console.log(`celulas=${cells} violacoes=${viol}`);process.exit(viol?1:0);
}
if (require.main === module) principal();
module.exports = { principal };
