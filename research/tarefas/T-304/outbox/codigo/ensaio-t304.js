// research-meta
// id: research.tarefas.T-304.ensaio-t304
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-27
// atualizado_em: 2026-11-27
"use strict";

// T-304 — ensaio dos cinco itens (OP-1008, Z-106, OP-1005/Z-105, OP-1006, projetar-espinha) numa COPIA do
// repositorio FORA dele. Nada e escrito no repositorio: o script so le (git ls-files + clone local do .git) e
// escreve na copia e em --out. O C-113 REAL e copiado do disco; as fixtures de ataque vivem so na copia.
//
// Uso (cada fase e um processo; as copias A e B sao independentes):
//   node ensaio-t304.js preparar <repo> <copia>
//   node ensaio-t304.js medir    <copia> <saida.md>            fase 1: ferramentas ORIGINAIS (sem diff)
//   node ensaio-t304.js provar   <copia> <pasta dos diffs> <saida.md>   fase 2: aplica os diffs e re-mede
//   node ensaio-t304.js npmtest  <copia> <saida.txt>           node test/run.js na copia
// Em `provar`, a expectativa de cada ataque e conferida e o codigo de saida e 1 se qualquer uma falhar.

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFileSync, spawnSync } = require("node:child_process");

const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const lf = (s) => s.replace(/\r\n/g, "\n");

// ---- 0. copia -----------------------------------------------------------------------------------------------

function preparar(repo, copia) {
  repo = path.resolve(repo); copia = path.resolve(copia);
  if (copia.startsWith(repo + path.sep)) throw new Error("a copia tem de ficar FORA do repositorio");
  fs.rmSync(copia, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(copia), { recursive: true });
  const rel = { clonou: false };
  try {
    execFileSync("git", ["clone", "--no-checkout", "--local", "--quiet", repo, copia], { stdio: "pipe", maxBuffer: 1 << 28 });
    rel.clonou = true;
  } catch (e) { fs.mkdirSync(copia, { recursive: true }); rel.erro_clone = String(e.message).slice(0, 200); }
  const git = (...a) => execFileSync("git", a, { cwd: repo, encoding: "utf8", maxBuffer: 1 << 28 });
  const lista = git("ls-files", "-z", "research", "fontes-legadas", "lib", "test", "public", "artigos", "brain.js", "server.js", "package.json", "package-lock.json", ".gitattributes", ".gitignore", "AGENTS.md", "CLASSIFICACAO-2026-08-31.md", "FUNCIONAMENTO.md", "LEIA-ME-WORKTREE.md", "info_clique.txt").split("\0").filter(Boolean);
  let copiados = 0;
  for (const f of lista) {
    const origem = path.join(repo, f);
    if (!fs.existsSync(origem) || !fs.statSync(origem).isFile()) continue; // apagado no disco ou gitlink
    const dest = path.join(copia, f);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(origem, dest);
    copiados += 1;
  }
  if (rel.clonou) execFileSync("git", ["reset", "-q"], { cwd: copia, stdio: "pipe" }); // indice = HEAD; arvore = disco
  rel.rastreados = lista.length; rel.copiados = copiados;
  return rel;
}

// confere sha256 das ferramentas e testes copiados contra as linhas do manifesto de montagem
function conferirManifesto(copia, manifestoPath) {
  const m = fs.readFileSync(manifestoPath, "utf8");
  let conferidas = 0; const divergentes = [];
  for (const [, f, h] of m.matchAll(/\| [^|]+ \| ((?:research\/ferramentas\/|lib\/|test\/|research\/testes\/|research\/evidencias\/brain\/C-113\/|research\/governanca\/protocolos\/claim-nativo)[^ |]+|brain\.js) \| ([0-9a-f]{64}) \|/g)) {
    const p = path.join(copia, f);
    if (!fs.existsSync(p)) { divergentes.push(`${f}: ausente da copia`); continue; }
    conferidas += 1;
    if (sha(fs.readFileSync(p)) !== h) divergentes.push(f);
  }
  return { conferidas, divergentes };
}

