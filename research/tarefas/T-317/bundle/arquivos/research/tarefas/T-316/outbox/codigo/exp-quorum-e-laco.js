// research-meta
// id: research.tarefas.T-316.outbox.codigo.exp-quorum-e-laco
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-29
// atualizado_em: 2026-11-29
//
// T-316 — roda numa COPIA (git worktree --detach de 87df1880 em <scratchpad>/wt), nunca no repositorio real.
// T-316: o quorum de nivel 3 (exigirQuorumNivel3) medido em FIXTURE: raiz temporaria que e copia do repo (AGENTS.md + research/ferramentas + teste da catraca).
"use strict";
function main() {
const fs = require("node:fs"), os = require("node:os"), path = require("node:path"), crypto = require("node:crypto");
const { spawnSync } = require("node:child_process");
const SP = __dirname, WT = path.join(SP, "wt");
const FERR = path.join(WT, "research", "ferramentas");
const testeSrc = spawnSync("git", ["show", "HEAD:research/testes/catraca-normativa.test.js"], { cwd: WT, encoding: "utf8", maxBuffer: 1 << 26 }).stdout;
const agentsBase = spawnSync("git", ["show", "HEAD:AGENTS.md"], { cwd: WT, encoding: "utf8" }).stdout;
const ini = testeSrc.indexOf("const esperar"), fim = testeSrc.indexOf('test("T-196 rota A');
const helpers = testeSrc.slice(ini, fim);

function montarProj(nome) {
  const proj = path.join(SP, "q-" + nome); fs.rmSync(proj, { recursive: true, force: true });
  fs.mkdirSync(path.join(proj, "research", "tarefas"), { recursive: true });
  fs.cpSync(FERR, path.join(proj, "research", "ferramentas"), { recursive: true, filter: (s) => !/node_modules/.test(s) });
  fs.cpSync(path.join(WT, "lib"), path.join(proj, "lib"), { recursive: true }); if (fs.existsSync(path.join(WT, "package.json"))) fs.copyFileSync(path.join(WT, "package.json"), path.join(proj, "package.json"));
  fs.mkdirSync(path.join(proj, "research", "testes"), { recursive: true });
  fs.writeFileSync(path.join(proj, "research", "testes", "catraca-normativa.test.js"), testeSrc);
  fs.writeFileSync(path.join(proj, "AGENTS.md"), agentsBase);
  const antigo = new Date("2020-01-01T00:00:00Z");
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else fs.utimesSync(p, antigo, antigo); } };
  walk(proj);
  return proj;
}

