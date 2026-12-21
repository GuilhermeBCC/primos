// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.dls-mc
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-21
// atualizado_em: 2026-12-21
// Pedido do Guilherme ("Sim, seguir", 2026-12-21): DLS-MC como calibração da linha chute + avaliação.
// Reimplementação a partir de Pullan e Hoos, JAIR 25 (2006), arXiv:1109.5717, §2 e Figuras 1-2
// [LIDO — §2 e Figuras 1-2 por pdftotext, tabela 1 em parte]. Diferenças conhecidas: nenhuma intencional; o "passo"
// conta adições, como em numSteps do artigo.
//   expand: enquanto N_I(C) (falta 0) não vazio, adiciona selectMinPenalty(N_I).
//   plateauSearch: enquanto N_I vazio, N_L (falta 1) não vazio e C ∩ C_gravado não vazio, troca por selectMinPenalty(N_L).
//   selectMinPenalty: entre os de penalidade mínima, ao acaso; vértice já escolhido no ciclo fica indisponível até
//   a atualização de penalidades; penalidade > 10 nunca é escolhida.
//   updatePenalties: +1 em todo vértice de C; a cada pd ciclos, −1 em toda penalidade não nula.
//   perturbação: pd > 1 → C := {v} (último adicionado); pd = 1 → v aleatório entra e saem os não vizinhos dele.
// Uso: node dls-mc.js ARQ.clq ALVO PD MAXPASSOS SEMENTE
'use strict';
const fs = require('fs');
const [arq, alvoS, pdS, maxS, semS] = process.argv.slice(2);
const ALVO = +alvoS, PD = +pdS, MAX = +maxS, SEM = +semS;
let n = 0; const E = [];
for (const l of fs.readFileSync(arq, 'utf8').split(/\r?\n/)) {
  if (l[0] === 'p') n = +l.trim().split(/\s+/)[2];
  else if (l[0] === 'e') { const [, a, b] = l.trim().split(/\s+/); E.push([+a - 1, +b - 1]); }
}
const adj = Array.from({ length: n }, () => new Uint8Array(n));
for (const [a, b] of E) { if (a !== b) { adj[a][b] = 1; adj[b][a] = 1; } }
const nao = Array.from({ length: n }, (_, v) => { const r = []; for (let w = 0; w < n; w++) if (w !== v && !adj[v][w]) r.push(w); return Int32Array.from(r); });
let x = (SEM >>> 0) || 88172645; const r = () => { x ^= x << 13; x >>>= 0; x ^= x >>> 17; x ^= x << 5; x >>>= 0; return x / 4294967296; };

const inC = new Uint8Array(n), falta = new Int32Array(n), pen = new Int32Array(n), usado = new Uint8Array(n);
let C = [];
const entra = v => { inC[v] = 1; C.push(v); for (const w of nao[v]) falta[w]++; };
const sai = v => { inC[v] = 0; const i = C.indexOf(v); C[i] = C[C.length - 1]; C.pop(); for (const w of nao[v]) falta[w]--; };
function selMin(f) { // f = 0 (N_I) ou 1 (N_L)
  let m = 11, lista = [];
  for (let v = 0; v < n; v++) if (!inC[v] && !usado[v] && falta[v] === f && pen[v] <= 10) {
    if (pen[v] < m) { m = pen[v]; lista = [v]; } else if (pen[v] === m) lista.push(v);
  }
  return lista.length ? lista[Math.floor(r() * lista.length)] : -1;
}
let passos = 0, ciclos = 0, melhor = [], ultimo = -1; const t0 = Date.now(); const marcos = [];
const registrar = () => { if (C.length > melhor.length) { melhor = C.slice(); marcos.push(`${C.length}@${passos}`); } };
function expand() { for (;;) { const v = selMin(0); if (v < 0) return; usado[v] = 1; entra(v); ultimo = v; passos++; registrar(); if (C.length >= ALVO) return; } }
function plateau(grav) {
  let inter = grav.size;
  for (;;) {
    if (selMinExiste(0) || inter === 0) return;
    const v = selMin(1); if (v < 0) return;
    let u = -1; for (const w of C) if (!adj[v][w]) { u = w; break; }
    sai(u); if (grav.has(u)) inter--;
    usado[v] = 1; entra(v); ultimo = v; passos++;
  }
}
function selMinExiste(f) { for (let v = 0; v < n; v++) if (!inC[v] && !usado[v] && falta[v] === f && pen[v] <= 10) return true; return false; }

entra(Math.floor(r() * n)); registrar();
while (passos < MAX && melhor.length < ALVO) {
  expand(); if (C.length >= ALVO) break;
  plateau(new Set(C));
  while (selMinExiste(0)) { expand(); if (C.length >= ALVO) break; plateau(new Set(C)); }
  if (C.length >= ALVO) break;
  for (const v of C) pen[v]++;
  ciclos++; if (ciclos % PD === 0) for (let v = 0; v < n; v++) if (pen[v] > 0) pen[v]--;
  usado.fill(0);
  if (PD > 1) { for (const w of C.slice()) if (w !== ultimo) sai(w); }
  else { const v = Math.floor(r() * n); if (!inC[v]) { for (const w of C.slice()) if (!adj[v][w]) sai(w); entra(v); } }
}
let ok = true; for (let i = 0; i < melhor.length; i++) for (let j = i + 1; j < melhor.length; j++) if (!adj[melhor[i]][melhor[j]]) ok = false;
console.log(`dlsmc ${arq.split(/[\\/]/).pop()} alvo=${ALVO} pd=${PD} semente=${SEM} passos=${passos} ciclos=${ciclos} melhor=${melhor.length} clique_ok=${ok} s=${((Date.now() - t0) / 1000).toFixed(1)} marcos=${marcos.slice(-4).join(',')}`);
console.log(`clique ${melhor.map(v => v + 1).sort((a, b) => a - b).join(' ')}`);
