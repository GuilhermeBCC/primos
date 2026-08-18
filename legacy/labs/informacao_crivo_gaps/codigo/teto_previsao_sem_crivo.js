#!/usr/bin/env node
/**
 * OBJETIVO DO DONO: prever o proximo primo a partir dos primos anteriores,
 * SEM usar o crivo.
 *
 * Formalizacao em NIVEIS de acesso (o que o preditor pode computar):
 *
 *   L0  serie temporal pura : so p_n e o historico de gaps. Nenhuma aritmetica
 *                             sobre candidatos.
 *   L1  + roda W=30         : pode testar gcd(c,30)=1. Equivale a crivo por
 *                             {2,3,5} apenas — "sem crivo" no sentido usual.
 *   L2  + crivo parcial ate y
 *   L3  crivo completo ate sqrt(c)  -> exato por construcao
 *
 * Mede top-1 / top-3 / MAE de cada nivel. A diferenca L1 -> L2 -> L3 e
 * exatamente "quanto do acerto e o crivo".
 *
 * Preditor em cada nivel: o PRIMEIRO candidato sobrevivente apos p_n.
 * Adicionalmente em L1: preditor condicional aprendido (p_n mod 30, gap
 * anterior) com split treino/teste — testa se o HISTORICO ajuda alem da roda.
 */

const N0 = 9999999990;      // divisivel por 30
const L = 9e7;
const TURNS = L / 30;
const SPOKES = [1, 7, 11, 13, 17, 19, 23, 29];
const NIVEIS_Y = [5, 31, 211, 2311, 11701, 30011];
const L2C = Math.log(2), b2 = x => Math.log(x) / L2C;

const RAIZ = Math.ceil(Math.sqrt(N0 + L)) + 10;
const ehP = new Uint8Array(RAIZ + 1).fill(1); ehP[0] = ehP[1] = 0;
for (let i = 2; i * i <= RAIZ; i++) if (ehP[i]) for (let j = i * i; j <= RAIZ; j += i) ehP[j] = 0;
const PRIMOS = []; for (let i = 7; i <= RAIZ; i++) if (ehP[i]) PRIMOS.push(i);

console.log('[EXPERIMENTO] Teto de previsao do proximo primo por nivel de acesso');
console.log(`janela [${N0.toExponential(4)}, ${(N0 + L).toExponential(4)})  |  sqrt = ${Math.round(Math.sqrt(N0 + L))}`);
console.log(`ln(x) = ${Math.log(N0).toFixed(3)}   densidade entre coprimos a 30 = ${(3.75 / Math.log(N0)).toFixed(4)}\n`);

const idxSpoke = new Int8Array(30).fill(-1);
SPOKES.forEach((s, j) => idxSpoke[s] = j);

// marcacao incremental com snapshots
const mask = new Uint8Array(TURNS);
const snaps = new Map();
snaps.set(5, mask.slice());              // L1: roda pura, nada morto alem de 2,3,5
let pi = 0;
for (const y of NIVEIS_Y) {
  if (y === 5) continue;
  while (pi < PRIMOS.length && PRIMOS[pi] <= y) {
    const q = PRIMOS[pi++];
    for (let m = Math.ceil(N0 / q) * q; m < N0 + L; m += q) {
      const j = idxSpoke[m % 30];
      if (j >= 0) mask[((m - (m % 30)) - N0 + (N0 % 30)) / 30 | 0] |= (1 << j);
    }
  }
  snaps.set(y, mask.slice());
}
while (pi < PRIMOS.length) {
  const q = PRIMOS[pi++];
  for (let m = Math.ceil(N0 / q) * q; m < N0 + L; m += q) {
    const j = idxSpoke[m % 30];
    if (j >= 0) mask[((m - (m % 30)) - N0 + (N0 % 30)) / 30 | 0] |= (1 << j);
  }
}
const comp = mask;   // bit=1 => composto (verdade)