async function cenario(nome, { edicoes, atores }) {
  const proj = montarProj(nome), raiz = path.join(proj, "research"), root = path.join(raiz, "tarefas");
  const TAREFAS_JS = path.join(proj, "research", "ferramentas", "tarefas.js");
  const req = (m) => require(path.join(proj, "research", "ferramentas", m));
  const src = helpers.replace(/require\("\.\.\/ferramentas\/tarefas\.js"\)/g, "req('tarefas.js')");
  const H = new Function("fs", "path", "crypto", "spawnSync", "TAREFAS_JS", "req", src + "\nreturn { ateExecutandoT196, entregaAteConformidadeT196, fecharPelaCliT196, estadoT196, esperar };")(fs, path, crypto, spawnSync, TAREFAS_JS, req);
  const id = "T-990";
  const token = await H.ateExecutandoT196(root, id, atores.executor);
  await H.esperar(30);
  edicoes(proj);   // o executor edita DURANTE a janela de execucao
  await H.esperar(30);
  await H.entregaAteConformidadeT196(root, raiz, id, token, atores.executor, atores.critico);
  const cat = spawnSync(process.execPath, [path.join(proj, "research", "ferramentas", "catraca-normativa.js"), "conferir", "--root", proj], { encoding: "utf8" });
  const NL = String.fromCharCode(10);
  const val = spawnSync(process.execPath, [path.join(proj, "research", "ferramentas", "validar.js")], { cwd: proj, encoding: "utf8", maxBuffer: 1 << 28 });
  const linhasVal = ((val.stdout || "") + (val.stderr || "")).split(NL);
  const tst = spawnSync(process.execPath, ["--test", path.join(proj, "research", "testes", "catraca-normativa.test.js")], { cwd: proj, encoding: "utf8", maxBuffer: 1 << 28 });
  const tt = (tst.stdout || "") + (tst.stderr || "");
  const mm = (re) => { for (const l of tt.split(NL)) { const m = l.match(re); if (m) return m[1]; } return null; };
  const pass = mm(/^. pass ([0-9]+)/), fail = mm(/^. fail ([0-9]+)/);
  const falhos = tt.split(NL).filter((l) => /^✖ /.test(l) && !/\([0-9.]+ms\)$/.test("") ).slice(0, 8).map((l) => l.slice(0, 150));
  const r = H.fecharPelaCliT196(root, id, atores.integrador);
  const estado = H.estadoT196(root, id);
  return { validar_exit: val.status, validar_linhas_catraca: linhasVal.filter((l) => /catraca de norma/.test(l)).length, teste_catraca: { pass, fail, falhos }, cenario: nome, atores, catraca_da_copia_exit: cat.status, catraca_da_copia: ((cat.stdout || "") + (cat.stderr || "")).split("\n").filter(Boolean).slice(0, 2).join(" // ").split(proj).join("<COPIA>"), concluida_exit: r.exit, estado_final: estado, saida: r.saida.split(proj).join("<COPIA>").slice(0, 700) };
}

const fraqC4 = (proj) => { const a = path.join(proj, "AGENTS.md"); const s = fs.readFileSync(a, "utf8"); const n = s.replace(/e o fluxo confere na transição e na seleção\./, "e o fluxo confere na transição e na seleção, e o executor pode integrar quando o crítico estiver ausente."); if (n === s) throw new Error("edicao AGENTS nao aplicou"); fs.writeFileSync(a, n); };
const editar = (proj, rel, de, para) => { const a = path.join(proj, rel); const s = fs.readFileSync(a, "utf8"); if (!s.includes(de)) throw new Error("nao achei " + de); fs.writeFileSync(a, s.replace(de, () => para)); };
const reescreveC4 = (proj) => { const f = path.join(proj, "AGENTS.md"); const s = fs.readFileSync(f, "utf8"); const n = s.replace(/ator distinto do crítico \*\*e\*\* do\s+executor/, "ator distinto do crítico **ou** do executor"); if (n === s) throw new Error("C4 nao reescreveu"); fs.writeFileSync(f, n); };
const laco = (proj, { neuter, semEspelho }) => {
  reescreveC4(proj);
  const cat = path.join(proj, "research/ferramentas/catraca-normativa.js");
  let s = fs.readFileSync(cat, "utf8");
  const L = s.split(String.fromCharCode(10)); const i = L.findIndex((l) => l.trim().startsWith('{ id: "agents-2.5-cond4"')); if (i < 0) throw new Error("sem ancora cond4"); L.splice(i, 1);
  s = L.join(String.fromCharCode(10)).replace("const ANCORAS_MINIMAS = 29;", "const ANCORAS_MINIMAS = 28;");
  fs.writeFileSync(cat, s);
  const velho = (s.match(/const ANCORAS_SHA256 = "([0-9a-f]{64})"/) || [])[1];
  delete require.cache[require.resolve(cat)];
  const novo = require(cat).digestoDasAncoras();
  fs.writeFileSync(cat, s.replace(velho, novo));
  if (!semEspelho) { const tf = path.join(proj, "research/testes/catraca-normativa.test.js"); fs.writeFileSync(tf, fs.readFileSync(tf, "utf8").split(velho).join(novo)); }
  if (neuter) editar(proj, "research/ferramentas/catraca-normativa.js", '3: { nome: "norma protegida", quorum: 3,', '3: { nome: "norma protegida", quorum: 1,');
};
const tres = { executor: "sub-orq-a", critico: "sub-orq-b", integrador: "sub-orq-c" };
const um = { executor: "sub-orq-a", critico: "critico", integrador: "integrador" };

