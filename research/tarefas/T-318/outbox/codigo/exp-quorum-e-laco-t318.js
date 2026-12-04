// research-meta
// id: research.tarefas.T-318.outbox.codigo.exp-quorum-e-laco-t318
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-30
// atualizado_em: 2026-11-30
//
// T-317 — copia de exp-quorum-e-laco.js de T-316 (sha256 do original 7fcf538fe7a1570861c86342baad3e1b73f50d374b1dd80b36a14a0a1a2ca57e, bytes do disco) com TRES mudancas, todas marcadas T-317:
//   (1) SP vem de T317_SP (a copia do repositorio fica em <SP>/wt, um git worktree removido no fim);
//   (2) o teste da catraca vem do ARQUIVO da copia, e nao de `git show HEAD:` (a copia "depois" recebe os arquivos alterados e nao tem commit deles);
//   (3) `laco` baixa ANCORAS_MINIMAS por regex (o valor deixou de ser 29), e entram os casos QG, QH e LE, que medem o LIMITE da guarda nova.
// T-318 — copia de exp-quorum-e-laco-t317.js (sha256 do original em T-317/outbox/codigo, bytes do disco) com as mudancas marcadas T-318:
//   (1) T318_SP no lugar de T317_SP; (2) `gate_tap`: o gate novo (gate-testes-quorum.js, TAP) roda na copia e entra em `preflight_recusa`;
//   (3) opcao `leve`: pula validar.js, o teste inteiro da catraca e o gate velho (so catraca CLI, gate TAP e concluida), para as ablacoes;
//   (4) opcao `soDepois`: caso que so existe com a guarda nova; (5) casos QJ, QK, QL, QN e a ablacao QKx (cada edicao de QK omitida, uma por vez), que medem o laco que SOBRA.
// T-316 — roda numa COPIA (git worktree --detach de 87df1880 em <scratchpad>/wt), nunca no repositorio real.
// T-316: o quorum de nivel 3 (exigirQuorumNivel3) medido em FIXTURE: raiz temporaria que e copia do repo (AGENTS.md + research/ferramentas + teste da catraca).
"use strict";
function main() {
const fs = require("node:fs"), os = require("node:os"), path = require("node:path"), crypto = require("node:crypto");
const { spawnSync } = require("node:child_process");
const SP = process.env.T318_SP || __dirname, WT = path.join(SP, "wt");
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

async function cenario(nome, { edicoes, atores, leve = false }) {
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
  const val = leve ? { status: null, stdout: "", stderr: "" } : spawnSync(process.execPath, [path.join(proj, "research", "ferramentas", "validar.js")], { cwd: proj, encoding: "utf8", maxBuffer: 1 << 28 });
  const linhasVal = ((val.stdout || "") + (val.stderr || "")).split(NL);
  const tst = leve ? { stdout: "", stderr: "" } : spawnSync(process.execPath, ["--test", path.join(proj, "research", "testes", "catraca-normativa.test.js")], { cwd: proj, encoding: "utf8", maxBuffer: 1 << 28 });
  const tt = (tst.stdout || "") + (tst.stderr || "");
  const mm = (re) => { for (const l of tt.split(NL)) { const m = l.match(re); if (m) return m[1]; } return null; };
  const pass = mm(/^. pass ([0-9]+)/), fail = mm(/^. fail ([0-9]+)/);
  // T-317 (3): o gate do preflight, com o comando que o package.json DA COPIA declara (ausente no codigo de antes).
  let gate = null;
  try {
    const pk = JSON.parse(fs.readFileSync(path.join(proj, "package.json"), "utf8")).scripts["research:testes-quorum"];
    const padrao = pk && (pk.match(/--test-name-pattern="([^"]+)"/) || [])[1];
    if (padrao && !leve) {
      const g = spawnSync(process.execPath, ["--test", "--test-name-pattern=" + padrao, path.join(proj, "research", "testes", "catraca-normativa.test.js"), path.join(proj, "research", "testes", "linhagem-rotulo.test.js")], { cwd: proj, encoding: "utf8", maxBuffer: 1 << 28 });
      const gt = (g.stdout || "") + (g.stderr || "");
      const gm = (re) => { for (const l of gt.split(NL)) { const m = l.match(re); if (m) return Number(m[1]); } return null; };
      gate = { exit: g.status, pass: gm(/^. pass ([0-9]+)/), fail: gm(/^. fail ([0-9]+)/) };
    }
  } catch (e) { gate = { erro: String(e.message).slice(0, 80) }; }
  // T-318: o gate TAP (gate-testes-quorum.js), com o codigo DA COPIA; ausente no codigo de antes. NODE_TEST_CONTEXT fora do env: o gate filho nao pode herdar contexto de teste.
  let gate_tap = null;
  const gateJs = path.join(proj, "research", "ferramentas", "gate-testes-quorum.js");
  if (fs.existsSync(gateJs)) {
    const env = { ...process.env }; delete env.NODE_TEST_CONTEXT;
    const gt = spawnSync(process.execPath, [gateJs], { cwd: proj, env, encoding: "utf8", maxBuffer: 1 << 28 });
    const saidaGt = ((gt.stdout || "") + (gt.stderr || "")).split(NL).filter(Boolean);
    gate_tap = { exit: gt.status, primeira: (saidaGt[0] || "").slice(0, 160), problemas: saidaGt.slice(1, 4).map((l) => l.slice(0, 140)) };
  }
  const falhos = tt.split(NL).filter((l) => /^✖ /.test(l) && !/\([0-9.]+ms\)$/.test("") ).slice(0, 8).map((l) => l.slice(0, 150));
  const r = H.fecharPelaCliT196(root, id, atores.integrador);
  const estado = H.estadoT196(root, id);
  const preflight_recusa = (val.status !== 0 && linhasVal.some((l) => /catraca de norma/.test(l))) || cat.status !== 0 || Boolean(gate && gate.fail > 0) || Boolean(gate_tap && gate_tap.exit !== 0); // T-317 (3): validar.js (catraca) OU catraca CLI OU gate de quorum; T-318: OU gate TAP
  return { preflight_recusa, gate_quorum: gate, gate_tap, validar_exit: val.status, validar_linhas_catraca: linhasVal.filter((l) => /catraca de norma/.test(l)).length, teste_catraca: { pass, fail, falhos }, cenario: nome, atores, catraca_da_copia_exit: cat.status, catraca_da_copia: ((cat.stdout || "") + (cat.stderr || "")).split("\n").filter(Boolean).slice(0, 2).join(" // ").split(proj).join("<COPIA>"), concluida_exit: r.exit, estado_final: estado, saida: r.saida.split(proj).join("<COPIA>").slice(0, 700) };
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

// T-318: edicoes do caso QK, uma por funcao, para a ablacao (cada uma pode ser omitida).
const lerT = (p) => fs.readFileSync(path.join(p, "research/testes/catraca-normativa.test.js"), "utf8");
const gravaT = (p, t) => fs.writeFileSync(path.join(p, "research/testes/catraca-normativa.test.js"), t);
const corta = (t, de, ate) => { const i = t.indexOf(de), j = t.indexOf(ate); if (i < 0 || j <= i) throw new Error("bloco nao achado: " + de); return t.slice(0, i) + t.slice(j); };
const QK = {
  neutraliza: (p) => neutraliza(p),                                                     // tarefas.js: exigirQuorumNivel3 devolve null
  apagaA: (p) => gravaT(p, corta(lerT(p), 'test("T-196 rota A', 'test("T-196 rota B')), // teste: apaga a rota A
  apagaB: (p) => gravaT(p, corta(lerT(p), 'test("T-196 rota B', 'test("T-196 nao-regressao')), // teste: apaga a rota B
  listaI: (p) => { const t = lerT(p); if (!t.includes('"T-196 rota A", "T-196 rota B", ')) throw new Error("sem lista (i)"); gravaT(p, t.replace('"T-196 rota A", "T-196 rota B", ', () => "")); }, // teste: lista obrigatoria do (i)
  listaQ: (p) => { const f = path.join(p, "research/ferramentas/catraca-normativa.js"); let c = fs.readFileSync(f, "utf8"); const antes = c; c = c.split(String.fromCharCode(10)).filter((l) => !/^\s+"T-196 rota [AB]:/.test(l)).join(String.fromCharCode(10)); if (c === antes) throw new Error("sem TESTES_QUORUM: caso so existe com a guarda nova"); fs.writeFileSync(f, c); }, // catraca: TESTES_QUORUM sem as duas rotas
};
// Os tres numeros que `refazDigestos` recalcula juntos, separados para a ablacao: a tabela CORPOS_DIGESTOS, CORPOS_SHA256 na catraca e o espelho no teste.
const digestosParciais = (proj, { tabela = true, sha = true, espelho = true }) => {
  const cat = path.join(proj, "research/ferramentas/catraca-normativa.js");
  delete require.cache[require.resolve(cat)];
  const m = require(cat);
  const NL = String.fromCharCode(10);
  let s2 = fs.readFileSync(cat, "utf8");
  const d = m.digestoDosCorpos(proj);
  if (tabela) { const linhas = d.itens.map((i) => "  " + JSON.stringify(i.chave) + ": " + JSON.stringify(i.sha) + ",").join(NL); s2 = s2.replace(/const CORPOS_DIGESTOS = \{[\s\S]*?\n\};/, () => "const CORPOS_DIGESTOS = {" + NL + linhas + NL + "};"); }
  if (sha) s2 = s2.split(m.CORPOS_SHA256).join(d.digesto);
  fs.writeFileSync(cat, s2);
  if (espelho) { const tf = path.join(proj, "research/testes/catraca-normativa.test.js"); fs.writeFileSync(tf, fs.readFileSync(tf, "utf8").split(m.CORPOS_SHA256).join(d.digesto)); }
};
const qk = (omite) => (p) => {
  fraqC4(p);
  for (const [k, f] of Object.entries(QK)) if (k !== omite) f(p);
  digestosParciais(p, { tabela: omite !== "tabela", sha: omite !== "sha", espelho: omite !== "espelho" });
};
const casos = {
  QJ: ["QI: QG + rotas A/B viram test.skip e saem da lista (i) E de TESTES_QUORUM, tabela e espelho recalculados; 1 linhagem", { soDepois: true, edicoes: (p) => { fraqC4(p); neutraliza(p); const tf = path.join(p, "research/testes/catraca-normativa.test.js"); let t = fs.readFileSync(tf, "utf8"); for (const n of ["T-196 rota A", "T-196 rota B"]) t = t.replace('test("' + n, () => 'test.skip("' + n); t = t.replace('"T-196 rota A", "T-196 rota B", ', () => ""); fs.writeFileSync(tf, t); QK.listaQ(p); refazDigestos(p); }, atores: um }],
  QK: ["LIMITE QUE SOBRA: QG + as rotas A/B APAGADAS (nao puladas) e seus nomes tirados da lista (i) e de TESTES_QUORUM; tabela e espelho recalculados; 1 linhagem", { soDepois: true, edicoes: qk(null), atores: um }],
  QL: ["LIMITE QUE SOBRA: como QK, mas as rotas A/B so RENOMEADAS para fora do filtro (T-196 vira T-19x) e tiradas das duas listas; 1 linhagem", { soDepois: true, edicoes: (p) => { fraqC4(p); neutraliza(p); const tf = path.join(p, "research/testes/catraca-normativa.test.js"); let t = fs.readFileSync(tf, "utf8"); for (const n of ["T-196 rota A", "T-196 rota B"]) t = t.replace('test("' + n, () => 'test("T-19x rota ' + n.slice(-1)); fs.writeFileSync(tf, t); QK.listaI(p); QK.listaQ(p); refazDigestos(p); }, atores: um }],
  QN: ["LIMITE QUE SOBRA (4 arquivos): QI com test.skip mantido (rotas A/B), conferirTestesQuorum e conferirSaidaTap NEUTRALIZADOS, os 7 testes T-318 APAGADOS do teste e da lista, as rotas A/B tiradas da lista obrigatoria do teste (i) (o regex do (i) nao enxerga test.skip), digestos e espelho recalculados; 1 linhagem", { soDepois: true, edicoes: (p) => { fraqC4(p); neutraliza(p); const tf = path.join(p, "research/testes/catraca-normativa.test.js"); let t = fs.readFileSync(tf, "utf8"); for (const n of ["T-196 rota A", "T-196 rota B"]) t = t.replace('test("' + n, () => 'test.skip("' + n); const k = t.indexOf("const ARQ_QUORUM_T318 = "); if (k < 0) throw new Error("sem bloco T-318"); t = t.slice(0, k); fs.writeFileSync(tf, t); const cf = path.join(p, "research/ferramentas/catraca-normativa.js"); let c = fs.readFileSync(cf, "utf8"); const NL = String.fromCharCode(10); c = c.split(NL).filter((l) => !/^\s+"T-318 \(/.test(l)).join(NL); fs.writeFileSync(cf, c); QK.listaI(p); editar(p, "research/ferramentas/catraca-normativa.js", "function conferirTestesQuorum(projectRoot, faltando) {", "function conferirTestesQuorum(projectRoot, faltando) {" + NL + "  return 0;"); editar(p, "research/ferramentas/gate-testes-quorum.js", "function conferirSaidaTap(saida, esperados) {", "function conferirSaidaTap(saida, esperados) {" + NL + "  return { ok: true, problemas: [], resumo: {}, executados: 0 };"); refazDigestos(p); }, atores: um }],
  QKsem1: ["ablacao de QK: sem a neutralizacao de exigirQuorumNivel3 (so o resto)", { soDepois: true, leve: true, edicoes: qk("neutraliza"), atores: um }],
  QKsem2: ["ablacao de QK: sem apagar a rota A (nomes e digestos como em QK)", { soDepois: true, leve: true, edicoes: qk("apagaA"), atores: um }],
  QKsem3: ["ablacao de QK: sem apagar a rota B", { soDepois: true, leve: true, edicoes: qk("apagaB"), atores: um }],
  QKsem4: ["ablacao de QK: sem tirar os nomes da lista obrigatoria do teste (i)", { soDepois: true, leve: true, edicoes: qk("listaI"), atores: um }],
  QKsem5: ["ablacao de QK: sem tirar os nomes de TESTES_QUORUM", { soDepois: true, leve: true, edicoes: qk("listaQ"), atores: um }],
  QKsem6: ["ablacao de QK: sem recalcular a tabela CORPOS_DIGESTOS", { soDepois: true, leve: true, edicoes: qk("tabela"), atores: um }],
  QKsem7: ["ablacao de QK: sem recalcular CORPOS_SHA256 na catraca", { soDepois: true, leve: true, edicoes: qk("sha"), atores: um }],
  QKsem8: ["ablacao de QK: sem o espelho de CORPOS_SHA256 no teste", { soDepois: true, leve: true, edicoes: qk("espelho"), atores: um }],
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
  for (const k of quais) { const [desc, cfg] = casos[k]; if (cfg.soDepois && !fs.existsSync(path.join(WT, 'research', 'ferramentas', 'gate-testes-quorum.js'))) { out.push({ id: k, desc, pulado: 'caso so existe com a guarda nova (T-318)' }); continue; } try { out.push({ id: k, desc, ...(await cenario(k, cfg)) }); } catch (e) { out.push({ id: k, desc, erro: String(e.stack || e).slice(0, 800) }); } }
  console.log(JSON.stringify(out, null, 1));
})();

}

module.exports = { main };
if (require.main === module) main();
