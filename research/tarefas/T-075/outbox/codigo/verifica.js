#!/usr/bin/env node
// T-075 - verificacao exata em inteiros.
// Executor: agente-1. Todos os dados vem VERBATIM de bundle/instrucoes.md.
// Nenhuma leitura fora do bundle. Nenhuma escrita fora de outbox/.

let falhas = 0;
const say = (s) => console.log(s);
const check = (nome, ok, detalhe) => {
  if (!ok) falhas++;
  say((ok ? 'OK    | ' : 'FALHA | ') + nome + (detalhe ? ' | ' + detalhe : ''));
};

// ---------------------------------------------------------------
// BLOCO 0 - GROUND TRUTH (papel secao 3): a formula de C-074 confere
// contra contagem por forca bruta de 4-cliques em P_p, ANTES de
// qualquer interpretacao. Falhou aqui, nada abaixo vale.
// ---------------------------------------------------------------
function paleyC4BruteForce(p) {
  const qr = new Uint8Array(p);
  for (let x = 1; x < p; x++) qr[(x * x) % p] = 1;
  const adj = [];
  for (let i = 0; i < p; i++) {
    const row = new Uint8Array(p);
    for (let j = 0; j < p; j++) if (i !== j) row[j] = qr[((i - j) % p + p) % p];
    adj.push(row);
  }
  let n = 0;
  for (let a = 0; a < p; a++) {
    for (let b = a + 1; b < p; b++) {
      if (!adj[a][b]) continue;
      for (let c = b + 1; c < p; c++) {
        if (!adj[a][c] || !adj[b][c]) continue;
        for (let d = c + 1; d < p; d++) {
          if (adj[a][d] && adj[b][d] && adj[c][d]) n++;
        }
      }
    }
  }
  return n;
}

// p = a^2 + b^2, a impar > 0, b par (decomposicao canonica de C-074)
function decompoe(p) {
  for (let a = 1; a * a <= p; a += 2) {
    const r = p - a * a;
    const b = Math.round(Math.sqrt(r));
    if (b * b === r && b % 2 === 0) return { a: a, b: b, u: a * a - b * b };
  }
  throw new Error('sem decomposicao para p=' + p);
}

// C-074, grafia autoritativa (preprint_paley_clique_ramsey.tex:351)
const c4_preprint = (p, b) => p * (p - 1) / 1536 * ((p - 9) * (p - 9) - 4 * b * b);
const c4_via_u = (p, u) => p * (p - 1) / 1536 * (p * p - 20 * p + 81 + 2 * u);
// grafia concorrente congelada (FORMULA_C5_FROBENIUS.md:169)
const c4_tabela = (p, u) => p * (p - 1) / 384 * ((p - 5) * (p - 9) + 12 * u);

const PRIMOS_BF = [13, 17, 29, 37, 41, 53, 61, 73, 89, 97, 101];
say('== BLOCO 0 - GROUND TRUTH: c4(P_p) formula x forca bruta O(p^4) ==');
say('p\ta\tb\tu_C\tbruta\tpreprint\tvia_u_C\ttabela_FORMULA_C5');
let bfOk = 0, tabOk = 0;
for (const p of PRIMOS_BF) {
  const d = decompoe(p);
  const bf = paleyC4BruteForce(p);
  const f1 = c4_preprint(p, d.b), f2 = c4_via_u(p, d.u), f3 = c4_tabela(p, d.u);
  if (bf === f1 && bf === f2) bfOk++;
  if (bf === f3) tabOk++;
  say([p, d.a, d.b, d.u, bf, f1, f2, f3].join('\t'));
}
check('C-074 (preprint) reproduz a forca bruta', bfOk === PRIMOS_BF.length, bfOk + '/' + PRIMOS_BF.length);
say('NOTA  | grafia de FORMULA_C5_FROBENIUS.md:169 reproduz a forca bruta em ' + tabOk + '/' + PRIMOS_BF.length + ' (CONFLITO 1 da montagem, confirmado; nao e falha desta execucao)');

