const EULER_GAMMA_EXP_NEG = 0.5614594835668851;
const MATRIX_COL_WIDTH_KEY = "matrix-col-width";
let currentBase = 10;
const MATRIX_COL_WIDTH_DEFAULT = 108;
const MATRIX_COL_WIDTH_MIN = 84;
const MATRIX_COL_WIDTH_MAX = 220;
let chartState = null;

// ── Tabela 2: aritmética racional via BigInt ──────────────────────────────────

// Multiplica sem simplificar — preserva o produto bruto exato
function racMul(a, b) {
  return { num: a.num * b.num, den: a.den * b.den };
}

// Complemento: 1 - (num/den) = (den - num)/den  — mesmo denominador
function racComplemento(r) {
  return { num: r.den - r.num, den: r.den };
}


const RAC_PRECISION = 10n ** 18n; // 18 dígitos de precisão

function racToFloat(r) {
  if (r.den === 0n) return NaN;
  // Faz a divisão no mundo BigInt para evitar Infinity em Number(bigint_gigante)
  const scaled = (r.num * RAC_PRECISION) / r.den;
  return Number(scaled) / Number(RAC_PRECISION);
}

const RAC_DISPLAY_LIMIT = 9;  // dígitos antes de truncar
const RAC_DISPLAY_HEAD  = 4;  // primeiros dígitos a mostrar
const RAC_DISPLAY_TAIL  = 4;  // últimos dígitos a mostrar

function truncarNumero(s) {
  if (s.length <= RAC_DISPLAY_LIMIT) return { curto: s, truncado: false };
  return {
    curto: `${s.slice(0, RAC_DISPLAY_HEAD)}\u2026${s.slice(-RAC_DISPLAY_TAIL)}`,
    truncado: true,
  };
}

/**
 * Converte uma fração BigInt em string de exibição.
 * Se numerador ou denominador tiver mais de RAC_DISPLAY_LIMIT dígitos,
 * trunca para "XXXX…YYYY" e retorna também a string completa para o title.
 * Respeita octalMode: quando ativo, exibe num/den em base 8.
 */
function racToString(r, { completo = false } = {}) {
  const base = currentBase;
  const baseLabel = currentBase.toString();
  const numStr = currentBase !== 10 ? r.num.toString(currentBase) : String(r.num);
  const denStr = r.den === 1n ? null : (currentBase !== 10 ? r.den.toString(currentBase) : String(r.den));

  if (completo || !denStr) {
    return denStr ? `${numStr}/${denStr}` : numStr;
  }

  const tn = truncarNumero(numStr);
  const td = truncarNumero(denStr);

  // Monta cada parte com (base^x) se foi truncada
  const numExib = tn.truncado
    ? `${tn.curto}<span class="t2-exp">(${baseLabel}<sup>${numStr.length}</sup>)</span>`
    : tn.curto;
  const denExib = td.truncado
    ? `${td.curto}<span class="t2-exp">(${baseLabel}<sup>${denStr.length}</sup>)</span>`
    : td.curto;

  const curto     = `${numExib}/${denExib}`;
  const completo2 = `${numStr}/${denStr}`;

  return tn.truncado || td.truncado
    ? `<span class="t2-frac-trunc" title="${completo2}">${curto}</span>`
    : curto;
}




/**
 * Gera os dados da Tabela 2.
 *
 * Identidades exatas comprovadas (ver 2026-04-07-padroes-componentes-tabela2.md):
 *   den_n      = p_n# (primorial)
 *   produto.num = φ(p_n#) (totiente de Euler do primorial)
 *   result.num = p_n# - φ(p_n#)
 *   GCD(result.num, result.den) = GCD(φ(p_n#), p_n#)
 */
function gerarTabela2(listaPrimos) {
  let resultadoAnterior = { num: 0n, den: 1n };
  let decimalAnterior = 0;
  let deltaAnterior = 0;

  // Acumula o primorial e o totiente para verificação
  let primorialAcum = 1n;    // p_n#
  let totienteAcum  = 1n;    // φ(p_n#) = ∏(p_i - 1)

  const linhas = listaPrimos.map((primo, i) => {
    const p = BigInt(primo);

    // Atualiza primorial e totiente
    primorialAcum = primorialAcum * p;
    totienteAcum  = totienteAcum  * (p - 1n);

    // Fator 1 = complemento do resultado anterior  (den - num) / den
    const fator1 = racComplemento(resultadoAnterior);

    // Fator 2 = (p - 1) / p
    const fator2 = { num: p - 1n, den: p };

    // Produto = fator1 × fator2  (sem simplificar)
    const produto = racMul(fator1, fator2);

    // Resultado = complemento do produto
    const resultado = racComplemento(produto);

    // ── Verificações das identidades exatas ──────────────────────────────
    // Esperamos: resultado.den == p_n#  e  produto.num == φ(p_n#)
    const primorialOk   = resultado.den === primorialAcum;
    const totienteOk    = produto.num   === totienteAcum;

    // Fator de simplificação = GCD(resultado) = GCD(φ(p#), p#)
    const gcdRes = gcdBigInt(resultado.num, resultado.den);
    const resultadoSimplificado = { num: resultado.num / gcdRes, den: resultado.den / gcdRes };
    const fatorSimplificacao = gcdRes;

    // Verifica se o fator de simplificação é ele mesmo um primorial
    // (hipótese H-TAB-001: GCD = p_k# para algum k < n)
    const ehPrimorial = verificarSePrimorial(fatorSimplificacao);

    const decimal = racToFloat(resultado);

    // Δ = cobertura adicionada neste passo
    const delta = decimal - decimalAnterior;

    // Δ ratio = Δ[n] / Δ[n-1]
    const deltaRatio = i === 0 ? null : delta / deltaAnterior;

    resultadoAnterior = resultado;
    decimalAnterior = decimal;
    deltaAnterior = delta;

    return {
      primo, fator1, fator2, produto, resultado,
      resultadoSimplificado, fatorSimplificacao,
      primorial: primorialAcum,
      totiente: totienteAcum,
      primorialOk, totienteOk,
      ehPrimorial,
      decimal, delta, deltaRatio,
    };
  });

  return linhas;
}

// Cache de primorials pequenos para verificação de H-TAB-001
const PRIMORIALS_CACHE = (() => {
  const set = new Set();
  let acc = 1n;
  // Gera primorials até ~10^30 (cobrindo dezenas de primos)
  const primos = [2n,3n,5n,7n,11n,13n,17n,19n,23n,29n,31n,37n,41n,43n,47n,
                  53n,59n,61n,67n,71n,73n,79n,83n,89n,97n];
  set.add(1n);
  for (const p of primos) {
    acc *= p;
    set.add(acc);
  }
  return set;
})();

function verificarSePrimorial(n) {
  return PRIMORIALS_CACHE.has(n);
}

function gcdBigInt(a, b) {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b !== 0n) {
    let t = b;
    b = a % b;
    a = t;
  }
  return a;
}



function limitar(valor, min, max) {
  return Math.min(max, Math.max(min, valor));
}

function formatarNumero(valor) {
  if (currentBase !== 10) {
    return formatarNumeroBase(Number(valor));
  }
  return Number(valor).toFixed(7);
}

function formatarNumeroBase(valor) {
  const negativo = valor < 0;
  const abs = Math.abs(valor);
  const parteInteira = Math.floor(abs);
  let fracaoRestante = abs - parteInteira;
  const intBaseStr = parteInteira.toString(currentBase);
  const digitos = [];
  for (let i = 0; i < 7; i += 1) {
    fracaoRestante *= currentBase;
    const digito = Math.floor(fracaoRestante);
    digitos.push(digito.toString(currentBase));
    fracaoRestante -= digito;
  }
  return `${negativo ? "-" : ""}${intBaseStr}.${digitos.join("")}`;
}

function formatarInteiroBase(n) {
  if (typeof n === "bigint") {
    return n < 0n ? `-${(-n).toString(currentBase)}` : n.toString(currentBase);
  }
  return n < 0 ? `-${Math.abs(n).toString(currentBase)}` : n.toString(currentBase);
}

function exibirInteiro(valor) {
  return currentBase !== 10 ? formatarInteiroBase(valor) : String(valor);
}

function erroAproximacao(totalInf, aproximacao) {
  return Math.abs(totalInf - aproximacao);
}

function normalizarLarguraColuna(valor) {
  return limitar(
    Math.round(Number(valor) || MATRIX_COL_WIDTH_DEFAULT),
    MATRIX_COL_WIDTH_MIN,
    MATRIX_COL_WIDTH_MAX,
  );
}

function aplicarLarguraColunas(valor, { persistir = false } = {}) {
  const largura = normalizarLarguraColuna(valor);
  const root = document.documentElement;
  const input = document.getElementById("matrix-width-input");
  const output = document.getElementById("matrix-width-output");

  root.style.setProperty("--matrix-col-width", `${largura}px`);

  if (input) {
    input.value = String(largura);
  }

  if (output) {
    output.value = `${largura}px`;
    output.textContent = `${largura}px`;
  }

  if (persistir) {
    try {
      window.localStorage.setItem(MATRIX_COL_WIDTH_KEY, String(largura));
    } catch (_erro) {
      // Ignora falhas de armazenamento local.
    }
  }
}

function restaurarLarguraColunas() {
  try {
    const salva = window.localStorage.getItem(MATRIX_COL_WIDTH_KEY);
    aplicarLarguraColunas(salva ?? MATRIX_COL_WIDTH_DEFAULT);
  } catch (_erro) {
    aplicarLarguraColunas(MATRIX_COL_WIDTH_DEFAULT);
  }
}

