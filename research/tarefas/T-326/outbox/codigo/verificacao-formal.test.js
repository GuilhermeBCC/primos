// research-meta
// id: research.testes.verificacao-formal
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-08
// atualizado_em: 2026-12-08
"use strict";
// T-326 (OP-1074): `validar.js` passa a conferir `verificacao_formal` do dossie contra lean/registro.json,
// lean/verificacao.json e o digesto do .lean em disco, SEM rodar lake nem processo filho. Nenhum dossie
// real usa o campo, entao a conferencia e no-op na arvore real: SO estas fixtures provam que ela decide
// algo. Destino instalado: research/testes/verificacao-formal.test.js.
//
// Cada braco negativo do criterio de morte de T-326 tem teste proprio e mensagem propria:
//   (1) ok:false / sorryAx   (2) .lean alterado depois do digesto   (3) teorema ausente do registro ou da
//   verificacao   (4) nenhum processo filho e PATH sem lake   (5) positiva aceita   (6) arvore real sem erro novo.

const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");
const test = require("node:test");

const { validateResearch, conferirVerificacaoFormal, AXIOMAS_LEAN_PERMITIDOS, digestoLean } = require("../ferramentas/validar");

const REPO = path.resolve(__dirname, "..", "..");
const FONTE = "import Mathlib\ntheorem fx : (1 : ℕ) = 1 := rfl\n";
// Oraculo INDEPENDENTE de digestoLean: sha256 do texto ja em LF.
const sha = (texto) => crypto.createHash("sha256").update(Buffer.from(texto, "utf8")).digest("hex");

// Entrada de `lean/verificacao.json` capturada de `PRIMOS_LEAN_REGISTRO=<registro com controle_com_sorry>
// node lean/scripts/lean.js verificar` em copia descartavel (a saida que `npm run lean:controle` produz e
// depois apaga; T-326, outbox/tabelas/verificacao-controle-sorry.json). E a fixture NEGATIVA do braco (1):
// ok:false, sorryAx na lista de axiomas e "fonte contem sorry". O .lean que ela digere esta em CONTROLE_FONTE.
const CONTROLE_FONTE = "import Mathlib\ntheorem controle_com_sorry : (1 : ℕ) = 2 := by sorry\n";
const CONTROLE_ENTRADA = {
    "claim": null,
    "teorema": "controle_com_sorry",
    "modulo": "Primos.Controle.ComSorry",
    "origem": "controle",
    "arquivo_lean": "lean/Primos/Controle/ComSorry.lean",
    "sha256_lean": "ded192475badd2186cca491977e7f86ce6022703ba365c046ad6a91c5d06fc30",
    "axiomas": [
      "sorryAx"
    ],
    "ok": false,
    "motivos": [
      "fonte contem sorry",
      "axioma fora da lista permitida: sorryAx"
    ],
    "enunciado_como_o_lean_o_imprime": "controle_com_sorry : 1 = 2"
  };

function historico(alvo, conteudo) {
  return ["---", `id: research.historico.${alvo.replace(/[^A-Za-z0-9]+/g, "-")}`, "tipo_documento: operacao.historico_arquivo",
    "estado_documental: ativo", "autoria: Guilherme Farias Lima", `alvo: ${alvo}`, "criado_em: 2026-12-08",
    "atualizado_em: 2026-12-08", "---", "", "## Entradas", "",
    "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |",
    "|--:|------|-------|--------|--------------|--------|---------------|",
    `| 1 | 2026-12-08 | agente-cientifico | teste | criacao | fixture de dossie com verificacao formal para o teste de T-326 | ${sha(conteudo).slice(0, 12)} |`, ""].join("\n");
}

function dossie(blocoCampo) {
  return ["---", "id: EVD-FX-C-900", "tipo_documento: evidencia.dossie", "estado_documental: rascunho",
    "autoria: Guilherme Farias Lima", "criado_em: 2026-12-08", "atualizado_em: 2026-12-08", "alvo: C-900",
    "tipo_enunciado: identidade", "estado_epistemico: nao_testado", "rigor: R0", "originalidade: nao_avaliada",
    "modo_sustentacao:", "  - evidencia_computacional",
    ...(blocoCampo === null ? [] : [blocoCampo]),
    "---", "", "# C-900 fixture", ""].join("\n");
}

