const fs = require("fs");
const path = require("path");

const EULER_GAMMA_EXP_NEG = 0.5614594835668851;

function garantirDiretorio(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function gerarPrimosAteCrivo(limite) {
  const max = Math.max(2, Math.floor(Number(limite) || 2));
  const sieve = new Uint8Array(max + 1);
  const primos = [];

  for (let n = 2; n <= max; n += 1) {
    if (sieve[n] === 1) {
      continue;
    }

    primos.push(n);

    if (n * n > max) {
      continue;
    }

    for (let multiplo = n * n; multiplo <= max; multiplo += n) {
      sieve[multiplo] = 1;
    }
  }

  return primos;
}

function iterarPrimosSegmentados(limite, callback, opcoes = {}) {
  const max = Math.max(2, Math.floor(Number(limite) || 2));
  const tamanhoSegmento = Math.max(32768, Math.floor(Number(opcoes.tamanhoSegmento) || 1000000));
  const primosBase = gerarPrimosAteCrivo(Math.floor(Math.sqrt(max)));
  let indice = 0;

  for (let inicio = 2; inicio <= max; inicio += tamanhoSegmento) {
    const fim = Math.min(max, inicio + tamanhoSegmento - 1);
    const marcas = new Uint8Array(fim - inicio + 1);

    for (const primo of primosBase) {
      const quadrado = primo * primo;
      if (quadrado > fim) {
        break;
      }

      let multiplo = Math.max(quadrado, Math.ceil(inicio / primo) * primo);
      for (; multiplo <= fim; multiplo += primo) {
        marcas[multiplo - inicio] = 1;
      }
    }

    for (let deslocamento = 0; deslocamento < marcas.length; deslocamento += 1) {
      const candidato = inicio + deslocamento;
      if (candidato < 2 || marcas[deslocamento] === 1) {
        continue;
      }

      indice += 1;
      callback(candidato, indice);
    }
  }

  return indice;
}

function aproximacaoRestante(x) {
  return EULER_GAMMA_EXP_NEG / Math.log(x);
}

function aproximacaoTotalInf(x) {
  return 1 - aproximacaoRestante(x);
}

function gerarTabelaNumerica(listaPrimos) {
  const linhas = [];
  let restanteAnterior = 1;
  let primoAnterior = null;

  for (let i = 0; i < listaPrimos.length; i += 1) {
    const primo = listaPrimos[i];
    const totalPrimo = 1 / primo;
    const inf = restanteAnterior / primo;
    const restanteAtual = restanteAnterior * (1 - 1 / primo);
    const totalInf = 1 - restanteAtual;
    const aproximacao = aproximacaoTotalInf(primo);
    const residual = totalInf - aproximacao;
    const gap = primoAnterior === null ? null : primo - primoAnterior;

    linhas.push({
      indice: i + 1,
      primo,
      gap,
      totalPrimo,
      inf,
      totalInf,
      restante: restanteAtual,
      aproximacao,
      residual,
      erroAproximacao: Math.abs(residual),
      recorrenciaEsperada: restanteAnterior * (1 - 1 / primo),
      recorrenciaErro: Math.abs(restanteAtual - restanteAnterior * (1 - 1 / primo)),
      scaledRestante: restanteAtual * Math.log(primo),
      scaledInf: inf * primo * Math.log(primo),
      mertensRatio: (restanteAtual * Math.log(primo)) / EULER_GAMMA_EXP_NEG,
      aproxRestante: aproximacaoRestante(primo),
    });

    restanteAnterior = restanteAtual;
    primoAnterior = primo;
  }

  return linhas;
}

function media(valores) {
  if (!valores.length) {
    return 0;
  }

  return valores.reduce((acc, valor) => acc + valor, 0) / valores.length;
}

function desvioPadrao(valores) {
  if (valores.length < 2) {
    return 0;
  }

  const m = media(valores);
  const variancia = media(valores.map((valor) => (valor - m) ** 2));
  return Math.sqrt(variancia);
}

function correlacaoPearson(xs, ys) {
  if (xs.length !== ys.length || xs.length < 2) {
    return 0;
  }

  const mediaX = media(xs);
  const mediaY = media(ys);
  let numerador = 0;
  let somaX = 0;
  let somaY = 0;

  for (let i = 0; i < xs.length; i += 1) {
    const dx = xs[i] - mediaX;
    const dy = ys[i] - mediaY;
    numerador += dx * dy;
    somaX += dx * dx;
    somaY += dy * dy;
  }

  if (somaX === 0 || somaY === 0) {
    return 0;
  }

  return numerador / Math.sqrt(somaX * somaY);
}

function resumirSequencia(linhas) {
  if (!linhas.length) {
    throw new Error("A sequencia esta vazia.");
  }

  const ultima = linhas[linhas.length - 1];
  const janela = linhas.slice(-Math.min(200, linhas.length));
  const comGap = linhas.filter((linha) => linha.gap !== null);
  const gapNormalizado = comGap.map((linha) => linha.gap / Math.log(linha.primo));
  const oscilacaoMertens = comGap.map((linha) => linha.mertensRatio - 1);
  const residuais = linhas.map((linha) => linha.residual);
  const erros = linhas.map((linha) => linha.erroAproximacao);

  let trocasDeSinal = 0;
  for (let i = 1; i < residuais.length; i += 1) {
    const anterior = Math.sign(residuais[i - 1]);
    const atual = Math.sign(residuais[i]);
    if (anterior !== 0 && atual !== 0 && anterior !== atual) {
      trocasDeSinal += 1;
    }
  }

  let totalInfMonotona = true;
  let restanteMonotono = true;
  let recorrenciaMaxErro = 0;

  for (let i = 1; i < linhas.length; i += 1) {
    if (linhas[i].totalInf < linhas[i - 1].totalInf) {
      totalInfMonotona = false;
    }

    if (linhas[i].restante > linhas[i - 1].restante) {
      restanteMonotono = false;
    }

    recorrenciaMaxErro = Math.max(recorrenciaMaxErro, linhas[i].recorrenciaErro);
  }

  return {
    quantidade: linhas.length,
    ultimoPrimo: ultima.primo,
    totalInfFinal: ultima.totalInf,
    restanteFinal: ultima.restante,
    aproximacaoFinal: ultima.aproximacao,
    residualFinal: ultima.residual,
    mediaScaledRestanteJanela: media(janela.map((linha) => linha.scaledRestante)),
    mediaScaledInfJanela: media(janela.map((linha) => linha.scaledInf)),
    desvioScaledRestanteJanela: desvioPadrao(janela.map((linha) => linha.scaledRestante)),
    desvioScaledInfJanela: desvioPadrao(janela.map((linha) => linha.scaledInf)),
    totalInfMonotono: linhas.every((l, i) => i === 0 || l.totalInf >= linhas[i - 1].totalInf),
    restanteMonotono: linhas.every((l, i) => i === 0 || l.restante <= linhas[i - 1].restante),
    recorrenciaMaxErro: Math.max(...linhas.map((l) => l.recorrenciaErro)),
  };
}

function criarCarimboArquivo() {
  return new Date().toISOString().replace(/[:.]/g, "-");
}

function formatarNumero(n) {
  if (typeof n !== "number" || Number.isNaN(n)) return String(n);
  if (Math.abs(n) < 0.001 || Math.abs(n) >= 1e9) return n.toExponential(6);
  return n.toPrecision(7);
}

function salvarJson(caminho, dados) {
  garantirDiretorio(path.dirname(caminho));
  fs.writeFileSync(caminho, JSON.stringify(dados, null, 2), "utf8");
}

function salvarTexto(caminho, texto) {
  garantirDiretorio(path.dirname(caminho));
  fs.writeFileSync(caminho, texto, "utf8");
}

module.exports = {
  EULER_GAMMA_EXP_NEG,
  garantirDiretorio,
  gerarPrimosAteCrivo,
  iterarPrimosSegmentados,
  aproximacaoRestante,
  aproximacaoTotalInf,
  gerarTabelaNumerica,
  media,
  desvioPadrao,
  correlacaoPearson,
  resumirSequencia,
  criarCarimboArquivo,
  formatarNumero,
  salvarJson,
  salvarTexto,
};