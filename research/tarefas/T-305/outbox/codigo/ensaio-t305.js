// research-meta
// id: research.tarefas.T-305.ensaio-t305
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-27
// atualizado_em: 2026-11-27
"use strict";

// T-305 — ensaio dos tres itens (OP-1010, OP-1012, Z-107) numa COPIA do repositorio FORA dele. O script so le o
// repositorio (git ls-files + clone local do .git) e escreve na copia e em --out. Nada e gravado no repositorio.
//
// Uso (cada subcomando e um processo):
//   node ensaio-t305.js preparar <repo> <copia-com-git>        git ls-files copiados + .git clonado (--local)
//   node ensaio-t305.js derivar  <copia-com-git> <copia-sem-git>   mesma arvore, SEM .git
//   node ensaio-t305.js catraca  <repo> <saida.txt>            medicao: montar-contexto.js esta em ARQUIVOS_N3?
//   node ensaio-t305.js diffs    <repo> <copia> <pasta-saida>  diff por arquivo (a/ b/), com sha256 LF de cada diff
//   node ensaio-t305.js e3       <copia> <saida.txt>           node --test T-174 E3 na copia; conta pass/fail/skipped
//   node ensaio-t305.js espinha  <copia> <saida.txt>           item 3: ataque a\|b com divisor que consome o par
//   node ensaio-t305.js allowlist <copia> <saida.txt>          item 1: planos reais (claim, pesquisa, ataques)
//   node ensaio-t305.js npmtest  <copia> <saida.txt>           node test/run.js na copia (o que `npm test` roda)
//   node ensaio-t305.js contra   <repo> <copia> <saida.txt>    testes novos contra as ferramentas ORIGINAIS (tem de falhar)
// Cada subcomando sai com 1 se alguma expectativa falhar.

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFileSync, spawnSync } = require("node:child_process");

const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const lf = (s) => s.replace(/\r\n/g, "\n");
const ARQUIVOS_DO_ENSAIO = [
  "research/ferramentas/montar-contexto.js",
  "research/testes/montar-contexto.test.js",
  "research/testes/frente-cientifica.test.js",
  "research/ferramentas/projetar-espinha.js",
  "research/testes/claims-nativos.test.js",
];

// ---- copia -------------------------------------------------------------------------------------------------

function preparar(repo, copia) {
  repo = path.resolve(repo); copia = path.resolve(copia);
  if (copia.startsWith(repo + path.sep)) throw new Error("a copia tem de ficar FORA do repositorio");
  fs.rmSync(copia, { recursive: true, force: true });
  fs.mkdirSync(path.dirname(copia), { recursive: true });
  const rel = { clonou: false };
  execFileSync("git", ["clone", "--no-checkout", "--local", "--quiet", repo, copia], { stdio: "pipe", maxBuffer: 1 << 28 });
  rel.clonou = true;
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
  execFileSync("git", ["reset", "-q"], { cwd: copia, stdio: "pipe" }); // indice = HEAD; arvore = disco
  rel.rastreados = lista.length; rel.copiados = copiados;
  return rel;
}

function derivar(comGit, semGit) {
  comGit = path.resolve(comGit); semGit = path.resolve(semGit);
  if (!fs.existsSync(path.join(comGit, ".git"))) throw new Error("a origem da derivacao precisa ter .git");
  fs.rmSync(semGit, { recursive: true, force: true });
  fs.cpSync(comGit, semGit, { recursive: true, filter: (src) => path.basename(src) !== ".git" });
  if (fs.existsSync(path.join(semGit, ".git"))) throw new Error("a copia sem-git ainda tem .git");
  return { arquivos: contar(semGit) };
}
function contar(dir) { let n = 0; for (const e of fs.readdirSync(dir, { withFileTypes: true })) n += e.isDirectory() ? contar(path.join(dir, e.name)) : 1; return n; }

// ---- medicao da catraca ------------------------------------------------------------------------------------

