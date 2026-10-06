#!/usr/bin/env node
// research-meta
// id: T-193-codigo-conferir-paley-c083
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-06
// atualizado_em: 2026-10-06
"use strict";

// T-193, errata de 2026-10-06 (devolucao do evento 000013, RC-T-193 A1).
// Conferencia INDEPENDENTE das colunas omega, c_{0,1} e C_V(M_1)^2 da tabela k=0 de
// artefatos-recuperados/CONJECTURA_REPULSAO_FORMAL.md (L72-102). Nao usa nenhum programa
// recuperado e nao usa as colunas exc_pair / exc_formula (a concordancia entre elas e identidade
// algebrica, L23-62, e nao confere conteudo aritmetico).
//
// Metodo, por primo p = 1 (mod 4):
//  - P_p: x ~ y sse x - y e residuo quadratico nao nulo mod p.
//  - Gamma = vizinhos comuns de 0 e 1 (b0 = |Gamma|, conferido contra (p-5)/4).
//  - P_p e arco-transitivo (x -> a*x + b, a residuo quadratico), entao todo clique com >= 2
//    vertices e levado a um que contem {0,1}; logo omega(P_p) = 2 + omega(G[Gamma]).
//  - Com T = omega_tabela - 2: enumera (branch-and-bound com cota por coloracao gulosa) TODOS os
//    T-cliques de G[Gamma] e, no mesmo percurso, detecta se algum se estende a T+1.
//    Existe T-clique e nenhum (T+1)-clique  =>  omega(P_p) = omega_tabela, exato.
//    c_{0,1} = M_0 = numero de T-cliques de G[Gamma]; M_1(x) = quantos deles contem x.
//  - C_V(M_1)^2 = (sum M_1^2 / b0 - mu^2) / mu^2, mu = sum M_1 / b0 (definicao de L26-28).
//
// Ground truth impresso antes de qualquer linha da tabela: omega(P_5) = 2 (pentagono),
// omega(P_13) = 3 e omega(P_17) = 3 (P_17 e o grafo de Greenwood-Gleason que da R(4,4) > 17;
// fato classico citado de memoria, fonte nao lida nesta rodada), cada um calculado por DUAS rotas:
// busca do clique maximo no grafo inteiro (sem usar transitividade) e a rota por Gamma.
// Para p <= LIMITE_ROTA_INTEIRA a rota do grafo inteiro tambem confere omega das linhas da tabela.
//
// Uso:
//   node conferir-paley-c083.js                  -> ground truth + todas as 31 linhas (lento p>=1381)
//   node conferir-paley-c083.js 149 157 1217     -> ground truth + so esses primos
//   node conferir-paley-c083.js --ate 1217       -> ground truth + linhas com p <= 1217
// Saida: uma linha JSON por registro (ground truth, depois um por primo, depois resumo).
// Exit 0 sse ground truth confere e toda linha pedida confere.

const fs = require("node:fs");
const path = require("node:path");

const ARTEFATO = path.resolve(__dirname, "..", "artefatos-recuperados", "CONJECTURA_REPULSAO_FORMAL.md");
const LINHA_INI = 72;
const LINHA_FIM = 102;
const LIMITE_ROTA_INTEIRA = 449;
const TOL = 0.00005 + 1e-12; // tabela publica 4 casas decimais

function residuos(p) {
  const qr = new Uint8Array(p);
  for (let x = 1; x < p; x += 1) qr[(x * x) % p] = 1;
  return qr;
}

function grafo(vertices, p, qr) {
  const n = vertices.length;
  const W = (n + 31) >>> 5;
  const adj = [];
  for (let i = 0; i < n; i += 1) {
    const row = new Uint32Array(W);
    for (let j = 0; j < n; j += 1) {
      if (i !== j && qr[(((vertices[i] - vertices[j]) % p) + p) % p]) row[j >>> 5] |= (1 << (j & 31)) >>> 0;
    }
    adj.push(row);
  }
  return { n, W, adj };
}

function popcount32(x) {
  x -= (x >>> 1) & 0x55555555;
  x = (x & 0x33333333) + ((x >>> 2) & 0x33333333);
  return (((x + (x >>> 4)) & 0x0f0f0f0f) * 0x01010101) >>> 24;
}
function vazio(b) { for (let i = 0; i < b.length; i += 1) if (b[i]) return false; return true; }
function menorBit(b) {
  for (let i = 0; i < b.length; i += 1) if (b[i]) return (i << 5) + (31 - Math.clz32(b[i] & -b[i]));
  return -1;
}

