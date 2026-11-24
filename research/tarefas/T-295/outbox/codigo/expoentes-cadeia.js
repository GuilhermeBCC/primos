// research-meta
// id: COD-T-295-EXPOENTES
// tipo_documento: investigacao.codigo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (cientista-t295)
// criado_em: 2026-11-23
//
// PRE-REGISTRO. Algebra de expoentes em fracoes exatas (BigInt), D = x^d, d em [3/7, 1/2].
//  Pergunta: os pares fora da faixa da tarefa (elementos em (2 D^(2/3), 2,001 D^(2/3)]) mudam algum expoente de RES-T-292 4.2-4.4?
//  Uma cota de tipo II so depende das faixas por (i) lim. inferior M >= c D^(1/3) e (ii) MN ~ D; constantes c, 2 vs 2,001 nao entram em expoente.
//  Controle: o que ocorreria se A2 com r em (D^(1/3), D^(2/3)] fosse tratado como tipo I com m ate D^(2/3) (a leitura "classica" sem
//  deslocar o pedaco para o tipo II): o expoente deve piorar. Se nao piorar, a distincao de 4.1 nao seria necessaria.
//  Criterio: a cadeia "fecha" se max_d max(tipoI, tipoII_principal, tipoII_secundarios, trivial_resto) = 11/24 e o corte 3/7 permanece.
//  Rigor: R2 (algebra de expoentes; NAO refaz as cotas, so transcreve as de RES-T-292 4.2 (iv) e 4.3 (g)).
"use strict";
const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) [a, b] = [b, a % b]; return a; };
class Q { constructor(n, d = 1n) { n = BigInt(n); d = BigInt(d); if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; this.n = n / g; this.d = d / g; }
  add(o) { return new Q(this.n * o.d + o.n * this.d, this.d * o.d); } sub(o) { return new Q(this.n * o.d - o.n * this.d, this.d * o.d); }
  mul(o) { return new Q(this.n * o.n, this.d * o.d); } cmp(o) { const x = this.n * o.d - o.n * this.d; return x < 0n ? -1 : x > 0n ? 1 : 0; }
  toString() { return this.d === 1n ? `${this.n}` : `${this.n}/${this.d}`; } dec() { return Number(this.n) / Number(this.d); } }
const q = (n, d = 1) => new Q(n, d);
const max = (...xs) => xs.reduce((a, b) => (a.cmp(b) >= 0 ? a : b));
const min = (...xs) => xs.reduce((a, b) => (a.cmp(b) <= 0 ? a : b));
let falhas = 0;
function ok(cond, msg) { console.log(`${cond ? "OK   " : "FALHA"} ${msg}`); if (!cond) falhas++; }

// tipo I de 4.2 (iv): m <= D^(1/3). Balanco H = D^(7/9) x^(-1/3), valor D/H = D^(2/9) x^(1/3); expoente (3+2d)/9, valido se H >= 1 (d >= 3/7);
// para d < 3/7, H = 1: min(D, D + x^(1/2) D^(-1/6)) -> expoente d (trivial).
const tipoI = d => (d.cmp(q(3, 7)) >= 0 ? q(3).add(q(2).mul(d)).mul(q(1, 9)) : d);
// tipo I hipotetico, m <= D^(2/3): D/H = D^(2/3)(Hx/D)^(1/2): H^(3/2) = D^(5/6) x^(-1/2) -> H = D^(5/9) x^(-1/3); H >= 1 se d >= 3/5.
// valor: D^(4/9) x^(1/3); se H<1 usa H=1: D + D^(1/6) x^(1/2), e o minimo com o trivial D.
const tipoI_23 = d => (d.cmp(q(3, 5)) >= 0 ? q(4, 9).mul(d).add(q(1, 3)) : min(d, q(1, 6).mul(d).add(q(1, 2))));
// tipo II 4.3 (g): (x^(1/2) M^2 N^(3/2))^(1/3), M<=D^(1/2): (x^2 D^7)^(1/12) -> (2+7d)/12; secundarios M^(1/2)N <= D^(5/6) (M>=D^(1/3)/2), M N^(1/2) <= D^(3/4)
const tipoII = d => q(2).add(q(7).mul(d)).mul(q(1, 12));
const sec1 = (d, a) => a.mul(d);   // a = expoente de D do secundario
const trivialResto = q(3, 7);      // 4.4 (4): resto d <= 3/7 por cota trivial x^(3/7)

