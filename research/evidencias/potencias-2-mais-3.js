// research-meta
// id: research.evidencias.potencias-2-mais-3
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-02
// atualizado_em: 2026-11-02
// Ideia do Guilherme: quando 2^n + 3 é primo? Confere a tabela dele (n = 0..35), estende até N,
// e mede os "bloqueios" por primos pequenos: se 2^n + 3 ≡ 0 (mod q) para n numa classe fixa,
// esses n nunca dão primo (a não ser que 2^n + 3 = q).
const N = +(process.argv[2] || 120);
function ehPrimo(x) { // Miller-Rabin determinístico para x < 3.3e24 com estas bases
  if (x < 2n) return false; for (const p of [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n, 41n]) { if (x === p) return true; if (x % p === 0n) return false; }
  let d = x - 1n, s = 0; while (d % 2n === 0n) { d /= 2n; s++; }
  const pw = (b, e, m) => { let r = 1n; b %= m; while (e) { if (e & 1n) r = r * b % m; b = b * b % m; e >>= 1n; } return r; };
  for (const a of [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n, 41n]) {
    let y = pw(a, d, x); if (y === 1n || y === x - 1n) continue; let ok = false;
    for (let i = 1; i < s; i++) { y = y * y % x; if (y === x - 1n) { ok = true; break; } } if (!ok) return false;
  }
  return true; // provável primo acima de 3.3e24 (só teste)
}
const tabelaDono = new Set([1, 2, 3, 4, 6, 7, 12, 15, 16, 18, 28, 30]); // "sim" na tabela colada, n=0..35
const primos = []; let diverg = [];
for (let n = 0; n <= N; n++) { const v = (1n << BigInt(n)) + 3n, p = ehPrimo(v); if (p) primos.push(n); if (n <= 35 && p !== tabelaDono.has(n)) diverg.push(n); }
console.log(`n de 0 a 35: divergencias com a tabela do dono = [${diverg}]`);
console.log(`n ate ${N} com 2^n+3 primo (${primos.length}): ${primos.join(", ")}`);
// bloqueios: para cada primo q pequeno, a classe de n (mod ordem de 2 mod q) onde q divide 2^n+3
for (const q of [5, 7, 11, 13, 17, 19, 23]) {
  let ord = 1, x = 2 % q; while (x !== 1) { x = x * 2 % q; ord++; }
  const cls = []; let y = 1; for (let n = 0; n < ord; n++) { if ((y + 3) % q === 0) cls.push(n); y = y * 2 % q; }
  console.log(`q=${q}: ordem de 2 = ${ord}; q divide 2^n+3 quando n mod ${ord} em [${cls}]`);
}
const r4 = [0, 1, 2, 3].map(c => primos.filter(n => n % 4 === c).length), r3 = [0, 1, 2].map(c => primos.filter(n => n % 3 === c).length);
console.log(`primos por n mod 4: ${r4.join(" / ")} | por n mod 3: ${r3.join(" / ")} | pares=${primos.filter(n => n % 2 === 0).length} impares=${primos.filter(n => n % 2).length}`);
