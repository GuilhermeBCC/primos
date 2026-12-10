#!/usr/bin/env node
// research-meta
// id: research.ferramentas.recertificar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-14
// atualizado_em: 2026-09-11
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
//
// SEGUNDA SUPERFICIE, acrescentada em 2026-08-21. O digest do arquivo legado nao vive so em
// `propriedade.md`: cada dossie preparado grava `legado_registry_sha256` no proprio front
// matter, e `migrar.js compare-claim` — o shadow read — compara os dois. Ate hoje esta
// ferramenta regravava so o ledger, entao toda edicao no `REGISTRY` deixava 83 dossies
// declarando um digest velho.
//
// Isso passou despercebido por um motivo simples: `migrar.js` estava quebrado desde o rename
// de `obsidian/` para `legacy/` (`OP-317`), entao ninguem rodava o shadow read e ninguem via
// a divergencia. Consertado o caminho, as 83 apareceram de uma vez — todas falsas, e uma
// verdadeira embaixo delas (`C-108`, cujo `legado_evidencia_sha256` diverge por conta
// propria). Recertificar as duas superficies no mesmo ato existe para que o shadow read volte
// a significar "o dossie diverge do legado" em vez de "alguem editou o legado".

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { parseOwnershipFile } = require("./propriedade.js");
// T-328: a origem legada mora em `fontes/fontes-legadas/`; o ledger tem linhas com o nome antigo e (a partir de T-328)
// linhas com o novo, e `alvo` da CLI pode vir em qualquer das duas formas.
const { nomeCanonico, resolverCompat } = require("../../lib/legado.js");
const { appendHistory } = require("./historico.js");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const OWNERSHIP = path.join(PROJECT_ROOT, "research", "migracao", "propriedade.md");

const sha256 = (arquivo) => crypto.createHash("sha256").update(fs.readFileSync(arquivo)).digest("hex");
const rel = (abs) => path.relative(PROJECT_ROOT, abs).split(path.sep).join("/");

// Fases cujo digest esta ferramenta NAO regrava (Z-073, achado em RES-T-136 secao 3.3).
//
// Em `migrada` o `hash_legado` certifica os bytes que foram migrados, nao o arquivo de hoje.
// As 89 linhas de `fontes-legadas/brain/REGISTRY.md` dividem um digest de arquivo inteiro:
// sem esta guarda, editar o REGISTRY por causa de OUTRO claim regravaria o digest da entidade
// migrada, e o portao de `propriedade.js` passaria a conferir o arquivo contra um ledger mantido
// igual a ele por construcao. Pular deixa a divergencia onde ela e visivel — `validateOwnership`
// acusa a linha migrada — e quem decide o que fazer com ela e a tarefa, nao a recertificacao.
const FASES_NAO_RECERTIFICAVEIS = new Set(["migrada"]);

function separarPorFase(linhas) {
  const recertificaveis = [];
  const puladas = [];
  for (const r of linhas) (FASES_NAO_RECERTIFICAVEIS.has(r.fase) ? puladas : recertificaveis).push(r);
  return { recertificaveis, puladas };
}

// Quais entidades declaram esta origem, e o que o digest delas diz hoje.
function afetadas(origemRel) {
  const alvo = String(origemRel).split(path.sep).join("/");
  const abs = resolverCompat(PROJECT_ROOT, alvo).absoluto;
  if (!fs.existsSync(abs)) throw new Error(`origem nao existe: ${alvo}`);
  const agora = sha256(abs);
  const { records } = parseOwnershipFile(OWNERSHIP);
  const linhas = records.filter((r) => nomeCanonico(String(r.origem_legada || "").split(path.sep).join("/")) === nomeCanonico(alvo));
  const { recertificaveis, puladas } = separarPorFase(linhas);
  return {
    digestAgora: agora,
    total: linhas.length,
    divergentes: recertificaveis.filter((r) => String(r.hash_legado || "") !== agora),
    dossies: dossiesDivergentes(recertificaveis, agora),
    puladas: puladas.map((r) => ({ entidade: r.entidade, fase: r.fase, diverge: String(r.hash_legado || "") !== agora })),
    porFase: linhas.reduce((acc, r) => ({ ...acc, [r.fase]: (acc[r.fase] || 0) + 1 }), {}),
  };
}

