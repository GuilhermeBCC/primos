// research-meta
// id: T-082-codigo-eprev
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-02
// atualizado_em: 2026-10-02
//
// T-082 — previsao e_prev(n,m,k) do excesso de omega(C(nk,mk)), secao 2 de outbox/resultado.md.
//
// ESTE ARQUIVO NAO CONTEM CRIVO, NAO ENUMERA PRIMO NENHUM E NAO CONTEM LITERAL COPIADO DE
// TABELA PUBLICADA (ramo 3 do criterio de morte). Entradas: n, m, k. Funcoes: log, li (serie),
// R de Riemann (serie de Gram, variante secundaria nao-criterio), ln Gamma (Stirling).
// A constante de Euler-Mascheroni e calculada aqui, nao digitada.
//
// Uso:
//   node eprev.js prever --pares "4,1;7,3;20,1;50,1" --k 1000000 [--saida arquivo.json]
//   node eprev.js tabela --pontos "2,1,1000;2,1,10000"
//   node eprev.js conferir-li
//   node eprev.js gamma --pares "2,1;5,2"
'use strict';

const fs = require('fs');

// ---------- constantes calculadas ----------
function eulerMascheroni() {
  // gamma_E = H_q - ln q - 1/(2q) + 1/(12 q^2) - 1/(120 q^4) + O(q^-6)
  const q = 4096;
  let h = 0;
  for (let i = q; i >= 1; i--) h += 1 / i;
  return h - Math.log(q) - 1 / (2 * q) + 1 / (12 * q * q) - 1 / (120 * q * q * q * q);
}
const GAMMA_E = eulerMascheroni();

// ---------- li(x), tres caminhos ----------
// Caminho A: li(x) = gamma_E + ln ln x + sum_{j>=1} (ln x)^j / (j * j!)
function liSerie(x) {
  const L = Math.log(x);
  let termo = 1;
  let soma = 0;
  for (let j = 1; j < 2000; j++) {
    termo *= L / j; // L^j / j!
    const parcela = termo / j;
    soma += parcela;
    if (Math.abs(parcela) < 1e-18 * Math.abs(soma)) break;
  }
  return GAMMA_E + Math.log(Math.abs(L)) + soma;
}

// Caminho B (Ramanujan):
// li(x) = gamma_E + ln ln x + sqrt(x) * sum_{j>=1} [(-1)^(j-1) (ln x)^j / (j! 2^(j-1))] * sum_{i=0}^{floor((j-1)/2)} 1/(2i+1)
function liRamanujan(x) {
  const L = Math.log(x);
  let pot = 1; // L^j / (j! 2^(j-1))
  let impares = 0; // sum_{i=0}^{floor((j-1)/2)} 1/(2i+1)
  let soma = 0;
  for (let j = 1; j < 400; j++) {
    pot = j === 1 ? L : (pot * L) / (2 * j);
    if (j % 2 === 1) impares += 1 / j;
    const parcela = (j % 2 === 1 ? 1 : -1) * pot * impares;
    soma += parcela;
    if (j > 60 && Math.abs(parcela) < 1e-19) break;
  }
  return GAMMA_E + Math.log(Math.abs(L)) + Math.sqrt(x) * soma;
}

// Caminho C: diferenca li(b) - li(a) por quadratura de Simpson de e^s/s em s = ln x.
function liDiferencaQuadratura(a, b, paineis) {
  const sa = Math.log(a);
  const sb = Math.log(b);
  const q = paineis || 200000;
  const h = (sb - sa) / q;
  const g = (s) => Math.exp(s) / s;
  let soma = g(sa) + g(sb);
  for (let i = 1; i < q; i++) soma += (i % 2 === 1 ? 4 : 2) * g(sa + i * h);
  return (soma * h) / 3;
}

// ---------- R(x) de Riemann pela serie de Gram (variante secundaria) ----------
const ZETA_CACHE = new Map();
function zeta(s) {
  if (ZETA_CACHE.has(s)) return ZETA_CACHE.get(s);
  // soma direta ate q-1 e cauda por Euler-Maclaurin
  const q = 40;
  let z = 0;
  for (let i = q - 1; i >= 1; i--) z += Math.pow(i, -s);
  const qs = Math.pow(q, -s);
  z += (qs * q) / (s - 1) + qs / 2 + (s * qs) / (12 * q) - (s * (s + 1) * (s + 2) * qs) / (720 * q * q * q);
  ZETA_CACHE.set(s, z);
  return z;
}
function riemannR(x) {
  const L = Math.log(x);
  let termo = 1;
  let soma = 1;
  for (let j = 1; j < 2000; j++) {
    termo *= L / j;
    const parcela = termo / (j * zeta(j + 1));
    soma += parcela;
    if (Math.abs(parcela) < 1e-18 * Math.abs(soma)) break;
  }
  return soma;
}

