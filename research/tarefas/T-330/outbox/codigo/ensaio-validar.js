#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-330.ensaio-validar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-12-10
// atualizado_em: 2026-12-10
"use strict";
// T-330, braco (5) do criterio de morte: o campo `verificacao_formal` proposto para o dossie C-109 e aceito pela
// conferencia de `research/ferramentas/validar.js` e um `.lean` alterado depois de `lean/verificacao.json` e recusado.
// O ensaio roda em RAIZ TEMPORARIA (copia descartavel): nada da arvore real e escrito. Entradas:
//   --repo      raiz do repositorio (de onde vem validar.js e o dossie C-109 real, so leitura)
//   --lean      copia de lean/ ja verificada (registro.json e verificacao.json gerados por lean:verificar, mais Primos/)
//   --patch     dossie-patch.md desta entrega (blocos 1 e 2)
// Saida: JSON com um caso por linha (nome, ok, motivos) em stdout; exit 0 so se todos os casos deram o veredito esperado.

const crypto = require("node:crypto");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

function parseArgs(argv) {
  const flags = {};
  for (let i = 0; i < argv.length; i += 2) {
    if (!argv[i].startsWith("--") || argv[i + 1] === undefined) throw new Error("uso: --repo R --lean L --patch P");
    flags[argv[i].slice(2)] = argv[i + 1];
  }
  for (const k of ["repo", "lean", "patch"]) if (!flags[k]) throw new Error(`falta --${k}`);
  return flags;
}

// Oraculo independente de digestoLean de validar.js: sha256 do texto ja em LF.
function sha256Lf(arquivo) {
  return crypto.createHash("sha256").update(fs.readFileSync(arquivo, "utf8").replace(/\r\n/g, "\n"), "utf8").digest("hex");
}

function copiarDir(origem, destino) {
  fs.mkdirSync(destino, { recursive: true });
  for (const e of fs.readdirSync(origem, { withFileTypes: true })) {
    if (e.name === ".lake") continue;
    const o = path.join(origem, e.name), d = path.join(destino, e.name);
    if (e.isDirectory()) copiarDir(o, d); else fs.copyFileSync(o, d);
  }
}

function blocosDoPatch(texto) {
  const yaml = /```yaml\n([\s\S]*?)```/.exec(texto);
  const md = /```markdown\n([\s\S]*?)```/.exec(texto);
  if (!yaml || !md) throw new Error("dossie-patch.md sem os blocos yaml e markdown");
  return { yaml: yaml[1].replace(/\n+$/, ""), markdown: md[1].replace(/\n+$/, "") };
}

function aplicarPatch(dossie, patch) {
  const lf = dossie.replace(/\r\n/g, "\n");
  const fim = lf.indexOf("\n---\n", 4);
  if (!lf.startsWith("---\n") || fim < 0) throw new Error("dossie sem front matter");
  let saida = `${lf.slice(0, fim)}\n${patch.yaml}${lf.slice(fim)}`;
  const marca = "\n## Proveniência e reprodução";
  const k = saida.indexOf(marca);
  if (k < 0) throw new Error("dossie sem a secao 'Proveniência e reprodução' (ponto de insercao do bloco)");
  saida = `${saida.slice(0, k)}\n${patch.markdown}\n${saida.slice(k)}`;
  return saida;
}