// ---- fixtures de dossie nativo -------------------------------------------------------------------------------

function cabecalho(N, T, extra, linhasExtras) {
  const ancora = `[[research/evidencias/brain/${N}/evidencia.md#^A-BRAIN-${N}]]`;
  const c = {
    id: `EVD-A-BRAIN-${N}`, tipo_documento: "evidencia.dossie", estado_documental: "ativo", autoria: "Guilherme Farias Lima",
    criado_em: "2026-11-27", atualizado_em: "2026-11-27", alvo: `"${ancora}"`, tipo_enunciado: "afirmacao_condicional",
    estado_epistemico: "apoiado", rigor: "R3", originalidade: "nao_avaliada",
    origem_claim: "nativa", tarefa_origem: T, parecer_merito: `RC-${T}`, conformidade_evento: `research/tarefas/${T}/eventos/000009-tarefa-transicao.md`,
    ator_executor: "exec-a", ator_critico: "crit-b", ator_criacao: "integ-c", rascunho_sha256: "ab" + "0".repeat(62), ...extra,
  };
  const linhas = Object.entries(c).filter(([, v]) => v !== null).map(([k, v]) => `${k}: ${v}`);
  return ["---", ...linhas, ...(linhasExtras || []), "modo_sustentacao:", "  - argumento_teorico", "---"].join("\n");
}
const corpo = (N) => `\n\n# ${N}\n\n> [!afirmacao] A-BRAIN-${N} — afirmacao_condicional\n> enunciado ficticio do ensaio T-304\n> Evidência: [[research/evidencias/brain/${N}/evidencia.md]]\n^A-BRAIN-${N}\n\n## Enunciado-alvo\n\ntexto\n`;

// spec: { n, dossie: {campo: valor|null}, linhasExtras, semFrontMatter, parecer: [{ator|undefined}], eventoAtor: string|undefined, semEvento }
function montarFixture(copia, spec) {
  const N = `C-${spec.n}`, T = `T-${spec.n}`;
  const w = (rel, txt) => { const d = path.join(copia, rel); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, txt); };
  const escritos = [`research/evidencias/brain/${N}`, `research/tarefas/${T}`];
  if (spec.semFrontMatter) w(`research/evidencias/brain/${N}/evidencia.md`, `# ${N}\n\nsem front matter\n`);
  else w(`research/evidencias/brain/${N}/evidencia.md`, cabecalho(N, T, spec.dossie || {}, spec.linhasExtras) + corpo(N));
  w(`research/tarefas/${T}/tarefa.md`, `---\nid: ${T}\n---\n`);
  if (!spec.semEvento) {
    const ator = spec.eventoAtor === undefined ? "" : `ator: ${spec.eventoAtor}\n`;
    w(`research/tarefas/${T}/eventos/000009-tarefa-transicao.md`, `---\ntarefa_id: ${T}\nestado_destino: concluida\n${ator}---\n`);
  }
  (spec.parecer || [{ ator: "crit-b" }]).forEach((p, i) => {
    const ator = p.ator === undefined ? "" : `ator: ${p.ator}\n`;
    w(`research/revisoes/RC-${T}-${i}.md`, `---\nid: RC-${T}\nalvo_entidade: ${T}\n${ator}---\n`);
  });
  return () => { for (const r of escritos) fs.rmSync(path.join(copia, r), { recursive: true, force: true }); fs.readdirSync(path.join(copia, "research", "revisoes")).filter((f) => f.startsWith(`RC-${T}-`)).forEach((f) => fs.rmSync(path.join(copia, "research", "revisoes", f))); };
}

