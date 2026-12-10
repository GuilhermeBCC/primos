#!/usr/bin/env node
"use strict";
/**
 * Ferramenta do projeto Lean: prepara o ambiente, compila, confere axiomas e inventaria claims.
 *
 *   node lean/scripts/lean.js preparar [--baixar]   liga .lake/packages a um Mathlib ja baixado (ou baixa com --baixar)
 *   node lean/scripts/lean.js build                 lake build do projeto
 *   node lean/scripts/lean.js verificar             build + varredura de fonte + #print axioms; grava lean/verificacao.json
 *                                                   (com o sha256_lean do .lean compilado de cada teorema: T-326, OP-1074)
 *   node lean/scripts/lean.js inventario            triagem dos claims C-NNN para formalizacao; grava lean/INVENTARIO.md
 *   node lean/scripts/lean.js controle              controle negativo: um teorema com `sorry` TEM de reprovar em `verificar`
 *
 * Contrato do `verificar` (e o que ele NAO garante): ver lean/README.md, secao "O que a verificacao prova".
 * Esta ferramenta nao e ferramenta do fluxo de pesquisa (`research/ferramentas/`) e nao integra nada na
 * superficie canonica: ela produz o artefato regeneravel que a condicao 1 da barra de evidencia (AGENTS.md
 * §2.5) aceita como "prova formal completa".
 */

const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const LEAN_DIR = path.resolve(__dirname, "..");
const REPO = path.resolve(LEAN_DIR, "..");
const AXIOMAS_PERMITIDOS = new Set(["propext", "Classical.choice", "Quot.sound"]);

// ---------------------------------------------------------------- localizar lake
function achar(exe) {
  if (process.env[exe.toUpperCase()]) return process.env[exe.toUpperCase()];
  const sufixos = process.platform === "win32" ? [".exe", ".cmd", ""] : [""];
  const dirs = (process.env.PATH || "").split(path.delimiter).concat(path.join(os.homedir(), ".elan", "bin"));
  for (const d of dirs) for (const s of sufixos) {
    const p = path.join(d, exe + s);
    if (d && fs.existsSync(p)) return p;
  }
  return null;
}
function rodar(cmd, args, opcoes = {}) {
  const r = spawnSync(cmd, args, { cwd: LEAN_DIR, encoding: "utf8", maxBuffer: 256 * 1024 * 1024, ...opcoes });
  return { rc: r.status === null ? -1 : r.status, out: (r.stdout || "") + (r.stderr || ""), stdout: r.stdout || "", erro: r.error };
}
function exigirLake() {
  const lake = achar("lake");
  if (!lake) {
    console.error("lake nao encontrado. Instale o elan (https://github.com/leanprover/elan) ou defina LAKE=<caminho>. Em maquinas que ja o tem: ~/.elan/bin.");
    process.exit(2);
  }
  return lake;
}

// ---------------------------------------------------------------- manifesto e pacotes
function lerManifesto() { return JSON.parse(fs.readFileSync(path.join(LEAN_DIR, "lake-manifest.json"), "utf8")); }
function conferirPinos() {
  const dirPacotes = path.join(LEAN_DIR, ".lake", "packages");
  if (!fs.existsSync(dirPacotes)) return { ok: false, motivo: ".lake/packages nao existe; rode `npm run lean:preparar`", linhas: [] };
  const linhas = []; let ok = true;
  for (const p of lerManifesto().packages) {
    const dir = path.join(dirPacotes, p.name);
    const r = rodar("git", ["-C", dir, "rev-parse", "HEAD"]);
    const got = r.rc === 0 ? r.stdout.trim() : "AUSENTE";
    const casa = got === p.rev; ok = ok && casa;
    linhas.push({ pacote: p.name, esperado: p.rev, obtido: got, casa });
  }
  return { ok, linhas };
}