const CAMPO_PADRAO = "verificacao_formal:\n  teorema: Fx.fx\n  modulo: Primos.Fx";

// Estado-base CONFORME; cada teste muda UMA coisa. `verificacao` e funcao do digesto para o digesto
// poder ser errado de proposito.
function base() {
  return {
    campo: CAMPO_PADRAO,
    fonte: FONTE,
    fonteEmDisco: undefined, // padrao: igual a `fonte`
    registro: { teoremas: [{ teorema: "Fx.fx", modulo: "Primos.Fx", claim: "C-900", origem: "fixture" }] },
    entrada: (digesto) => ({
      claim: "C-900", teorema: "Fx.fx", modulo: "Primos.Fx", origem: "fixture",
      arquivo_lean: "lean/Primos/Fx.lean", sha256_lean: digesto, axiomas: ["propext"], ok: true, motivos: [],
      enunciado_como_o_lean_o_imprime: "Fx.fx : 1 = 1",
    }),
    verificacao: (entrada) => ({ comando: "node lean/scripts/lean.js verificar", build_rc: 0, ok: true, teoremas: [entrada] }),
    digesto: undefined, // padrao: sha(fonte)
  };
}

function criar(mudar) {
  const s = base();
  if (mudar) mudar(s);
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "t326-vf-"));
  const escrever = (rel, conteudo) => {
    const alvo = path.join(root, ...rel.split("/"));
    fs.mkdirSync(path.dirname(alvo), { recursive: true });
    fs.writeFileSync(alvo, conteudo, "utf8");
  };
  fs.mkdirSync(path.join(root, "research"), { recursive: true });
  const texto = dossie(s.campo);
  escrever("research/evidencias/brain/C-900/evidencia.md", texto);
  escrever("research/evidencias/brain/C-900/evidencia.log.md", historico("research/evidencias/brain/C-900/evidencia.md", texto));
  if (s.fonte !== null) escrever("lean/Primos/Fx.lean", s.fonteEmDisco === undefined ? s.fonte : s.fonteEmDisco);
  if (s.registro !== null) escrever("lean/registro.json", JSON.stringify(s.registro, null, 2) + "\n");
  if (s.verificacao !== null) {
    const digesto = s.digesto === undefined ? sha(s.fonte === null ? "" : s.fonte) : s.digesto;
    escrever("lean/verificacao.json", JSON.stringify(s.verificacao(s.entrada(digesto)), null, 2) + "\n");
  }
  // Issues DESTE dossie: o resto da raiz sintetica (sem propriedade.md etc.) e ruido que nao e deste teste.
  const issues = () => validateResearch(root).issues.filter((i) => i.includes("C-900/evidencia"));
  const vf = () => issues().filter((i) => i.includes("verificacao_formal"));
  return { root, issues, vf, escrever };
}

// ---------------------------------------------------------------- braco (5): a positiva
test("T-326 (5) positiva: ok:true, sem sorryAx, digesto igual ao do arquivo em disco, teorema registrado: nenhuma issue no dossie", () => {
  const { issues } = criar();
  assert.deepEqual(issues(), []);
});

test("T-326 (5) positiva, funcao: conferirVerificacaoFormal devolve ok:true e motivos vazios (e prova que a conferencia existe)", () => {
  const { root } = criar();
  const r = conferirVerificacaoFormal({ teorema: "Fx.fx", modulo: "Primos.Fx" }, "C-900", root);
  assert.deepEqual(r, { ok: true, motivos: [] });
});

test("T-326 positiva: .lean com CRLF em disco e digesto em LF passa (convencao LF de AGENTS.md 6)", () => {
  const { vf } = criar((s) => { s.fonteEmDisco = FONTE.replace(/\n/g, "\r\n"); });
  assert.deepEqual(vf(), []);
});

test("T-326 controle: dossie SEM o campo nao e conferido nem sem a pasta lean/ (no-op)", () => {
  const { vf, issues } = criar((s) => { s.campo = null; s.fonte = null; s.registro = null; s.verificacao = null; });
  assert.deepEqual(vf(), []);
  assert.deepEqual(issues(), []);
});

