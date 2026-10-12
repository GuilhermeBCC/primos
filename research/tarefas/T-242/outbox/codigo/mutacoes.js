// research-meta
// id: research.ferramentas.mutacoes-t242
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
"use strict";

// Mutacoes do candidato `guardas-superficie.js` contra a suite `guardas-superficie.test.js` (P4 de
// T-242). Cada mutacao quebra UM invariante; a suite tem de reprovar em pelo menos um teste que
// nao seja o da arvore real (que depende do repositorio e nao do fixture). Nao se instala.
// Uso: node mutacoes.js <raiz-do-repositorio-com-os-arquivos-de-apoio>
// Monta uma arvore temporaria so com metadata.js, historico.js, o candidato e a suite.

const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const CANDIDATO = path.resolve(__dirname, "guardas-superficie.js");
const SUITE = path.resolve(__dirname, "guardas-superficie.test.js");

const MUTACOES = [
  ["M1 (a): bloco nao e comparado ao pino", "if (!digest.startsWith(pino)) {", "if (false) {"],
  ["M2 (a): qualquer papel fixa o pino", "if (!baseline && !(papel === \"dono\" && origemDono)) {", "if (false) {"],
  ["M3 (a): origem do dono ignorada", "!(papel === \"dono\" && origemDono)", "!(papel === \"dono\")"],
  ["M4 (b): ator do sidecar nao e conferido", "else if (montadores.size && !montadores.has(String(m.ator)))", "else if (false)"],
  ["M5 (b): raiz sem tarefa nao reprova", "if (!fs.existsSync(path.join(root, \"research\", \"tarefas\", tarefa))) {", "if (false) {"],
  ["M6 (b): arquivo sem sidecar passa", "if (!conjunto.has(path.resolve(`${f}.meta.md`))) {", "if (false) {"],
  ["M7 (b): sha256 da copia nao e conferido", "else if (sha256(bytes) !== String(m.alvo_sha256))", "else if (false)"],
  ["M8 (b): excecao alargada a fontes-t226", "new Set([\"fontes-t225\"])", "new Set([\"fontes-t225\", \"fontes-t226\"])"],
  ["M9 (b): sidecar editado depois do historico passa", "sha256(fs.readFileSync(sidecar)).slice(0, 12) !== ultima.digest", "false"],
  ["M10 (b): fonte_referencia nao e conferida", "else if (!REFERENCIA_VALIDA.some((re) => re.test(ref)))", "else if (false)"],
  ["M11 (b): alvo_bytes nao e conferido", "if (String(m.alvo_bytes) !== String(bytes.length))", "if (false)"],
  ["M12 (b): tarefa_id nao e conferido", "if (String(m.tarefa_id || \"\") !== tarefa)", "if (false)"],
  ["M13 (b): entrada correcao permitida", "rows.some((x) => x.tipo === \"correcao\")", "false"],
  ["M14 (c): historico ausente passa", "if (!rows) { issues.push(`${r}: tem nota datada", "if (!rows) { continue; issues.push(`${r}: tem nota datada"],
  ["M15 (c): digest da ultima entrada nao e conferido", "if (ultima.digest !== atual)", "if (false)"],
  ["M16 (c): .md fora da varredura", "const EXT_ARTIGO = new Set([\".tex\", \".md\",", "const EXT_ARTIGO = new Set([\".tex\","],
  ["M17 (c): entrada extensao dispensada", "if (!rows.some((x) => x.tipo === \"extensao\"))", "if (false)"],
  ["M18 (a): marcadores duplicados aceitos", "if (ini.length !== 1 || fim.length !== 1)", "if (ini.length < 1 || fim.length < 1)"],
  ["M19 (b): raiz sem montador nao e acusada na ausencia de evento", "} else if (!montadores.size) {", "} else if (false) {"],
];

function suiteEm(raiz) {
  const r = spawnSync(process.execPath, ["--test", path.join(raiz, "research", "testes", "guardas-superficie.test.js")], { encoding: "utf8", cwd: raiz, maxBuffer: 1 << 26 });
  const texto = `${r.stdout}${r.stderr}`;
  const falhos = new Set([...texto.matchAll(/^✖ (T-242.*?) \(\d+(?:\.\d+)?ms\)\r?$/gm)].map((m) => m[1].trim()));
  return { texto, falhos: [...falhos].filter((n) => !n.includes("arvore real")) };
}

function main(repo) {
  if (!repo) throw new Error("uso: mutacoes.js <raiz do repositorio>");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "t242-mut-"));
  try {
    const fer = path.join(raiz, "research", "ferramentas"); const tes = path.join(raiz, "research", "testes");
    fs.mkdirSync(fer, { recursive: true }); fs.mkdirSync(tes, { recursive: true });
    for (const n of ["metadata.js", "historico.js"]) fs.copyFileSync(path.join(repo, "research", "ferramentas", n), path.join(fer, n));
    fs.copyFileSync(SUITE, path.join(tes, "guardas-superficie.test.js"));
    const original = fs.readFileSync(CANDIDATO, "utf8");
    fs.writeFileSync(path.join(fer, "guardas-superficie.js"), original);
    const base = suiteEm(raiz);
    console.log(`BASE\tfalhos_fora_da_arvore_real=${base.falhos.length}`);
    let vivas = 0;
    for (const [nome, de, para] of MUTACOES) {
      if (original.split(de).length !== 2) { console.log(`${nome}\tERRO: padrao nao ocorre exatamente uma vez (${original.split(de).length - 1})`); vivas += 1; continue; }
      fs.writeFileSync(path.join(fer, "guardas-superficie.js"), original.replace(de, para));
      const r = suiteEm(raiz);
      const pega = r.falhos.length > 0;
      if (!pega) vivas += 1;
      console.log(`${nome}\t${pega ? "PEGA" : "VIVA"}\t${r.falhos.length} teste(s) falham${pega ? `: ${r.falhos[0].slice(0, 90)}` : ""}`);
    }
    console.log(`mutacoes: ${MUTACOES.length}, vivas: ${vivas}`);
    return vivas === 0 && base.falhos.length === 0 ? 0 : 1;
  } finally { fs.rmSync(raiz, { recursive: true, force: true }); }
}

if (require.main === module) process.exitCode = main(process.argv[2]);

module.exports = { MUTACOES, main };