function medirCatraca(repo, saida) {
  const c = require(path.join(path.resolve(repo), "research", "ferramentas", "catraca-normativa.js"));
  const alvo = "research/ferramentas/montar-contexto.js";
  const linhas = [];
  linhas.push(`motor: node ${process.version}, require de research/ferramentas/catraca-normativa.js (export ARQUIVOS_N3)`);
  linhas.push(`ARQUIVOS_N3 (${c.ARQUIVOS_N3.length}):`, ...c.ARQUIVOS_N3.map((a) => `  ${a}`));
  linhas.push(`ARQUIVOS_ANCORADOS (${c.ARQUIVOS_ANCORADOS.length}):`, ...c.ARQUIVOS_ANCORADOS.map((a) => `  ${a}`));
  const emN3 = c.ARQUIVOS_N3.includes(alvo), emAnc = c.ARQUIVOS_ANCORADOS.includes(alvo);
  linhas.push(`ARQUIVOS_N3.includes("${alvo}") = ${emN3}`, `ARQUIVOS_ANCORADOS.includes("${alvo}") = ${emAnc}`);
  const controle = "research/ferramentas/validar.js";
  const ctl = c.ARQUIVOS_N3.includes(controle);
  linhas.push(`controle positivo: ARQUIVOS_N3.includes("${controle}") = ${ctl} (esperado true: prova que a leitura da lista funciona)`);
  const grep = spawnSync("git", ["grep", "-n", "-c", "montar-contexto", "--", "research/ferramentas/catraca-normativa.js"], { cwd: path.resolve(repo), encoding: "utf8" });
  linhas.push(`git grep -n -c "montar-contexto" catraca-normativa.js: status ${grep.status}, saida "${(grep.stdout || "").trim()}" (0 ocorrencias = status 1; o nome do arquivo nao aparece na catraca)`);
  const veredito = !emN3 && !emAnc && ctl;
  linhas.push(`veredito: montar-contexto.js ${veredito ? "NAO e nivel 3 (nem ancorado); o item 1 segue" : "E nivel 3 ou a medicao falhou; item 1 PARA"}`);
  fs.mkdirSync(path.dirname(path.resolve(saida)), { recursive: true });
  fs.writeFileSync(saida, linhas.join("\n") + "\n");
  return veredito;
}

// ---- diffs -------------------------------------------------------------------------------------------------

function diffs(repo, copia, pasta) {
  repo = path.resolve(repo); copia = path.resolve(copia); pasta = path.resolve(pasta);
  fs.mkdirSync(pasta, { recursive: true });
  const nomes = {
    "research/ferramentas/montar-contexto.js": "montar-contexto.diff.txt",
    "research/testes/montar-contexto.test.js": "montar-contexto.test.diff.txt",
    "research/testes/frente-cientifica.test.js": "frente-cientifica.test.diff.txt",
    "research/ferramentas/projetar-espinha.js": "projetar-espinha.diff.txt",
    "research/testes/claims-nativos.test.js": "claims-nativos.test.diff.txt",
  };
  const saida = [];
  for (const rel of ARQUIVOS_DO_ENSAIO) {
    const a = lf(fs.readFileSync(path.join(repo, rel), "utf8")), b = lf(fs.readFileSync(path.join(copia, rel), "utf8"));
    if (a === b) { saida.push(`${rel}: IDENTICO (sem diff)`); continue; }
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "t305-diff-"));
    try {
      fs.mkdirSync(path.join(tmp, "a", path.dirname(rel)), { recursive: true }); fs.mkdirSync(path.join(tmp, "b", path.dirname(rel)), { recursive: true });
      fs.writeFileSync(path.join(tmp, "a", rel), a); fs.writeFileSync(path.join(tmp, "b", rel), b);
      // Diretorio contra diretorio: o cabecalho sai `a/<rel>` e `b/<rel>`, que `git apply` (p1) resolve na raiz do repositorio.
      const r = spawnSync("git", ["diff", "--no-index", "--no-color", "--no-prefix", "-U3", "a", "b"], { cwd: tmp, encoding: "utf8", maxBuffer: 1 << 26 });
      if (r.status !== 1) throw new Error(`git diff --no-index status ${r.status} para ${rel}: ${r.stderr}`);
      const texto = lf(r.stdout).replace(/^index [0-9a-f]+\.\.[0-9a-f]+.*\n/m, "");
      fs.writeFileSync(path.join(pasta, nomes[rel]), texto);
      const mais = (texto.match(/^\+[^+]/gm) || []).length, menos = (texto.match(/^-[^-]/gm) || []).length;
      saida.push(`${nomes[rel]}: +${mais} -${menos}, sha256 (LF) ${sha(texto)}; base ${sha(a)} -> depois ${sha(b)}`);
    } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
  }
  return saida;
}

// ---- E3.7 / E3.8 -------------------------------------------------------------------------------------------

