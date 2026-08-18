// SCRATCH B-001. Guarda numerica (Artigo 4): mede erro de ponto flutuante do
// pipeline restante(p) contra fracao BigInt exata, no ultimo primo <= limite.
const { gerarPrimosAteCrivo } = require("../../../lib/pesquisa");

function floatParaFracao(x) {
  const buf = new DataView(new ArrayBuffer(8));
  buf.setFloat64(0, x);
  const bits = buf.getBigUint64(0);
  const expoente = Number((bits >> 52n) & 0x7ffn);
  const mantissa = bits & 0xfffffffffffffn;
  const m = mantissa | (1n << 52n);
  const e = expoente - 1075;
  if (e >= 0) return { num: m << BigInt(e), den: 1n };
  return { num: m, den: 1n << BigInt(-e) };
}

const limite = Math.floor(Number(process.argv[2]) || 1000000);
const primos = gerarPrimosAteCrivo(limite);
let restanteFloat = 1;
let num = 1n;
let den = 1n;
for (const p of primos) {
  restanteFloat *= 1 - 1 / p;
  num *= BigInt(p - 1);
  den *= BigInt(p);
}
const fr = floatParaFracao(restanteFloat);
const escala = 10n ** 30n;
const erroRel = Number(((fr.num * den - num * fr.den) * escala) / (num * fr.den)) / 1e30;
const erroAbs = Math.abs(erroRel) * restanteFloat;
console.log(`limite=${limite} ultimoPrimo=${primos[primos.length - 1]} n=${primos.length}`);
console.log(`restanteFloat=${restanteFloat.toExponential(10)}`);
console.log(`erroRel=${erroRel.toExponential(4)}  erroAbs=${erroAbs.toExponential(4)}  sinalMinimoPromovivel(1000x)=${(erroAbs * 1000).toExponential(4)}`);
