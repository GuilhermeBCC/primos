// research-meta
// id: research.ferramentas.controles-plantados-t242
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
"use strict";

// Planta controles numa COPIA do repositorio (nunca no vivo) e roda, para cada um, o portao ATUAL
// (`node research/ferramentas/validar.js`) e o CANDIDATO (`node research/ferramentas/guardas-superficie.js`
// e `npm run research:preflight` com o `package.json` do candidato). Esperado: o atual PASSA e o
// candidato FALHA em cada controle; sem controle plantado, os dois passam. Nao se instala.
// Uso: node controles-plantados.js <raiz-da-copia>   (a copia ja tem o candidato instalado)
//
// Cada controle e desfeito antes do proximo. A copia nao tem `.git`; nada aqui chama git.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { spawnSync } = require("node:child_process");

const sha = (t) => crypto.createHash("sha256").update(Buffer.from(t, "utf8")).digest("hex");

function correr(root, args, shell = false) {
  const r = spawnSync(args[0], args.slice(1), { cwd: root, encoding: "utf8", shell, maxBuffer: 1 << 26 });
  return { status: r.status, saida: `${r.stdout || ""}${r.stderr || ""}`.trim() };
}

function logTexto(alvo, linhas) {
  return ["---", `id: ctrl.${sha(alvo).slice(0, 8)}`, "tipo_documento: operacao.historico_arquivo", "estado_documental: ativo", "autoria: Guilherme Farias Lima",
    `alvo: ${alvo}`, "criado_em: 2026-10-12", "atualizado_em: 2026-10-12", "---", "", "## Entradas", "",
    "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |", "|--:|------|-------|--------|--------------|--------|---------------|", ...linhas, ""].join("\n");
}
const linha = (n, papel, origem, tipo, motivo, d) => `| ${n} | 2026-10-12 | ${papel} | ${origem} | ${tipo} | ${motivo} | ${d} |`;

function sidecarTexto(alvo, bytes, extra = {}) {
  const c = {
    id: `ctrl.${sha(alvo).slice(0, 8)}`, tipo_documento: "evidencia.fonte_primaria", estado_documental: "final", autoria: "Guilherme Farias Lima",
    criado_em: "2026-10-12", atualizado_em: "2026-10-12", alvo, alvo_sha256: sha(bytes), alvo_bytes: Buffer.byteLength(bytes),
    origem: "controle plantado", gerado_por: "agente-cientifico", ator: "cientifico-T242-s1", tarefa_id: "T-242",
    fonte_referencia: `"https://exemplo.org/x (sha256 ${sha(bytes)})"`, ...extra,
  };
  return ["---", ...Object.entries(c).map(([k, v]) => `${k}: ${v}`), "---", "", "# sidecar de controle", ""].join("\n");
}

// raiz fontes-tNNN conforme ao portao ATUAL (copia + sidecar + historicos), com os campos pedidos
function plantarFonte(root, nome, txt, extraSidecar = {}) {
  const w = (rel, c) => { const f = path.join(root, ...rel.split("/")); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, c, "utf8"); };
  w(`${nome}/c.txt`, txt);
  const sc = sidecarTexto(`${nome}/c.txt`, txt, extraSidecar);
  w(`${nome}/c.txt.meta.md`, sc);
  w(`${nome}/c.txt.meta.log.md`, logTexto(`${nome}/c.txt.meta.md`, [linha(1, "agente-cientifico", "controle", "criacao", "sidecar de controle plantado pela tarefa T-242", sha(sc).slice(0, 12))]));
}

