// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.c90.juntar
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
// §90 de claims-certas. Junta ω(V) por pedaços com c = 0, 1, 2 fixos, CORTE=auto v1 (só bits) e v2 (RAMOS_MAX=30),
// todos com ROTULOS=1, CAP=2e10, timeout 2700 s.
// Fontes: nos 70 (g2), p90-c0-g2.txt, p90-c1-g2.txt, p90-c2-g2.txt, p90-auto-g2.txt, p90-v2-g2.txt;
//         nos 18 (g3), p88.txt (§88, c = 0, 1, 2), p90-auto-g3.txt, p90-v2-g3.txt.
// Uso, da pasta experimentos/c90: node juntar.js > j90.txt
const fs = require("fs"), D = __dirname, ler = f => fs.existsSync(D + "/" + f) ? fs.readFileSync(D + "/" + f, "utf8").split("\n") : [];
const T = -1, nomeDe = l => { const m = l.match(/\/(g[23])\/(.*)\.json/); return m ? m[2].replace(/_/g, " ").replace(/H (\d)/g, "H_$1") : null; };
function le(linhas, filtroCorte) { const r = {};
  for (let l of linhas) { if (filtroCorte !== undefined) { if (!l.startsWith(`CORTE ${filtroCorte} | `)) continue; l = l.slice(l.indexOf("| ") + 2); }
    if (l.startsWith("PEDACOS")) { const c = l.split(" | "), q = l.match(/consultas direto \S+(?: medido)? pedacos (\S+)/)[1], w = l.match(/pedacos (\d+|-) (igual|DIFERENTE)/)?.[1] ?? "-";
      const ca = l.match(/corte auto (\d+) \(bits ([^)]*)\)/); r[c[1]] = { q: q.startsWith(">") ? Infinity : +q, w, corte: ca ? +ca[1] : undefined, bits: ca ? ca[2].trim() : undefined }; }
    else if (l.includes("MORREU")) { const n = nomeDe(l); if (n) r[n] = { q: T, w: "-" }; } }
  return r; }
const conj = {
  g2: { c0: le(ler("p90-c0-g2.txt")), c1: le(ler("p90-c1-g2.txt")), c2: le(ler("p90-c2-g2.txt")), auto: le(ler("p90-auto-g2.txt")), v2: le(ler("p90-v2-g2.txt")) },
  g3: { c0: le(ler("p88.txt"), 0), c1: le(ler("p88.txt"), 1), c2: le(ler("p88.txt"), 2), auto: le(ler("p90-auto-g3.txt")), v2: le(ler("p90-v2-g3.txt")) } };
const MS = ["c0", "c1", "c2", "auto", "v2"], AUTOS = ["auto", "v2"];
const fmt = x => x === undefined ? "?" : x.q === T ? "tempo" : x.q === Infinity ? ">2e10" : String(x.q), ok = x => x && x.q !== T && isFinite(x.q);
for (const [k, C] of Object.entries(conj)) {
  const nomes = [...new Set(MS.flatMap(m => Object.keys(C[m])))].sort(); let difer = 0;
  console.log(`## ${k} (${nomes.length} grafos)`);
  console.log(["grafo", "w", "c=0", "c=1", "c=2", "auto v1", "c v1", "bits v1", "auto v2", "c v2", "bits/ramos v2", "melhor fixo", "v1/melhor fixo", "v2/melhor fixo"].join(" | "));
  const pior = Object.fromEntries([...MS, "oraculo"].map(m => [m, 0])), naoAcaba = Object.fromEntries(MS.map(m => [m, 0]));
  const acertou = { auto: 0, v2: 0 }, regret = { auto: [0, ""], v2: [0, ""] }; let comMelhor = 0;
  for (const n of nomes) { const v = Object.fromEntries(MS.map(m => [m, C[m][n]]));
    const ws = Object.values(v).filter(x => x && x.w !== "-").map(x => x.w); if (new Set(ws).size > 1) difer++;
    for (const m of MS) { if (!ok(v[m])) { naoAcaba[m]++; pior[m] = Infinity; } else if (v[m].q > pior[m]) pior[m] = v[m].q; }
    const fixos = ["c0", "c1", "c2"].filter(m => ok(v[m])), melhor = fixos.length ? fixos.reduce((a, m) => v[m].q < v[a].q ? m : a) : null;
    const rg = {};
    if (melhor) { comMelhor++; if (v[melhor].q > pior.oraculo) pior.oraculo = v[melhor].q;
      for (const a of AUTOS) { if (ok(v[a]) && v[a].q === v[melhor].q) acertou[a]++;
        rg[a] = ok(v[a]) ? v[a].q / v[melhor].q : v[a] ? Infinity : null;
        if (rg[a] !== null && rg[a] > regret[a][0]) regret[a] = [rg[a], n]; } }
    else pior.oraculo = Infinity;
    const r = x => x === undefined || x === null ? "-" : isFinite(x) ? x.toFixed(4) : "inf";
    console.log([n, ws[0] ?? "-", fmt(v.c0), fmt(v.c1), fmt(v.c2), fmt(v.auto), v.auto?.corte ?? "-", v.auto?.bits ?? "-", fmt(v.v2), v.v2?.corte ?? "-", v.v2?.bits ?? "-",
      melhor ? melhor.replace("c", "c=") : "-", r(rg.auto), r(rg.v2)].join(" | ")); }
  const f = x => isFinite(x) ? String(x) : "nao acaba", g = ([x, n]) => `${isFinite(x) ? x.toFixed(4) : "inf"} (${n})`;
  console.log(`RESUMO ${k} | omega diverge em ${difer} | nao acabam: ${MS.map(m => `${m} ${naoAcaba[m]}`).join(", ")} | pior caso: ${MS.map(m => `${m} ${f(pior[m])}`).join(", ")}, melhor fixo por grafo ${f(pior.oraculo)}`);
  console.log(`RESUMO ${k} | grafos com algum c fixo que acaba ${comMelhor} | custo igual ao do melhor fixo: v1 ${acertou.auto}, v2 ${acertou.v2} | max sobre o melhor fixo: v1 ${g(regret.auto)}; v2 ${g(regret.v2)}`); }
