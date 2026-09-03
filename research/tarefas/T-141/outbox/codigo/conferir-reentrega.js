#!/usr/bin/env node
// T-141 — confere, por medicao, as afirmacoes NOVAS da reentrega de 2026-09-03.
//
// Existe porque a reentrega acrescentou numeros ao resultado.md (a tabela da secao 4.4,
// a recontagem da secao 1.0.1 e a igualdade byte a byte dos dois artefatos de dados) e
// a secao 6 do papel exige que todo numero cite o programa que o produziu. Publicar
// esses numeros como `node -e` colado na prosa seria pior: a primeira tentativa de
// publicar um one-liner com continuacao de linha PASSOU pelo shell e chegou ao node com
// a barra invertida dentro do JS, quebrando com "Expected unicode escape" — exatamente a
// classe de defeito que a secao 0.2 do papel manda evitar publicando a serializacao
// efetiva. Um script nomeado nao tem esse problema.
//
// Le SOMENTE bundle/arquivos/ e a propria outbox. Nao roda git, nao abre o repositorio.
// Uso: node research/tarefas/T-141/outbox/codigo/conferir-reentrega.js [--json]
// exit=0 se TODAS as conferencias passarem; exit=1 se qualquer uma falhar.

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const AQUI = __dirname;
const OUTBOX = path.resolve(AQUI, "..");
const TAREFA = path.resolve(OUTBOX, "..");
const BUNDLE = path.join(TAREFA, "bundle", "arquivos");
const INV_PAI = path.join(BUNDLE, "research/tarefas/T-141/fontes/arvore-329f324e-pai.txt");

const medidor = require(path.join(AQUI, "medir-artefatos-citados.js"));

// `sha256` sobre bytes normalizados para LF (politica `* text=auto eol=lf` de
// `.gitattributes`), que e a convencao da secao 6 do papel e a que confere com um
// checkout limpo.
function shaLF(buf) {
  const lf = Buffer.from(buf.toString("utf8").replace(/\r\n/g, "\n"), "utf8");
  return { sha256: crypto.createHash("sha256").update(lf).digest("hex"), bytes: lf.length };
}

const PA = "legacy/brain/propostas_arquivadas/";