// ---------------------------------------------------------------
// BLOCO 1 - A TRANSFORMACAO DE PARAMETRIZACAO (CONFLITO 2)
//   C-074 : p = a^2 + b^2, a impar, u_C = a^2 - b^2   (COM sinal)
//   T-053 : p = u^2 + v^2, u impar, base em u^2       (SEM sinal)
//   a e o membro impar do par  =>  u_T^2 = a^2  =>  u_C = 2*u_T^2 - p
// ---------------------------------------------------------------
say('');
say('== BLOCO 1 - u_C = 2*u_T^2 - p, contra a tabela congelada ==');
// FORMULA_C5_FROBENIUS.md:151-156, verbatim
const TABELA_U_ASSINADO = [[5,1,2,-3],[41,5,4,9],[97,9,4,65],[101,1,10,-99],[293,17,2,285],[997,31,6,925]];
let convOk = 0;
say('p\ta\tb\tu_legado\t2*a^2-p\tconfere');
for (const row of TABELA_U_ASSINADO) {
  const p = row[0], a = row[1], b = row[2], u = row[3];
  const prev = 2 * a * a - p;
  const ok = (prev === u) && (a * a + b * b === p);
  if (ok) convOk++;
  say([p, a, b, u, prev, ok].join('\t'));
}
check('u_C = 2*u_T^2 - p na amostra congelada de u COM sinal', convOk === TABELA_U_ASSINADO.length, convOk + '/' + TABELA_U_ASSINADO.length);

// u^2 por primo, VERBATIM de saida_modelo_p_u.txt [MODELO_p_u2_AJUSTADO_EM_16_PRIMOS...]
const U2 = {13:9,17:1,29:25,37:1,41:25,53:49,61:25,73:9,89:25,97:81,101:1,109:9,113:49,137:121,149:49,157:121,173:169,181:81,193:49,197:1};
let u2Ok = 0, u2Tot = 0;
for (const k of Object.keys(U2)) {
  const p = Number(k);
  u2Tot++;
  if (decompoe(p).a * decompoe(p).a === U2[p]) u2Ok++;
}
check('u^2 de T-053 == a^2 de C-074 nos 20 primos congelados', u2Ok === u2Tot, u2Ok + '/' + u2Tot);

// ---------------------------------------------------------------
// BLOCO 2 - AS DUAS FAMILIAS (CONFLITO 3), fatoradas
// base 6 : [1, p, u2, p^2, p*u2, u2^2]
// base 10: [1, p, u2, p^2, p*u2, u2^2, p^3, p^2*u2, p*u2^2, u2^3]
// ---------------------------------------------------------------
const ORBITAS = [
[28 ,6 ,[0,-240,480,108,-216,0,-12,24,0,0],[-421344,-3096720,-3341520,6673680,-11062656,-11924640,-2118960]],
[37 ,48,[960,-672,960,96,-192,0],[48384,345984,298368,-591744,893952,888576,134784]],
[38 ,24,[480,-336,480,48,-96,0],[24192,172992,149184,-295872,446976,444288,67392]],
[41 ,24,[480,-336,480,48,-96,0],[24192,172992,149184,-295872,446976,444288,67392]],
[45 ,12,[240,-168,240,24,-48,0],[12096,86496,74592,-147936,223488,222144,33696]],
[88 ,48,[960,-672,960,96,-192,0],[48384,345984,298368,-591744,893952,888576,134784]],
[98 ,48,[960,-672,960,96,-192,0],[48384,345984,298368,-591744,893952,888576,134784]],
[100,48,[960,-672,960,96,-192,0],[48384,345984,298368,-591744,893952,888576,134784]],
[217,24,[480,-336,480,48,-96,0],[24192,172992,149184,-295872,446976,444288,67392]],
[220,12,[240,-168,240,24,-48,0],[12096,86496,74592,-147936,223488,222144,33696]],
[221,8 ,[0,-320,640,144,-288,0,-16,32,0,0],[-561792,-4128960,-4455360,8898240,-14750208,-15899520,-2825280]],
[222,24,[480,-336,480,48,-96,0],[24192,172992,149184,-295872,446976,444288,67392]],
[223,24,[480,-336,480,48,-96,0],[24192,172992,149184,-295872,446976,444288,67392]],
[225,24,[480,-336,480,48,-96,0],[24192,172992,149184,-295872,446976,444288,67392]],
[226,4 ,[0,-160,320,72,-144,0,-8,16,0,0],[-280896,-2064480,-2227680,4449120,-7375104,-7949760,-1412640]],
[231,24,[480,-336,480,48,-96,0],[24192,172992,149184,-295872,446976,444288,67392]],
[253,12,[240,-168,240,24,-48,0],[12096,86496,74592,-147936,223488,222144,33696]],
[306,48,[960,-672,960,96,-192,0],[48384,345984,298368,-591744,893952,888576,134784]],
[346,24,[480,-336,480,48,-96,0],[24192,172992,149184,-295872,446976,444288,67392]],
[380,24,[480,-336,480,48,-96,0],[24192,172992,149184,-295872,446976,444288,67392]],
[411,24,[480,-336,480,48,-96,0],[24192,172992,149184,-295872,446976,444288,67392]],
[431,24,[480,-336,480,48,-96,0],[24192,172992,149184,-295872,446976,444288,67392]],
[499,24,[480,-336,480,48,-96,0],[24192,172992,149184,-295872,446976,444288,67392]],
[503,24,[480,-336,480,48,-96,0],[24192,172992,149184,-295872,446976,444288,67392]],
[512,24,[480,-336,480,48,-96,0],[24192,172992,149184,-295872,446976,444288,67392]],
[550,1 ,[0,-40,80,18,-36,0,-2,4,0,0],[-70224,-516120,-556920,1112280,-1843776,-1987440,-353160]],
[553,12,[240,-168,240,24,-48,0],[12096,86496,74592,-147936,223488,222144,33696]],
[563,2 ,[0,-80,160,36,-72,0,-4,8,0,0],[-140448,-1032240,-1113840,2224560,-3687552,-3974880,-706320]],
[566,6 ,[120,-84,120,12,-24,0],[6048,43248,37296,-73968,111744,111072,16848]]
];
const PG = [61,73,89,97,101,109,113];
function avalia(coef, p, u2) {
  const mon = [1, p, u2, p*p, p*u2, u2*u2, p*p*p, p*p*u2, p*u2*u2, u2*u2*u2];
  let s = 0;
  for (let i = 0; i < coef.length; i++) s += coef[i] * mon[i];
  return s;
}
// formas fechadas candidatas, reescritas em u_C
const formaA = (o, p, uC) => -2 * o * (p - 5) * (uC + 2);       // familia majoritaria
const formaB = (o, p, uC) => 2 * o * (p - 4) * (p - 5) * uC;    // familia dos 5

