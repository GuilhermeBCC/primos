// research-meta: T-182 | mediana por classe (q>3) e media/dp por classe restrita a q>=41, a partir da Fase 2 de uma saida de np_cm_transition
// uso: node fase2_mediana_cauda.js <saida.txt>
"use strict";
const fs = require("fs");
const { lerFase2, estat } = require("./fase2_resumo.js");

function mediana(a) {
  const s = [...a].sort((x, y) => x - y), n = s.length;
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
}

function medianaECauda(txt, qMin = 41) {
  const rows = lerFase2(txt);
  const out = {};
  for (const [nome, leg] of [["ressonante", 1], ["nao_ressonante", -1]]) {
    const todos = rows.filter((r) => r.q > 3 && r.leg === leg).map((r) => r.exc);
    const cauda = rows.filter((r) => r.q >= qMin && r.leg === leg).map((r) => r.exc);
    out[nome] = { mediana_q_maior_3: mediana(todos), n_q_maior_3: todos.length, q_maior_igual_41: estat(cauda) };
  }
  return out;
}

module.exports = { mediana, medianaECauda };

if (require.main === module) {
  console.log(JSON.stringify(medianaECauda(fs.readFileSync(process.argv[2], "utf8")), null, 1));
}
