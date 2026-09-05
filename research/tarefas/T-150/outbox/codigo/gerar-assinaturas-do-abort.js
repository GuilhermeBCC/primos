#!/usr/bin/env node
// research-meta
// id: research.ferramentas.gerar-assinaturas-do-abort
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-05
// atualizado_em: 2026-09-05
"use strict";
// Gera outbox/tabelas/assinaturas-do-abort.txt: a matriz de como o MESMO abort se apresenta
// conforme quem lanca o processo. Regeneravel: `node gerar-matriz.js`.
const fs = require("node:fs"), os = require("node:os"), path = require("node:path");
const { spawnSync } = require("node:child_process");

const SAIDA = path.resolve(__dirname, "..", "tabelas", "assinaturas-do-abort.txt");

// A geracao e uma funcao, nao um script solto: quem quiser as assinaturas como DADO
// (um teste, um portao de preflight) chama `medirAssinaturas()` e recebe as linhas sem
// tocar no disco. `gerar()` e so a casca que escreve o arquivo.
function medirAssinaturas() {
const d = fs.mkdtempSync(path.join(os.tmpdir(), "t150-matriz-"));
const f = path.join(d, "t1.txt");
fs.writeFileSync(f, "hello Perron world\n");
const posix = f.split(path.sep).join("/");
const L = [];
const p = (s) => L.push(s);

  // O artefato tem de regenerar IDENTICO, senao o proprio `sha256` publicado nao serve de
  // pino. Duas coisas variam a cada corrida e nao dizem nada sobre o defeito: o PID que o
  // controle de tarefas do bash imprime junto de `Aborted`, e o caminho do diretorio
  // temporario. Ambos sao mascarados, e a mascara e visivel no proprio artefato.
  const estavel = (texto) => String(texto || "")
    .replace(/\b\d{2,7}\b(?=\s+Aborted)/g, "<pid>")
    .replace(/line \d+:/g, "line <n>:")
    .split(d.split(require("node:path").sep).join("/")).join("<tmp>")
    .split(d).join("<tmp>");

p("# T-150 — assinaturas do abort de `grep -i -F`, por quem lanca o processo");
p("");
p("Regeneravel: `node research/tarefas/T-150/outbox/codigo/gerar-assinaturas-do-abort.js`.");
p("Fixture: arquivo de uma linha, ASCII puro, conteudo `hello Perron world`.");
p(`grep: ${(spawnSync("grep", ["--version"], { encoding: "utf8" }).stdout || "").split("\n")[0]}`);
p(`node: ${process.version} | plataforma: ${process.platform}`);
p("PID e caminho temporario aparecem mascarados (`<pid>`, `<tmp>`, `line <n>`) para que o");
p("artefato regenere identico; nada mais e alterado.");
p("");

p("## 1. Direto por spawnSync do Node (sem shell)");
p("");
p("| comando | status | signal | stdout | stderr |");
p("|---|---:|---|---|---|");
for (const [rot, args] of [
  ["grep -c -i -F Perron t1.txt", ["-c", "-i", "-F", "Perron", f]],
  ["grep -c -icF Perron t1.txt", ["-c", "-icF", "Perron", f]],
  ["grep -c -Fi Perron t1.txt", ["-c", "-Fi", "Perron", f]],
  ["grep -c -i -E Perron t1.txt", ["-c", "-i", "-E", "Perron", f]],
  ["grep -c -i perron t1.txt", ["-c", "-i", "perron", f]],
  ["grep -c -F Perron t1.txt", ["-c", "-F", "Perron", f]],
  ["grep -c -F ZZZ t1.txt (nao casa)", ["-c", "-F", "ZZZ", f]],
]) {
  const r = spawnSync("grep", args, { encoding: "utf8", windowsHide: true });
  p(`| \`${rot}\` | ${r.status} | ${r.signal} | ${JSON.stringify((r.stdout || "").trim())} | ${JSON.stringify(estavel(r.stderr).trim().slice(0, 40))} |`);
}
p("");
p("`1536 = 6 << 8`. MSYS/Cygwin codifica sinal fatal N como exit code N*256; SIGABRT e 6.");
p("Repare que `signal` volta `null` e o **stderr fica vazio**: por esta rota o abort nao");
p("deixa nenhuma mensagem. Uma ferramenta em Node que traduza `status != 0` para \"nenhuma");
p("ocorrencia\" — a convencao do proprio grep, onde exit 1 = nao casou — engole o abort.");
p("");

p("## 2. Pelo shell, sem pipe");
p("");
p("| comando | exit visto pelo shell | stdout do bash | stderr do bash |");
p("|---|---:|---|---|");
for (const [rot, cmd] of [
  ["grep -c -i -F Perron t1.txt", `grep -c -i -F Perron '${posix}'; echo exit=$?`],
  ["grep -c -i -E Perron t1.txt", `grep -c -i -E Perron '${posix}'; echo exit=$?`],
]) {
  const r = spawnSync("bash", ["-c", cmd], { encoding: "utf8", windowsHide: true });
  const m = (r.stdout || "").match(/exit=(\d+)/);
  p(`| \`${rot}\` | ${m ? m[1] : "?"} | ${JSON.stringify(estavel(r.stdout).trim())} | ${JSON.stringify(estavel(r.stderr).trim().slice(0, 60))} |`);
}
p("");
p("`134 = 128 + 6`, a convencao POSIX. Aqui o `Aborted` aparece no stderr: e a forma");
p("BARULHENTA do defeito, e nao foi ela que causou dano.");
p("");

p("## 3. Pelo shell, SOB PIPE — a forma que causou o dano");
p("");
p("| comando | exit do PIPELINE | linhas de saida | stderr |");
p("|---|---:|---:|---|");
for (const [rot, cmd] of [
  ["grep -n -i -F -e Perron t1.txt | head -20", `grep -n -i -F -e Perron '${posix}' | head -20; echo exit=$?`],
  ["grep -icF Perron t1.txt | wc -l", `grep -icF Perron '${posix}' | wc -l; echo exit=$?`],
  ["grep -n -i -E -e Perron t1.txt | head -20", `grep -n -i -E -e Perron '${posix}' | head -20; echo exit=$?`],
]) {
  const r = spawnSync("bash", ["-c", cmd], { encoding: "utf8", windowsHide: true });
  const out = (r.stdout || "").split(/\r?\n/).filter((l) => l.trim() && !l.startsWith("exit="));
  const m = (r.stdout || "").match(/exit=(\d+)/);
  p(`| \`${rot}\` | ${m ? m[1] : "?"} | ${out.length} | ${JSON.stringify(estavel(r.stderr).trim().slice(0, 40))} |`);
}
p("");
p("**Este e o defeito de OP-598.** O status do pipeline e o do ULTIMO comando, entao o abort");
p("vira `exit 0` — indistinguivel de \"o termo nao aparece na fonte\". Compare com a terceira");
p("linha, que le a MESMA fonte pelo modo sao e devolve conteudo.");
p("");
p("A segunda linha e a pior das tres e merece leitura separada: `| wc -l` conta UMA linha de");
p("saida porque `wc` imprimiu o numero `0`. Isto e, o agente nao recebe uma saida vazia que");
p("poderia levantar suspeita — recebe **o algarismo zero, com exit 0**, que e exatamente a");
p("forma de uma contagem legitima. Foi este o comando de `T-120` (`grep -icF`, OP-599).");
p("");

p("## 4. `rg` neste ambiente");
p("");
const probes = [
  ["spawnSync('rg', ['--version']) do Node", () => spawnSync("rg", ["--version"], { encoding: "utf8" })],
  ["spawnSync(CLAUDE_CODE_EXECPATH, ['--version'], {env: {...env, ARGV0: 'rg'}})", () => spawnSync(process.env.CLAUDE_CODE_EXECPATH || "rg", ["--version"], { encoding: "utf8", env: { ...process.env, ARGV0: "rg" }, timeout: 30000 })],
  ["bash -c 'type rg'", () => spawnSync("bash", ["-c", "type rg"], { encoding: "utf8" })],
  ["bash -c 'which rg'", () => spawnSync("bash", ["-c", "which rg"], { encoding: "utf8" })],
];
p("| sonda | status | error | primeira linha da saida |");
p("|---|---:|---|---|");
for (const [rot, fn] of probes) {
  const r = fn();
  p(`| \`${rot}\` | ${r.status} | ${r.error ? r.error.code : "-"} | ${JSON.stringify(estavel((r.stdout || r.stderr || "").split("\n")[0] || "").slice(0, 70))} |`);
}
p("");
p("Nao ha binario `rg` nesta maquina. O que responde e uma FUNCAO DE SHELL injetada pelo");
p("harness do agente, que despacha para o executavel do Claude Code por `ARGV0=rg`.");
p("");
p("Repare na terceira sonda: `bash -c 'type rg'` diz **not found**. Um `bash` nao interativo");
p("lancado por `spawnSync` nao carrega o perfil onde a funcao e definida — ou seja, `rg` nao");
p("existe nem para um sub-shell iniciado por script. Ele existe SO no shell interativo do");
p("agente e por um caminho versionado dentro de um pacote da Microsoft Store");
p("(`.../claude-code/<versao>/claude.exe`), que muda quando o harness atualiza.");
p("");
p("Consequencia para o desenho, e ela e a razao de `resolverMotor` existir: uma ferramenta");
p("que dependa de `rg` sem rota de reserva troca um modo de falha silencioso por outro.");
p("`research/ferramentas/benchmark-busca-contexto.js` ja depende assim (`spawnSync(\"rg\")`);");
p("isto e LEITURA DE CODIGO, nao medicao — o benchmark nao foi executado nesta rodada.");
p("");
  fs.rmSync(d, { recursive: true, force: true });
  return L;
}

function gerar() {
  const linhas = medirAssinaturas();
  fs.writeFileSync(SAIDA, linhas.join("\n") + "\n");
  return { caminho: SAIDA, bytes: fs.statSync(SAIDA).size, linhas: linhas.length };
}

if (require.main === module) {
  const r = gerar();
  console.log("escrito:", r.caminho, r.bytes, "bytes");
}

module.exports = { gerar, medirAssinaturas, SAIDA };
