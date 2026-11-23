/* research-meta
id: COD-T-293-CONTAGEM
tipo_documento: codigo.script
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-293
*/
// HIPOTESE: a contagem N(A,B;D) = #{(a,a',b,b'): a,a' em (A,2A], b,b' em (B,2B], |a/b - a'/b'| <= D}
//   (uso: a=h, a'=h', b=m, b'=m', D = Delta_u de RES-T-292 4.3 (c)) satisfaz, para TODO A,B >= 1
//   (inclusive A diferente de B, o caso H' != M), a cota elementar provada em RES-T-293 sec. 3:
//   N <= 27 A B (1 + ln(2 min(A,B))) + 48.8 D A B^3.
// PREDICAO: razao N / cota_elementar <= 1 em todas as celulas; razao N/(AB ln(2AB) + D A B^3)
//   limitada por constante modesta e sem tendencia crescente com A/B.
// CRITERIO DE SUCESSO: 0 celulas com N > cota_elementar; verificacao de ground truth ok.
// CRITERIO DE MORTE: qualquer celula com N > cota_elementar (a prova estaria errada) .
// Ground truth no output: (i) Delta=0 contra soma independente sum_n r(n)^2; (ii) pi(10^6)=78498.
// NOTA: a razao e uma verificacao numerica da constante, nao prova para A,B grandes (prova: resultado.md sec.3).
function principal() {
function pi(n){const s=new Uint8Array(n+1);let c=0;for(let i=2;i<=n;i++){if(!s[i]){c++;for(let j=i*i;j<=n;j+=i)s[j]=1}}return c}
const PI6=pi(1e6); console.log(`ground truth: pi(10^6) = ${PI6} (esperado 78498) ${PI6===78498?'OK':'FALHA'}`);
if(PI6!==78498)process.exit(2);
// contagem por forca bruta (a,a',b enumerados; b' por intervalo + teste exato)
function contar(A,B,p,q){ // D = p/q, A,B inteiros
  let tot=0;
  for(let a=A+1;a<=2*A;a++)for(let a2=A+1;a2<=2*A;a2++)for(let b=B+1;b<=2*B;b++){
    // |a b' - a2 b|... condicao |a/b - a2/b'| <= D  <=> |a b' - a2 b| <= D b b'
    const D=p/q;
    let lo=Math.max(B+1,Math.floor(a2*b/(a+D*b))-1);
    let hi=(a>D*b)?Math.min(2*B,Math.ceil(a2*b/(a-D*b))+1):2*B;
    for(let b2=lo;b2<=hi;b2++){ if(b2<=B||b2>2*B)continue;
      if(Math.abs(a*b2-a2*b)*q<=p*b*b2)tot++; }
  }
  return tot;
}
function groundDelta0(A,B){const r=new Map();for(let a=A+1;a<=2*A;a++)for(let b=B+1;b<=2*B;b++){const n=a*b;r.set(n,(r.get(n)||0)+1)}
  let s=0;for(const v of r.values())s+=v*v;return s}
// ground truth da contagem
for(const [A,B] of [[3,5],[8,8],[16,4],[4,16]]){const c=contar(A,B,0,1),g=groundDelta0(A,B);console.log(`ground truth contagem D=0 (A=${A},B=${B}): bruta=${c} sum r(n)^2=${g} ${c===g?'OK':'FALHA'}`);if(c!==g)process.exit(2)}
// ground truth 2: D>0 contra enumeracao ingenua dos 4 indices (so celulas pequenas)
function ingenua(A,B,p,q){let c=0;for(let a=A+1;a<=2*A;a++)for(let a2=A+1;a2<=2*A;a2++)for(let b=B+1;b<=2*B;b++)for(let b2=B+1;b2<=2*B;b2++)if(Math.abs(a*b2-a2*b)*q<=p*b*b2)c++;return c}
for(const [A,B,p,q] of [[6,6,1,7],[10,3,2,5],[3,10,1,50],[12,12,1,100],[20,5,3,10]]){const c1=contar(A,B,p,q),c2=ingenua(A,B,p,q);console.log(`ground truth contagem D=${p}/${q} (A=${A},B=${B}): rapida=${c1} ingenua=${c2} ${c1===c2?'OK':'FALHA'}`);if(c1!==c2)process.exit(2)}
const As=[1,2,4,8,16,32,64,128,256],Bs=[4,8,16,32,64];
let viol=0,cells=0;const mxr={'A>B':[0,0],'A=B':[0,0],'A<B':[0,0]};const rows=[];
console.log('\nA,B,D(p/q),N,cota_elementar,N/cota,N/(AB ln(2AB)+D A B^3)');
for(const A of As)for(const B of Bs){
  const q=4*A*B*B;
  const Ds=[0,1/(A*B),0.5/(B*B),1/(B*B),4/(B*B),16/(B*B),1/B/Math.max(1,A/B)];
  for(const D of Ds){
    const p=Math.round(D*q);const Dr=p/q;
    const N=contar(A,B,p,q);
    const S=Math.min(A,B);
    const cota=27*A*B*(1+Math.log(2*S))+48.8*Dr*A*B**3;
    const lwy=A*B*Math.log(2*A*B)+Dr*A*B**3;
    cells++; if(N>cota)viol++;
    const key=A>B?'A>B':A<B?'A<B':'A=B';
    if(N/lwy>mxr[key][0])mxr[key]=[N/lwy,`A=${A},B=${B},D=${Dr.toExponential(3)}`];
    rows.push(`${A},${B},${p}/${q},${N},${cota.toFixed(1)},${(N/cota).toFixed(4)},${(N/lwy).toFixed(4)}`);
  }
}
console.log(rows.join('\n'));
console.log(`\ncelulas=${cells} violacoes_da_cota_elementar=${viol}`);
for(const k in mxr)console.log(`max N/(AB ln(2AB)+D A B^3) em ${k}: ${mxr[k][0].toFixed(4)} em ${mxr[k][1]}`);
process.exit(viol?1:0);
}
if (require.main === module) principal();
module.exports = { principal };
