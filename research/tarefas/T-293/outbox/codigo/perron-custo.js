/* research-meta
id: COD-T-293-PERRON-CUSTO
tipo_documento: codigo.script
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-293
*/
// HIPOTESE: com T = D^2, c = 1/ln x e Y meio-inteiro em (D/4... 2.001D], (a) o fator multiplicativo da integral de Perron e
//   F = Y^c asinh(T/c)/pi = O(log x); (b) a soma E1 = (1/2) sum_{k<=8.004D} d(k) (8.01)^c (8.004 D)/(pi T |Y-k|)
//   (cota de erro de truncamento por termo, com |coef|<=1 e |psi|<=1/2, d(k) = numero de divisores) e O(log^2 x / D),
//   isto e, expoente -d, e portanto << x^(11/24) em D ~ sqrt(x).
// PREDICAO: E1 * D / ln^2(D) limitado por constante; E1 << x^(11/24) com folga enorme.
// CRITERIO DE SUCESSO: E1 <= x^(11/24) / 1e6 para todos os D testados (D = x^d, d em {3/7,1/2}, x ate 1e30 por D).
// CRITERIO DE MORTE: qualquer D com E1 >= x^(11/24) (o criterio de morte da T-293 dispararia).
// Ground truth: pi(10^6)=78498, soma d(k), k<=10^6 = 13970034 (tabelado: sum_{k<=n} d(k), n=10^6).
// Quantidades: F e adimensional (fator); E1 e absoluto (cota do erro de truncamento, nao relativo).
function principal() {
function pi(n){const s=new Uint8Array(n+1);let c=0;for(let i=2;i<=n;i++){if(!s[i]){c++;for(let j=i*i;j<=n;j+=i)s[j]=1}}return c}
const P=pi(1e6);console.log(`ground truth pi(10^6)=${P} ${P===78498?'OK':'FALHA'}`);if(P!==78498)process.exit(2);
const LIM=2e7;const dv=new Uint16Array(LIM+1);for(let i=1;i<=LIM;i++)for(let j=i;j<=LIM;j+=i)dv[j]++;
let s6=0;for(let k=1;k<=1e6;k++)s6+=dv[k];console.log(`ground truth sum_{k<=10^6} d(k)=${s6} (esperado 13970034) ${s6===13970034?'OK':'FALHA'}`);if(s6!==13970034)process.exit(2);
const asinh=Math.asinh;
console.log('\nx, d, D, T=D^2, F=Y^c asinh(T/c)/pi, F/ln x, E1 (cota truncamento), E1*D/ln^2(D), x^(11/24), E1/x^(11/24)');
let viol=0;
for(const [x,dexp] of [[1e10,3/7],[1e10,0.5],[1e12,0.5],[1e14,0.5],[1e14,3/7],[1e16,0.5],[1e30,0.5]]){
  const D=Math.pow(x,dexp),T=D*D,c=1/Math.log(x),Y=2.001*D;
  const F=Math.pow(Y,c)*asinh(T/c)/Math.PI;
  let E1;
  if(D<=2.5e6){ // soma exata com d(k) real
    const K=Math.floor(8.004*D);let s=0;const Yh=Math.floor(Y)+0.5;
    for(let k=1;k<=K;k++)s+=dv[k]/Math.abs(Yh-k);
    E1=0.5*Math.pow(8.01,c)*(8.004*D)/(Math.PI*T)*s;
  } else { // d(k) <= d_max(k) : usa media <= ln(8D)+1 (Dirichlet) como estimativa explicita, rotulada
    const L=Math.log(8.004*D);
    E1=0.5*Math.pow(8.01,c)*(8.004*D)/(Math.PI*T)*2*(2+Math.log(2*8.004*D+1))*(L+1);
  }
  const lim=Math.pow(x,11/24);if(E1>=lim)viol++;
  console.log(`${x.toExponential(0)}, ${dexp.toFixed(4)}, ${D.toExponential(3)}, ${T.toExponential(3)}, ${F.toFixed(3)}, ${(F/Math.log(x)).toFixed(4)}, ${E1.toExponential(3)}${D>2.5e6?' [estimativa d(k)<=ln(8D)+1 em media, nao soma exata]':''}, ${(E1*D/Math.log(D)**2).toFixed(4)}, ${lim.toExponential(3)}, ${(E1/lim).toExponential(2)}`);
}
console.log(`violacoes=${viol}`);process.exit(viol?1:0);
}
if (require.main === module) principal();
module.exports = { principal };
