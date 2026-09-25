#!/usr/bin/env node
// research-meta
// id: T-198.verifica-c3
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-24
// atualizado_em: 2026-09-24
"use strict";

// Controle numerico independente da prova Lean de T-198: conta, por forca bruta,
// os triangulos do grafo de Paley sobre GF(q), q = p ou q = p^2, q ≡ 1 (mod 4), e
// compara com K_3 = q(q-1)(q-5)/48 (FICHAMENTO_ESTADO_DA_ARTE.md, linhas 94-95).
// Tambem mede a variante (q-3)/48 que a fonte (linha 106) registra como fragil.
// Adjacencia: x ~ y sse (x - y) e quadrado nao nulo, exatamente como no .lean.
// Uso: node verifica-c3.js   (sem argumentos; sai com 1 se alguma linha divergir)

function primo(n) { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; }

// GF(p^k), k em {1,2}. Elemento de GF(p^2) = a + b*t, t^2 = n (n nao-residuo mod p).
function corpo(p, k) {
  if (k === 1) {
    const q = p;
    return { q, sub: (x, y) => ((x - y) % p + p) % p, mul: (x, y) => (x * y) % p };
  }
  let n = 2; const resid = new Set(); for (let x = 1; x < p; x++) resid.add((x * x) % p);
  while (resid.has(n)) n++;
  const q = p * p;
  const enc = (a, b) => a + p * b; const a_ = (x) => x % p; const b_ = (x) => Math.floor(x / p);
  return {
    q,
    sub: (x, y) => enc(((a_(x) - a_(y)) % p + p) % p, ((b_(x) - b_(y)) % p + p) % p),
    mul: (x, y) => enc((a_(x) * a_(y) + n * b_(x) * b_(y)) % p, (a_(x) * b_(y) + b_(x) * a_(y)) % p),
  };
}

function triangulos(F) {
  const q = F.q; const quad = new Uint8Array(q);
  for (let x = 1; x < q; x++) quad[F.mul(x, x)] = 1; // quadrados nao nulos
  const adj = (x, y) => quad[F.sub(x, y)] === 1;
  let t = 0;
  for (let a = 0; a < q; a++) for (let b = a + 1; b < q; b++) if (adj(a, b))
    for (let c = b + 1; c < q; c++) if (adj(a, c) && adj(b, c)) t++;
  return t;
}

function main() {
  // ground truth do proprio contador, independente da formula: Paley(5) e o ciclo C5 (0
  // triangulos) e Paley(9) e o grafo de torres 3x3, K3 x K3 (6 triangulos: 3 linhas + 3 colunas).
  const casos = [];
  for (let p = 3; p <= 113; p++) if (primo(p) && p % 4 === 1) casos.push([p, 1]);
  for (const p of [3, 5, 7]) casos.push([p, 2]); // q = 9, 25, 49 (nao primos)
  let falhas = 0;
  console.log("q\tp\tk\tK3_contado\tK3_formula_(q-5)/48\tK3_variante_(q-3)/48\tconfere");
  for (const [p, k] of casos) {
    const F = corpo(p, k); const q = F.q;
    if (q % 4 !== 1) continue;
    const cont = triangulos(F);
    const f5 = (q * (q - 1) * (q - 5)) / 48; const f3 = (q * (q - 1) * (q - 3)) / 48;
    const ok = cont === f5; if (!ok) falhas++;
    console.log(`${q}\t${p}\t${k}\t${cont}\t${f5}\t${f3}\t${ok ? "sim" : "NAO"}`);
  }
  console.log(`# linhas divergentes: ${falhas}`);
  process.exit(falhas === 0 ? 0 : 1);
}

module.exports = { primo, corpo, triangulos };

if (require.main === module) main();