// ---------------------------------------------------------------- braco (1): ok:false e sorryAx
test("T-326 (1a') o digesto capturado e o do CONTROLE_FONTE (a fixture e a saida real, nao uma reconstrucao)", () => {
  assert.equal(CONTROLE_ENTRADA.sha256_lean, sha(CONTROLE_FONTE));
  assert.equal(CONTROLE_ENTRADA.ok, false);
  assert.deepEqual(CONTROLE_ENTRADA.axiomas, ["sorryAx"]);
});

test("T-326 (1a) ok:false capturado de lean:controle: com o .lean do controle no lugar e o digesto certo, so ok:false e sorryAx recusam (nada mais)", () => {
  const r = criar((s) => {
    s.campo = "verificacao_formal:\n  teorema: controle_com_sorry\n  modulo: Primos.Controle.ComSorry";
    s.fonte = null;
    s.registro = { teoremas: [{ teorema: "controle_com_sorry", modulo: "Primos.Controle.ComSorry", claim: "C-900", origem: "controle" }] };
    s.entrada = () => ({ ...CONTROLE_ENTRADA, claim: "C-900", sha256_lean: sha(CONTROLE_FONTE) });
  });
  r.escrever("lean/Primos/Controle/ComSorry.lean", CONTROLE_FONTE);
  const mensagens = r.vf();
  assert.ok(mensagens.length >= 2 && mensagens.every((m) => /ok:false|sorryAx|fora da lista/.test(m)), mensagens.join("\n"));
  assert.ok(mensagens.some((m) => /ok:false/.test(m)) && mensagens.some((m) => /sorryAx/.test(m)));
});

test("T-326 (1b) ok:true mas sorryAx na lista de axiomas (arquivo editado a mao) e recusado com mensagem de sorryAx", () => {
  const { vf } = criar((s) => { const f = s.entrada; s.entrada = (d) => ({ ...f(d), axiomas: ["propext", "sorryAx"] }); });
  const mensagens = vf();
  assert.equal(mensagens.length, 1, mensagens.join("\n"));
  assert.match(mensagens[0], /a lista de axiomas inclui sorryAx/);
});

test("T-326 (1c) axioma fora da lista permitida (ex.: axioma proprio) e recusado", () => {
  const { vf } = criar((s) => { const f = s.entrada; s.entrada = (d) => ({ ...f(d), axiomas: ["propext", "MeuAxioma"] }); });
  const mensagens = vf();
  assert.equal(mensagens.length, 1, mensagens.join("\n"));
  assert.match(mensagens[0], /axioma fora da lista permitida: MeuAxioma/);
});

test("T-326 (1d) ok:true com motivos nao vazios, e build_rc diferente de 0, sao recusados", () => {
  const a = criar((s) => { const f = s.entrada; s.entrada = (d) => ({ ...f(d), motivos: ["fonte contem sorry"] }); }).vf();
  assert.ok(a.some((m) => /ok:true mas motivos nao vazios/.test(m)), a.join("\n"));
  const b = criar((s) => { s.verificacao = (e) => ({ build_rc: 1, ok: false, teoremas: [e] }); }).vf();
  assert.ok(b.some((m) => /build_rc 1 \(esperado 0\)/.test(m)), b.join("\n"));
});

// ---------------------------------------------------------------- braco (2): .lean alterado
test("T-326 (2) um byte a mais no .lean depois do digesto: recusado, e a mensagem diz que o .lean mudou e como regenerar", () => {
  const { vf } = criar((s) => { s.fonteEmDisco = FONTE + " "; });
  const mensagens = vf();
  assert.equal(mensagens.length, 1, mensagens.join("\n"));
  assert.match(mensagens[0], /o \.lean mudou depois da verificacao/);
  assert.match(mensagens[0], /npm run lean:verificar/);
});

test("T-326 (2') trocar um caractere (mesmo tamanho) tambem e recusado", () => {
  const { vf } = criar((s) => { s.fonteEmDisco = FONTE.replace("rfl", "rfL"); });
  assert.equal(FONTE.length, FONTE.replace("rfl", "rfL").length);
  assert.ok(vf().some((m) => /o \.lean mudou depois da verificacao/.test(m)));
});

test("T-326 (2'') digesto gravado errado (nao e hex de 64) ou ausente: recusado como formato anterior a T-326", () => {
  const ausente = criar((s) => { const f = s.entrada; s.entrada = (d) => { const e = f(d); delete e.sha256_lean; return e; }; }).vf();
  assert.ok(ausente.some((m) => /sem sha256_lean/.test(m)), ausente.join("\n"));
  const curto = criar((s) => { s.digesto = "abc123"; }).vf();
  assert.ok(curto.some((m) => /sem sha256_lean/.test(m)), curto.join("\n"));
});