// lista de primos da janela
const primos = [];
for (let t = 0; t < TURNS; t++) {
  const m = comp[t];
  for (let j = 0; j < 8; j++) if (!((m >> j) & 1)) primos.push(N0 + t * 30 + SPOKES[j]);
}
console.log(`T0 GROUND TRUTH (§30): ${primos.length.toLocaleString('pt-BR')} primos na janela`);
const dObs = primos.length / L, dTeo = 1 / Math.log(N0 + L / 2);
console.log(`  densidade/TNP = ${(dObs / dTeo).toFixed(5)}  ${Math.abs(dObs / dTeo - 1) < 0.02 ? 'OK' : 'FALHOU'}\n`);
if (Math.abs(dObs / dTeo - 1) >= 0.02) process.exit(1);

// helpers de navegacao
function vivoEm(snap, v) {                    // v coprimo a 30 e vivo no nivel?
  const r = v % 30, j = idxSpoke[r];
  if (j < 0) return false;
  return !((snap[(v - r - N0 + (N0 % 30)) / 30 | 0] >> j) & 1);
}
function proxSobrevivente(snap, p) {          // primeiro candidato > p vivo
  let v = p + 1;
  while (v < N0 + L) { if (idxSpoke[v % 30] >= 0 && vivoEm(snap, v)) return v; v++; }
  return -1;
}
function rankSobreviventes(snap, p, k) {      // k primeiros vivos
  const out = []; let v = p + 1;
  while (v < N0 + L && out.length < k) { if (idxSpoke[v % 30] >= 0 && vivoEm(snap, v)) out.push(v); v++; }
  return out;
}

// ── avaliacao por nivel ───────────────────────────────────────────────
const MARGEM = 200000;   // evita borda
const ini = 1, fim = primos.length - 2;
console.log('='.repeat(94));
console.log('TOP-1 / TOP-3 / MAE do preditor "primeiro sobrevivente" por nivel de acesso');
console.log('='.repeat(94));
console.log(' nivel |      y | primos usados | I(y) bits |   top-1 |   top-3 |    MAE | testes p/ acerto');
console.log('-'.repeat(94));

function infoCrivo(y) { let s = 0; for (const p of [2, 3, 5]) s += -b2((p - 1) / p); for (const p of PRIMOS) { if (p > y) break; s += -b2((p - 1) / p); } return s; }

const resultados = [];
for (const y of NIVEIS_Y) {
  const snap = snaps.get(y);
  let ok1 = 0, ok3 = 0, soma = 0, n = 0, posSoma = 0;
  for (let i = ini; i < fim; i++) {
    const p = primos[i], real = primos[i + 1];
    if (p < N0 + MARGEM || p > N0 + L - MARGEM) continue;
    const cands = rankSobreviventes(snap, p, 3);
    if (!cands.length) continue;
    n++;
    if (cands[0] === real) ok1++;
    if (cands.includes(real)) ok3++;
    soma += Math.abs(cands[0] - real);
    // quantos candidatos ate acertar
    let pos = 1, v = p + 1;
    while (v < real) { if (idxSpoke[v % 30] >= 0 && vivoEm(snap, v)) pos++; v++; }
    posSoma += pos;
  }
  let np = 0; for (const q of PRIMOS) { if (q > y) break; np++; }
  const r = { y, np, Iy: infoCrivo(y), top1: ok1 / n, top3: ok3 / n, mae: soma / n, testes: posSoma / n, n };
  resultados.push(r);
  console.log(
    (y === 5 ? '  L1  ' : '  L2  ').padEnd(6) + ' |' + String(y).padStart(7) + ' |' +
    String(np + 3).padStart(14) + ' |' + r.Iy.toFixed(4).padStart(10) + ' |' +
    (100 * r.top1).toFixed(2).padStart(7) + '%|' + (100 * r.top3).toFixed(2).padStart(7) + '%|' +
    r.mae.toFixed(3).padStart(7) + ' |' + r.testes.toFixed(3).padStart(17));
}
console.log('  L3   |   sqrt |         9.592 |   ~7.02   |  100.00%|  100.00%|  0.000 |            1.000');

// ── L0/L1: o HISTORICO ajuda alem da roda? ────────────────────────────
console.log('\n' + '='.repeat(94));
console.log('L0/L1 — o historico de gaps carrega algo alem da roda? (split treino/teste)');
console.log('='.repeat(94));

