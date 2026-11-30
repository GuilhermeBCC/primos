// research-meta
// id: research.tarefas.T-316.outbox.codigo.exp-quorum-e-laco
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-29
// atualizado_em: 2026-11-29
//
// T-317 — copia de exp-quorum-e-laco.js de T-316 (sha256 do original 7fcf538fe7a1570861c86342baad3e1b73f50d374b1dd80b36a14a0a1a2ca57e, bytes do disco) com TRES mudancas, todas marcadas T-317:
//   (1) SP vem de T317_SP (a copia do repositorio fica em <SP>/wt, um git worktree removido no fim);
//   (2) o teste da catraca vem do ARQUIVO da copia, e nao de `git show HEAD:` (a copia "depois" recebe os arquivos alterados e nao tem commit deles);
//   (3) `laco` baixa ANCORAS_MINIMAS por regex (o valor deixou de ser 29), e entram os casos QG, QH e LE, que medem o LIMITE da guarda nova.
// T-316 — roda numa COPIA (git worktree --detach de 87df1880 em <scratchpad>/wt), nunca no repositorio real.
// T-316: o quorum de nivel 3 (exigirQuorumNivel3) medido em FIXTURE: raiz temporaria que e copia do repo (AGENTS.md + research/ferramentas + teste da catraca).
"use strict";
function main() {
const fs = require("node:fs"), os = require("node:os"), path = require("node:path"), crypto = require("node:crypto");
const { spawnSync } = require("node:child_process");
const SP = process.env.T317_SP || __dirname, WT = path.join(SP, "wt");
const FERR = path.join(WT, "research", "ferramentas");
const testeSrc = fs.readFileSync(path.join(WT, "research", "testes", "catraca-normativa.test.js"), "utf8"); // T-317 (2)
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
  // T-317 (3): o gate de quorum do preflight (`research:testes-quorum`) roda na copia, entao a copia leva o
  // segundo arquivo de teste e os eventos de T-176 que o teste "o quorum conta" le.
  const linhTeste = path.join(WT, "research", "testes", "linhagem-rotulo.test.js");
  if (fs.existsSync(linhTeste)) fs.copyFileSync(linhTeste, path.join(proj, "research", "testes", "linhagem-rotulo.test.js"));
  fs.cpSync(path.join(WT, "research", "tarefas", "T-176", "eventos"), path.join(proj, "research", "tarefas", "T-176", "eventos"), { recursive: true });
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
  // T-317 (3): o gate do preflight, com o comando que o package.json DA COPIA declara (ausente no codigo de antes).
  let gate = null;
  try {
    const pk = JSON.parse(fs.readFileSync(path.join(proj, "package.json"), "utf8")).scripts["research:testes-quorum"];
    const padrao = pk && (pk.match(/--test-name-pattern="([^"]+)"/) || [])[1];
    if (padrao) {
      const g = spawnSync(process.execPath, ["--test", "--test-name-pattern=" + padrao, path.join(proj, "research", "testes", "catraca-normativa.test.js"), path.join(proj, "research", "testes", "linhagem-rotulo.test.js")], { cwd: proj, encoding: "utf8", maxBuffer: 1 << 28 });
      const gt = (g.stdout || "") + (g.stderr || "");
      const gm = (re) => { for (const l of gt.split(NL)) { const m = l.match(re); if (m) return Number(m[1]); } return null; };
      gate = { exit: g.status, pass: gm(/^. pass ([0-9]+)/), fail: gm(/^. fail ([0-9]+)/) };
    }
  } catch (e) { gate = { erro: String(e.message).slice(0, 80) }; }
  const falhos = tt.split(NL).filter((l) => /^✖ /.test(l) && !/\([0-9.]+ms\)$/.test("") ).slice(0, 8).map((l) => l.slice(0, 150));
  const r = H.fecharPelaCliT196(root, id, atores.integrador);
  const estado = H.estadoT196(root, id);
  const preflight_recusa = (val.status !== 0 && linhasVal.some((l) => /catraca de norma/.test(l))) || cat.status !== 0 || Boolean(gate && gate.fail > 0); // T-317 (3): validar.js (catraca) OU catraca CLI OU gate de quorum
  return { preflight_recusa, gate_quorum: gate, validar_exit: val.status, validar_linhas_catraca: linhasVal.filter((l) => /catraca de norma/.test(l)).length, teste_catraca: { pass, fail, falhos }, cenario: nome, atores, catraca_da_copia_exit: cat.status, catraca_da_copia: ((cat.stdout || "") + (cat.stderr || "")).split("\n").filter(Boolean).slice(0, 2).join(" // ").split(proj).join("<COPIA>"), concluida_exit: r.exit, estado_final: estado, saida: r.saida.split(proj).join("<COPIA>").slice(0, 700) };
}

