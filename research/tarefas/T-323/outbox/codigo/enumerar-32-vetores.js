// Enumera os 32 vetores (c3,c4,c7,c8,c15) em {0,1}^5, confere que (u,t1) e injetivo (criterio de morte 4 da T-323),
// e conta quantos dos 32 padroes ocorrem entre os primos 11<=p<=PMAX (padrao medido de (c3,c4,c7,c8,c15) por Legendre/Kronecker).
// Uso: node enumerar-32-vetores.js [PMAX=3000]
// u = c4 + 2 c3 + 2 c7 + 4 c15 ; t1 = c8 + 2 c7 + c4   (passos 2 e 4 da prova; formulas de F3)
'use strict';
const PMAX = Number(process.argv[2] || 3000);
function principal() {
// Ground truth: pi(10^6) = 78498 (AGENTS-papel sec. 3), pi(3000) = 430
function crivo(N) { const s = new Uint8Array(N + 1); s[0] = s[1] = 1; for (let i = 2; i * i <= N; i++) if (!s[i]) for (let j = i * i; j <= N; j += i) s[j] = 1; return s; }
const S = crivo(1000000); let pi6 = 0; for (let i = 2; i <= 1000000; i++) if (!S[i]) pi6++;
let pi3000 = 0; for (let i = 2; i <= 3000; i++) if (!S[i]) pi3000++;
console.log(`ground truth: pi(10^6)=${pi6} (esperado 78498) ${pi6 === 78498 ? 'OK' : 'FALHOU'}; pi(3000)=${pi3000} (esperado 430) ${pi3000 === 430 ? 'OK' : 'FALHOU'}`);
if (pi6 !== 78498 || pi3000 !== 430) process.exit(2);

// (1) enumeracao dos 32 vetores
const vetores = [];
for (let m = 0; m < 32; m++) vetores.push({ c3: m & 1, c4: (m >> 1) & 1, c7: (m >> 2) & 1, c8: (m >> 3) & 1, c15: (m >> 4) & 1 });
const uT = v => ({ u: v.c4 + 2 * v.c3 + 2 * v.c7 + 4 * v.c15, t1: v.c8 + 2 * v.c7 + v.c4 });
const chave = v => { const { u, t1 } = uT(v); return `${u},${t1}`; };
const mapa = new Map(); let colisoes = 0;
for (const v of vetores) { const k = chave(v); if (mapa.has(k)) { colisoes++; console.log('COLISAO', k, mapa.get(k), v); } else mapa.set(k, v); }
console.log(`vetores: ${vetores.length}; pares (u,t1) distintos: ${mapa.size}; colisoes: ${colisoes}`);
// decodificador (u,t1) -> vetor, o do passo 4 da prova, e ida-e-volta nos 32
const dec = (u, t1) => { const c4 = ((u % 2) + 2) % 2, c8 = (((t1 - c4) % 2) + 2) % 2, c7 = (t1 - c4 - c8) / 2, v = (u - c4) / 2, c3 = (((v - c7) % 2) + 2) % 2, c15 = (v - c7 - c3) / 2; return { c3, c4, c7, c8, c15 }; };
let ida = 0; for (const v of vetores) { const { u, t1 } = uT(v), d = dec(u, t1); if (JSON.stringify(d) !== JSON.stringify(v)) { ida++; console.log('FALHA decodificar', v, d); } }
console.log(`decodificar(u,t1) devolve o vetor original nos 32: falhas ${ida}`);
console.log(`faixa de u: ${Math.min(...vetores.map(v => uT(v).u))}..${Math.max(...vetores.map(v => uT(v).u))}; faixa de t1: ${Math.min(...vetores.map(v => uT(v).t1))}..${Math.max(...vetores.map(v => uT(v).t1))}`);

// (2) padroes medidos nos primos 11<=p<=PMAX: c_D = (1 - (D/p))/2 por Euler (p ~ 3000, sem estouro em Number)
const pw = (b, e, m) => { let r = 1; b %= m; while (e > 0) { if (e & 1) r = (r * b) % m; b = (b * b) % m; e >>= 1; } return r; };
const leg = (D, p) => { const a = ((D % p) + p) % p; if (a === 0) return 0; return pw(a, (p - 1) / 2, p) === 1 ? 1 : -1; };
const c = (D, p) => (1 - leg(D, p)) / 2;
const cont = new Map(), menor = new Map(); let np = 0;
for (let p = 11; p <= PMAX; p++) { if (S[p]) continue; np++; const v = { c3: c(-3, p), c4: c(-4, p), c7: c(-7, p), c8: c(-8, p), c15: c(-15, p) }; const k = `${v.c3}${v.c4}${v.c7}${v.c8}${v.c15}`; cont.set(k, (cont.get(k) || 0) + 1); if (!menor.has(k)) menor.set(k, p); }
console.log(`primos 11<=p<=${PMAX}: ${np}; padroes (c3 c4 c7 c8 c15) distintos ocorridos: ${cont.size} de 32`);
const ausentes = vetores.map(v => `${v.c3}${v.c4}${v.c7}${v.c8}${v.c15}`).filter(k => !cont.has(k));
console.log(`padroes ausentes: ${ausentes.length} ${JSON.stringify(ausentes)}`);
for (const k of [...cont.keys()].sort()) console.log(`  ${k}: ${cont.get(k)} primos, menor p = ${menor.get(k)}`);
// controle: soma das contagens = np
console.log(`controle: soma das contagens ${[...cont.values()].reduce((a, b) => a + b, 0)} == ${np}`);
}
module.exports = { principal };
if (require.main === module) principal();
