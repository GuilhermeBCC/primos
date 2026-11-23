// research-meta
// id: COD-T-292-EXPOENTES-PROPRIA
// tipo_documento: investigacao.codigo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientista-t292)
// criado_em: 2026-11-23
//
// PRE-REGISTRO (gravado antes da primeira execucao deste arquivo).
//  Hipotese: a prova escrita em resultado.md (tipo I por Vaaler + segunda derivada com par (1/2,1/2); tipo II por
//   Cauchy-Schwarz com agrupamento K e par (1/2,1/2)) produz, em D = x^d, exatamente estes expoentes de x:
//     tipo I  : (3+2d)/9            [= (x^3 D^2)^(1/9)],  H* = D^(7/9) x^(-1/3)  (expoente 7d/9 - 1/3), valido se d >= 3/7
//     tipo II : (2+7d)/12           [= (x^2 D^7)^(1/12)], maximo em M = N = D^(1/2)
//     cruzamento tipo I = tipo II em d = 6/13; D^(5/6) <= tipo II sse d <= 2/3
//     termos secundarios do tipo II (M^(1/2)N, M N^(1/2), D^(3/2) x^(-1/2) H^(-1/2)) <= termo principal para d em [3/7, 1/2]
//     expoente de Sum_{p<=C sqrt x} ln p psi(x/p): max(3/7, tipo I em 3/7.., (2+7/2)/12) = 11/24 (e nao 6/13)
//  Aritmetica: fracoes exatas (BigInt), sem ponto flutuante.
//  Criterio de sucesso: todas as igualdades abaixo imprimem OK.
//  Criterio de morte: qualquer linha FALHA, em particular tipo I != (3+2d)/9 ou cruzamento != 6/13.
//  Rigor pretendido: R2 (conferencia de algebra; nao prova o teorema, so a aritmetica dos expoentes).
//  Nao exercita: a validade dos lemas citados (Vaaler, contagem de Fouvry-Iwaniec, segunda derivada); so a aritmetica.

function gcd(a, b) { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) { [a, b] = [b, a % b]; } return a; }
class Fr {
  constructor(n, d = 1n) { n = BigInt(n); d = BigInt(d); if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; this.n = n / g; this.d = d / g; }
  add(o) { return new Fr(this.n * o.d + o.n * this.d, this.d * o.d); }
  sub(o) { return new Fr(this.n * o.d - o.n * this.d, this.d * o.d); }
  mul(o) { return new Fr(this.n * o.n, this.d * o.d); }
  div(o) { return new Fr(this.n * o.d, this.d * o.n); }
  cmp(o) { const a = this.n * o.d, b = o.n * this.d; return a < b ? -1 : a > b ? 1 : 0; }
  eq(o) { return this.cmp(o) === 0; }
  le(o) { return this.cmp(o) <= 0; }
  toString() { return this.d === 1n ? `${this.n}` : `${this.n}/${this.d}`; }
  toFixed(k = 5) { const s = (this.n * 10n ** BigInt(k)) / this.d; const neg = s < 0n; let t = (neg ? -s : s).toString().padStart(k + 1, '0'); return (neg ? '-' : '') + t.slice(0, -k) + ',' + t.slice(-k); }
}
const F = (n, d = 1n) => new Fr(n, d);
let falhas = 0;
function ok(nome, cond, extra = '') { console.log(`${cond ? 'OK   ' : 'FALHA'} ${nome}${extra ? '  [' + extra + ']' : ''}`); if (!cond) falhas++; }

// Expoentes de x. Tudo em funcao de d (D = x^d), mu (M = D^mu, N = D^(1-mu), mu em [1/3,1/2]), eta (H = D^eta).
const kap = F(1, 2), lam = F(1, 2);

// ---- tipo II: termo principal (x^k M^2 N^(1+l))^(1/(2+2k))
function t2principal(d, mu) {
  const M = mu.mul(d), N = F(1).sub(mu).mul(d);
  const inside = kap.add(M.mul(F(2))).add(N.mul(F(1).add(lam)));
  return inside.div(F(2).add(kap.mul(F(2))));
}
// ---- tipo II: balanco em K (minha derivacao)
//  HMN^2 K = x^k H^(2+k) M^(2-k) N^(1+l-2k) K^(-k)  =>  K^(1+k) = x^k H^(1+k) M^(1-k) N^(l-1-2k)
function checkBalancoK(d, mu, eta) {
  const M = mu.mul(d), N = F(1).sub(mu).mul(d), H = eta.mul(d);
  const logK = kap.add(H.mul(F(1).add(kap))).add(M.mul(F(1).sub(kap))).add(N.mul(lam.sub(F(1)).sub(kap.mul(F(2))))).div(F(1).add(kap));
  const lhs = H.add(M).add(N.mul(F(2))).add(logK);                       // H M N^2 K
  const rhs = kap.add(H.mul(F(2).add(kap))).add(M.mul(F(2).sub(kap))).add(N.mul(F(1).add(lam).sub(kap.mul(F(2))))).sub(logK.mul(kap));
  // valor final |S|^2 = H^2 (x^k M^2 N^(1+l))^(1/(1+k))   (comparar com LWY (3.3))
  const alvo = H.mul(F(2)).add(kap.add(M.mul(F(2))).add(N.mul(F(1).add(lam))).div(F(1).add(kap)));
  return lhs.eq(rhs) && lhs.eq(alvo);
}
// ---- tipo I: D/H = D^(1/3) (H x / D)^(1/2)  (par (1/2,1/2): (hx/D)^(1/2) por termo)
function tipoI(d) {
  const eta = F(7, 9).mul(d).sub(F(1, 3)); // H = x^eta (em unidade de x): D^(7/9) x^(-1/3)
  const lhs = d.sub(eta);                                             // D/H
  const rhs = d.div(F(3)).add(eta.add(F(1)).sub(d).div(F(2)));        // D^(1/3) (H x / D)^(1/2)
  return { eta, lhs, rhs, valor: lhs };
}

