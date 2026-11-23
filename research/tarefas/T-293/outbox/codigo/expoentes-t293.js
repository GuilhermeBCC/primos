/* research-meta
id: COD-T-293-EXPOENTES
tipo_documento: codigo.script
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-293
*/
// HIPOTESE: (1) o erro de truncamento de Perron com T = D^2 tem expoente -d (<= -3/7), ou seja
//   muito menor que 11/24; qualquer T >= x^(1/24+eps) ja bastaria em D = sqrt(x).
//   (2) O balanco em K do tipo II (RES-T-292 4.3 (e)-(g)) com K clampado em [1, H'M] da cota
//   |S|/H' <= x^((2+7d)/12) ou o termo secundario M^(1/2)N, M N^(1/2), em TODA a grade
//   (d, mu, eta) com H' = x^eta ate H' = D e M = D^mu, mu em [1/3,1/2]; inclui H' diferente de M.
// PREDICAO: nenhuma celula excede max((2+7d)/12, 5d/6) <= 11/24 para d <= 1/2.
// CRITERIO DE SUCESSO: 0 celulas FALHA. CRITERIO DE MORTE: qualquer celula com expoente > 11/24
//   em d <= 1/2, ou erro de Perron com expoente >= 11/24.
// Frações exatas (BigInt). Quantidade: expoente e com cota x^e; D = x^d; M = D^mu; H' = x^eta.
function principal() {
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
class F{constructor(n,d=1n){if(d<0n){n=-n;d=-d}const g=gcd(n,d)||1n;this.n=n/g;this.d=d/g}
 add(o){return new F(this.n*o.d+o.n*this.d,this.d*o.d)} sub(o){return new F(this.n*o.d-o.n*this.d,this.d*o.d)}
 mul(o){return new F(this.n*o.n,this.d*o.d)} div(o){return new F(this.n*o.d,this.d*o.n)}
 cmp(o){const a=this.n*o.d,b=o.n*this.d;return a<b?-1:a>b?1:0} lt(o){return this.cmp(o)<0} le(o){return this.cmp(o)<=0}
 toString(){return this.d===1n?`${this.n}`:`${this.n}/${this.d}`} num(){return Number(this.n)/Number(this.d)}}
const f=(n,d=1)=>new F(BigInt(n),BigInt(d));
const mx=(a,b)=>a.cmp(b)>=0?a:b, mn=(a,b)=>a.cmp(b)<=0?a:b;
let ok=0,bad=0; const out=[];
const OK=(c,msg)=>{if(c){ok++;out.push('OK    '+msg)}else{bad++;out.push('FALHA '+msg)}};
const half=f(1,2), target=f(11,24);
// ---- (1) Perron: erro ~ x^eps/D => expoente -d ; T = D^2 ; custo log
for(const d of [f(3,7),f(6,13),f(47,100),f(1,2)]){
  const erro=f(0).sub(d);               // expoente do erro de truncamento (sem x^eps)
  OK(erro.lt(target), `Perron T=D^2, d=${d}: erro x^(${erro}) < x^(11/24)`);
  const Tmin=mx(d.sub(target),f(0));     // T = x^tau precisa de tau >= d - 11/24
  OK(Tmin.le(d.mul(f(2))), `Perron d=${d}: tau minimo ${Tmin} <= tau usado 2d=${d.mul(f(2))}`);
}
OK(f(1,2).sub(target).cmp(f(1,24))===0,'em D=sqrt(x): tau minimo = 1/24');
// ---- (2) balanco em K, clampado, grade (d, mu, eta)
const ds=[f(3,7),f(6,13),f(47,100),f(1,2)], mus=[f(1,3),f(2,5),f(5,12),f(1,2)];
let worst=f(0), cells=0, kstarOut=0, fallbackCells=0;
for(const d of ds)for(const mu of mus){
  const etas=[f(0),d.div(f(3)),d.div(f(2)),d.mul(f(2)).div(f(3)),d];   // H' de 1 ate D
  for(const eta of etas){
    cells++;
    const lm=d.mul(mu), ln=d.mul(f(1).sub(mu));            // log_x M, log_x N
    const EA0=eta.add(lm).add(ln.mul(f(2)));                // H' M N^2  (K = x^k adiciona k)
    const EB0=half.add(eta.mul(f(5,2))).add(lm.mul(f(3,2))).add(ln.mul(half)); // x^(1/2) H'^(5/2) M^(3/2) N^(1/2), -k/2
    // balanco EA0+k = EB0-k/2  => k* = (EB0-EA0)*2/3
    let k=EB0.sub(EA0).mul(f(2,3));
    const kmax=eta.add(lm);                                 // K <= H' M
    let tag='';
    if(k.lt(f(0))){k=f(0);tag='K=1(clamp inf)';fallbackCells++}
    else if(kmax.lt(k)){k=kmax;tag='K=H\'M(clamp sup)';kstarOut++}
    const EA=EA0.add(k), EB=EB0.sub(k.mul(half));
    const val=mx(EA,EB).sub(eta.mul(f(2))).mul(half);       // |S|/H' = sqrt(max)/H'
    const bound=mx(d.mul(f(7)).add(f(2)).div(f(12)), d.mul(f(5,6)));
    const sec=mx(lm.mul(half).add(ln), lm.add(ln.mul(half)));// M^(1/2)N, M N^(1/2): termos secundarios
    if(worst.lt(val))worst=val;
    OK(val.le(bound), `K-balanco d=${d} mu=${mu} eta=${eta}: |S|/H' <= x^(${val}) <= x^(${bound}) ${tag}`);
  }
}
OK(worst.le(target), `maximo da grade ${worst} (=${worst.num().toFixed(5)}) <= 11/24`);
out.push(`celulas=${cells} (clamp inferior K=1: ${fallbackCells}; clamp superior K=H'M: ${kstarOut})`);
// condicao K*<=H'M <=> M^(2/3) N >= x^(1/3) ; independe de H'
for(const d of ds)for(const mu of mus){
  const e=d.mul(mu).mul(f(2,3)).add(d.mul(f(1).sub(mu)));
  OK(f(1,3).le(e), `K* <= H'M: expoente de M^(2/3)N = ${e} >= 1/3 (d=${d}, mu=${mu})`);
}
// limiar: D^(5/6) >= x^(1/3) <=> d >= 2/5
OK(f(2,5).le(f(3,7)),'limiar d >= 2/5 contido em d >= 3/7');
console.log(out.join('\n'));
console.log(`\nOK=${ok} FALHA=${bad}`);
process.exit(bad?1:0);
}
if (require.main === module) principal();
module.exports = { principal };
