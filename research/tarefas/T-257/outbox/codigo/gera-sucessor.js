// research-meta
// id: research.tarefas.t-257.gera-sucessor
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// Monta outbox/codigo/m2_ec_fast_v2.cpp a partir das FONTES CONGELADAS do bundle, por copia de
// trechos verbatim (nenhum byte de codigo digitado a mao, exceto o cabecalho, o laco de desempate e
// as tres substituicoes em main, todas com contagem exata conferida).
// Uso: node gera-sucessor.js <raiz-do-bundle/arquivos> <saida.cpp>
"use strict";
const fs = require("fs");
const path = require("path");

function main(argv) {
  const [raiz, saida] = argv;
  if (!raiz || !saida) { console.error("uso: gera-sucessor.js <raiz-arquivos> <saida.cpp>"); return 2; }
  const ler = (rel) => fs.readFileSync(path.join(raiz, rel), "utf8").replace(/\r\n/g, "\n");
  const ORIG = "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp";
  const orig = ler(ORIG).split("\n");
  const linhas = (a, b) => orig.slice(a - 1, b).join("\n");  // 1-indexado, inclusivo
  const corn = ler("research/tarefas/T-235/outbox/codigo/cornacchia-sucessor.cpp");
  const v2 = ler("research/tarefas/T-239/outbox/codigo/compute-ap-sucessor.cpp");
  const v3 = ler("research/tarefas/T-246/outbox/codigo/compute-ap-v3.cpp");

  const cut = (txt, de, ate) => {
    const i = txt.indexOf(de);
    if (i < 0) throw new Error("marcador inicial ausente: " + de);
    const j = ate ? txt.indexOf(ate, i) : txt.length;
    if (j < 0) throw new Error("marcador final ausente: " + ate);
    return txt.slice(i, j);
  };
  const blocoCorn = cut(corn, "#include <cmath>", "#ifdef CORNACCHIA_V2_SELFTEST");
  const blocoV2 = cut(v2, "static bool ponto_em_x_v2");
  const blocoV3 = cut(v3, "#include <cstdint>");

  // main original: linha 129 ate o fim; tres substituicoes com contagem exata.
  let mainOrig = orig.slice(128).join("\n");
  const subst = (txt, de, para, n) => {
    const c = txt.split(de).length - 1;
    if (c !== n) throw new Error(`esperava ${n} ocorrencias de ${de}, achei ${c}`);
    return txt.split(de).join(para);
  };
  mainOrig = subst(mainOrig, "const i64 MAX_P=1000000000LL; // 10⁹",
    "const i64 MAX_P=MAXP_VAL; // padrao 10^9 (original); T-257: configuravel por -DMAXP_VAL", 1);
  mainOrig = subst(mainOrig, "int ap=compute_ap_fast(p);", "int ap=compute_ap_fast_sucessor(p);", 2);

  const cab = `// research-meta
// id: research.tarefas.t-257.m2-ec-fast-v2
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-14
// atualizado_em: 2026-10-14
//
// Sucessor COMPLETO de \`fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp\`
// (sha256 4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e), entregue por T-257 para
// resolver \`OP-899\`. A fonte legada NAO e editada; este arquivo e novo e autocontido.
//
// O QUE MUDA em relacao ao original (so isto; o resto e copia verbatim, gerada por
// outbox/codigo/gera-sucessor.js a partir das fontes congeladas do bundle):
//   1. \`cornacchia\` (l.16-66 do original) -> \`cornacchia_v2\` (T-235, OP-893), verbatim.
//   2. \`compute_ap_fast\` (l.96-127) -> \`compute_ap_fast_v2\` (T-239), verbatim: guarda corrigida
//      (so o candidato duplicado e pulado; o original nunca testava -c[0]), cornacchia_v2 e
//      desambiguacao por pontos sucessivos; devolve 0 quando restam 2 ou mais candidatos.
//   3. DESEMPATE por \`compute_ap_fast_v3\` (T-246), verbatim, em \`compute_ap_fast_sucessor\`: so quando
//      v2 devolve 0 com 2 ou mais sobreviventes, e o valor de v3 so e aceito se estiver entre os
//      sobreviventes de v2; senao 0. Resolve p=13 e p=181 (os unicos zeros de v2 em p=1 mod 3, p<=10^8,
//      alem de p=7, que divide 27*D^2). -DT257_SEM_V3 desliga o desempate (v2 puro).
//      A formula de v3 e relatada de memoria, calibrada em p<=1000 e testada em p<=10^5 (T-246):
//      por isso nunca e o caminho principal.
//   4. main: \`MAX_P\` vem de \`-DMAXP_VAL=<n>LL\` (padrao 10^9, como o original) e as duas chamadas
//      \`compute_ap_fast(p)\` viram \`compute_ap_fast_sucessor(p)\`. Nenhuma outra linha de main muda.
//
// Compilar: g++ -O3 -march=native -ffp-contract=off -std=c++17 -o m2fast_v2 m2_ec_fast_v2.cpp -lm
// (T-245/T-257 usaram -ffp-contract=off; -DMAXP_VAL=100000000LL para 10^8).
// Dominio de a_p: p primo, p < 2^31. Devolve 0 em p=2 mod 3, p<5, p=7 (singular) e em abstencao.
// Evidencia (forca bruta ate 4e5, mu a 10^8 contra o v2 de T-245): research/tarefas/T-257/outbox/resultado.md.
`;
  const partes = [
    cab,
    "// ---- original l.3-14 (includes, using, mulmod, powmod, modinv) ----",
    linhas(3, 14),
    "",
    "// ---- cornacchia_v2 (T-235, verbatim do corpo, sem o selftest) ----",
    blocoCorn.trimEnd(),
    "",
    "// ---- original l.68-95 (eisenstein_bf, Pt, padd, smul, D) ----",
    linhas(68, 95),
    "",
    "// ---- compute_ap_fast_v2 (T-239, verbatim) ----",
    blocoV2.trimEnd(),
    "",
    "// ---- compute_ap_fast_v3 (T-246, verbatim) ----",
    blocoV3.trimEnd(),
    "",
    `// ---- T-257: funcao do sucessor = v2, com desempate v3 restrito aos sobreviventes de v2 ----
static int g_sucessor_v3_usos = 0;   // diagnostico: quantas vezes v3 resolveu uma abstencao de v2
int compute_ap_fast_sucessor(i64 p) {
    int a = compute_ap_fast_v2(p);
    if (a != 0) return a;
#ifndef T257_SEM_V3
    if (p >= 13 && p % 3 == 1 && g_v2_nsurv >= 2) {
        int b = compute_ap_fast_v3(p);
        if (b != 0) {
            for (int j = 0; j < g_v2_nsurv; j++) if (g_v2_surv[j] == b) { g_sucessor_v3_usos++; return b; }
        }
    }
#endif
    return 0;
}

#ifndef MAXP_VAL
#define MAXP_VAL 1000000000LL
#endif

// ---- original l.129-fim (main), com as 3 substituicoes declaradas no cabecalho ----`,
    mainOrig,
  ];
  fs.writeFileSync(saida, partes.join("\n") + (partes[partes.length - 1].endsWith("\n") ? "" : "\n"));
  console.log("escrito", saida);
  return 0;
}

if (require.main === module) process.exit(main(process.argv.slice(2)));
module.exports = { main };
