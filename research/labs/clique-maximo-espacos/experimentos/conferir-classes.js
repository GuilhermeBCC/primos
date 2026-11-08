// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.conferir-classes
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-08
// atualizado_em: 2026-11-08
// Confere a saida de gerar-classes.c sem depender da forma canonica dele: para cada representante conta os
// automorfismos por forca bruta (todas as n! permutacoes). Cada classe tem n!/|Aut| grafos rotulados; a soma tem
// de dar 2^C(n,2). Se faltasse classe a soma ficaria menor; se duas fossem a mesma, maior.
// Uso: node conferir-classes.js n arquivo.bin   (n <= 8; n=8 leva minutos)
'use strict';
const fs = require('fs');
const n = +process.argv[2], buf = fs.readFileSync(process.argv[3]);
const reps = []; for (let i = 0; i < buf.length; i += 8) reps.push(buf.readBigUInt64LE(i));
const perms = []; (function p(x, r) { if (!r.length) { perms.push(x); return; } r.forEach((y, i) => p([...x, y], [...r.slice(0, i), ...r.slice(i + 1)])); })([], [...Array(n).keys()]);
let fat = 1; for (let i = 2; i <= n; i++) fat *= i;
let soma = 0n;
for (const g of reps) {
  const A = Array.from({ length: n }, () => new Array(n).fill(false)), E = [];
  for (let b = 1; b < n; b++) for (let a = 0; a < b; a++) if ((g >> BigInt(b * (b - 1) / 2 + a)) & 1n) { A[a][b] = A[b][a] = true; E.push([a, b]); }
  let aut = 0; for (const p of perms) if (E.every(([a, b]) => A[p[a]][p[b]])) aut++;
  soma += BigInt(fat / aut);
}
const alvo = 1n << BigInt(n * (n - 1) / 2);
console.log(`n=${n} classes=${reps.length} soma n!/|Aut|=${soma} 2^C(n,2)=${alvo} ${soma === alvo ? 'BATE' : 'NAO BATE'}`);