// ---- ataques a guarda (d) -------------------------------------------------------------------------------------
// `esperado`: trecho que a guarda NOVA tem de acusar (null = nenhum achado). `antes`: o que a guarda ORIGINAL faz
// (null = nenhum achado: e o defeito de OP-1008; trecho = a regra ja existia).
const CASOS_GUARDA = [
  { nome: "K0 controle: conforme (parecer.ator == ator_critico; evento.ator == integrador, distinto dos dois)", spec: { n: 901, eventoAtor: "integ-c" }, antes: null, esperado: null },
  { nome: "P1 ator do parecer difere de ator_critico", spec: { n: 902, eventoAtor: "integ-c", parecer: [{ ator: "outro-x" }] }, antes: null, esperado: "ator_critico crit-b difere do ator do parecer" },
  { nome: "P2 parecer sem campo ator", spec: { n: 903, eventoAtor: "integ-c", parecer: [{}] }, antes: null, esperado: "ator_critico crit-b difere do ator do parecer" },
  { nome: "B3 dois pareceres de mesmo id e alvo, um do ator_critico e outro do EXECUTOR (RC-T-304 achado 1; com `some` passava)", spec: { n: 904, eventoAtor: "integ-c", parecer: [{ ator: "crit-b" }, { ator: "exec-a" }] }, antes: null, esperado: "difere do ator do parecer" },
  { nome: "B3b o mesmo, com o parecer do executor primeiro (a ordem dos arquivos nao decide)", spec: { n: 909, eventoAtor: "integ-c", parecer: [{ ator: "exec-a" }, { ator: "crit-b" }] }, antes: null, esperado: "difere do ator do parecer" },
  { nome: "B3c controle: dois pareceres de mesmo id e alvo, ambos do ator_critico", spec: { n: 910, eventoAtor: "integ-c", parecer: [{ ator: "crit-b" }, { ator: "crit-b" }] }, antes: null, esperado: null },
  { nome: "B14 ator_executor presente mas VAZIO (parser devolve {}, truthy; RC-T-304 achado 2)", spec: { n: 911, eventoAtor: "integ-c", dossie: { ator_executor: "" } }, antes: null, esperado: "sem campo ator_executor" },
  { nome: "B14b rascunho_sha256 presente mas VAZIO", spec: { n: 912, eventoAtor: "integ-c", dossie: { rascunho_sha256: "" } }, antes: null, esperado: "sem campo rascunho_sha256" },
  { nome: "E1 evento de conformidade com ator == ator_executor", spec: { n: 905, eventoAtor: "exec-a" }, antes: null, esperado: "ator_executor" },
  { nome: "E2 evento de conformidade com ator == ator_critico", spec: { n: 906, eventoAtor: "crit-b" }, antes: null, esperado: "ator_critico" },
  { nome: "E3 evento de conformidade sem campo ator", spec: { n: 907 }, antes: null, esperado: "sem ator" },
  { nome: "E4 controle: evento.ator == ator_criacao (o caso normal do rito)", spec: { n: 908, eventoAtor: "integ-c" }, antes: null, esperado: null },
];

function filtroDoCaso(issues, n) { return issues.filter((i) => i.includes(`/C-${n}/`)); }

function rodarGuarda(copia) {
  const g = require(path.join(copia, "research", "ferramentas", "guardas-superficie.js"));
  const issues = []; const nativos = g.conferirClaimsNativos(copia, issues);
  return { issues, nativos };
}

function atacarGuarda(copia, aplicarExpectativa) {
  const linhas = []; let falhas = 0;
  for (const caso of CASOS_GUARDA) {
    const limpa = montarFixture(copia, caso.spec);
    let r; try { r = rodarGuarda(copia); } finally { limpa(); }
    const meus = filtroDoCaso(r.issues, caso.spec.n); const outros = r.issues.length - meus.length;
    const alvo = aplicarExpectativa ? caso.esperado : caso.antes;
    const ok = alvo === null ? meus.length === 0 : meus.some((i) => i.includes(alvo));
    if (aplicarExpectativa && (!ok || outros !== 0)) falhas += 1;
    linhas.push(`| ${caso.nome} | ${meus.length} | ${meus.map((i) => i.replace(/^research\/evidencias\/brain\/C-\d+\/evidencia\.md: /, "")).join(" ; ") || "—"} | ${outros} | ${aplicarExpectativa ? (ok && outros === 0 ? "ok" : "FALHOU") : "(medido)"} |`);
  }
  return { linhas, falhas };
}

