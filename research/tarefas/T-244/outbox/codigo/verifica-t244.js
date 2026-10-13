// verifica-t244.js -- T-244. Le SO o bundle congelado (research/tarefas/T-244/bundle/arquivos); escreve apenas em
// os.tmpdir()/t244 (copia do draft para compilar). Sem rede. Sai com 1 se alguma verificacao falhar.
// Uso: node research/tarefas/T-244/outbox/codigo/verifica-t244.js [raiz-do-repositorio]
"use strict";
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const crypto = require("node:crypto");
const { spawnSync } = require("node:child_process");

const ROOT = path.resolve(process.argv[2] || path.join(__dirname, "..", "..", "..", "..", ".."));
const A = path.join(ROOT, "research", "tarefas", "T-244", "bundle", "arquivos");
const NOTA = path.join(ROOT, "research", "tarefas", "T-244", "outbox", "nota-datada.md");
const F = "research/tarefas/T-240/fontes-externas/";
const X71 = F + "IWA-1971-actaarith-19-1-extrato.md";
const X78 = F + "IWA-1978-dema-11-225-extrato.md";
const XTE = F + "IWA-terceiros-mcom-extrato.md";
const DRAFT = "artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex";
const RGAP = "fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md";
const RCNP = "fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md";
const N227 = "research/tarefas/T-227/outbox/nota-datada.md";
const N232 = "research/tarefas/T-232/outbox/nota-datada.md";

let falhas = 0;
const out = [];
const say = (s) => { out.push(s); console.log(s); };
const fail = (s) => { falhas++; say("FALHA " + s); };
const ler = (rel) => fs.readFileSync(path.join(A, rel), "utf8");
const lines = (rel) => ler(rel).split("\n");
function achar(rel, t) {
  const txt = ler(rel);
  const i = txt.indexOf(t);
  if (i < 0) return null;
  return { linha: txt.slice(0, i).split("\n").length, n: txt.split(t).length - 1 };
}
function trecho(id, rel, t, esperado) {
  const r = achar(rel, t);
  if (!r) return fail(`${id} ausente em ${rel}: ${JSON.stringify(t)}`);
  if (esperado && r.n !== esperado.n) return fail(`${id} ocorrencias ${r.n} != ${esperado.n}`);
  if (esperado && esperado.linha && r.linha !== esperado.linha) return fail(`${id} linha ${r.linha} != ${esperado.linha}`);
  say(`${id} ok  ${rel} linha ${r.linha} (ocorrencias ${r.n})`);
}
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");