function e3(copia, saida) {
  copia = path.resolve(copia);
  const temGit = fs.existsSync(path.join(copia, ".git"));
  const r = spawnSync(process.execPath, ["--test", "--test-reporter=spec", "--test-name-pattern", "T-174 E3", "research/testes/frente-cientifica.test.js"], { cwd: copia, encoding: "utf8", maxBuffer: 1 << 26 });
  const out = (r.stdout || "") + (r.stderr || "");
  const pega = (rotulo) => Number((out.match(new RegExp(`^.? ?${rotulo} (\\d+)`, "m")) || [])[1]);
  const linhas = [
    `copia: ${copia}`, `.git presente: ${temGit}`, `git: ${execFileSync("git", ["--version"], { encoding: "utf8" }).trim()}; node ${process.version}`,
    `comando: node --test --test-name-pattern "T-174 E3" research/testes/frente-cientifica.test.js (cwd = a copia)`,
    `exit ${r.status}`, `tests ${pega("tests")}, pass ${pega("pass")}, fail ${pega("fail")}, skipped ${pega("skipped")}`,
    "--- saida (linhas de teste) ---",
    ...out.split("\n").filter((l) => /T-174 E3|SKIP|skip|# (tests|pass|fail|skipped)|ℹ (tests|pass|fail|skipped)|✔|✖|﹣/.test(l)),
  ];
  fs.writeFileSync(saida, linhas.join("\n") + "\n");
  return { status: r.status, temGit, pass: pega("pass"), fail: pega("fail"), skipped: pega("skipped"), tests: pega("tests") };
}

// ---- item 3: celula() ----------------------------------------------------------------------------------------

// Divisor que consome o par `\\` (CommonMark): percorre a linha; `\\` e `\|` sao escapes; `|` solto divide.
function dividirComoCommonMark(linha) {
  const partes = []; let atual = "";
  for (let i = 0; i < linha.length; i += 1) {
    const c = linha[i];
    if (c === "\\" && (linha[i + 1] === "\\" || linha[i + 1] === "|")) { atual += c + linha[i + 1]; i += 1; continue; }
    if (c === "|") { partes.push(atual); atual = ""; continue; }
    atual += c;
  }
  partes.push(atual);
  return partes;
}

function espinha(copia, saida, repo) {
  const m = require(path.join(path.resolve(copia), "research", "ferramentas", "projetar-espinha.js"));
  // celula() ANTERIOR (so escapava o pipe), lida do repositorio: controle negativo do mesmo ataque.
  const antigoMod = repo ? require(path.join(path.resolve(repo), "research", "ferramentas", "projetar-espinha.js")) : null;
  const linhaDe = (mod, valor) => mod.renderizarNativos([{ id: "C-200", origem: "nativa", epistemico: valor, rigor: "R3", enunciado: "x", documental: "ativo", tarefa: "T-900" }]).find((x) => x.startsWith("| `C-200`"));
  const linhas = []; let falhas = 0;
  const casos = [
    ["controle: pipe simples `a|b`", "a|b", 9],
    ["ataque RC-T-304-r2 achado 1: valor `a\\|b` (barra, pipe)", "a\\|b", 9],
    ["valor terminado em barra `fim\\`", "fim\\", 9],
    ["duas barras e pipe `a\\\\|b`", "a\\\\|b", 9],
    ["controle sem especiais", "abc", 9],
  ];
  for (const [nome, valor, esperado] of casos) {
    const l = linhaDe(m, valor);
    const divisorAntigo = l.split(/(?<!\\)\|/).length;
    const divisorPar = dividirComoCommonMark(l).length;
    const ok = divisorPar === esperado;
    if (!ok) falhas += 1;
    linhas.push(`${ok ? "OK  " : "FALHA"} ${nome}: valor ${JSON.stringify(valor)}; pedacos da linha NOVA (divisor lookbehind) ${divisorAntigo}; (divisor que consome o par) ${divisorPar}; esperado ${esperado} (7 celulas)`);
    linhas.push(`      linha NOVA:     ${l}`);
    if (antigoMod) {
      const la = linhaDe(antigoMod, valor);
      linhas.push(`      linha ANTERIOR: ${la}; pedacos (lookbehind) ${la.split(/(?<!\\)\|/).length}; (consome o par) ${dividirComoCommonMark(la).length}`);
    }
  }
  linhas.push(`falhas: ${falhas}`);
  fs.writeFileSync(saida, linhas.join("\n") + "\n");
  return falhas === 0;
}

// ---- item 1: planos reais ------------------------------------------------------------------------------------

async function allowlist(copia, saida) {
  copia = path.resolve(copia);
  const { createTask } = require(path.join(copia, "research", "ferramentas", "tarefas.js"));
  const { planContext, saidasDoContrato } = require(path.join(copia, "research", "ferramentas", "montar-contexto.js"));
  if (typeof saidasDoContrato !== "function") throw new Error("saidasDoContrato nao exportada: o conserto do item 1 nao esta na copia");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "t305-allow-"));
  const linhas = []; let falhas = 0;
  const casos = [
    { id: "T-9501", nome: "claim: contrato nomeia prova.md e evidencia.md em prosa", instr: "Entregar prova.md e evidencia.md novos (rascunho do dossie C-113) e propostas.md.", esperado: ["evidencia.md", "prova.md"], negado: [] },
    { id: "T-9502", nome: "pesquisa simples: contrato nao nomeia entregavel extra", instr: "Medir a tabela e relatar em resultado.md.", esperado: [], negado: ["prova.md", "evidencia.md"] },
    { id: "T-9503", nome: "contrato nomeia `outbox/tabelas/*.dat` e `outbox/dados/saida.dat`", instr: "Gravar `outbox/dados/saida.dat` e `outbox/tabelas/*.dat`.", esperado: ["dados/saida.dat", "tabelas/*.dat"], negado: [] },
    { id: "T-9504", nome: "ataques: `outbox/../fora.md`, `outbox//etc/x.md`, `outbox/**/*.md`, `outbox/*.md`, `outbox/MANIFESTO.md`, `outbox/codigo`", instr: "Gravar `outbox/../fora.md`, `outbox//etc/x.md`, `outbox/**/*.md`, `outbox/*.md`, `outbox/MANIFESTO.md` e `outbox/codigo`.", esperado: [], negado: ["../fora.md", "/etc/x.md", "**/*.md", "*.md", "MANIFESTO.md", "codigo"] },
    { id: "T-9505", nome: "caminho de modelo, nao entregavel: research/evidencias/_templates/prova.md e evidencia.schema.md", instr: "Seguir o formato de research/evidencias/_templates/prova.md e de research/schemas/evidencia.schema.md.", esperado: [], negado: ["prova.md", "evidencia.md"] },
  ];
  try {
    for (const c of casos) {
      const tarefas = path.join(raiz, "tarefas");
      const criada = await createTask(tarefas, { id: c.id, title: c.nome.slice(0, 60), objective: "Objetivo de teste.", role: "agente-cientifico", instructions: c.instr, morte: "criterio de teste: a asercao seguinte nao se sustenta" });
      const plano = planContext({ taskDir: criada.directory, projectRoot: copia, includeCore: false, entities: [], outbox: ["resultado.md"] });
      const txt = fs.readFileSync(plano.output, "utf8");
      const opc = (txt.match(/^outbox_opcional: \[(.*)\]$/m) || [])[1] || "";
      const lista = opc.split(", ").filter(Boolean);
      const obrig = (txt.match(/^outbox: \[(.*)\]$/m) || [])[1];
      const faltou = c.esperado.filter((n) => !lista.includes(n));
      const indevido = c.negado.filter((n) => lista.includes(n));
      const ok = faltou.length === 0 && indevido.length === 0 && obrig === "resultado.md";
      if (!ok) falhas += 1;
      linhas.push(`${ok ? "OK  " : "FALHA"} ${c.id} ${c.nome}`, `      outbox: [${obrig}]`, `      outbox_opcional: [${opc}]`, `      esperado nos opcionais: ${JSON.stringify(c.esperado)}; ausentes: ${JSON.stringify(faltou)}; nao podia estar: ${JSON.stringify(c.negado)}; indevidos: ${JSON.stringify(indevido)}`);
    }
  } finally { fs.rmSync(raiz, { recursive: true, force: true }); }
  linhas.push(`falhas: ${falhas}`);
  fs.writeFileSync(saida, linhas.join("\n") + "\n");
  return falhas === 0;
}

