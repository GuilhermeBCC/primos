const path = require("path");
const {
  EULER_GAMMA_EXP_NEG,
  criarCarimboArquivo,
  formatarNumero,
  gerarPrimosAteCrivo,
  salvarJson,
  salvarTexto,
} = require("../../../../lib/pesquisa");

// Distribuicao nula do Artigo 3.2 da constituicao: gera sequencias
// pseudo-primos por modelos aleatorios com a mesma densidade 1/ln(n),
// roda o MESMO pipeline auto-calibrado em cada replica e mede onde a
// estatistica dos primos reais cai dentro da distribuicao nula.
//
// Estatistica: coeficiente c de segunda ordem, ajustado de forma
// auto-calibrada (a constante de primeira ordem e estimada na janela A,
// o coeficiente c na janela B disjunta), para ser comparavel entre
// sequencias que nao compartilham a constante de Mertens.

function criarRng(seed) {
  let estado = seed >>> 0;
  return function proximo() {
    estado += 0x6d2b79f5;
    let t = estado;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function gerarSequenciaCramer(limite, rng) {
  const sequencia = [];
  for (let n = 3; n <= limite; n += 1) {
    if (rng() < 1 / Math.log(n)) {
      sequencia.push(n);
    }
  }
  return sequencia;
}

function gerarSequenciaParidade(limite, rng) {
  const sequencia = [];
  for (let n = 3; n <= limite; n += 2) {
    if (rng() < Math.min(1, 2 / Math.log(n))) {
      sequencia.push(n);
    }
  }
  return sequencia;
}

function media(valores) {
  if (!valores.length) {
    return 0;
  }
  return valores.reduce((acc, valor) => acc + valor, 0) / valores.length;
}

// Pipeline auto-calibrado, identico para primos reais e replicas nulas.
function estatisticaSegundaOrdem(sequencia) {
  const total = sequencia.length;
  if (total < 400) {
    return null;
  }

  const restantes = new Array(total);
  let restante = 1;
  for (let i = 0; i < total; i += 1) {
    restante = restante * (1 - 1 / sequencia[i]);
    restantes[i] = restante;
  }

  const inicioA = Math.floor(total * 0.5);
  const fimA = Math.floor(total * 0.75);
  const janelaA = [];
  for (let i = inicioA; i < fimA; i += 1) {
    janelaA.push(restantes[i] * Math.log(sequencia[i]));
  }
  const constantePrimeiraOrdem = media(janelaA);

  const janelaB = [];
  for (let i = fimA; i < total; i += 1) {
    const logN = Math.log(sequencia[i]);
    const residual = restantes[i] - constantePrimeiraOrdem / logN;
    janelaB.push(residual * logN * logN);
  }

  return {
    c: media(janelaB),
    constantePrimeiraOrdem,
    tamanho: total,
  };
}

function percentil(valoresOrdenados, fracao) {
  if (!valoresOrdenados.length) {
    return 0;
  }
  const indice = Math.min(
    valoresOrdenados.length - 1,
    Math.max(0, Math.ceil(fracao * valoresOrdenados.length) - 1)
  );
  return valoresOrdenados[indice];
}

if (require.main === module) {
const limite = Math.max(1000, Math.floor(Number(process.argv[2]) || 100000));
const replicas = Math.max(20, Math.floor(Number(process.argv[3]) || 200));
const seed = Math.floor(Number(process.argv[4]) || 20260719);
const carimbo = criarCarimboArquivo();
const baseDir = path.join(__dirname, "..", "pesquisa");
const relatorioPath = path.join(baseDir, "relatorios", `nulos-${limite}-${carimbo}.md`);
const dadosPath = path.join(baseDir, "dados", `nulos-${limite}-${carimbo}.json`);

const modelos = {
  cramer: gerarSequenciaCramer,
  paridade: gerarSequenciaParidade,
};

const primos = gerarPrimosAteCrivo(limite);
const estatisticaReal = estatisticaSegundaOrdem(primos);
if (!estatisticaReal) {
  throw new Error("Sequencia real curta demais para a estatistica (minimo 400 elementos).");
}

// Referencia adicional ancorada na teoria (so faz sentido para os primos).
const totalReal = primos.length;
const corteReal = Math.floor(totalReal * 0.75);
let restanteReal = 1;
const residuaisTeoria = [];
for (let i = 0; i < totalReal; i += 1) {
  restanteReal = restanteReal * (1 - 1 / primos[i]);
  if (i >= corteReal) {
    const logP = Math.log(primos[i]);
    residuaisTeoria.push((restanteReal - EULER_GAMMA_EXP_NEG / logP) * logP * logP);
  }
}
const cRealTeoria = media(residuaisTeoria);

const resultadosPorModelo = {};
const metricas = {};

for (const [nomeModelo, gerador] of Object.entries(modelos)) {
  const rng = criarRng(seed + nomeModelo.length * 7919);
  const valoresC = [];
  let descartadas = 0;

  for (let r = 0; r < replicas; r += 1) {
    const sequencia = gerador(limite, rng);
    const estatistica = estatisticaSegundaOrdem(sequencia);
    if (estatistica) {
      valoresC.push(estatistica.c);
    } else {
      descartadas += 1;
    }
  }

  const absOrdenados = valoresC.map(Math.abs).sort((a, b) => a - b);
  const abaixoDoReal = absOrdenados.filter(
    (valor) => valor < Math.abs(estatisticaReal.c)
  ).length;
  const percentilReal = (100 * abaixoDoReal) / absOrdenados.length;

  resultadosPorModelo[nomeModelo] = {
    replicasValidas: valoresC.length,
    descartadas,
    p50: percentil(absOrdenados, 0.5),
    p90: percentil(absOrdenados, 0.9),
    p95: percentil(absOrdenados, 0.95),
    p99: percentil(absOrdenados, 0.99),
    maximo: absOrdenados[absOrdenados.length - 1],
    percentilDoReal: percentilReal,
    valoresC,
  };

  const chave = `percentilContraNulos${nomeModelo.charAt(0).toUpperCase()}${nomeModelo.slice(1)}`;
  metricas[chave] = percentilReal;
}

metricas.cRealAutoCalibrado = estatisticaReal.c;
metricas.cRealAncoradoTeoria = cRealTeoria;

salvarJson(dadosPath, {
  geradoEm: new Date().toISOString(),
  limite,
  replicas,
  seed,
  estatisticaReal,
  cRealAncoradoTeoria: cRealTeoria,
  metricas,
  modelos: resultadosPorModelo,
});

const relatorio = `# Distribuicao nula da estatistica de segunda ordem

Gerado em: ${new Date().toISOString()}
Limite: ${limite}
Replicas por modelo: ${replicas}
Seed: ${seed}

## Estatistica dos primos reais

- c auto-calibrado: ${formatarNumero(estatisticaReal.c)}
- constante de primeira ordem estimada: ${formatarNumero(estatisticaReal.constantePrimeiraOrdem)}
- c ancorado na teoria (e^-gamma): ${formatarNumero(cRealTeoria)}

## Distribuicao nula de |c| por modelo

| modelo | replicas | p50 | p90 | p95 | p99 | max | percentil do real |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
${Object.entries(resultadosPorModelo)
  .map(
    ([nome, r]) =>
      `| ${nome} | ${r.replicasValidas} | ${r.p50.toExponential(3)} | ${r.p90.toExponential(3)} | ${r.p95.toExponential(3)} | ${r.p99.toExponential(3)} | ${r.maximo.toExponential(3)} | ${formatarNumero(r.percentilDoReal, 2)} |`
  )
  .join("\n")}

## Leitura mecanica (Artigo 3.2 da constituicao)

Para promocao, o percentil do real deve ser >= 99 em pelo menos 2 modelos
nulos. Um percentil baixo significa que o efeito medido nos primos reais
tambem aparece em sequencias aleatorias com a mesma densidade — ou seja,
e propriedade do crivo/da convergencia lenta, nao dos primos.

## Metricas para o veredito

As chaves abaixo saem prontas em \`${path.basename(dadosPath)}\` para uso
no bloco de criterios:

${Object.entries(metricas)
  .map(([chave, valor]) => `- \`${chave}\`: ${formatarNumero(valor)}`)
  .join("\n")}
`;

salvarTexto(relatorioPath, relatorio);

console.log(`Nulos concluidos.
Percentis do real: ${Object.entries(resultadosPorModelo)
  .map(([nome, r]) => `${nome}=${formatarNumero(r.percentilDoReal, 2)}`)
  .join(", ")}
Relatorio: ${relatorioPath}
Dados: ${dadosPath}`);
}

module.exports = {
  criarRng,
  gerarSequenciaCramer,
  gerarSequenciaParidade,
  estatisticaSegundaOrdem,
};
