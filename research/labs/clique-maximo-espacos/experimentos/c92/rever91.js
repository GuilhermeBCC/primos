// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.c92.rever91
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-01
// atualizado_em: 2026-12-01
// §92 (M270): refaz as contas da §91 trocando o custo de c = 1 pelas rodadas com o pivô mínimo (OP-1046) gravadas em
// p92-rever91-c1.txt, onde a tabela da §91 (../c91/j91.txt) tem "tempo" ou outro valor. As consultas não dependem do
// pivô; o "tempo" da §91 podia depender. As escolhas da v2 são as de j91.txt ("c v2"). As rodadas de c = 2 que morreram
// na §91 não foram refeitas e continuam contando como infinito.
// Uso, da pasta experimentos/c92: node rever91.js
const fs = require("fs"), D = __dirname + "/";
const novo = {};
for (const l of fs.readFileSync(D + "p92-rever91-c1.txt", "utf8").split("\n")) if (l.startsWith("PEDACOS")) {
  const c = l.split(" | "); novo[c[1]] = +l.match(/consultas direto \S+(?: medido)? pedacos (\d+)/)[1]; }
const L = fs.readFileSync(D + "../c91/j91.txt", "utf8").split("\n").filter(l => l.startsWith("juncao"));
const num = s => /^\d+$/.test(s) ? +s : Infinity, g = x => isFinite(x) ? String(x) : "nao acaba";
let pior = { v2: [0, ""], oraculo: [0, ""] }, max = [0, ""], igual = 0, n = 0;
for (const l of L) { const c = l.split(" | "), q = [2, 3, 4].map(i => num(c[i]));
  if (novo[c[0]] !== undefined) { if (q[1] !== novo[c[0]]) console.log(`TROCA | ${c[0]} | c=1: j91 ${c[3]} -> ${novo[c[0]]}`); q[1] = novo[c[0]]; }
  const best = Math.min(...q), a = q[+c[6]]; n++; if (a === best) igual++;
  if (a > pior.v2[0]) pior.v2 = [a, c[0]]; if (best > pior.oraculo[0]) pior.oraculo = [best, c[0]];
  if (isFinite(best) && a / best > max[0]) max = [a / best, c[0]]; }
// v3 nos mesmos 48 (escolhas de forma91-v3.txt, SO_ESTIMA=1 com PIVO=min RAMOS_EXATOS=1). É dentro da amostra: a v3
// foi desenhada depois de ver estes grafos (M269).
if (fs.existsSync(D + "forma91-v3.txt")) { const e3 = {};
  for (const l of fs.readFileSync(D + "forma91-v3.txt", "utf8").split("\n")) { const m = l.match(/^v3 \| (.*?) \| ESCOLHA \| (\d)/); if (m) e3[m[1].replace(/_/g, " ")] = +m[2]; }
  let ig = 0, mx = [0, ""], pv = [0, ""], muda = [];
  for (const l of L) { const c = l.split(" | "), q = [2, 3, 4].map(i => num(c[i])); if (novo[c[0]] !== undefined) q[1] = novo[c[0]];
    const best = Math.min(...q), a = q[e3[c[0]]]; if (a === best) ig++; if (a > pv[0]) pv = [a, c[0]];
    if (isFinite(best) && a / best > mx[0]) mx = [a / best, c[0]]; if (e3[c[0]] !== +c[6]) muda.push(`${c[0]}: v2 c=${c[6]} custa ${g(q[+c[6]])}, v3 c=${e3[c[0]]} custa ${g(a)}`); }
  console.log(`REVER91 | v3 (dentro da amostra) | escolhas ${Object.keys(e3).length} | igual ao melhor fixo em ${ig} | maior razao ${mx[0].toFixed(4)} (${mx[1]}) | pior caso ${g(pv[0])} (${pv[1]})`);
  for (const x of muda) console.log(`REVER91 | v3 muda: ${x}`); }
// v1 (coluna "c v1" de j91.txt), melhor c fixo, contrastes da v2 contra cada c e contra a v1, e quais c fixos deixam grafo
// sem acabar, tudo com o c = 1 trocado
{ const mc = [0, 0, 0], ct = { c0: [0, 0, 0], c1: [0, 0, 0], c2: [0, 0, 0], v1: [0, 0, 0] }, semFim = [0, 0, 0]; let a1 = 0, i1 = 0, m1 = [0, ""], p1 = 0;
  for (const l of L) { const c = l.split(" | "), q = [2, 3, 4].map(i => num(c[i])); if (novo[c[0]] !== undefined) q[1] = novo[c[0]];
    const best = Math.min(...q), a = q[+c[6]], v1 = q[+c[8]]; if (isFinite(best)) mc[q.indexOf(best)]++; q.forEach((x, k) => { if (!isFinite(x)) semFim[k]++; });
    for (const [k, x] of [["c0", q[0]], ["c1", q[1]], ["c2", q[2]], ["v1", v1]]) ct[k][a < x ? 0 : a === x ? 1 : 2]++;
    if (isFinite(v1)) a1++; if (v1 === best) i1++; if (v1 > p1) p1 = v1; if (isFinite(best) && v1 / best > m1[0]) m1 = [v1 / best, c[0]]; }
  console.log(`REVER91 | v1 | acaba ${a1} | igual ao melhor fixo ${i1} | maior razao ${m1[0].toFixed(4)} (${m1[1]}) | pior caso ${g(p1)}`);
  console.log(`REVER91 | melhor c fixo: c=0 em ${mc[0]}, c=1 em ${mc[1]}, c=2 em ${mc[2]} | grafos sem acabar: c=0 ${semFim[0]}, c=1 ${semFim[1]}, c=2 ${semFim[2]}`);
  console.log(`REVER91 | v2 contra (custa menos/igual/custa mais): ${Object.entries(ct).map(([k, x]) => `${k} ${x.join("/")}`).join(", ")}`); }
console.log(`REVER91 | grafos ${n} | v2 igual ao melhor fixo em ${igual} | maior razao da v2 ${max[0].toFixed(4)} (${max[1]}) | pior caso: v2 ${g(pior.v2[0])} (${pior.v2[1]}), melhor fixo por grafo ${g(pior.oraculo[0])} (${pior.oraculo[1]})`);