function conferir() {
  const saida = medidor.medir();
  const checks = [];
  const add = (id, o_que, esperado, obtido) =>
    checks.push({ id, o_que, esperado, obtido, ok: JSON.stringify(esperado) === JSON.stringify(obtido) });

  // ---- (1) secao 1.0.1: o inventario congelado do pai entrega 4884 caminhos e 3695 sob legacy/.
  // A tabela `Contagens` do proprio inventario (linha 42) diz 3693: ela perde os 2 caminhos que
  // o git entrega entre aspas por terem `cao` acentuado no basename. Defeito de FONTE, OP-575.
  const inv = medidor.lerInventario(INV_PAI);
  const caminhos = [...inv.caminhos];
  const sobLegacy = caminhos.filter((c) => c.startsWith("legacy/"));
  add("1.0.1-total", "caminhos no inventario do pai", 4884, inv.caminhos.size);
  add("1.0.1-legacy", "caminhos sob legacy/ no inventario do pai", 3695, sobLegacy.length);
  const comAspa = caminhos.filter((c) => c.includes('"'));
  add("1.0.1-aspas", "caminhos que o git entregou entre aspas", 2, comAspa.length);

  // ---- (2) secao 4.4: o inventario e --name-only, logo NAO carrega conteudo. Sem isso a
  // afirmacao de bytes divergentes nao era mensuravel de dentro do bundle.
  const txtInv = fs.readFileSync(INV_PAI, "utf8");
  const hex = [...new Set(txtInv.match(/\b[0-9a-f]{40,64}\b/g) || [])];
  add("4.4-sem-digest", "ocorrencias de sha256|md5|blob|size no inventario do pai", 0,
    (txtInv.match(/sha256|md5|\bblob\b|\bsize\b/gi) || []).length);
  add("4.4-hex", "sequencias hex de 40-64 chars (devem ser so os 2 SHAs de commit do cabecalho)", 2, hex.length);

  // ---- (3) secao 4.4: a explicacao rival (arquivar e copiar) medida sobre os 20 ambiguos.
  const ambiguos = saida.artefatos.filter((a) => a.codigo && !a.hoje && a.pai && a.pai.em.length > 1);
  const classe = (a) => {
    const dentro = a.pai.em.filter((c) => c.startsWith(PA)).length;
    const fora = a.pai.em.length - dentro;
    if (dentro === 1 && fora >= 1) return "um_dentro_resto_fora";
    if (fora === 0) return "todos_dentro";
    if (dentro === 0) return "nenhum_dentro";
    return "outro";
  };
  const dist = ambiguos.reduce((m, a) => ((m[classe(a)] = (m[classe(a)] || 0) + 1), m), {});
  const semNenhum = ambiguos.filter((a) => classe(a) === "nenhum_dentro").map((a) => a.token).sort();
  add("4.4-ambiguos", "tokens de codigo recuperaveis com >1 candidato no pai", 20, ambiguos.length);
  add("4.4-18", "...com exatamente 1 candidato sob propostas_arquivadas/ e o resto fora", 18, dist.um_dentro_resto_fora || 0);
  add("4.4-2", "...sem NENHUM candidato sob propostas_arquivadas/", 2, dist.nenhum_dentro || 0);
  add("4.4-0", "...com TODOS os candidatos sob propostas_arquivadas/", 0, dist.todos_dentro || 0);
  add("4.4-quais-2", "quais sao os 2", ["deep_generic.js", "np_cm_transition.cpp"], semNenhum);

  // ---- (4) secao 1.1: --json e --tsv reproduzem os arquivos publicados byte a byte.
  const jsonGerado = Buffer.from(JSON.stringify(saida, null, 2) + "\n", "utf8");
  const tsvGerado = Buffer.from(medidor.tabelaTsv(saida), "utf8");
  const jsonDisco = fs.readFileSync(path.join(OUTBOX, "tabelas/medicao-artefatos.json"));
  const tsvDisco = fs.readFileSync(path.join(OUTBOX, "tabelas/artefatos-citados.tsv"));
  add("1.1-json", "sha256 LF de medicao-artefatos.json (gerado == publicado)",
    "0b5c81a75196e0774030cf9de7aa41c76beb1cfdb855556b9cdcf8dc3764c845",
    shaLF(jsonGerado).sha256);
  add("1.1-json-disco", "sha256 LF do .json em disco", shaLF(jsonGerado).sha256, shaLF(jsonDisco).sha256);
  add("1.1-tsv", "sha256 LF de artefatos-citados.tsv (gerado == publicado)",
    "abfaa7f1911910a19a64b26eada56a7549849819f9441fb20bf4f55cd234aa5a",
    shaLF(tsvGerado).sha256);
  add("1.1-tsv-disco", "sha256 LF do .tsv em disco", shaLF(tsvGerado).sha256, shaLF(tsvDisco).sha256);

  // ---- (5) D1: main() sem flag nao aborta mais. A chave existe com o nome que main() le.
  add("D1-chave", "medir() expoe a chave que main() desestrutura", true,
    Object.prototype.hasOwnProperty.call(saida, "anomalias_de_parsing"));
  add("D1-anomalias", "anomalias de parsing (as 3 linhas da secao 4.1)", 3, saida.anomalias_de_parsing.length);

  return { checks, falhas: checks.filter((c) => !c.ok).length };
}

function main(argv = process.argv.slice(2)) {
  const r = conferir();
  if (argv.includes("--json")) {
    process.stdout.write(JSON.stringify(r, null, 2) + "\n");
  } else {
    for (const c of r.checks) {
      console.log(
        (c.ok ? "OK      " : "FALHOU  ") + c.id.padEnd(16) + c.o_que +
        "\n           esperado=" + JSON.stringify(c.esperado) + "  obtido=" + JSON.stringify(c.obtido)
      );
    }
    console.log("\n" + (r.checks.length - r.falhas) + " de " + r.checks.length + " conferencias passaram.");
  }
  if (r.falhas > 0) process.exitCode = 1;
  return r;
}

if (require.main === module) main();

module.exports = { conferir, main, shaLF };
