// OP-022 — Curva de margem mínima de Nicolas (2º termômetro de θ=1/2, independente de C-040).
//
// Nicolas (1983): RH ⟺ N_k/φ(N_k) > e^γ·ln ln N_k para TODO primorial N_k = ∏_{i≤k} p_i.
//   margem(k) = N_k/φ(N_k) − e^γ·ln ln N_k   (deve ser > 0 sob RH; k=2 dá +1.96).
// N_k/φ(N_k)=∏ p/(p-1) e ln N_k=Σ ln p (θ(p_k)) — ambos incrementais, sem formar N_k.
// Sob RH a margem decai como ~(ln N_k)^{-1/2}. Medimos o expoente β: margem ~ (ln N_k)^{-β}.
// Kahan/compensated sum para Σ ln p nessa escala (recomendação do Guilherme).

'use strict';
const GAMMA = 0.5772156649015328606;
const EG = Math.exp(GAMMA);                 // e^γ ≈ 1.78107

function sieve(L){const s=new Uint8Array(L+1),p=[];for(let i=2;i<=L;i++){if(!s[i]){p.push(i);for(let j=i*i;j<=L;j+=i)s[j]=1;}}return p;}

const X = 2e7;
console.time('sieve');
const primes = sieve(X);
console.timeEnd('sieve');
console.log('primos ≤', X.toExponential(0), '=', primes.length.toLocaleString(), 'primoriais\n');

let ratio = 1;                 // N_k/φ(N_k)
let lnN = 0, comp = 0;         // Σ ln p com compensação de Kahan
let minMargin = Infinity, minAtLnN = 0, minAtPk = 0;
let allPositive = true, firstViol = null;
const decadeMin = new Map();   // floor(log10(lnN)) -> {min, lnN, pk}
const samples = [];            // (lnN, margin) log-espaçados p/ fit denso
let nextSampleLnN = 2, sampleMul = Math.pow(10, 0.1);

for (let k = 0; k < primes.length; k++) {
  const p = primes[k];
  ratio *= p / (p - 1);
  const y = Math.log(p) - comp, t = lnN + y; comp = (t - lnN) - y; lnN = t;   // Kahan
  if (lnN <= Math.E) continue;                          // ln ln N precisa de lnN>1
  const margin = ratio - EG * Math.log(lnN);
  if (margin <= 0 && firstViol === null) { allPositive = false; firstViol = { pk: p, k: k + 1, margin }; }
  if (margin < minMargin) { minMargin = margin; minAtLnN = lnN; minAtPk = p; }
  const d = Math.floor(Math.log10(lnN));
  const cur = decadeMin.get(d);
  if (!cur || margin < cur.min) decadeMin.set(d, { min: margin, lnN, pk: p });
  if (lnN >= nextSampleLnN) { samples.push([lnN, margin]); nextSampleLnN *= sampleMul; }
}

// --- consistência com RH ---
console.log('Nicolas > 0 em TODOS os', primes.length.toLocaleString(), 'primoriais?',
  allPositive ? '✅ SIM (0 violações — consistente com RH)' : ('❌ VIOLAÇÃO em p=' + firstViol.pk));
console.log('margem mínima global:', minMargin.toFixed(6), '@ ln N =', minAtLnN.toFixed(1), '(p_k =', minAtPk + ')\n');

// --- margem mínima por década de ln N ---
console.log('  década(log10 lnN) |  ln N_k   |  margem mínima');
const decs = [...decadeMin.keys()].sort((a, b) => a - b);
for (const d of decs) { const e = decadeMin.get(d); console.log('        10^' + d + '          | ' + e.lnN.toExponential(2) + ' | ' + e.min.toFixed(6)); }

// --- fit do expoente de decaimento: log(margem_min) = log c − β·log(ln N) ---
function fitBeta(pts) { // pts: [lnN, margin] com margin>0
  const P = pts.filter(([x, m]) => m > 0);
  let n = P.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
  for (const [x, m] of P) { const lx = Math.log(x), ly = Math.log(m); sx += lx; sy += ly; sxx += lx * lx; sxy += lx * ly; }
  const slope = (n * sxy - sx * sy) / (n * sxx - sx * sx);
  return -slope; // β
}
const betaDecade = fitBeta(decs.map(d => { const e = decadeMin.get(d); return [e.lnN, e.min]; }));
// envelope: mínimos correntes (running min) amostrados — decaimento mais limpo que a série bruta
const envelope = []; let rm = Infinity;
for (const [x, m] of samples) { if (m < rm) { rm = m; envelope.push([x, rm]); } }
const betaEnv = fitBeta(envelope);

console.log('\n--- expoente de decaimento β (margem ~ (ln N)^{-β}) ---');
console.log('  β (mínimos por década):', betaDecade.toFixed(4));
console.log('  β (envelope running-min):', betaEnv.toFixed(4));
console.log('  Predição RH: β = 0.5');
console.log('  VEREDITO:', Math.abs(betaEnv - 0.5) < 0.1
  ? '✅ β ≈ 0.5 — 2º termômetro consistente com RH (independente do M₂/C-040)'
  : '⚠️ β distante de 0.5 — investigar (escala finita? efeito de borda?)');
