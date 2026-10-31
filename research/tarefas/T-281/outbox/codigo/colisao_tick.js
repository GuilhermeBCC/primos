// research-meta
// id: research.tarefas.T-281.codigo.colisao-tick
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-31
// atualizado_em: 2026-10-31
"use strict";
// Uso: node colisao_tick.js <revisao-critica.js> [rodadas]
// Mede (1) quantos pares de escrita imediata de mesmo tamanho dao mtimeNs e ctimeNs identicos e (2) quantas vezes o
// indice do modulo dado devolve parecer VELHO (diferente de varrerPareceresDireto) apos escrita-consulta-reescrita-consulta.
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

function parecer(sev) {
  return `---\nid: RC-X\ntipo_documento: avaliacao.revisao_critica\nalvo_entidade: T-1\nestado: aberta\nseveridade: ${sev}\nator: a\ncriado_em: 2026-10-31\natualizado_em: 2026-10-31\n---\n\n# P\n\nCorpo.\n`;
}

function main() {
  const modulo = require(path.resolve(process.argv[2]));
  const n = Number(process.argv[3] || 2000);
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "colisao-"));
  const dir = path.join(raiz, "research", "revisoes");
  fs.mkdirSync(dir, { recursive: true });
  const arq = path.join(dir, "RC-X.md");
  let paresIguais = 0, velhos = 0, colisoesDoIndice = 0;
  for (let i = 0; i < n; i++) {
    const a = i % 2 ? "maior" : "menor", b = i % 2 ? "menor" : "maior"; // mesmo tamanho, conteudo diferente
    fs.writeFileSync(arq, parecer(a));
    const s1 = fs.statSync(arq, { bigint: true });
    modulo.pareceresEm(path.join(raiz, "research"), "T-1", raiz);
    fs.writeFileSync(arq, parecer(b));
    const s2 = fs.statSync(arq, { bigint: true });
    if (s1.mtimeNs === s2.mtimeNs && s1.ctimeNs === s2.ctimeNs) paresIguais++;
    const r = JSON.stringify(modulo.pareceresEm(path.join(raiz, "research"), "T-1", raiz));
    const ref = JSON.stringify(modulo.varrerPareceresDireto(path.join(raiz, "research"), raiz).filter((p) => p.alvo === "T-1"));
    if (r !== ref) velhos++;
  }
  console.log(JSON.stringify({ modulo: process.argv[2], rodadas: n, pares_mtime_ctime_identicos: paresIguais, respostas_velhas: velhos }));
}

if (require.main === module) main();
module.exports = { main };