function principal() {
  const ds = [q(3, 7), q(6, 13), q(47, 100), q(1, 2)];
  for (let i = 0; i <= 100; i++) ds.push(q(3, 7).add(q(1, 2).sub(q(3, 7)).mul(q(i, 100))));
  console.log("== cadeia de RES-T-292 4.4 em fracoes exatas ==");
  let teto = q(0);
  for (const d of ds.slice(0, 4)) {
    const a = tipoI(d), b = tipoII(d), c1 = sec1(d, q(5, 6)), c2 = sec1(d, q(3, 4));
    console.log(`d = ${d} (${d.dec().toFixed(5)}): tipo I (m<=D^(1/3)) = ${a}; tipo II principal = ${b}; secundarios 5d/6 = ${c1}, 3d/4 = ${c2}`);
  }
  for (const d of ds) { const m = max(tipoI(d), tipoII(d), sec1(d, q(5, 6)), sec1(d, q(3, 4)), q(3, 7)); if (m.cmp(teto) > 0) teto = m; }
  ok(teto.cmp(q(11, 24)) === 0, `max sobre d em [3/7,1/2] (grade de 105 pontos incl. 3/7, 6/13, 47/100, 1/2) de todos os termos = ${teto} (esperado 11/24)`);
  ok(tipoII(q(1, 2)).cmp(q(11, 24)) === 0, `tipo II em d = 1/2: (2+7/2)/12 = ${tipoII(q(1, 2))} = 11/24`);
  ok(tipoI(q(3, 7)).cmp(q(3, 7)) === 0 && tipoI(q(3, 7)).cmp(trivialResto) === 0, `corte 3/7: tipo I em d = 3/7 vale (3+6/7)/9 = ${tipoI(q(3, 7))} = 3/7 (cruza o trivial)`);
  let secOk = true; for (const d of ds) { const p = tipoII(d); if (sec1(d, q(5, 6)).cmp(p) > 0 || sec1(d, q(3, 4)).cmp(p) > 0) secOk = false; }
  ok(secOk, "secundarios 5d/6 e 3d/4 <= principal (2+7d)/12 em toda a grade (equivale a d <= 2/3)");

  console.log("\n== sensibilidade a faixa: o que as constantes 1/2, 2, 2,001 mudam? ==");
  // Se M >= c D^(1/3): M^(1/2)N = D M^(-1/2) <= c^(-1/2) D^(5/6): constante, expoente 5/6 inalterado. Se N <= c' D^(2/3) : equivale a M >= D^(1/3)/c'.
  console.log("NOTA (argumento, nao medicao): passar de [D^(1/3)/2, 2 D^(2/3)] a [D^(1/3)/2, 2,001 D^(2/3)] muda so constantes: o secundario M^(1/2)N = D M^(-1/2) depende do limite inferior de M (expoente 1/3), logo 5/6 fica; o limite superior de N vem de MN <= 2,001 D, com razao 2,001/2 = 1,0005 sobre a constante.");

  console.log("\n== controle: A2 com r em (D^(1/3), D^(2/3)] tratado como tipo I com m ate D^(2/3) ==");
  for (const d of ds.slice(0, 4)) console.log(`d = ${d}: tipo I (m<=D^(2/3)) = ${tipoI_23(d)}`);
  const c23 = tipoI_23(q(1, 2));
  ok(c23.cmp(q(11, 24)) > 0, `com m ate D^(2/3), o topo (d = 1/2) fica em ${c23} = ${c23.dec().toFixed(5)} (a cota trivial; a de tipo I da 5/9 > 1/2), maior que 11/24 = ${(11 / 24).toFixed(5)} e nao e o(sqrt x): a cadeia nao fecha assim (e nao e o tratamento de 4.1)`);
  console.log("(o deslocamento do pedaco r em (D^(1/3), D^(2/3)] do A2 para o tipo II, feito em RES-T-292 4.1, e necessario; a enumeracao confirma que ele cabe na faixa do tipo II)");

  console.log("\n== divisao com U = V = D^(1/6) (A2 em r <= D^(1/3), tipo I intacto; so a algebra dos secundarios do tipo II) ==");
  // A3 passa a ter b, e > D^(1/6): M >= D^(1/6)/2; M^(1/2)N <= D^(11/12)
  const s6 = d => sec1(d, q(11, 12));
  let ok6 = true; for (const d of ds) if (s6(d).cmp(tipoII(d)) > 0 || s6(d).cmp(q(11, 24)) > 0) ok6 = false;
  ok(ok6, `secundario 11d/12 <= principal e <= 11/24 em toda a grade (igualdade em d = 1/2: ${s6(q(1, 2))}); NAO foram rechecados K*, Lambda_0 etc. de 4.3 (b)-(f) com M pequeno: nao e prova de que esta divisao fecha`);

  console.log(falhas ? `\nFALHAS: ${falhas}` : "\nTODAS AS CONFERENCIAS OK");
  if (falhas) process.exitCode = 1;
}
if (require.main === module) principal();
module.exports = { Q, q, tipoI, tipoII, tipoI_23, principal };
