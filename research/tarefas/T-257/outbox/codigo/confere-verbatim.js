// research-meta
// id: research.tarefas.t-257.confere-verbatim
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// Confere que cada bloco declarado como "verbatim" em m2_ec_fast_v2.cpp e substring EXATA (bytes, LF)
// da fonte congelada, e que o diff do main contra o original e so o declarado. Saida: uma linha por teste.
// Uso: node confere-verbatim.js <raiz-bundle/arquivos> <m2_ec_fast_v2.cpp>
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

function main(argv) {
  const [raiz, alvo] = argv;
  if (!raiz || !alvo) { console.error("uso: confere-verbatim.js <raiz-arquivos> <m2_ec_fast_v2.cpp>"); return 2; }
  const ler = (p) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");
  const suc = ler(alvo);
  const fonte = (rel) => ler(path.join(raiz, rel));
  const ORIG = fonte("fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp");
  const o = ORIG.split("\n");
  const corn = fonte("research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp");
  const v2 = fonte("research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp");
  const v3 = fonte("research/tarefas/T-246/outbox/codigo/compute-ap-v3.cpp");
  const cut = (t, a, b) => { const i = t.indexOf(a); const j = b ? t.indexOf(b, i) : t.length; return t.slice(i, j).trimEnd(); };
  const testes = [
    ["original l.3-14", o.slice(2, 14).join("\n")],
    ["original l.68-95", o.slice(67, 95).join("\n")],
    ["original l.129-fim, antes das 3 substituicoes: linhas SEM a substituicao", null],
    ["cornacchia_v2 (T-235)", cut(corn, "#include <cmath>", "#ifdef CORNACCHIA_V2_SELFTEST")],
    ["compute_ap_fast_v2 (T-239)", cut(v2, "static bool ponto_em_x_v2")],
    ["compute_ap_fast_v3 (T-246)", cut(v3, "#include <cstdint>")],
  ];
  let falhas = 0;
  for (const [nome, trecho] of testes) {
    if (trecho === null) continue;
    const ok = suc.includes(trecho);
    if (!ok) falhas++;
    console.log(`${ok ? "OK   " : "FALHA"} verbatim: ${nome} (${trecho.length} chars, sha256 ${crypto.createHash("sha256").update(trecho).digest("hex").slice(0, 12)})`);
  }
  // main: cada linha do main original esta no sucessor, exceto as 3 linhas substituidas
  const mainO = o.slice(128);
  const sl = new Set(suc.split("\n"));
  const faltam = mainO.filter((l) => !sl.has(l));
  const esperadas = mainO.filter((l) => l.includes("const i64 MAX_P=1000000000LL") || l.includes("int ap=compute_ap_fast(p);"));
  const so_decl = faltam.length === esperadas.length && faltam.every((l) => esperadas.includes(l));
  if (!so_decl) falhas++;
  console.log(`${so_decl ? "OK   " : "FALHA"} main: ${mainO.length} linhas originais; ausentes no sucessor = ${faltam.length} (esperado 3: MAX_P e as 2 chamadas)`);
  console.log(`falhas=${falhas}`);
  return falhas ? 1 : 0;
}

if (require.main === module) process.exit(main(process.argv.slice(2)));
module.exports = { main };