say('');
say('== BLOCO 2 - as duas familias, fatoradas em u_C, contra os 7 primos medidos ==');
say('orbita\t|O|\tbase\tfam\tforma_em_u_C\t\t\tcoef_x_medido\tforma_x_medido');
const fam = {};
let coefOk = 0, formaOk = 0;
for (const row of ORBITAS) {
  const orb = row[0], tam = row[1], coef = row[2], medidos = row[3];
  const familia = coef.length === 6 ? 'A' : 'B';
  fam[orb] = familia;
  let cOk = 0, fOk = 0;
  for (let i = 0; i < PG.length; i++) {
    const p = PG[i], u2 = U2[p], uC = 2 * u2 - p;
    if (avalia(coef, p, u2) === medidos[i]) cOk++;
    const f = familia === 'A' ? formaA(tam, p, uC) : formaB(tam, p, uC);
    if (f === medidos[i]) fOk++;
  }
  if (cOk === 7) coefOk++;
  if (fOk === 7) formaOk++;
  const expr = familia === 'A'
    ? ('-2*' + tam + '*(p-5)*(u_C+2)')
    : ('2*' + tam + '*(p-4)*(p-5)*u_C');
  say([orb, tam, coef.length, familia, expr.padEnd(24), cOk + '/7', fOk + '/7'].join('\t'));
}
check('os coeficientes congelados reproduzem os 7 T_O medidos', coefOk === 29, coefOk + '/29 orbitas');
check('a forma fechada em u_C reproduz os 7 T_O medidos', formaOk === 29, formaOk + '/29 orbitas');
const listaB = Object.keys(fam).filter((o) => fam[o] === 'B');
const nA = 29 - listaB.length;
check('particao 24 (familia A) + 5 (familia B) = 29', nA === 24, 'A=' + nA + ' B=' + listaB.length + ' -> ' + listaB.join(','));

// c = 2*|O| em ambas as familias?
let cOkA = 0, cTotA = 0;
for (const row of ORBITAS) {
  if (row[2].length !== 6) continue;
  cTotA++;
  if (row[2][0] === 10 * 2 * row[1]) cOkA++;  // coef do monomio 1 e c*10 e c = 2|O|
}
check('familia A: c = 2*|O| em toda a familia', cOkA === cTotA, cOkA + '/' + cTotA);