// ---- Z-106: o teste de brain-file-backend com dossies de ataque ---------------------------------------------

function testeBrain(copia) {
  const r = spawnSync(process.execPath, ["--test", "--test-reporter=tap", "test/brain-file-backend.test.js"], { cwd: copia, encoding: "utf8", maxBuffer: 1 << 28, timeout: 300000 });
  const out = `${r.stdout || ""}${r.stderr || ""}`;
  const n = (k) => Number((out.match(new RegExp(`^(?:# |ℹ )${k} (\\d+)`, "m")) || [])[1]);
  return { code: r.status, pass: n("pass"), fail: n("fail"), out };
}
const CASOS_BRAIN = [
  { nome: "A1 ataque de RC-T-302: ` legado_id: C-998` com um espaco de recuo (fora do REGISTRY)", n: 998, linhasExtras: [" legado_id: C-998"], dossie: {} },
  { nome: "A2 controle: `legado_id: C-997` na coluna 0 (fora do REGISTRY)", n: 997, linhasExtras: ["legado_id: C-997"], dossie: {} },
  { nome: "A3 dossie sem front matter (era TypeError no `match(...)[1]`)", n: 996, semFrontMatter: true },
];
// Expectativa do teste NOVO (aplicar=true): controle e A3 passam (fail 0, sem TypeError); A1 e A2 reprovam (fail >= 1).
// Expectativa do teste ORIGINAL (medicao): controle e A1 passam (A1 e o defeito Z-106), A2 e A3 reprovam.
function atacarBrain(copia, aplicar) {
  const linhas = []; let falhas = 0;
  const base = testeBrain(copia);
  const okBase = base.fail === 0 && base.code === 0;
  if (aplicar && !okBase) falhas += 1;
  linhas.push(`| controle: sem fixture | ${base.pass} | ${base.fail} | ${base.code} | — | ${aplicar ? (okBase ? "ok" : "FALHOU") : "(medido)"} |`);
  const quer = aplicar ? { A1: "falha", A2: "falha", A3: "passa" } : {};
  for (const c of CASOS_BRAIN) {
    const limpa = montarFixture(copia, { n: c.n, dossie: c.dossie, linhasExtras: c.linhasExtras, semFrontMatter: c.semFrontMatter });
    let t; try { t = testeBrain(copia); } finally { limpa(); }
    const msg = (t.out.match(/(TypeError[^\n]*|C-99\d:[^\n]*|esperado[^\n]*|Cannot read[^\n]*)/) || [""])[0].slice(0, 140);
    const chave = c.nome.slice(0, 2); const q = quer[chave];
    const ok = !q || (q === "falha" ? t.fail >= 1 && t.code !== 0 : t.fail === 0 && t.code === 0 && !/TypeError/.test(t.out));
    if (!ok) falhas += 1;
    linhas.push(`| ${c.nome} | ${t.pass} | ${t.fail} | ${t.code} | ${msg || "—"} | ${aplicar ? (ok ? "ok" : "FALHOU") : "(medido)"} |`);
  }
  return { linhas, falhas };
}

// ---- projetar.js: null nas renderizacoes --------------------------------------------------------------------

function renderizar(copia) {
  const p = require(path.join(copia, "research", "ferramentas", "projetar.js"));
  const g = p.buildGraph({ projectRoot: copia });
  const index = p.renderIndex(g), html = p.renderHtml(g);
  const nativos = g.claims.filter((c) => c.presente_em === "so_research");
  const conta = (s, re) => (s.match(re) || []).length;
  return {
    g, index, html, nativos,
    nulos_html: conta(html, /\bnull\b/g), indef_html: conta(html, /\bundefined\b/g),
    nulos_index: conta(index, /\bnull\b/g), indef_index: conta(index, /\bundefined\b/g),
    linhas_html_nativo: html.split("\n").filter((l) => nativos.some((c) => l.includes(`<td>${c.id}</td>`))),
    linhas_index_nativo: index.split("\n").filter((l) => nativos.some((c) => l.includes(c.id))),
    linhas_nulas_index: index.split("\n").filter((l) => /\bnull\b|\bundefined\b/.test(l)),
  };
}