test("T-326 (2''') arquivo_lean que nao e o do modulo, e .lean inexistente em disco, sao recusados", () => {
  const outro = criar((s) => { const f = s.entrada; s.entrada = (d) => ({ ...f(d), arquivo_lean: "lean/Primos/Outro.lean" }); }).vf();
  assert.ok(outro.some((m) => /aponta o arquivo/.test(m)), outro.join("\n"));
  const sumiu = criar((s) => { s.fonte = FONTE; }); // cria e depois apaga
  fs.rmSync(path.join(sumiu.root, "lean", "Primos", "Fx.lean"));
  assert.ok(sumiu.vf().some((m) => /lean\/Primos\/Fx\.lean nao existe em disco/.test(m)), sumiu.vf().join("\n"));
});

// ---------------------------------------------------------------- braco (3): ausente do registro ou da verificacao
test("T-326 (3a) teorema ausente de lean/registro.json: recusado com mensagem propria", () => {
  const { vf } = criar((s) => { s.registro = { teoremas: [{ teorema: "Outro.t", modulo: "Primos.Outro", claim: "C-900", origem: "fixture" }] }; });
  const mensagens = vf();
  assert.equal(mensagens.length, 1, mensagens.join("\n"));
  assert.match(mensagens[0], /ausente de lean\/registro\.json/);
});

test("T-326 (3b) teorema ausente de lean/verificacao.json: recusado, e manda rodar lean:verificar", () => {
  const { vf } = criar((s) => { s.verificacao = () => ({ build_rc: 0, ok: true, teoremas: [] }); });
  const mensagens = vf();
  assert.equal(mensagens.length, 1, mensagens.join("\n"));
  assert.match(mensagens[0], /ausente de lean\/verificacao\.json/);
});

test("T-326 (3c) modulo trocado: o mesmo teorema em outro modulo nao conta (casa teorema E modulo)", () => {
  const { vf } = criar((s) => { s.campo = "verificacao_formal:\n  teorema: Fx.fx\n  modulo: Primos.Outro"; });
  assert.ok(vf().some((m) => /ausente de lean\/registro\.json/.test(m)));
});

test("T-326 (3d) lean/registro.json e lean/verificacao.json inexistentes ou ilegiveis: recusado, sem lancar", () => {
  const semRegistro = criar((s) => { s.registro = null; }).vf();
  assert.ok(semRegistro.some((m) => /lean\/registro\.json ausente/.test(m)), semRegistro.join("\n"));
  const semVerificacao = criar((s) => { s.verificacao = null; }).vf();
  assert.ok(semVerificacao.some((m) => /lean\/verificacao\.json ausente/.test(m)), semVerificacao.join("\n"));
  const ilegivel = criar();
  ilegivel.escrever("lean/verificacao.json", "{ isto nao e json");
  assert.ok(ilegivel.vf().some((m) => /lean\/verificacao\.json ilegivel/.test(m)), ilegivel.vf().join("\n"));
});

test("T-326 (3e) o registro liga o teorema a outro claim (ou a nenhum): recusado", () => {
  const outro = criar((s) => { s.registro = { teoremas: [{ teorema: "Fx.fx", modulo: "Primos.Fx", claim: "C-901", origem: "fixture" }] }; }).vf();
  assert.ok(outro.some((m) => /liga 'Fx\.fx' ao claim "C-901", nao a C-900/.test(m)), outro.join("\n"));
  const nulo = criar((s) => { s.registro = { teoremas: [{ teorema: "Fx.fx", modulo: "Primos.Fx", claim: null, origem: "fixture" }] }; }).vf();
  assert.ok(nulo.some((m) => /liga 'Fx\.fx' ao claim null, nao a C-900/.test(m)), nulo.join("\n"));
});

test("T-326 (3f) verificacao.json desatualizado em relacao ao registro (claim diferente): recusado", () => {
  const { vf } = criar((s) => { const f = s.entrada; s.entrada = (d) => ({ ...f(d), claim: null }); });
  assert.ok(vf().some((m) => /desatualizado em relacao a lean\/registro\.json/.test(m)));
});

