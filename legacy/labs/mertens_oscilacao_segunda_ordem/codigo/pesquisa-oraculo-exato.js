const path = require("path");
const {
  criarCarimboArquivo,
  formatarNumero,
  gerarPrimosAteCrivo,
  salvarJson,
  salvarTexto,
} = require("../../../../lib/pesquisa");

// Oraculo do Artigo 4 da constituicao: computa restante(p) = prod (1 - 1/p)
// como fracao BigInt exata e mede o erro de ponto flutuante REAL do pipeline
// em checkpoints. Tambem compara a acumulacao ingenua com a soma compensada
// de Kahan em logaritmos, como alarme independente.

function floatParaFracao(x) {
  const buf = new DataView(new ArrayBuffer(8));
  buf.setFloat64(0, x);
  const bits = buf.getBigUint64(0);
  const negativo = bits >> 63n === 1n;
  const expoente = Number((bits >> 52n) & 0x7ffn);
  const mantissa = bits & 0xfffffffffffffn;

  if (expoente === 0x7ff) {
    throw new Error("Valor nao finito nao pode virar fracao.");
  }

  let m;
  let e;
  if (expoente === 0) {
    m = mantissa;
    e = -1074;
  } else {
    m = mantissa | (1n << 52n);
    e = expoente - 1075;
  }

  if (negativo) {
    m = -m;
  }

  if (e >= 0) {
    return { num: m << BigInt(e), den: 1n };
  }

  return { num: m, den: 1n << BigInt(-e) };
}

// Erro relativo (aproximado em double, calculado exatamente em BigInt) entre
// um double observado e a fracao exata num/den.
function erroRelativoExato(observado, num, den) {
  const fracao = floatParaFracao(observado);
  const diferenca = fracao.num * den - num * fracao.den;
  const base = num * fracao.den;
  const escala = 10n ** 24n;
  const razao = Number((diferenca * escala) / base) / 1e24;
  return razao;
}

const limite = Math.max(100, Math.floor(Number(process.argv[2]) || 100000));
const quantidadeCheckpoints = Math.max(4, Math.floor(Number(process.argv[3]) || 12));
const carimbo = criarCarimboArquivo();
const baseDir = path.join(__dirname, "..", "pesquisa");
const relatorioPath = path.join(baseDir, "relatorios", `oraculo-${limite}-${carimbo}.md`);
const dadosPath = path.join(baseDir, "dados", `oraculo-${limite}-${carimbo}.json`);

const primos = gerarPrimosAteCrivo(limite);
const total = primos.length;

const indicesCheckpoint = new Set();
for (let k = 1; k <= quantidadeCheckpoints; k += 1) {
  const indice = Math.round(Math.exp((Math.log(total) * k) / quantidadeCheckpoints)) - 1;
  indicesCheckpoint.add(Math.min(total - 1, Math.max(0, indice)));
}
indicesCheckpoint.add(total - 1);

let restanteFloat = 1;
let somaLog = 0;
let compensacao = 0;
let num = 1n;
let den = 1n;
const checkpoints = [];

for (let i = 0; i < total; i += 1) {
  const primo = primos[i];
  restanteFloat = restanteFloat * (1 - 1 / primo);

  const termo = Math.log1p(-1 / primo);
  const y = termo - compensacao;
  const t = somaLog + y;
  compensacao = t - somaLog - y;
  somaLog = t;

  num *= BigInt(primo - 1);
  den *= BigInt(primo);

  if (indicesCheckpoint.has(i)) {
    const restanteKahan = Math.exp(somaLog);
    const escalaExibicao = 10n ** 30n;
    const exatoEscalado = (num * escalaExibicao) / den;
    const exatoTexto = `0.${exatoEscalado.toString().padStart(30, "0")}`;

    checkpoints.push({
      indice: i + 1,
      primo,
      exato: exatoTexto,
      restanteFloat,
      erroRelFloat: erroRelativoExato(restanteFloat, num, den),
      erroRelKahan: erroRelativoExato(restanteKahan, num, den),
      divergenciaFloatKahan: Math.abs(restanteFloat - restanteKahan),
    });
  }
}

const maxErroRelFloat = Math.max(...checkpoints.map((c) => Math.abs(c.erroRelFloat)));
const maxErroRelKahan = Math.max(...checkpoints.map((c) => Math.abs(c.erroRelKahan)));
const maxDivergencia = Math.max(...checkpoints.map((c) => c.divergenciaFloatKahan));
const ultimo = checkpoints[checkpoints.length - 1];
const erroAbsFinal = Math.abs(ultimo.erroRelFloat) * ultimo.restanteFloat;
const sinalMinimoPromovivel = erroAbsFinal * 1000;

salvarJson(dadosPath, {
  geradoEm: new Date().toISOString(),
  limite,
  quantidadePrimos: total,
  metricas: {
    maxErroRelFloat,
    maxErroRelKahan,
    maxDivergenciaFloatKahan: maxDivergencia,
    erroAbsFinal,
    sinalMinimoPromovivel,
  },
  checkpoints,
});

const relatorio = `# Oraculo exato (BigInt) do pipeline float

Gerado em: ${new Date().toISOString()}
Limite: ${limite}
Quantidade de primos: ${total}

## Resumo (Artigo 4 da constituicao)

- erro relativo maximo do pipeline float: ${maxErroRelFloat.toExponential(6)}
- erro relativo maximo da soma de Kahan: ${maxErroRelKahan.toExponential(6)}
- divergencia maxima float vs Kahan: ${maxDivergencia.toExponential(6)}
- erro absoluto no ultimo checkpoint: ${erroAbsFinal.toExponential(6)}
- sinal minimo promovivel nesta faixa (1000x o erro): ${sinalMinimoPromovivel.toExponential(6)}

Qualquer achado de segunda ordem ou superior com sinal abaixo do minimo
promovivel NAO pode ser promovido nesta faixa.

## Checkpoints

| indice | primo | restante exato (30 casas) | erro rel. float | erro rel. Kahan | divergencia |
| ---: | ---: | --- | ---: | ---: | ---: |
${checkpoints
  .map(
    (c) =>
      `| ${c.indice} | ${c.primo} | ${c.exato} | ${c.erroRelFloat.toExponential(3)} | ${c.erroRelKahan.toExponential(3)} | ${c.divergenciaFloatKahan.toExponential(3)} |`
  )
  .join("\n")}
`;

salvarTexto(relatorioPath, relatorio);

console.log(`Oraculo concluido.
Erro relativo maximo do float: ${maxErroRelFloat.toExponential(6)}
Sinal minimo promovivel (1000x): ${sinalMinimoPromovivel.toExponential(6)}
Relatorio: ${relatorioPath}
Dados: ${dadosPath}`);
