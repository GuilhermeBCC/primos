// research-meta
// id: research.ferramenta.rg-em-lotes.v1
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-14
// atualizado_em: 2026-09-14
"use strict";
const { spawnSync } = require("node:child_process");

// OP-612: limite conservador em unidades UTF-16, incluindo aspas e escapes do Windows.
// API para listas de ARQUIVOS, nao diretorios. Preserva a ordem explicita do chamador:
// rg --sort path nao reordena argumentos de arquivo explicitos (regressao OP-612).
function rgEmLotes(args, arquivos, { cwd, limite = 30000, executar = spawnSync } = {}) {
  const peso = (s) => 2 * String(s).length + 3;
  const fixos = [...args, "--with-filename", "--"];
  const custoFixo = peso("rg") + fixos.reduce((n, a) => n + peso(a), 0);
  if (!Number.isInteger(limite) || limite <= custoFixo || limite > 30000) throw new Error("OP-612: limite de argv invalido ou argumentos fixos excessivos");
  const lotes = [];
  let lote = [], custo = custoFixo;
  for (const arquivo of arquivos) {
    if (custoFixo + peso(arquivo) > limite) throw new Error(`OP-612: argumento individual excede limite: ${arquivo}`);
    if (custo + peso(arquivo) > limite) { lotes.push(lote); lote = []; custo = custoFixo; }
    lote.push(arquivo); custo += peso(arquivo);
  }
  if (lote.length) lotes.push(lote);
  let saida = "";
  for (const itens of lotes) {
    const r = executar("rg", [...fixos, ...itens], { cwd, encoding: "utf8", windowsHide: true, maxBuffer: 32 * 1024 * 1024 });
    if (r.error || (r.status !== 0 && r.status !== 1)) throw new Error(`rg falhou: ${r.error?.code || r.signal || r.status}: ${r.stderr || ""}`);
    saida += r.stdout || "";
  }
  // Lista vazia nao pode virar busca implicita na raiz nem leitura de stdin.
  return { saida, lotes: lotes.length };
}
module.exports = { rgEmLotes };
