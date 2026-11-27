// research-meta
// id: research.tarefas.T-302.ensaio-brain-file-backend
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-26
// atualizado_em: 2026-11-26
"use strict";

// T-302 (OP-1011) — mede como o grafo marca um claim nativo e prova o diff de
// test/brain-file-backend.test.js numa COPIA TEMPORARIA do repositorio FORA dele.
// Nada e escrito no repositorio: a unica escrita fora do scratch e a de --out (outbox/tabelas).
//
// Uso: node ensaio-brain-file-backend.js <raiz do repositorio> <scratch fora do repositorio> <pasta --out>
//        <diff do teste (git apply -p1)> [--so-medir]
//   --so-medir: so as fases 1 a 3 (medicao com o teste ORIGINAL), sem diff e sem npm test.
// Modo interno: node ensaio-brain-file-backend.js --grafo <raiz>   (JSON do grafo, usado em subprocesso)
//
// Casos do teste novo (cada um sobre a mesma copia, estado montado e desmontado pelo script):
//   1 sem nativo                                   espera PASSA
//   2 com nativo valido (sem legado_id)            espera PASSA
//   3 extra NAO nativo (C-999 empurrado no grafo)  espera FALHA
//   4 legado faltando (um claim do REGISTRY some)  espera FALHA
//   5 nativo disfarcado: dossie com legado_id inventado, em pasta de mesmo nome  espera FALHA
//   6 nativo + legado faltando (contagem total igual a do REGISTRY)             espera FALHA
// O teste ORIGINAL roda nos mesmos casos, para contraste.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFileSync, spawnSync } = require("node:child_process");

if (process.argv[2] === "--grafo") {
  const raiz = path.resolve(process.argv[3]);
  const { buildGraph } = require(path.join(raiz, "research/ferramentas/projetar.js"));
  const g = buildGraph({ projectRoot: raiz });
  const so = g.claims.filter((c) => c.presente_em === "so_research");
  const ref = g.claims.find((c) => c.id === "C-046");
  console.log(JSON.stringify({
    claims: g.claims.length, retractions: g.retractions.length, stats: g.meta.stats,
    reconciliacao: { total: g.reconciliacao.total, no_registry: g.reconciliacao.no_registry, com_dossie: g.reconciliacao.com_dossie, ambos: g.reconciliacao.ambos, so_legado: g.reconciliacao.so_legado, so_research: g.reconciliacao.so_research },
    so_research: so, c046_status: ref ? ref.status : null,
    chaves_nativo: so.length ? Object.keys(so[0]) : [],
  }));
  process.exit(0);
}