const CONTROLES = [
  { id: "C0", nome: "sem controle plantado (linha de base)", esperaCandidato: 0, plantar() { return () => {}; } },
  { id: "C1", nome: "bloco do dono em OBJETIVOS.md alterado sem historico", esperaCandidato: 1, plantar(root) {
    const f = path.join(root, "research/objetivos/OBJETIVOS.md"); const o = fs.readFileSync(f);
    const t = o.toString("utf8").replace("ALCANÇADO", "ALCANÇADO (alterado)");
    if (t === o.toString("utf8")) throw new Error("C1: marcador de troca nao encontrado");
    fs.writeFileSync(f, t, "utf8"); return () => fs.writeFileSync(f, o); } },
  { id: "C2a", nome: "raiz fontes-t998 sem tarefa T-998 (sidecar e historicos conformes ao portao atual)", esperaCandidato: 1, plantar(root) {
    plantarFonte(root, "fontes-t998", "copia de controle\n", { tarefa_id: "T-998" }); return () => fs.rmSync(path.join(root, "fontes-t998"), { recursive: true, force: true }); } },
  { id: "C2b", nome: "raiz fontes-t242 com sidecar de ator que nao montou T-242", esperaCandidato: 1, plantar(root) {
    plantarFonte(root, "fontes-t242", "copia de controle\n", { ator: "cientifico-T231-s1" }); return () => fs.rmSync(path.join(root, "fontes-t242"), { recursive: true, force: true }); } },
  { id: "C2c", nome: "raiz fontes-t242 com script do projeto (research-meta, sem sidecar)", esperaCandidato: 1, plantar(root) {
    const f = path.join(root, "fontes-t242/scripts/excerto.js"); fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, ["// research-meta", "// id: ctrl.excerto", "// tipo_documento: evidencia.codigo", "// estado_documental: ativo", "// autoria: Guilherme Farias Lima", "// criado_em: 2026-10-12", "// atualizado_em: 2026-10-12", "\"use strict\";", ""].join("\n"), "utf8");
    return () => fs.rmSync(path.join(root, "fontes-t242"), { recursive: true, force: true }); } },
  { id: "C2d", nome: "raiz fontes-t242: copia E alvo_sha256 trocados juntos (sidecar editado depois do historico)", esperaCandidato: 1, plantar(root) {
    plantarFonte(root, "fontes-t242", "copia de controle\n");
    const novo = "copia TROCADA\n";
    fs.writeFileSync(path.join(root, "fontes-t242/c.txt"), novo, "utf8");
    const sc = sidecarTexto("fontes-t242/c.txt", novo); // mesmo id, novo alvo_sha256; historico nao foi estendido
    fs.writeFileSync(path.join(root, "fontes-t242/c.txt.meta.md"), sc, "utf8");
    return () => fs.rmSync(path.join(root, "fontes-t242"), { recursive: true, force: true }); } },
  { id: "C3a", nome: "nota datada plantada em artigos/ sem historico", esperaCandidato: 1, plantar(root) {
    const f = path.join(root, "artigos/_ctrl_t242/main.tex"); fs.mkdirSync(path.dirname(f), { recursive: true });
    fs.writeFileSync(f, "\\section{x}\n% --- nota datada T-242 / OP-909 (2026-10-12) ---\nnota\n% --- fim da nota datada T-242 ---\n", "utf8");
    return () => fs.rmSync(path.join(root, "artigos/_ctrl_t242"), { recursive: true, force: true }); } },
  { id: "C3b", nome: "historico de uma das tres notas reais removido", esperaCandidato: 1, plantar(root) {
    const f = path.join(root, "artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex.log.md"); const o = fs.readFileSync(f);
    fs.rmSync(f); return () => fs.writeFileSync(f, o); } },
  { id: "C3c", nome: "artigo real com nota editado depois do historico (digest nao bate)", esperaCandidato: 1, plantar(root) {
    const f = path.join(root, "artigos/05_riemann_geometric_constraint/en/main.tex"); const o = fs.readFileSync(f);
    fs.writeFileSync(f, Buffer.concat([o, Buffer.from("% edicao fora do historico\n")])); return () => fs.writeFileSync(f, o); } },
];

function main(root) {
  if (!root) throw new Error("uso: controles-plantados.js <raiz-da-copia>");
  root = path.resolve(root);
  if (fs.existsSync(path.join(root, ".git"))) throw new Error("recuso rodar sobre diretorio com .git: use uma copia");
  const linhas = [];
  let falhas = 0;
  for (const c of CONTROLES) {
    const desfazer = c.plantar(root);
    let atual, cand, pre;
    try {
      atual = correr(root, [process.execPath, "research/ferramentas/validar.js"]);
      cand = correr(root, [process.execPath, "research/ferramentas/guardas-superficie.js"]);
      pre = correr(root, ["npm", "run", "research:preflight", "--silent"], true);
    } finally { desfazer(); }
    const atualPassa = atual.status === 0;
    const candidatoFalha = cand.status !== 0;
    const ok = c.esperaCandidato ? (atualPassa && candidatoFalha && pre.status !== 0) : (atualPassa && cand.status === 0 && pre.status === 0);
    if (!ok) falhas += 1;
    linhas.push(`${c.id}\t${ok ? "OK" : "DIVERGE"}\tatual(validar.js)=${atual.status}\tcandidato(guardas)=${cand.status}\tpreflight(candidato)=${pre.status}\t${c.nome}`);
    if (c.esperaCandidato && cand.status !== 0) linhas.push(`    -> ${cand.saida.split("\n").slice(0, 3).join(" | ").slice(0, 400)}`);
    if (!ok) linhas.push(`    !! atual: ${atual.saida.split("\n").slice(0, 3).join(" | ").slice(0, 300)}`);
  }
  console.log(linhas.join("\n"));
  console.log(`controles: ${CONTROLES.length}, divergencias: ${falhas}`);
  return falhas === 0 ? 0 : 1;
}

if (require.main === module) process.exitCode = main(process.argv[2]);

module.exports = { CONTROLES, main };