// ---- projetar-espinha.js ------------------------------------------------------------------------------------

function espinha(copia) {
  const r = spawnSync(process.execPath, ["research/ferramentas/projetar-espinha.js"], { cwd: copia, encoding: "utf8", maxBuffer: 1 << 28 });
  const lerp = (n) => { const p = path.join(copia, "research", "projecoes", n); return fs.existsSync(p) ? fs.readFileSync(p) : Buffer.alloc(0); };
  const f = lerp("fronteiras.md"), o = lerp("objetivos.md");
  const txt = `${f}${o}`;
  // parte dos LEGADOS: sem a linha de digest e sem a secao de nativos (so existe com nativo); tem de ser igual antes e depois
  const soLegados = (b) => lf(b.toString("utf8")).split("\n## Claims nativos")[0].split("\n").filter((l) => !l.startsWith("- digest")).join("\n");
  return {
    sha_legados_fronteiras: sha(soLegados(f)), sha_legados_objetivos: sha(soLegados(o)),
    secao_nativos: /## Claims nativos/.test(txt),
    code: r.status, saida: `${r.stdout || ""}${r.stderr || ""}`.trim(),
    sha_fronteiras: sha(lf(f.toString("utf8"))), sha_objetivos: sha(lf(o.toString("utf8"))),
    cita_c113: /C-113/.test(txt), claims_projetados: (txt.match(/claims projetados: \*\*(\d+)\*\*/g) || []).join(" | "),
  };
}

// RC-T-304 achado 4: nativo com valor hostil (pipe, objeto) nao desalinha a tabela da espinha. Devolve {linha, pedacos}.
function espinhaPipe(copia) {
  const limpa = montarFixture(copia, { n: 995, dossie: { estado_epistemico: "apoiado | confirmado | `x`", tarefa_origem: "T-900 |", tipo_enunciado: "" } });
  let linha = null;
  try {
    const r = spawnSync(process.execPath, ["research/ferramentas/projetar-espinha.js"], { cwd: copia, encoding: "utf8", maxBuffer: 1 << 28 });
    const f = fs.readFileSync(path.join(copia, "research", "projecoes", "fronteiras.md"), "utf8");
    linha = f.split("\n").find((l) => l.startsWith("| `C-995`")) || null;
    if (r.status !== 0) linha = `exit ${r.status}: ${r.stderr}`;
  } finally { limpa(); spawnSync(process.execPath, ["research/ferramentas/projetar-espinha.js"], { cwd: copia, encoding: "utf8" }); }
  return { linha, pedacos: linha ? linha.split(/(?<!\\)\|/).length : 0 };
}

// ---- fases --------------------------------------------------------------------------------------------------

function dossies(copia) {
  const dir = path.join(copia, "research", "evidencias", "brain");
  const { parseMarkdownFile } = require(path.join(copia, "research", "ferramentas", "metadata.js"));
  const pastas = fs.readdirSync(dir, { withFileTypes: true }).filter((e) => e.isDirectory() && /^C-\d+$/.test(e.name)).map((e) => e.name);
  const meta = (n) => { try { return parseMarkdownFile(path.join(dir, n, "evidencia.md")).metadata || {}; } catch { return {}; } };
  const comLegado = pastas.filter((n) => meta(n).legado_id);
  return { pastas: pastas.length, comLegado: comLegado.length, nativos: pastas.filter((n) => !meta(n).legado_id) };
}

