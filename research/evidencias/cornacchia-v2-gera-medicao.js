// research-meta
// id: research.tarefas.t-235.gera-medicao
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-11
// atualizado_em: 2026-10-11
//
// Gera medicao.cpp: l.1..(antes de "struct Pt") da copia congelada de m2_ec_fast.cpp VERBATIM
// (cornacchia ORIGINAL + eisenstein_bf), o braco A (original com os dois consertos literais de
// OP-893, aplicados por substituicao textual com asserção de unicidade), o sucessor S
// (cornacchia-sucessor.cpp, incluido tal como esta) e um main de contagem.
// Uso: node gera-medicao.js <m2_ec_fast.cpp do bundle> <cornacchia-sucessor.cpp> <saida.cpp>
const fs = require("fs");
const crypto = require("crypto");
function unico(txt, de, para) {
  const n = txt.split(de).length - 1;
  if (n !== 1) throw new Error(`substituicao nao unica (${n}): ${de}`);
  return txt.replace(de, () => para);
}
function main() {
  const [src, suc, out] = process.argv.slice(2);
  const raw = fs.readFileSync(src);
  const linhas = raw.toString("utf8").split("\n");
  const fim = linhas.findIndex((l) => l.startsWith("struct Pt"));
  if (fim < 0) throw new Error("marcador struct Pt nao achado");
  const corpo = linhas.slice(0, fim).join("\n");
  const iniC = corpo.indexOf("bool cornacchia(");
  const fimC = corpo.indexOf("// Fallback brute-force Eisenstein");
  let a = corpo.slice(iniC, fimC);
  a = unico(a, "bool cornacchia(", "bool cornacchia_A(");
  a = unico(a, "while(powmod(g,(p-1)/2,p)!=p-1)g++;", "while(powmod(g,(p-1)/3,p)==1)g++;");
  a = unico(a, "for(int k=0;k<4;k++){", "for(int k=0;k<5;k++){");
  a = unico(a, "if(k%2==1)u=p-bb;", "if(k%2==1)u=p-bb; if(k==4)u=2*bb;");
  const sucTxt = fs.readFileSync(suc, "utf8");
  const mainTxt = fs.readFileSync(path_main(), "utf8");
  fs.writeFileSync(out, corpo + "\n// ---- braco A (gerado por gera-medicao.js) ----\n" + a +
    "\n// ---- braco S: cornacchia-sucessor.cpp, incluido integralmente ----\n" + sucTxt + "\n" + mainTxt);
  const h = (b) => crypto.createHash("sha256").update(b).digest("hex");
  console.log(`fonte sha256 = ${h(raw)}`);
  console.log(`linhas verbatim = 1..${fim} de ${linhas.length}; sucessor sha256 = ${h(fs.readFileSync(suc))}`);
}
function path_main() { return require("path").join(__dirname, "main-medicao.inc"); }
module.exports = { main };
if (require.main === module) main();