function gerarPrimosAte(limite) {
  const max = Math.max(2, Math.floor(Number(limite) || 100));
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

function produtoEscape(primosAnteriores) {
  return primosAnteriores.reduce((acc, primo) => acc * (1 - 1 / primo), 1);
}

function gerarTabelaLocal(listaPrimos) {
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
        total_primo: formatarNumero(totalPrimo),
        inf: formatarNumero(inf),
        total_inf: formatarNumero(totalInfAcumulado),
        aproximacao: formatarNumero(aproximacao),
        erro_aproximacao: formatarNumero(erro),
        "1 - total_inf": formatarNumero(1 - totalInfAcumulado),
        // "% primos vazio": formatarNumero(
        //   ((listaPrimos.length - 1) / listaPrimos.length) * 100,
        // ),
        "total_inf - 0.5": formatarNumero(totalInfAcumulado - 0.5),
      });
      continue;
    }

    for (let j = 0; j < primosAnteriores.length; j += 1) {
      const p = primosAnteriores[j];
      const antesDeP = primosAnteriores.slice(0, j);
      const densidade = (1 / q) * (1 / p) * produtoEscape(antesDeP);
      linha[p] = formatarNumero(densidade);
    }

    totalInfAcumulado += inf;

    linha.inf = formatarNumero(inf);
    linha.total_primo = formatarNumero(totalPrimo);
    linha.total_inf = formatarNumero(totalInfAcumulado);
    linha.aproximacao = formatarNumero(aproximacao);
    linha.erro_aproximacao = formatarNumero(
      erroAproximacao(totalInfAcumulado, aproximacao),
    );
    linha["1 - total_inf"] = formatarNumero(1 - totalInfAcumulado);
    // linha["% primos vazio"] = formatarNumero(
    //   ((listaPrimos.length - (i + 1)) / listaPrimos.length) * 100,
    // );
    linha["total_inf - 0.5"] = formatarNumero(totalInfAcumulado - 0.5);

    linhas.push({
      primo: q,
      ...linha,
    });
  }

  return linhas;
}

function aproximacaoTotalInf(x) {
  return 1 - EULER_GAMMA_EXP_NEG / Math.log(x);
}

function criarStats(pontos, limite) {
  const ultimo = pontos[pontos.length - 1];
  const primeiro = pontos[0];
  const stats = [
    { label: "X informado", value: exibirInteiro(limite) },
    {
      label: "Primeiro ponto",
      value: `${exibirInteiro(primeiro.primo)} -> ${formatarNumero(primeiro.totalInf)}`,
    },
    {
      label: "Ultimo ponto",
      value: `${exibirInteiro(ultimo.primo)} -> ${formatarNumero(ultimo.totalInf)}`,
    },
    { label: "Distancia ate 1", value: formatarNumero(1 - ultimo.totalInf) },
    { label: "Quantidade de primos", value: String(pontos.length) },
  ];

  const container = document.getElementById("stats");
  container.innerHTML = stats
    .map(
      (item) => `
        <article class="stat">
          <div class="stat-value">${item.value}</div>
          <div class="stat-label">${item.label}</div>
        </article>
      `,
    )
    .join("");
}

function preencherResumo(pontos) {
  const tbody = document.getElementById("rows");
  const total = pontos.length;
  tbody.innerHTML = pontos
    .map(
      (ponto, i) => `
        <tr>
          <td>${exibirInteiro(ponto.primo)}</td>
          <td>${formatarNumero(ponto.totalInf)}</td>
          <td>${formatarNumero(ponto.aproximacao)}</td>
          <td>${formatarNumero(erroAproximacao(ponto.totalInf, ponto.aproximacao))}</td>
          <td>${formatarNumero(1 - ponto.totalInf)}</td>
          <td>${(((total - i - 1) / total) * 100).toFixed(2)}%</td>
          <td>${formatarNumero(ponto.totalInf - 0.5)}</td>
        </tr>
      `,
    )
    .join("");
}

function preencherTabelaCompleta(tabela) {
  const head = document.getElementById("matrix-head");
  const body = document.getElementById("matrix-body");
  const colunasPrimos = tabela.map((linha) => linha.primo);
  const colunasFixas = [
    "total_primo",
    "inf",
    "total_inf",
    "aproximacao",
    "erro_aproximacao",
    "1 - total_inf",
    // "% primos vazio",
    "total_inf - 0.5",
  ];
  const colunas = [...colunasPrimos, ...colunasFixas];
  const totalFixas = colunasFixas.length;

  head.innerHTML = `
    <tr>
      <th>Primo</th>
      ${colunas
        .map((coluna, index) => {
          const ordemFixa =
            index >= colunas.length - totalFixas ? colunas.length - index : 0;
          const classeFixa = ordemFixa
            ? `matrix-fixed matrix-fixed-${ordemFixa}`
            : "";
          // Cabecalhos de primos sao inteiros; colunas fixas sao textos
          const rotulo =
            typeof coluna === "number" ? exibirInteiro(coluna) : coluna;
          return `<th class="${classeFixa}">${rotulo}</th>`;
        })
        .join("")}
    </tr>
  `;

  const totalLinhas = tabela.length;

  body.innerHTML = tabela
    .map((linha, i) => {
      const valores = colunas
        .map((coluna, index) => {
          const ordemFixa =
            index >= colunas.length - totalFixas ? colunas.length - index : 0;
          const classeFixa = ordemFixa
            ? `matrix-fixed matrix-fixed-${ordemFixa}`
            : "";

          // Coluna calculada: porcentagem de primos restantes no vazio
          // if (coluna === "% primos vazio") {
          //   const pct = ((totalLinhas - (i + 1)) / totalLinhas) * 100;
          //   return `<td class="${classeFixa}">${pct.toFixed(2)}%</td>`;
          // }

          const celula = linha[coluna];
          // Colunas de primos (inteiros) vs colunas de valores decimais
          let exibido = "";
          if (celula !== undefined && celula !== "") {
            if (typeof coluna === "number") {
              // Celulas da matriz de primos sao valores decimais
              exibido = formatarNumero(Number(celula));
            } else {
              exibido = formatarNumero(Number(celula));
            }
          }
          return `<td class="${classeFixa}">${exibido}</td>`;
        })
        .join("");

      return `
        <tr>
          <td>${exibirInteiro(linha.primo)}</td>
          ${valores}
        </tr>
      `;
    })
    .join("");
}

function obterDominioYPadrao(pontos) {
  const valoresY = pontos.flatMap((ponto) => [
    ponto.totalInf,
    ponto.aproximacao,
  ]);
  const minY = Math.min(...valoresY);
  const yPadding = (1 - minY) * 0.12 || 0.02;

  return {
    yMin: Math.max(0, minY - yPadding),
    yMax: 1,
  };
}

function criarVistaPadrao(pontos) {
  const dominio = obterDominioYPadrao(pontos);
  return {
    xStart: 0,
    xEnd: pontos.length - 1,
    yMin: dominio.yMin,
    yMax: dominio.yMax,
  };
}

function desenharGrafico(pontos, { resetView = false } = {}) {
  const svg = document.getElementById("chart");
  const width = 960;
  const height = 420;
  const margin = { top: 28, right: 28, bottom: 58, left: 76 };
  const plotWidth = width - margin.left - margin.right;
  const plotHeight = height - margin.top - margin.bottom;

  const view =
    !chartState ||
    resetView ||
    !chartState.allPontos ||
    chartState.allPontos.length !== pontos.length
      ? criarVistaPadrao(pontos)
      : chartState.view;

  const xStart = limitar(Math.round(view.xStart), 0, pontos.length - 1);
  const xEnd = limitar(Math.round(view.xEnd), xStart, pontos.length - 1);
  const visiblePoints = pontos.slice(xStart, xEnd + 1);
  const domainMin = limitar(view.yMin, 0, 1);
  const domainMax = limitar(view.yMax, domainMin + 0.02, 1);

  const xScale = (index) =>
    margin.left + (index / Math.max(visiblePoints.length - 1, 1)) * plotWidth;
  const yScale = (valor) =>
    margin.top +
    (1 - (valor - domainMin) / (domainMax - domainMin)) * plotHeight;

  const yTicks = 5;
  const grid = [];
  for (let i = 0; i <= yTicks; i += 1) {
    const value = domainMin + ((domainMax - domainMin) * i) / yTicks;
    const y = yScale(value);
    grid.push(`
      <line class="grid-line" x1="${margin.left}" y1="${y}" x2="${width - margin.right}" y2="${y}"></line>
      <text class="tick-label" x="${margin.left - 12}" y="${y + 4}" text-anchor="end">${formatarNumero(value)}</text>
    `);
  }

  const linePath = visiblePoints
    .map(
      (ponto, index) =>
        `${index === 0 ? "M" : "L"} ${xScale(index)} ${yScale(ponto.totalInf)}`,
    )
    .join(" ");

  const approxPath = visiblePoints
    .map(
      (ponto, index) =>
        `${index === 0 ? "M" : "L"} ${xScale(index)} ${yScale(ponto.aproximacao)}`,
    )
    .join(" ");

  const areaPath = [
    `M ${xScale(0)} ${height - margin.bottom}`,
    ...visiblePoints.map(
      (ponto, index) => `L ${xScale(index)} ${yScale(ponto.totalInf)}`,
    ),
    `L ${xScale(visiblePoints.length - 1)} ${height - margin.bottom}`,
    "Z",
  ].join(" ");

  const limitY = yScale(1);
  const labelStep = Math.max(1, Math.ceil(visiblePoints.length / 10));

  const xLabels = visiblePoints
    .map((ponto, index) => {
      const x = xScale(index);
      const mostrar =
        index % labelStep === 0 || index === visiblePoints.length - 1;
      return `
        <line class="grid-line" x1="${x}" y1="${margin.top}" x2="${x}" y2="${height - margin.bottom}"></line>
        ${mostrar ? `<text class="tick-label" x="${x}" y="${height - margin.bottom + 24}" text-anchor="middle">${exibirInteiro(ponto.primo)}</text>` : ""}
      `;
    })
    .join("");

  const points = visiblePoints
    .map((ponto, index) => {
      const x = xScale(index);
      const y = yScale(ponto.totalInf);
      const mostrar =
        index % labelStep === 0 || index === visiblePoints.length - 1;
      return `
        <circle class="point" cx="${x}" cy="${y}" r="5"></circle>
        ${mostrar ? `<text class="point-label" x="${x}" y="${y - 12}" text-anchor="middle">${formatarNumero(ponto.totalInf)}</text>` : ""}
      `;
    })
    .join("");

  const approxPoints = visiblePoints
    .map((ponto, index) => {
      const x = xScale(index);
      const y = yScale(ponto.aproximacao);
      return `<circle class="point point-approx" cx="${x}" cy="${y}" r="4"></circle>`;
    })
    .join("");

  const pontosMeta = visiblePoints.map((ponto, index) => ({
    primo: ponto.primo,
    totalInf: ponto.totalInf,
    aproximacao: ponto.aproximacao,
    x: xScale(index),
    yReal: yScale(ponto.totalInf),
    yApprox: yScale(ponto.aproximacao),
  }));

  svg.innerHTML = `
    <rect x="0" y="0" width="${width}" height="${height}" fill="transparent"></rect>
    ${grid.join("")}
    ${xLabels}
    <line class="axis-line" x1="${margin.left}" y1="${height - margin.bottom}" x2="${width - margin.right}" y2="${height - margin.bottom}"></line>
    <line class="axis-line" x1="${margin.left}" y1="${margin.top}" x2="${margin.left}" y2="${height - margin.bottom}"></line>
    <line class="limit-line" x1="${margin.left}" y1="${limitY}" x2="${width - margin.right}" y2="${limitY}"></line>
    <text class="limit-label" x="${width - margin.right - 4}" y="${limitY - 10}" text-anchor="end">limite = 1</text>
    <path class="series-area" d="${areaPath}"></path>
    <path class="series-line" d="${linePath}"></path>
    <path class="series-line-approx" d="${approxPath}"></path>
    ${points}
    ${approxPoints}
    <g id="hover-layer"></g>
    <text class="axis-label" x="${width / 2}" y="${height - 14}" text-anchor="middle">Primo da linha</text>
    <text class="axis-label" x="24" y="${height / 2}" text-anchor="middle" transform="rotate(-90 24 ${height / 2})">total_inf acumulado</text>
  `;

  chartState = {
    svg,
    tooltip: document.getElementById("chart-tooltip"),
    shell: svg.closest(".chart-shell"),
    hoverLayer: document.getElementById("hover-layer"),
    width,
    height,
    margin,
    pontos: pontosMeta,
    allPontos: pontos,
    view: {
      xStart,
      xEnd,
      yMin: domainMin,
      yMax: domainMax,
    },
  };
}

