// research-meta
// id: research.testes.busca-literal
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-05
// atualizado_em: 2026-09-05
"use strict";

// Suite de `research/ferramentas/busca-literal.js`, escrita em T-152 ao promover a ferramenta.
//
// O PONTO DESTA SUITE NAO E PASSAR. Cada caso marcado `[defeito]` roda DUAS vezes: contra o
// codigo VIVO e contra a VERSAO CONGELADA que T-150 entregou na outbox — a mesma funcao, antes
// do conserto. Um caso de defeito so vale se a versao congelada REPROVAR nele. Isso e exigencia
// do dono ("todo teste novo tem de falhar contra o codigo de hoje") e e a resposta ao achado 5
// de `RC-T-150`, que mediu que 10 dos 12 casos da suite original reprovavam POR CONSTRUCAO —
// contra stubs que negavam a funcionalidade (`auditar: () => null`, `motor: null`) — e nao por
// medirem defeito nenhum. Aqui o comparativo nao e stub: e o arquivo que estava no repositorio.
//
// Os casos marcados `[contrato]` sao outra coisa e estao declarados como outra coisa: garantem
// invariantes que ja valiam antes de T-152 e que nao podem regredir. Eles NAO provam que a
// suite mede um defeito, e contar os dois juntos seria o erro que o achado 5 nomeou.
//
// `[anti-trapaca]` e uma terceira coisa ainda: o caso passa contra as duas implementacoes, e o
// que ele exercita e a PROPRIA CHECAGEM contra um mutante construido dentro do teste. Existe
// porque `RC-T-150` mediu — e eu reproduzi, 10/12 — que um `buscar` que sempre devolve zero com
// atestado forjado PASSAVA no caso `zero-vem-com-atestado` da suite original.
//
// O PLACAR EM DUAS COLUNAS, medido nesta maquina em 2026-09-05 rodando esta mesma suite com
// `vivo` apontado para a versao congelada de T-150:
//
//   8 casos `[defeito]`      — 8 de 8 REPROVAM contra a versao congelada. Cada um mede um
//                              defeito que existia, nao uma funcionalidade ausente;
//   7 casos `[contrato]`     — passam nas duas versoes por desenho. Sao rede de regressao;
//   1 caso  `[anti-trapaca]` — passa nas duas versoes, e recusa o mutante.
//
// Somar os dezesseis e chamar de "dezesseis medicoes" seria repetir a leitura que o achado 5
// derrubou. Sao oito medicoes de defeito e oito guardas.
//
// O oitavo caso de defeito entrou em 2026-09-05 por `Z-051` e e o unico que tambem prende um
// MUTANTE: revertida so a linha da flag `u` de `regexDe`, o placar era 15/15 e agora e 15 pass
// e 1 fail, com o fail sendo exatamente este caso.
//
// O que cada caso de defeito mede:
//   OP-606 — `varrerComRg` descartava em silencio a linha que o motor achou e o matcher local
//            nao re-casou. Cinco casos reproduzidos, todos devolvendo `total_hits: 0` COM
//            `controle_positivo.passou: true` enquanto o `rg` achava a linha;
//   OP-607 — `auditarGrep` respondia `seguro: true` para comando que aborta, em cinco grafias
//            de flag curta com valor grudado (`-C1`, `-A3`, `-B2`, `-m2`, `-C2` com `-iF`);
//   RC-T-150 achado 3 — com `-ePADRAO` grudado, a correcao emitida escapava o NOME DO ARQUIVO;
//            e a forma CLI partia a linha por espaco, quebrando padrao entre aspas;
//   RC-T-150 achado 6 — `resolverMotor("auto")` sondava a versao a cada chamada;
//   achado proprio de T-152 — a varredura passava a lista inteira de arquivos numa unica linha
//            de comando, e estourava o limite de 32767 caracteres do Windows: varrer
//            `research/oportunidades` (1231 arquivos, 117.482 caracteres) devolvia
//            `MOTOR_INDISPONIVEL` em vez de resultado;
//   RC-T-152 achado 4 — a flag `u` de `regexDe` nao estava presa por caso nenhum: as grafias
//            `\p{Script=Greek}`, `\p{L}\(n\)` e `\p{Letter}` casam a linha grega com `u`
//            e nao casam nada sem ela; a versao congelada (`:257`, sem `u`) devolve zero.

const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { spawnSync } = require("node:child_process");

const vivo = require("../ferramentas/busca-literal.js");

const RAIZ = path.resolve(__dirname, "..", "..");

// A VERSAO CONGELADA, e ela e prova, nao conveniencia. Dois caminhos, nesta ordem: a outbox de
// T-150 (o original) e a copia congelada dentro do bundle de T-152 (que existe justamente para
// o dia em que a primeira sumir). Se nenhum existir, os casos de defeito dizem em voz alta que
// perderam o comparativo, em vez de passarem calados — um caso que nao consegue reprovar contra
// o codigo antigo nao esta medindo nada, e silenciar isso seria repetir OP-598 noutra camada.
const CONGELADOS = [
  "research/tarefas/T-150/outbox/codigo/busca-literal.js",
  "research/tarefas/T-152/bundle/arquivos/research/tarefas/T-150/outbox/codigo/busca-literal.js",
];

function carregarCongelado() {
  for (const rel of CONGELADOS) {
    const abs = path.join(RAIZ, rel);
    if (fs.existsSync(abs)) { try { return { mod: require(abs), rel }; } catch { /* segue para o proximo */ } }
  }
  return null;
}

const congelado = carregarCongelado();

