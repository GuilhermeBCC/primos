// research-meta
// id: research.tarefas.T-199.codigo.gerar-propriedade-instalavel
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-25
// atualizado_em: 2026-09-25
//
// T-199: gera, a partir da copia congelada de T-186 (propriedade-corrigido.js, sha256 LF
// 9459d71e...), o arquivo que se instala em research/ferramentas/propriedade.js: a linha `id:`
// volta a `research.ferramentas.propriedade` e o comentario de instalacao de tres linhas sai.
// Nada mais muda (o bloco require.main de T-186 fica, como o objetivo literal da tarefa pede).
// O instalavel nao fica na outbox porque carregaria o mesmo `id` do arquivo vivo.
// Uso (de research/tarefas/T-199): node outbox/codigo/gerar-propriedade-instalavel.js <saida.js>
"use strict";
const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const CONGELADO = path.resolve(__dirname, "..", "..", "bundle", "arquivos", "research", "tarefas", "T-186", "outbox", "codigo", "propriedade-corrigido.js");
const ID_T186 = "// id: research.tarefas.T-186.codigo.propriedade-corrigido\n";
const ID_VIVO = "// id: research.ferramentas.propriedade\n";
const COMENTARIO = [
  "// T-186: copia de research/ferramentas/propriedade.js com a exigencia das duas colunas em toda\n",
  "// fase. Ao instalar, a linha `id:` volta a ser `research.ferramentas.propriedade` e este\n",
  "// comentario de tres linhas sai; o resto do arquivo e o que se instala.\n",
].join("");

function trocarUmaVez(texto, de, para) {
  const n = texto.split(de).length - 1;
  if (n !== 1) throw new Error(`esperada exatamente 1 ocorrencia, achadas ${n}: ${JSON.stringify(de.slice(0, 60))}`);
  return texto.replace(de, para);
}

function gerarInstalavel(texto) {
  const lf = texto.replace(/\r\n/g, "\n");
  return trocarUmaVez(trocarUmaVez(lf, ID_T186, ID_VIVO), COMENTARIO, "");
}

function sha256(texto) { return crypto.createHash("sha256").update(texto).digest("hex"); }

module.exports = { gerarInstalavel, sha256, CONGELADO };

if (require.main === module) {
  const saida = process.argv[2];
  if (!saida) { console.error("uso: <saida.js>"); process.exit(2); }
  const entrada = fs.readFileSync(CONGELADO, "utf8");
  const out = gerarInstalavel(entrada);
  fs.writeFileSync(saida, out, "utf8");
  console.log(JSON.stringify({ entrada_sha256_lf: sha256(entrada.replace(/\r\n/g, "\n")), saida, saida_sha256_lf: sha256(out) }, null, 2));
}