function renderizarTooltip(meta, clientX, clientY) {
  if (!chartState) {
    return;
  }

  const { tooltip, shell } = chartState;
  tooltip.hidden = false;
  tooltip.innerHTML = `
    <div class="chart-tooltip-title">Primo x = ${exibirInteiro(meta.primo)}</div>
    <div class="chart-tooltip-row"><span>Curva real</span><span>${formatarNumero(meta.totalInf)}</span></div>
    <div class="chart-tooltip-row"><span>Aproximacao</span><span>${formatarNumero(meta.aproximacao)}</span></div>
    <div class="chart-tooltip-row"><span>Erro da aproximacao</span><span>${formatarNumero(erroAproximacao(meta.totalInf, meta.aproximacao))}</span></div>
    <div class="chart-tooltip-row"><span>1 - total_inf</span><span>${formatarNumero(1 - meta.totalInf)}</span></div>
    <div class="chart-tooltip-row"><span>total_inf - 0.5</span><span>${formatarNumero(meta.totalInf - 0.5)}</span></div>
  `;

  const shellRect = shell.getBoundingClientRect();
  const tooltipRect = tooltip.getBoundingClientRect();
  let left = clientX - shellRect.left + 16;
  let top = clientY - shellRect.top + 16;

  if (left + tooltipRect.width > shellRect.width - 8) {
    left = shellRect.width - tooltipRect.width - 8;
  }

  if (top + tooltipRect.height > shellRect.height - 8) {
    top = shellRect.height - tooltipRect.height - 8;
  }

  tooltip.style.transform = `translate(${Math.max(8, left)}px, ${Math.max(8, top)}px)`;
}

function renderizarHover(meta) {
  if (!chartState) {
    return;
  }

  const { hoverLayer, height, margin } = chartState;
  hoverLayer.innerHTML = `
    <line class="hover-line" x1="${meta.x}" y1="${margin.top}" x2="${meta.x}" y2="${height - margin.bottom}"></line>
    <circle class="hover-point" cx="${meta.x}" cy="${meta.yReal}" r="7"></circle>
    <circle class="hover-point-approx" cx="${meta.x}" cy="${meta.yApprox}" r="6"></circle>
  `;
}

function esconderTooltip() {
  if (!chartState) {
    return;
  }

  chartState.tooltip.hidden = true;
  chartState.hoverLayer.innerHTML = "";
}

function resetarZoomGrafico() {
  if (!chartState || !chartState.allPontos) {
    return;
  }

  desenharGrafico(chartState.allPontos, { resetView: true });
  esconderTooltip();
}

function ajustarZoomHorizontal(ratio, factor) {
  if (!chartState) {
    return;
  }

  const total = chartState.allPontos.length;
  const spanAtual = chartState.view.xEnd - chartState.view.xStart + 1;
  const novoSpan = limitar(
    Math.round(spanAtual * factor),
    Math.min(3, total),
    total,
  );
  const ancora = chartState.view.xStart + ratio * Math.max(spanAtual - 1, 0);
  let novoStart = Math.round(ancora - ratio * Math.max(novoSpan - 1, 0));

  novoStart = limitar(novoStart, 0, Math.max(0, total - novoSpan));
  chartState.view.xStart = novoStart;
  chartState.view.xEnd = novoStart + novoSpan - 1;
  desenharGrafico(chartState.allPontos);
}

function ajustarZoomVertical(ratio, factor) {
  if (!chartState) {
    return;
  }

  const rangeAtual = chartState.view.yMax - chartState.view.yMin;
  const novoRange = limitar(rangeAtual * factor, 0.03, 1);
  const ancora = chartState.view.yMax - ratio * rangeAtual;
  let novoMax = ancora + ratio * novoRange;
  let novoMin = novoMax - novoRange;

  if (novoMin < 0) {
    novoMax -= novoMin;
    novoMin = 0;
  }

  if (novoMax > 1) {
    const excesso = novoMax - 1;
    novoMin -= excesso;
    novoMax = 1;
  }

  chartState.view.yMin = limitar(novoMin, 0, 0.98);
  chartState.view.yMax = limitar(novoMax, chartState.view.yMin + 0.02, 1);
  desenharGrafico(chartState.allPontos);
}

function lidarComZoomGrafico(event) {
  if (!chartState) {
    return;
  }

  event.preventDefault();
  const rect = chartState.svg.getBoundingClientRect();
  const xRatio = limitar((event.clientX - rect.left) / rect.width, 0, 1);
  const yRatio = limitar((event.clientY - rect.top) / rect.height, 0, 1);
  const factor = event.deltaY < 0 ? 0.85 : 1.18;

  if (event.shiftKey) {
    ajustarZoomVertical(yRatio, factor);
  } else {
    ajustarZoomHorizontal(xRatio, factor);
  }

  esconderTooltip();
}

function lidarComHoverGrafico(event) {
  if (!chartState) {
    return;
  }

  const { svg, width, height, margin, pontos } = chartState;
  const rect = svg.getBoundingClientRect();
  const xView = ((event.clientX - rect.left) / rect.width) * width;
  const yView = ((event.clientY - rect.top) / rect.height) * height;

  const dentroDoPlot =
    xView >= margin.left &&
    xView <= width - margin.right &&
    yView >= margin.top &&
    yView <= height - margin.bottom;

  if (!dentroDoPlot) {
    esconderTooltip();
    return;
  }

  let maisProximo = pontos[0];
  let menorDistancia = Math.abs(xView - maisProximo.x);

  for (let i = 1; i < pontos.length; i += 1) {
    const distancia = Math.abs(xView - pontos[i].x);
    if (distancia < menorDistancia) {
      maisProximo = pontos[i];
      menorDistancia = distancia;
    }
  }

  renderizarHover(maisProximo);
  renderizarTooltip(maisProximo, event.clientX, event.clientY);
}

function ativarAba(tab) {
  const botoes = document.querySelectorAll("[data-tab-target]");
  const paineis = document.querySelectorAll(".tab-panel");

  botoes.forEach((botao) => {
    const ativa = botao.dataset.tabTarget === tab;
    botao.classList.toggle("is-active", ativa);
    botao.setAttribute("aria-selected", ativa ? "true" : "false");
  });

  paineis.forEach((painel) => {
    const ativa = painel.id === `tab-panel-${tab}`;
    painel.classList.toggle("is-active", ativa);
    painel.hidden = !ativa;
  });

  if (tab !== "chart") {
    esconderTooltip();
  }
}

function normalizarPayload(payload, limiteSolicitado) {
  if (Array.isArray(payload)) {
    return {
      limite: limiteSolicitado,
      tabela: payload,
    };
  }

  if (payload && Array.isArray(payload.tabela)) {
    return {
      limite: payload.limite ?? limiteSolicitado,
      tabela: payload.tabela,
    };
  }

  throw new Error("Resposta da API em formato invalido.");
}

async function buscarTabelaNoServidor(limite) {
  const resposta = await fetch(`/api/tabela?x=${encodeURIComponent(limite)}`);
  const payload = await resposta.json();
  const normalizado = normalizarPayload(payload, limite);
  return normalizado;
}

function ultimaLinhaCorrespondeAoLimite(tabela, limite) {
  const primos = gerarPrimosAte(limite);
  const ultimoEsperado = primos[primos.length - 1];
  const ultimaLinha = tabela[tabela.length - 1];

  return Boolean(ultimaLinha) && ultimaLinha.primo === ultimoEsperado;
}

async function carregar(limite, limiteY = 50) {
  const limiteNormalizado = Math.max(2, Math.floor(Number(limite) || 100));
  let tabela;
  let limiteAplicado = limiteNormalizado;

  try {
    const normalizado = await buscarTabelaNoServidor(limiteNormalizado);

    if (
      normalizado.tabela.length > 0 &&
      ultimaLinhaCorrespondeAoLimite(normalizado.tabela, limiteNormalizado)
    ) {
      tabela = normalizado.tabela;
      limiteAplicado = normalizado.limite;
    }
  } catch (_erro) {
    tabela = undefined;
  }

  if (!tabela) {
    const primos = gerarPrimosAte(limiteNormalizado);
    tabela = gerarTabelaLocal(primos);
    limiteAplicado = limiteNormalizado;
  }

  if (tabela.length === 0) {
    throw new Error("Nenhum primo encontrado para esse limite.");
  }

  const pontos = tabela.map((linha) => ({
    primo: linha.primo,
    totalInf:
      linha.total_inf !== undefined
        ? Number(linha.total_inf)
        : Number(linha[linha.primo]),
    aproximacao: aproximacaoTotalInf(linha.primo),
  }));

  criarStats(pontos, limiteAplicado);
  preencherResumo(pontos);
  preencherTabelaCompleta(tabela);
  desenharGrafico(pontos, { resetView: true });

  // Tabela 2, Tabela 3, Tabela 4 e Tabela 5
  const primos2 = gerarPrimosAte(limiteAplicado);
  const dados2 = gerarTabela2(primos2);
  preencherTabela2(dados2);
  preencherTabela3(primos2, limiteY);
  preencherTabela4(primos2, limiteY, limiteAplicado);
  preencherTabela5(primos2, limiteAplicado);
  preencherTabela6();
}