// ---------------------------------------------------------------- preparar
function preparar(args) {
  const alvo = path.join(LEAN_DIR, ".lake", "packages");
  fs.mkdirSync(path.join(LEAN_DIR, ".lake"), { recursive: true });
  if (!fs.existsSync(alvo)) {
    const origem = process.env.PRIMOS_LEAN_PACKAGES;
    if (origem) {
      if (!fs.existsSync(origem)) { console.error(`PRIMOS_LEAN_PACKAGES aponta para algo que nao existe: ${origem}`); process.exit(2); }
      fs.symlinkSync(path.resolve(origem), alvo, "junction");
      console.log(`junction criada: ${alvo} -> ${origem} (para desfazer: rmdir, nunca rm -r, para nao apagar o destino)`);
    } else if (args.includes("--baixar")) {
      const lake = exigirLake();
      console.log("baixando o cache do Mathlib (rede, gigabytes)...");
      const u = rodar(lake, ["update"], { stdio: "inherit" }); if (u.rc !== 0) process.exit(u.rc);
      const c = rodar(lake, ["exe", "cache", "get"], { stdio: "inherit" }); if (c.rc !== 0) process.exit(c.rc);
    } else {
      console.error("Sem Mathlib em lean/.lake/packages. Duas saidas:\n" +
        "  1. ja ha um projeto Lean com Mathlib compilado nesta maquina: defina PRIMOS_LEAN_PACKAGES=<.../.lake/packages> e rode de novo (nao usa rede);\n" +
        "  2. `node lean/scripts/lean.js preparar --baixar` (usa a rede: clona o Mathlib e baixa o cache, varios GB).");
      process.exit(2);
    }
  }
  const pinos = conferirPinos();
  for (const l of pinos.linhas) console.log(`${l.casa ? "ok " : "ERRO"} ${l.pacote} esperado=${l.esperado.slice(0, 12)} obtido=${String(l.obtido).slice(0, 12)}`);
  if (!pinos.ok) { console.error("as revisoes dos pacotes nao batem com lean/lake-manifest.json; build nao seria o mesmo ambiente"); process.exit(1); }
  console.log("ambiente pronto.");
}

// ---------------------------------------------------------------- build
function build(inherit = true) {
  const lake = exigirLake();
  const r = rodar(lake, ["build"], inherit ? { stdio: "inherit" } : {});
  return r;
}

// ---------------------------------------------------------------- verificar
function removerComentarios(src) {
  let sai = "", i = 0, prof = 0;
  while (i < src.length) {
    if (src.startsWith("/-", i)) { prof++; i += 2; continue; }
    if (prof > 0 && src.startsWith("-/", i)) { prof--; i += 2; continue; }
    if (prof > 0) { if (src[i] === "\n") sai += "\n"; i++; continue; }
    if (src.startsWith("--", i)) { while (i < src.length && src[i] !== "\n") i++; continue; }
    sai += src[i++];
  }
  return sai;
}
const PROIBIDOS = [
  [/\bsorry\b/, "sorry"], [/\badmit\b/, "admit"], [/\bnative_decide\b/, "native_decide"],
  [/^\s*(?:@\[[^\]]*\]\s*)?(?:private\s+|protected\s+)?axiom\b/m, "axiom declarado"], [/\bunsafe\b/, "unsafe"],
  [/\bimplemented_by\b/, "implemented_by"], [/@\[\s*extern\b/, "extern"], [/\bopaque\b/, "opaque"],
];
function varrerFonte(arquivo) {
  const src = removerComentarios(fs.readFileSync(arquivo, "utf8"));
  return PROIBIDOS.filter(([re]) => re.test(src)).map(([, nome]) => nome);
}
// PRIMOS_LEAN_REGISTRO existe para o controle negativo (um teorema com `sorry` tem de falhar), nao para uso corrente.
function lerRegistro() { return JSON.parse(fs.readFileSync(process.env.PRIMOS_LEAN_REGISTRO || path.join(LEAN_DIR, "registro.json"), "utf8")); }
const arquivoDoModulo = (m) => path.join(LEAN_DIR, ...m.split(".")) + ".lean";

// T-326 (OP-1074). Digesto do .lean que `lake build` compila: o arquivo que arquivoDoModulo(modulo) devolve,
// e NAO a copia de origem em research/tarefas/*/outbox (outra copia, que pode divergir). sha256 em hex do
// conteudo com CRLF -> LF antes do hash: o repositorio e `text=auto eol=lf` (.gitattributes) e AGENTS.md 6
// manda o digesto de artefato textual valer para o que um checkout limpo entrega. `validar.js`
// (digestoLean) calcula o MESMO valor, sem rodar nada; o teste research/testes/verificacao-formal.test.js
// confere que as duas funcoes concordam.
function digestoLean(arquivo) {
  const bytes = fs.readFileSync(arquivo).toString("latin1").replace(/\r\n/g, "\n");
  return crypto.createHash("sha256").update(Buffer.from(bytes, "latin1")).digest("hex");
}

