// research-meta
// id: T-212-codigo-errata-poder
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-04
// atualizado_em: 2026-10-04
//
// T-212 — errata de 2026-10-04 (devolucao formal, evento 000010; parecer RC-T-212 achado 1).
// Escrito DEPOIS da contagem, para medir o que a linguagem das secoes 6 e 9 pode afirmar.
// Nao toca a grade, o criterio nem a contagem: le o bloco CONTAGEM e o bloco DIAG (i-b) de
// tabelas/contagem_saida.txt e imprime:
//   (1) inclinacao comum de z por passo de n (i = 0..3 para n = 10, 50, 200, 1000), com
//       intercepto proprio por k e sigma(z) = 1: b = sum (i - media_k) z / sum (i - media_k)^2,
//       ep = 1/sqrt(sum (i - media_k)^2), IC95 = b +- 1.96 ep;
//   (2) poder do criterio de morte (leitura fixada: morte se max|z| < 2 OU se o numero de k
//       com z estritamente monotona em n for < 2) sob z_{i,k} ~ N(-delta*i, 1) independentes,
//       3 k x 4 n, 20000 realizacoes, mulberry32(212) + Box-Muller;
//   (3) P(max de 10 normais independentes |z| >= 2.102) = 1 - (1 - 2(1 - Phi(2.102)))^10
//       (o 2.102 como maximo dos dez |z| de D5 e relato de RC-T-212, rival.js bloco (1));
//   (4) z da grade em n = 200 e n = 1000 divididos por sigma(z) do bloco DIAG (i-b).
//
// Uso (de dentro de outbox/): node codigo/errata_poder.js tabelas/contagem_saida.txt
'use strict';

const fs = require('fs');

function main(argv) {

  const arq = argv[0] || 'tabelas/contagem_saida.txt';
  const linhas = fs.readFileSync(arq, 'utf8').replace(/\r\n/g, '\n').split('\n');

  // --- leitura do bloco CONTAGEM
  const iC = linhas.findIndex((l) => l.startsWith('== CONTAGEM'));
  if (iC < 0) throw new Error('bloco CONTAGEM ausente');
  const pontos = [];
  for (let j = iC + 2; j < linhas.length && linhas[j].trim() !== ''; j++) {
    const partes = linhas[j].split('|').map((s) => s.trim());
    const [n, k] = partes[0].split(/\s+/).map(Number);
    pontos.push({ n, k, z: Number(partes[6]) });
  }
  if (pontos.length !== 12) throw new Error('esperava 12 pontos, li ' + pontos.length);
  const NS = [10, 50, 200, 1000];
  const KS = [...new Set(pontos.map((p) => p.k))].sort((a, b) => a - b);

  // --- (1) inclinacao comum
  let num = 0;
  let den = 0;
  for (const k of KS) {
    const zs = NS.map((n) => pontos.find((p) => p.n === n && p.k === k).z);
    const mi = 1.5; // media de i = 0..3
    zs.forEach((z, i) => {
      num += (i - mi) * z;
      den += (i - mi) * (i - mi);
    });
  }
  const b = num / den;
  const ep = 1 / Math.sqrt(den);
  console.log('== (1) inclinacao comum de z por passo de n (intercepto por k, sigma 1) ==');
  console.log(`b = ${b.toFixed(4)}  ep = ${ep.toFixed(4)}  IC95 = [${(b - 1.96 * ep).toFixed(3)}, ${(b + 1.96 * ep).toFixed(3)}]`);

  // --- (2) poder do criterio sob deriva gaussiana
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const rnd = mulberry32(212);
  let guardado = null;
  function normal() {
    if (guardado !== null) { const g = guardado; guardado = null; return g; }
    let u = 0;
    while (u === 0) u = rnd();
    const v = rnd();
    const r = Math.sqrt(-2 * Math.log(u));
    guardado = r * Math.sin(2 * Math.PI * v);
    return r * Math.cos(2 * Math.PI * v);
  }
  function estrita(zs) {
    let cres = true; let decr = true;
    for (let i = 1; i < zs.length; i++) {
      if (!(zs[i] > zs[i - 1])) cres = false;
      if (!(zs[i] < zs[i - 1])) decr = false;
    }
    return cres || decr;
  }
  const REAL = 20000;
  console.log('');
  console.log(`== (2) P(morte | leitura fixada) sob z_{i,k} ~ N(-delta*i, 1), 3 k x 4 n, ${REAL} realizacoes, mulberry32(212) ==`);
  for (const delta of [0, 0.25, 0.5, 1, 1.5]) {
    let mortes = 0;
    for (let r = 0; r < REAL; r++) {
      let maxAbs = 0; let comTend = 0;
      for (let kk = 0; kk < 3; kk++) {
        const zs = [];
        for (let i = 0; i < 4; i++) {
          const z = -delta * i + normal();
          zs.push(z);
          if (Math.abs(z) > maxAbs) maxAbs = Math.abs(z);
        }
        if (estrita(zs)) comTend++;
      }
      if (maxAbs < 2 || comTend < 2) mortes++;
    }
    console.log(`delta ${delta.toFixed(2)} sigma/passo: morte em ${mortes}/${REAL} = ${(mortes / REAL).toFixed(4)}`);
  }

  // --- (3) selecao: maximo de 10
  function phi(x) { // erf por Abramowitz-Stegun 7.1.26 (erro absoluto < 1.5e-7)
    const s = x < 0 ? -1 : 1; const t0 = Math.abs(x) / Math.SQRT2;
    const t = 1 / (1 + 0.3275911 * t0);
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-t0 * t0);
    return 0.5 * (1 + s * y);
  }
  const p1 = 2 * (1 - phi(2.102));
  console.log('');
  console.log('== (3) selecao: P(max de 10 |z| independentes >= 2.102) ==');
  console.log(`P(|z| >= 2.102) = ${p1.toFixed(4)}; P(max de 10 >= 2.102) = ${(1 - Math.pow(1 - p1, 10)).toFixed(4)}`);

  // --- (4) reescala por sigma(z) do DIAG (i-b)
  const iD = linhas.findIndex((l) => l.startsWith('== DIAG (i-b)'));
  if (iD < 0) throw new Error('bloco DIAG (i-b) ausente');
  const sig = {};
  for (let j = iD + 2; j < linhas.length && linhas[j].trim() !== ''; j++) {
    const partes = linhas[j].split('|').map((s) => s.trim());
    sig[Number(partes[0])] = Number(partes[2]);
  }
  console.log('');
  console.log('== (4) z da grade / sigma(z) do DIAG (i-b), por k crescente ==');
  for (const n of [200, 1000]) {
    const zs = KS.map((k) => pontos.find((p) => p.n === n && p.k === k).z / sig[n]);
    console.log(`n = ${n} (sigma ${sig[n]}): ${zs.map((z) => z.toFixed(3)).join(', ')}`);
  }
}

module.exports = { main };

if (require.main === module) main(process.argv.slice(2));