// ── Renderização Tabela 2 ────────────────────────────────────────────────────
// Nota: p# (Primorial), φ(p#) e MDC foram removidos da exibição.
// Identidades p# e φ confirmadas para todos os primos.
// H-TAB-001 (MDC é primorial) refutada: falha em p=23 e p≥47.
// Os dados continuam sendo calculados em gerarTabela2 para pesquisa futura.
function preencherTabela2(linhas) {
  const head = document.getElementById("tabela2-head");
  const body = document.getElementById("tabela2-body");

  if (!head || !body) return;

  head.innerHTML = `
    <tr>
      <th class="t2-th-primo">n (Primo)</th>
      <th class="t2-th">Fator 1<br><span class="t2-th-sub">residual anterior</span></th>
      <th class="t2-th">Fator 2<br><span class="t2-th-sub">(p&minus;1) / p</span></th>
      <th class="t2-th t2-th-pattern">Produto<br><span class="t2-th-sub">&phi;(p#) / p#</span></th>
      <th class="t2-th">Resultado<br><span class="t2-th-sub">1 &minus; (f1 &times; f2)</span></th>
      <th class="t2-th">Simplificado<br><span class="t2-th-sub">irredutivel (&divide;fator)</span></th>
      <th class="t2-th">Decimal</th>
      <th class="t2-th">&Delta;<br><span class="t2-th-sub">cobertura adicionada</span></th>
      <th class="t2-th">&Delta; ratio</th>
    </tr>
  `;

  body.innerHTML = linhas
    .map((linha, i) => {
      const n = i + 1;
      const f1      = racToString(linha.fator1);
      const f2      = racToString(linha.fator2);
      const res     = racToString(linha.resultado);
      const f1Full  = racToString(linha.fator1,   { completo: true });
      const f2Full  = racToString(linha.fator2,   { completo: true });
      const resFull = racToString(linha.resultado, { completo: true });

      const resSimpl     = racToString(linha.resultadoSimplificado);
      const resSimplFull = racToString(linha.resultadoSimplificado, { completo: true });

      const baseLabel = currentBase.toString();

      // ── fator de simplificação ──────────────────────────────────
      const fatorBase  = linha.fatorSimplificacao.toString(currentBase);
      const fatorTrunc = truncarNumero(fatorBase);
      const fatorExib  = fatorTrunc.truncado
        ? `${fatorTrunc.curto}<span class="t2-exp">(${baseLabel}<sup>${fatorBase.length}</sup>)</span>`
        : fatorTrunc.curto;
      const fatorDom = fatorTrunc.truncado
        ? `<span class="t2-frac-trunc" title="÷ ${fatorBase}">÷ ${fatorExib}</span>`
        : `÷ ${fatorExib}`;

      // ── produto bruto: φ(p#)/p# ─────────────────────────────────
      const produtoStr = racToString(linha.produto);

      const dec    = formatarNumero(linha.decimal);
      const delta  = formatarNumero(linha.delta);
      const dRatio = linha.deltaRatio !== null ? formatarNumero(linha.deltaRatio) : '—';

      const expr      = `1 − (${f1Full} × ${f2Full}) = ${resFull}`;
      const exprSimpl = `${resFull} ÷ ${fatorBase} = ${resSimplFull}`;

      return `
        <tr class="t2-row">
          <td class="t2-primo">n=${exibirInteiro(n)}&ensp;(p=${exibirInteiro(linha.primo)})</td>
          <td class="t2-cel t2-f1"><span class="t2-frac-inline">${f1}</span></td>
          <td class="t2-cel t2-f2"><span class="t2-frac-inline">${f2}</span></td>
          <td class="t2-cel t2-pattern" title="produto bruto = φ(p#)/p#">
            <span class="t2-frac-inline">${produtoStr}</span>
          </td>
          <td class="t2-cel t2-res" title="${expr}"><span class="t2-frac-inline t2-res-frac">${res}</span></td>
          <td class="t2-cel t2-res" title="${exprSimpl}">
            <span class="t2-frac-inline">${resSimpl}</span><br>
            <span class="t2-th-sub" style="font-size:0.85em;opacity:0.8">${fatorDom}</span>
          </td>
          <td class="t2-cel t2-dec">${dec}</td>
          <td class="t2-cel t2-delta">${delta}</td>
          <td class="t2-cel t2-dratio">${dRatio}</td>
        </tr>
      `;
    })
    .join("");
}

// ── Renderização Tabela 3 ────────────────────────────────────────────────────
function obterFatoracao(val) {
  let v = Number(val);
  if (v <= 1) return "";
  let fatores = [];
  let d = 2;
  while (v % d === 0) { fatores.push(d); v /= d; }
  d = 3;
  while (d * d <= v) {
    while (v % d === 0) { fatores.push(d); v /= d; }
    d += 2;
  }
  if (v > 1) fatores.push(v);
  if (fatores.length === 1) return fatores[0];
  return fatores.map(n => exibirInteiro(n)).join(" &times; ");
}

function renderizarNoArvore(valorStr, ady, refPrimos, prof = 0) {
  let isPrime = refPrimos.has(valorStr) || valorStr === "1" || valorStr === "0";
  let pclass = isPrime ? 'color: var(--accent-color); font-weight: bold;' : 'color: var(--text-color);';
  let decora = isPrime ? '' : 'text-decoration: line-through; opacity: 0.5;';
  let sufix = isPrime ? '' : ` <i style="font-size: 0.85em; opacity: 0.8; font-weight: normal; margin-left:8px;">(${obterFatoracao(valorStr)})</i>`;
  const displayVal = exibirInteiro(Number(valorStr));
  const label = `<span style="${pclass}"><span style="${decora}">${displayVal}</span>${sufix}</span>`;
  const filhos = ady[valorStr] || [];

  filhos.sort((a,b) => Number(a) - Number(b));

  if (filhos.length === 0) {
    return `<div style="margin-left: ${prof === 0 ? 0 : 24}px; padding: 4px 0; font-family: monospace;">${prof === 0 ? '' : '└── '}${label}</div>`;
  }

  let html = `<details ${prof < 3 ? 'open' : ''} style="margin-left: ${prof === 0 ? 0 : 24}px; padding: 2px 0; font-family: monospace;">`;
  html += `<summary style="cursor:pointer; user-select:none;">${prof === 0 ? '' : '├── '}${label}</summary>`;
  html += `<div style="border-left: 1px dashed var(--border-color); margin-left: 6px;">`;
  for (let f of filhos) {
    html += renderizarNoArvore(f, ady, refPrimos, prof + 1);
  }
  html += `</div></details>`;
  return html;
}

function renderizarNoArvoreFormula(valorStr, ady, refPrimos, nodeBaseMap, prof = 0) {
  let isPrime = refPrimos.has(valorStr) || valorStr === "1" || valorStr === "0";
  let pclass = isPrime ? 'color: var(--accent-color); font-weight: bold;' : 'color: var(--text-color);';
  let decora = isPrime ? '' : 'text-decoration: line-through; opacity: 0.5;';
  
  let formulaStr = "";
  const info = nodeBaseMap.get(valorStr);
  if (info) {
    let base = info.base;
    let remainder = info.remainder % base; // normalize to [0, base)
    if (remainder < 0) remainder += base;
    if (remainder === 0) {
      formulaStr = ` <span style="color: var(--text-color); opacity: 0.7; font-weight: normal;">(${base}n)</span>`;
    } else if (remainder > base / 2) {
      formulaStr = ` <span style="color: var(--text-color); opacity: 0.7; font-weight: normal;">(${base}n &minus; ${base - remainder})</span>`;
    } else {
      formulaStr = ` <span style="color: var(--text-color); opacity: 0.7; font-weight: normal;">(${base}n + ${remainder})</span>`;
    }
  }

  let sufix = isPrime ? '' : ` <i style="font-size: 0.85em; opacity: 0.8; font-weight: normal; margin-left:8px;">(${obterFatoracao(valorStr)})</i>`;
  const displayVal = exibirInteiro(Number(valorStr));
  const label = `<span style="${pclass}"><span style="${decora}">${displayVal}</span>${formulaStr}${sufix}</span>`;
  const filhos = ady[valorStr] || [];

  filhos.sort((a,b) => Number(a) - Number(b));

  if (filhos.length === 0) {
    return `<div style="margin-left: ${prof === 0 ? 0 : 24}px; padding: 4px 0; font-family: monospace;">${prof === 0 ? '' : '└── '}${label}</div>`;
  }

  let html = `<details ${prof < 3 ? 'open' : ''} style="margin-left: ${prof === 0 ? 0 : 24}px; padding: 2px 0; font-family: monospace;">`;
  html += `<summary style="cursor:pointer; user-select:none;">${prof === 0 ? '' : '├── '}${label}</summary>`;
  html += `<div style="border-left: 1px dashed var(--border-color); margin-left: 6px;">`;
  for (let f of filhos) {
    html += renderizarNoArvoreFormula(f, ady, refPrimos, nodeBaseMap, prof + 1);
  }
  html += `</div></details>`;
  return html;
}