function ensaio({ repo, lean, patch }) {
  const validar = require(path.join(path.resolve(repo), "research", "ferramentas", "validar.js"));
  const { conferirVerificacaoFormal, validateResearch, digestoLean } = validar;
  const blocos = blocosDoPatch(fs.readFileSync(patch, "utf8"));
  const dossieReal = fs.readFileSync(path.join(repo, "research", "evidencias", "brain", "C-109", "evidencia.md"), "utf8");
  const dossiePatchado = aplicarPatch(dossieReal, blocos);
  const campo = { teorema: "Primos.Claims.C109.parseval_variancia_dossie", modulo: "Primos.Claims.C109" };
  const casos = [];

  function montar(mutar) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), "t330-vf-"));
    copiarDir(lean, path.join(root, "lean"));
    const dir = path.join(root, "research", "evidencias", "brain", "C-109");
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "evidencia.md"), dossiePatchado, "utf8");
    const estado = { root, dir, dossie: dossiePatchado };
    if (mutar) mutar(estado);
    fs.writeFileSync(path.join(dir, "evidencia.md"), estado.dossie, "utf8");
    return estado;
  }
  const lerJson = (root, nome) => JSON.parse(fs.readFileSync(path.join(root, "lean", nome), "utf8"));
  const gravarJson = (root, nome, dado) => fs.writeFileSync(path.join(root, "lean", nome), `${JSON.stringify(dado, null, 2)}\n`, "utf8");
  const leanDoModulo = (root) => path.join(root, "lean", "Primos", "Claims", "C109.lean");

  function registrar(nome, esperado, estado, campoUsado = campo) {
    const r = conferirVerificacaoFormal(campoUsado, "C-109", estado.root);
    // a mesma conferencia pelo caminho do preflight (validateResearch), filtrando as issues deste dossie
    let viaValidate = null;
    try {
      viaValidate = validateResearch(estado.root).issues.filter((i) => i.includes("C-109/evidencia") && i.includes("verificacao_formal"));
    } catch (e) { viaValidate = [`validateResearch lancou: ${e.message}`]; }
    casos.push({ caso: nome, esperado, ok: r.ok, motivos: r.motivos, issues_validateResearch: viaValidate, veredito: (r.ok === (esperado === "aceita")) && ((viaValidate.length === 0) === (esperado === "aceita")) ? "CONFERE" : "DIVERGE" });
  }

  // controle de instrumento: o digesto de validar.js bate com o oraculo independente
  const base = montar();
  const ver = lerJson(base.root, "verificacao.json");
  const entrada = ver.teoremas.find((t) => t.teorema === campo.teorema);
  casos.push({ caso: "controle: digestoLean de validar.js == sha256 LF independente == sha256_lean gravado", esperado: "igual", ok: entrada && digestoLean(leanDoModulo(base.root)) === sha256Lf(leanDoModulo(base.root)) && sha256Lf(leanDoModulo(base.root)) === entrada.sha256_lean, motivos: [], issues_validateResearch: [], veredito: "" });
  casos[0].veredito = casos[0].ok ? "CONFERE" : "DIVERGE";

  registrar("A positiva: dossie C-109 com o campo, registro, verificacao.json e .lean coerentes", "aceita", base);
  registrar("B .lean alterado (um comentario acrescentado) depois de verificacao.json", "recusa", montar((s) => { fs.appendFileSync(leanDoModulo(s.root), "\n-- alterado depois da verificacao\n"); }));
  registrar("C verificacao.json com ok:false para o teorema", "recusa", montar((s) => { const v = lerJson(s.root, "verificacao.json"); v.teoremas.find((t) => t.teorema === campo.teorema).ok = false; gravarJson(s.root, "verificacao.json", v); }));
  registrar("D sorryAx na lista de axiomas", "recusa", montar((s) => { const v = lerJson(s.root, "verificacao.json"); v.teoremas.find((t) => t.teorema === campo.teorema).axiomas.push("sorryAx"); gravarJson(s.root, "verificacao.json", v); }));
  registrar("E registro liga o teorema a outro claim (C-110)", "recusa", montar((s) => { const r = lerJson(s.root, "registro.json"); r.teoremas.find((t) => t.teorema === campo.teorema).claim = "C-110"; gravarJson(s.root, "registro.json", r); }));
  registrar("F teorema ausente de lean/registro.json", "recusa", montar((s) => { const r = lerJson(s.root, "registro.json"); r.teoremas = r.teoremas.filter((t) => t.teorema !== campo.teorema); gravarJson(s.root, "registro.json", r); }));
  // G e H trocam o NOME do teorema no proprio dossie, para as duas rotas (funcao e validateResearch) verem o mesmo campo
  const trocar = (nome) => (s) => { s.dossie = s.dossie.replace(campo.teorema, nome); };
  const g = { teorema: "Primos.Claims.C109.parseval_variancia", modulo: campo.modulo };
  registrar("G campo aponta o teorema geral (parseval_variancia), tambem registrado: aceita", "aceita", montar(trocar(g.teorema)), g);
  const h = { teorema: "Primos.Claims.C109.nao_existe", modulo: campo.modulo };
  registrar("H campo aponta teorema inexistente", "recusa", montar(trocar(h.teorema)), h);
  // controle de no-op: dossie sem o campo nao e conferido
  const semCampo = montar((s) => { s.dossie = dossieReal; });
  const issuesSemCampo = validateResearch(semCampo.root).issues.filter((i) => i.includes("C-109/evidencia") && i.includes("verificacao_formal"));
  casos.push({ caso: "I controle: dossie original (sem o campo) nao gera issue de verificacao_formal", esperado: "aceita", ok: issuesSemCampo.length === 0, motivos: [], issues_validateResearch: issuesSemCampo, veredito: issuesSemCampo.length === 0 ? "CONFERE" : "DIVERGE" });

  // ruido honesto: outras issues da raiz temporaria (nao sao de verificacao_formal) para o leitor nao achar que a raiz e limpa
  const todas = validateResearch(base.root).issues.filter((i) => i.includes("C-109/evidencia"));
  return { casos, issues_do_dossie_na_raiz_temporaria: todas, todas_conferem: casos.every((c) => c.veredito === "CONFERE") };
}

module.exports = { ensaio, aplicarPatch, blocosDoPatch, sha256Lf };

if (require.main === module) {
  try {
    const r = ensaio(parseArgs(process.argv.slice(2)));
    process.stdout.write(`${JSON.stringify(r, null, 2)}\n`);
    process.exitCode = r.todas_conferem ? 0 : 1;
  } catch (error) {
    process.stderr.write(`${error.stack || error.message}\n`);
    process.exitCode = 2;
  }
}
