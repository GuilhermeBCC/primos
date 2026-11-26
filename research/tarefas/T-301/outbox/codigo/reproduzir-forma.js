// research-meta
// id: research.tarefas.T-301.outbox.codigo.reproduzir-forma
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-26
// atualizado_em: 2026-11-26
//
// T-301 / OP-981. Reproducao numerica da forma fechada
//   C(N) -> (k-1)/2 - zeta(1/2) (sum_j sqrt(theta_j) - 1)
// onde C(N) = N^(-1/2) sum_{p <= sqrt N} v_p(N!/prod x_j!) ln p, x_j = theta_j N.
//
// INDEPENDENCIA. v_p e calculado pela formula de Kummer, v_p = (sum_j s_p(x_j) - s_p(N))/(p-1), com s_p a
// soma dos digitos na base p. NAO usa g(u) = floor(u) - sum floor(theta_j u) nem Legendre no laco principal
// (T-288 e T-299 usam g). Legendre-por-g aparece so como controle cruzado em N ~ 1e9.
// Nota: o crivo e a zeta sao deste arquivo, nao importados.
//
// PRE-REGISTRO: esta em research/tarefas/T-301/bundle/instrucoes.md (congelado antes de qualquer medicao).
//   sucesso: |C/pred - 1| <= 0,3 % em todo caso com N >= 1e13;
//   morte da numerica: |C/pred - 1| > 0,5 % em N >= 1e14 em qualquer configuracao, ou deriva sistematica de mesmo
//   sinal e crescente nas 3 maiores escalas em TODAS as configuracoes.
//   controle de poder: rivais (a) sem (k-1)/2, (b) sum theta no lugar de sum sqrt theta, (c) lim sem cauda i>=3.
//
// Uso: node reproduzir-forma.js [curto]    (completo: crivo ate ~3,4e7; N ate ~1e15)
'use strict';
const CURTO = process.argv[2] === 'curto';
const ALVOS = CURTO ? [1e10, 1e12] : [1e10, 1e12, 1e14, 1e15];
const NMAX = ALVOS[ALVOS.length - 1] * 1.01;
if (NMAX >= 2 ** 53) throw new Error('N excede 2^53');
const LIM = Math.floor(Math.sqrt(NMAX)) + 2;
const SIEVE = Math.max(LIM, 1e7);

// ---------- crivo ----------
const comp = new Uint8Array(SIEVE + 1);
for (let i = 2; i * i <= SIEVE; i++) if (!comp[i]) for (let j = i * i; j <= SIEVE; j += i) comp[j] = 1;
const P = [];
for (let i = 2; i <= SIEVE; i++) if (!comp[i]) P.push(i);
const LNP = Float64Array.from(P, Math.log);

// ---------- soma de digitos na base p (inteiros < 2^53, exato em double) ----------
function sp(a, p) { let s = 0; while (a > 0) { const r = a % p; s += r; a = (a - r) / p; } return s; }

// v_p(N!/prod x_j!) por Kummer; devolve NaN se a divisibilidade falhar (nunca deve)
function vpKummer(N, xs, p) {
  let s = -sp(N, p);
  for (const x of xs) s += sp(x, p);
  return s % (p - 1) === 0 ? s / (p - 1) : NaN;
}
// controles cruzados: Legendre-por-g e BigInt
function fl(a, q) { let f = Math.floor(a / q); const r = a - f * q; if (r < 0) f--; else if (r >= q) f++; return f; }
function vpLegendre(N, xs, p) { let v = 0; for (let q = p; q <= N; q *= p) { let t = fl(N, q); for (const x of xs) t -= fl(x, q); v += t; } return v; }
function vpBig(N, xs, p) {
  const fat = n => { let f = 1n; for (let i = 2n; i <= BigInt(n); i++) f *= i; return f; };
  let M = fat(N); for (const x of xs) M /= fat(x);
  let v = 0; const bp = BigInt(p); while (M % bp === 0n) { M /= bp; v++; } return v;
}