function renderizarNoArvoreDetalhada(valorStr, adyLines, refPrimos, prof = 0, linkTxt = '') {
  let isPrime = refPrimos.has(valorStr) || valorStr === "1" || valorStr === "0";
  let pclass = isPrime ? 'color: var(--accent-color); font-weight: bold;' : 'color: var(--text-color);';
  let decora = isPrime ? '' : 'text-decoration: line-through; opacity: 0.5;';
  let sufix = isPrime ? '' : ` <i style="font-size: 0.85em; opacity: 0.8; font-weight: normal; margin-left:8px;">(${obterFatoracao(valorStr)})</i>`;
  const displayVal = exibirInteiro(Number(valorStr));
  let finalNodeLabel = `<span style="${pclass}"><span style="${decora}">${displayVal}</span>${sufix}</span>`;
  
  const linkLabel = prof > 0 ? `<span style="font-size:0.85rem; color:var(--text-color); opacity:0.6; margin-right:6px; font-family:monospace;">[${linkTxt}] ━▶</span>` : '';
  const label = linkLabel + finalNodeLabel;

  const filhos = adyLines[valorStr] || [];
  filhos.sort((a,b) => Number(a.f) - Number(b.f));

  if (filhos.length === 0) {
    return `<div style="margin-left: ${prof === 0 ? 0 : 36}px; padding: 4px 0; font-family: monospace;">${prof === 0 ? '' : '└── '}${label}</div>`;
  }

  let html = `<details ${prof < 3 ? 'open' : ''} style="margin-left: ${prof === 0 ? 0 : 36}px; padding: 2px 0; font-family: monospace;">`;
  html += `<summary style="cursor:pointer; user-select:none;">${prof === 0 ? '' : '├── '}${label}</summary>`;
  html += `<div style="border-left: 1px dashed var(--border-color); margin-left: 6px;">`;
  for (let fObj of filhos) {
    html += renderizarNoArvoreDetalhada(fObj.f, adyLines, refPrimos, prof + 1, fObj.link);
  }
  html += `</div></details>`;
  return html;
}

function preencherArvoreMatrioskas(listaPrimos, bases) {
  const container = document.getElementById("tabela3-arvore-container");
  const containerFormula = document.getElementById("tabela3-arvore-formula-container");
  const containerLinhas = document.getElementById("tabela3-arvore-linhas-container");
  const matrizHead = document.getElementById("tabela3-matriz-head");
  const matrizBody = document.getElementById("tabela3-matriz-body");
  
  if (!container) return;

  let refPrimos = new Set(listaPrimos.map(p => p.toString()));
  let ady = {};
  let adyLines = {};
  let parentMap = new Map();
  let nodeBaseMap = new Map(); // maps nodeKey -> { base, remainder }
  let processados = new Set();
  let fila = [];
  
  for (let pNum of listaPrimos) {
    if (pNum > 3) fila.push(BigInt(pNum));
  }

  while (fila.length > 0) {
    let pBig = fila.pop();
    let pKey = pBig.toString();
    if (processados.has(pKey)) continue;
    processados.add(pKey);

    let b = bases.findIndex(base => pBig < base.val);
    if (b === -1) b = bases.length;
    let bIndex = b - 1;
    if (bIndex < 0) continue;
    
    let bVal = bases[bIndex].val;
    let parent = pBig % bVal;
    let parentKey = parent.toString();

    parentMap.set(pKey, parentKey);
    
    // Store formula info: initially use the next primorial as spoke base
    // (will be corrected in a second pass for nodes that inherit parent's spoke)
    let nextPrimorial = b < bases.length ? Number(bases[b].val) : 0;
    if (nextPrimorial > 0) {
      let rem = Number(pBig) % nextPrimorial;
      nodeBaseMap.set(pKey, { base: nextPrimorial, remainder: rem });
    } else {
      nodeBaseMap.set(pKey, { base: Number(bVal), remainder: Number(parent) });
    }

    if (!ady[parentKey]) ady[parentKey] = [];
    if (!ady[parentKey].includes(pKey)) {
      ady[parentKey].push(pKey);
    }

    if (!adyLines[parentKey]) adyLines[parentKey] = [];
    if (!adyLines[parentKey].find(x => x.f === pKey)) {
      let k = (pBig - parent) / bVal; 
      let bLabel = exibirInteiro(Number(bVal));
      let kLabel = exibirInteiro(Number(k));
      let strLigacao = `<span title="Valor do Filho = Pai + (${kLabel} saltos lógicos do ciclo da Base ${bLabel})"> + (${kLabel} &times; <b>${bLabel}</b>)</span>`; 
      if (bIndex === 0) strLigacao = `<span title="Avaliação via Resto (Num % 2)">mod <b>${bLabel}</b></span>`;
      adyLines[parentKey].push({ f: pKey, link: strLigacao });
    }
    
    if (parent > 3n && !processados.has(parentKey)) {
      fila.push(parent);
    }
  }

  // Second pass: propagate parent's formula to children that belong to the same spoke.
  // If a node's tree-parent has a formula {base, remainder} and node_value % base == remainder,
  // then the node belongs to the parent's spoke and should inherit that formula.
  // Example: 257 has parent 47 via base 210. Parent 47's formula is {base:210, remainder:47}.
  // 257 % 210 = 47 == remainder → 257 inherits (210n + 47).
  for (const [nodeKey, parentKey] of parentMap) {
    const parentInfo = nodeBaseMap.get(parentKey);
    if (parentInfo) {
      const nodeVal = Number(nodeKey);
      if (nodeVal % parentInfo.base === parentInfo.remainder) {
        nodeBaseMap.set(nodeKey, { base: parentInfo.base, remainder: parentInfo.remainder });
      }
    }
  }

  let html = ``;
  let htmlFormula = ``;
  let htmlDetalhado = ``;
  if (ady["0"]) {
    html += renderizarNoArvore("0", ady, refPrimos, 0);
    htmlFormula += renderizarNoArvoreFormula("0", ady, refPrimos, nodeBaseMap, 0);
    htmlDetalhado += renderizarNoArvoreDetalhada("0", adyLines, refPrimos, 0, "");
  }
  if (ady["1"]) {
    html += renderizarNoArvore("1", ady, refPrimos, 0);
    htmlFormula += renderizarNoArvoreFormula("1", ady, refPrimos, nodeBaseMap, 0);
    htmlDetalhado += renderizarNoArvoreDetalhada("1", adyLines, refPrimos, 0, "");
  } else if (!ady["0"]) {
    html += `<p style="opacity: 0.5">Sem malha suficiente para organizar os nós. Diminua o X ou verifique intersecções.</p>`;
    htmlFormula += `<p style="opacity: 0.5">Sem malha suficiente para organizar os nós. Diminua o X ou verifique intersecções.</p>`;
    htmlDetalhado += `<p style="opacity: 0.5">Sem malha suficiente para organizar os nós. Diminua o X ou verifique intersecções.</p>`;
  }
  container.innerHTML = html;
  if(containerFormula) containerFormula.innerHTML = htmlFormula;
  if(containerLinhas) containerLinhas.innerHTML = htmlDetalhado;

  if (matrizHead && matrizBody) {
    function getGraphDepth(vStr) {
      if (vStr === "0" || vStr === "1" || vStr === "2" || vStr === "3") return 0;
      let depth = 0;
      let curr = vStr;
      while(curr && curr !== "1" && curr !== "0" && curr !== "2" && curr !== "3") {
         depth++;
         curr = parentMap.get(curr);
         if (!curr) break;
      }
      return depth;
    }

    let allTokensSet = new Set(Array.from(processados));
    allTokensSet.add("1");
    allTokensSet.add("2");
    allTokensSet.add("3");
    let allProcessedTokens = Array.from(allTokensSet).map(Number).sort((a,b) => a - b);
    let maxDepth = Math.max(...allProcessedTokens.map(n => getGraphDepth(n.toString())));

    let ths = [];
    for(let i=0; i <= maxDepth; i++) {
       ths.push(`<th class="t2-th" style="width:1px; white-space:nowrap; padding:4px 12px; text-align:left;">L${i}</th>`);
    }
    matrizHead.innerHTML = `<style>
        .mtx-row[class*="hidden-by-"] { display: none !important; }
        #tabela3-matriz-body td, #tabela3-matriz-head th { background: transparent !important; }
        .t2-table { background: transparent !important; }
    </style><tr>` + ths.join("") + `<th class="t2-th" style="width:100%;"></th></tr>`;

    window._matrizAdyFlat = ady; // Reinicia a cada render para evitar dados obsoletos
    
    matrizBody.innerHTML = allProcessedTokens.map(nNum => {
       let nStr = nNum.toString();
       let depth = getGraphDepth(nStr);
       
       let cols = [];
       for(let i=0; i <= maxDepth; i++) {
         if (i === depth) {
            let isP = refPrimos.has(nStr) || nStr === "1" || nStr === "0" || nStr === "2" || nStr === "3";
            let color = isP ? 'var(--accent-color)' : 'var(--text-color)';
            let fw = isP ? 'bold' : 'normal';
            let tDecor = (!isP) ? 'text-decoration:line-through; opacity:0.5;' : '';
            
            let hasChildren = ady[nStr] && ady[nStr].length > 0;
            let arrowHtml = hasChildren ? `<span style="cursor:pointer; display:inline-block; margin-right:4px; font-size:0.7em; color:var(--text-color); opacity:0.7;" onclick="toggleMatrixNode('${nStr}', this)" data-collapsed="false">▼</span>` : `<span style="display:inline-block; width:14px;"></span>`;

            cols.push(`<td class="t2-cel" style="padding:2px 12px; border-bottom:1px solid var(--border-color); text-align:left; white-space:nowrap; width:1px;">
              <div style="display:flex; align-items:center;">
                  ${arrowHtml} <span id="mtx-val-${nStr}" style="color:${color}; font-weight:${fw}; ${tDecor}">${exibirInteiro(Number(nStr))}</span>
              </div>
            </td>`);
         } else {
            cols.push(`<td class="t2-cel" style="padding:2px 12px; border-bottom:1px solid var(--border-color); width:1px;"></td>`);
         }
       }
       return `<tr class="mtx-row" data-node="${nStr}" style="transition: background 0.1s;" onmouseover="this.style.background='rgba(255,255,255,0.05)'" onmouseout="this.style.background='transparent'">${cols.join('')}<td style="border-bottom:1px solid var(--border-color); width:100%;"></td></tr>`;
    }).join("");
    // Não chama drawMatrizSvgLines aqui — o painel está hidden neste momento.
    // As linhas são redesenhadas via requestAnimationFrame quando o subtab é clicado.
  }
}

