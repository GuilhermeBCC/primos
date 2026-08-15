#!/usr/bin/env node
// research-meta
// id: research.ferramentas.recertificar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-14
// atualizado_em: 2026-08-14
"use strict";

// Recertificacao de procedencia apos edicao no legado.
//
// O `hash_legado` de `propriedade.md` certifica o ARQUIVO INTEIRO. Medido em 2026-08-14:
// 84 entidades declaram `obsidian/brain/REGISTRY.md` como origem legada — 83 delas na fase
// `preparada`, onde divergencia de digest e ERRO e nao aviso. Editar uma virgula na linha
// 101 derruba as 84, inclusive claims que nada tem com aquela linha.
//
// O dono decidiu manter a granularidade do arquivo e regravar as celulas a cada edicao
// (2026-08-14), em vez de trocar o hash para a linha transcrita. Esta ferramenta e o que
// torna essa decisao barata: sem ela, cada edicao no REGISTRY seria 84 celulas na mao, e
// edicao cara e edicao que nao acontece — as quatro oportunidades de REGISTRY estavam
// paradas exatamente por isso.
//
// O que ela NAO faz, de proposito: nao decide se a edicao estava certa, e nao recertifica
// entidade cuja origem nao foi tocada. Recertificar e afirmar "olhei o arquivo hoje e e
// este"; afirmar isso sobre arquivo que ninguem mexeu seria carimbo.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { parseOwnershipFile } = require("./propriedade.js");
const { appendHistory } = require("./historico.js");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const OWNERSHIP = path.join(PROJECT_ROOT, "research", "migracao", "propriedade.md");

const sha256 = (arquivo) => crypto.createHash("sha256").update(fs.readFileSync(arquivo)).digest("hex");
const rel = (abs) => path.relative(PROJECT_ROOT, abs).split(path.sep).join("/");

// Quais entidades declaram esta origem, e o que o digest delas diz hoje.
function afetadas(origemRel) {
  const alvo = String(origemRel).split(path.sep).join("/");
  const abs = path.join(PROJECT_ROOT, alvo);
  if (!fs.existsSync(abs)) throw new Error(`origem nao existe: ${alvo}`);
  const agora = sha256(abs);
  const { records } = parseOwnershipFile(OWNERSHIP);
  const linhas = records.filter((r) => String(r.origem_legada || "").split(path.sep).join("/") === alvo);
  return {
    digestAgora: agora,
    total: linhas.length,
    divergentes: linhas.filter((r) => String(r.hash_legado || "") !== agora),
    porFase: linhas.reduce((acc, r) => ({ ...acc, [r.fase]: (acc[r.fase] || 0) + 1 }), {}),
  };
}

// A reescrita e por CELULA, na linha exata, e nao por regex global: `hash_legado` e uma
// coluna, e trocar o digest em todo lugar onde ele aparece atingiria tambem entidade de
// outra origem que por acaso tenha o mesmo valor herdado.
function recertificar(origemRel, { motivo, ator, seco = false }) {
  if (!ator) throw new Error("--ator obrigatorio: recertificar e afirmar que alguem olhou");
  if (!motivo) throw new Error("--motivo obrigatorio: diga o que mudou no legado");
  const r = afetadas(origemRel);
  if (!r.total) throw new Error(`nenhuma entidade declara ${origemRel} como origem legada`);
  if (!r.divergentes.length) {
    return { ...r, regravadas: 0, mensagem: "nada a fazer: todas as entidades ja declaram o digest de hoje" };
  }
  if (seco) return { ...r, regravadas: 0, mensagem: "simulacao: nada foi escrito" };

  const linhas = fs.readFileSync(OWNERSHIP, "utf8").split(/\r?\n/);
  for (const registro of r.divergentes) {
    const i = registro.line - 1;
    const antes = linhas[i];
    if (!antes || !antes.includes(registro.hash_legado)) {
      throw new Error(`linha ${registro.line} (${registro.entidade}) nao contem o hash declarado — nada foi escrito`);
    }
    linhas[i] = antes.replace(registro.hash_legado, r.digestAgora);
  }
  fs.writeFileSync(OWNERSHIP, linhas.join("\n"), "utf8");

  appendHistory(OWNERSHIP, {
    motivo: `recertificacao de ${r.divergentes.length} entidade(s) apos edicao em ${origemRel}: ${motivo}`,
    tipo: "correcao",
    papel: ator,
    origem: `recertificar.js ${origemRel}`,
  });

  return { ...r, regravadas: r.divergentes.length };
}

function main(argv) {
  const opts = {};
  const posicional = [];
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i].startsWith("--")) opts[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
    else posicional.push(argv[i]);
  }
  const origem = posicional[0];
  if (!origem) {
    console.log("uso: recertificar.js <caminho/da/origem.md> --motivo \"<o que mudou>\" --ator <voce> [--seco]");
    console.log("  regrava hash_legado das entidades que declaram essa origem e cujo digest divergiu.");
    console.log("  --seco mostra o alcance sem escrever nada.");
    return 1;
  }
  const r = recertificar(origem, {
    motivo: opts.motivo !== "true" ? opts.motivo : null,
    ator: opts.ator !== "true" ? opts.ator : null,
    seco: opts.seco === "true",
  });
  console.log(`${origem}`);
  console.log(`  digest de hoje : ${r.digestAgora.slice(0, 16)}…`);
  console.log(`  entidades      : ${r.total} (${Object.entries(r.porFase).map(([f, n]) => `${f} ${n}`).join(", ")})`);
  console.log(`  divergentes    : ${r.divergentes.length}`);
  console.log(`  regravadas     : ${r.regravadas}`);
  if (r.mensagem) console.log(`  ${r.mensagem}`);
  return 0;
}

module.exports = { afetadas, recertificar };
if (require.main === module) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (error) { process.stderr.write(`[ERRO] ${error.message}\n`); process.exitCode = 1; }
}