// ---------------------------------------------------------------
// BLOCO 3 - os 4 primos CEGOS (enumerados DEPOIS da hipotese)
// [EXEMPLO_LEGIVEL] de saida_modelo_p_u.txt, verbatim
// ---------------------------------------------------------------
say('');
say('== BLOCO 3 - 4 primos cegos (173,181,193,197), forma fechada em u_C ==');
const CEGOS = [
  [28, 6,  'B', {173:56216160, 181:-7102656, 193:-40506480, 197:-86711040}],
  [37, 48, 'A', {173:-2693376, 181:287232,   193:1678464,   197:3557376}],
  [38, 24, 'A', {173:-1346688, 181:143616,   193:839232,    197:1778688}]
];
let cegoOk = 0, cegoTot = 0;
say('orbita\tfam\tp\tu_T^2\tu_C\tmedido\t\tforma\t\tconfere');
for (const row of CEGOS) {
  const orb = row[0], tam = row[1], f = row[2], tab = row[3];
  for (const k of Object.keys(tab)) {
    const p = Number(k), u2 = U2[p], uC = 2 * u2 - p;
    const v = f === 'A' ? formaA(tam, p, uC) : formaB(tam, p, uC);
    const ok = v === tab[p];
    cegoTot++;
    if (ok) cegoOk++;
    say([orb, f, p, u2, uC, tab[p], v, ok].join('\t'));
  }
}
check('a forma fechada acerta os 12 valores nos primos cegos', cegoOk === cegoTot, cegoOk + '/' + cegoTot);

// ---------------------------------------------------------------
// BLOCO 4 - O INVARIANTE INDEPENDENTE DE NORMALIZACAO
// Toda forma aqui e AFIM em u_C:  F = A(p) + B(p)*u_C,  B != 0.
// Normalizar = multiplicar por lambda(p) != 0. Sob isso,
//   rho(F) := A(p)/B(p)  e INVARIANTE.
// Mesma forma a menos de normalizacao  <=>  mesmo rho.
// ---------------------------------------------------------------
say('');
say('== BLOCO 4 - rho(F) = (parte sem u_C)/(coeficiente de u_C), invariante sob F -> lambda(p)*F ==');
function rho(F, p) {
  const f0 = F(p, 0), f1 = F(p, 1), B = f1 - f0;
  return B === 0 ? null : f0 / B;
}
const alvos = [
  ['c4(P_p) (C-074)',       (p, uC) => p * (p - 1) * (p * p - 20 * p + 81 + 2 * uC)],
  ['familia A (24 orb.)',   (p, uC) => formaA(1, p, uC)],
  ['familia B (5 orb.)',    (p, uC) => formaB(1, p, uC)]
];
say('p\trho[c4]\t\t(p^2-20p+81)/2\trho[A]\trho[B]');
let invOk = 0;
for (const p of PG) {
  const r = alvos.map((t) => rho(t[1], p));
  const esperado = (p * p - 20 * p + 81) / 2;
  const ok = (r[0] === esperado) && (r[1] === 2) && (r[2] === 0);
  if (ok) invOk++;
  say([p, r[0], esperado, r[1], r[2]].join('\t'));
}
check('rho[c4]=(p^2-20p+81)/2, rho[A]=2, rho[B]=0 nos 7 primos', invOk === PG.length, invOk + '/' + PG.length);
say('LEITURA| rho[c4] tem grau 2 em p; rho[A]=2 e constante; rho[B]=0. Tres valores distintos em Q(p):');
say('LEITURA| nao existe lambda(p) != 0 com lambda*c4 = familia A, nem com lambda*c4 = familia B.');

// ---------------------------------------------------------------
// BLOCO 5 - os invariantes que o criterio de morte NOMEIA nao separam
// ---------------------------------------------------------------
say('');
say('== BLOCO 5 - grau em u e dependencia do sinal de u: os dois candidatos NOMEADOS ==');
say('forma\t\t\tgrau_em_u_C\tgrau_em_u_T\tmuda_c/_sinal_u_C\tmuda_c/_sinal_u_T');
for (const t of alvos) {
  const nome = t[0], F = t[1];
  const p = 97, u2 = U2[p], uC = 2 * u2 - p;
  const linear = (F(p, 2) - 2 * F(p, 1) + F(p, 0)) === 0;
  const mudaUC = F(p, uC) !== F(p, -uC);
  // u_T -> -u_T: a conversao u_C = 2*u_T^2 - p e PAR em u_T por construcao,
  // logo F(u_T) = F(-u_T) identicamente. Avaliado em u_T = +5 e -5.
  const uT = 5;
  const mudaUT = F(p, 2 * uT * uT - p) !== F(p, 2 * (-uT) * (-uT) - p);
  say([nome.padEnd(22), linear ? 1 : '>1', 2, mudaUC, mudaUT].join('\t'));
}
say('LEITURA| grau em u nao separa: 1 em u_C e 2 em u_T nas tres formas.');
say('LEITURA| sinal de u nao separa: as tres mudam com o sinal de u_C, e nenhuma muda com o');
say('LEITURA| sinal de u_T -- este segundo "false" e identidade algebrica (u_C e par em u_T),');
say('LEITURA| nao medicao independente. Nenhum dos dois invariantes NOMEADOS pelo criterio serve.');