// coloracao gulosa sequencial (Tomita): devolve vertices e cor (crescente)
function colorir(G, P, ordem, cor) {
  const Q = Uint32Array.from(P);
  const R = new Uint32Array(G.W);
  let k = 0; let m = 0;
  while (!vazio(Q)) {
    k += 1;
    R.set(Q);
    while (!vazio(R)) {
      const v = menorBit(R);
      const w = v >>> 5; const msk = ~((1 << (v & 31)) >>> 0);
      R[w] &= msk; Q[w] &= msk;
      const a = G.adj[v];
      for (let i = 0; i < G.W; i += 1) R[i] &= ~a[i];
      ordem[m] = v; cor[m] = k; m += 1;
    }
  }
  return m;
}

// conta todos os T-cliques; registra M1 por vertice; marca se algum se estende a T+1
function contarCliques(G, T) {
  const M1 = new Float64Array(G.n);
  const pilha = new Int32Array(T + 1);
  const st = { M0: 0, maior: false, nos: 0 };
  function rec(r, P) {
    st.nos += 1;
    const ordem = new Int32Array(G.n); const cor = new Int32Array(G.n);
    const m = colorir(G, P, ordem, cor);
    const Pl = Uint32Array.from(P);
    for (let i = m - 1; i >= 0; i -= 1) {
      if (r + cor[i] < T) return;
      const v = ordem[i];
      pilha[r] = v;
      const a = G.adj[v];
      const NP = new Uint32Array(G.W);
      for (let j = 0; j < G.W; j += 1) NP[j] = Pl[j] & a[j];
      if (r + 1 === T) {
        st.M0 += 1;
        for (let j = 0; j < T; j += 1) M1[pilha[j]] += 1;
        if (!vazio(NP)) st.maior = true;
      } else {
        rec(r + 1, NP);
      }
      Pl[v >>> 5] &= ~((1 << (v & 31)) >>> 0);
    }
  }
  const P0 = new Uint32Array(G.W);
  for (let v = 0; v < G.n; v += 1) P0[v >>> 5] |= (1 << (v & 31)) >>> 0;
  if (T === 0) return { M0: 1, M1, maior: G.n > 0, nos: 0 };
  rec(0, P0);
  return { M0: st.M0, M1, maior: st.maior, nos: st.nos };
}

// clique maximo (sem alvo): branch-and-bound de Tomita
function cliqueMaximo(G) {
  let melhor = 0;
  function rec(r, P) {
    const ordem = new Int32Array(G.n); const cor = new Int32Array(G.n);
    const m = colorir(G, P, ordem, cor);
    const Pl = Uint32Array.from(P);
    if (m === 0) { if (r > melhor) melhor = r; return; }
    for (let i = m - 1; i >= 0; i -= 1) {
      if (r + cor[i] <= melhor) return;
      const v = ordem[i];
      const a = G.adj[v];
      const NP = new Uint32Array(G.W);
      for (let j = 0; j < G.W; j += 1) NP[j] = Pl[j] & a[j];
      rec(r + 1, NP);
      Pl[v >>> 5] &= ~((1 << (v & 31)) >>> 0);
    }
  }
  const P0 = new Uint32Array(G.W);
  for (let v = 0; v < G.n; v += 1) P0[v >>> 5] |= (1 << (v & 31)) >>> 0;
  rec(0, P0);
  return melhor;
}

function gamma(p, qr) {
  const v = [];
  for (let x = 2; x < p; x += 1) if (qr[x] && qr[(x - 1 + p) % p]) v.push(x);
  return v;
}

function omegaInteiro(p) {
  const qr = residuos(p);
  const todos = []; for (let x = 0; x < p; x += 1) todos.push(x);
  return cliqueMaximo(grafo(todos, p, qr));
}
function omegaPorGamma(p) {
  const qr = residuos(p);
  return 2 + cliqueMaximo(grafo(gamma(p, qr), p, qr));
}