// ---------------------------------------------------------------- forma do campo
test("T-326 forma: campo desconhecido, teorema ou modulo ausente, nome invalido, escalar e lista sao recusados", () => {
  const casos = [
    ["verificacao_formal:\n  teorema: Fx.fx\n  modulo: Primos.Fx\n  extra: 1", /campo desconhecido 'extra'/],
    ["verificacao_formal:\n  teorema: Fx.fx", /'modulo' ausente ou nao e um nome Lean/],
    ["verificacao_formal:\n  modulo: Primos.Fx", /'teorema' ausente ou nao e um nome Lean/],
    ["verificacao_formal:\n  teorema: Fx.fx\n  modulo: ../../etc/passwd", /'modulo' ausente ou nao e um nome Lean/],
    ["verificacao_formal:\n  teorema: Fx.fx\n  modulo: Primos..Fx", /'modulo' ausente ou nao e um nome Lean/],
    ["verificacao_formal: Fx.fx", /deve ser um mapa com 'teorema' e 'modulo'/],
    ["verificacao_formal:\n  - teorema", /deve ser um mapa com 'teorema' e 'modulo'/],
  ];
  for (const [campo, esperado] of casos) {
    const mensagens = criar((s) => { s.campo = campo; }).vf();
    assert.ok(mensagens.some((m) => esperado.test(m)), `${campo.replace(/\n/g, " / ")} -> ${mensagens.join(" | ")}`);
  }
});

test("T-326 forma: a mensagem nomeia o dossie e o campo; verificacao_formal fora de evidencia.dossie e recusado", () => {
  const { vf, root } = criar((s) => { s.fonteEmDisco = FONTE + " "; });
  assert.match(vf()[0], /^research\/evidencias\/brain\/C-900\/evidencia\.md: verificacao_formal: /);
  const outro = path.join(root, "research", "nota.md");
  const texto = ["---", "id: NOTA-FX", "tipo_documento: sintese.nota_tecnica", "estado_documental: rascunho", "autoria: Guilherme Farias Lima",
    "criado_em: 2026-12-08", "atualizado_em: 2026-12-08", "verificacao_formal:", "  teorema: Fx.fx", "  modulo: Primos.Fx", "---", "", "# nota", ""].join("\n");
  fs.writeFileSync(outro, texto, "utf8");
  fs.writeFileSync(path.join(root, "research", "nota.log.md"), historico("research/nota.md", texto), "utf8");
  const mensagens = validateResearch(root).issues.filter((i) => i.includes("research/nota.md"));
  assert.ok(mensagens.some((m) => /verificacao_formal so vale em evidencia\.dossie/.test(m)), mensagens.join("\n"));
});

// ---------------------------------------------------------------- braco (4): nenhum processo filho, PATH sem lake
// Roda validateResearch em um node FILHO (o teste e quem cria o filho, nao validar.js) com um preload que troca
// todas as funcoes de child_process por uma que registra e lanca, e com PATH vazio: se validar.js (ou algo que
// ele carrega) tentar `lake`, `lean` ou qualquer processo, a chamada aparece na saida.
test("T-326 (4) validateResearch sobre a positiva e sobre uma negativa: zero chamadas a child_process e PATH vazio nao muda o resultado", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "t326-sf-"));
  const preload = path.join(dir, "preload.js");
  const corredor = path.join(dir, "corre.js");
  fs.writeFileSync(preload, [
    "const cp = require('node:child_process');",
    "globalThis.__chamadas = [];",
    "for (const nome of ['spawn', 'spawnSync', 'exec', 'execSync', 'execFile', 'execFileSync', 'fork']) {",
    "  cp[nome] = (...args) => { globalThis.__chamadas.push(nome + ':' + String(args[0])); throw new Error('child_process proibido: ' + nome); };",
    "}",
  ].join("\n"));
  fs.writeFileSync(corredor, [
    "const { validateResearch } = require(process.argv[2]);",
    "const saida = {};",
    "for (const raiz of process.argv.slice(3)) saida[raiz] = validateResearch(raiz).issues.filter((i) => i.includes('C-900/evidencia'));",
    "process.stdout.write(JSON.stringify({ saida, chamadas: globalThis.__chamadas }));",
  ].join("\n"));
  const positiva = criar().root;
  const negativa = criar((s) => { s.fonteEmDisco = FONTE + " "; }).root;
  const rodar = (env) => {
    const r = spawnSync(process.execPath, ["--require", preload, corredor, path.join(REPO, "research", "ferramentas", "validar.js"), positiva, negativa], { encoding: "utf8", env });
    assert.equal(r.status, 0, r.stderr);
    return JSON.parse(r.stdout);
  };
  const comPath = rodar({ ...process.env });
  const semPath = rodar({ PATH: "", SystemRoot: process.env.SystemRoot || "" });
  for (const r of [comPath, semPath]) {
    assert.deepEqual(r.chamadas, [], "validar.js chamou child_process");
    assert.deepEqual(r.saida[positiva], []);
    assert.ok(r.saida[negativa].some((m) => /o \.lean mudou depois da verificacao/.test(m)));
  }
  assert.deepEqual(comPath.saida, semPath.saida);
});

