// research-meta
// id: research.tarefas.t307.medir-chamadores-sem-papel
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-27
// atualizado_em: 2026-11-27
"use strict";

// Lista, nas raizes dadas, cada chamada de `encerrarOportunidade(` e diz se a MESMA linha passa
// `papel`. Medida do item (2) da devolucao: quem chama sem `--papel` hoje. Chamada que se
// estende por mais de uma linha seria contada como "sem papel": o relatorio imprime o texto da
// linha para o leitor conferir. Motor: node (fs + RegExp); sem rede.
// Uso: node medir-chamadores-sem-papel.js <raiz-do-repo> [subpasta ...]
const fs = require("node:fs");
const path = require("node:path");

function arquivosJs(dir, saida = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== "node_modules" && e.name !== ".git" && e.name !== "tarefas") arquivosJs(p, saida); }
    else if (e.name.endsWith(".js")) saida.push(p);
  }
  return saida;
}

function medir(repo, subpastas = ["research/ferramentas", "research/testes", "test"]) {
  const chamadas = [];
  let arquivos = 0;
  for (const sub of subpastas) {
    const dir = path.join(repo, sub);
    if (!fs.existsSync(dir)) continue;
    for (const arq of arquivosJs(dir)) {
      arquivos += 1;
      fs.readFileSync(arq, "utf8").split("\n").forEach((linha, i) => {
        if (!/encerrarOportunidade\(/.test(linha) || /^\s*function\s/.test(linha) || /^\s*\/\//.test(linha)) return;
        if (/require\(/.test(linha)) return;
        chamadas.push({ arquivo: path.relative(repo, arq).split(path.sep).join("/"), linha: i + 1, com_papel: /papel/.test(linha), texto: linha.trim().slice(0, 140) });
      });
    }
  }
  return { repo, arquivos_varridos: arquivos, chamadas, sem_papel: chamadas.filter((c) => !c.com_papel).length };
}

function main(argv = process.argv.slice(2)) {
  console.log(JSON.stringify(medir(path.resolve(argv[0] || "."), argv.length > 1 ? argv.slice(1) : undefined), null, 1));
}

module.exports = { medir, main };

if (require.main === module) main();
