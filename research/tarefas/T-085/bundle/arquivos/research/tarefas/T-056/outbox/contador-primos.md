---
id: T-056/outbox/contador-primos
tipo_documento: operacao.resultado
estado_documental: final
autoria: Guilherme Farias Lima
tarefa_id: T-056
papel: agente-cientifico
ator: agente-2
criado_em: 2026-08-17
---

# T-056 — contador-primos.js (fonte integral)

Programa proprio e autocontido, escrito para esta tarefa. Nao le o repositorio, nao
recompila nem reexecuta nenhum dos tres programas do bundle, e nao acessa rede. Serve a uma
unica pergunta: quantos primos existem em `94 906 265 < p <= 10^8`, para decidir a segunda
clausula do criterio de morte.

Ele **se verifica antes de reportar**: se qualquer valor tabelado de `pi(x)` nao bater, o
programa sai com codigo 1 e nenhum numero dele vale.

- ambiente: Windows 11 (10.0.26200), Node.js, execucao single-thread, sem flags
- comando: `node contador-primos.js`
- tempo medido: 0,4 s (tempo absoluto de parede, impresso pelo proprio programa)

## Fonte

```javascript
// contador-primos.js — T-056 / agente-2
// Crivo segmentado autocontido. Nao le o repositorio, nao recompila nada.
// Verifica-se contra tabela conhecida ANTES de reportar qualquer numero novo.
// uso: node contador-primos.js

'use strict';

const LIMITE = 100000000;                 // 1e8
const TETO_2P53 = Math.floor(Math.sqrt(Math.pow(2, 53))); // floor(sqrt(2^53))

// --- crivo base ate sqrt(LIMITE) ---
function primosBase(n) {
  const marca = new Uint8Array(n + 1);
  const out = [];
  for (let i = 2; i <= n; i++) {
    if (!marca[i]) { out.push(i); for (let j = i * i; j <= n; j += i) marca[j] = 1; }
  }
  return out;
}

// --- crivo segmentado: retorna pi(x) para cada x em `marcos` (ordenados) ---
function contar(limite, marcos) {
  const raiz = Math.floor(Math.sqrt(limite));
  const base = primosBase(raiz);
  const SEG = 1 << 20;
  const seg = new Uint8Array(SEG);
  const resultado = new Map();
  let idx = 0;
  let acumulado = 0;

  for (let lo = 2; lo <= limite; lo += SEG) {
    const hi = Math.min(lo + SEG - 1, limite);
    const len = hi - lo + 1;
    seg.fill(0, 0, len);
    for (const p of base) {
      if (p * p > hi) break;
      let inicio = Math.max(p * p, Math.ceil(lo / p) * p);
      for (let j = inicio; j <= hi; j += p) seg[j - lo] = 1;
    }
    for (let i = 0; i < len; i++) {
      if (seg[i]) continue;
      const v = lo + i;
      if (v < 2) continue;
      acumulado++;
      while (idx < marcos.length && marcos[idx] < v) {
        resultado.set(marcos[idx], acumulado - 1);
        idx++;
      }
      if (idx < marcos.length && marcos[idx] === v) {
        resultado.set(marcos[idx], acumulado);
        idx++;
      }
    }
  }
  while (idx < marcos.length) { resultado.set(marcos[idx], acumulado); idx++; }
  return resultado;
}

const marcos = [1000000, 10000000, TETO_2P53, LIMITE].sort((a, b) => a - b);
const t0 = Date.now();
const pi = contar(LIMITE, marcos);
const dt = (Date.now() - t0) / 1000;

// --- GROUND TRUTH primeiro: nenhum numero novo vale se isto falhar ---
const tabela = [
  ['pi(10^6)', 1000000, 78498],
  ['pi(10^7)', 10000000, 664579],
  ['pi(10^8)', 100000000, 5761455],
];
let ok = true;
console.log('=== VERIFICACAO CONTRA TABELA CONHECIDA ===');
for (const [nome, x, esperado] of tabela) {
  const obtido = pi.get(x);
  const passou = obtido === esperado;
  if (!passou) ok = false;
  console.log(`  ${nome} esperado=${esperado} obtido=${obtido} ${passou ? 'OK' : 'FALHOU'}`);
}
if (!ok) {
  console.log('\nVERIFICACAO FALHOU — nenhum resultado deste programa vale.');
  process.exit(1);
}

console.log('\n=== CONTAGEM PEDIDA ===');
console.log(`  teto floor(sqrt(2^53)) = ${TETO_2P53}`);
const piTeto = pi.get(TETO_2P53);
const pi1e8 = pi.get(LIMITE);
console.log(`  pi(${TETO_2P53}) = ${piTeto}`);
console.log(`  pi(1e8)         = ${pi1e8}`);
console.log(`  primos com ${TETO_2P53} < p <= 1e8 : ${pi1e8 - piTeto}`);
console.log(`  fracao dos primos ate 1e8 : ${((pi1e8 - piTeto) / pi1e8).toFixed(6)} (relativo, nao %)`);
console.log(`\n  tempo: ${dt.toFixed(1)}s`);
```

## Saida obtida

```
=== VERIFICACAO CONTRA TABELA CONHECIDA ===
  pi(10^6) esperado=78498 obtido=78498 OK
  pi(10^7) esperado=664579 obtido=664579 OK
  pi(10^8) esperado=5761455 obtido=5761455 OK

=== CONTAGEM PEDIDA ===
  teto floor(sqrt(2^53)) = 94906265
  pi(94906265) = 5484598
  pi(1e8)         = 5761455
  primos com 94906265 < p <= 1e8 : 276857
  fracao dos primos ate 1e8 : 0.048053 (relativo, nao %)

  tempo: 0.4s
```