test("T-326 (4') validar.js nao importa child_process (leitura da fonte, nao da execucao)", () => {
  const fonte = fs.readFileSync(path.join(REPO, "research", "ferramentas", "validar.js"), "utf8");
  assert.doesNotMatch(fonte, /require\(["'](?:node:)?child_process["']\)/);
});

// ---------------------------------------------------------------- braco (6) e consistencia escritor/leitor
test("T-326 (6) arvore real: nenhum dossie usa verificacao_formal, entao nenhuma issue de verificacao_formal (no-op declarado)", () => {
  const issues = validateResearch(REPO).issues.filter((i) => i.includes("verificacao_formal"));
  assert.deepEqual(issues, []);
});

// lean.js e carregado em um node filho: no codigo ANTERIOR a T-326 ele executa o despacho ao ser carregado e
// sai com 2, o que derrubaria o processo do teste e nao so este caso.
function leanJs(expressao, ...argumentos) {
  const r = spawnSync(process.execPath, ["-e", `const l = require(${JSON.stringify(path.join(REPO, "lean", "scripts", "lean.js"))}); process.stdout.write(JSON.stringify(${expressao}));`, ...argumentos], { encoding: "utf8" });
  assert.equal(r.status, 0, `lean.js nao carrega como modulo: ${r.stderr}`);
  return JSON.parse(r.stdout);
}

test("T-326 escritor e leitor: digestoLean de lean/scripts/lean.js e o de validar.js, inclusive com CRLF", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "t326-dg-"));
  for (const [nome, texto] of [["lf.lean", FONTE], ["crlf.lean", FONTE.replace(/\n/g, "\r\n")], ["misto.lean", "a\r\nb\nc\r\n\r\nλ\n"]]) {
    const arquivo = path.join(dir, nome);
    fs.writeFileSync(arquivo, texto, "utf8");
    const esperado = sha(texto.replace(/\r\n/g, "\n"));
    assert.equal(digestoLean(arquivo), esperado, `validar.js ${nome}`);
    assert.equal(leanJs("l.digestoLean(process.argv[1])", arquivo), esperado, `lean.js ${nome}`);
  }
});

test("T-326 escritor e leitor: a lista de axiomas permitidos de validar.js e a de lean/scripts/lean.js", () => {
  const doLean = leanJs("[...l.AXIOMAS_PERMITIDOS].sort()");
  assert.deepEqual(doLean, [...AXIOMAS_LEAN_PERMITIDOS].sort());
  assert.deepEqual(doLean, ["Classical.choice", "Quot.sound", "propext"]);
});

test("T-326 escritor e leitor: arquivoDoModulo de lean.js e o caminho que validar.js le (Primos.Paley.C3 -> lean/Primos/Paley/C3.lean)", () => {
  const caminho = leanJs("l.arquivoDoModulo('Primos.Paley.C3')");
  assert.equal(path.relative(REPO, caminho).split(path.sep).join("/"), "lean/Primos/Paley/C3.lean");
});

// O portao de entrega de outbox/codigo (tarefas.js) exige interface exportada e main sob `require.main === module`.
// `node --test` carrega este arquivo como main e executa os `test(...)` acima; nao ha mais nada a rodar.
if (require.main === module) { /* os testes registram-se ao carregar */ }

module.exports = { criar, base, FONTE, CONTROLE_FONTE };
