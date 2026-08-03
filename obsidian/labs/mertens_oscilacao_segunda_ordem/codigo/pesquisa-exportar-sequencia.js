const path = require("path");
const {
  EULER_GAMMA_EXP_NEG,
  criarCarimboArquivo,
  gerarPrimosAteCrivo,
  gerarTabelaNumerica,
  salvarJson,
} = require("../../../../lib/pesquisa");

const limite = Math.max(100, Math.floor(Number(process.argv[2]) || 100000));
const carimbo = criarCarimboArquivo();
const arquivo = process.argv[3]
  ? path.resolve(process.argv[3])
  : path.join(__dirname, "..", "pesquisa", "dados", `sequencia-${limite}-${carimbo}.json`);

const primos = gerarPrimosAteCrivo(limite);
const sequencia = gerarTabelaNumerica(primos);

salvarJson(arquivo, {
  geradoEm: new Date().toISOString(),
  limite,
  quantidadePrimos: primos.length,
  constanteMertensAproximada: EULER_GAMMA_EXP_NEG,
  sequencia,
});

console.log(`Sequencia exportada para ${arquivo}`);
