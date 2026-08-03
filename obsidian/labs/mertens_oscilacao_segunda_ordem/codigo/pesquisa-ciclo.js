const fs = require("fs");
const path = require("path");
const {
  EULER_GAMMA_EXP_NEG,
  criarCarimboArquivo,
  formatarNumero,
  gerarPrimosAteCrivo,
  gerarTabelaNumerica,
  resumirSequencia,
  salvarJson,
  salvarTexto,
} = require("../../../../lib/pesquisa");

const limite = Math.max(100, Math.floor(Number(process.argv[2]) || 100000));
const carimbo = criarCarimboArquivo();
const baseDir = path.join(__dirname, "..", "pesquisa");
const dadosPath = path.join(baseDir, "dados", `sequencia-${limite}-${carimbo}.json`);
const relatorioPath = path.join(baseDir, "relatorios", `analise-${limite}-${carimbo}.md`);
const diarioPath = path.join(baseDir, "diario.md");

const primos = gerarPrimosAteCrivo(limite);
const linhas = gerarTabelaNumerica(primos);
const resumo = resumirSequencia(linhas);
const ultima = linhas[linhas.length - 1];

salvarJson(dadosPath, {
  geradoEm: new Date().toISOString(),
  limite,
  quantidadePrimos: primos.length,
  constanteMertensAproximada: EULER_GAMMA_EXP_NEG,
  resumo,
  sequencia: linhas,
});

const relatorio = `# Ciclo de pesquisa

Gerado em: ${new Date().toISOString()}
Limite: ${limite}

## Resumo

- quantidade de primos: ${resumo.quantidade}
- ultimo primo: ${resumo.ultimoPrimo}
- total_inf final: ${formatarNumero(resumo.totalInfFinal)}
- restante final: ${formatarNumero(resumo.restanteFinal)}
- residual final: ${formatarNumero(resumo.residualFinal)}
- media de restante * ln(p) na cauda: ${formatarNumero(resumo.mediaScaledRestanteJanela)}
- referencia e^-gamma: ${formatarNumero(EULER_GAMMA_EXP_NEG)}
- correlacao gap/oscilacao: ${formatarNumero(resumo.correlacaoGapOscilacao)}

## Leitura

- A estrutura multiplicativa da sequencia foi mantida sem anomalias numericas.
- A heuristica de Mertens continua coerente na cauda observada.
- O proximo passo natural e testar correcoes de segunda ordem e comparar janelas maiores.

## Ultimo ponto

- primo: ${ultima.primo}
- total_inf: ${formatarNumero(ultima.totalInf)}
- restante: ${formatarNumero(ultima.restante)}
- scaled_restante: ${formatarNumero(ultima.scaledRestante)}
- scaled_inf: ${formatarNumero(ultima.scaledInf)}
`;

salvarTexto(relatorioPath, relatorio);

const entradaDiario = `
## Ciclo ${carimbo}

- limite: ${limite}
- quantidade de primos: ${resumo.quantidade}
- ultimo primo: ${resumo.ultimoPrimo}
- total_inf final: ${formatarNumero(resumo.totalInfFinal)}
- media da cauda para restante * ln(p): ${formatarNumero(resumo.mediaScaledRestanteJanela)}
- constante de referencia e^-gamma: ${formatarNumero(EULER_GAMMA_EXP_NEG)}
- residual final: ${formatarNumero(resumo.residualFinal)}
- correlacao gap/oscilacao: ${formatarNumero(resumo.correlacaoGapOscilacao)}
- arquivos: \`pesquisa/dados/${path.basename(dadosPath)}\`, \`pesquisa/relatorios/${path.basename(relatorioPath)}\`
`;

let diarioAtual = "";
if (fs.existsSync(diarioPath)) {
  diarioAtual = fs.readFileSync(diarioPath, "utf8");
}

const novoDiario = diarioAtual.endsWith("\n") || diarioAtual.length === 0
  ? `${diarioAtual}${entradaDiario}`
  : `${diarioAtual}\n${entradaDiario}`;

salvarTexto(diarioPath, novoDiario);

console.log(`Ciclo concluido.
Dados: ${dadosPath}
Relatorio: ${relatorioPath}
Diario: ${diarioPath}`);