// ---------- zeta(s) real, s != 1, Euler-Maclaurin ----------
const B2k = [1 / 6, -1 / 30, 1 / 42, -1 / 30, 5 / 66, -691 / 2730, 7 / 6, -3617 / 510];
function zeta(s) {
  const M = 30; let t = 0; for (let n = 1; n < M; n++) t += n ** -s;
  t += M ** (1 - s) / (s - 1) + 0.5 * M ** -s;
  let fat = 1, rising = s;
  for (let k = 1; k <= B2k.length; k++) {
    fat *= (2 * k - 1) * (2 * k);
    if (k > 1) rising *= (s + 2 * k - 3) * (s + 2 * k - 2);
    t += B2k[k - 1] / fat * rising * M ** (-s - 2 * k + 1);
  }
  return t;
}

// ---------- previsoes ----------
const somaRaiz = (th, s) => th.reduce((a, t) => a + t ** s, 0) - 1;
const ci = (th, i) => -zeta(1 / i) * somaRaiz(th, 1 / i);        // coef. de N^(1/i - 1/2)
const lim = th => (th.length - 1) / 2 + ci(th, 2);
const cauda = (th, N, ate = 1e9) => { let s = 0; for (let i = 3; i <= ate && N ** (1 / i) >= 2; i++) s += ci(th, i) * N ** (1 / i - 0.5); return s; };
const pred = (th, N) => lim(th) + cauda(th, N);
// rivais (controle de poder)
const rivalA = (th, N) => 0 + ci(th, 2) + cauda(th, N);                                       // sem (k-1)/2
const rivalB = (th, N) => (th.length - 1) / 2 - zeta(0.5) * (th.reduce((a, t) => a + t, 0) - 1) + cauda(th, N); // sum theta (=1) -> c2=0
const rivalC = (th, N) => lim(th);                                                              // sem cauda

// ---------- medida ----------
function medir(w, n) {
  const m = w.reduce((a, b) => a + b, 0), N = m * n, xs = w.map(x => x * n), r = Math.sqrt(N);
  let S = 0, bad = 0;
  for (let i = 0; i < P.length; i++) {
    const p = P[i];
    if (p > r) break;
    const v = vpKummer(N, xs, p);
    if (Number.isNaN(v)) { bad++; continue; }
    S += LNP[i] * v;
  }
  return { N, C: S / r, bad, xs };
}

function groundTruth() {
  const out = [];
  let ok = true;
  const piDe = x => { let c = 0; for (const p of P) { if (p > x) break; c++; } return c; };
  for (const [x, v] of [[1e6, 78498], [1e7, 664579]]) {
    if (x > SIEVE) continue;
    const got = piDe(x); out.push(`pi(${x.toExponential(0)}) = ${got}, tabelado ${v}: ${got === v ? 'OK' : 'FALHOU'}`); if (got !== v) ok = false;
  }
  const z = zeta(0.5);
  const zok = Math.abs(z + 1.4603545088095868) < 1e-10 && Math.abs(zeta(2) - Math.PI ** 2 / 6) < 1e-10;
  out.push(`zeta(1/2) = ${z.toFixed(13)} (tabelado -1,4603545088096), zeta(2) = ${zeta(2).toFixed(12)} (pi^2/6 = ${(Math.PI ** 2 / 6).toFixed(12)}): ${zok ? 'OK' : 'FALHOU'}`);
  if (!zok) ok = false;
  // Kummer == BigInt exato (multinomiais pequenos)
  let bOK = true, bN = 0;
  for (const xs of [[3, 4], [10, 10], [20, 30, 50], [7, 14, 28], [100, 1], [60, 60, 60, 60], [4, 5], [1, 3, 5]]) {
    const N = xs.reduce((a, b) => a + b, 0);
    for (const p of P) { if (p > N) break; if (vpBig(N, xs, p) !== vpKummer(N, xs, p)) bOK = false; bN++; }
  }
  out.push(`v_p Kummer == BigInt (8 multinomiais, ${bN} pares): ${bOK ? 'OK' : 'FALHOU'}`); if (!bOK) ok = false;
  // Kummer == Legendre-por-g, N ~ 1e9
  let lOK = true, lN = 0;
  for (const xs of [[3e8, 7e8], [4e8, 6e8], [1e8, 2e8, 4e8], [5e8, 7e8, 11e8, 13e8].map(x => x / 4)]) {
    const N = xs.reduce((a, b) => a + b, 0);
    for (const p of P) { if (p > 40000) break; if (vpLegendre(N, xs, p) !== vpKummer(N, xs, p)) lOK = false; lN++; }
  }
  out.push(`v_p Kummer == Legendre-por-g, N ~ 1e9, ${lN} pares: ${lOK ? 'OK' : 'FALHOU'}`); if (!lOK) ok = false;
  // C(N) pequeno por BigInt exato contra Kummer (soma completa)
  {
    const xs = [30, 45], N = 75; let sB = 0, sK = 0;
    for (const p of P) { if (p > Math.sqrt(N)) break; sB += Math.log(p) * Number(vpBig(N, xs, p)); sK += Math.log(p) * vpKummer(N, xs, p); }
    const d = Math.abs(sB - sK); out.push(`C(75) BigInt vs Kummer: dif ${d.toExponential(2)}: ${d < 1e-12 ? 'OK' : 'FALHOU'}`); if (d >= 1e-12) ok = false;
  }
  // identidades da previsao: lim para theta = 1/2 e o valor de C-091 (1,1048986)
  const l = lim([0.5, 0.5]);
  const lok = Math.abs(l - 1.1048986433) < 5e-9;
  out.push(`lim(1/2,1/2) = ${l.toFixed(10)} (esperado 1,1048986434 = 1/2 + eta(1/2)): ${lok ? 'OK' : 'FALHOU'}`); if (!lok) ok = false;
  return { out, ok };
}