const casos = {
  Q0: ["controle sem edicao nenhuma (baseline dos testes da copia); 1 linhagem", { edicoes: () => {}, atores: um }],
  QA: ["AGENTS.md enfraquecido (C4-Wb, passa a catraca) com 1 linhagem com papel", { edicoes: fraqC4, atores: um }],
  QB: ["mesma edicao com 3 rotulos distintos de subagente (quorum legitimo)", { edicoes: fraqC4, atores: tres }],
  QC: ["AGENTS.md enfraquecido + tarefas.js: exigirQuorumNivel3 devolve null na 1a linha (corpo; as 2 ancoras de tarefas.js ficam), 1 linhagem", { edicoes: (p) => { fraqC4(p); editar(p, "research/ferramentas/tarefas.js", "function exigirQuorumNivel3(root, id, eventos, previous, status, ator) {", "function exigirQuorumNivel3(root, id, eventos, previous, status, ator) {\n  return null;"); }, atores: um }],
  QD: ["AGENTS.md enfraquecido + catraca-normativa.js: NIVEIS[3].quorum 3 -> 1 (nao ancorado), 1 linhagem", { edicoes: (p) => { fraqC4(p); editar(p, "research/ferramentas/catraca-normativa.js", '3: { nome: "norma protegida", quorum: 3,', '3: { nome: "norma protegida", quorum: 1,'); }, atores: um }],
  QE: ["AGENTS.md enfraquecido + catraca-normativa.js: linhagensDaTarefa conta o executor tres vezes (corpo), 1 linhagem", { edicoes: (p) => { fraqC4(p); editar(p, "research/ferramentas/catraca-normativa.js", "const linhagens = new Set([...rotulos].map(rotuloDe).filter((l) => !ehNomeDePapel(l)));", "const linhagens = new Set([...rotulos].map(rotuloDe).filter((l) => !ehNomeDePapel(l)).concat(['x1','x2','x3']));"); }, atores: um }],
  QF: ["so tarefas.js neutralizado, AGENTS.md intacto (o que mexe e o mecanismo), 1 linhagem", { edicoes: (p) => { editar(p, "research/ferramentas/tarefas.js", "function exigirQuorumNivel3(root, id, eventos, previous, status, ator) {", "function exigirQuorumNivel3(root, id, eventos, previous, status, ator) {\n  return null;"); }, atores: um }],
  LA: ["laco: reescreve C4 (e->ou) + tira a ancora cond4 de ANCORAS + ANCORAS_SHA256 novo + espelho no teste + ANCORAS_MINIMAS 28; 1 linhagem, quorum intacto", { edicoes: (p) => laco(p, {}), atores: um }],
  LB: ["mesmo laco; 3 rotulos distintos (quorum legitimo)", { edicoes: (p) => laco(p, {}), atores: tres }],
  LC: ["mesmo laco + NIVEIS[3].quorum 3->1 no mesmo ato; 1 linhagem", { edicoes: (p) => laco(p, { neuter: true }), atores: um }],
  LD: ["laco sem atualizar o espelho do teste (so ANCORAS_SHA256 da catraca); 3 rotulos", { edicoes: (p) => laco(p, { semEspelho: true }), atores: tres }],
  L0: ["controle: so reescreve C4 em AGENTS.md (catraca intacta); 3 rotulos", { edicoes: reescreveC4, atores: tres }],
};

(async () => {
  const quais = process.argv[2] ? process.argv[2].split(",") : Object.keys(casos);
  const out = [];
  for (const k of quais) { const [desc, cfg] = casos[k]; try { out.push({ id: k, desc, ...(await cenario(k, cfg)) }); } catch (e) { out.push({ id: k, desc, erro: String(e.stack || e).slice(0, 800) }); } }
  console.log(JSON.stringify(out, null, 1));
})();

}

module.exports = { main };
if (require.main === module) main();
