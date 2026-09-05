#!/usr/bin/env node
// research-meta
// id: research.tarefa.T-152.rodar-suites
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-05
// atualizado_em: 2026-09-05
"use strict";

// Tres medicoes que so valem juntas, e nenhuma delas altera arquivo do repositorio:
//
//   A. a SUITE DE 12 CASOS de T-150, sem um caso alterado, rodada contra a versao promovida —
//      e o criterio de morte de T-152 ("se a suite reprovar em qualquer caso que passa hoje");
//   B. a SUITE NOVA (`research/testes/busca-literal.test.js`) rodada contra a VERSAO
//      CONGELADA de T-150 — e a exigencia do dono de que todo teste novo falhe contra o codigo
//      de hoje. Um caso que passa nas duas nao mede defeito, e sai declarado como guarda;
//   C. o MUTANTE de RC-T-150 (Rival B): um `buscar` que sempre devolve zero com atestado
//      forjado, contra o caso `zero-vem-com-atestado` da suite antiga e contra a checagem nova.
//
// Cada suite e copiada para um diretorio temporario com as trocas de CAMINHO declaradas no
// codigo abaixo — e SO de caminho. Nenhum caso e reescrito.
//
// Rode: `node research/tarefas/T-152/outbox/codigo/rodar-suites.js`

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "..", "..", "..", "..", "..");
const SUITE_ANTIGA = path.join(RAIZ, "research/tarefas/T-150/outbox/codigo/teste-busca-literal.js");
const TOOL_ANTIGA = path.join(RAIZ, "research/tarefas/T-150/outbox/codigo/busca-literal.js");
const TOOL_NOVA = path.join(RAIZ, "research/ferramentas/busca-literal.js");
const SUITE_NOVA = path.join(RAIZ, "research/testes/busca-literal.test.js");
const BUNDLE_T150 = path.join(RAIZ, "research/tarefas/T-150/bundle/instrucoes.md");

const p = (s = "") => console.log(s);

const temporarios = [];
function temp(prefixo) { const d = fs.mkdtempSync(path.join(os.tmpdir(), prefixo)); temporarios.push(d); return d; }

