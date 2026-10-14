// research-meta
// id: research.tarefas.t-261.gera-logd-v2
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// Monta outbox/codigo/m2_ec_logdetrend_v2.cpp a partir das FONTES CONGELADAS do bundle de T-261, por
// copia de trechos verbatim (modelo: T-257/outbox/codigo/gera-sucessor.js). Nenhum byte de codigo
// digitado a mao, exceto o cabecalho de comentario e as substituicoes em main, com contagem exata.
// Conferencias que abortam: (a) cada bloco inserido (cornacchia_v2, v2, v3, desempate) e substring
// exata do m2_ec_fast_v2.cpp de T-257 (bytes ja integrados); (b) contagens de cada ancora; (c) o
// trecho do logdetrend original mantido (includes..modinv, eisenstein_bf..D, lsq_fit..fim) aparece
// intacto no resultado, e main so difere nas substituicoes declaradas.
// Uso: node gera-logd-v2.js <raiz-bundle/arquivos> <saida.cpp>
"use strict";
const fs = require("fs");
const path = require("path");

function main(argv) {
  const [raiz, saida] = argv;
  if (!raiz || !saida) { console.error("uso: gera-logd-v2.js <raiz-arquivos> <saida.cpp>"); return 2; }
  const ler = (rel) => fs.readFileSync(path.join(raiz, rel), "utf8").replace(/\r\n/g, "\n");
  const LOGD = ler("research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp");
  const corn = ler("research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp");
  const v2 = ler("research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp");
  const v3 = ler("research/tarefas/T-246/outbox/codigo/compute-ap-v3.cpp");
  const FAST = ler("research/tarefas/T-257/outbox/codigo/m2_ec_fast_v2.cpp");

  const conta = (t, s) => t.split(s).length - 1;
  const unico = (t, s) => { const n = conta(t, s); if (n !== 1) throw new Error(`ancora esperada 1x, achei ${n}x: ${s}`); return t.indexOf(s); };
  const cut = (txt, de, ate) => {
    const i = unico(txt, de);
    const j = ate ? txt.indexOf(ate, i) : txt.length;
    if (j < 0) throw new Error("marcador final ausente: " + ate);
    return txt.slice(i, j);
  };

  // blocos verbatim das fontes (mesmos cortes de T-257/gera-sucessor.js)
  const blocoCorn = cut(corn, "#include <cmath>", "#ifdef CORNACCHIA_V2_SELFTEST").trimEnd();
  const blocoV2 = cut(v2, "static bool ponto_em_x_v2").trimEnd();
  const blocoV3 = cut(v3, "#include <cstdint>").trimEnd();
  // funcao de desempate: exatamente como em m2_ec_fast_v2.cpp (T-257)
  const blocoSuc = cut(FAST, "static int g_sucessor_v3_usos", "#ifndef MAXP_VAL").trimEnd();
  for (const [nome, b] of [["cornacchia_v2", blocoCorn], ["v2", blocoV2], ["v3", blocoV3], ["sucessor", blocoSuc]]) {
    if (conta(FAST, b) !== 1) throw new Error(`bloco ${nome} nao e substring unica de m2_ec_fast_v2.cpp de T-257`);
  }

  // logdetrend original: tres fatias a manter e duas a trocar
  const iCornComent = unico(LOGD, "// Cornacchia: p = s");          // inicio do comentario + cornacchia original
  const iEis = unico(LOGD, "bool eisenstein_bf(i64 p,int&s,int&t){");  // fim da cornacchia original
  const iAp = unico(LOGD, "int compute_ap_fast(i64 p){");               // inicio de compute_ap_fast original
  const iLsq = unico(LOGD, "// Least-squares fit");                     // fim de compute_ap_fast original
  if (!(iCornComent < iEis && iEis < iAp && iAp < iLsq)) throw new Error("ordem das ancoras inesperada");
  const fatia1 = LOGD.slice(0, iCornComent);                 // cabecalho, includes, using, mulmod/powmod/modinv
  const fatia2 = LOGD.slice(iEis, iAp);                      // eisenstein_bf, Pt, padd, smul, D
  const fatia3 = LOGD.slice(iLsq);                           // lsq_fit .. main .. fim
  const origCorn = LOGD.slice(iCornComent, iEis);
  const origAp = LOGD.slice(iAp, iLsq);
  if (conta(origCorn, "bool cornacchia(i64 p, int &s_out, int &t_out)") !== 1) throw new Error("cornacchia original nao identificada");
  if (conta(origAp, "return 0;\n}") < 1) throw new Error("compute_ap_fast original nao identificada");

  const subst = (txt, de, para, n) => {
    const c = conta(txt, de);
    if (c !== n) throw new Error(`esperava ${n} ocorrencias de ${de}, achei ${c}`);
    return txt.split(de).join(para);
  };
  let fatia3n = fatia3;
  fatia3n = subst(fatia3n, "const i64 MAX_P=1000000000LL;", "const i64 MAX_P=MAXP_VAL;", 1);
  fatia3n = subst(fatia3n, "int ap=compute_ap_fast(p);", "int ap=compute_ap_fast_sucessor(p);", 2);
  // as demais referencias a compute_ap_fast em main tem de ter sumido
  if (conta(fatia3n, "compute_ap_fast(") !== 0) throw new Error("sobrou chamada a compute_ap_fast em main");

  const cab = `// research-meta
// id: research.tarefas.t-261.m2-ec-logdetrend-v2
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// Sucessor COMPLETO de \`m2_ec_logdetrend.cpp\` (copia recuperada por T-211 do blob git, sha256 LF
// bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a), entregue por T-261 como proposta de T-257.
// A fonte NAO e editada; este arquivo e novo e autocontido. Mesmo conserto de
// \`research/evidencias/m2_ec_fast_v2.cpp\` (T-257, OP-899), aplicado ao outro produtor afetado (T-239 §6).
//
// O QUE MUDA em relacao ao logdetrend (so isto; o resto e copia verbatim, gerada por
// outbox/codigo/gera-logd-v2.js a partir das fontes congeladas do bundle):
//   1. \`cornacchia\` -> \`cornacchia_v2\` (T-235, OP-893), verbatim.
//   2. \`compute_ap_fast\` -> \`compute_ap_fast_v2\` (T-239), verbatim: guarda corrigida (so o candidato
//      duplicado e pulado; o original nunca testava -c[0]); devolve 0 quando restam 2+ candidatos.
//   3. DESEMPATE \`compute_ap_fast_v3\` (T-246), verbatim, em \`compute_ap_fast_sucessor\` (identica a de
//      m2_ec_fast_v2.cpp): so quando v2 devolve 0 com 2+ sobreviventes, e o valor de v3 so e aceito se
//      estiver entre os sobreviventes de v2; senao 0. -DT257_SEM_V3 desliga o desempate (v2 puro).
//   4. main: \`MAX_P\` vem de \`-DMAXP_VAL=<n>LL\` (padrao 10^9, como o original) e as duas chamadas
//      \`compute_ap_fast(p)\` viram \`compute_ap_fast_sucessor(p)\`. Nenhuma outra linha de main muda.
//
// Compilar: g++ -O3 -march=native -ffp-contract=off -std=c++17 -o m2log_v2 m2_ec_logdetrend_v2.cpp -lm
// (T-245/T-257/T-261 usaram -ffp-contract=off; -DMAXP_VAL=100000000LL para 10^8).
// Dominio de a_p: p primo, p < 2^31. Devolve 0 em p=2 mod 3, p<5, p=7 (singular) e em abstencao.
// Evidencia (forca bruta ate 4e5, mu_linear a 10^8 contra o v2 de T-245): research/tarefas/T-261/outbox/resultado.md.
`;
  const MAXP = `#ifndef MAXP_VAL
#define MAXP_VAL 1000000000LL
#endif
`;
  const partes = [
    cab,
    "// ---- logdetrend original: cabecalho de comentario, includes, using, mulmod, powmod, modinv ----",
    fatia1.trimEnd(),
    "",
    "// ---- cornacchia_v2 (T-235, verbatim do corpo, sem o selftest) ----",
    blocoCorn,
    "",
    "// ---- logdetrend original: eisenstein_bf, Pt, padd, smul, D ----",
    fatia2.trimEnd(),
    "",
    "// ---- compute_ap_fast_v2 (T-239, verbatim) ----",
    blocoV2,
    "",
    "// ---- compute_ap_fast_v3 (T-246, verbatim) ----",
    blocoV3,
    "",
    "// ---- T-257: funcao do sucessor = v2, com desempate v3 restrito aos sobreviventes de v2 (identica a m2_ec_fast_v2.cpp) ----",
    blocoSuc,
    "",
    MAXP,
    "// ---- logdetrend original: lsq_fit..fim (main), com as substituicoes declaradas no cabecalho ----",
    fatia3n,
  ];
  const out = partes.join("\n") + (partes[partes.length - 1].endsWith("\n") ? "" : "\n");
  // as fatias mantidas aparecem intactas
  for (const [n, f] of [["fatia1", fatia1.trimEnd()], ["fatia2", fatia2.trimEnd()]]) if (conta(out, f) !== 1) throw new Error(n + " nao aparece intacta");
  fs.writeFileSync(saida, out);
  console.log("escrito", saida, "bytes", Buffer.byteLength(out));
  console.log("removidos do original: cornacchia", origCorn.length, "chars; compute_ap_fast", origAp.length, "chars");
  return 0;
}

if (require.main === module) process.exit(main(process.argv.slice(2)));
module.exports = { main };