function verificar() {
  const lake = exigirLake();
  const pinos = conferirPinos();
  if (!pinos.ok) { console.error(pinos.motivo || "pinos nao conferem"); process.exit(2); }
  const registro = lerRegistro();

  const b = build(false);
  const resultados = registro.teoremas.map((t) => ({ ...t, motivos: [], axiomas: null, enunciado: null }));

  for (const r of resultados) {
    const arq = arquivoDoModulo(r.modulo);
    r.arquivo_lean = path.relative(REPO, arq).split(path.sep).join("/");
    r.sha256_lean = null;
    if (!fs.existsSync(arq)) { r.motivos.push(`arquivo ${r.arquivo_lean} nao existe`); continue; }
    r.sha256_lean = digestoLean(arq);
    for (const nome of varrerFonte(arq)) r.motivos.push(`fonte contem ${nome}`);
  }

  if (b.rc === 0) {
    const imports = [...new Set(resultados.map((r) => r.modulo))].map((m) => `import ${m}`).join("\n");
    const corpo = resultados.map((r) => `#check @${r.teorema}\n#print axioms ${r.teorema}`).join("\n");
    const tmp = path.join(LEAN_DIR, ".lake", "verificar-axiomas.lean");
    fs.writeFileSync(tmp, `${imports}\n\n${corpo}\n`);
    const l = rodar(lake, ["env", "lean", "--json", tmp]);
    const msgs = l.stdout.split(/\r?\n/).filter(Boolean).map((x) => { try { return JSON.parse(x); } catch { return null; } }).filter(Boolean);
    for (const m of msgs.filter((x) => x.severity === "error")) for (const r of resultados) r.motivos.push(`lean: ${String(m.data).split("\n")[0]}`);
    for (const r of resultados) {
      for (const m of msgs) {
        const d = String(m.data);
        // `#check @T` imprime `T : tipo`, ou `@T : tipo` quando T tem argumentos implicitos.
        if (d.startsWith(`${r.teorema} :`) || d.startsWith(`@${r.teorema} :`)) r.enunciado = d.trim();
        const eixos = new RegExp(`^'${r.teorema.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}' (depends on axioms: \\[(.*?)\\]|does not depend on any axioms)`).exec(d);
        if (eixos) r.axiomas = eixos[2] === undefined ? [] : eixos[2].split(",").map((s) => s.trim()).filter(Boolean);
      }
      if (r.axiomas === null) r.motivos.push("#print axioms nao devolveu linha para este teorema");
      else for (const a of r.axiomas) if (!AXIOMAS_PERMITIDOS.has(a)) r.motivos.push(`axioma fora da lista permitida: ${a}`);
    }
  } else {
    for (const r of resultados) r.motivos.push("lake build falhou");
  }

  // O digesto tem de ser o do arquivo que o build e o #print axioms viram: se o .lean mudou durante a
  // verificacao, o resultado nao vale para nenhum dos dois conteudos.
  for (const r of resultados) {
    if (r.sha256_lean === null) continue;
    const arq = arquivoDoModulo(r.modulo);
    if (!fs.existsSync(arq) || digestoLean(arq) !== r.sha256_lean) r.motivos.push("o .lean mudou durante a verificacao");
  }

  const toolchain = fs.readFileSync(path.join(LEAN_DIR, "lean-toolchain"), "utf8").trim();
  const versao = rodar(lake, ["env", "lean", "--version"]).out.split("\n")[0].trim();
  const mathlib = lerManifesto().packages.find((p) => p.name === "mathlib");
  const saida = {
    gerado_em: new Date().toISOString(),
    comando: "node lean/scripts/lean.js verificar",
    toolchain, lean: versao, mathlib_rev: mathlib && mathlib.rev,
    axiomas_permitidos: [...AXIOMAS_PERMITIDOS],
    sha256_lean_convencao: "sha256 hex do conteudo do .lean com CRLF -> LF antes do hash (AGENTS.md 6)",
    build_rc: b.rc, pinos_conferem: pinos.ok,
    ok: b.rc === 0 && resultados.every((r) => r.motivos.length === 0),
    teoremas: resultados.map((r) => ({
      claim: r.claim, teorema: r.teorema, modulo: r.modulo, origem: r.origem,
      arquivo_lean: r.arquivo_lean, sha256_lean: r.sha256_lean, axiomas: r.axiomas,
      ok: r.motivos.length === 0, motivos: r.motivos, enunciado_como_o_lean_o_imprime: r.enunciado,
    })),
  };
  fs.writeFileSync(path.join(LEAN_DIR, "verificacao.json"), JSON.stringify(saida, null, 2) + "\n");
  for (const r of saida.teoremas) console.log(`${r.ok ? "OK  " : "FALHA"} ${r.teorema} axiomas=[${(r.axiomas || []).join(", ")}]${r.motivos.length ? "  " + r.motivos.join("; ") : ""}`);
  console.log(saida.ok ? `verificacao ok (${saida.teoremas.length} teorema(s)); lean/verificacao.json gravado` : "verificacao FALHOU; ver lean/verificacao.json");
  process.exit(saida.ok ? 0 : 1);
}