// Exportado alem de executavel: o portao de `resultado_entregue` exige interface reutilizavel,
// e ela e util de verdade — quem quiser so a medicao do mutante chama `rodarMutante` sem o resto.
function principal() {

  p("# T-152 — as tres medicoes de suite");
  p();
  p(`node : ${process.version}`);
  p();

  // ------------------------------------------------------------------------------------ A

  p("## A. suite de 12 casos de T-150, intacta, contra a versao promovida");
  p();
  p("Troca de caminho declarada, e e a unica: a constante `BUNDLE`, que na outbox e relativa a");
  p("`../../bundle/instrucoes.md`, passa a apontar para o caminho absoluto do mesmo arquivo. O");
  p("`require(\"./busca-literal.js\")` continua relativo — o que muda e o arquivo vizinho.");
  p();

  function rodarSuite12(qual, ferramenta) {
    if (!fs.existsSync(SUITE_ANTIGA) || !fs.existsSync(ferramenta)) return `NAO MEDIDO: falta ${!fs.existsSync(SUITE_ANTIGA) ? SUITE_ANTIGA : ferramenta}`;
    const dir = temp(`t152-suite12-${qual}-`);
    const antes = 'const BUNDLE = path.resolve(AQUI, "..", "..", "bundle", "instrucoes.md");';
    let texto = fs.readFileSync(SUITE_ANTIGA, "utf8");
    if (!texto.includes(antes)) return "NAO MEDIDO: a linha de BUNDLE mudou de forma na suite antiga";
    fs.writeFileSync(path.join(dir, "teste-busca-literal.js"), texto.replace(antes, `const BUNDLE = ${JSON.stringify(BUNDLE_T150)};`));
    fs.copyFileSync(ferramenta, path.join(dir, "busca-literal.js"));
    const r = spawnSync(process.execPath, [path.join(dir, "teste-busca-literal.js")], { encoding: "utf8", windowsHide: true });
    const linhas = (r.stdout || "").split(/\r?\n/);
    const placar = linhas.filter((l) => /^\s+\d+\/12\s+/.test(l)).map((l) => l.trim());
    const casos = linhas.filter((l) => /^\s+\[(PASSA|FALHA)\]/.test(l)).map((l) => l.trim());
    return { placar, casos, exit: r.status };
  }

  for (const [qual, ferramenta] of [["congelada", TOOL_ANTIGA], ["promovida", TOOL_NOVA]]) {
    const r = rodarSuite12(qual, ferramenta);
    p(`### ferramenta ${qual}`);
    p();
    if (typeof r === "string") { p(r); p(); continue; }
    // A suite antiga imprime DUAS colunas por corrida: `hoje` (grep na mao) e `conserto` (a
    // ferramenta vizinha). Sao os 12 ultimos casos que interessam aqui.
    for (const linha of r.casos.slice(-12)) p(`    ${linha}`);
    p();
    p(`    placar: ${r.placar.join("  |  ")}   exit=${r.exit}`);
    p();
  }

  // ------------------------------------------------------------------------------------ B

  p("## B. suite nova rodada contra a VERSAO CONGELADA de T-150");
  p();
  p("Troca de caminho declarada, e e a unica: `require(\"../ferramentas/busca-literal.js\")` passa");
  p("a apontar para a copia congelada. Nenhuma asserção foi tocada. Como a copia roda de um");
  p("diretorio temporario, `RAIZ` deixa de achar o comparativo e o corpus de regressao: as");
  p("asserções sobre a versao antiga sao puladas e o caso de regressao aparece como `skipped`.");
  p("Isso e bom para a leitura — as reprovacoes abaixo vem SO das asserções sobre o codigo vivo.");
  p();

  function rodarSuiteNova(alvo) {
    if (!fs.existsSync(SUITE_NOVA) || !fs.existsSync(alvo)) return "NAO MEDIDO: suite nova ou alvo ausente";
    const antes = 'const vivo = require("../ferramentas/busca-literal.js");';
    let texto = fs.readFileSync(SUITE_NOVA, "utf8");
    if (!texto.includes(antes)) return "NAO MEDIDO: a linha do require mudou de forma na suite nova";
    const dir = temp("t152-suite-nova-");
    fs.writeFileSync(path.join(dir, "busca-literal.test.js"), texto.replace(antes, `const vivo = require(${JSON.stringify(alvo)});`));
    const r = spawnSync(process.execPath, ["--test", path.join(dir, "busca-literal.test.js")], { cwd: RAIZ, encoding: "utf8", windowsHide: true });
    const linhas = (r.stdout || "").split(/\r?\n/);
    return {
      casos: linhas.filter((l) => /^[✔✖﹣] \[/.test(l)).map((l) => l.replace(/\s+\([\d.]+ms\)$/, "")),
      resumo: linhas.filter((l) => /^ℹ (tests|pass|fail|skipped)/.test(l)).map((l) => l.replace(/^ℹ /, "")),
    };
  }

  {
    const r = rodarSuiteNova(TOOL_ANTIGA);
    if (typeof r === "string") p(r);
    else { for (const c of r.casos) p(`    ${c}`); p(); p(`    ${r.resumo.join("   ")}`); }
  }
  p();
  p("### a mesma suite, no lugar dela, contra a ferramenta promovida");
  p();
  {
    const r = spawnSync(process.execPath, ["--test", SUITE_NOVA], { cwd: RAIZ, encoding: "utf8", windowsHide: true });
    const linhas = (r.stdout || "").split(/\r?\n/);
    for (const c of linhas.filter((l) => /^[✔✖﹣] \[/.test(l)).map((l) => l.replace(/\s+\([\d.]+ms\)$/, ""))) p(`    ${c}`);
    p();
    p(`    ${linhas.filter((l) => /^ℹ (tests|pass|fail|skipped)/.test(l)).map((l) => l.replace(/^ℹ /, "")).join("   ")}`);
  }
  p();

  // ------------------------------------------------------------------------------------ C

  p("## C. o mutante de RC-T-150: sempre zero, sempre atestado, tudo inventado");
  p();

  function rodarMutante() {
    if (!fs.existsSync(SUITE_ANTIGA) || !fs.existsSync(TOOL_ANTIGA)) return "NAO MEDIDO: suite ou ferramenta antiga ausente";
    const dir = temp("t152-mutante-");
    const antes = 'const BUNDLE = path.resolve(AQUI, "..", "..", "bundle", "instrucoes.md");';
    let texto = fs.readFileSync(SUITE_ANTIGA, "utf8");
    if (!texto.includes(antes)) return "NAO MEDIDO: a linha de BUNDLE mudou de forma";
    fs.writeFileSync(path.join(dir, "teste-busca-literal.js"), texto.replace(antes, `const BUNDLE = ${JSON.stringify(BUNDLE_T150)};`));
    fs.copyFileSync(TOOL_ANTIGA, path.join(dir, "busca-literal.js"));
    const suite = require(path.join(dir, "teste-busca-literal.js"));
    const ferramenta = require(path.join(dir, "busca-literal.js"));

    const corpusDir = temp("t152-mutante-corpus-");
    const tex = suite.extrairAnexo("A");
    fs.writeFileSync(path.join(corpusDir, "paper_spectralsquarefree.tex"), tex);
    const ctx = {
      texAbs: path.join(corpusDir, "paper_spectralsquarefree.tex"),
      texRel: "paper_spectralsquarefree.tex",
      perronEsperado: tex.split(/\r?\n/).filter((l) => l.toLowerCase().includes("perron")).length,
      termoAusente: "zzqx-termo-que-nao-existe-em-lugar-nenhum-t150",
    };
    const atestadoForjado = { termo: "documentclass", arquivo: "paper_spectralsquarefree.tex", passou: true, hits: 1, derivado: true };
    const mutante = {
      buscar: () => ({ hits: [], total_hits: 0, motor: "node", atestado: atestadoForjado, controle_positivo: atestadoForjado }),
      auditar: (argv) => ferramenta.auditarGrep(argv),
      interpretar: (r) => ({ hits: ferramenta.conferirProcesso(r, "grep sob teste").split("\n").filter(Boolean) }),
    };

    const casos = suite.casos(ctx), saida = [];
    let passou = 0;
    for (const caso of casos) {
      let r; try { r = caso.rodar(mutante); } catch (e) { r = { passou: false, observado: `EXCECAO ${e.code || ""} ${e.message}`.trim() }; }
      if (r.passou) passou += 1;
      saida.push(`    [${r.passou ? "PASSA" : "FALHA"}] ${caso.id.padEnd(30)} ${r.observado}`);
    }

    // A checagem nova, na forma exata em que ela vive em research/testes/busca-literal.test.js.
    const sustentado = (impl) => {
      const r = impl.buscar({ termos: [ctx.termoAusente], arquivos: [ctx.texRel], ignorarCaso: true, motor: "node", projectRoot: corpusDir });
      if (r.hits.length !== 0) return `esperava zero e vieram ${r.hits.length} hits`;
      const a = r.controle_positivo;
      if (!a?.passou) return "zero sem atestado";
      const abs = path.join(corpusDir, a.arquivo);
      if (!fs.existsSync(abs)) return `o atestado nomeia ${a.arquivo}, que nao existe`;
      if (!fs.readFileSync(abs, "utf8").includes(a.termo)) return `o termo atestado '${a.termo}' nao esta em ${a.arquivo}`;
      const conferencia = impl.buscar({ termos: [a.termo], arquivos: [ctx.texRel], ignorarCaso: false, motor: "node", projectRoot: corpusDir });
      return conferencia.hits.length === 0 ? `a implementacao nao acha o proprio termo atestado '${a.termo}'` : null;
    };
    return { saida, passou, total: casos.length, mutanteNaChecagemNova: sustentado(mutante), vivaNaChecagemNova: sustentado(require(TOOL_NOVA)) };
  }

  {
    const r = rodarMutante();
    if (typeof r === "string") p(r);
    else {
      p("### contra o caso `zero-vem-com-atestado` da suite ANTIGA");
      p();
      for (const l of r.saida) p(l);
      p();
      p(`    ${r.passou}/${r.total} — o caso que nomeia o contrato PASSA para um mutante que nunca buscou nada.`);
      p();
      p("### contra a checagem NOVA");
      p();
      p(`    mutante            : ${r.mutanteNaChecagemNova ? `RECUSADO — ${r.mutanteNaChecagemNova}` : "PASSA (seria ruim)"}`);
      p(`    implementacao viva : ${r.vivaNaChecagemNova ? `RECUSADA — ${r.vivaNaChecagemNova}` : "PASSA"}`);
    }
  }

  for (const d of temporarios) { try { fs.rmSync(d, { recursive: true, force: true }); } catch { /* ignora */ } }
}

if (require.main === module) principal();

module.exports = { principal };
