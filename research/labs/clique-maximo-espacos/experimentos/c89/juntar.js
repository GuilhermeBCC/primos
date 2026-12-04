// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.c89.juntar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// §89 de claims-certas. Uso, da pasta experimentos/c89: node juntar.js > j89.txt
// §89: junta por aresta (pedacos e direto, escopo ordem) com W = V por pedaços (§86/§87) e SEL+X direto (§82/§87).
// Uso: node juntar.js   (lê p89-ped.txt, p89-dir.txt, p85-70.txt, p85-6.txt, p87-ped.txt, lit.txt, p87-dir.txt)
const fs = require("fs"), D = __dirname, ler = f => fs.existsSync(D + "/" + f) ? fs.readFileSync(D + "/" + f, "utf8").split("\n") : [];
const num = s => s && s.startsWith(">") ? Infinity : +s;
const ar = {}; // nome -> {ped:{w,q}, dir:{w,q}}
for (const [f, k] of [["p89-ped.txt", "ped"], ["p89-dir.txt", "dir"]]) for (const l of ler(f)) {
  if (l.startsWith("ARESTA")) { const c = l.split(" | "), nome = c[1], w = c[6].split(" ")[1], q = c[7].split(" ")[1];
    (ar[nome] = ar[nome] || {})[k] = { w, q: num(q) }; }
  else if (l.startsWith("MORREU")) { const m = l.match(/(g[23])\/(.*)\.json/); const nome = m[2].replace(/_/g, " "); (ar[nome] = ar[nome] || {})[k] = { w: "-", q: -1, morreu: true }; } }
const wv = {}, sel = {};
for (const l of [...ler("p85-70.txt"), ...ler("p85-6.txt"), ...ler("p87-ped.txt")]) if (l.startsWith("PEDACOS")) {
  const c = l.split(" | "), m = l.match(/omega direto (\S+) pedacos (\S+) .*consultas direto (nao medido|\S+) pedacos (\S+)/);
  if (!m) { console.error("NAO LIDA: " + l.slice(0, 120)); continue; } wv[c[1]] = { w: m[2], q: num(m[4]) }; if (m[3] !== "nao medido") sel[c[1]] = sel[c[1]] || { w: m[1], q: num(m[3]) }; }
for (const l of [...ler("lit.txt"), ...ler("p87-dir.txt")]) if (l.startsWith("LIT")) { const c = l.split(" | "); if (c[3] === "SEL+X") sel[c[1]] = { w: c[4], q: num(c[5]) }; }
const fmt = q => q === undefined ? "?" : q === -1 ? "tempo" : q === Infinity ? ">2e10" : String(q), raz = (a, b) => (a === undefined || b === undefined || a === -1 || b === -1 || !isFinite(b)) ? "-" : !isFinite(a) ? "inf" : (a / b).toFixed(4);
const linhas = Object.keys(ar).sort(), pior = { ped: 0, dir: 0, wv: 0, sel: 0 }; let difer = 0;
console.log(["grafo", "w", "aresta+pedacos", "aresta+direto", "W=V pedacos", "SEL+X direto", "ped/WV", "ped/SEL", "dir/SEL"].join(" | "));
for (const nome of linhas) { const a = ar[nome], ws = [a.ped?.w, a.dir?.w, wv[nome]?.w, sel[nome]?.w].filter(x => x && x !== "-"); if (new Set(ws).size > 1) difer++;
  for (const [k, q] of [["ped", a.ped?.q], ["dir", a.dir?.q], ["wv", wv[nome]?.q], ["sel", sel[nome]?.q]]) if (q !== undefined && q > pior[k]) pior[k] = q;
  console.log([nome, ws[0] ?? "-", fmt(a.ped?.q), fmt(a.dir?.q), fmt(wv[nome]?.q), fmt(sel[nome]?.q), raz(a.ped?.q, wv[nome]?.q), raz(a.ped?.q, sel[nome]?.q), raz(a.dir?.q, sel[nome]?.q)].join(" | ")); }
console.log(`grafos ${linhas.length} | omega diverge em ${difer} | pior caso: aresta+pedacos ${fmt(pior.ped)}, aresta+direto ${fmt(pior.dir)}, W=V pedacos ${fmt(pior.wv)}, SEL+X direto ${fmt(pior.sel)}`);