function fase(copia, saida, { aplicar, diffDir, manifesto, base }) {
  const baseTxt = base && fs.existsSync(base) ? fs.readFileSync(base, "utf8") : null;
  copia = path.resolve(copia);
  const L = []; const say = (s = "") => { L.push(s); console.log(s); };
  let falhas = 0;
  say(`# Ensaio T-304 — ${aplicar ? "FASE 2: com os diffs aplicados" : "FASE 1: ferramentas originais, sem diff"}`);
  say("");
  say("## 0. Instrumento e ground truth");
  say(`- Node ${process.version}; ${execFileSync("git", ["--version"], { encoding: "utf8" }).trim()}; plataforma ${process.platform}; copia em ${copia} (fora do repositorio)`);
  say(`- .git na copia: ${fs.existsSync(path.join(copia, ".git"))}`);
  if (manifesto) { const m = conferirManifesto(copia, manifesto); say(`- sha256 de ferramentas/testes/C-113/protocolo copiados contra o manifesto de montagem: conferidas ${m.conferidas}, divergentes ${m.divergentes.length}${m.divergentes.length ? ` (${m.divergentes.join(", ")})` : ""}`); }
  if (aplicar) {
    const diffs = fs.readdirSync(diffDir).filter((f) => f.endsWith(".diff.txt") && !f.startsWith("ensaio") && f !== "historico.diff.txt").sort();
    say(`- diffs aplicados (git apply -p1, --check antes): ${diffs.join(", ")}`);
    for (const d of diffs) {
      const p = path.resolve(diffDir, d);
      const chk = spawnSync("git", ["apply", "-p1", "--check", p], { cwd: copia, encoding: "utf8" });
      if (chk.status !== 0) { say(`  - FALHOU --check ${d}: ${chk.stderr}`); falhas += 1; continue; }
      const ap = spawnSync("git", ["apply", "-p1", p], { cwd: copia, encoding: "utf8" });
      say(`  - ${d}: check exit ${chk.status}, apply exit ${ap.status}`);
      if (ap.status !== 0) falhas += 1;
    }
  }
  const d = dossies(copia);
  say(`- dossies C-* em research/evidencias/brain: ${d.pastas}; com legado_id (parser metadata.js): ${d.comLegado}; nativos: ${d.nativos.length} (${d.nativos.join(", ")})`);
  say("");

  say("## 1. Guarda (d) sobre o estado real da copia (C-113 real + legados)");
  const real = rodarGuarda(copia);
  say(`- conferirClaimsNativos: ${real.nativos} nativo(s) contado(s), ${real.issues.length} achado(s)`);
  real.issues.forEach((i) => say(`  - ${i}`));
  const acusaC113 = real.issues.filter((i) => i.includes("/C-113/")).length;
  const acusaLegados = real.issues.filter((i) => !i.includes("/C-113/")).length;
  say(`- achados contra o C-113: ${acusaC113}; achados contra outros dossies (os ${d.comLegado} legados e demais): ${acusaLegados}`);
  if (aplicar && (real.issues.length !== 0 || real.nativos !== d.nativos.length)) falhas += 1;
  say("");

  say("## 2. Ataques a guarda (d): " + (aplicar ? "guarda NOVA, expectativa conferida" : "guarda ORIGINAL, o que ela diz de cada ataque"));
  say("");
  say("| caso | achados do caso | achados | achados fora do caso | resultado |");
  say("|---|---|---|---|---|");
  const ataques = atacarGuarda(copia, aplicar);
  ataques.linhas.forEach(say);
  falhas += ataques.falhas;
  say("");

  say("## 3. Z-106: test/brain-file-backend.test.js com dossies de ataque (node --test, na copia)");
  say("");
  say("| caso | pass | fail | exit | primeira mensagem | resultado |");
  say("|---|---|---|---|---|---|");
  const brain = atacarBrain(copia, aplicar);
  brain.linhas.forEach(say);
  falhas += brain.falhas;
  say("");

  say("## 4. projetar.js: o que o C-113 real vira em renderIndex e renderHtml");
  const r = renderizar(copia);
  say(`- claims no grafo: ${r.g.claims.length}; so_research: ${r.nativos.map((c) => `${c.id} (status ${JSON.stringify(c.status)}, text ${JSON.stringify(c.text)}, frontier ${JSON.stringify(c.frontier)}, rigor ${c.rigor}, tipo ${c.statement_type})`).join("; ")}`);
  say(`- palavra null no html: ${r.nulos_html}; undefined no html: ${r.indef_html}; null no index.md: ${r.nulos_index}; undefined no index.md: ${r.indef_index}`);
  say("- linhas do html que citam o nativo:");
  r.linhas_html_nativo.forEach((l) => say(`  - \`${l}\``));
  say("- linhas do index.md que citam o nativo:");
  r.linhas_index_nativo.forEach((l) => say(`  - \`${l.slice(0, 220)}\``));
  say(`- linhas do index.md com null/undefined: ${r.linhas_nulas_index.length}`);
  r.linhas_nulas_index.slice(0, 5).forEach((l) => say(`  - \`${l.slice(0, 200)}\``));
  // grafo sintetico: so_research com frontier preenchido (a linha 529 so e alcancada assim)
  const p = require(path.join(copia, "research", "ferramentas", "projetar.js"));
  const sint = JSON.parse(JSON.stringify(r.g));
  sint.claims.push({ id: "C-777", text: null, status: null, frontier: sint.frontiers[0]?.id ?? "F-01", source: "research", presente_em: "so_research", rigor: "R3", statement_type: "afirmacao_condicional" });
  const idxSint = p.renderIndex(sint), htmlSint = p.renderHtml(sint);
  say(`- grafo sintetico (so_research COM frontier ${sint.claims.at(-1).frontier}): linhas do index.md com C-777: ${idxSint.split("\n").filter((l) => l.includes("C-777")).map((l) => `\`${l}\``).join(" ; ") || "nenhuma"}; null no html: ${(htmlSint.match(/\bnull\b/g) || []).length}`);
  if (aplicar) {
    if (r.nulos_html + r.indef_html + r.nulos_index + r.indef_index !== 0) { say("- FALHOU: ainda ha null/undefined no real"); falhas += 1; }
    if (/\bnull\b|\bundefined\b/.test(idxSint.split("\n").filter((l) => l.includes("C-777")).join("\n")) || /\bnull\b|\bundefined\b/.test(htmlSint.split("\n").filter((l) => l.includes("C-777")).join("\n"))) { say("- FALHOU: null no grafo sintetico"); falhas += 1; }
  }
  say("");

  say("## 5. projetar-espinha.js (roda NA COPIA; o PROJECT_ROOT dele e a copia)");
  const e = espinha(copia);
  say(`- exit ${e.code}; saida: ${e.saida.replace(/\n/g, " / ")}`);
  say(`- sha256 (LF) de fronteiras.md: ${e.sha_fronteiras}; de objetivos.md: ${e.sha_objetivos}`);
  say(`- projecoes citam C-113: ${e.cita_c113}; secao "Claims nativos" presente: ${e.secao_nativos}; ${e.claims_projetados}`);
  const pipe = espinhaPipe(copia);
  say(`- pipe: nativo C-995 com \`estado_epistemico: apoiado | confirmado | x\`, \`tarefa_origem: T-900 |\` e \`tipo_enunciado:\` vazio: pedacos entre barras nao escapadas = ${pipe.pedacos} (esperado 9 = 7 celulas); linha: \`${pipe.linha}\``);
  if (aplicar && (pipe.pedacos !== 9 || /\[object Object\]/.test(String(pipe.linha)))) { say("- FALHOU: o pipe desalinhou a tabela da espinha"); falhas += 1; }
  say(`- sha256 (LF) da parte dos LEGADOS (sem linhas de digest, sem a secao de nativos): fronteiras ${e.sha_legados_fronteiras}; objetivos ${e.sha_legados_objetivos}`);
  say(`- sha256 (LF) de index.md de projetar.js: ${sha(lf(r.index))}; de index.html sem a linha do nativo: ${sha(lf(r.html.split("\n").filter((l) => !r.nativos.some((c) => l.includes(`<td>${c.id}</td>`))).join("\n")))}`);
  if (aplicar && baseTxt) {
    for (const [rot, re] of [["fronteiras legados", /LEGADOS[^:]*: fronteiras ([0-9a-f]{64})/], ["objetivos legados", /; objetivos ([0-9a-f]{64})/], ["index.md", /index\.md de projetar\.js: ([0-9a-f]{64})/], ["index.html sem nativo", /sem a linha do nativo: ([0-9a-f]{64})/]]) {
      const antes = (baseTxt.match(re) || [])[1];
      const atual = (L.join("\n").match(re) || [])[1];
      const ok = Boolean(antes) && antes === atual;
      say(`- ${rot}: antes ${antes ? antes.slice(0, 12) : "?"} depois ${atual ? atual.slice(0, 12) : "?"} -> ${ok ? "IGUAL" : "DIFERENTE (FALHOU)"}`);
      if (!ok) falhas += 1;
    }
    if (!e.cita_c113 || !e.secao_nativos) { say("- FALHOU: a projecao nao lista o C-113"); falhas += 1; }
  }
  say("");

  for (const [nome, args] of [["guardas-superficie.js", ["research/ferramentas/guardas-superficie.js"]], ["projetar.js", ["research/ferramentas/projetar.js"]]]) {
    const s = spawnSync(process.execPath, args, { cwd: copia, encoding: "utf8", maxBuffer: 1 << 28 });
    say(`## 6. node ${args[0]} na copia: exit ${s.status}`);
    say("```"); say(`${s.stdout || ""}${s.stderr || ""}`.trim()); say("```"); say("");
    if (saida) fs.writeFileSync(path.join(path.dirname(saida), `${nome.replace(/\.js$/, "")}-copia.txt`), `${s.stdout || ""}${s.stderr || ""}`, "utf8");
  }
  say(`## Veredito do ensaio: ${aplicar ? (falhas === 0 ? "PASSOU (todas as expectativas conferem)" : `FALHOU (${falhas} expectativa(s) nao conferem)`) : "medicao (sem expectativa)"}`);
  if (saida) fs.writeFileSync(saida, L.join("\n") + "\n", "utf8");
  return { falhas, linhas: L };
}