function groundTruth() {
  const esperado = { 5: 2, 13: 3, 17: 3 };
  const casos = Object.keys(esperado).map(Number).map((p) => {
    const inteiro = omegaInteiro(p); const porGamma = omegaPorGamma(p);
    return { p, esperado: esperado[p], grafo_inteiro: inteiro, por_gamma: porGamma, confere: inteiro === esperado[p] && porGamma === esperado[p] };
  });
  return { registro: "ground_truth", casos, confere: casos.every((c) => c.confere) };
}

function lerTabela() {
  const linhas = fs.readFileSync(ARTEFATO, "utf8").split("\n");
  const rows = [];
  for (let i = LINHA_INI; i <= LINHA_FIM; i += 1) {
    const cel = linhas[i - 1].split("|").map((s) => s.replace(/\*|\$/g, "").trim());
    rows.push({ linha: i, p: Number(cel[1]), omega: Number(cel[2]), c01: Number(cel[3]), meanOL: Number(cel[4]), cv2: Number(cel[6]), exc_formula: Number(cel[7]) });
  }
  return rows;
}

function conferirLinha(row) {
  const t0 = Date.now();
  const { p } = row;
  const qr = residuos(p);
  const g = gamma(p, qr);
  const G = grafo(g, p, qr);
  const T = row.omega - 2;
  const c = contarCliques(G, T);
  const b0 = G.n;
  let s1 = 0; let s2 = 0;
  for (let i = 0; i < b0; i += 1) { s1 += c.M1[i]; s2 += c.M1[i] * c.M1[i]; }
  const mu = s1 / b0;
  const cv2 = (s2 / b0 - mu * mu) / (mu * mu);
  const M0 = c.M0;
  const meanOL = M0 > 1 ? (s2 - M0 * T) / (M0 * (M0 - 1)) : null;
  const excF = M0 > 1 ? (M0 / (M0 - 1)) * (1 + cv2) - b0 / (T * (M0 - 1)) : null;
  const omegaExato = M0 > 0 && !c.maior;
  const out = {
    registro: "linha", linha: row.linha, p, b0, b0_formula: (p - 5) / 4,
    omega_tabela: row.omega, omega_exato_confirmado: omegaExato,
    c01_medido: M0, c01_tabela: row.c01,
    soma_M1_igual_T_vezes_M0: s1 === T * M0,
    cv2_medido: Number(cv2.toFixed(6)), cv2_tabela: row.cv2,
    meanOL_medido: meanOL === null ? null : Number(meanOL.toFixed(6)), meanOL_tabela: row.meanOL,
    exc_formula_medido: excF === null ? null : Number(excF.toFixed(6)), exc_formula_tabela: row.exc_formula,
    nos_busca: c.nos,
  };
  if (p <= LIMITE_ROTA_INTEIRA) out.omega_grafo_inteiro = omegaInteiro(p);
  out.confere_omega = omegaExato && (out.omega_grafo_inteiro === undefined || out.omega_grafo_inteiro === row.omega);
  out.confere_c01 = M0 === row.c01;
  out.confere_cv2 = Math.abs(cv2 - row.cv2) <= TOL;
  out.confere = out.confere_omega && out.confere_c01 && out.confere_cv2 && b0 === (p - 5) / 4;
  out.segundos = (Date.now() - t0) / 1000;
  return out;
}

module.exports = { residuos, grafo, gamma, contarCliques, cliqueMaximo, omegaInteiro, omegaPorGamma, groundTruth, lerTabela, conferirLinha };

if (require.main === module) {
  const args = process.argv.slice(2);
  const gt = groundTruth();
  process.stdout.write(`${JSON.stringify(gt)}\n`);
  let tabela = lerTabela();
  const iAte = args.indexOf("--ate");
  if (iAte >= 0) tabela = tabela.filter((r) => r.p <= Number(args[iAte + 1]));
  else if (args.length) { const ps = new Set(args.map(Number)); tabela = tabela.filter((r) => ps.has(r.p)); }
  let ok = 0;
  for (const row of tabela) {
    const r = conferirLinha(row);
    if (r.confere) ok += 1;
    process.stdout.write(`${JSON.stringify(r)}\n`);
  }
  process.stdout.write(`${JSON.stringify({ registro: "resumo", linhas_pedidas: tabela.length, conferem: ok, ground_truth_confere: gt.confere })}\n`);
  process.exitCode = gt.confere && ok === tabela.length ? 0 : 1;
}