window.drawMatrizSvgLines = function() {
    let svg = document.getElementById("matriz-svg-layer");
    if (!svg) return;

    // container = div position:relative (pai direto do SVG e da tabela)
    let container = svg.parentElement;

    let adyMap = window._matrizAdyFlat;
    if (!adyMap || Object.keys(adyMap).length === 0) return;

    // Dimensiona o SVG para cobrir toda área interna
    svg.style.width  = container.scrollWidth  + 'px';
    svg.style.height = container.scrollHeight + 'px';

    /**
     * Calcula a posição de `el` no espaço de coordenadas do `container`.
     * Usa offsetTop/offsetLeft (scroll-invariante): as coordenadas resultantes
     * são as mesmas independente de quanto a página ou o painel interno rolaram.
     * Ao subtrair o scrollTop/scrollLeft de cada offsetParent intermediário,
     * corrige o deslocamento causado por containers internos com overflow:auto.
     */
    function posNoContainer(el) {
        let top = 0, left = 0;
        let cur = el;
        while (cur && cur !== container) {
            top  += cur.offsetTop;
            left += cur.offsetLeft;
            let parent = cur.offsetParent;
            // Se houver um offsetParent intermediário (ex: scrollWrapper com overflow),
            // subtrair o scroll dele para obter coordenadas no espaço do container
            if (parent && parent !== container) {
                top  -= parent.scrollTop  || 0;
                left -= parent.scrollLeft || 0;
            }
            cur = parent;
        }
        return {
            top,
            left,
            right:  left + el.offsetWidth,
            height: el.offsetHeight,
        };
    }

    let html = '';

    for (let p in adyMap) {
        let spanP = document.getElementById(`mtx-val-${p}`);
        if (!spanP) continue;
        let trP = spanP.closest("tr");
        if (trP && getComputedStyle(trP).display === 'none') continue;

        let pPos = posNoContainer(spanP);
        let px = pPos.right;
        let py = pPos.top + pPos.height / 2;

        for (let c of adyMap[p]) {
            let spanC = document.getElementById(`mtx-val-${c}`);
            if (!spanC) continue;
            let trC = spanC.closest("tr");
            if (trC && getComputedStyle(trC).display === 'none') continue;

            let cPos = posNoContainer(spanC);
            let cx = cPos.left - 12;
            let cy = cPos.top + cPos.height / 2;

            let dx = Math.abs(cx - px) * 0.45;
            html += `<path d="M ${px} ${py} C ${px+dx} ${py}, ${cx-dx} ${cy}, ${cx} ${cy}" stroke="rgba(180,79,34,0.4)" fill="none" stroke-width="1.5" />`;
        }
    }
    svg.innerHTML = html;
};

window.toggleMatrixNode = function(nodeKey, btn) {
    let isCollapsed = btn.getAttribute('data-collapsed') === 'true';
    let newCollapsed = !isCollapsed;
    btn.setAttribute('data-collapsed', newCollapsed.toString());
    btn.innerHTML = newCollapsed ? '▶' : '▼';

    let tbody = document.getElementById("tabela3-matriz-body");
    let adyMap = window._matrizAdyFlat;
    
    let descendants = [];
    function getDesc(n) {
        if (!adyMap[n]) return;
        for(let f of adyMap[n]) {
           descendants.push(f);
           getDesc(f);
        }
    }
    getDesc(nodeKey);

    for(let d of descendants) {
        let tr = tbody.querySelector(`tr[data-node="${d}"]`);
        if (tr) {
           if (newCollapsed) {
              tr.classList.add(`hidden-by-${nodeKey}`);
           } else {
              tr.classList.remove(`hidden-by-${nodeKey}`);
           }
        }
    }
    
    if (window.drawMatrizSvgLines) window.drawMatrizSvgLines();
};

function preencherTabela3(listaPrimos, limiteY = 50) {
  const head = document.getElementById("tabela3-head");
  const body = document.getElementById("tabela3-body");

  if (!head || !body) return;

  const primosParaBases = gerarPrimosAte(limiteY);
  const bases = [];
  let currentPrimorial = 1n;
  primosParaBases.forEach((p, idx) => {
    currentPrimorial *= BigInt(p);
    bases.push({
      // Usamos exibirInteiro para respeitar o octalMode no rótulo da Base se desejar, mas como são nomes de bases, melhor manter string ou formatado.
      label: `Base ${currentPrimorial} (P<sub>${idx+1}</sub>#)`,
      val: currentPrimorial
    });
  });

  head.innerHTML = `
    <tr>
      <th class="t2-th-primo">n (Primo)</th>
      ${bases.map(b => `<th class="t2-th">${b.label}</th>`).join("")}
    </tr>
  `;

  body.innerHTML = listaPrimos.map((primo, i) => {
    const p = BigInt(primo);
    const n = i + 1;

    const cols = bases.map(b => {
      const rem = p % b.val;
      let exibido = rem === p ? "" : exibirInteiro(Number(rem));
      return `<td class="t2-cel" style="text-align: center;">${exibido}</td>`;
    });

    return `
      <tr>
        <td class="t2-cel-primo">n=${n} (p=<strong>${exibirInteiro(primo)}</strong>)</td>
        ${cols.join("")}
      </tr>
    `;
  }).join("");

  preencherArvoreMatrioskas(listaPrimos, bases);
}

function preencherTabela4(listaPrimos, limiteY = 50, limiteX = 100) {
  const headPrimos = document.getElementById("tabela4-primos-head");
  const bodyPrimos = document.getElementById("tabela4-primos-body");
  const headCompleta = document.getElementById("tabela4-completa-head");
  const bodyCompleta = document.getElementById("tabela4-completa-body");

  if (!headPrimos || !bodyPrimos || !headCompleta || !bodyCompleta) return;


  const primosParaBases = gerarPrimosAte(limiteY);
  const bases = [];
  let currentPrimorial = 1n;
  primosParaBases.forEach((p, idx) => {
    currentPrimorial *= BigInt(p);
    let strBase = currentBase !== 10 ? currentPrimorial.toString(currentBase) : String(currentPrimorial);
    bases.push({
      label: `Base ${strBase} (P<sub>${idx+1}</sub>#)`,
      val: currentPrimorial
    });
  });

  const basesRev = [...bases].reverse();

  // Encontrar a maior base primorial que cabe nos candidatos
  const maiorBase = bases[bases.length - 1].val;

  // Set de primos para lookup rápido
  const primosSet = new Set(listaPrimos);

  // Gerar TODOS os candidatos da roda até limiteX
  const limiteLoop = Math.max(limiteX, listaPrimos[listaPrimos.length - 1] || limiteX);
  
  // A "Roda" (para fins de lixo na visão absoluta) costuma ser Base 30 (2, 3, 5)
  // Como o usuário pontuou que "lixo não tem a ver com Y", fixamos a raiz do crivo gerador.
  const raizesCrivo = [2, 3];
  
  let candidatos = [];

  // Incluir as raízes do crivo e todos os primos que porventura sejam base mas não "raiz do lixo"
  const rootsAndBases = new Set([...raizesCrivo, ...primosParaBases]);
  for (let p of rootsAndBases) {
    if (primosSet.has(p)) {
      candidatos.push({ num: p, isPrime: true, isRoot: true });
    }
  }

  // Iterar de 2 até limiteX para achar os outros candidatos (coprimos à Roda base 30)
  for (let n = 2; n <= limiteLoop; n++) {
    if (rootsAndBases.has(n)) continue;
    let coprimo = n % 2 !== 0; 
    if (coprimo) {
      for (let r of raizesCrivo) {
        if (n % r === 0) {
           coprimo = false;
           break;
        }
      }
    }
    
    if (coprimo) {
      candidatos.push({ num: n, isPrime: primosSet.has(n), isRoot: false });
    }
  }
  // Ordenar por valor
  candidatos.sort((a, b) => a.num - b.num);

  // Encontrar menor fator para compostos
  function menorFator(n) {
    for (let p of listaPrimos) {
      if (p * p > n) break;
      if (n % p === 0) return p;
    }
    return n;
  }

  const candidatosPrimos = candidatos.filter(c => c.isPrime || c.isRoot);
  // A aba 'Completa' mostra todos os candidatos interpolados (primos e compostos órfãos)
  const candidatosCompleta = candidatos;

  const renderHeader = (isCompleta) => {
    let totalLixo = candidatos.filter(c => !c.isPrime && !c.isRoot).length;
    let subtitulo = !isCompleta 
      ? `<span style="color:#4fc3f7;">&#9632;</span> Primos exibidos: ${candidatosPrimos.length}`
      : `<span style="color:#4fc3f7;">&#9632;</span> Primos: ${candidatosPrimos.length} &nbsp;|&nbsp; <span style="color:#ff5252;">&#9632;</span> Compostos Órfãos: ${totalLixo} (${((totalLixo/candidatos.length)*100).toFixed(1)}%)`;

    return `
      <tr>
        <th class="t2-th-primo" style="text-align: left;">Candidato</th>
        ${bases.map(b => `<th class="t2-th">${b.label}</th>`).join("")}
        <th class="t2-th">Semente</th>
        <th class="t2-th">Status</th>
      </tr>
      <tr>
        <td colspan="${bases.length + 3}" style="padding:8px 12px; font-size:0.85em; opacity:0.8; border-bottom:1px solid var(--border-color);">
          Roda Base ${currentBase !== 10 ? maiorBase.toString(currentBase) : maiorBase.toString()} &nbsp;|&nbsp;
          ${subtitulo}
        </td>
      </tr>
    `;
  };

  headPrimos.innerHTML = renderHeader(false);
  headCompleta.innerHTML = renderHeader(true);

  const renderBody = (items) => items.map((c) => {
    const p = BigInt(c.num);
    let pStr = currentBase !== 10 ? p.toString(currentBase) : String(p);

    let rowStyle = '';
    let statusCell = '';
    
    if (c.isRoot) {
      rowStyle = 'background: rgba(79,195,247,0.08);';
      statusCell = `<td class="t2-cel" style="color:#4fc3f7; font-weight:bold;">Raiz</td>`;
    } else if (c.isPrime) {
      rowStyle = '';
      statusCell = `<td class="t2-cel" style="color:#4fc3f7;">&#10003; Primo</td>`;
    } else {
      let mf = menorFator(c.num);
      let other = c.num / mf;
      rowStyle = 'background: rgba(255,82,82,0.12); border-left: 3px solid #ff5252;';
      statusCell = `<td class="t2-cel" style="color:#ff5252; font-weight:bold;" title="${mf} × ${other}">&#10007; ${mf}×${other}</td>`;
    }

    let labelCell = c.isPrime
      ? `<td class="t2-primo" style="text-align: left;"><strong>${pStr}</strong></td>`
      : `<td class="t2-primo" style="text-align: left; opacity:0.8;"><strong>${pStr}</strong></td>`;

    let coefsHtml = [];
    let curr = p;
    for (let b of basesRev) {
      if (p === 2n && b.val === 2n) {
        // Exceção especial para o número 2: formatado como 1 + 1 para manter a semente = 1
        coefsHtml.push(`<td class="t2-cel" style="color:var(--text-color);"><b>1</b></td>`);
        curr = 1n;
      } else if (curr >= b.val) {
        let r = curr % b.val;
        let k = (curr - r) / b.val;
        let bLabel = currentBase !== 10 ? b.val.toString(currentBase) : String(b.val);
        let kLabel = currentBase !== 10 ? k.toString(currentBase) : String(k);
        // let cellColor = c.isPrime ? 'var(--text-color)' : '#ff8a80';
        let cellColor ='var(--text-color)';
        coefsHtml.push(`<td class="t2-cel" style="color:${cellColor};"><b>${kLabel}</b> &times; ${bLabel}</td>`);
        curr = r;
      } else {
        coefsHtml.push(`<td class="t2-cel" style="opacity: 0.15;">&mdash;</td>`);
      }
    }
    coefsHtml.reverse();

    let sementeStr = currentBase !== 10 ? curr.toString(currentBase) : String(curr);
    let colorSem = curr === 1n ? (c.isPrime ? 'var(--accent-color)' : '#ff5252') : '#ff9800';
    let sementeCell = `<td class="t2-cel" style="color:${colorSem}; font-weight:bold;">+ ${sementeStr}</td>`;

    return `<tr class="t2-row" style="${rowStyle}">${labelCell}${coefsHtml.join("")}${sementeCell}${statusCell}</tr>`;
  }).join("");

  bodyPrimos.innerHTML = renderBody(candidatosPrimos);
  bodyCompleta.innerHTML = renderBody(candidatosCompleta);
}