// ---------------------------------------------------------------- inventario
function frontMatter(texto) {
  const m = /^---\r?\n([\s\S]*?)\r?\n---/.exec(texto);
  const campos = {};
  if (!m) return campos;
  for (const linha of m[1].split(/\r?\n/)) {
    const k = /^([a-z_]+):\s*(.*?)\s*$/.exec(linha);
    if (k && !(k[1] in campos)) campos[k[1]] = k[2].replace(/^["']|["']$/g, "");
  }
  return campos;
}
const CLASSES = {
  A: { nome: "A. enunciado matematico", acao: "enunciar em Lean e provar; e o alvo principal" },
  B: { nome: "B. calculo finito", acao: "enunciar o fato finito exato (`decide`, `norm_num`, `simp`), nao a medicao; tempo e benchmark nao formalizam" },
  C: { nome: "C. negativo ou limite do metodo", acao: "enunciar a refutacao ou o contraexemplo, se for matematico; senao fica fora" },
  D: { nome: "D. fora do alcance", acao: "nao se formaliza (metodo, tese, intuicao, hipotese experimental)" },
  X: { nome: "X. retratado", acao: "nao formalizar: o claim foi retratado" },
};
const POR_TIPO = {
  teorema: "A", proposicao_demonstrada: "A", identidade: "A", limite: "A", estimativa: "A", equivalencia: "A",
  reproducao_resultado_conhecido: "A", afirmacao_condicional: "A",
  resultado_computacional: "B", medicao: "B", resultado_benchmark: "B",
  resultado_negativo: "C", no_go: "C",
  metodo: "D", tese_argumentativa: "D", intuicao: "D", hipotese_experimental: "D",
};
function inventario() {
  const base = path.join(REPO, "research", "evidencias", "brain");
  const ids = fs.readdirSync(base).filter((d) => /^C-\d+$/.test(d)).sort((a, b) => Number(a.slice(2)) - Number(b.slice(2)));
  const registro = lerRegistro();
  const emLean = new Map();
  for (const t of registro.teoremas) if (t.claim) emLean.set(t.claim, (emLean.get(t.claim) || []).concat(t.teorema));
  const linhas = [];
  for (const id of ids) {
    const arq = path.join(base, id, "evidencia.md");
    if (!fs.existsSync(arq)) continue;
    const texto = fs.readFileSync(arq, "utf8");
    const f = frontMatter(texto);
    const h1 = /^#\s+(.+)$/m.exec(texto.replace(/^---[\s\S]*?\r?\n---/, ""));
    // O enunciado curto e a linha que segue `> [!afirmacao]`; o H1 dos dossies legados e so "Dossie preparado".
    const aff = /^> \[!afirmacao\][^\n]*\n> ([^\n]+)/m.exec(texto);
    const bruto = aff && !/^Evid[eê]ncia:/.test(aff[1]) ? aff[1] : (h1 ? h1[1] : "");
    const titulo = bruto.replace(/\*\*/g, "").replace(new RegExp(`^${id}\\s*[—-]\\s*`), "").replace(/\|/g, "/").slice(0, 130);
    let classe = POR_TIPO[f.tipo_enunciado] || "?";
    if (f.estado_epistemico === "retratado") classe = "X";
    linhas.push({ id, titulo, tipo: f.tipo_enunciado || "?", estado: f.estado_epistemico || "?", rigor: f.rigor || "?", classe, lean: emLean.get(id) });
  }
  const cont = {}; for (const l of linhas) cont[l.classe] = (cont[l.classe] || 0) + 1;
  const comLean = linhas.filter((l) => l.lean).length;
  let md = `---\nid: lean.inventario\ntipo_documento: sintese.nota_tecnica\nestado_documental: ativo\nautoria: Guilherme Farias Lima\ncriado_em: 2026-12-08\natualizado_em: ${new Date().toISOString().slice(0, 10)}\n---\n\n`;
  md += "# Inventário de claims para formalização em Lean\n\n";
  md += "> **Arquivo gerado**, não editar à mão: `node lean/scripts/lean.js inventario` (ou `npm run lean:inventario`). ";
  md += "Lê o cabeçalho de `research/evidencias/brain/C-*/evidencia.md` e o `lean/registro.json`.\n\n";
  md += `Dossiês lidos: **${linhas.length}** (os diretórios \`C-NNN\` de \`research/evidencias/brain/\` com \`evidencia.md\`). `;
  md += `Com teorema Lean registrado em \`lean/registro.json\`: **${comLean}**.\n\n`;
  md += "**A coluna \"classe\" é triagem por `tipo_enunciado`, juízo e não fato.** Ela diz *por onde começar a ler*, não que o claim ";
  md += "seja formalizável. Quem for formalizar lê o `## Enunciado-alvo` do dossiê, decide a classe de verdade e escreve o enunciado Lean ";
  md += "antes de qualquer prova (a lição de `OP-691`: o tipo do teorema tem de nomear o objeto, ou a identidade fecha vazia).\n\n";
  md += "| classe | o que significa | quantos |\n|---|---|--:|\n";
  for (const k of Object.keys(CLASSES)) md += `| ${CLASSES[k].nome} | ${CLASSES[k].acao} | ${cont[k] || 0} |\n`;
  if (cont["?"]) md += `| ? sem \`tipo_enunciado\` reconhecido | classificar à mão | ${cont["?"]} |\n`;
  md += "\n## Claims\n\n| claim | tipo_enunciado | estado | rigor | classe | teorema Lean | título |\n|---|---|---|---|:-:|---|---|\n";
  for (const l of linhas) md += `| [${l.id}](../research/evidencias/brain/${l.id}/evidencia.md) | ${l.tipo} | ${l.estado} | ${l.rigor} | ${l.classe} | ${l.lean ? l.lean.map((t) => `\`${t}\``).join(", ") : "—"} | ${l.titulo} |\n`;
  fs.writeFileSync(path.join(LEAN_DIR, "INVENTARIO.md"), md);
  console.log(`lean/INVENTARIO.md gravado: ${linhas.length} claims; por classe ${JSON.stringify(cont)}; com Lean ${comLean}`);
}

// ---------------------------------------------------------------- controle negativo
// Sem este controle, "verificacao ok" nao distingue "nao ha sorry" de "o instrumento nao esta olhando" (AGENTS.md §2.10).
function controle() {
  const dir = path.join(LEAN_DIR, "Primos", "Controle");
  const reg = path.join(LEAN_DIR, ".lake", "registro-controle.json");
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "ComSorry.lean"), "import Mathlib\ntheorem controle_com_sorry : (1 : ℕ) = 2 := by sorry\n");
  fs.writeFileSync(reg, JSON.stringify({ teoremas: [{ teorema: "controle_com_sorry", modulo: "Primos.Controle.ComSorry", claim: null, origem: "controle" }] }));
  const guarda = path.join(LEAN_DIR, "verificacao.json");
  const antes = fs.existsSync(guarda) ? fs.readFileSync(guarda) : null;
  let r;
  try { r = rodar(process.execPath, [__filename, "verificar"], { env: { ...process.env, PRIMOS_LEAN_REGISTRO: reg } }); }
  finally {
    fs.rmSync(dir, { recursive: true, force: true }); fs.rmSync(reg, { force: true });
    if (antes) fs.writeFileSync(guarda, antes); else fs.rmSync(guarda, { force: true });
  }
  const pegou = r.rc === 1 && /sorryAx/.test(r.out) && /fonte contem sorry/.test(r.out);
  console.log(r.out.trim().split("\n").slice(-3).join("\n"));
  console.log(pegou ? "CONTROLE OK: o teorema com sorry foi reprovado (rc=1, sorryAx e varredura de fonte)." : "CONTROLE FALHOU: o teorema com sorry NAO foi reprovado; a verificacao nao vale.");
  process.exit(pegou ? 0 : 1);
}

// ---------------------------------------------------------------- main
// T-326: o despacho so roda como script. Um teste (research/testes/verificacao-formal.test.js) carrega este
// arquivo para conferir que digestoLean e AXIOMAS_PERMITIDOS concordam com validar.js; sem a guarda, o
// require executaria o despacho e sairia com 2.
function main() {
  const [cmd, ...resto] = process.argv.slice(2);
  switch (cmd) {
    case "preparar": preparar(resto); break;
    case "build": process.exit(build(true).rc); break;
    case "verificar": verificar(); break;
    case "inventario": inventario(); break;
    case "controle": controle(); break;
    default:
      console.error("uso: lean.js <preparar [--baixar]|build|verificar|inventario|controle>");
      process.exit(2);
  }
}
if (require.main === module) main();
module.exports = { AXIOMAS_PERMITIDOS, arquivoDoModulo, digestoLean, removerComentarios, varrerFonte };
