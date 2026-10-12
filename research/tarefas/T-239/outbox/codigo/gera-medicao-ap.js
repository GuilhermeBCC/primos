// research-meta
// id: research.tarefas.t-239.gera-medicao-ap
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
//
// Gera medicao-ap.cpp para T-239 a partir da copia congelada de m2_ec_fast.cpp (bundle):
//   - l.1..(antes de "struct Pt") VERBATIM: mulmod/powmod/modinv, `cornacchia` ORIGINAL, `eisenstein_bf`;
//   - de "struct Pt" ate antes de "int main(){" VERBATIM: Pt/padd/smul/D e `compute_ap_fast` ORIGINAL (nome mantido);
//   - cornacchia-sucessor.cpp (cornacchia_v2, T-235), incluido integralmente;
//   - 8 copias NOMEADAS de compute_ap_fast, uma por (guarda, cornacchia, ordem de (s,t)), por substituicao textual
//     com asserção de unicidade: nenhuma edicao da original;
//   - uma copia de diagnostico (guarda corrigida + cornacchia_v2) que registra todos os candidatos aceitos;
//   - o main de contagem (main-medicao-ap.inc).
// Uso: node gera-medicao-ap.js <m2_ec_fast.cpp do bundle> <cornacchia-sucessor.cpp do bundle> <main-medicao-ap.inc> <saida.cpp> <compute-ap-sucessor.cpp>
const fs = require("fs");
const crypto = require("crypto");
const h = (b) => crypto.createHash("sha256").update(b).digest("hex");
function unico(txt, de, para) {
  const n = txt.split(de).length - 1;
  if (n !== 1) throw new Error(`substituicao nao unica (${n}): ${JSON.stringify(de)}`);
  return txt.replace(de, () => para);
}
function main() {
  const [src, suc, inc, out, ap2] = process.argv.slice(2);
  const raw = fs.readFileSync(src);
  const txt = raw.toString("utf8").replace(/\r\n/g, "\n");
  const iPt = txt.indexOf("struct Pt");
  const iMain = txt.indexOf("int main(){");
  const iFn = txt.indexOf("int compute_ap_fast(i64 p){");
  if (iPt < 0 || iMain < 0 || iFn < 0 || !(iPt < iFn && iFn < iMain)) throw new Error("marcadores nao achados");
  const head = txt.slice(0, iPt);
  const tailPre = txt.slice(iPt, iFn);
  const fnOrig = txt.slice(iFn, iMain);
  const GUARDA_O = "if(i>0&&(c[i]==c[0]||c[i]==-c[0]))continue;";
  const GUARDA_F = "if(i>0&&c[i]==c[0])continue;";
  let cells = "";
  const nomes = [];
  for (const g of ["O", "F"]) for (const c of ["O", "V"]) for (const sw of ["0", "1"]) {
    const nm = `${g}${c}${sw}`;
    nomes.push(nm);
    if (nm === "OO0") continue; // a original, nome mantido: compute_ap_fast
    let f = fnOrig;
    f = unico(f, "int compute_ap_fast(i64 p){", `int compute_ap_${nm}(i64 p){`);
    if (c === "V") f = unico(f, "if(!cornacchia(p,s,t)&&", "if(!cornacchia_v2(p,s,t)&&");
    if (g === "F") f = unico(f, GUARDA_O, GUARDA_F);
    if (sw === "1") f = unico(f, "int c[6]={", "{int tmp_=s;s=t;t=tmp_;} int c[6]={");
    cells += `\n// ---- celula ${nm} (guarda ${g === "O" ? "original" : "corrigida"}, cornacchia ${c === "O" ? "original" : "v2"}, ordem (s,t) ${sw === "0" ? "como devolvida" : "trocada"}) ----\n` + f;
  }
  let d = fnOrig;
  d = unico(d, "int compute_ap_fast(i64 p){", "int compute_ap_DIAG(i64 p){ g_nhit=0; g_px=-1;");
  d = unico(d, "if(!cornacchia(p,s,t)&&", "if(!cornacchia_v2(p,s,t)&&");
  d = unico(d, GUARDA_O, GUARDA_F);
  d = unico(d, "if(smul(N,P,p).inf)return c[i];", "if(smul(N,P,p).inf){ g_hit[g_nhit++]=c[i]; }");
  d = unico(d, "\n    return 0;\n}", "\n    g_px=P.x; return g_nhit?g_hit[0]:0;\n}");
  const diag = "\n// ---- diagnostico: guarda corrigida + cornacchia_v2; registra TODO candidato aceito ----\nstatic int g_nhit=0; static int g_hit[8]; static i64 g_px=-1;\n" + d;
  const sucTxt = fs.readFileSync(suc, "utf8");
  const incTxt = fs.readFileSync(inc, "utf8");
  const ap2Txt = fs.readFileSync(ap2, "utf8");
  const cabecalhoCelulas = "\nstatic const char* NOMES_CELULAS[8]={" + nomes.map((n) => `"${n}"`).join(",") + "};\n";
  fs.writeFileSync(out, head + "\n// ---- cornacchia-sucessor.cpp (T-235), incluido integralmente ----\n" + sucTxt + "\n" + tailPre + fnOrig + cells + diag + "\n// ---- compute-ap-sucessor.cpp (T-239), incluido integralmente ----\n" + ap2Txt + cabecalhoCelulas + "\n" + incTxt);
  console.log(`fonte sha256 (bytes brutos) = ${h(raw)}`);
  console.log(`verbatim: head = chars 0..${iPt} (l.1..${txt.slice(0, iPt).split("\n").length - 1}); tailPre+fnOrig = chars ${iPt}..${iMain}`);
  console.log(`sha256 head+tailPre+fnOrig (LF) = ${h(head + tailPre + fnOrig)}`);
  console.log(`sucessor sha256 = ${h(fs.readFileSync(suc))}`);
  console.log(`sucessor T-239 (compute_ap_fast_v2) sha256 = ${h(fs.readFileSync(ap2))}`);
  console.log(`celulas geradas: ${nomes.join(",")} (OO0 = compute_ap_fast original) + DIAG`);
}
if (require.main === module) main();
module.exports = { main };