// gaps entre primos consecutivos, e o "gap em passos de roda"
const passos = [];   // quantos candidatos coprimos a 30 pulados ate o proximo primo
const ctx = [];      // contexto: (p mod 30, passo anterior capado)
const snapL1 = snaps.get(5);
for (let i = ini; i < fim; i++) {
  const p = primos[i], real = primos[i + 1];
  if (p < N0 + MARGEM || p > N0 + L - MARGEM) continue;
  let pos = 1, v = p + 1;
  while (v < real) { if (idxSpoke[v % 30] >= 0) pos++; v++; }
  passos.push(Math.min(pos, 15));
  ctx.push(idxSpoke[p % 30]);
}
const M = passos.length, corte = Math.floor(M / 2);
const CAPP = 16;

function avaliaCond(usaCtx, usaPrev) {
  const K = (usaCtx ? 8 : 1) * (usaPrev ? CAPP : 1);
  const cnt = new Int32Array(K * CAPP);
  const key = i => (usaCtx ? ctx[i] : 0) * (usaPrev ? CAPP : 1) + (usaPrev ? passos[i - 1] : 0);
  for (let i = Math.max(1, 1); i < corte; i++) cnt[key(i) * CAPP + passos[i]]++;
  // modo por contexto
  const modo = new Int32Array(K);
  for (let k = 0; k < K; k++) {
    let best = 0, bi = 1;
    for (let g = 1; g < CAPP; g++) if (cnt[k * CAPP + g] > best) { best = cnt[k * CAPP + g]; bi = g; }
    modo[k] = bi;
  }
  let ok = 0, mae = 0, n = 0, ll = 0;
  for (let i = corte; i < M; i++) {
    const k = key(i); let tot = 0;
    for (let g = 1; g < CAPP; g++) tot += cnt[k * CAPP + g];
    const pr = (cnt[k * CAPP + passos[i]] + 0.5) / (tot + CAPP * 0.5);
    ll -= b2(pr);
    if (modo[k] === passos[i]) ok++;
    mae += Math.abs(modo[k] - passos[i]); n++;
  }
  return { top1: ok / n, mae: mae / n, ll: ll / n };
}

const base = avaliaCond(false, false);
const cRoda = avaliaCond(true, false);
const cPrev = avaliaCond(false, true);
const cAmbos = avaliaCond(true, true);
console.log('  modelo (unidade = PASSOS na roda, nao unidades)          top-1     MAE   log-loss(bits)');
console.log('-'.repeat(94));
for (const [nome, r] of [['marginal (so a distribuicao de passos)', base],
['+ classe residual de p_n mod 30 (LOS)', cRoda],
['+ passo anterior (historico)', cPrev],
['+ ambos', cAmbos]]) {
  console.log('  ' + nome.padEnd(48) + (100 * r.top1).toFixed(2).padStart(8) + '%' +
    r.mae.toFixed(4).padStart(8) + r.ll.toFixed(5).padStart(15));
}
console.log(`\n  ganho de informacao do historico: ${(base.ll - cAmbos.ll).toFixed(5)} bits/predicao`);

console.log('\n' + '='.repeat(94));
console.log('LEITURA');
console.log('='.repeat(94));
const l1 = resultados[0], lTop = resultados[resultados.length - 1];
console.log(`  L1 (so a roda, SEM crivo) : top-1 = ${(100 * l1.top1).toFixed(2)}%   MAE = ${l1.mae.toFixed(2)}   testes/acerto = ${l1.testes.toFixed(2)}`);
console.log(`  L2 (crivo ate ${lTop.y})    : top-1 = ${(100 * lTop.top1).toFixed(2)}%   MAE = ${lTop.mae.toFixed(2)}   testes/acerto = ${lTop.testes.toFixed(2)}`);
console.log(`  razao de acerto L2/L1     : ${(lTop.top1 / l1.top1).toFixed(2)}x`);
console.log(`  o crivo entrega           : ${(100 * (lTop.top1 - l1.top1)).toFixed(2)} pontos percentuais dos ${(100 * lTop.top1).toFixed(2)} totais`);