// ---- npm test ------------------------------------------------------------------------------------------------

function npmtest(copia, saida) {
  copia = path.resolve(copia);
  const ini = Date.now();
  const r = spawnSync(process.execPath, ["test/run.js"], { cwd: copia, encoding: "utf8", maxBuffer: 1 << 28 });
  const out = (r.stdout || "") + (r.stderr || "");
  const cab = [
    `copia: ${copia} (.git presente: ${fs.existsSync(path.join(copia, ".git"))})`, `comando: node test/run.js (o que \`npm test\` executa; cwd = a copia); node ${process.version}`,
    `exit ${r.status}; parede ${((Date.now() - ini) / 1000).toFixed(1)} s`, "--- fim da saida (ultimas 40 linhas) ---",
  ];
  fs.writeFileSync(saida, [...cab, ...out.split("\n").slice(-40)].join("\n") + "\n");
  fs.writeFileSync(saida.replace(/\.txt$/, ".completa.log"), out);
  return r.status === 0;
}

// ---- contra-prova: os testes novos contra as ferramentas ORIGINAIS ------------------------------------------

// Troca, NA COPIA, montar-contexto.js e projetar-espinha.js pelas versoes do repositorio (sem o conserto), roda os testes
// novos (nomes com OP-1010 ou T-305) e restaura. Os testes tem de FALHAR aqui; se passarem, nao medem o defeito.
function contra(repo, copia, saida) {
  repo = path.resolve(repo); copia = path.resolve(copia);
  const ferramentas = ["research/ferramentas/montar-contexto.js", "research/ferramentas/projetar-espinha.js"];
  const guardados = ferramentas.map((f) => [f, fs.readFileSync(path.join(copia, f))]);
  let out = "", status;
  try {
    for (const f of ferramentas) fs.copyFileSync(path.join(repo, f), path.join(copia, f));
    const r = spawnSync(process.execPath, ["--test", "--test-reporter=spec", "--test-name-pattern", "OP-1010|T-305", "research/testes/montar-contexto.test.js", "research/testes/claims-nativos.test.js"], { cwd: copia, encoding: "utf8", maxBuffer: 1 << 26 });
    out = (r.stdout || "") + (r.stderr || ""); status = r.status;
  } finally { for (const [f, b] of guardados) fs.writeFileSync(path.join(copia, f), b); }
  const pega = (rotulo) => Number((out.match(new RegExp(`^.? ?${rotulo} (\\d+)`, "m")) || [])[1]);
  const restaurado = guardados.every(([f, b]) => fs.readFileSync(path.join(copia, f)).equals(b));
  const linhas = [
    "contra-prova: ferramentas ORIGINAIS do repositorio (sem o conserto) na copia, testes novos (-name-pattern \"OP-1010|T-305\")",
    `exit ${status}; tests ${pega("tests")}, pass ${pega("pass")}, fail ${pega("fail")}; ferramentas restauradas na copia: ${restaurado}`,
    ...out.split("\n").filter((l) => /^(✔|✖)/.test(l)),
  ];
  fs.writeFileSync(saida, linhas.join("\n") + "\n");
  return restaurado && pega("pass") === 0 && pega("fail") > 0;
}

