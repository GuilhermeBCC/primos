// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.op1063.ciclo-unico
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-07
// atualizado_em: 2026-12-07
// Triagem da OP-1063: em quantos ciclos caem as sementes usadas nos scripts, e qual a fração do ciclo abaixo de p.
// Detecção de ciclo por Brent sobre f(s) = (s*1103515245+12345) % 2^31 em Number (a forma dos scripts).
// Uso: node op1063/ciclo-unico.js
const f = s => (s * 1103515245 + 12345) % 2147483648;
function brent(x0) { let pot = 1, lam = 1, t = x0, h = f(x0); while (t !== h) { if (pot === lam) { t = h; pot *= 2; lam = 0; } h = f(h); lam++; }
  let a = x0, b = x0; for (let i = 0; i < lam; i++) b = f(b); let mu = 0; while (a !== b) { a = f(a); b = f(b); mu++; } let m = a, x = f(a); while (x !== a) { if (x < m) m = x; x = f(x); } return { lam, mu, rep: m }; }
const sementes = []; for (let s = 1; s <= 200; s++) for (const n of [40, 100, 200, 300]) sementes.push(s * 7919 + n);
sementes.push(1, 2, 7, 99, 777, 2026, 2027, 2028, 2029, 2030, 4242, 12345, 12545, 999, 2126, 77);
const ciclos = new Map(); let muMax = 0;
for (const s of sementes) { const r = brent(s); muMax = Math.max(muMax, r.mu); const k = r.rep + ':' + r.lam; ciclos.set(k, (ciclos.get(k) || 0) + 1); }
console.log(`sementes ${sementes.length}; ciclos distintos ${ciclos.size}; maior pré-período ${muMax}`); for (const [k, c] of ciclos) console.log(`  ciclo rep:período ${k} ← ${c} sementes`);
for (const k of ciclos.keys()) { const [rep, lam] = k.split(':').map(Number); let x = rep; const fr = [0.3, 0.5, 0.7, 0.9].map(() => 0);
  for (let i = 0; i < lam; i++) { x = f(x); [0.3, 0.5, 0.7, 0.9].forEach((p, j) => { if (x / 2147483648 < p) fr[j]++; }); }
  console.log(`  ciclo ${k}: fração < p para p = 0.3, 0.5, 0.7, 0.9: ${fr.map(c => (c / lam).toFixed(4)).join(', ')}`); }
// sementes que caem nos ciclos curtos, e as sementes nomeadas nos scripts
for (const s of sementes) { const r = brent(s); if (r.lam !== 10466 || [1, 2, 7, 99, 777, 2026, 2027, 2028, 2029, 2030, 4242, 12345, 12545, 999, 2126, 77].includes(s)) console.log(`  semente ${s}: período ${r.lam}, pré-período ${r.mu}`); }