// ---------- ln C(N, M) por Stirling com correcoes ----------
function lnFatorial(z) {
  if (z < 64) {
    let s = 0;
    for (let i = 2; i <= z; i++) s += Math.log(i);
    return s;
  }
  const z2 = z * z;
  return z * Math.log(z) - z + 0.5 * Math.log(2 * Math.PI * z) + 1 / (12 * z) - 1 / (360 * z * z2) + 1 / (1260 * z2 * z2 * z);
}
function lnBinomial(N, M) {
  return lnFatorial(N) - lnFatorial(M) - lnFatorial(N - M);
}

// ---------- o padrao de f(t) = floor(nt) - floor(mt) - floor(rt) num periodo ----------
function mdc(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}
function mmc(a, b) {
  return (a / mdc(a, b)) * b;
}
function fInteiro(n, m, s, Q) {
  // f(s/Q) com aritmetica inteira exata
  const r = n - m;
  const piso = (c) => (c * s - ((c * s) % Q)) / Q;
  return piso(n) - piso(m) - piso(r);
}
function padrao(n, m) {
  const r = n - m;
  if (!(Number.isInteger(n) && Number.isInteger(m) && m >= 1 && r >= 1)) throw new Error('par invalido: exige 1 <= m < n');
  const Q = mmc(mmc(n, m), r);
  const trechos = []; // [sa, sb) em unidades de 1/Q, f = 1
  let inicio = -1;
  for (let s = 0; s <= Q; s++) {
    const v = s < Q ? fInteiro(n, m, s, Q) : 0;
    if (v !== 0 && v !== 1) throw new Error('f fora de {0,1}');
    if (v === 1 && inicio < 0) inicio = s;
    if (v === 0 && inicio >= 0) {
      trechos.push([inicio, s]);
      inicio = -1;
    }
  }
  let medida = 0;
  for (const [a, b] of trechos) medida += b - a;
  return { Q, trechos, mediaF: medida / Q };
}

// soma, sobre os blocos da posicao J dentro de (xlo, xhi], de F(b) - F(a).
// Bloco em t = k/x^J: [j + sa/Q, j + sb/Q)  ->  x em ( (k/(j+sb/Q))^(1/J), (k/(j+sa/Q))^(1/J) ].
function somaBlocos(n, m, k, J, xlo, xhi, F, pad) {
  if (!(xhi > xlo)) return { soma: 0, blocos: 0 };
  const { Q, trechos } = pad;
  const tmin = k / Math.pow(xhi, J);
  const tmax = k / Math.pow(xlo, J);
  let soma = 0;
  let blocos = 0;
  const j0 = Math.max(0, Math.floor(tmin) - 1);
  const j1 = Math.floor(tmax) + 1;
  for (let j = j0; j <= j1; j++) {
    for (const [sa, sb] of trechos) {
      const ta = j + sa / Q;
      const tb = j + sb / Q;
      if (tb <= tmin || ta >= tmax) continue;
      let xb = ta > 0 ? Math.pow(k / ta, 1 / J) : Infinity;
      let xa = Math.pow(k / tb, 1 / J);
      if (xb > xhi) xb = xhi;
      if (xa < xlo) xa = xlo;
      if (xb > xa) {
        soma += F(xb) - F(xa);
        blocos++;
      }
    }
  }
  return { soma, blocos };
}