function npmtest(copia, saida) {
  const t0 = Date.now();
  const r = spawnSync(process.execPath, ["test/run.js"], { cwd: path.resolve(copia), encoding: "utf8", maxBuffer: 1 << 29, timeout: 900000 });
  const out = `${r.stdout || ""}${r.stderr || ""}`;
  const n = (k) => Number((out.match(new RegExp(`^(?:# |ℹ )${k} (\\d+)`, "m")) || [])[1]);
  const falhos = [...out.matchAll(/^not ok \d+ - (.*)$/gm)].map((m) => m[1]);
  const resumo = `exit ${r.status}; tests ${n("tests")}; pass ${n("pass")}; fail ${n("fail")}; skipped ${n("skipped")}; parede ${((Date.now() - t0) / 1000).toFixed(1)} s; cpu_somada/parede nao medida\nnao-ok: ${falhos.join(" | ") || "nenhum"}\n--- saida ---\n`;
  if (saida) fs.writeFileSync(saida, resumo + out, "utf8");
  console.log(resumo.trim());
  return { code: r.status, falhos };
}

function main(argv) {
  const [cmd, ...a] = argv;
  if (cmd === "preparar") { console.log(JSON.stringify(preparar(a[0], a[1]))); return 0; }
  if (cmd === "medir") return fase(a[0], a[1], { aplicar: false, manifesto: a[2] }).falhas ? 1 : 0;
  if (cmd === "provar") return fase(a[0], a[2], { aplicar: true, diffDir: a[1], manifesto: a[3], base: a[4] }).falhas ? 1 : 0;
  if (cmd === "npmtest") return npmtest(a[0], a[1]).code ? 1 : 0;
  console.error("uso: ver cabecalho"); return 2;
}

module.exports = { preparar, conferirManifesto, montarFixture, CASOS_GUARDA, CASOS_BRAIN, rodarGuarda, atacarGuarda, atacarBrain, renderizar, espinha, fase, npmtest, main };
if (require.main === module) process.exitCode = main(process.argv.slice(2));