function preencherTabela5(listaPrimos, limiteX) {
  const body = document.getElementById("tabela5-body");
  if (!body) return;

  const pares = [];
  const validPrimos = listaPrimos.filter(p => p >= 5);
  for (let i = 0; i < validPrimos.length; i++) {
    for (let j = i; j < validPrimos.length; j++) {
      let N = Number(validPrimos[i]) * Number(validPrimos[j]);
      if (N <= limiteX) {
        pares.push({ p: Number(validPrimos[i]), q: Number(validPrimos[j]), N });
      }
    }
  }

  pares.sort((a, b) => a.N - b.N);

  const limitesDiv = document.getElementById("tabela5-limites");
  if (limitesDiv) {
    const maxTeorico = Math.floor(limiteX / 5);
    
    // 1. O Primo Máximo
    let maxPrimo = 0;
    for (let i = validPrimos.length - 1; i >= 0; i--) {
      if (validPrimos[i] <= maxTeorico) {
        maxPrimo = validPrimos[i];
        break;
      }
    }

    // 2. Contagem de Semi-Primos (Busca Binária O(log N))
    let totalSemiPrimos = 0;
    const sqrtX = Math.floor(Math.sqrt(limiteX));
    function piUpTo(x) {
        let lo = 0, hi = validPrimos.length - 1, ans = 0;
        while (lo <= hi) {
            let mid = Math.floor((lo + hi) / 2);
            if (validPrimos[mid] <= x) { ans = mid + 1; lo = mid + 1; }
            else { hi = mid - 1; }
        }
        return ans;
    }

    for (let i = 0; i < validPrimos.length; i++) {
        let p = validPrimos[i];
        if (p > sqrtX) break;
        let countQ = piUpTo(Math.floor(limiteX / p)) - piUpTo(p - 1);
        if (countQ > 0) totalSemiPrimos += countQ;
    }
    
    // Imprimir os cards explicativos
    limitesDiv.innerHTML = `
      <article class="formula-card">
        <h3>1. O Primo Máximo (P<sub>max</sub>)</h3>
        <p class="formula-text"><code>P<sub>max</sub> &le; &lfloor;X / 5&rfloor;</code></p>
        <p style="margin-top: 10px; font-size: 0.9em; opacity: 0.9;">
          Removendo os transbordos de base 2 e 3, o fator orgânico mínimo é <b>5</b>. 
          O maior vetor primo $p$ engajado é absolutamente contido sob esse teto.
        </p>
        <div style="margin-top: 10px; padding: 6px; background: rgba(255,255,255,0.05); border-radius: 4px; font-family: monospace;">
          X = ${limiteX} &rarr; &lfloor;${limiteX} / 5&rfloor; = ${maxTeorico}<br>
          Último p engajado na roda = <strong style="color:var(--accent-color); font-size:1.1em;">${maxPrimo}</strong>
        </div>
      </article>

      <article class="formula-card">
        <h3>2. Contagem de Semi-Primos (Chaves RSA)</h3>
        <p class="formula-text" style="font-size: 0.92em;"><code>S(X) = &sum; &pi;(&lfloor;X / p&rfloor;) &minus; &pi;(p &minus; 1)</code></p>
        <p style="margin-top: 10px; font-size: 0.9em; opacity: 0.9;">
          A quantidade de simetrias perfeitas do sistema obedece rigorosamente a Função de Contagem &pi;(x). 
        </p>
        <div style="margin-top: 10px; padding: 6px; background: rgba(255,255,255,0.05); border-radius: 4px; font-family: monospace;">
          Combinações algébricas mapeadas = <strong style="color:var(--accent-color); font-size:1.1em;">${totalSemiPrimos.toLocaleString("pt-BR")}</strong>
        </div>
      </article>
    `;
  }

  // Exibir todos os resultados válidos dentro de X (até 10.000 limitamos na interface para n travar)
  const displayPares = pares.slice(0, 5000);

  function getCoefs(val) {
    let rem = val - 1;
    let c30 = Math.floor(rem / 30);
    rem %= 30;
    let c6 = Math.floor(rem / 6);
    rem %= 6;
    let c2 = Math.floor(rem / 2);
    return { c30, c6, c2 };
  }

  body.innerHTML = displayPares.map(par => {
    let cp = getCoefs(par.p);
    let cq = getCoefs(par.q);

    // Formata a célula multiplicativa
    const formatCel = (coef, maxVal) => {
      if (coef === 0) return `<span style="opacity: 0.15;">-</span>`;
      return `<b>${coef}</b> × ${maxVal}`;
    };

    const rowStyle = par.p === par.q ? ' style="background: rgba(79,195,247,0.12);"' : '';

    return `
      <tr class="t2-row"${rowStyle}>
        <td class="t2-cel" style="font-weight:bold;">${par.N}</td>
        <td class="t2-cel t2-primo"><strong>${par.p}</strong></td>
        <td class="t2-cel" style="color:var(--accent-color);">${formatCel(cp.c2, 2)}</td>
        <td class="t2-cel" style="color:var(--accent-color);">${formatCel(cp.c6, 6)}</td>
        <td class="t2-cel" style="color:var(--accent-color);">${formatCel(cp.c30, 30)}</td>
        <td class="t2-cel t2-primo"><strong>${par.q}</strong></td>
        <td class="t2-cel" style="color:var(--accent-color);">${formatCel(cq.c2, 2)}</td>
        <td class="t2-cel" style="color:var(--accent-color);">${formatCel(cq.c6, 6)}</td>
        <td class="t2-cel" style="color:var(--accent-color);">${formatCel(cq.c30, 30)}</td>
      </tr>
    `;
  }).join("");
}

// ── Renderização Tabela 6 — Roda Dinâmica com Ondas Diagonais ─────────────────
function t6Gcd(a, b) {
  while (b !== 0) {
    let t = b;
    b = a % b;
    a = t;
  }
  return a;
}

function getT6Offsets(base) {
  if (base === 2) return [1];
  let offsets = [];
  for (let i = 1; i < base; i++) {
    if (t6Gcd(i, base) === 1) {
      offsets.push(i);
    }
  }
  return offsets;
}
let t6ActiveWaves = new Set([7]);
let t6LastBase = 30; // Rastreia a última base usada para detectar mudanças

function t6IsPrime(n) {
  if (n < 2) return false;
  if (n === 2 || n === 3 || n === 5) return true;
  if (n % 2 === 0 || n % 3 === 0 || n % 5 === 0) return false;
  for (let i = 7; i * i <= n; i += 2) {
    if (n % i === 0) return false;
  }
  return true;
}

function t6Factorize(n) {
  if (n <= 1) return [];
  const factors = [];
  let d = 2;
  while (d * d <= n) {
    while (n % d === 0) { factors.push(d); n /= d; }
    d++;
  }
  if (n > 1) factors.push(n);
  return factors;
}

function preencherTabela6() {
  const head = document.getElementById('t6-head');
  const body = document.getElementById('t6-body');
  const statsDiv = document.getElementById('t6-stats');
  if (!head || !body) return;

  const numGiros = parseInt(document.getElementById('t6-giros')?.value) || 30;
  const startGiro = parseInt(document.getElementById('t6-start')?.value) || 0;
  const t6Base = parseInt(document.getElementById('t6-base')?.value) || 30;

  // Se a base mudou, regenerar os botões de ondas
  if (t6Base !== t6LastBase) {
    t6LastBase = t6Base;
    gerarBotoesOndas(t6Base);
  }

  const currentT6Offsets = getT6Offsets(t6Base);

  // Header
  head.innerHTML = `
    <tr>
      <th class="t6-th-giro">Giro</th>
      ${currentT6Offsets.map(o => `<th class="t6-th-spoke"><span class="t6-spoke-num">${o}</span><span class="t2-th-sub">${t6Base}g+${o}</span></th>`).join('')}
    </tr>
  `;

  let totalPrimes = 0;
  let totalComposites = 0;
  let totalCells = 0;
  let rows = '';

  for (let g = startGiro; g < startGiro + numGiros; g++) {
    // Cycle separator for first active wave
    const firstWave = [...t6ActiveWaves][0];
    const isCycleSep = firstWave && g > startGiro && (g % firstWave) === 0;
    const trClass = isCycleSep ? ' class="t6-cycle-sep"' : '';

    let cells = '';
    for (const offset of currentT6Offsets) {
      const n = t6Base * g + offset;
      totalCells++;

      let cellClass = '';
      let tooltip = '';

      if (n === 1) {
        cellClass = 't6-one';
        tooltip = '1 — Unidade';
      } else if (t6IsPrime(n)) {
        cellClass = 't6-prime';
        totalPrimes++;
        tooltip = `★ PRIMO\nN=${n}, Giro ${g}, Spoke ${offset}`;
      } else {
        cellClass = 't6-composite';
        totalComposites++;
        const factors = t6Factorize(n);
        tooltip = `COMPOSTO\n${n} = ${factors.join(' × ')}\nGiro ${g}, Spoke ${offset}`;
      }

      // Wave hits
      let waveClasses = '';
      for (const p of t6ActiveWaves) {
        if (n > p && n % p === 0) {
          waveClasses += ` t6-wave-hit t6-wh-${p}`;
        }
      }

      cells += `<td class="${cellClass}${waveClasses}" title="${tooltip}">${n}</td>`;
    }

    rows += `<tr${trClass}><td class="t6-giro-cell">${g}</td>${cells}</tr>`;
  }

  body.innerHTML = rows;

  // Stats
  if (statsDiv) {
    const density = totalCells > 0 ? ((totalPrimes / totalCells) * 100).toFixed(1) : '0';
    statsDiv.innerHTML = `
      <article class="stat"><div class="stat-value" style="color:#2e7d32">${totalPrimes}</div><div class="stat-label">Primos</div></article>
      <article class="stat"><div class="stat-value" style="color:#c62828">${totalComposites}</div><div class="stat-label">Compostos</div></article>
      <article class="stat"><div class="stat-value">${totalCells}</div><div class="stat-label">Total</div></article>
      <article class="stat"><div class="stat-value" style="color:#2e7d32">${density}%</div><div class="stat-label">Densidade</div></article>
    `;
  }
}

