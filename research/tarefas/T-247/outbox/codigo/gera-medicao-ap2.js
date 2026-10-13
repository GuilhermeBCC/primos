// research-meta
// id: research.tarefas.t-247.gera-medicao-ap2
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-13
// atualizado_em: 2026-10-13
//
// Gera um .cpp de medicao por fonte, para T-247. Corte VERBATIM (por texto, sem edicao) de cada fonte,
// do inicio ate o marcador que antecede o que nao e helper/funcao sob teste, seguido do main comum.
//   fast : ate "int main(){"                  ; funcao compute_ap_fast (controle positivo, T-239)
//   psiE : ate "int main(int argc"            ; funcao compute_ap_fast
//   ldv2 : ate "// Least-squares fit"         ; funcao compute_ap
// O gerador afirma que o corte aparece byte a byte no .cpp gerado e imprime o sha256 do corte.
// Uso: node gera-medicao-ap2.js <nome> <fonte.cpp> <main-medicao-ap2.inc> <saida.cpp>
const fs = require("fs");
const crypto = require("crypto");
const h = (b) => crypto.createHash("sha256").update(b).digest("hex");
const CORTES = {
  fast: { fim: "int main(){", fn: "compute_ap_fast", def: "int compute_ap_fast(i64 p){" },
  psiE: { fim: "int main(int argc", fn: "compute_ap_fast", def: "int compute_ap_fast(i64 p) {" },
  psiEpre: { fim: "int main(int argc", fn: "compute_ap_fast", def: "int compute_ap_fast(i64 p) {" },
  ldv2: { fim: "// Least-squares fit", fn: "compute_ap", def: "int compute_ap(i64 p){" },
};
function main() {
  const [nome, src, inc, out] = process.argv.slice(2);
  const c = CORTES[nome];
  if (!c) throw new Error("nome desconhecido: " + nome);
  const raw = fs.readFileSync(src);
  const txt = raw.toString("utf8");
  const n = (s, sub) => s.split(sub).length - 1;
  if (n(txt, c.fim) !== 1) throw new Error(`marcador de fim nao unico (${n(txt, c.fim)}): ${c.fim}`);
  if (n(txt, c.def) !== 1) throw new Error(`definicao da funcao nao unica (${n(txt, c.def)}): ${c.def}`);
  const iFim = txt.indexOf(c.fim);
  if (txt.indexOf(c.def) > iFim) throw new Error("funcao depois do marcador de fim");
  const corte = txt.slice(0, iFim);
  const incTxt = fs.readFileSync(inc, "utf8");
  const gerado = corte + `\n// ---- T-247: main de contagem (nao faz parte do fonte medido) ----\n#define AP_FN ${c.fn}\n#define AP_NOME "${nome}"\n` + incTxt;
  if (!gerado.startsWith(corte)) throw new Error("corte nao e prefixo do gerado");
  fs.writeFileSync(out, gerado);
  const lido = fs.readFileSync(out, "utf8");
  if (!lido.startsWith(corte)) throw new Error("corte nao reaparece verbatim no arquivo gravado");
  console.log(`nome=${nome} fonte sha256 (bytes brutos) = ${h(raw)}`);
  console.log(`corte verbatim = chars 0..${iFim} (${corte.split("\n").length - 1} linhas), sha256 do corte = ${h(corte)}`);
  console.log(`funcao medida = ${c.fn} (definicao unica: ${JSON.stringify(c.def)})`);
  console.log(`main sha256 = ${h(fs.readFileSync(inc))}`);
}
if (require.main === module) main();
module.exports = { main, CORTES };
