// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.c90.regra
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// §90: simula a regra v2 do corte automático para vários tetos L de log2(ramos), sem rodar B&B. Junta a forma da
// partição de cada c (forma90.txt, de SO_ESTIMA=1) com o custo medido de cada c fixo (colunas c=0, c=1, c=2 de j90.txt).
// A v2 medida usa L = 30, escolhido depois de ver estes mesmos dados (in-sample).
// Uso, da pasta experimentos/c90: node regra.js
const fs = require("fs"), D = __dirname + "/";
const forma = {}; for (const l of fs.readFileSync(D + "forma90.txt", "utf8").split("\n")) {
  const m = l.match(/^(g[23]) \| (.*?) \| FORMA \| c (\d) \| .*log2 ramos ([\d.]+), bits ([-\d.]+)/);
  if (m) (forma[m[1] + "|" + m[2].replace(/_/g, " ").replace(/H (\d)/g, "H_$1")] ??= {})[m[3]] = { lr: +m[4], b: +m[5] }; }
const res = {}; let conj = null;
for (const l of fs.readFileSync(D + "j90.txt", "utf8").split("\n")) { const h = l.match(/^## (g[23])/); if (h) { conj = h[1]; continue; }
  const c = l.split(" | "); if (c.length < 14 || c[0] === "grafo") continue; res[conj + "|" + c[0]] = c.slice(2, 5).map(v => /^\d+$/.test(v) ? +v : Infinity); }
for (const L of [Infinity, 20, 25, 30, 32, 35]) for (const g of ["g2", "g3"]) {
  let n = 0, acaba = 0, igual = 0, comFixo = 0, rmax = 0, onde = "", semF = 0;
  for (const k of Object.keys(res).filter(k => k.startsWith(g))) { const f = forma[k]; if (!f) { semF++; continue; } n++;
    const ok = [0, 1, 2].filter(c => f[c].lr <= L);
    const esc = ok.length ? ok.reduce((a, c) => f[c].b > f[a].b ? c : a) : [0, 1, 2].reduce((a, c) => f[c].lr < f[a].lr ? c : a);
    const v = res[k], best = Math.min(...v); if (isFinite(v[esc])) acaba++;
    if (isFinite(best)) { comFixo++; if (v[esc] === best) igual++; const r = v[esc] / best; if (r > rmax) { rmax = r; onde = k.slice(3); } } }
  console.log(`L ${L} | ${g} | grafos ${n} (sem forma ${semF}) | acaba ${acaba} | igual ao melhor fixo ${igual} de ${comFixo} | max sobre o melhor fixo ${isFinite(rmax) ? rmax.toFixed(4) : "inf"} (${onde})`); }
// Sobreposição: log2(ramos) estimado das rodadas de c fixo que acabaram e das que morreram por tempo (só "tempo"; o "> 2e10"
// do c = 0 é custo de B&B, não de ramos).
const fim = [], tempo = []; let cj = null;
for (const l of fs.readFileSync(D + "j90.txt", "utf8").split("\n")) { const h = l.match(/^## (g[23])/); if (h) { cj = h[1]; continue; }
  const c = l.split(" | "); if (c.length < 14 || c[0] === "grafo") continue; const f = forma[cj + "|" + c[0]];
  for (const k of [0, 1, 2]) { if (/^\d+$/.test(c[2 + k])) fim.push(f[k].lr); else if (c[2 + k] === "tempo") tempo.push(f[k].lr); } }
console.log(`SOBREPOSICAO | rodadas fixas que acabaram ${fim.length}, log2 ramos max ${Math.max(...fim)} | morreram por tempo ${tempo.length}, log2 ramos min ${Math.min(...tempo)} | acabaram com log2 ramos > 30: ${fim.filter(x => x > 30).length} | morreram com log2 ramos <= 30: ${tempo.filter(x => x <= 30).length}`);