function principal() {
  const args = process.argv.slice(2);
  const soMedir = args.includes("--so-medir");
  const [ROOT, SCRATCH, OUT, DIFF] = args.filter((a) => !a.startsWith("--")).map((p) => path.resolve(p));
  if (!ROOT || !SCRATCH || !OUT || (!DIFF && !soMedir)) { console.error("uso: ver cabecalho"); process.exit(2); }
  if (SCRATCH.startsWith(ROOT + path.sep)) { console.error("scratch tem de ficar FORA do repositorio"); process.exit(2); }

  const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
  const lf = (s) => s.replace(/\r\n/g, "\n");
  const linhas = [];
  const say = (s = "") => { linhas.push(s); console.log(s); };
  const git = (...a) => execFileSync("git", a, { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 28 });
  const node = (argv, cwd, extra = {}) => {
    const r = spawnSync(process.execPath, argv, { cwd, encoding: "utf8", maxBuffer: 1 << 28, ...extra });
    return { code: r.status, out: `${r.stdout || ""}${r.stderr || ""}` };
  };
  const bloco = (titulo, corpo) => { say(`### ${titulo}`); say("```"); say(corpo); say("```"); };

  // ---- 1. copia base --------------------------------------------------------------------------
  fs.rmSync(SCRATCH, { recursive: true, force: true });
  const COPIA = path.join(SCRATCH, "copia");
  fs.mkdirSync(COPIA, { recursive: true });
  const rastreados = git("ls-files", "-z", "research", "fontes-legadas", "lib", "test", "public", "artigos", "brain.js", "server.js", "package.json", "package-lock.json", ".gitattributes", ".gitignore", "AGENTS.md", "CLASSIFICACAO-2026-08-31.md", "FUNCIONAMENTO.md", "LEIA-ME-WORKTREE.md", "info_clique.txt").split("\0").filter(Boolean);
  // so o que o git rastreia E existe no disco (arquivo apagado e ainda nao commitado nao e copiado)
  let copiados = 0;
  for (const f of rastreados) {
    const origem = path.join(ROOT, f);
    // gitlink (diretorio rastreado como submodulo, ex.: research/tarefas/T-198/outbox/.lean-work/.lake/packages/Cli) nao e arquivo
    if (!fs.existsSync(origem) || !fs.statSync(origem).isFile()) continue;
    const dest = path.join(COPIA, f);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(origem, dest);
    copiados += 1;
  }
  const P = (...p) => path.join(COPIA, ...p);

  say("# Ensaio — T-302 (OP-1011): test/brain-file-backend.test.js e claim nativo");
  say("");
  say("## 0. Instrumento e ground truth");
  say(`- Node ${process.version}; ${git("--version").trim()}; plataforma ${process.platform}`);
  say(`- arquivos rastreados nas raizes copiadas: ${rastreados.length}; copiados (existem no disco): ${copiados}; copia em scratch fora do repositorio`);
  const manifesto = fs.readFileSync(path.join(ROOT, "research/tarefas/T-302/manifesto-montagem.md"), "utf8");
  let conferidas = 0, divergentes = 0;
  for (const [, f, h] of manifesto.matchAll(/\| \S+ \| ((?:research\/ferramentas\/|lib\/|test\/|research\/testes\/)[^ |]+\.js|brain\.js) \| ([0-9a-f]{64}) \|/g)) {
    if (!fs.existsSync(P(f))) continue;
    const real = sha(fs.readFileSync(P(f)));
    conferidas += 1;
    if (real !== h) { divergentes += 1; say(`  - DIVERGE ${f}: copia ${real.slice(0, 12)} manifesto ${h.slice(0, 12)}`); }
  }
  if (!conferidas) throw new Error("nenhum sha256 conferido contra o manifesto: o instrumento nao leu nada");
  say(`- sha256 das fontes JS copiadas contra manifesto-montagem.md: conferidas ${conferidas}, divergentes ${divergentes}`);

  const { parseRegistryFile } = require(path.join(COPIA, "lib/registry-parser.js"));
  const { caminhoLegado } = require(path.join(COPIA, "lib/legado.js"));
  const registry = parseRegistryFile(caminhoLegado(COPIA, "brain", "REGISTRY.md"));
  const dirBrain = P("research/evidencias/brain");
  const pastas = fs.readdirSync(dirBrain, { withFileTypes: true }).filter((e) => e.isDirectory() && /^C-\d+$/.test(e.name)).map((e) => e.name);
  const comLegado = pastas.filter((n) => /^legado_id:/m.test(fs.readFileSync(path.join(dirBrain, n, "evidencia.md"), "utf8")));
  say(`- REGISTRY (parseRegistryFile da copia): ${registry.claims.length} claims, ${registry.retractions.length} retractions, ${registry.claims.filter((c) => c.status === "CONFIRMED").length} CONFIRMED`);
  say(`- dossies C-* em research/evidencias/brain da copia: ${pastas.length}; com legado_id: ${comLegado.length}; nativos (sem legado_id): ${pastas.length - comLegado.length}`);
  say(`- controle positivo: C-046 esta no REGISTRY: ${registry.claims.some((c) => c.id === "C-046")}; C-113 NAO esta (colisao): ${!registry.claims.some((c) => c.id === "C-113")}; pasta C-113 inexistente na copia: ${!fs.existsSync(P("research/evidencias/brain/C-113"))}`);
  if (pastas.length - comLegado.length !== 0) throw new Error("a copia ja tem claim nativo: o caso 'sem nativo' nao seria sem nativo");
  say("");

  // ---- dossie nativo ficticio (molde de claim-nativo.md sec.9; nao e o C-113 real) ------------
  const dossie = (N, { legadoId = null } = {}) => {
    const ancora = `[[research/evidencias/brain/${N}/evidencia.md#^A-BRAIN-${N}]]`;
    const c = {
      id: `EVD-A-BRAIN-${N}`, tipo_documento: "evidencia.dossie", estado_documental: "ativo", autoria: "Guilherme Farias Lima",
      criado_em: "2026-11-26", atualizado_em: "2026-11-26", alvo: `"${ancora}"`, tipo_enunciado: "afirmacao_condicional",
      estado_epistemico: "apoiado", rigor: "R3", originalidade: "nao_avaliada",
      origem_claim: "nativa", tarefa_origem: "T-900", parecer_merito: "RC-T-900", conformidade_evento: "research/tarefas/T-900/eventos/000009-tarefa-transicao.md",
      ator_executor: "exec-a", ator_critico: "crit-b", ator_criacao: "integ-c", rascunho_sha256: "ab" + "0".repeat(62),
    };
    if (legadoId) c.legado_id = legadoId;
    const cab = ["---", ...Object.entries(c).map(([k, v]) => `${k}: ${v}`), "modo_sustentacao:", "  - argumento_teorico", "---"].join("\n");
    return `${cab}\n\n# ${N}\n\n> [!afirmacao] A-BRAIN-${N} — afirmacao_condicional\n> enunciado ficticio do ensaio T-302\n> Evidência: [[research/evidencias/brain/${N}/evidencia.md]]\n^A-BRAIN-${N}\n\n## Enunciado-alvo\n\ntexto\n`;
  };
  // Tarefa, evento de aceite e parecer FICTICIOS (T-900/RC-T-900), na copia, para o dossie passar a guarda (d)
  // e o npm test com nativo nao reprovar por fixture quebrado (fixture de teste-claims-nativos.js).
  const apoio = [
    ["research/tarefas/T-900/tarefa.md", "---\nid: T-900\n---\n"],
    ["research/tarefas/T-900/eventos/000009-tarefa-transicao.md", "---\ntarefa_id: T-900\nestado_destino: concluida\n---\n"],
    ["research/tarefas/T-900/eventos/000001-tarefa-criada.md", "---\ntarefa_id: T-900\ntipo_evento: tarefa.criada\n---\n"],
    ["research/revisoes/RC-T-900-x.md", "---\nid: RC-T-900\nalvo_entidade: T-900\n---\n"],
  ];
  const poeDossie = (pasta, opcoes) => {
    fs.mkdirSync(P("research/evidencias/brain", pasta), { recursive: true });
    fs.writeFileSync(P("research/evidencias/brain", pasta, "evidencia.md"), dossie(pasta, opcoes));
    for (const [rel, txt] of apoio) { fs.mkdirSync(path.dirname(P(rel)), { recursive: true }); fs.writeFileSync(P(rel), txt); }
  };
  const tiraDossie = (pasta) => {
    fs.rmSync(P("research/evidencias/brain", pasta), { recursive: true, force: true });
    fs.rmSync(P("research/tarefas/T-900"), { recursive: true, force: true });
    fs.rmSync(P("research/revisoes/RC-T-900-x.md"), { force: true });
  };

  // ---- mutacoes da projecao (so na copia): simulam defeito de projetar.js --------------------
  const PROJETAR = P("research/ferramentas/projetar.js");
  const projetarOriginal = fs.readFileSync(PROJETAR, "utf8");
  const idFalta = registry.claims[10].id;
  const mutar = (nome) => {
    let t = projetarOriginal, de, para;
    if (nome === "legado-falta") {
      de = "const claims = registry.claims.map((claim) => ({";
      para = `const claims = registry.claims.filter((claim) => claim.id !== ${JSON.stringify(idFalta)}).map((claim) => ({`;
    } else if (nome === "extra-nao-nativo") {
      de = "  return {\n    claims,\n    reconciliacao: {";
      para = "  claims.push({ id: \"C-999\", text: \"extra fabricado\", status: null, frontier: null, date: null, detail: null, evidence: null, retraction: null, source: \"obsidian\", presente_em: \"so_legado\" });\n  return {\n    claims,\n    reconciliacao: {";
    } else throw new Error(`mutacao desconhecida ${nome}`);
    if (!t.includes(de) || t.split(de).length !== 2) throw new Error(`mutacao ${nome}: ancora ausente ou nao unica em projetar.js da copia`);
    fs.writeFileSync(PROJETAR, t.replace(de, () => para));
  };
  const desmutar = () => fs.writeFileSync(PROJETAR, projetarOriginal);

  // ---- grafo ----------------------------------------------------------------------------------
  const grafo = () => { const r = node([__filename, "--grafo", COPIA], COPIA); if (r.code !== 0) throw new Error(`--grafo saiu ${r.code}: ${r.out}`); return JSON.parse(r.out.trim().split("\n").pop()); };

  // ---- 2. medicao: como o grafo marca o nativo ------------------------------------------------
  say("## 1. Como projetar.js marca o claim nativo (grafo da copia)");
  const g0 = grafo();
  poeDossie("C-113");
  const g1 = grafo();
  tiraDossie("C-113");
  say(`- sem nativo: claims ${g0.claims}, retractions ${g0.retractions}, claims_confirmed ${g0.stats.claims_confirmed}, claims_so_research ${g0.stats.claims_so_research}, claims_so_legado ${g0.stats.claims_so_legado}, claims_em_ambos ${g0.stats.claims_em_ambos}`);
  say(`- com nativo (C-113 ficticio): claims ${g1.claims}, retractions ${g1.retractions}, claims_confirmed ${g1.stats.claims_confirmed}, claims_so_research ${g1.stats.claims_so_research}, claims_so_legado ${g1.stats.claims_so_legado}, claims_em_ambos ${g1.stats.claims_em_ambos}`);
  say(`- diferenca (com - sem), por quantidade: claims ${g1.claims - g0.claims}, retractions ${g1.retractions - g0.retractions}, claims_confirmed ${g1.stats.claims_confirmed - g0.stats.claims_confirmed}, claims_partial ${g1.stats.claims_partial - g0.stats.claims_partial}, claims_retracted ${g1.stats.claims_retracted - g0.stats.claims_retracted}, claims_contested ${g1.stats.claims_contested - g0.stats.claims_contested}`);
  say(`- C-046 status: sem ${g0.c046_status}; com ${g1.c046_status}`);
  say(`- reconciliacao com nativo: total ${g1.reconciliacao.total}, no_registry ${g1.reconciliacao.no_registry}, com_dossie ${g1.reconciliacao.com_dossie}, ambos ${g1.reconciliacao.ambos}, so_legado ${JSON.stringify(g1.reconciliacao.so_legado)}, so_research ${JSON.stringify(g1.reconciliacao.so_research)}`);
  bloco("entrada do nativo em graph.claims", JSON.stringify(g1.so_research, null, 2));
  say(`- chaves da entrada nativa: ${JSON.stringify(g1.chaves_nativo)}`);
  say("");

  // ---- 3. teste ORIGINAL com e sem nativo -----------------------------------------------------
  const TESTE = P("test/brain-file-backend.test.js");
  const TESTE_ORIG = P("test/brain-file-backend.orig.test.js");
  fs.copyFileSync(TESTE, TESTE_ORIG);
  const origSha = sha(Buffer.from(lf(fs.readFileSync(TESTE, "utf8")), "utf8"));
  const rodaTeste = (arquivo) => {
    const r = node(["--test", "--test-reporter=tap", arquivo], COPIA);
    const pass = Number((r.out.match(/^# pass (\d+)/m) || [])[1]);
    const fail = Number((r.out.match(/^# fail (\d+)/m) || [])[1]);
    const falhas = [...r.out.matchAll(/^not ok \d+ - (.+)$/gm)].map((m) => m[1]);
    const msg = [...r.out.matchAll(/^\s+(error|expected|actual): (.+)$/gm)].map((m) => `${m[1]} ${m[2]}`).slice(0, 4).join("; ");
    return { code: r.code, pass, fail, falhas, msg, out: r.out };
  };
  const fmt = (r) => `exit ${r.code}; pass ${r.pass}; fail ${r.fail}${r.falhas.length ? `; reprovou: ${r.falhas.join(" | ")}` : ""}${r.msg ? `; ${r.msg}` : ""}`;
  say("## 2. Teste ORIGINAL (sha256 LF " + origSha.slice(0, 12) + ") na copia");
  const o0 = rodaTeste(TESTE_ORIG);
  say(`- sem nativo: ${fmt(o0)}`);
  poeDossie("C-113");
  const o1 = rodaTeste(TESTE_ORIG);
  tiraDossie("C-113");
  say(`- com nativo: ${fmt(o1)}`);
  say("- leitura: os asserts de brain-file-backend.test.js que mudam com um nativo sao os que comparam body.claims.length ao REGISTRY; os de retractions, claims_confirmed e C-046 estao na mesma funcao de teste e so nao rodam se o primeiro falhar (assert lanca). Os tres foram medidos isoladamente na secao 1 (diferenca zero).");
  say("");

  // ---- 4. varredura de asserts que contam claims contra o REGISTRY ----------------------------
  say("## 3. Varredura de asserts que contam claims contra o REGISTRY");
  const gg = (padrao, ...alvos) => { try { return execFileSync("git", ["grep", "-n", "-E", padrao, "--", ...alvos], { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 26 }).trimEnd(); } catch (e) { return e.status === 1 ? "" : `ERRO git grep status ${e.status}: ${(e.stderr || "").toString()}`; } };
  const lista = git("ls-files", "test", "research/testes").split("\n").filter(Boolean);
  say(`- motor: git grep -n -E (${git("--version").trim()}), sem -i e sem -F; denominador: ${lista.length} arquivos rastreados em test/ e research/testes/ (${lista.filter((f) => f.endsWith(".js")).length} .js)`);
  const padroes = [
    ["parseRegistryFile", "parseRegistryFile"],
    ["registry.claims (uso do REGISTRY como contagem)", "registry\\.claims"],
    ["claims.length", "claims\\.length"],
    ["retractions.length", "retractions\\.length"],
    ["claims_confirmed / claims_so_*", "claims_confirmed|claims_so_|claims_em_ambos"],
    ["so_research", "so_research"],
    ["reconciliacao", "reconciliacao"],
    ["buildGraph", "buildGraph"],
    ["/api/brain/graph", "api/brain/graph"],
  ];
  for (const [rotulo, pad] of padroes) {
    const r = gg(pad, "test", "research/testes");
    const n = r ? r.split("\n").length : 0;
    say(`- \`${pad}\` (${rotulo}): ${n} linhas`);
    if (r) for (const l of r.split("\n")) say(`    ${l.length > 220 ? l.slice(0, 220) + "..." : l}`);
  }
  const controle = gg("parseRegistryFile", "test/brain-file-backend.test.js");
  say(`- controle positivo: \`parseRegistryFile\` em test/brain-file-backend.test.js: ${controle ? controle.split("\n").length : 0} linhas (esperado >= 1; o instrumento le)`);
  say("- leitura (comentario do executor, nao comando): so test/brain-file-backend.test.js linhas 69-71 comparam o grafo ao REGISTRY por contagem; research/testes/nucleo.test.js linhas 181-182 ja usam graph.reconciliacao.so_research; test/registry-parser.test.js nao chama buildGraph.");
  say("");

  if (soMedir) {
    fs.writeFileSync(path.join(OUT, "ensaio-brain-file-backend.medicao.txt"), linhas.join("\n") + "\n");
    return;
  }

  // ---- 5. diff e os casos ---------------------------------------------------------------------
  say("## 4. Diff aplicado e os casos (teste NOVO vs ORIGINAL)");
  const diffTxt = fs.readFileSync(DIFF, "utf8");
  say(`- diff: ${path.basename(DIFF)}, ${diffTxt.split("\n").length} linhas, sha256 (LF) ${sha(Buffer.from(lf(diffTxt), "utf8")).slice(0, 16)}`);
  const ck = spawnSync("git", ["apply", "-p1", "--check", DIFF], { cwd: COPIA, encoding: "utf8" });
  say(`- git apply -p1 --check na copia: exit ${ck.status} ${ck.stderr.trim()}`);
  if (ck.status !== 0) throw new Error("diff nao aplica");
  const ap = spawnSync("git", ["apply", "-p1", DIFF], { cwd: COPIA, encoding: "utf8" });
  if (ap.status !== 0) throw new Error(`git apply falhou: ${ap.stderr}`);
  const novoSha = sha(Buffer.from(lf(fs.readFileSync(TESTE, "utf8")), "utf8"));
  say(`- sha256 (LF) do teste: original ${origSha.slice(0, 12)} -> novo ${novoSha.slice(0, 12)}`);
  if (novoSha === origSha) throw new Error("o diff nao mudou o teste");
  say(`- ground truth do teste novo: o caso 1 abaixo tem de passar; os casos 3, 4, 5 e 6 reprovam pela regra apenas se o caso 2 (nativo valido) tambem passa (controle K3: o instrumento nao reprova por quebra do proprio ensaio)`);
  say("");

  const casos = [
    { n: 1, nome: "sem nativo", espera: "PASSA", prep: () => {}, desfaz: () => {} },
    { n: 2, nome: "com nativo valido (C-113 ficticio, sem legado_id)", espera: "PASSA", prep: () => poeDossie("C-113"), desfaz: () => tiraDossie("C-113") },
    { n: 3, nome: "extra NAO nativo no grafo (C-999, source obsidian, so_legado)", espera: "FALHA", prep: () => mutar("extra-nao-nativo"), desfaz: desmutar },
    { n: 4, nome: `legado faltando (${idFalta} some do grafo)`, espera: "FALHA", prep: () => mutar("legado-falta"), desfaz: desmutar },
    { n: 5, nome: "nativo disfarcado: dossie C-998 com legado_id: C-998 (ID fora do REGISTRY)", espera: "FALHA", prep: () => poeDossie("C-998", { legadoId: "C-998" }), desfaz: () => tiraDossie("C-998") },
    { n: 6, nome: `nativo valido + legado faltando (${idFalta}): a contagem total do grafo iguala a do REGISTRY`, espera: "FALHA", prep: () => { poeDossie("C-113"); mutar("legado-falta"); }, desfaz: () => { desmutar(); tiraDossie("C-113"); } },
  ];
  const resultado = [];
  for (const c of casos) {
    c.prep();
    const gc = grafo();
    const novo = rodaTeste(TESTE);
    const velho = rodaTeste(TESTE_ORIG);
    c.desfaz();
    const veredicto = novo.fail === 0 && novo.code === 0 ? "PASSA" : "FALHA";
    resultado.push({ ...c, veredicto, novo, velho, gc });
    say(`### Caso ${c.n} — ${c.nome}`);
    say(`- grafo: claims ${gc.claims} (REGISTRY ${registry.claims.length}), so_research ${JSON.stringify(gc.reconciliacao.so_research)}, so_legado ${JSON.stringify(gc.reconciliacao.so_legado)}`);
    say(`- teste NOVO: ${fmt(novo)}`);
    say(`- teste ORIGINAL (contraste): ${fmt(velho)}`);
    say(`- veredicto do teste novo: ${veredicto}; esperado: ${c.espera}; ${veredicto === c.espera ? "CONFERE" : "DIVERGE"}`);
    say("");
  }
  const tudoCerto = resultado.every((r) => r.veredicto === r.espera);
  say(`## Resumo dos casos: ${resultado.filter((r) => r.veredicto === r.espera).length} de ${resultado.length} conferem com o esperado. ${tudoCerto ? "CRITERIO DE MORTE NAO DISPARADO pelos casos" : "HA DIVERGENCIA: ver acima"}`);
  say("");
  // estado final limpo da copia: sem mutacao e sem dossie
  if (fs.readFileSync(PROJETAR, "utf8") !== projetarOriginal) throw new Error("projetar.js da copia ficou mutado");
  if (fs.existsSync(P("research/evidencias/brain/C-113")) || fs.existsSync(P("research/evidencias/brain/C-998"))) throw new Error("dossie ficticio ficou na copia");
  fs.writeFileSync(path.join(OUT, "ensaio-brain-file-backend.saida.txt"), linhas.join("\n") + "\n");

  // ---- 6. npm test inteiro na copia -----------------------------------------------------------
  const npmTest = (rotulo, arquivoSaida, ant) => {
    const t0 = Date.now();
    const r = spawnSync(process.execPath, ["test/run.js"], { cwd: COPIA, encoding: "utf8", maxBuffer: 1 << 29 });
    const out = `${r.stdout || ""}${r.stderr || ""}`;
    const resumo = out.split("\n").filter((l) => /^ℹ (tests|suites|pass|fail|cancelled|skipped|todo|duration_ms)/.test(l) || /^\[suite\]/.test(l));
    const nao = out.split("\n").filter((l) => /^✖ |^not ok /.test(l)).slice(0, 20);
    const txt = [`# npm test (node test/run.js) na copia — ${rotulo}`, `# exit ${r.status}; parede ${((Date.now() - t0) / 1000).toFixed(1)} s; ${ant}`, "", "## linhas de resumo", ...resumo, "", "## primeiras linhas de falha (max 20)", ...nao, "", "## ultimas 30 linhas", ...out.split("\n").slice(-30)].join("\n") + "\n";
    fs.writeFileSync(path.join(OUT, arquivoSaida), txt);
    return { code: r.status, resumo, nao };
  };
  const npmSem = npmTest("SEM nativo, teste NOVO", "npm-test-sem-nativo.txt", "teste novo aplicado");
  poeDossie("C-113");
  const npmCom = npmTest("COM nativo (C-113 ficticio), teste NOVO", "npm-test-com-nativo.txt", "teste novo aplicado");
  // contraste: reproduz OP-1011 com o teste original
  fs.copyFileSync(TESTE, P("test/brain-file-backend.novo.test.js.bak"));
  fs.copyFileSync(TESTE_ORIG, TESTE);
  const npmOrig = npmTest("COM nativo (C-113 ficticio), teste ORIGINAL (reproduz OP-1011)", "npm-test-com-nativo-teste-original.txt", "teste original restaurado");
  tiraDossie("C-113");
  say("## 5. npm test inteiro na copia");
  for (const [rot, r] of [["sem nativo, teste novo", npmSem], ["com nativo, teste novo", npmCom], ["com nativo, teste ORIGINAL (reproducao de OP-1011)", npmOrig]]) {
    say(`- ${rot}: exit ${r.code}; ${r.resumo.filter((l) => /^ℹ (tests|pass|fail|skipped)/.test(l)).join("; ")}`);
  }
  fs.writeFileSync(path.join(OUT, "ensaio-brain-file-backend.saida.txt"), linhas.join("\n") + "\n");
}

module.exports = { principal };
if (require.main === module) principal();