function main() {
  const t0 = Date.now();
  const gt = groundTruth();
  console.log('# reproduzir-forma.js - T-301');
  console.log(`modo=${CURTO ? 'curto' : 'completo'} crivo<=${SIEVE} nprimos=${P.length} Node ${process.version}`);
  console.log('## ground truth'); for (const l of gt.out) console.log(l);
  if (!gt.ok) { console.log('GROUND TRUTH FALHOU: nenhum resultado vale'); process.exit(1); }

  const CASOS = [
    ['theta=1/2 [1,1] (ancora C-091)', [1, 1], 'dentro de T-288'],
    ['theta=2/5 [2,3]', [2, 3], 'dentro de T-288'],
    ['theta=3/7 [3,4]', [3, 4], 'dentro de T-288'],
    ['theta=4/9 [4,5]', [4, 5], 'FORA de T-288'],
    ['k=3 [1,3,5]', [1, 3, 5], 'FORA de T-288'],
    ['k=4 [5,7,11,13]', [5, 7, 11, 13], 'FORA de T-288'],
    ['k=5 central [1,1,1,1,1]', [1, 1, 1, 1, 1], 'FORA de T-288'],
  ];
  const OFFS = [0, 7, 13];
  const pc = x => (100 * x).toFixed(3) + '%';
  const f = (x, d = 6) => x.toFixed(d);
  console.log('');
  console.log('## tabela A: C(N) medido contra a previsao. pred = lim + soma_{i>=3} c_i N^(1/i-1/2); c3N = c_3 N^(-1/6) (o termo explicito)');
  console.log('caso | k | N | C | lim | pred | C-lim | c3*N^(-1/6) | C-lim-c3N | C/pred-1 | C/lim-1 | bad');
  const linhas = [];
  for (const [nome, w, dentro] of CASOS) {
    const m = w.reduce((a, b) => a + b, 0), th = w.map(x => x / m), k = w.length;
    for (const alvo of ALVOS) {
      for (const off of OFFS) {
        const n = Math.floor(alvo / m) + off;
        const r = medir(w, n);
        const L = lim(th), Pr = pred(th, r.N), c3N = ci(th, 3) * r.N ** (-1 / 6);
        const rel = r.C / Pr - 1, relL = r.C / L - 1;
        linhas.push({ nome, k, w, dentro, alvo, off, N: r.N, C: r.C, L, Pr, c3N, rel, relL, th });
        console.log(`${nome} | ${k} | ${r.N} | ${f(r.C)} | ${f(L)} | ${f(Pr)} | ${f(r.C - L)} | ${f(c3N)} | ${f(r.C - L - c3N)} | ${pc(rel)} | ${pc(relL)} | ${r.bad}`);
      }
    }
  }

  console.log('');
  console.log('## tabela B: por (caso, escala), media sobre os 3 N: |C/pred-1| medio e maximo; |C/lim-1| medio; residuo C-pred (absoluto) medio e sinal');
  console.log('caso | escala | mean|rel| | max|rel| | mean|relLim| | mean(C-pred) abs');
  for (const [nome] of CASOS) for (const alvo of ALVOS) {
    const g = linhas.filter(l => l.nome === nome && l.alvo === alvo);
    const mean = a => a.reduce((s, x) => s + x, 0) / a.length;
    console.log(`${nome} | ${alvo.toExponential(0)} | ${pc(mean(g.map(l => Math.abs(l.rel))))} | ${pc(Math.max(...g.map(l => Math.abs(l.rel))))} | ${pc(mean(g.map(l => Math.abs(l.relL))))} | ${f(mean(g.map(l => l.C - l.Pr)), 6)}`);
  }

  console.log('');
  console.log('## tabela C: controle de poder. Rejeicao pelo mesmo criterio (|C/prev-1| > 0,5% em N>=1e14; contagem sobre as linhas de N>=1e14)');
  const grandes = linhas.filter(l => l.N >= 1e14);
  const cnt = (fn) => { let rej = 0, mx = 0; for (const l of grandes) { const d = Math.abs(l.C / fn(l.th, l.N) - 1); if (d > 0.005) rej++; mx = Math.max(mx, d); } return `${rej}/${grandes.length} linhas rejeitadas; maior |C/prev-1| = ${pc(mx)}`; };
  console.log(`forma testada (pred)           : ${cnt(pred)}`);
  console.log(`rival (a) sem (k-1)/2          : ${cnt(rivalA)}`);
  console.log(`rival (b) sum theta, c2 = 0    : ${cnt(rivalB)}`);
  console.log(`rival (c) lim sem cauda i>=3   : ${cnt(rivalC)}`);
  // por escala
  for (const alvo of ALVOS) {
    const g = linhas.filter(l => l.alvo === alvo);
    const c = fn => { let rej = 0; for (const l of g) if (Math.abs(l.C / fn(l.th, l.N) - 1) > 0.005) rej++; return rej; };
    console.log(`escala ${alvo.toExponential(0)}: rejeitadas (>0,5%) pred ${c(pred)}/${g.length}, (a) ${c(rivalA)}/${g.length}, (b) ${c(rivalB)}/${g.length}, (c) ${c(rivalC)}/${g.length}`);
  }

  console.log('');
  console.log('## criterio pre-registrado');
  const bigs = linhas.filter(l => l.N >= 1e13);
  const maxRel = Math.max(...bigs.map(l => Math.abs(l.rel)));
  const sucesso = maxRel <= 0.003;
  const morteA = grandes.some(l => Math.abs(l.rel) > 0.005);
  // deriva sistematica: mesmo sinal e |mean rel| crescente nas 3 maiores escalas em TODAS as configuracoes
  const tres = ALVOS.slice(-3);
  let derivaTodas = true;
  for (const [nome] of CASOS) {
    const medias = tres.map(a => { const g = linhas.filter(l => l.nome === nome && l.alvo === a); return g.reduce((s, l) => s + l.rel, 0) / g.length; });
    const mesmoSinal = medias.every(x => x > 0) || medias.every(x => x < 0);
    const cresce = Math.abs(medias[0]) < Math.abs(medias[1]) && Math.abs(medias[1]) < Math.abs(medias[2]);
    console.log(`${nome}: media(rel) nas 3 maiores escalas = ${medias.map(pc).join(' , ')}; mesmo sinal ${mesmoSinal}; crescente ${cresce}`);
    if (!(mesmoSinal && cresce)) derivaTodas = false;
  }
  console.log(`N >= 1e13: ${bigs.length} linhas, max |C/pred-1| = ${pc(maxRel)}; limiar 0,300%: ${sucesso ? 'CUMPRIDO' : 'NAO CUMPRIDO'}`);
  console.log(`morte (a) |C/pred-1| > 0,5% em N>=1e14: ${morteA ? 'DISPAROU' : 'nao disparou'}`);
  console.log(`morte (b) deriva sistematica em todas as configuracoes: ${derivaTodas ? 'DISPAROU' : 'nao disparou'}`);
  console.log(`estado_execucao: ${sucesso && !morteA && !derivaTodas ? 'passou' : 'falhou'}`);
  console.log(`tempo ${(Date.now() - t0) / 1000} s (nao e criterio)`);
}
module.exports = { vpKummer, vpLegendre, vpBig, zeta, lim, pred, ci, cauda, medir, groundTruth, main };
if (require.main === module) main();
