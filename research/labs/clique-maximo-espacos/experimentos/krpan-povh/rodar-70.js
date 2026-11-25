// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.krpan-povh.rodar-70
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-24
// Pedido do Guilherme em chat (2026-11-24): "Sim, rodar nos 70". Roda o ub_improve de Krpan-Povh (arXiv:2607.11726,
// compilado por compilar.sh) nos 70 grafos de claims-certas §79, com "greedy dsatur tc" e "greedy dsatur tc_struc".
// Entrada: pasta com os JSON que `DUMP=<pasta> node corrida-final.js <itens>` grava (§81: { nome, linhas }).
// Converte cada um para o formato deles ("n m" e arestas 1-based), roda com limite de tempo e lê o que imprimiram.
// Não mede consultas de aresta: o código deles usa palavras de bits, então a régua da §74 não se aplica aqui.
// Uso: node rodar-70.js <exe> <pasta_json> <pasta_trabalho> <segundos> <paralelo>  > saida.txt
// Saída: uma linha por (grafo, algoritmo): "KP | algoritmo | n | arestas | piso | teto final | d final | omega? | clique conferido | s | nome"
const fs = require("fs"), path = require("path"), { spawn } = require("child_process");
const [EXE, PJ, PT, SEG, PAR] = process.argv.slice(2);
if (!EXE || !PJ || !PT) { console.error("uso: node rodar-70.js <exe> <pasta_json> <pasta_trabalho> <segundos> <paralelo>"); process.exit(2); }
const LIM = +(SEG || 300) * 1000, P = +(PAR || 4);
fs.mkdirSync(PT, { recursive: true });
const jobs = [];
for (const f of fs.readdirSync(PJ).filter(x => x.endsWith(".json")).sort()) {
  const { nome, linhas } = JSON.parse(fs.readFileSync(path.join(PJ, f), "utf8")), n = linhas.length, E = [];
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (linhas[i][j] === "1") E.push(`${i + 1} ${j + 1}`);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (linhas[i][j] !== linhas[j][i]) throw new Error("não simétrico: " + nome);
  const g = path.join(PT, f.replace(/\.json$/, ".txt"));
  fs.writeFileSync(g, `${n} ${E.length}\n${E.join("\n")}\n`);
  for (const alg of ["tc", "tc_struc"]) jobs.push({ nome, n, m: E.length, g, alg, L: linhas });
}
const roda = j => new Promise(ok => {
  const t0 = Date.now(), p = spawn(EXE, [j.g, "greedy", "dsatur", j.alg]); let out = "", morto = false;
  const tm = setTimeout(() => { morto = true; p.kill(); }, LIM);
  p.stdout.on("data", d => out += d); p.stderr.on("data", d => out += d);
  p.on("close", () => { clearTimeout(tm); const s = ((Date.now() - t0) / 1000).toFixed(1);
    let ub = "?", d = "?", lb = "?";
    for (const l of out.split(/\r?\n/)) {
      let r = l.match(/Current upperbound is: (\d+) at d: (\d+) \(lowerbound: (\d+)\)/); if (r) [ub, d, lb] = [r[1], r[2], r[3]];
      r = l.match(/lb: (\d+) ub: (\d+)/); if (r) [lb, ub] = [r[1], r[2]];
    }
    const w = out.match(/Clique number: (\d+)/);
    if (w) { ub = lb = w[1]; }
    // confere o clique impresso contra a matriz: tamanho = omega e todos os pares ligados
    const cv = out.match(/Clique vertices \(starting with 1\): \[([^\]]*)\]/), V = cv ? cv[1].split(",").map(x => +x - 1) : [];
    const conf = !w ? "-" : V.length === +w[1] && new Set(V).size === V.length && V.every((x, a) => V.every((y, b) => a === b || j.L[x][y] === "1")) ? "clique ok" : "CLIQUE FALSO";
    console.log(`KP | ${j.alg} | ${j.n} | ${j.m} | ${lb} | ${ub} | ${d} | ${w ? "omega " + w[1] : morto ? "limite" : "saiu sem omega"} | ${conf} | ${s} | ${j.nome}`);
    ok(); });
});
(async () => { let i = 0; console.log(`KP | ${jobs.length} corridas | limite ${LIM / 1000} s | paralelo ${P}`);
  await Promise.all(Array.from({ length: P }, async () => { while (i < jobs.length) await roda(jobs[i++]); })); })();