// omega previsto: integral de P(x) dx/log x, P(x) = 1 - 2^-(J-1) (1 - f(k/x^J)).
function omegaPrevisto(n, m, k, F) {
  const N = n * k;
  const pad = padrao(n, m);
  let grande = 0;
  let pequeno = 0;
  let blocosGrande = 0;
  const faixas = [];
  for (let J = 1; ; J++) {
    const xhi = Math.pow(N, 1 / J);
    const xloBruto = Math.pow(N, 1 / (J + 1));
    const xlo = Math.max(2, xloBruto);
    if (xhi <= 2) break;
    const peso = Math.pow(2, -(J - 1));
    const sb = somaBlocos(n, m, k, J, xlo, xhi, F, pad);
    const todos = F(xhi) - F(xlo);
    const contrib = (1 - peso) * todos + peso * sb.soma;
    if (J === 1) {
      grande = contrib;
      blocosGrande = sb.blocos;
    } else pequeno += contrib;
    faixas.push({ J, xlo, xhi, primos_previstos_na_faixa: todos, divisores_previstos: contrib });
    if (xloBruto <= 2) break;
  }
  return { omega: grande + pequeno, grande, pequeno, blocosGrande, faixas, Q: pad.Q, trechosPorPeriodo: pad.trechos.length };
}

// ---------- coeficiente de primeira ordem ----------
function cStirling(n, m) {
  const r = n - m;
  return n * Math.log(n) - m * Math.log(m) - r * Math.log(r);
}
function gammaFechado(n, m) {
  const r = n - m;
  const c = cStirling(n, m);
  const D = n * Math.log(n) ** 2 - m * Math.log(m) ** 2 - r * Math.log(r) ** 2;
  return Math.log(n) + (1 - GAMMA_E) - D / (2 * c);
}
// conferencia numerica independente da forma fechada: integra os blocos em t ate T e soma a cauda (f -> 1/2).
function momentosNumericos(n, m, T) {
  const { Q, trechos } = padrao(n, m);
  const lim = T || 4000;
  let A = 0; // int f dt/t^2
  let B1 = 0; // int f log(nt) dt/t^2
  let B2 = 0; // int f log^2(nt) dt/t^2
  const ln = Math.log(n);
  // primitivas: int dt/t^2 = -1/t ; int log(nt)/t^2 = -(log(nt)+1)/t ; int log^2(nt)/t^2 = -(log^2(nt)+2 log(nt)+2)/t
  const P0 = (t) => -1 / t;
  const P1 = (t) => -(Math.log(t) + ln + 1) / t;
  const P2 = (t) => {
    const l = Math.log(t) + ln;
    return -(l * l + 2 * l + 2) / t;
  };
  for (let j = 0; j < lim; j++) {
    for (const [sa, sb] of trechos) {
      const ta = j + sa / Q;
      const tb = j + sb / Q;
      A += P0(tb) - P0(ta);
      B1 += P1(tb) - P1(ta);
      B2 += P2(tb) - P2(ta);
    }
  }
  // cauda t > lim com f substituida pela media 1/2
  A += 0.5 * (0 - P0(lim));
  B1 += 0.5 * (0 - P1(lim));
  B2 += 0.5 * (0 - P2(lim));
  return { A, c: cStirling(n, m), gammaNumerico: B1 / A, log2Medio: B2 / A };
}

// ---------- previsao de um ponto ----------
function prever(n, m, k) {
  const N = n * k;
  const logN = Math.log(N);
  const logC = lnBinomial(N, m * k);
  const li = omegaPrevisto(n, m, k, liSerie);
  const rr = omegaPrevisto(n, m, k, riemannR);
  const mom = momentosNumericos(n, m);
  return {
    n,
    m,
    k,
    N,
    log_C: logC,
    log_N: logN,
    c_stirling: cStirling(n, m),
    nulo_1_sobre_log_N: 1 / logN,
    omega_prev_li: li.omega,
    omega_prev_li_grande: li.grande,
    omega_prev_li_pequeno: li.pequeno,
    blocos_p_maior_que_raiz_N: li.blocosGrande,
    e_prev: (li.omega * logN) / logC - 1,
    e_prev_so_p_maior_que_raiz_N: (li.grande * logN) / logC - 1,
    omega_prev_R_nao_criterio: rr.omega,
    e_prev_R_nao_criterio: (rr.omega * logN) / logC - 1,
    gamma_fechado: gammaFechado(n, m),
    gamma_numerico: mom.gammaNumerico,
    log2_medio_numerico: mom.log2Medio,
    e_assintotico_1a_ordem: gammaFechado(n, m) / logN,
    e_assintotico_2a_ordem: gammaFechado(n, m) / logN + mom.log2Medio / (logN * logN),
  };
}

function arredondar(obj, digitos) {
  const out = {};
  for (const [k, v] of Object.entries(obj)) {
    out[k] = typeof v === 'number' && !Number.isInteger(v) ? Number(v.toPrecision(digitos)) : v;
  }
  return out;
}