// Os dossies destas entidades que ainda carimbam um digest velho do arquivo legado.
//
// Le `destino` do ledger em vez de adivinhar o caminho: entidade sem destino (fase `legado`)
// nao tem dossie, e destino declarado que nao existe em disco e problema de outra guarda — a
// de `validateOwnership`, que ja falha por isso. Aqui, ausencia so significa "nada a regravar".
function dossiesDivergentes(linhas, agora) {
  const achados = [];
  for (const registro of linhas) {
    const destino = String(registro.destino || "").replace(/`/g, "").trim();
    if (!destino) continue;
    const abs = path.join(PROJECT_ROOT, ...destino.split("/"));
    if (!fs.existsSync(abs)) continue;
    const texto = fs.readFileSync(abs, "utf8");
    const casado = texto.match(/^legado_registry_sha256:\s*([0-9a-f]{64})\s*$/m);
    if (!casado || casado[1] === agora) continue;
    achados.push({ entidade: registro.entidade, destino, abs, digestVelho: casado[1] });
  }
  return achados;
}

// A reescrita e por CELULA, na linha exata, e nao por regex global: `hash_legado` e uma
// coluna, e trocar o digest em todo lugar onde ele aparece atingiria tambem entidade de
// outra origem que por acaso tenha o mesmo valor herdado.
function recertificar(origemRel, { motivo, ator, seco = false }) {
  if (!ator) throw new Error("--ator obrigatorio: recertificar e afirmar que alguem olhou");
  if (!motivo) throw new Error("--motivo obrigatorio: diga o que mudou no legado");
  const r = afetadas(origemRel);
  if (!r.total) throw new Error(`nenhuma entidade declara ${origemRel} como origem legada`);
  if (!r.divergentes.length && !r.dossies.length) {
    return { ...r, regravadas: 0, dossies_regravados: 0, mensagem: "nada a fazer: ledger e dossies ja declaram o digest de hoje" };
  }
  if (seco) return { ...r, regravadas: 0, dossies_regravados: 0, mensagem: "simulacao: nada foi escrito" };

  if (r.divergentes.length) {
    const linhas = fs.readFileSync(OWNERSHIP, "utf8").split(/\r?\n/);
    for (const registro of r.divergentes) {
      const i = registro.line - 1;
      const antes = linhas[i];
      if (!/^[0-9a-f]{64}$/.test(registro.hash_legado) || !antes || !antes.includes(registro.hash_legado)) {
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
  }

  // Cada dossie e documento proprio sob `research/`, entao cada um paga a sua entrada de
  // historico. Sao muitas de uma vez, e e o preco de a regra de pareamento nao ter excecao
  // por volume: o `.log.md` responde POR QUE o arquivo mudou, e "o legado foi editado" e
  // exatamente a resposta que alguem vai procurar daqui a meses.
  for (const dossie of r.dossies) {
    const texto = fs.readFileSync(dossie.abs, "utf8");
    fs.writeFileSync(dossie.abs, texto.replace(dossie.digestVelho, r.digestAgora), "utf8");
    appendHistory(dossie.abs, {
      motivo: `legado_registry_sha256 carimbava digest anterior de ${origemRel}; recertificado no mesmo ato do ledger: ${motivo}`,
      tipo: "correcao",
      papel: ator,
      origem: `recertificar.js ${origemRel}`,
    });
  }

  return { ...r, regravadas: r.divergentes.length, dossies_regravados: r.dossies.length };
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
    console.log("  regrava hash_legado no ledger e legado_registry_sha256 nos dossies das entidades");
    console.log("  que declaram essa origem e cujo digest divergiu.");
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
  console.log(`  divergentes    : ${r.divergentes.length} no ledger, ${r.dossies.length} dossie(s)`);
  console.log(`  regravadas     : ${r.regravadas} no ledger, ${r.dossies_regravados} dossie(s)`);
  const divergemPuladas = r.puladas.filter((p) => p.diverge);
  console.log(`  puladas (fase) : ${r.puladas.length} em ${[...FASES_NAO_RECERTIFICAVEIS].join(", ")}, ${divergemPuladas.length} divergindo`);
  if (divergemPuladas.length) {
    console.log(`  ATENCAO: o portao vai acusar ${divergemPuladas.map((p) => p.entidade).join(", ")} — o digest certifica o migrado, nao o arquivo de hoje`);
  }
  if (r.mensagem) console.log(`  ${r.mensagem}`);
  return 0;
}

module.exports = { FASES_NAO_RECERTIFICAVEIS, afetadas, recertificar, separarPorFase };
if (require.main === module) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (error) { process.stderr.write(`[ERRO] ${error.message}\n`); process.exitCode = 1; }
}
