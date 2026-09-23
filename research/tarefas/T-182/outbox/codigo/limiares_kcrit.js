// research-meta: T-182 | le a tabela da Fase 3 de uma saida de np_cm_transition e diz, para cada par (K_R, K_N),
// que intervalo de limiar t produz esse par pela regra "primeiro k com frac < t" (a regra do fonte usa t = 0.001),
// e o que dao as regras "primeiro k com contagem zero" e "maior k com fracao > 0".
// uso: node limiares_kcrit.js <saida.txt>
"use strict";
const fs = require("fs");

function lerFase3(txt) {
  const fr = [], fn = [];
  for (const line of txt.split(/\r?\n/)) {
    // linha: ║  k  │ <q's> <frac_res>  │ <q's> <frac_non>  │ ratio║
    const m = line.match(/^\s*║\s*(\d+)\s*│.*?\s([\d.]+)\s*│.*?\s([\d.]+)\s*│/);
    if (m) { fr[+m[1]] = +m[2]; fn[+m[1]] = +m[3]; }
  }
  return { fr, fn };
}

function kcrit(f, t) { for (let k = 1; k < f.length; k++) if (f[k] < t) return k; return -1; }
function primeiroZero(f) { for (let k = 1; k < f.length; k++) if (f[k] === 0) return k; return -1; }

function intervalos(fr, fn) {
  const cortes = [...new Set([...fr.slice(1), ...fn.slice(1), 1])].sort((a, b) => a - b);
  const pares = new Map();
  for (let i = 0; i < cortes.length - 1; i++) {
    const t = (cortes[i] + cortes[i + 1]) / 2; // representante do intervalo (cortes[i], cortes[i+1]]
    const par = `${kcrit(fr, t)}/${kcrit(fn, t)}`;
    if (!pares.has(par)) pares.set(par, []);
    pares.get(par).push(`(${cortes[i]}, ${cortes[i + 1]}]`);
  }
  return pares;
}

module.exports = { lerFase3, kcrit, primeiroZero, intervalos };

if (require.main === module) {
  const { fr, fn } = lerFase3(fs.readFileSync(process.argv[2], "utf8"));
  console.log("Fase 3 lida: R =", JSON.stringify(fr.slice(1)), " N =", JSON.stringify(fn.slice(1)));
  console.log("regra do fonte (t = 0.001):", `${kcrit(fr, 0.001)}/${kcrit(fn, 0.001)}`);
  for (const [par, ints] of intervalos(fr, fn)) console.log(`par ${par} <= t em ${ints.join(" U ")}`);
  console.log("primeiro k com fracao impressa = 0:", `${primeiroZero(fr)}/${primeiroZero(fn)}`,
    "| maior k com fracao impressa > 0:", `${primeiroZero(fr) - 1}/${primeiroZero(fn) - 1}`);
}