function conferirLi() {
  const pontos = [2, 10, 100, 1000, 31622.7766, 1e5, 1e6, 4472135.955, 1e7, 5e7, 1e8];
  let maxAB = 0;
  const linhas = [];
  for (const x of pontos) {
    const a = liSerie(x);
    const b = liRamanujan(x);
    const d = Math.abs(a - b);
    const rel = d / Math.abs(a);
    if (rel > maxAB) maxAB = rel;
    linhas.push({ x, li_serie: a, li_ramanujan: b, dif_abs: d, dif_rel: rel });
  }
  const pares = [
    [2, 1000],
    [1000, 1e6],
    [1e6, 1e7],
    [1e7, 1e8],
    [5e7, 1e8],
  ];
  let maxAC = 0;
  const linhasQ = [];
  for (const [a, b] of pares) {
    const s = liSerie(b) - liSerie(a);
    const q = liDiferencaQuadratura(a, b);
    const rel = Math.abs(s - q) / Math.abs(s);
    if (rel > maxAC) maxAC = rel;
    linhasQ.push({ a, b, serie: s, quadratura: q, dif_rel: rel });
  }
  return { gamma_E_calculado: GAMMA_E, serie_contra_ramanujan: linhas, max_dif_rel_serie_ramanujan: maxAB, serie_contra_quadratura: linhasQ, max_dif_rel_serie_quadratura: maxAC };
}

function lerArgs(argv) {
  const o = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) o[argv[i].slice(2)] = argv[++i];
    else o._.push(argv[i]);
  }
  return o;
}

function main(argv) {
  const a = lerArgs(argv);
  const cmd = a._[0];
  if (cmd === 'prever') {
    const k = Number(a.k);
    const pares = a.pares.split(';').map((s) => s.split(',').map(Number));
    const doc = {
      tarefa: 'T-082',
      o_que_e: 'pre-registro de e_prev(n,m,k) = omega_prev*log(nk)/log C(nk,mk) - 1 e do nulo 1/log(nk) nos mesmos pontos',
      gerado_por: 'outbox/codigo/eprev.js prever',
      comando: `node eprev.js prever --pares "${a.pares}" --k ${a.k}`,
      valor_do_criterio: 'e_prev (variante li). e_prev_R_nao_criterio e diagnostico e nao entra em ramo nenhum.',
      entradas_da_previsao: 'n, m, k; nenhuma contagem de primos, nenhuma coluna publicada',
      algarismos: 10,
      pontos: pares.map(([n, m]) => arredondar(prever(n, m, k), 10)),
    };
    const txt = JSON.stringify(doc, null, 2) + '\n';
    if (a.saida) {
      if (fs.existsSync(a.saida)) throw new Error('arquivo de previsao ja existe; pre-registro nao se sobrescreve: ' + a.saida);
      fs.writeFileSync(a.saida, txt);
    }
    process.stdout.write(txt);
  } else if (cmd === 'tabela') {
    const pts = a.pontos.split(';').map((s) => s.split(',').map(Number));
    process.stdout.write(JSON.stringify(pts.map(([n, m, k]) => arredondar(prever(n, m, k), 10)), null, 2) + '\n');
  } else if (cmd === 'conferir-li') {
    process.stdout.write(JSON.stringify(conferirLi(), null, 2) + '\n');
  } else if (cmd === 'gamma') {
    const pares = a.pares.split(';').map((s) => s.split(',').map(Number));
    const out = pares.map(([n, m]) => {
      const mom = momentosNumericos(n, m);
      return arredondar({ n, m, c_stirling: cStirling(n, m), A_numerico: mom.A, gamma_fechado: gammaFechado(n, m), gamma_numerico: mom.gammaNumerico, log2_medio_numerico: mom.log2Medio }, 10);
    });
    process.stdout.write(JSON.stringify(out, null, 2) + '\n');
  } else {
    process.stderr.write('uso: node eprev.js prever|tabela|conferir-li|gamma ...\n');
    process.exitCode = 2;
  }
}

module.exports = { liSerie, liRamanujan, liDiferencaQuadratura, riemannR, zeta, lnBinomial, padrao, somaBlocos, omegaPrevisto, cStirling, gammaFechado, momentosNumericos, prever, conferirLi, GAMMA_E };

if (require.main === module) main(process.argv.slice(2));