function principal() {
  console.log('# expoentes-prova-propria.js: aritmetica exata dos expoentes da prova propria (T-292)');
  console.log('# quantidade: expoente e tal que a cota e x^e (D = x^d), fracao exata');

  // 1. tipo I
  for (const dd of [F(3, 7), F(6, 13), F(47, 100), F(1, 2)]) {
    const t = tipoI(dd);
    ok(`tipo I balanco D/H = D^(1/3)(Hx/D)^(1/2) em d=${dd}`, t.lhs.eq(t.rhs), `H=x^${t.eta}, valor x^${t.valor}`);
    ok(`tipo I valor = (3+2d)/9 em d=${dd}`, t.valor.eq(F(3).add(F(2).mul(dd)).div(F(9))), `${t.valor} = ${t.valor.toFixed()}`);
  }
  ok('tipo I: H*>=1 sse d>=3/7', tipoI(F(3, 7)).eta.eq(F(0)) && tipoI(F(6, 13)).eta.cmp(F(0)) > 0);

  // 2. tipo II, termo principal em D = x^d: maximo em mu = 1/2 e igual a (2+7d)/12
  for (const dd of [F(6, 13), F(1, 2), F(47, 100), F(2, 3)]) {
    let max = F(-1000), arg = null;
    for (let i = 0; i <= 60; i++) { const mu = F(1, 3).add(F(1, 6).mul(F(i, 60))); const v = t2principal(dd, mu); if (v.cmp(max) > 0) { max = v; arg = mu; } }
    ok(`tipo II maximo do termo principal em d=${dd} e (2+7d)/12`, max.eq(F(2).add(F(7).mul(dd)).div(F(12))), `max=${max} = ${max.toFixed()} em mu=${arg}`);
    ok(`tipo II maximo atingido em mu=1/2 (M=N=sqrt D) em d=${dd}`, arg.eq(F(1, 2)));
  }
  // 3. balanco em K (minha derivacao) reproduz LWY (3.3) para varios (d, mu, eta)
  let tudo = true;
  for (const dd of [F(6, 13), F(1, 2), F(2, 3)]) for (const mu of [F(1, 3), F(2, 5), F(1, 2)]) for (const eta of [F(0), F(1, 4), F(1, 2), F(1)]) tudo = tudo && checkBalancoK(dd, mu, eta);
  ok('balanco em K: HMN^2 K = x^k H^(2+k) M^(2-k) N^(1+l-2k) K^(-k) = H^2 (x^k M^2 N^(1+l))^(1/(1+k))  [36 combinacoes]', tudo);
  // K* no caso critico M=N=x^(1/4), H=x^h: K* = x^(1/3) H M^(1/3) N^(-1) e deve estar em [1, HM]
  const Mcrit = F(1, 4), Nn = F(1, 4);
  const Kstar = F(1, 3).add(F(1, 3).mul(Mcrit)).sub(Nn);        // sem H: K*/H = x^(1/3) M^(1/3) N^(-1)
  ok('K*/H = x^(1/6) no caso critico (M=N=x^(1/4)), logo 1 <= K* <= HM (x^(1/6) <= x^(1/4))', Kstar.eq(F(1, 6)) && Kstar.le(Mcrit));

  // 4. cruzamento e D^(5/6)
  const cruz = F(3).add(F(2).mul(F(6, 13))).div(F(9)).eq(F(2).add(F(7).mul(F(6, 13))).div(F(12)));
  ok('cruzamento tipo I = tipo II em d=6/13', cruz, `valor ${F(3).add(F(12, 13)).div(F(9))} = 17/39`);
  // tipo I > tipo II para d<6/13 e < para d>6/13
  ok('tipo I > tipo II em d=0,45 e tipo I < tipo II em d=0,47', F(3).add(F(2).mul(F(45, 100))).div(F(9)).cmp(F(2).add(F(7).mul(F(45, 100))).div(F(12))) > 0 && F(3).add(F(2).mul(F(47, 100))).div(F(9)).cmp(F(2).add(F(7).mul(F(47, 100))).div(F(12))) < 0);
  // 5/6 d <= (2+7d)/12  <=>  10 d <= 2 + 7 d <=> d <= 2/3
  ok('D^(5/6) <= tipo II sse d<=2/3 (igualdade em 2/3, estrita em 1/2)', F(5, 6).mul(F(2, 3)).eq(F(2).add(F(7).mul(F(2, 3))).div(F(12))) && F(5, 6).mul(F(1, 2)).cmp(F(2).add(F(7, 2)).div(F(12))) < 0);

  // 5. termos secundarios do tipo II em d in [3/7, 1/2], com M in [D^(1/3), D^(1/2)], N = D/M, H>=1 (pior caso H=1)
  let sec = true, pior = F(-1000);
  for (const dd of [F(3, 7), F(6, 13), F(47, 100), F(1, 2)]) for (let i = 0; i <= 12; i++) {
    const mu = F(1, 3).add(F(1, 6).mul(F(i, 12)));
    const M = mu.mul(dd), N = F(1).sub(mu).mul(dd);
    const principal2 = F(2).add(F(7).mul(dd)).div(F(12));
    const a = M.div(F(2)).add(N);              // M^(1/2) N      (de (HM)^(1/2) N / H, H>=1)
    const b = M.add(N.div(F(2)));              // M N^(1/2)
    const c = dd.mul(F(3, 2)).sub(F(1, 2));    // D^(3/2) x^(-1/2) H^(-1/2), H=1
    const e = dd.mul(F(2)).sub(F(1));          // D^2/x (termo da segunda derivada quando D>sqrt x; em d<=1/2 e <=0)
    for (const v of [a, b, c]) { sec = sec && v.le(principal2); if (v.cmp(pior) > 0) pior = v; }
    sec = sec && e.le(F(0)) === (dd.cmp(F(1, 2)) <= 0);
  }
  ok('termos secundarios do tipo II <= principal em d in {3/7, 6/13, 0,47, 1/2} e M in [D^(1/3), D^(1/2)]', sec, `pior expoente secundario ${pior} = ${pior.toFixed()}`);
  // 5b. discordancia com (4.7) de LWY: eles imprimem (x^-1 D H)^(1/2); eu obtenho D^(3/2) x^(-1/2) H^(-1/2).
  ok('(4.7) LWY ultimo termo (x^-1 D H)^(1/2) com H<=D^(1/2): expoente <= principal (inofensivo)', F(1, 2).mul(dd2(F(1, 2)).sub(F(1)).add(F(1, 2).mul(F(1, 2)))).le(F(11, 24)), 'avaliado em d=1/2, H=D^(1/2)');
  ok('meu ultimo termo D^(3/2) x^(-1/2) em d=1/2 tem expoente 1/4 <= 11/24', F(3, 2).mul(F(1, 2)).sub(F(1, 2)).eq(F(1, 4)) && F(1, 4).le(F(11, 24)));

  // 6. expoente total da soma sobre p <= C sqrt x
  const e1 = F(3, 7);                                               // corte trivial abaixo de x^(3/7)
  const e2 = F(3).add(F(2).mul(F(6, 13))).div(F(9));                // tipo I em 6/13 (= tipo II)
  const e3 = F(2).add(F(7, 2)).div(F(12));                          // tipo II em d=1/2
  const maxTot = [e1, e2, e3].reduce((a, b) => (a.cmp(b) >= 0 ? a : b));
  ok('expoente total = max(3/7, 17/39, 11/24) = 11/24', maxTot.eq(F(11, 24)), `3/7=${e1.toFixed()} 17/39=${e2.toFixed()} 11/24=${e3.toFixed()}`);
  ok('11/24 < 6/13 < 1/2 (6/13 de RES-T-290 era corte trivial, desnecessario porque (4.2) cobre D<x^(6/13))', F(11, 24).cmp(F(6, 13)) < 0 && F(6, 13).cmp(F(1, 2)) < 0, `diferenca 6/13-11/24 = ${F(6, 13).sub(F(11, 24))}`);
  // em D < x^(3/7) o limite trivial D soma geometrica ~ x^(3/7); H<1 => usar H=1: x^(1/2) D^(-1/6)
  ok('abaixo de 3/7: min(D, x^(1/2) D^(-1/6)) cruza em d=3/7 com valor x^(3/7)', F(1, 2).sub(F(1, 6).mul(F(3, 7))).eq(F(3, 7)));
  console.log(falhas === 0 ? '\nRESULTADO: todas as igualdades de expoentes conferem' : `\nRESULTADO: ${falhas} FALHA(S)`);
  if (falhas) process.exitCode = 1;
}
function dd2(x) { return x; }
if (require.main === module) principal();
module.exports = { principal };
