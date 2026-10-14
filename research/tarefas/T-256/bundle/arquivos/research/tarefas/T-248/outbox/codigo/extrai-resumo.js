// research-meta
// id: research.tarefas.t-248.extrai-resumo
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-13
// atualizado_em: 2026-10-13
//
// Le out_<orig|v2>_<6|7|8>.txt de <dir> e imprime resumo.tsv: theta de S1, psi_E, S3 (S3 = soma a_p/sqrt(p), rotulo "S_sqrt" no programa),
// desvio relativo |obs-pub|/pub contra os theta PUBLICADOS (constantes abaixo; fonte: tabela das 3 somas de
// resultados_m2_ec_2026-05-16.md, linhas 8-10 do documento), pi = N primos + 2 (o programa nao conta 2 e 3), sentinela,
// ultima linha da tabela (X, psi_E, S_sqrt). Uso: node extrai-resumo.js <dir>
"use strict";
const fs = require("fs");
const path = require("path");
const PUB = { S1: 1.423, psiE: 1.500, S3: 0.918 };
function le(dir, n, k) {
  const t = fs.readFileSync(path.join(dir, `out_${n}_${k}.txt`), "utf8");
  const g = (rx) => { const m = t.match(rx); if (!m) throw new Error(`${n}_${k}: sem ${rx}`); return m; };
  const tot = Number(g(/COMPLETO:\s+(\d+) primos/)[1]);
  const sent = Number(g(/SENTINELA:\s+(\d+) falha/)[1]);
  const th = {
    psiE: Number(g(/θ \(ψ_E = Σ a_p·log p\)\s*=\s*(-?[\d.]+)/)[1]),
    S1: Number(g(/θ \(S1  = Σ a_p\)\s*=\s*(-?[\d.]+)/)[1]),
    S3: Number(g(/θ \(Σ a_p\/√p\)\s*=\s*(-?[\d.]+)/)[1]),
  };
  const r2 = Number(g(/θ \(ψ_E = Σ a_p·log p\)\s*=\s*-?[\d.]+\s+R² = ([\d.]+)/)[1]);
  const linhas = t.split("\n").filter((l) => /^\s+\d\.\d+e\+\d\d\s+\d+\s+-?\d+\s/.test(l));
  const u = linhas[linhas.length - 1].trim().split(/\s+/);
  const par = (rx) => Number(g(rx)[1]);
  return { n, k, pi: tot + 2, sent, th, r2psi: r2, X: u[0], psiE: u[2], S3fin: u[u.length - 1], pontos: par(/Pontos usados:\s+(\d+)/) };
}
function main() {
  const dir = process.argv[2];
  const out = ["escala\tprograma\tpi(X)=N+2\tsentinela\ttheta_S1\ttheta_psiE\ttheta_S3\tdesv_rel_S1\tdesv_rel_psiE\tdesv_rel_S3\tR2_psiE\tultimo_X\tpsiE_em_X\tS3_em_X"];
  for (const k of [6, 7, 8]) for (const n of ["orig", "v2"]) {
    const r = le(dir, n, k);
    const d = (c) => (Math.abs(r.th[c] - PUB[c]) / PUB[c]);
    out.push([`1e${k}`, n, r.pi, r.sent, r.th.S1, r.th.psiE, r.th.S3, d("S1").toFixed(4), d("psiE").toFixed(4), d("S3").toFixed(4), r.r2psi, r.X, r.psiE, r.S3fin].join("\t"));
  }
  out.push(["publicado", "doc", "", "", PUB.S1, PUB.psiE, PUB.S3].join("\t"));
  process.stdout.write(out.join("\n") + "\n");
}
module.exports = { main };
if (require.main === module) main();