function main() {
  say("# verifica-t244 (le so o bundle; Node " + process.version + ")");

  // A. ground truth: crivo proprio, tabela publicada (agente-cientifico.md secao 3)
  const N = 1_000_000, c = new Uint8Array(N + 1);
  let pi = 0;
  for (let i = 2; i <= N; i++) { if (!c[i]) { pi++; for (let j = i * i; j <= N; j += i) c[j] = 1; } }
  if (pi !== 78498) fail(`pi(10^6) = ${pi}, esperado 78498`); else say("A ground truth: pi(10^6) = 78498 ok");

  // B. ramo 1 do criterio de morte: as tres formas nos extratos copiados para este bundle
  say("\n# B. trechos dos extratos de T-240 (T1/T2, T6/T7, T13/T14 sao o criterio de morte; os demais sustentam o texto)");
  trecho("T1", X71, "`C_0(r) << r^2 log^2 r`");
  trecho("T2", X71, "thus `C_0(r) << r^2 log^2 r`");
  trecho("T3", X71, "`C_0(r) < r^2 exp(log r)^{13/14}`");
  trecho("T5", X71, "O artigo nao escreve `r^2 log r`");
  trecho("T6", X78, "  75|                         C(r) r2 log2 r.");
  trecho("T7", X78, "  52| (1 )            C0(r) r2 log2 r.");
  trecho("T8", X78, " 258| from [3] the estimate C(r)          r2log4r.");
  trecho("T10", X78, "  37| f o r a l l e > 0 . Of course by the s i e v e method the exponent 2");
  trecho("T12", X78, "`c (1 - 1/q_1)^{-1} ... (1 - 1/q_r)^{-1} r^2 log r`");
  trecho("T13", XTE, "  91|                                             h(r) r2 log r.");
  trecho("T14", XTE, "  36|                                          h(k) ≤ C (k log k)2");
  for (const [id, rel, t] of [
    ["N1", X78, "C(r) << r^2."], ["N2", X78, "C(r) r2 log r."], ["N3", X71, "C_0(r) << r^2 log^3 r"],
    ["N4", XTE, "h(r) r2 log2 r"], ["N6", X78, " 258| from [3] the estimate C(r)          r2log2r."],
  ]) { if (achar(rel, t)) fail(`${id} controle negativo PRESENTE: ${t}`); else say(`${id} AUSENTE como esperado: ${JSON.stringify(t)}`); }

  // C. linhas do draft e dos RESUMO que a nota anota
  say("\n# C. alvos no bundle");
  trecho("D23", DRAFT, "confirmation of the quadratic scaling $K_{crit} = O(n^2)$ consistent with Iwaniec's theorem", { n: 1, linha: 23 });
  trecho("D76", DRAFT, "confirming the quadratic upper bound $K_{crit}(n) = O(n^2)$ consistent with Iwaniec's theorem \\cite{Iwaniec78}", { n: 1, linha: 76 });
  trecho("D190", DRAFT, "The quadratic upper bound $j(P_n\\#) = O(n^2)$ was proved by Iwaniec \\cite{Iwaniec78}.", { n: 1, linha: 190 });
  trecho("D29", DRAFT, "\\cite{Erdos50,Iwaniec78}", { n: 1, linha: 29 });
  trecho("R22g", RGAP, "**Escala quadrática**: K_crit ≈ 0.43 × π(B)² (Iwaniec 1978) | Analítico ✅", { n: 1, linha: 22 });
  trecho("R37c", RCNP, "**Conexão Jacobsthal**: K_crit empiricamente alinhado com Iwaniec (1978)", { n: 1, linha: 37 });
  trecho("R22c", RCNP, "| 1 | **K_crit ≈ 0.43 × π(B)²** — escala quadrática da muralha NP | Validado analiticamente ✅ |", { n: 1, linha: 22 });
  trecho("E227a", N227, "O corpo de Iwaniec 1978 **não foi lido**");
  trecho("E227b", N227, "corpo de Iwaniec 1978 não lido");
  trecho("E227c", N227, "o corpo de Iwaniec 1978 não foi lido; 021a atribui a ele");
  trecho("E232a", N232, "(the body of Iwaniec 1978 and 1971 was NOT read)");
  trecho("E232b", N232, "None of the lines read attributes a plain O(n^2) to Iwaniec.");
  trecho("OP877", N227, "h(k) ≤ C·k²/(log log 3k)²");
  trecho("OP877u", N227, "review: status: unchecked");
  const dl = lines(DRAFT);
  const comIw = dl.map((l, i) => (/Iwaniec/.test(l) ? i + 1 : 0)).filter(Boolean);
  say(`draft: ${dl.length} elementos em split("\\n") (wc -l = ${dl.length - 1}); linhas com Iwaniec (RegExp /Iwaniec/, sem flag i) = [${comIw.join(",")}]`);
  for (const [rel, nome] of [[DRAFT, "draft"], [RGAP, "RESUMO primos_gaps"], [RCNP, "RESUMO Frente C"]]) {
    const n = (ler(rel).match(/T-240/g) || []).length;
    if (n) fail(`ramo 2 do criterio de morte: ${nome} no bundle ja cita T-240 (${n})`); else say(`ramo 2 (dentro do bundle): ${nome} nao cita T-240 (0 ocorrencias); controle positivo /Iwaniec/ = ${(ler(rel).match(/Iwaniec/g) || []).length}`);
  }
  const cr = ler(DRAFT).includes("\r");
  say(`draft tem CR: ${cr}; sha256 (bytes brutos, = LF porque nao ha CR): ${sha(fs.readFileSync(path.join(A, DRAFT)))}`);

  // D. blocos LaTeX de nota-datada.md
  say("\n# D. blocos LaTeX da nota");
  const nota = fs.readFileSync(NOTA, "utf8");
  const blocos = [...nota.matchAll(/```latex\n([\s\S]*?)\n```/g)].map((m) => m[1]);
  if (blocos.length !== 2) return fail(`esperados 2 blocos latex, achei ${blocos.length}`);
  const MI = /^% --- nota datada T-244 \/ OP-903 \(2026-10-13\)[^\n]*---$/m;
  const MF = "% --- fim da nota datada T-244 ---";
  blocos.forEach((b, k) => {
    const nome = "AB"[k];
    const ls = b.split("\n");
    if (!MI.test(ls[0])) fail(`bloco ${nome}: primeira linha nao e o marcador de abertura`);
    if (ls[ls.length - 1] !== MF) fail(`bloco ${nome}: ultima linha nao e o marcador de fim`);
    const corpo = ls.slice(1, -1);
    const pct = corpo.filter((l) => /(^|[^\\])%/.test(l));
    if (pct.length) fail(`bloco ${nome}: ${pct.length} linha(s) do corpo com % nao escapado (viraria comentario)`);
    let prof = 0, ok = true;
    for (const ch of corpo.join("\n").replace(/\\[{}]/g, "")) { if (ch === "{") prof++; if (ch === "}") { prof--; if (prof < 0) ok = false; } }
    if (!ok || prof !== 0) fail(`bloco ${nome}: chaves desbalanceadas (${prof})`);
    const dol = (corpo.join("\n").replace(/\\\$/g, "").match(/\$/g) || []).length;
    if (dol % 2) fail(`bloco ${nome}: numero impar de $ (${dol})`);
    if (!/^\\noindent\\emph\{Dated note \(2026-10-13; T-244, from OP-903;/.test(corpo[0])) fail(`bloco ${nome}: nao traz a identificacao visivel da nota`);
    if (!/\\par$/.test(corpo[corpo.length - 1])) fail(`bloco ${nome}: nao termina em \\par`);
    say(`bloco ${nome}: ${ls.length} linhas, marcadores ok, chaves e $ balanceados, sem % no corpo`);
  });

  // E. insercao no draft (copia temporaria), reversibilidade e compilacao
  say("\n# E. insercao simulada e compilacao (pasta temporaria)");
  const ancoras = [
    { bloco: 0, antes: `%     asymptotic bound either way; "confirming" is the author's reading, not a measurement.` },
    { bloco: 1, antes: `% (as reported by the sources above) and cite the unrestricted O(n^2) question as Jacobsthal's.` },
  ];
  const orig = dl.slice();
  const novo = orig.slice();
  const pos = [];
  for (const a of ancoras) {
    const idx = orig.map((l, i) => (l === a.antes ? i : -1)).filter((i) => i >= 0);
    if (idx.length !== 1) { fail(`ancora do bloco ${"AB"[a.bloco]} ocorre ${idx.length} vezes`); continue; }
    if (orig[idx[0] + 1] !== "% --- end of dated note ---") { fail(`linha seguinte a ancora ${"AB"[a.bloco]} nao e o fim do bloco de T-232`); continue; }
    pos.push({ ins: idx[0] + 2, bloco: a.bloco, ancoraLinha: idx[0] + 1 });
  }
  for (const p of pos.sort((x, y) => y.ins - x.ins)) novo.splice(p.ins, 0, ...blocos[p.bloco].split("\n"));
  say(`ancoras (linhas 1-based do draft de hoje): ${pos.map((p) => "bloco " + "AB"[p.bloco] + " depois da l." + (p.ancoraLinha + 1)).join("; ")}`);
  // reversibilidade: removendo os blocos recupera-se o original byte a byte
  let rev = novo.join("\n");
  for (const b of blocos) rev = rev.replace(b + "\n", "");
  if (rev !== orig.join("\n")) fail("remover os blocos nao devolve o draft original byte a byte"); else say("reversivel: sem os blocos o draft volta byte a byte ao original (nenhuma linha existente mudou)");
  say(`draft depois: ${novo.length - 1} linhas (wc -l), sha256 ${sha(Buffer.from(novo.join("\n")))}`);
  const dir = path.join(os.tmpdir(), "t244");
  fs.mkdirSync(path.join(dir, "orig"), { recursive: true });
  fs.mkdirSync(path.join(dir, "novo"), { recursive: true });
  fs.writeFileSync(path.join(dir, "orig", "d.tex"), orig.join("\n"));
  fs.writeFileSync(path.join(dir, "novo", "d.tex"), novo.join("\n"));
  const tex = (sub) => {
    const r = spawnSync("pdflatex", ["-interaction=nonstopmode", "-halt-on-error", "d.tex"], { cwd: path.join(dir, sub), encoding: "utf8" });
    const log = fs.existsSync(path.join(dir, sub, "d.log")) ? fs.readFileSync(path.join(dir, sub, "d.log"), "utf8") : "";
    return { r, erros: (log.match(/^! .*$/gm) || []), log };
  };
  const probe = spawnSync("pdflatex", ["--version"], { encoding: "utf8" });
  if (probe.error || probe.status !== 0) { say("pdflatex ausente neste ambiente: compilacao NAO verificada"); }
  else {
    say("motor: " + probe.stdout.split("\n")[0]);
    // o draft inclui uma figura que nao esta no bundle; -halt-on-error pararia nela. Compila-se sem halt.
    const run = (sub) => { const r = spawnSync("pdflatex", ["-interaction=nonstopmode", "d.tex"], { cwd: path.join(dir, sub), encoding: "utf8" }); const log = fs.readFileSync(path.join(dir, sub, "d.log"), "utf8"); return { erros: (log.match(/^! .*$/gm) || []), pags: (log.match(/Output written on d\.pdf \((\d+) page/) || [])[1] }; };
    const o = run("orig"), n = run("novo");
    say(`original: erros ${o.erros.length} [${[...new Set(o.erros)].join(" | ")}], paginas ${o.pags}`);
    say(`com notas: erros ${n.erros.length} [${[...new Set(n.erros)].join(" | ")}], paginas ${n.pags}`);
    if (n.erros.length !== o.erros.length) fail("a insercao mudou o numero de erros de compilacao");
    const txt = (() => { const r = spawnSync("pdftotext", [path.join(dir, "novo", "d.pdf"), "-"], { encoding: "utf8" }); return r.status === 0 ? r.stdout : null; })();
    if (txt === null) say("pdftotext ausente: aparicao da nota no PDF nao verificada por texto");
    else { const vis = (txt.match(/Dated note \(2026-10-13; T-244/g) || []).length; if (vis !== 2) fail(`a nota deveria aparecer 2 vezes no PDF, apareceu ${vis}`); else say("a identificacao da nota aparece 2 vezes no texto do PDF (visivel)"); }
  }

  // F. modelo do PSQ
  say("\n# F. texto do overlay dos PSQ");
  const m = nota.match(/```markdown\n(\*\*Nota datada 2026-10-13[\s\S]*?)\n```/);
  if (!m) fail("texto do overlay nao achado");
  else {
    const t = m[1];
    const ph = [...new Set(t.match(/\{[A-Z_ÚÍ]+\}/g) || [])];
    say(`placeholders do modelo: ${ph.join(" ")}`);
    for (const p of ph) if (!nota.includes("`" + p + "` = ") && !nota.includes(p + "` = ") && !nota.includes(p + " = ")) { /* definido em lista abaixo */ }
    for (const p of ["{ALVO}", "{LINHAS}", "{LINHAS_CURTO}", "{ESPECÍFICO}"]) if (!new RegExp("`" + p.replace(/[{}]/g, "\\$&") + "` = ").test(nota)) fail(`placeholder ${p} sem definicao por alvo`);
    if (!/^\*\*Nota datada 2026-10-13 /.test(t)) fail("primeira linha sem a data");
    if (t.split("\n").some((l) => l.startsWith("> "))) fail("texto do overlay traz prefixo '> '");
    say(`modelo: ${t.split("\n").length} linhas, primeira linha com a data 2026-10-13, sem prefixo '> '`);
  }
  say(`\nfalhas: ${falhas}`);
  return falhas;
}
if (require.main === module) { const f = main(); process.exitCode = f ? 1 : 0; }
module.exports = { main };
