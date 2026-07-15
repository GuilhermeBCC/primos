const DEFAULT_LIMITE = 100;
const EULER_GAMMA_EXP_NEG = 0.5614594835668851;

function gerarPrimosAte(limite = DEFAULT_LIMITE) {
  const max = Math.max(2, Math.floor(Number(limite) || DEFAULT_LIMITE));
  const lista = [];

  for (let n = 2; n <= max; n += 1) {
    let primo = true;

    for (let i = 2; i * i <= n; i += 1) {
      if (n % i === 0) {
        primo = false;
        break;
      }
    }

    if (primo) {
      lista.push(n);
    }
  }

  return lista;
}

const primos = gerarPrimosAte(DEFAULT_LIMITE);

function formatar(valor) {
  return valor.toFixed(7);
}

function aproximacaoTotalInf(x) {
  return 1 - EULER_GAMMA_EXP_NEG / Math.log(x);
}

function erroAproximacao(totalInf, aproximacao) {
  return Math.abs(totalInf - aproximacao);
}

function produtoEscape(primosAnteriores) {
  return primosAnteriores.reduce((acc, primo) => acc * (1 - 1 / primo), 1);
}

function gerarTabela(listaPrimos = primos) {
  const linhas = [];
  let totalInfAcumulado = 0;

  for (let i = 0; i < listaPrimos.length; i += 1) {
    const q = listaPrimos[i];
    const primosAnteriores = listaPrimos.slice(0, i);
    const linha = {};
    const totalPrimo = 1 / q;
    const inf = totalPrimo * produtoEscape(primosAnteriores);
    const aproximacao = aproximacaoTotalInf(q);
    const erro = erroAproximacao(totalInfAcumulado + inf, aproximacao);

    if (i === 0) {
      totalInfAcumulado = inf;
      linhas.push({
        primo: q,
        [q]: totalPrimo,
        total_primo: formatar(totalPrimo),
        inf: formatar(inf),
        total_inf: formatar(totalInfAcumulado),
        aproximacao: formatar(aproximacao),
        erro_aproximacao: formatar(erro),
        "1 - total_inf": formatar(1 - totalInfAcumulado),
        "total_inf - 0.5": formatar(totalInfAcumulado - 0.5),
      });
      continue;
    }

    for (let j = 0; j < primosAnteriores.length; j += 1) {
      const p = primosAnteriores[j];
      const antesDeP = primosAnteriores.slice(0, j);
      const densidade = (1 / q) * (1 / p) * produtoEscape(antesDeP);
      linha[p] = formatar(densidade);
    }

    totalInfAcumulado += inf;

    linha.inf = formatar(inf);
    linha.total_primo = formatar(totalPrimo);
    linha.total_inf = formatar(totalInfAcumulado);
    linha.aproximacao = formatar(aproximacao);
    linha.erro_aproximacao = formatar(erroAproximacao(totalInfAcumulado, aproximacao));
    linha["1 - total_inf"] = formatar(1 - totalInfAcumulado);
    linha["total_inf - 0.5"] = formatar(totalInfAcumulado - 0.5);

    linhas.push({
      primo: q,
      ...linha,
    });
  }

  return linhas;
}

module.exports = {
  DEFAULT_LIMITE,
  primos,
  gerarPrimosAte,
  gerarTabela,
  aproximacaoTotalInf,
};
