// research-meta
// id: research.tarefas.t243.remontar-comparar
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
"use strict";

// Remonta, em duas arvores (A = ferramenta anterior, B = candidato), o MESMO manifesto de montagem de
// cada tarefa que tenha `manifesto-montagem.md` e compara o desfecho: sucesso com digest do bundle
// normalizado (uuid e carimbos de tempo trocados por marcadores), ou o codigo do erro. NAO toca o
// repositorio vivo: as arvores sao copias fora dele e o diretorio de tarefa e uma copia temporaria.
//
// uso: node remontar-comparar.js --a <arvoreA> --b <arvoreB> [--tarefas T-001,T-002] [--saida arq.json]
// Cada arvore precisa de `research/tarefas/T-NNN/{tarefa.md,manifesto-montagem.md}` e das fontes.
const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const UUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/g;
const CARIMBO = /\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z/g;

function listar(raiz) {
  const saida = [];
  const anda = (atual) => {
    for (const nome of fs.readdirSync(atual).sort()) {
      const alvo = path.join(atual, nome);
      if (fs.statSync(alvo).isDirectory()) anda(alvo); else saida.push(alvo);
    }
  };
  anda(raiz);
  return saida;
}

// Digest do bundle: caminho relativo + conteudo normalizado (texto) ou bruto (binario nao ocorre).
function digestDoBundle(bundle) {
  const h = crypto.createHash("sha256");
  const arquivos = listar(bundle);
  for (const arquivo of arquivos) {
    const rel = path.relative(bundle, arquivo).split(path.sep).join("/");
    // `contexto_sha256` (prova-contexto.md) e o digest de um texto que carrega o uuid do bundle: muda a cada
    // montagem mesmo com a mesma ferramenta (medido: duas montagens de T-100 com a MESMA arvore divergem so nele).
    // O conteudo de contexto.md, de onde ele vem, entra na comparacao normalizado.
    const texto = fs.readFileSync(arquivo, "utf8").replace(/^contexto_sha256: .*$/m, "contexto_sha256: <omitido>").replace(UUID, "<uuid>").replace(CARIMBO, "<t>");
    h.update(`${rel}\n${texto}\n`);
  }
  return { digest: h.digest("hex"), arquivos: arquivos.length };
}

function montar(arvore, tarefa) {
  const origem = path.join(arvore, "research", "tarefas", tarefa);
  const manifesto = path.join(origem, "manifesto-montagem.md");
  if (!fs.existsSync(manifesto) || !fs.existsSync(path.join(origem, "tarefa.md"))) return { estado: "sem-manifesto" };
  const raizTmp = fs.mkdtempSync(path.join(os.tmpdir(), "t243-remontar-"));
  try {
    const dir = path.join(raizTmp, tarefa);
    fs.mkdirSync(path.join(dir, "bundle"), { recursive: true });
    fs.copyFileSync(path.join(origem, "tarefa.md"), path.join(dir, "tarefa.md"));
    const copiaManifesto = path.join(raizTmp, "manifesto-montagem.md");
    fs.copyFileSync(manifesto, copiaManifesto);
    // As fontes de outbox de OUTRAS tarefas ficam sob a arvore; a propria outbox/ da tarefa e vazia
    // aqui, de proposito: so a ferramenta varia entre A e B, nao o estado da tarefa.
    const { mountContext, refreshManifest } = require(path.join(arvore, "research", "ferramentas", "montar-contexto.js"));
    try {
      // Fluxo sancionado do papel (0.1): fonte que mudou depois do `plan` pede `refresh` antes do `build`;
      // sem isso quase todo manifesto antigo para em HASH_MISMATCH e nao ha o que comparar. O refresh roda
      // na copia do manifesto e e o mesmo codigo nas duas arvores.
      refreshManifest({ manifestPath: copiaManifesto, projectRoot: arvore });
      mountContext({ taskDir: dir, projectRoot: arvore, manifestPath: copiaManifesto, maxBytes: 100000000 });
      return { estado: "ok", ...digestDoBundle(path.join(dir, "bundle")) };
    } catch (error) {
      return { estado: "erro", codigo: error.code || "ERROR", mensagem: String(error.message).split("\n")[0].slice(0, 160) };
    }
  } finally { fs.rmSync(raizTmp, { recursive: true, force: true }); }
}

function comparar({ a, b, tarefas }) {
  const base = path.join(a, "research", "tarefas");
  const ids = (tarefas && tarefas.length ? tarefas : fs.readdirSync(base).filter((n) => /^T-\d+$/.test(n))).sort();
  const linhas = [];
  for (const id of ids) {
    const ra = montar(a, id);
    if (ra.estado === "sem-manifesto") continue;
    const rb = montar(b, id);
    const igual = ra.estado === rb.estado && ra.digest === rb.digest && ra.codigo === rb.codigo;
    linhas.push({ tarefa: id, igual, a: ra, b: rb });
  }
  return linhas;
}

function main(argv = process.argv.slice(2)) {
  const flag = (nome) => { const i = argv.indexOf(`--${nome}`); return i >= 0 ? argv[i + 1] : undefined; };
  const a = flag("a"), b = flag("b");
  if (!a || !b) { console.error("uso: remontar-comparar.js --a <arvore> --b <arvore> [--tarefas T-1,T-2] [--saida arq.json]"); return 2; }
  const linhas = comparar({ a, b, tarefas: flag("tarefas")?.split(",").filter(Boolean) });
  const resumo = {
    manifestos: linhas.length,
    iguais: linhas.filter((l) => l.igual).length,
    ok_nos_dois_e_iguais: linhas.filter((l) => l.igual && l.a.estado === "ok").length,
    erro_nos_dois_e_igual: linhas.filter((l) => l.igual && l.a.estado === "erro").length,
    diferentes: linhas.filter((l) => !l.igual).map((l) => ({ tarefa: l.tarefa, a: l.a, b: l.b })),
  };
  const saida = flag("saida");
  if (saida) fs.writeFileSync(saida, `${JSON.stringify({ resumo, linhas }, null, 1)}\n`);
  console.log(JSON.stringify(resumo, null, 1));
  return 0;
}

if (require.main === module) process.exitCode = main();

module.exports = { comparar, digestDoBundle, main, montar };