// Gera primos simples até um limite
function t6GetPrimesUpTo(limit) {
  const primes = [];
  for (let n = 2; n <= limit; n++) {
    if (t6IsPrime(n)) primes.push(n);
  }
  return primes;
}

// Encontra os fatores primos de um número (para identificar a base primorial)
function t6PrimeFactors(n) {
  const factors = [];
  let d = 2;
  while (d * d <= n) {
    if (n % d === 0) { factors.push(d); while (n % d === 0) n /= d; }
    d++;
  }
  if (n > 1) factors.push(n);
  return factors;
}

// Paleta de cores para ondas dinâmicas (usada para primos sem CSS hardcoded)
const t6WaveColorPalette = [
  { solid: '#b45309', rgb: '180, 83, 9' },    // amber
  { solid: '#7c3aed', rgb: '124, 58, 237' },  // violet
  { solid: '#0891b2', rgb: '8, 145, 178' },    // cyan
  { solid: '#be185d', rgb: '190, 24, 93' },    // pink
  { solid: '#059669', rgb: '5, 150, 105' },    // emerald
  { solid: '#c2410c', rgb: '194, 65, 12' },    // orange
  { solid: '#4f46e5', rgb: '79, 70, 229' },    // indigo
  { solid: '#0d9488', rgb: '13, 148, 136' },   // teal
  { solid: '#9333ea', rgb: '147, 51, 234' },   // purple
  { solid: '#dc2626', rgb: '220, 38, 38' },    // red
];
// Primos que já têm CSS hardcoded no styles.css
const t6HardcodedPrimes = new Set([7, 11, 13, 17, 19, 23, 29]);

// Gera os botões de ondas dinamicamente conforme a base selecionada
function gerarBotoesOndas(base) {
  const container = document.getElementById('t6-wave-buttons-container');
  if (!container) return;

  // Os fatores primos da base são os primos "já eliminados" pela roda
  const baseFactors = new Set(t6PrimeFactors(base));
  
  // Os primos relevantes para as ondas são os próximos primos APÓS a base
  // (aqueles que geram o lixo residual nos spokes da roda)
  const allPrimes = t6GetPrimesUpTo(100);
  const wavePrimes = allPrimes.filter(p => !baseFactors.has(p));
  
  // Limitar a ~10 botões para não poluir a UI
  const displayPrimes = wavePrimes.slice(0, 10);
  
  // Resetar ondas ativas para o primeiro primo relevante
  t6ActiveWaves.clear();
  if (displayPrimes.length > 0) {
    t6ActiveWaves.add(displayPrimes[0]);
  }
  
  // Injetar CSS dinâmico para primos que não têm estilos hardcoded
  let dynamicStyleEl = document.getElementById('t6-dynamic-wave-styles');
  if (!dynamicStyleEl) {
    dynamicStyleEl = document.createElement('style');
    dynamicStyleEl.id = 't6-dynamic-wave-styles';
    document.head.appendChild(dynamicStyleEl);
  }
  let cssRules = '';
  displayPrimes.forEach((p, i) => {
    if (t6HardcodedPrimes.has(p)) return; // Já tem CSS no styles.css
    const color = t6WaveColorPalette[i % t6WaveColorPalette.length];
    cssRules += `.t6-wave-${p}.is-active { color: ${color.solid}; background: rgba(${color.rgb}, 0.12); border-color: ${color.solid}; }\n`;
    cssRules += `.t6-wh-${p} { outline: 2.5px solid ${color.solid}; outline-offset: -2px; background: rgba(${color.rgb}, 0.12) !important; }\n`;
  });
  dynamicStyleEl.textContent = cssRules;
  
  // Gerar botões
  container.innerHTML = displayPrimes.map(p => {
    const isActive = t6ActiveWaves.has(p) ? ' is-active' : '';
    return `<button type="button" class="t6-wave-btn t6-wave-${p}${isActive}" data-prime="${p}">P=${p}</button>`;
  }).join('');
  
  // Re-registrar eventos nos novos botões
  container.querySelectorAll('.t6-wave-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = parseInt(btn.dataset.prime);
      btn.classList.toggle('is-active');
      if (t6ActiveWaves.has(p)) {
        t6ActiveWaves.delete(p);
      } else {
        t6ActiveWaves.add(p);
      }
      preencherTabela6();
    });
  });
}

function registrarEventosTabela6() {
  // Giros / Start inputs
  const girosInput = document.getElementById('t6-giros');
  const startInput = document.getElementById('t6-start');
  const baseInput = document.getElementById('t6-base');
  
  if (girosInput) {
    girosInput.addEventListener('change', () => preencherTabela6());
    girosInput.addEventListener('keyup', (e) => { if (e.key === 'Enter') preencherTabela6(); });
  }
  if (startInput) {
    startInput.addEventListener('change', () => preencherTabela6());
    startInput.addEventListener('keyup', (e) => { if (e.key === 'Enter') preencherTabela6(); });
  }
  if (baseInput) {
    baseInput.addEventListener('change', () => preencherTabela6());
  }

  // Gerar botões de ondas iniciais para a base padrão (30)
  gerarBotoesOndas(30);
}

function registrarEventos() {
  const chart = document.getElementById("chart");
  const chartReset = document.getElementById("chart-reset");
  const matrixWidthInput = document.getElementById("matrix-width-input");

  chart.addEventListener("mousemove", lidarComHoverGrafico);
  chart.addEventListener("mouseleave", esconderTooltip);
  chart.addEventListener("wheel", lidarComZoomGrafico, { passive: false });
  chart.addEventListener("dblclick", resetarZoomGrafico);
  chartReset.addEventListener("click", resetarZoomGrafico);

  document.querySelectorAll("[data-tab-target]").forEach((botao) => {
    botao.addEventListener("click", () => {
      ativarAba(botao.dataset.tabTarget);
    });
  });

  const subtabs = [
    { btn: "subtab-tabela3-grade", panel: "subpanel-tabela3-grade" },
    { btn: "subtab-tabela3-arvore", panel: "subpanel-tabela3-arvore" },
    { btn: "subtab-tabela3-arvore-formula", panel: "subpanel-tabela3-arvore-formula" },
    { btn: "subtab-tabela3-arvore-linhas", panel: "subpanel-tabela3-arvore-linhas" },
    { btn: "subtab-tabela3-arvore-matriz", panel: "subpanel-tabela3-arvore-matriz" },
    { btn: "subtab-tabela4-primos", panel: "subpanel-tabela4-primos" },
    { btn: "subtab-tabela4-completa", panel: "subpanel-tabela4-completa" },
  ];
  subtabs.forEach((tab) => {
    const btn = document.getElementById(tab.btn);
    if (!btn) return;
    btn.addEventListener("click", () => {
      subtabs.forEach((t) => {
        const tBtn = document.getElementById(t.btn);
        const tPanel = document.getElementById(t.panel);
        if (tBtn && tPanel) {
          tBtn.setAttribute("aria-selected", tBtn === btn ? "true" : "false");
          if (tBtn === btn) {
            tPanel.removeAttribute("hidden");
          } else {
            tPanel.setAttribute("hidden", "true");
          }
        }
      });
      // Redesenha as linhas SVG ao activar o painel de matriz horizontal
      if (tab.btn === "subtab-tabela3-arvore-matriz") {
        // Aguarda o browser terminar o layout do painel recém revelado
        setTimeout(() => {
          if (window.drawMatrizSvgLines) window.drawMatrizSvgLines();
        }, 50);
      }
    });
  });

  const form = document.getElementById("controls-form");
  const input = document.getElementById("limit-input");
  const inputY = document.getElementById("limit-y-input");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const limite = Number(input.value) || 100;
    const limiteY = inputY ? (Number(inputY.value) || 50) : 50;
    await carregar(limite, limiteY);
  });

  if (matrixWidthInput) {
    matrixWidthInput.addEventListener("input", (event) => {
      aplicarLarguraColunas(event.target.value, { persistir: true });
    });
  }

  const baseSelect = document.getElementById("base-select");
  if (baseSelect) {
    baseSelect.addEventListener("change", async () => {
      currentBase = Number(baseSelect.value) || 10;
      const input = document.getElementById("limit-input");
      const inputY = document.getElementById("limit-y-input");
      const limite = Number(input.value) || 100;
      const limiteY = inputY ? (Number(inputY.value) || 50) : 50;
      await carregar(limite, limiteY);
    });
  }

  registrarEventosTabela6();
}

async function iniciar() {
  restaurarLarguraColunas();
  registrarEventos();
  const inputY = document.getElementById("limit-y-input");
  const limiteY = inputY ? (Number(inputY.value) || 50) : 50;
  const inputLimit = document.getElementById("limit-input");
  const limite = inputLimit ? (Number(inputLimit.value) || 100) : 100;
  await carregar(limite, limiteY);
}

iniciar().catch((erro) => {
  document.body.insertAdjacentHTML(
    "beforeend",
    `<p style="padding:16px;color:#8a2f14">Falha ao carregar dados: ${erro.message}</p>`,
  );
});