// ---------------------------------------------------------------
// BLOCO 6 - a relacao afim existe, mas nao e normalizacao
// T_O = alpha(p)*c4 + beta(p); alpha tem p(p-1) no denominador.
// ---------------------------------------------------------------
say('');
say('== BLOCO 6 - T_O = alpha(p)*c4(P_p) + beta(p), familia A com |O|=24 ==');
say('p\talpha\t\t\talpha_inteiro\tbeta\t\treconstroi_T_O');
let reconOk = 0, alphaInt = 0;
for (const p of PG) {
  const o = 24, u2 = U2[p], uC = 2 * u2 - p;
  const alpha = -768 * 2 * o * (p - 5) / (p * (p - 1));
  const beta = 2 * o * (p - 5) * (p * p - 20 * p + 77) / 2;
  const rec = alpha * c4_via_u(p, uC) + beta;
  const alvo = formaA(o, p, uC);
  const ok = Math.abs(rec - alvo) < 1e-6;
  if (ok) reconOk++;
  if (Number.isInteger(alpha)) alphaInt++;
  say([p, alpha.toFixed(9), Number.isInteger(alpha), beta, ok].join('\t'));
}
check('a relacao afim reconstroi T_O (familia A, |O|=24)', reconOk === PG.length, reconOk + '/' + PG.length);
check('alpha(p) NAO e inteiro (logo nao e normalizacao polinomial)', alphaInt === 0, 'inteiro em ' + alphaInt + '/' + PG.length + ' primos');

// ---------------------------------------------------------------
// BLOCO 7 - ANOMALIAS (papel secao 7): reportadas ANTES de interpretar
// ---------------------------------------------------------------
say('');
say('== BLOCO 7 - anomalias medidas ==');
// (a) as 29 formas colapsam em quantas, depois de dividir por |O|?
const assinaturas = new Set();
for (const row of ORBITAS) {
  const orb = row[0], tam = row[1], medidos = row[3];
  const sig = medidos.map((v, i) => v / tam).join('|');
  assinaturas.add(sig);
}
say('A1 | T_O/|O| assume ' + assinaturas.size + ' valor(es) distinto(s) nas 29 orbitas, nos 7 primos.');
check('as 29 formas colapsam em exatamente 2 depois de dividir por |O|', assinaturas.size === 2, 'distintas=' + assinaturas.size);

// (b) |O| determina a familia?
const porTam = {};
for (const row of ORBITAS) {
  const t = row[1], f = row[2].length === 6 ? 'A' : 'B';
  (porTam[t] = porTam[t] || new Set()).add(f);
}
const tamAmbiguos = Object.keys(porTam).filter((t) => porTam[t].size > 1);
say('A2 | tamanhos |O| que aparecem nas DUAS familias: ' + (tamAmbiguos.join(',') || 'nenhum'));
check('|O| NAO determina a familia', tamAmbiguos.length > 0, '|O|=' + tamAmbiguos.join(','));

// (c) o grau determina a familia?
const GRAU = {28:5,37:5,38:6,41:5,45:7,88:5,98:6,100:7,217:5,220:7,221:6,222:6,223:7,225:8,226:9,231:6,253:9,306:6,346:9,380:6,411:8,431:10,499:6,503:8,512:9,550:6,553:8,563:10,566:10};
const porGrau = {};
for (const row of ORBITAS) {
  const g = GRAU[row[0]], f = row[2].length === 6 ? 'A' : 'B';
  (porGrau[g] = porGrau[g] || new Set()).add(f);
}
const grauAmbiguos = Object.keys(porGrau).filter((g) => porGrau[g].size > 1);
say('A3 | graus que aparecem nas DUAS familias: ' + (grauAmbiguos.join(',') || 'nenhum'));
check('o grau NAO determina a familia', grauAmbiguos.length > 0, 'grau=' + grauAmbiguos.join(','));

// (d) familia B tem parte sem u_C identicamente nula?
say('A4 | rho[B] = 0 nos 7 primos: a familia B nao tem parte polinomial em p sem u_C.');
say('A5 | familia B carrega um fator (p-4) que a familia A nao tem; T-053 secao 7.3 explica');
say('A5 | o fator (p-5) pelo gate mod (p-5), e nao explica (p-4).');

say('');
say('== RESUMO: ' + falhas + ' falha(s) ==');
process.exit(falhas === 0 ? 0 : 1);