// ---- main ----------------------------------------------------------------------------------------------------

async function main(argv) {
  const [cmd, ...a] = argv;
  let ok = true;
  if (cmd === "preparar") console.log(JSON.stringify(preparar(a[0], a[1])));
  else if (cmd === "derivar") console.log(JSON.stringify(derivar(a[0], a[1])));
  else if (cmd === "catraca") ok = medirCatraca(a[0], a[1]);
  else if (cmd === "diffs") console.log(diffs(a[0], a[1], a[2]).join("\n"));
  else if (cmd === "e3") { const r = e3(a[0], a[1]); console.log(JSON.stringify(r)); ok = r.status === 0; }
  else if (cmd === "espinha") ok = espinha(a[0], a[1], a[2]);
  else if (cmd === "allowlist") ok = await allowlist(a[0], a[1]);
  else if (cmd === "npmtest") ok = npmtest(a[0], a[1]);
  else if (cmd === "contra") ok = contra(a[0], a[1], a[2]);
  else throw new Error("subcomando: preparar|derivar|catraca|diffs|e3|espinha|allowlist|npmtest");
  process.exitCode = ok ? 0 : 1;
}

module.exports = { preparar, derivar, medirCatraca, diffs, e3, espinha, allowlist, npmtest, contra, dividirComoCommonMark };
if (require.main === module) main(process.argv.slice(2)).catch((e) => { process.stderr.write(`${e.stack || e}\n`); process.exitCode = 2; });
