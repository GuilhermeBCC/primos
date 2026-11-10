// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.piso-moon-moser
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-10
// atualizado_em: 2026-11-10
// Pergunta do Guilherme (2026-11-10): onde os polinomios ajudam a achar o clique maximo. Hipotese: os coeficientes baixos
// do polinomio de cliques (c1 = n, c2 = m, c3 = t, c4 = q) forcam um PISO para omega pela desigualdade de Moon-Moser
// rho_j >= (j^2 rho_{j-1} - n)/(j^2 - 1), rho_j = c_{j+1}/c_j, valida quando c_j > 0 (forma de Bollobas-Nikiforov,
// arXiv:1001.2073, Fact 2, com s = j-1, t = j). Lado direito > 0 => c_{j+1} > 0 => omega >= j+1.
// Pisos: MM2 (so n, m; iterado), Turan ceil(n^2/(n^2-2m)), MM3 (n, m, t exatos), MM4 (n, m, t, q exatos),
// a=1 da zona (todo k, exponencial; e k <= 5, polinomial), a<=1 com k <= 5 (grupo com 0 ausentes vale k, com 1 vale k-1),
// n - cob (cobertura gulosa das ausentes) e max(MM4, n - cob).
// Iteracao em fracoes exatas (BigInt). Para com erro se algum piso passar de omega.
// Uso: node piso-moon-moser.js todos 6 | todos 7 | amostra <n> <Q> | densa <n> <Q>
//   amostra: densidade de arestas sorteada por grafo em (0,1); densa: densidade sorteada em [0.70, 0.95). mulberry32.
'use strict';
const modo = process.argv[2] || 'todos', n = +(process.argv[3] || 6), Q = +(process.argv[4] || 0);
const NG = 1 << n, L = 'ABCDEFGHIJKLMNOP';
const P = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) P.push([i, j]);
const PC = new Uint8Array(1 << 16); for (let x = 1; x < PC.length; x++) PC[x] = PC[x >> 1] + (x & 1);
const pc = x => PC[x & 0xffff] + PC[x >>> 16];
function rng(s) { return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const gcd = (a, b) => { a = a < 0n ? -a : a; while (b) [a, b] = [b, a % b]; return a; };
// Iteracao de Moon-Moser a partir de rho_{s} = num/den exato (c_{s+1} > 0 conhecido, entao omega >= s+1).
// Para j = s+1, s+2, ...: L_j = (j^2 L_{j-1} - n)/(j^2 - 1). Se L_j > 0, omega >= j+1 e c_{j+1} > 0 (hipotese do passo seguinte).
function iterarMM(s, num, den) {
  let piso = s + 1, N = BigInt(n);
  for (let j = s + 1; j <= n + 1; j++) {
    const J2 = BigInt(j * j);
    num = J2 * num - N * den; den = (J2 - 1n) * den; const g = gcd(num, den); if (g > 1n) { num /= g; den /= g; }
    if (num <= 0n) break; piso = j + 1;
  }
  return piso;
}
const nomes = ['MM2', 'Turan', 'MM3', 'MM4', 'a1 todo k', 'a1 k<=5', 'a<=1 k<=5', 'n-cob', 'max(MM4,n-cob)'];
const st = {}; for (const k of nomes) st[k] = { acerta: 0, pior: -1, ex: '', hist: new Map() };
const cmp = { mm3MelhorCob: 0, cobMelhorMm3: 0, mm4MelhorCob: 0, cobMelhorMm4: 0, mm4MelhorMm3: 0, mm2DifTuran: 0, cadeia3AbaixoMm2: 0, cadeia4AbaixoMm3: 0,
  maxMm4CobMelhorQueCob: 0, exMm4: '' };
const H = new Int32Array(n), a = new Uint8Array(NG);
const r = rng((modo === 'densa' ? 909 : 808) + n);
const total = modo === 'todos' ? 2 ** P.length : Q;
if (modo === 'todos' && n > 7) throw new Error('todos so ate n = 7');
const aus = () => { const s = []; for (const [u, v] of P) if (H[u] >> v & 1) s.push(L[u] + L[v]); return s.join(','); };
function cobGulosa() { const Hc = Array.from(H); let c = 0; for (;;) { let b = -1, d = 0; for (let v = 0; v < n; v++) { const x = pc(Hc[v]); if (x > d) { d = x; b = v; } }
  if (b < 0) return c; c++; for (let v = 0; v < n; v++) Hc[v] &= ~(1 << b); Hc[b] = 0; } }
for (let it = 0; it < total; it++) {
  H.fill(0);
  if (modo === 'todos') { let g = it; for (let i = 0; i < P.length; i++, g = Math.floor(g / 2)) if (g % 2) { const [u, v] = P[i]; H[u] |= 1 << v; H[v] |= 1 << u; } }
  else { const p = modo === 'densa' ? 0.70 + 0.25 * r() : r(); for (const [u, v] of P) if (r() >= p) { H[u] |= 1 << v; H[v] |= 1 << u; } } // H = ausentes
  // varredura de todos os grupos: a[S] = ausentes dentro de S
  let w = 1, t = 0, q = 0, a1all = 0, a1k5 = 0, a0k5 = 1, mAus = 0; a[0] = 0;
  for (let v = 0; v < n; v++) mAus += pc(H[v]); mAus /= 2;
  for (let S = 1; S < NG; S++) { const v = 31 - Math.clz32(S & -S), R = S & (S - 1); const x = a[R] + pc(H[v] & R); a[S] = x;
    if (x > 1) continue; const k = PC[S & 0xffff] + PC[S >>> 16];
    if (x === 0) { if (k > w) w = k; if (k <= 5 && k > a0k5) a0k5 = k; if (k === 3) t++; else if (k === 4) q++; }
    else { if (k - 1 > a1all) a1all = k - 1; if (k <= 5 && k - 1 > a1k5) a1k5 = k - 1; } }
  const m = n * (n - 1) / 2 - mAus;
  // pisos
  const N = BigInt(n), M = BigInt(m), T = BigInt(t), Qb = BigInt(q);
  const base = m > 0 ? 2 : 1;
  const mm2 = m > 0 ? iterarMM(1, M, N) : 1;                      // rho_1 = m/n
  const turan = Number((N * N + (N * N - 2n * M) - 1n) / (N * N - 2n * M)); // ceil(n^2/(n^2-2m))
  const c3 = t > 0 ? iterarMM(2, T, M) : base;                    // rho_2 = t/m
  const c4 = q > 0 ? iterarMM(3, Qb, T) : (t > 0 ? 3 : base);     // rho_3 = q/t
  if (c3 < mm2) cmp.cadeia3AbaixoMm2++; if (c4 < c3) cmp.cadeia4AbaixoMm3++;
  const mm3 = Math.max(mm2, c3), mm4 = Math.max(mm3, c4);
  const cob = n - cobGulosa();
  const val = { 'MM2': mm2, 'Turan': turan, 'MM3': mm3, 'MM4': mm4, 'a1 todo k': Math.max(1, a1all), 'a1 k<=5': Math.max(1, a1k5), 'a<=1 k<=5': Math.max(a0k5, a1k5), 'n-cob': cob, 'max(MM4,n-cob)': Math.max(mm4, cob) };
  for (const k of nomes) { const pz = val[k], f = w - pz;
    if (f < 0) throw new Error(`piso ${k} = ${pz} > omega = ${w} em [${aus()}]`);
    const s = st[k]; if (f === 0) s.acerta++; s.hist.set(f, (s.hist.get(f) || 0) + 1);
    if (f > s.pior) { s.pior = f; s.ex = `omega=${w} piso=${pz} m=${m} t=${t} q=${q} ausentes=[${aus()}]`; } }
  if (mm2 !== turan) cmp.mm2DifTuran++;
  if (mm3 > cob) cmp.mm3MelhorCob++; if (cob > mm3) cmp.cobMelhorMm3++;
  if (mm4 > cob) cmp.mm4MelhorCob++; if (cob > mm4) cmp.cobMelhorMm4++;
  if (mm4 > mm3) cmp.mm4MelhorMm3++;
  if (Math.max(mm4, cob) > cob) { cmp.maxMm4CobMelhorQueCob++; if (!cmp.exMm4) cmp.exMm4 = `omega=${w} MM4=${mm4} n-cob=${cob} m=${m} t=${t} q=${q} ausentes=[${aus()}]`; }
}
console.log(`modo=${modo} n=${n} grafos=${total}${modo === 'todos' ? ' (todos os rotulados)' : modo === 'densa' ? ' (amostra, p em [0.70,0.95))' : ' (amostra, p sorteado em (0,1))'}`);
console.log('piso | acerta omega | pior folga omega-piso | distribuicao da folga');
for (const k of nomes) { const s = st[k]; console.log(`${k} | ${s.acerta}/${total} | ${s.pior} | ${JSON.stringify(Object.fromEntries([...s.hist].sort((x, y) => x[0] - y[0])))}`);
  console.log(`   pior exemplo: ${s.ex}`); }
console.log(`CONFERE MM2 != Turan: ${cmp.mm2DifTuran} | cadeia de t abaixo de MM2: ${cmp.cadeia3AbaixoMm2} | cadeia de q abaixo de MM3: ${cmp.cadeia4AbaixoMm3}`);
console.log(`COMPARA MM3 > n-cob: ${cmp.mm3MelhorCob} | n-cob > MM3: ${cmp.cobMelhorMm3} | MM4 > n-cob: ${cmp.mm4MelhorCob} | n-cob > MM4: ${cmp.cobMelhorMm4} | MM4 > MM3: ${cmp.mm4MelhorMm3}`);
console.log(`max(MM4, n-cob) melhora n-cob em ${cmp.maxMm4CobMelhorQueCob} grafos; exemplo: ${cmp.exMm4 || '-'}`);