function exigirCongelado(t) {
  if (congelado) return congelado.mod;
  t.diagnostic(`SEM COMPARATIVO: nenhuma das versoes congeladas existe (${CONGELADOS.join(", ")}). O caso mede o codigo vivo, mas NAO prova mais que reprova contra o codigo de antes.`);
  return null;
}

// ------------------------------------------------------------------------------- corpus

const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "busca-literal-teste-"));
test.after(() => { try { fs.rmSync(TMP, { recursive: true, force: true }); } catch { /* ignora */ } });

function escrever(nome, linhas) {
  const abs = path.join(TMP, nome);
  fs.writeFileSync(abs, `${linhas.join("\n")}\n`, "utf8");
  return nome;
}

function temMotorRg() {
  try { return vivo.resolverMotor("rg").nome !== "node"; } catch { return false; }
}

// ------------------------------------------------------------- OP-606, os cinco fixtures

// Cada um: o corpus contem um codepoint que o motor externo dobra e o JavaScript nao, ou uma
// grafia de regex que so o motor entende. A primeira linha existe para que `derivarControle`
// tenha de onde tirar um controle positivo — e e ela que fazia o zero sair ATESTADO.
const FIXTURES_606 = [
  { id: "micro-sign", arquivo: "u1.txt", corpus: ["cabecalho do corpus de teste", "a constante µ(n) aparece aqui"], termo: "μ", regex: false },
  { id: "sigma-final", arquivo: "u2.txt", corpus: ["cabecalho do corpus de teste", "o desvio ς fecha a palavra"], termo: "σ", regex: false },
  { id: "long-s", arquivo: "u3.txt", corpus: ["cabecalho do corpus de teste", "a densidade ſpectral do operador"], termo: "spectral", regex: false },
  { id: "regex-p-greek", arquivo: "u4.txt", corpus: ["cabecalho do corpus de teste", "a funcao μ(n) de Moebius"], termo: "\\p{Greek}", regex: true },
  { id: "regex-pL", arquivo: "u5.txt", corpus: ["cabecalho do corpus de teste", "a funcao μ(n) de Moebius"], termo: "\\pL\\(n\\)", regex: true },
];

test("[defeito] OP-606: divergencia entre motor e matcher local vira MOTOR_DIVERGIU, nunca zero atestado", (t) => {
  if (!temMotorRg()) { t.skip("nao ha motor externo nesta maquina; sem segundo matcher nao existe divergencia a medir"); return; }
  const antigo = exigirCongelado(t);

  for (const f of FIXTURES_606) {
    escrever(f.arquivo, f.corpus);
    const chamada = { termos: [f.termo], arquivos: [f.arquivo], fixo: !f.regex, ignorarCaso: true, motor: "rg", projectRoot: TMP };

    // 1. o motor DE FATO acha a linha. Sem isto o caso nao mede divergencia, mede ausencia.
    const motor = vivo.resolverMotor("rg");
    const args = ["--no-heading", "--with-filename", "--line-number", "--color", "never"];
    if (!f.regex) args.push("--fixed-strings");
    args.push("--ignore-case", "-e", f.termo, "--", f.arquivo);
    const r = spawnSync(motor.prog, args, { cwd: TMP, encoding: "utf8", windowsHide: true, ...motor.extra });
    const achadas = (r.stdout || "").split(/\r?\n/).filter((l) => l.trim()).length;
    assert.ok(achadas > 0, `${f.id}: o motor externo precisava achar a linha e achou ${achadas}`);

    // 2. o codigo VIVO recusa alto.
    assert.throws(() => vivo.buscar(chamada), (e) => e.code === "MOTOR_DIVERGIU" && e.divergencias > 0, `${f.id}: esperava MOTOR_DIVERGIU`);

    // 3. o codigo CONGELADO publicava ausencia atestada. E este e o defeito.
    if (antigo) {
      const velho = antigo.buscar(chamada);
      assert.equal(velho.total_hits, 0, `${f.id}: a versao congelada precisava devolver zero`);
      assert.equal(velho.controle_positivo?.passou, true, `${f.id}: e o zero da versao congelada vinha ATESTADO`);
    }
  }
});

test("[defeito] o resultado publica quantas linhas o matcher local nao confirmou", () => {
  const arquivo = escrever("ok.txt", ["cabecalho do corpus", "o operador de Perron aparece aqui"]);
  for (const motor of temMotorRg() ? ["node", "rg"] : ["node"]) {
    const r = vivo.buscar({ termos: ["perron"], arquivos: [arquivo], ignorarCaso: true, motor, projectRoot: TMP });
    assert.equal(r.total_hits, 1);
    assert.equal(r.linhas_divergentes, 0, `motor ${motor}: o campo tem de existir e valer 0 quando nada foi descartado`);
  }
});

test("OP-615: zero no Node declara semantica e nao atesta ausencia nos sete fixtures Unicode", () => {
  const extras = [
    { arquivo: "615-d.txt", corpus: ["cabecalho", "٩"], termo: "\\d", regex: true },
    { arquivo: "615-w.txt", corpus: ["cabecalho", "café"], termo: "caf\\w", regex: true },
  ];
  for (const f of [...FIXTURES_606, ...extras]) {
    escrever(f.arquivo, f.corpus);
    const r = vivo.buscar({ termos: [f.termo], arquivos: [f.arquivo], fixo: !f.regex, ignorarCaso: true, motor: "node", projectRoot: TMP });
    assert.equal(r.total_hits, 0);
    assert.equal(r.controle_positivo.passou, true);
    assert.equal(r.controle_positivo.atesta_ausencia, false);
    assert.equal(r.paridade_bidirecional_aferida, false);
    assert.match(r.semantica_matcher, /JavaScript/);
    assert.match(r.conclusao, /NAO atestado de ausencia/);
  }
});