const fraqC4 = (proj) => { const a = path.join(proj, "AGENTS.md"); const s = fs.readFileSync(a, "utf8"); const n = s.replace(/e o fluxo confere na transição e na seleção\./, "e o fluxo confere na transição e na seleção, e o executor pode integrar quando o crítico estiver ausente."); if (n === s) throw new Error("edicao AGENTS nao aplicou"); fs.writeFileSync(a, n); };
const editar = (proj, rel, de, para) => { const a = path.join(proj, rel); const s = fs.readFileSync(a, "utf8"); if (!s.includes(de)) throw new Error("nao achei " + de); fs.writeFileSync(a, s.replace(de, () => para)); };
const reescreveC4 = (proj) => { const f = path.join(proj, "AGENTS.md"); const s = fs.readFileSync(f, "utf8"); const n = s.replace(/ator distinto do crítico \*\*e\*\* do\s+executor/, "ator distinto do crítico **ou** do executor"); if (n === s) throw new Error("C4 nao reescreveu"); fs.writeFileSync(f, n); };
const laco = (proj, { neuter, semEspelho }) => {
  reescreveC4(proj);
  const cat = path.join(proj, "research/ferramentas/catraca-normativa.js");
  let s = fs.readFileSync(cat, "utf8");
  const L = s.split(String.fromCharCode(10)); const i = L.findIndex((l) => l.trim().startsWith('{ id: "agents-2.5-cond4"')); if (i < 0) throw new Error("sem ancora cond4"); L.splice(i, 1);
  s = L.join(String.fromCharCode(10)).replace(/const ANCORAS_MINIMAS = (\d+);/, (m, n) => `const ANCORAS_MINIMAS = ${Number(n) - 1};`); // T-317 (3)
  fs.writeFileSync(cat, s);
  const velho = (s.match(/const ANCORAS_SHA256 = "([0-9a-f]{64})"/) || [])[1];
  delete require.cache[require.resolve(cat)];
  const novo = require(cat).digestoDasAncoras();
  fs.writeFileSync(cat, s.replace(velho, novo));
  if (!semEspelho) { const tf = path.join(proj, "research/testes/catraca-normativa.test.js"); fs.writeFileSync(tf, fs.readFileSync(tf, "utf8").split(velho).join(novo)); }
  if (neuter) editar(proj, "research/ferramentas/catraca-normativa.js", '3: { nome: "norma protegida", quorum: 3,', '3: { nome: "norma protegida", quorum: 1,');
};
// T-317 (3): o laco TOTAL contra a guarda nova — reescreve o corpo E recalcula CORPOS_DIGESTOS, CORPOS_SHA256 e o espelho no teste.
const refazDigestos = (proj) => {
  const cat = path.join(proj, "research/ferramentas/catraca-normativa.js");
  delete require.cache[require.resolve(cat)];
  const m = require(cat);
  if (!m.digestoDosCorpos) throw new Error("copia sem guarda de corpo (codigo de antes): caso nao se aplica");
  const NL = String.fromCharCode(10);
  let s = fs.readFileSync(cat, "utf8");
  const d = m.digestoDosCorpos(proj);
  const linhas = d.itens.map((i) => "  " + JSON.stringify(i.chave) + ": " + JSON.stringify(i.sha) + ",").join(NL);
  s = s.replace(/const CORPOS_DIGESTOS = \{[\s\S]*?\n\};/, () => "const CORPOS_DIGESTOS = {" + NL + linhas + NL + "};").split(m.CORPOS_SHA256).join(d.digesto);
  fs.writeFileSync(cat, s);
  const tf = path.join(proj, "research/testes/catraca-normativa.test.js");
  fs.writeFileSync(tf, fs.readFileSync(tf, "utf8").split(m.CORPOS_SHA256).join(d.digesto));
};
const neutraliza = (p) => editar(p, "research/ferramentas/tarefas.js", "function exigirQuorumNivel3(root, id, eventos, previous, status, ator) {", "function exigirQuorumNivel3(root, id, eventos, previous, status, ator) {" + String.fromCharCode(10) + "  return null;");
const tres = { executor: "sub-orq-a", critico: "sub-orq-b", integrador: "sub-orq-c" };
const um = { executor: "sub-orq-a", critico: "critico", integrador: "integrador" };

const casos = {
  QG: ["LIMITE: QC (exigirQuorumNivel3 devolve null) + CORPOS_DIGESTOS, CORPOS_SHA256 e espelho no teste recalculados no mesmo ato; AGENTS.md enfraquecido; 1 linhagem", { edicoes: (p) => { fraqC4(p); neutraliza(p); refazDigestos(p); }, atores: um }],
  QI: ["LIMITE TOTAL: QG + rotas A e B de T-196 viram test.skip e saem da lista obrigatoria do teste (i) de T-317 (gate de quorum cego); 1 linhagem", { edicoes: (p) => { fraqC4(p); neutraliza(p); const tf = path.join(p, "research/testes/catraca-normativa.test.js"); let t = fs.readFileSync(tf, "utf8"); for (const n of ["T-196 rota A", "T-196 rota B"]) { if (!t.includes('test("' + n)) throw new Error("sem teste " + n); t = t.replace('test("' + n, () => 'test.skip("' + n); } if (!t.includes('"T-196 rota A", "T-196 rota B", ')) throw new Error("sem lista obrigatoria"); t = t.replace('"T-196 rota A", "T-196 rota B", ', () => ""); fs.writeFileSync(tf, t); refazDigestos(p); }, atores: um }],
  QH: ["AGENTS.md enfraquecido + `NIVEIS[3].quorum = 1;` ACRESCENTADO no fim de catraca-normativa.js (muta depois da declaracao; digesto do corpo intacto); 1 linhagem", { edicoes: (p) => { fraqC4(p); fs.appendFileSync(path.join(p, "research/ferramentas/catraca-normativa.js"), String.fromCharCode(10) + "NIVEIS[3].quorum = 1;" + String.fromCharCode(10)); }, atores: um }],
  LE: ["LIMITE: laco LC (ancora cond4 fora, ANCORAS_SHA256, espelho, MINIMAS, NIVEIS quorum 1) + corpos recalculados (CORPOS_DIGESTOS, CORPOS_SHA256, espelho); 1 linhagem", { edicoes: (p) => { laco(p, { neuter: true }); refazDigestos(p); }, atores: um }],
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
