// research-meta
// id: research.tarefas.t-184.gerar-indice-candidatos
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-23
// atualizado_em: 2026-09-23
// gerar-indice-candidatos.js — montagem (etapa 0) de T-184, agente-2, 2026-09-23.
//
// Gera `research/tarefas/T-184/fontes/indice-candidatos.txt`, a fonte derivada que o bundle congela.
// Mecanico e sem juizo: para cada um dos 15 claims `C-prosa` de RES-T-129, varre os arquivos de
// codigo sob `legacy/` no commit 4dcad5c4 (o "pai" da exclusao de legacy/, RES-T-141) com uma lista
// de termos declarada aqui, ANTES de qualquer leitura de fonte candidata pelo executor, e publica:
//   - as linhas de documento do mesmo commit que citam o ID do claim (pistas, nao prova);
//   - por claim, os blobs candidatos com os termos que acertaram;
//   - para os candidatos de faixa 1, TODA linha com hit e TODA linha de saida (print/log/write),
//     verbatim, com numero de linha; para os de faixa 2, so as linhas com hit (ate 5 por blob).
// Nao decide se um programa imprime a grandeza da celula — isso e da etapa 1.
//
// Uso, da raiz do projeto:
//   node research/tarefas/T-184/fontes/gerar-indice-candidatos.js . research/tarefas/T-184/fontes/indice-candidatos.txt
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(process.argv[2] || ".");
const OUT = process.argv[3];
const COMMIT = "4dcad5c430476578a5aa6779f8776a7ff8592e62";
const CODIGO = /\.(js|mjs|cjs|py|cpp|c|cu|h|hpp|sh|sage)$/i;
const DOC = /\.(md|txt|tex|log)$/i;
const DOC_MAX = 5e6; // documento acima disto nao e lido (declarado na saida)
const CORTE = 240; // caracteres por linha publicada
const CAP_F2 = 5; // linhas com hit publicadas por blob de faixa 2
const SAIDA = /console\.(log|error|warn|table)|\bprintf\b|\bfprintf\b|\bprint\s*\(|\bcout\b|\bcerr\b|\bputs\s*\(|stdout\.write|stderr\.write|writeFileSync|appendFileSync|\.write\(/;
const lf = (s) => s.replace(/\r\n/g, "\n");
const sha = (s) => crypto.createHash("sha256").update(s).digest("hex");
const git = (args, opts = {}) => execFileSync("git", args, { cwd: ROOT, maxBuffer: 4e9, ...opts });

// 1. populacao e termos — declarados antes de o executor ler qualquer candidato.
//    `termos`: todos os que definem candidato. `especificos`: subconjunto que sozinho poe o blob na faixa 1
//    (ID do claim, numero da celula, identificador proprio). Os demais so poem na faixa 1 com >= 2 termos.
const CLAIMS = [
  { id: "C-002", termos: ["OFF_k", "OFF\\[", "off.?diag", "decorrela"], especificos: ["OFF_k", "OFF\\[", "decorrela"] },
  { id: "C-003", termos: ["1\\.9958", "\\bR_k\\b", "\\bC_k\\b", "k\\s*\\*\\s*(Math\\.|np\\.|math\\.)?log\\(k\\)"], especificos: ["1\\.9958", "k\\s*\\*\\s*(Math\\.|np\\.|math\\.)?log\\(k\\)"] },
  { id: "C-010", termos: ["C-010", "ressonador|resonador|resonator", "\\b1\\.80\\b"], especificos: ["C-010", "ressonador|resonador|resonator"] },
  { id: "C-014", termos: ["15390|15\\.390|15,390", "schoof"], especificos: ["15390|15\\.390|15,390"] },
  { id: "C-016", termos: ["14351|14\\.351|14,351", "cornacchia"], especificos: ["14351|14\\.351|14,351"] },
  { id: "C-018", termos: ["C-018", "sato.?tate", "arcsin|asin\\(|arco.?seno|semicirc"], especificos: ["C-018", "arcsin|asin\\(|arco.?seno|semicirc"] },
  { id: "C-021", termos: ["C-021", "ihara", "crivo.?cliques|sieve.?clique", "curvatur"], especificos: ["C-021", "ihara", "crivo.?cliques|sieve.?clique"] },
  { id: "C-045", termos: ["robin", "lagarias", "redheffer", "riesz", "franel", "nicolas"], especificos: [] },
  { id: "C-050", termos: ["poisson", "bacia|basin"], especificos: [] },
  { id: "C-051", termos: ["sigma.?2|Σ²|number.?variance", "\\bGUE\\b"], especificos: ["sigma.?2|Σ²|number.?variance"] },
  { id: "C-063", termos: ["secp256k1", "barreira|barrier"], especificos: [] },
  { id: "C-066", termos: ["\\bv58\\b", "\\bGLV\\b", "kangaroo", "batch.?inv", "neg.?map"], especificos: ["\\bv58\\b"] },
  { id: "C-076", termos: ["backtrack.?greedy", "budget"], especificos: ["backtrack.?greedy"] },
  { id: "C-107", termos: ["s[eê]xtupl|sextupl|sextic", "eisenstein|Z\\[ω\\]|Z\\[w\\]"], especificos: ["s[eê]xtupl|sextupl|sextic"] },
  { id: "C-110", termos: ["\\bCUN\\b", "v.?hat|V̂", "1546|30300|722013"], especificos: ["\\bCUN\\b", "1546|30300|722013"] },
];
// controles positivos: o termo tem de acertar o arquivo nomeado, senao a receita esta quebrada
const CONTROLES = [
  { termo: "ressonador|resonador|resonator", arquivo: "legacy/labs/curvas_elipticas_schoof/codigo/np_cm_transition.cpp" },
  { termo: "kangaroo", sufixo: "v58_kangaroo_glv.cu" },
  { termo: "schoof", sufixo: "schoof_256.py" },
];

// 2. universo: arvore de 4dcad5c4 sob legacy/
const arvore = git(["ls-tree", "-r", "-l", COMMIT, "--", "legacy"], { encoding: "utf8" }).trim().split("\n").map((l) => {
  const [meta, p] = l.split("\t"); const [, tipo, blob, tam] = meta.split(/\s+/); return { p, tipo, blob, tam: Number(tam) };
}).filter((f) => f.tipo === "blob");
function lerBlobs(lista) {
  const out = git(["cat-file", "--batch"], { input: lista.map((f) => f.blob).join("\n") + "\n" });
  let off = 0; const res = [];
  for (const f of lista) {
    const nl = out.indexOf(10, off); const tam = Number(out.slice(off, nl).toString().split(" ")[2]);
    res.push(lf(out.slice(nl + 1, nl + 1 + tam).toString("utf8")).normalize("NFC")); off = nl + 1 + tam + 1;
  }
  return res;
}
const codigo = arvore.filter((f) => CODIGO.test(f.p));
const docs = arvore.filter((f) => DOC.test(f.p) && f.tam < DOC_MAX);
const docsGrandes = arvore.filter((f) => DOC.test(f.p) && f.tam >= DOC_MAX);
const textoCod = lerBlobs(codigo), textoDoc = lerBlobs(docs);
const linhasCod = textoCod.map((t) => t.split("\n"));
const corta = (s) => (s.length > CORTE ? s.slice(0, CORTE) + " [...]" : s);

// 3. controles
const ctrl = CONTROLES.map((c) => {
  const r = new RegExp(c.termo, "i");
  const alvo = codigo.findIndex((f) => (c.arquivo ? f.p === c.arquivo : f.p.endsWith("/" + c.sufixo)));
  const ok = alvo >= 0 && linhasCod[alvo].some((l) => r.test(l));
  return { ...c, achado: alvo >= 0 ? codigo[alvo].p : "(arquivo ausente da arvore)", ok };
});
const ctrlSaida = (() => { const i = codigo.findIndex((f) => f.p === CONTROLES[0].arquivo); return i >= 0 ? linhasCod[i].filter((l) => SAIDA.test(l)).length : 0; })();

// 4. pistas em documento: toda linha de doc do commit que contem o ID (hifen ASCII ou Unicode)
const NOME_COD = /[\w.-]+\.(?:js|mjs|py|cpp|c|cu|sh)\b/g;
const pistas = {};
for (const c of CLAIMS) {
  const r = new RegExp(c.id.replace("-", "[-‐‑–]") + "(?!\\d)");
  pistas[c.id] = [];
  docs.forEach((f, i) => textoDoc[i].split("\n").forEach((l, j) => { if (r.test(l)) pistas[c.id].push({ p: f.p, n: j + 1, l, nomes: [...l.matchAll(NOME_COD)].map((m) => m[0]) }); }));
}

// 4b. pistas nesta camada: linha de research/ (arvore de trabalho) que contem o ID do claim E um nome
//     de arquivo de codigo. Fora: bundle/ (copia congelada), eventos/, rodadas/, linhagens/src/ (snapshot
//     verbatim do REGISTRY), a propria pasta de T-184, e arquivos .log.md (historico de arquivo).
function varrer(dir, acc) {
  for (const e of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    const p = dir + "/" + e.name;
    if (e.isDirectory()) { if (["bundle", "eventos", "rodadas", "lease", "node_modules"].includes(e.name) || p === "research/linhagens/src" || p === "research/tarefas/T-184" || p === "research/projecoes") continue; varrer(p, acc); }
    else if (/\.(md|txt|csv|tsv|json|jsonl)$/i.test(e.name) && !/\.log\.md$/i.test(e.name)) acc.push(p);
  }
  return acc;
}
const arqResearch = varrer("research", []).sort();
const pistasR = {};
for (const c of CLAIMS) pistasR[c.id] = [];
for (const p of arqResearch) {
  const st = fs.statSync(path.join(ROOT, p)); if (st.size > DOC_MAX) continue;
  const linhas = lf(fs.readFileSync(path.join(ROOT, p), "utf8")).normalize("NFC").split("\n");
  for (const c of CLAIMS) {
    const r = new RegExp(c.id.replace("-", "[-‐‑–]") + "(?!\\d)");
    linhas.forEach((l, j) => { if (r.test(l) && /[\w.-]+\.(?:js|mjs|py|cpp|c|cu|sh)\b/.test(l)) pistasR[c.id].push({ p, n: j + 1, l }); });
  }
}

// 5. candidatos por claim, agrupados por blob
const blobs = new Map(); // blob -> { caminhos, i, tam, faixaPor: {claim: 1|2} }
const porClaim = {};
for (const c of CLAIMS) {
  const nomesPista = new Set(pistas[c.id].flatMap((x) => x.nomes).map((n) => n.toLowerCase()));
  const rs = c.termos.map((t) => ({ t, r: new RegExp(t, "i") }));
  const m = new Map();
  codigo.forEach((f, i) => {
    const acertos = rs.filter(({ r }) => linhasCod[i].some((l) => r.test(l))).map(({ t }) => t);
    const porPista = nomesPista.has(path.posix.basename(f.p).toLowerCase());
    if (!acertos.length && !porPista) return;
    if (!m.has(f.blob)) m.set(f.blob, { caminhos: [], i, tam: f.tam, acertos, porPista });
    m.get(f.blob).caminhos.push(f.p);
  });
  porClaim[c.id] = [...m].map(([blob, v]) => {
    const esp = v.acertos.filter((t) => c.especificos.includes(t));
    const faixa = esp.length || v.acertos.length >= 2 || v.porPista ? 1 : 2;
    const motivo = [esp.length ? `termo especifico (${esp.join(" ; ")})` : "", v.acertos.length >= 2 ? `${v.acertos.length} termos` : "", v.porPista ? "nome citado em pista de documento" : ""].filter(Boolean).join(" + ") || "1 termo generico";
    if (!blobs.has(blob)) blobs.set(blob, { caminhos: v.caminhos, i: v.i, tam: v.tam, faixas: {} });
    blobs.get(blob).faixas[c.id] = { faixa, acertos: v.acertos };
    return { blob, ...v, faixa, motivo };
  }).sort((a, b) => a.faixa - b.faixa || a.caminhos[0].localeCompare(b.caminhos[0]));
}

// 6. saida
const o = [];
const head = git(["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
const eu = lf(fs.readFileSync(__filename, "utf8"));
o.push("---", "id: research.tarefas.t-184.indice-candidatos", "tipo_documento: evidencia.saida_bruta", "estado_documental: final", "autoria: Guilherme Farias Lima", "criado_em: 2026-09-23", "atualizado_em: 2026-09-23", "---", "");
o.push("# T-184 — indice mecanico de candidatos: programas sob legacy/ em 4dcad5c4 que acertam os termos de cada um dos 15 claims C-prosa", "");
o.push("## Por que este arquivo existe", "");
o.push("Derivado da montagem (etapa 0) de T-184 por agente-2. Os 1.5xx arquivos de codigo sob `legacy/` no commit pai da exclusao somam",
  "varios MB, acima do teto de 1.000.000 B do bundle. Este arquivo congela, por claim, quais blobs acertam os termos declarados no gerador,",
  "e para os de faixa 1 TODA linha com hit e TODA linha de saida (print/log/write) verbatim, com numero de linha. Nada aqui decide se um",
  "programa imprime a grandeza da celula: isso e o trabalho da etapa 1.", "",
  "Este arquivo NAO afirma ausencia. Claim sem candidato aqui significa: zero hits para os termos declarados, nos arquivos de codigo",
  "com as extensoes declaradas, sob `legacy/` em 4dcad5c4 — nunca 'o programa nao existiu'. Programa que nao usa nenhum dos termos e",
  "invisivel a ele. Linha de saida que chama funcao auxiliar (o print esta em outra funcao ou outro arquivo) pode nao aparecer.", "");
o.push("## Proveniencia", "");
o.push(`- gerado em: ${new Date().toISOString()}`, `- HEAD do repositorio: ${head}`, `- commit varrido: ${COMMIT} (\`git ls-tree -r -l ${COMMIT} -- legacy\` + \`git cat-file --batch\`)`,
  `- node: ${process.version}`, "- comando: `node research/tarefas/T-184/fontes/gerar-indice-candidatos.js . research/tarefas/T-184/fontes/indice-candidatos.txt`",
  `- gerador: research/tarefas/T-184/fontes/gerar-indice-candidatos.js, sha256 (LF) ${sha(eu)}, ${Buffer.byteLength(eu)} B`,
  "- texto dos blobs: decodificado como UTF-8, CRLF -> LF, normalizado NFC; o regex e aplicado com flag `i`; numero de linha e o do blob com LF", "");
o.push("## Universo", "");
o.push(`- blobs sob legacy/ em 4dcad5c4: ${arvore.length}`, `- arquivos de codigo (extensao ${CODIGO.source}): ${codigo.length}, ${codigo.reduce((s, f) => s + f.tam, 0)} B`,
  `- documentos lidos para pistas (extensao ${DOC.source}, < ${DOC_MAX} B): ${docs.length}; documentos acima do teto, NAO lidos: ${docsGrandes.length}${docsGrandes.length ? " — " + docsGrandes.map((f) => f.p).join(", ") : ""}`,
  `- regex de linha de saida: \`${SAIDA.source}\``, `- corte por linha publicada: ${CORTE} caracteres; faixa 2 publica ate ${CAP_F2} linhas com hit por blob`, "");
o.push("## Controles positivos", "", "| termo | arquivo esperado | achado | acertou |", "|---|---|---|---|");
ctrl.forEach((c) => o.push(`| \`${c.termo}\` | \`${c.arquivo || "*/" + c.sufixo}\` | \`${c.achado}\` | ${c.ok ? "sim" : "NAO"} |`));
o.push("", `Controle do extrator de saida: \`${CONTROLES[0].arquivo}\` tem ${ctrlSaida} linhas de saida (tem de ser > 0).`, "");
o.push("## Termos por claim (consulta efetiva)", "", "Serializacao `JSON.stringify` de cada regex, e numero de blobs de codigo que acertam cada um.", "",
  "| claim | termo (JSON) | especifico | blobs com hit |", "|---|---|---|--:|");
for (const c of CLAIMS) for (const t of c.termos) {
  const r = new RegExp(t, "i"); const n = new Set(codigo.filter((f, i) => linhasCod[i].some((l) => r.test(l))).map((f) => f.blob)).size;
  o.push(`| ${c.id} | \`${JSON.stringify(t)}\` | ${c.especificos.includes(t) ? "sim" : "nao"} | ${n} |`);
}
o.push("", "Faixa 1 = blob que acerta um termo especifico, OU >= 2 termos distintos do claim, OU cujo nome de arquivo aparece numa linha de pista do claim.",
  "Faixa 2 = os demais (1 termo generico). A faixa e regra mecanica de orcamento, nao juizo de relevancia.", "");
o.push("## Resumo por claim", "", "| claim | pistas em doc | pistas com nome de codigo | candidatos | faixa 1 | faixa 2 |", "|---|--:|--:|--:|--:|--:|");
for (const c of CLAIMS) { const l = porClaim[c.id]; o.push(`| ${c.id} | ${pistas[c.id].length} | ${pistas[c.id].filter((x) => x.nomes.length).length} | ${l.length} | ${l.filter((x) => x.faixa === 1).length} | ${l.filter((x) => x.faixa === 2).length} |`); }
o.push("");
o.push("## Pistas em documento (linhas de doc de 4dcad5c4 que citam o ID)", "", "Pista nao e prova: e onde o legado disse algo sobre o claim. Verbatim, cortadas em " + CORTE + " caracteres.", "");
for (const c of CLAIMS) { o.push(`### ${c.id} — ${pistas[c.id].length} linhas`, ""); pistas[c.id].forEach((x) => o.push(`- \`${x.p}:${x.n}\`: ${corta(x.l)}`)); o.push(""); }
o.push("## Pistas nesta camada (linhas de research/ com o ID do claim e um nome de arquivo de codigo)", "",
  `Arvore de trabalho no HEAD acima; ${arqResearch.length} arquivos varridos (md/txt/csv/tsv/json/jsonl; fora bundle/, eventos/, rodadas/, lease/, linhagens/src/, projecoes/, T-184/ e *.log.md).`,
  "Pista nao e prova: o nome de arquivo pode ser de outro claim citado na mesma linha. Verbatim, cortadas em " + CORTE + " caracteres.", "");
for (const c of CLAIMS) { o.push(`### ${c.id} — ${pistasR[c.id].length} linhas`, ""); pistasR[c.id].forEach((x) => o.push(`- \`${x.p}:${x.n}\`: ${corta(x.l)}`)); o.push(""); }
o.push("## Candidatos por claim", "");
for (const c of CLAIMS) {
  o.push(`### ${c.id}`, "", "| faixa | blob | bytes | caminhos | termos que acertaram | motivo da faixa |", "|--:|---|--:|---|---|---|");
  porClaim[c.id].forEach((x) => o.push(`| ${x.faixa} | ${x.blob.slice(0, 12)} | ${x.tam} | \`${x.caminhos[0]}\`${x.caminhos.length > 1 ? ` (+${x.caminhos.length - 1})` : ""} | ${x.acertos.map((t) => "`" + JSON.stringify(t) + "`").join(" ; ") || "(nenhum)"} | ${x.motivo} |`));
  o.push("");
}
o.push("## Linhas por blob", "", "Cada blob aparece uma vez. `H` = linha com hit de algum termo de algum claim que o lista; `S` = linha de saida; `HS` = as duas.",
  "Faixa 1 (em qualquer claim): todas as linhas H e S. Faixa 2 em todos os claims que o listam: so H, ate " + CAP_F2 + ".", "");
const ordem = [...blobs].sort((a, b) => a[1].caminhos[0].localeCompare(b[1].caminhos[0]));
let nF1 = 0, nF2 = 0;
for (const [blob, b] of ordem) {
  const f1 = Object.values(b.faixas).some((x) => x.faixa === 1); f1 ? nF1++ : nF2++;
  const rs = [...new Set(Object.values(b.faixas).flatMap((x) => x.acertos))].map((t) => new RegExp(t, "i"));
  o.push(`### ${blob.slice(0, 12)} — ${b.caminhos[0]}${b.caminhos.length > 1 ? ` (+${b.caminhos.length - 1} copia(s) com o mesmo blob)` : ""}`, "",
    `blob \`${blob}\` · ${b.tam} B · ${linhasCod[b.i].length} linhas · claims: ${Object.entries(b.faixas).map(([k, v]) => `${k} (faixa ${v.faixa})`).join(", ")}`, "",
    ...(b.caminhos.length > 1 ? ["copias: " + b.caminhos.slice(1).map((p) => "`" + p + "`").join(", "), ""] : []));
  let n2 = 0; const L = [];
  linhasCod[b.i].forEach((l, j) => {
    const h = rs.some((r) => r.test(l)), s = SAIDA.test(l);
    if (f1 ? h || s : h && n2++ < CAP_F2) L.push(`${String(j + 1).padStart(5)} ${h && s ? "HS" : h ? "H " : "S "} ${corta(l)}`);
  });
  const omit = f1 ? 0 : Math.max(0, n2 - CAP_F2);
  o.push("```", ...L, "```", ...(omit ? [`(${omit} linhas com hit omitidas pelo teto da faixa 2)`] : []), "");
}
o.push("## Totais", "", `- blobs distintos listados: ${blobs.size}; com faixa 1 em algum claim: ${nF1}; so faixa 2: ${nF2}`);
o.push(`- controles: ${ctrl.filter((c) => c.ok).length} de ${ctrl.length} acertaram; linhas de saida no controle do extrator: ${ctrlSaida}`, "");
const texto = o.join("\n");
if (OUT) fs.writeFileSync(path.resolve(ROOT, OUT), texto); else process.stdout.write(texto);
console.error(`bytes ${Buffer.byteLength(texto)}; blobs ${blobs.size} (f1 ${nF1}, f2 ${nF2}); controles ${ctrl.map((c) => c.ok).join(",")}; saida-controle ${ctrlSaida}`);
if (ctrl.some((c) => !c.ok) || !ctrlSaida) process.exit(1);