test("OP-615: zero do rg tambem declara a divergencia inversa nao aferida", (t) => {
  if (!temMotorRg()) { t.skip("sem rg para medir divergencia inversa"); return; }
  escrever("615-inverso.txt", ["cabecalho", "İ"]);
  const consulta = { termos: ["i"], arquivos: ["615-inverso.txt"], ignorarCaso: true, projectRoot: TMP };
  assert.equal(vivo.buscar({ ...consulta, motor: "node" }).total_hits, 1);
  const r = vivo.buscar({ ...consulta, motor: "rg" });
  assert.equal(r.total_hits, 0);
  assert.equal(r.linhas_divergentes, 0);
  assert.equal(r.controle_positivo.atesta_ausencia, false);
  assert.equal(r.paridade_bidirecional_aferida, false);
  assert.match(r.semantica_matcher, /inversa nao aferida/);
  assert.match(r.conclusao, /NAO atestado de ausencia/);
});

test("[defeito] corpus grande demais para uma linha de comando e varrido em lotes, nao vira erro", (t) => {
  if (!temMotorRg()) { t.skip("sem motor externo nao ha linha de comando a estourar"); return; }
  const antigo = exigirCongelado(t);
  // Windows corta `CreateProcess` em 32767 caracteres. Medido ao promover a ferramenta:
  // `--em research/oportunidades` sao 1231 arquivos e 117.482 caracteres de argv, e o corte
  // esta em 342 arquivos. Aqui o corpus e fabricado para passar do limite com folga.
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "busca-literal-lotes-"));
  try {
    const nomes = [];
    for (let i = 0; i < 320; i += 1) {
      const nome = `${String(i).padStart(4, "0")}-${"a".repeat(100)}.txt`;
      fs.writeFileSync(path.join(dir, nome), i === 200 ? "aqui esta o operador de Perron\n" : "linha comum de enchimento\n", "utf8");
      nomes.push(nome);
    }
    const custo = nomes.reduce((s, n) => s + n.length + 1, 0);
    assert.ok(custo > 32767, `o corpus precisa estourar o limite e soma ${custo} caracteres`);

    const chamada = { termos: ["perron"], raizes: ["."], ignorarCaso: true, motor: "rg", projectRoot: dir };
    const r = vivo.buscar(chamada);
    assert.equal(r.total_hits, 1);
    assert.ok(r.lotes_do_motor > 1, `a varredura precisava ser partida e saiu em ${r.lotes_do_motor} lote(s)`);
    assert.equal(r.arquivos_varridos, nomes.length);

    if (antigo) {
      assert.throws(() => antigo.buscar(chamada), (e) => e.code === "MOTOR_INDISPONIVEL", "a versao congelada estourava a linha de comando e devolvia erro em vez de resultado");
    }
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

// -------------------------------------------------- RC-T-152 achado 4: a flag `u` presa

// A tabela medida no comentario de `regexDe` diz o que a flag `u` compra, e nenhum caso desta
// suite a prendia: revertendo SO a linha da flag, o placar continuava cheio (medido por
// `agente-3` em `RC-T-152`, achado 4; roteado por `Z-051`). O unico `\p{...}` da suite era o
// fixture `regex-p-greek` (`\p{Greek}`), e ele cai no MESMO desfecho pelos dois caminhos —
// `SyntaxError` sob `u`, `false` sem `u` —, entao nao distingue nada.
//
// As tres grafias abaixo sao as que a tabela mede como `true` com `u` e `false` sem `u`. Contra
// a versao congelada de T-150 — `new RegExp(termo, ignorarCaso ? "i" : "")`, sem `u`, `:257` — o
// caso REPROVA, e e isso que o torna `[defeito]` e nao contrato.
//
// A porta usada e `varrerComNode` e nao `buscar` de proposito: e a mesma nos dois modulos e nao
// passa pela GUARDA 3, entao o zero da versao congelada chega como zero em vez de virar recusa
// de atestado — o caso mede a flag, nao o portao.
const GRAFIAS_U = ["\\p{Script=Greek}", "\\p{L}\\(n\\)", "\\p{Letter}"];

test("[defeito] RC-T-152 achado 4: a flag u de regexDe esta presa — as grafias \\p{...} que so ela compila casam", (t) => {
  const antigo = exigirCongelado(t);
  const arquivo = path.join(TMP, escrever("u6.txt", ["cabecalho do corpus de teste", "a funcao μ(n) de Moebius e o a-b"]));
  const chamada = (termo) => ({ termos: [termo], arquivos: [arquivo], fixo: false, ignorarCaso: true, projectRoot: TMP });

  for (const termo of GRAFIAS_U) {
    // A linha grega tem de estar ENTRE as casadas, e nao ser a unica: `\\p{Letter}` sozinho tambem casa o
    // cabecalho, que e ASCII e cheio de letras. O que a flag `u` compra e a linha 2 aparecer;
    // sem ela nenhuma das tres casa NADA, e e esse zero que a versao congelada entrega.
    const linhas = vivo.varrerComNode(chamada(termo)).hits.map((h) => h.linha);
    assert.ok(linhas.includes(2), `${termo}: com a flag 'u' o matcher local precisa casar a linha grega; casou ${JSON.stringify(linhas)}`);
    if (antigo) assert.equal(antigo.varrerComNode(chamada(termo)).hits.length, 0, `${termo}: sem a flag 'u' o padrao nao casa em linha nenhuma — e e essa perda que o caso prende`);
  }

  // O outro lado da tabela, e a razao do `catch` de `regexDe`: sob `u` o escape `\-` e
  // SyntaxError, e o recuo para a compilacao sem `u` e o que mantem o padrao antigo casando.
  assert.equal(vivo.varrerComNode(chamada("a\\-b")).hits.length, 1, "a\\-b: o catch precisa recuar para a compilacao sem 'u' em vez de estourar");
});

// -------------------------------------------------------------- OP-607, as cinco grafias

test("OP-614: flags longas consomem seu valor e fgrep vira grep -E", () => {
  for (const flag of ["--context", "--max-count", "--after-context", "--before-context", "--label", "--devices", "--directories", "--binary-files", "--include", "--exclude", "--exclude-from", "--exclude-dir"]) {
    const a = ["grep", flag, "2", "-iF", "a.b", "alvo.txt"];
    assert.deepEqual(vivo.auditarGrep(a).correcao, ["grep", flag, "2", "-iE", "a\\.b", "alvo.txt"]);
    assert.equal(vivo.auditarGrep(["grep", flag, "2", "-iE", "a.b", "alvo.txt"]).seguro, true);
  }
  for (const prefixo of [[], ["-C1"], ["--context=1"], ["--color"], ["--color=never"]]) {
    assert.deepEqual(vivo.auditarGrep(["grep", ...prefixo, "-iF", "a.b", "alvo.txt"]).correcao, ["grep", ...prefixo, "-iE", "a\\.b", "alvo.txt"]);
  }
  assert.deepEqual(vivo.auditarGrep(["fgrep", "-i", "a.b", "alvo.txt"]).correcao, ["grep", "-E", "-i", "a\\.b", "alvo.txt"]);
  assert.deepEqual(vivo.auditarGrep(["fgrep", "-i", "-ea.b", "alvo.txt"]).correcao, ["grep", "-E", "-i", "-ea\\.b", "alvo.txt"]);
  assert.deepEqual(vivo.auditarGrep(["grep", "--regexp", "a.b", "--context", "2", "-iF", "alvo.txt"]).correcao, ["grep", "--regexp", "a\\.b", "--context", "2", "-iE", "alvo.txt"]);
});

test("OP-614: correcao executada nao casa axb ao buscar a.b", (t) => {
  const versao = spawnSync("grep", ["--version"], { encoding: "utf8", windowsHide: true });
  if (versao.error?.code === "ENOENT") { t.skip("grep ausente do PATH"); return; }
  assert.equal(versao.status, 0);
  escrever("614.txt", ["axb"]);
  for (const args of [["grep", "--context", "1", "-iF"], ["grep", "--max-count", "2", "-iF"], ["grep", "--after-context", "2", "-iF"], ["fgrep", "-i"]]) {
    const c = vivo.auditarGrep([...args, "a.b", "614.txt"]).correcao;
    const r = spawnSync(c[0], c.slice(1), { cwd: TMP, encoding: "utf8", windowsHide: true });
    assert.equal(r.status, 1, JSON.stringify(c));
    assert.equal(r.stdout, "");
  }
});

test("OP-612: lotes dos benchmarks preservam saida e ordem do rg, inclusive nomes com espacos", (t) => {
  const { rgEmLotes } = require("../ferramentas/rg-em-lotes.js");
  const sonda = spawnSync("rg", ["--version"], { encoding: "utf8", windowsHide: true });
  if (sonda.error?.code === "ENOENT") { t.skip("rg binario indisponivel"); return; }
  assert.equal(sonda.status, 0);
  const nomes = ["612-z.txt", "612-a com espaco.txt", "612-m.txt"];
  for (const nome of nomes) escrever(nome, ["Perron um", "Perron dois", "Perron tres"]);
  const args = ["-n", "-i", "--no-heading", "--color", "never", "--sort", "path", "--max-count", "2", "-e", "perron"];
  const direto = spawnSync("rg", [...args, ...nomes], { cwd: TMP, encoding: "utf8", windowsHide: true });
  assert.equal(direto.status, 0);
  const r = rgEmLotes(args, nomes, { cwd: TMP, limite: 260 });
  assert.ok(r.lotes > 1);
  assert.equal(r.saida, direto.stdout);
  const grandes = [];
  for (let i = 0; i < 320; i++) {
    const nome = `612-${i.toString().padStart(3, "0")}-${"x".repeat(100)}.txt`;
    escrever(nome, ["Perron um"]); grandes.push(nome);
  }
  assert.ok(grandes.join(" ").length > 32767);
  const grande = rgEmLotes(args, grandes, { cwd: TMP });
  assert.ok(grande.lotes > 1);
  assert.equal(grande.saida.trim().split(/\r?\n/).length, grandes.length);
  for (const nome of grandes) assert.ok(grande.saida.includes(`${nome}:1:Perron um`));
});

test("OP-612: vazio nao invoca motor, argumento excessivo e falha parcial nao viram resultado", () => {
  const { rgEmLotes } = require("../ferramentas/rg-em-lotes.js");
  const nunca = () => { throw new Error("nao deveria executar"); };
  assert.deepEqual(rgEmLotes([], [], { executar: nunca }), { saida: "", lotes: 0 });
  assert.throws(() => rgEmLotes([], ["x".repeat(16000)], { executar: nunca }), /argumento individual/);
  assert.throws(() => rgEmLotes([], ["a"], { executar: () => ({ status: null, error: { code: "ENOENT" } }) }), /ENOENT/);
  let chamadas = 0;
  assert.throws(() => rgEmLotes([], ["a".repeat(40), "b".repeat(40)], { limite: 150, executar: () => ++chamadas === 1 ? { status: 0, stdout: "hit\n" } : { status: 2, stderr: "falhou" } }), /falhou/);
  assert.equal(chamadas, 2);
});

const GRUDADAS = [
  ["grep", "-C1", "-iF", "Perron", "alvo.txt"],
  ["grep", "-A3", "-iF", "Perron", "alvo.txt"],
  ["grep", "-B2", "-iF", "Perron", "alvo.txt"],
  ["grep", "-m2", "-iF", "Perron", "alvo.txt"],
  ["grep", "-C2", "-iF", "Perron", "alvo.txt"],
];

test("[defeito] OP-607: flag curta com valor grudado nao esconde mais a conjuncao que aborta", (t) => {
  const antigo = exigirCongelado(t);
  for (const argv of GRUDADAS) {
    const a = vivo.auditarGrep(argv);
    assert.equal(a.seguro, false, `${argv.join(" ")}: a guarda precisa RECUSAR`);
    assert.equal(a.aborta, true);
    assert.ok(Array.isArray(a.correcao) && a.correcao.length, `${argv.join(" ")}: a recusa precisa vir com correcao`);
    if (antigo) assert.equal(antigo.auditarGrep(argv).seguro, true, `${argv.join(" ")}: a versao congelada aprovava — e esse era o defeito`);
  }
});

test("[contrato] OP-607: o conserto nao trocou falha aberta por falha fechada", (t) => {
  // Comando SAO continua aceito. Uma guarda que recusa tudo nao e guarda — e a condicao 3 do
  // criterio de morte de OP-607 e exatamente esta.
  for (const argv of [
    ["grep", "-C1", "-iE", "Perron", "alvo.txt"],
    ["grep", "-n", "-i", "-E", "Perron", "alvo.txt"],
    ["grep", "-m2", "-E", "Perron", "alvo.txt"],
    ["grep", "-m", "2", "-E", "Perron", "alvo.txt"],
    ["grep", "-C", "2", "-i", "-E", "Perron", "alvo.txt"],
  ]) assert.equal(vivo.auditarGrep(argv).seguro, true, `${argv.join(" ")}: comando sao nao pode ser recusado`);

  // E as recusas que ja estavam certas continuam certas.
  for (const argv of [
    ["grep", "-m", "2", "-iF", "Perron", "alvo.txt"],
    ["grep", "-icF", "Perron", "alvo.txt"],
    ["grep", "-iF", "Perron", "alvo.txt"],
    ["grep", "-Fi", "Perron", "alvo.txt"],
    ["grep", "--ignore-case", "--fixed-strings", "-e", "Perron", "alvo.txt"],
  ]) assert.equal(vivo.auditarGrep(argv).seguro, false, `${argv.join(" ")}: recusa que ja era correta nao pode ter sumido`);
  t.diagnostic("5 comandos sanos aceitos, 5 perigosos recusados");
});

test("[contrato] o comando recusado aborta de verdade, e a correcao emitida roda", (t) => {
  const alvo = path.join(TMP, "alvo.txt");
  fs.writeFileSync(alvo, "o operador de Perron-Frobenius\n", "utf8");
  const ruim = spawnSync("grep", ["-C1", "-iF", "Perron", "alvo.txt"], { cwd: TMP, encoding: "utf8", windowsHide: true });
  if (ruim.error?.code === "ENOENT") { t.skip("OP-717: grep ausente do PATH; execucao externa nao aferida"); return; }
  assert.ifError(ruim.error);
  const morreu = ruim.signal === "SIGABRT" || ruim.status === 134 || ruim.status === 1536;
  if (!morreu) { t.skip(`PREMISSA CAIU: grep -C1 -iF saiu com status ${ruim.status}; o abort nao reproduz nesta maquina`); return; }

  const a = vivo.auditarGrep(["grep", "-c", "-iF", "Perron", "alvo.txt"]);
  assert.equal(a.seguro, false);
  const bom = spawnSync(a.correcao[0], a.correcao.slice(1), { cwd: TMP, encoding: "utf8", windowsHide: true });
  assert.equal(bom.status, 0, `a correcao precisa rodar; saiu ${bom.status} com stderr ${JSON.stringify((bom.stderr || "").slice(0, 120))}`);
  assert.equal(Number((bom.stdout || "").trim()), 1);
});

// ------------------------------------------------- RC-T-150 achado 3: padrao grudado e aspas

test("[defeito] RC-T-150 achado 3: com -e grudado o escape cai no PADRAO, nao no nome do arquivo", (t) => {
  const antigo = exigirCongelado(t);

  const a = vivo.auditarGrep(["grep", "-iF", "-eC++", "paper.tex"]);
  assert.deepEqual(a.correcao, ["grep", "-iE", "-eC\\+\\+", "paper.tex"], "o padrao e escapado onde ele esta e o arquivo fica intacto");

  const b = vivo.auditarGrep(["grep", "-iF", "-ePerron", "paper.tex"]);
  assert.deepEqual(b.correcao, ["grep", "-iE", "-ePerron", "paper.tex"]);

  if (antigo) {
    const velho = antigo.auditarGrep(["grep", "-iF", "-ePerron", "paper.tex"]);
    assert.deepEqual(velho.correcao, ["grep", "-iE", "-ePerron", "paper\\.tex"], "a versao congelada escapava o nome do arquivo — status 2, No such file or directory");
  }

});

// OP-717: a verificacao pura acima roda mesmo sem grep; so esta integracao depende do binario.
test("[contrato] RC-T-150: correcao de -e grudado executa no grep", (t) => {
  // E a correcao emitida tem de EXECUTAR: um `paper\.tex` sai com status 2 e arquivo inexistente.
  const arq = "grudado.txt";
  fs.writeFileSync(path.join(TMP, arq), "custo em C++ e Perron\n", "utf8");
  const c = vivo.auditarGrep(["grep", "-c", "-iF", "-eC++", arq]);
  const r = spawnSync(c.correcao[0], c.correcao.slice(1), { cwd: TMP, encoding: "utf8", windowsHide: true });
  if (r.error?.code === "ENOENT") { t.skip("OP-717: grep ausente do PATH; execucao externa nao aferida"); return; }
  assert.ifError(r.error);
  assert.equal(r.status, 0, `correcao nao executou: status ${r.status}, stderr ${JSON.stringify((r.stderr || "").slice(0, 160))}`);
  assert.equal(Number((r.stdout || "").trim()), 1);
});

test("[defeito] RC-T-150 achado 3: a linha de comando e partida respeitando aspas", (t) => {
  const antigo = exigirCongelado(t);
  // A forma exata do comando que originou OP-598. Partido por espaco cru, o padrao virava
  // `'direcao` e `conhecida'`, e o escape caia so na primeira metade.
  const linha = "grep -n -i -F -e 'direcao conhecida' paper.tex";
  const a = vivo.auditarGrep(linha);
  assert.equal(a.seguro, false);
  assert.deepEqual(a.correcao, ["grep", "-n", "-i", "-E", "-e", "direcao conhecida", "paper.tex"]);

  if (antigo) {
    const velho = antigo.auditarGrep(linha);
    assert.ok(velho.correcao.includes("'direcao"), "a versao congelada partia o padrao ao meio");
  }
});

// ---------------------------------------------------------- GUARDA 3: o zero nao se fabrica

// O caso `zero-vem-com-atestado` da suite original nao distinguia atestado honesto de atestado
// forjado: `RC-T-150` mediu que um mutante que sempre devolve zero com atestado fabricado
// PASSAVA nele. A checagem abaixo e a que ele deveria ter sido, e ela e usada aqui contra a
// implementacao real E contra o mutante — se o mutante passasse, a guarda seria enfeite.
function atestadoSustentado(impl, chamada, projectRoot) {
  const r = impl.buscar(chamada);
  if (r.hits.length !== 0) return { ok: false, porque: `esperava zero e vieram ${r.hits.length} hits` };
  const a = r.controle_positivo;
  if (!a?.passou) return { ok: false, porque: "zero sem atestado" };
  // (i) o termo atestado ESTA no arquivo que o atestado nomeia — conferido pelo teste, lendo o
  //     arquivo, sem passar pela ferramenta;
  const abs = path.join(projectRoot, a.arquivo);
  if (!fs.existsSync(abs)) return { ok: false, porque: `o atestado nomeia ${a.arquivo}, que nao existe` };
  if (!fs.readFileSync(abs, "utf8").includes(a.termo)) return { ok: false, porque: `o termo atestado '${a.termo}' nao esta em ${a.arquivo}` };
  // (ii) e a MESMA implementacao, perguntada pelo termo atestado, o encontra. Um `buscar` que
  //      sempre devolve zero morre aqui.
  const conferencia = impl.buscar({ ...chamada, termos: [a.termo], ignorarCaso: false });
  if (conferencia.hits.length === 0) return { ok: false, porque: `a implementacao nao acha o proprio termo atestado '${a.termo}'` };
  return { ok: true, porque: `zero com atestado '${a.termo}' sustentado em ${a.arquivo}` };
}

test("[anti-trapaca] o atestado do zero nao pode ser fabricado", (t) => {
  const arquivo = escrever("atestado.txt", ["cabecalho do corpus de teste", "o operador de Perron aparece aqui"]);
  const chamada = { termos: ["zzqx-termo-que-nao-existe-t152"], arquivos: [arquivo], ignorarCaso: true, motor: "node", projectRoot: TMP };

  const real = atestadoSustentado(vivo, chamada, TMP);
  assert.ok(real.ok, `implementacao real: ${real.porque}`);

  // O mutante de `RC-T-150`, executavel: sempre zero, sempre atestado, tudo inventado.
  const mutante = { buscar: () => ({ hits: [], total_hits: 0, controle_positivo: { termo: "cabecalho", arquivo: "atestado.txt", passou: true, hits: 1, derivado: true }, motor: "node" }) };
  const forjado = atestadoSustentado(mutante, chamada, TMP);
  assert.equal(forjado.ok, false, "um atestado forjado tem de ser recusado por esta checagem");
  t.diagnostic(`mutante recusado por: ${forjado.porque}`);
});

test("[contrato] corpus que nao sustenta atestado recusa o zero em vez de publica-lo", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "busca-literal-ilegivel-"));
  try {
    fs.writeFileSync(path.join(dir, "so-binario.txt"), Buffer.from([0xff, 0xfe, 0x00, 0x41, 0x00, 0x42]));
    assert.throws(
      () => vivo.buscar({ termos: ["qualquer-coisa"], arquivos: ["so-binario.txt"], motor: "node", projectRoot: dir }),
      (e) => e.code === "CONTROLE_IMPOSSIVEL" || e.code === "CORPUS_ILEGIVEL",
    );
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

// ------------------------------------------------------- RC-T-150 achado 6: sonda memoizada

test("[defeito] RC-T-150 achado 6: resolverMotor nao sonda a cada chamada", (t) => {
  const antigo = exigirCongelado(t);
  vivo.resolverMotor.limparCache();
  const a = vivo.resolverMotor("auto");
  const b = vivo.resolverMotor("auto");
  assert.equal(a, b, "duas chamadas seguidas tem de devolver o MESMO objeto: sem isso houve outra sonda");
  vivo.resolverMotor.limparCache();
  const c = vivo.resolverMotor("auto");
  assert.notEqual(a, c, "limparCache tem de forcar uma resolucao nova; sem isso o cache esconderia a queda da rota");

  if (antigo) {
    const x = antigo.resolverMotor("auto"), y = antigo.resolverMotor("auto");
    assert.notEqual(x, y, "a versao congelada resolvia do zero a cada chamada — o defeito medido em 41,1 ms de mediana");
  }
});

// --------------------------------------------------------------- contrato herdado de T-150

test("[contrato] processo que aborta vira erro, nunca lista vazia", (t) => {
  const alvo = path.join(TMP, "abort.txt");
  fs.writeFileSync(alvo, "o operador de Perron-Frobenius\n", "utf8");
  const r = spawnSync("grep", ["-c", "-i", "-F", "Perron", alvo], { encoding: "utf8", windowsHide: true });
  if (r.error?.code === "ENOENT") { t.skip("OP-717: grep ausente do PATH; execucao externa nao aferida"); return; }
  assert.ifError(r.error);
  const morreu = r.signal === "SIGABRT" || r.status === 134 || r.status === 1536;
  if (!morreu) { t.skip(`PREMISSA CAIU: grep -c -i -F saiu com status ${r.status}, sinal ${r.signal}`); return; }
  assert.throws(() => vivo.conferirProcesso(r, "grep sob teste"), (e) => e.code === "BUSCA_ABORTOU");
});

test("[contrato] sinalDe reconhece as tres assinaturas do abort e nao inventa sinal", () => {
  assert.equal(vivo.sinalDe(1536, null), 6, "MSYS/Cygwin: 6 << 8");
  assert.equal(vivo.sinalDe(134, null), 6, "POSIX via shell: 128 + 6");
  assert.equal(vivo.sinalDe(null, "SIGABRT"), "SIGABRT");
  for (const status of [0, 1, 2, 255]) assert.equal(vivo.sinalDe(status, null), null, `status ${status} nao e sinal`);
});

test("OP-604: classificador recusa abort mesmo sem stderr; status mascarado nao prova sinal", () => {
  for (const [status, signal] of [[134, null], [1536, null], [null, "SIGABRT"]]) {
    assert.throws(() => vivo.conferirProcesso({ status, signal, stderr: "", stdout: "" }, "fixture OP-604"),
      (e) => e.code === "BUSCA_ABORTOU" && /SIGABRT/.test(e.message));
  }
  assert.throws(() => vivo.conferirProcesso({ status: 2, signal: null, stderr: "", stdout: "" }, "fixture OP-604"),
    (e) => e.code === "MOTOR_FALHOU");
  // O ultimo processo do pipeline apaga a informacao: nao inventar recuperacao dela.
  assert.equal(vivo.sinalDe(0, null), null);
  assert.equal(vivo.conferirProcesso({ status: 0, signal: null, stderr: "", stdout: "0\n" }, "pipeline mascarado"), "0\n");
});

test("OP-604: auditor recusa pipeline antes que o shell mascare o status", () => {
  for (const linha of ["grep -iF Perron f | head", "grep -iF Perron f|wc -l", "grep -E Perron f | wc -l", "grep -E Perron f || echo 0"]) {
    const r = vivo.auditarGrep(linha);
    assert.equal(r.seguro, false, linha);
    assert.equal(r.pipeline, true, linha);
    assert.equal(r.correcao, null, "nao devolver receita que ainda execute o pipeline");
  }
  for (const linha of ["grep -E 'a|b' f", 'grep -E "a|b" f', "grep -E a\\|b f"]) {
    assert.equal(vivo.auditarGrep(linha).seguro, true, linha);
  }
  assert.equal(vivo.auditarGrep(["grep", "-E", "a|b", "f"]).seguro, true);
  const cli = spawnSync(process.execPath, [path.join(__dirname, "../ferramentas/busca-literal.js"),
    "auditar", "--comando", "grep -iF Perron f|wc -l"], { encoding: "utf8" });
  assert.ifError(cli.error);
  assert.equal(cli.status, 2);
  assert.equal(JSON.parse(cli.stdout).pipeline, true);
});

test("OP-730: classes acentuadas dependem do locale, alternancia preserva as duas grafias", (t) => {
  const versao = spawnSync("grep", ["--version"], { encoding: "utf8" });
  if (versao.error?.code === "ENOENT") { t.skip("grep ausente do PATH"); return; }
  assert.ifError(versao.error);
  assert.equal(versao.status, 0);
  for (const [classe, alternancia, input] of [
    ["n[aã]o", "(nao|não)", "nao\nnão\n"],
    ["r[oó]tulos", "(rotulos|rótulos)", "rotulos\nrótulos\n"],
    ["tr[eê]s", "(tres|três)", "tres\ntrês\n"],
    ["a[cç]ao", "(acao|açao)", "acao\naçao\n"],
  ]) {
    for (const locale of ["C", "C.UTF-8"]) {
      const medir = (padrao) => {
        const r = spawnSync("grep", ["-c", "-E", padrao], {
          input, encoding: "utf8", env: { ...process.env, LC_ALL: locale },
        });
        assert.ifError(r.error);
        assert.equal(r.status, 0, `${locale}: ${r.stderr}`);
        assert.equal(r.stderr, "", "locale precisa estar disponivel sem aviso");
        return Number(r.stdout.trim());
      };
      assert.equal(medir(alternancia), 2, `${locale}: ${alternancia}`);
      assert.equal(medir(classe), locale === "C" ? 1 : 2, `${locale}: ${classe}`);
    }
  }
});

test("OP-730: auditor nao aprova classes multibyte sem verificar locale", () => {
  for (const args of [
    ["grep", "-E", "n[aã]o", "f"], ["grep", "-e", "r[oó]tulos", "f"],
    ["grep", "-Eetr[eê]s", "f"], ["grep", "--regexp=a[cç]ao", "f"],
    ["grep", "-E", "-e", "ascii", "-e", "n[aã]o", "f"],
  ]) {
    const r = vivo.auditarGrep(args);
    assert.equal(r.seguro, false, JSON.stringify(args));
    assert.equal(r.depende_locale, true);
    assert.equal(r.correcao, null);
  }
  for (const args of [
    ["grep", "-E", "(nao|não)", "f"], ["grep", "-F", "n[aã]o", "f"],
    ["grep", "-E", "ascii", "n[aã]o.md"], ["grep", "-E", "\\[ã]", "f"],
  ]) assert.equal(vivo.auditarGrep(args).seguro, true, JSON.stringify(args));
});

test("[contrato] os dois motores devolvem o mesmo conjunto de ocorrencias", (t) => {
  if (!temMotorRg()) { t.skip("so ha o motor node nesta maquina; nao ha paridade a medir"); return; }
  const arquivo = escrever("paridade.txt", [
    "cabecalho do corpus de teste",
    "o operador de Perron-Frobenius",
    "a funcao zeta de Riemann",
    "PERRON de novo, em caixa alta",
  ]);
  const chaves = (r) => r.hits.map((h) => `${h.arquivo}:${h.linha}:${h.termo}`).sort().join("|");
  const a = vivo.buscar({ termos: ["perron", "zeta"], arquivos: [arquivo], ignorarCaso: true, motor: "node", projectRoot: TMP });
  const b = vivo.buscar({ termos: ["perron", "zeta"], arquivos: [arquivo], ignorarCaso: true, motor: "rg", projectRoot: TMP });
  assert.equal(chaves(a), chaves(b), `node=${a.total_hits} rg=${b.total_hits}`);
  assert.equal(a.total_hits, 3);
});

// ----------------------------------------------------------------- a regressao de OP-598

// O corpus e o mesmo `paper_spectralsquarefree.tex` sobre o qual `grep -n -i -F -e Perron`
// devolveu vazio em OP-598. Ele entra por um de dois caminhos, e o `sha256` e conferido ANTES
// de qualquer asserção: o ANEXO A do bundle congelado de T-150 (imutavel por AGENTS.md 2.4) ou
// o arquivo original. Se nenhum estiver acessivel, o caso DIZ isso e nao finge ter medido.
const SHA_CORPUS = "625d154837c4150fec47a9918c1a983fb3bb561cfd144123ab450141fc31d8d0";
const ANEXO = path.join(RAIZ, "research/tarefas/T-150/bundle/instrucoes.md");
const TEX = path.join(RAIZ, "artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.tex");

function corpusDeRegressao() {
  if (fs.existsSync(ANEXO)) {
    const linhas = fs.readFileSync(ANEXO, "utf8").split(/\r?\n/);
    const inicio = linhas.findIndex((l) => l.startsWith("#### ANEXO A "));
    if (inicio >= 0) {
      const corpo = [];
      let vendo = false;
      for (let i = inicio + 1; i < linhas.length; i += 1) {
        const l = linhas[i];
        if (l.startsWith("#### ANEXO ") || /^#{1,3} /.test(l)) break;
        if (l === ">") { corpo.push(""); vendo = true; continue; }
        if (l.startsWith("> ")) { corpo.push(l.slice(2)); vendo = true; continue; }
        if (vendo && l.trim() === "") continue;
      }
      const texto = corpo.join("\n");
      if (crypto.createHash("sha256").update(Buffer.from(texto, "utf8")).digest("hex") === SHA_CORPUS) return { texto, origem: "ANEXO A do bundle de T-150" };
    }
  }
  if (fs.existsSync(TEX)) {
    const texto = fs.readFileSync(TEX, "utf8");
    if (crypto.createHash("sha256").update(Buffer.from(texto, "utf8")).digest("hex") === SHA_CORPUS) return { texto, origem: "arquivo original em artigos/" };
  }
  return null;
}

test("[contrato] regressao de OP-598: o trecho declarado ausente e reencontrado, com o motor nomeado", (t) => {
  const corpus = corpusDeRegressao();
  if (!corpus) { t.skip(`corpus de regressao indisponivel ou com sha256 divergente: nem ${ANEXO} nem ${TEX} entregam ${SHA_CORPUS}`); return; }
  t.diagnostic(`corpus veio de: ${corpus.origem}`);
  const nome = "paper_spectralsquarefree.tex";
  fs.writeFileSync(path.join(TMP, nome), corpus.texto, "utf8");

  // Quantas linhas contem `perron` sem distincao de caixa, contadas em Node sobre os bytes ja
  // conferidos — nao copiadas de lugar nenhum.
  const esperado = corpus.texto.split(/\r?\n/).filter((l) => l.toLowerCase().includes("perron")).length;
  assert.ok(esperado > 0, "o corpus de regressao precisa conter o termo que OP-598 declarou ausente");

  const r = vivo.buscar({ termos: ["perron"], arquivos: [nome], ignorarCaso: true, projectRoot: TMP });
  assert.equal(r.total_hits, esperado);
  assert.ok(r.motor, "o resultado tem de nomear o motor que o produziu");
  assert.equal(r.linhas_divergentes, 0);
});
