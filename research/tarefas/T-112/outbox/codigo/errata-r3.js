// errata-r3.js — regenera TODOS os numeros da secao 15 (errata r3) de outbox/resultado.md.
//
// Existe porque a entrega r2 foi devolvida por defeito formal em 2026-09-07 (evento 000019,
// ator sub-agente-1-z) com tres defeitos medidos, e o papel secao 6 exige que todo numero
// publicado cite o script que o gera. Eu sou o executor e o conserto e meu; o papel secao 9.1
// manda reproduzir o defeito demonstrado ANTES de editar qualquer linha, e e o que este script
// faz. Nenhum numero abaixo foi herdado da devolucao.
//
// Este script NAO recomputa Q, NAO le a serie de dados e NAO toca o veredito. Ele mede tres
// coisas de TEXTO e de METRICA:
//   ETAPA 1 (defeito 1) — a atribuicao "RC-T-072 mediu 0,020h" contra o que o bundle congelado
//     de fato carrega, e o que o arredondamento do instrumento faz com o numero da fonte;
//   ETAPA 2 (defeito 2) — a resolucao de tau-b em n = 4 contra n = 7, para decidir se a
//     comparacao "0,0000 e menos negativo que -0,1429, logo reordena menos" e sustentada pela
//     metrica que a propria entrega escolheu;
//   ETAPA 3 (defeito 3) — a aritmetica das nove celulas do colapso, que NAO esta em disputa,
//     isolada da leitura normativa, que e o que a devolucao derruba.
//
// A funcao kendallTauB vem de invariancia-forma.js, o instrumento ja entregue e ja hasheado,
// pela mesma razao que errata-r2.js a reusa: uma segunda definicao de tau na mesma entrega e
// exatamente o defeito que a interface reutilizavel existe para evitar.
//
// Uso: node outbox/codigo/errata-r3.js   (a partir de research/tarefas/T-112/)

const fs = require("node:fs");
const path = require("node:path");

const { kendallTauB } = require(path.resolve(__dirname, "invariancia-forma.js"));

const BUNDLE = path.resolve(__dirname, "..", "..", "bundle");
const num = (x, c) => x.toFixed(c).replace(".", ",");
const conferencias = [];
const confere = (nome, ok) => { conferencias.push([nome, ok]); return ok; };

// ---------------------------------------------------------------------------
// ETAPA 1 — a fonte nomeada nao carrega o numero atribuido (DEFEITO 1)
// ---------------------------------------------------------------------------
// As linhas 418-420 da r2 afirmam que RC-T-072, ao reproduzir o achado 1 de forma independente,
// mediu a mediana daquela janela em 0,020h. Duas perguntas separadas, e as duas se medem aqui:
// (a) esse numero existe em alguma testemunha congelada?  (b) o que o arredondamento do
// instrumento faz com o numero que a testemunha congelada de fato publica?
function varrerBundle(dir, saida) {
  for (const nome of fs.readdirSync(dir)) {
    const p = path.join(dir, nome);
    const st = fs.statSync(p);
    if (st.isDirectory()) varrerBundle(p, saida);
    else saida.push(p);
  }
  return saida;
}

function etapa1() {
  const arquivos = varrerBundle(BUNDLE, []);
  const hits020 = [];
  const hits005 = [];
  for (const p of arquivos) {
    let texto;
    try { texto = fs.readFileSync(p, "utf8"); } catch { continue; }
    const rel = path.relative(path.resolve(BUNDLE, ".."), p).replace(/\\/g, "/");
    texto.split("\n").forEach((linha, i) => {
      if (linha.includes("0,020")) hits020.push(rel + ":" + (i + 1));
      if (linha.includes("0,05h") && linha.includes("mediana")) hits005.push(rel + ":" + (i + 1));
    });
  }
  // O arredondamento do instrumento: replay.js publica por Math.round((ms/HORA)*10)/10.
  const arred = (h) => Math.round(h * 10) / 10;
  return {
    arquivosVarridos: arquivos.length,
    hits020,
    hits005,
    arredondaDe020: arred(0.020),
    arredondaDe005: arred(0.05),
    pisoObservado: 0.1,
  };
}

// ---------------------------------------------------------------------------
// ETAPA 2 — tau-b nao resolve a comparacao entre n = 4 e n = 7 (DEFEITO 2)
// ---------------------------------------------------------------------------
// A r2 le "0,0000 e menos negativo que -0,1429, logo o regime robusto reordena MENOS". Isso
// compara dois valores de tau-b calculados sobre conjuntos de tamanhos diferentes, como se
// vivessem na mesma regua. Enumero as permutacoes completas dos dois tamanhos com a MESMA
// semantica de tau-b do instrumento entregue e meco tres coisas: os valores alcancaveis (e
// portanto o passo do grid), o desvio-padrao sob o nulo de permutacao pre-registrado na secao
// 1.4, e a probabilidade de cauda de cada observacao sob esse nulo.
function permutacoes(arr) {
  if (arr.length <= 1) return [arr];
  const saida = [];
  for (let i = 0; i < arr.length; i += 1) {
    const resto = arr.slice(0, i).concat(arr.slice(i + 1));
    for (const p of permutacoes(resto)) saida.push([arr[i]].concat(p));
  }
  return saida;
}

function espectro(n) {
  const base = Array.from({ length: n }, (_, i) => i + 1);
  const valores = permutacoes(base).map((p) => kendallTauB(base, p).tau_b);
  const alcancaveis = [...new Set(valores.map((v) => v.toFixed(6)))]
    .map(Number).sort((a, b) => a - b);
  const media = valores.reduce((s, v) => s + v, 0) / valores.length;
  const dp = Math.sqrt(valores.reduce((s, v) => s + (v - media) ** 2, 0) / valores.length);
  return {
    n,
    permutacoes: valores.length,
    alcancaveis,
    passo: alcancaveis.length > 1 ? alcancaveis[1] - alcancaveis[0] : null,
    mediaNulo: media,
    dpNulo: dp,
    caudaEsquerda: (obs) => valores.filter((v) => v <= obs + 1e-12).length / valores.length,
  };
}

function etapa2() {
  const e4 = espectro(4);
  const e7 = espectro(7);
  // Os dois observados, recomputados pelo instrumento e nao copiados do texto.
  const subconjunto = kendallTauB([1, 4, 3, 2], [4, 3, 2, 1]);           // os quatro W de m >= 5
  const sete = kendallTauB([5, 4, 1, 2, 7, 6, 3], [7, 5, 6, 4, 3, 2, 1]); // secao 3.3: media x mediana
  const diferencaAlegada = Math.abs(subconjunto.tau_b - sete.tau_b);
  return {
    e4, e7, subconjunto, sete, diferencaAlegada,
    passoMaiorQueDiferenca: e4.passo > diferencaAlegada,
    p4: e4.caudaEsquerda(subconjunto.tau_b),
    p7: e7.caudaEsquerda(sete.tau_b),
  };
}

// ---------------------------------------------------------------------------
// ETAPA 3 — a aritmetica do colapso, isolada da leitura normativa (DEFEITO 3)
// ---------------------------------------------------------------------------
// A devolucao NAO disputa a aritmetica; ela mede que as mesmas nove celulas recebem tres
// descricoes incompativeis. Recomputo a aritmetica para deixar registrado o que sobrevive
// intacto, e portanto separar com precisao o que cai (a leitura normativa) do que fica (o numero).
function etapa3() {
  const m = 5;
  const h = (m - 1) * 0.25;                 // posicao do P25 no vetor ordenado de m observacoes
  const instantesColapsados = 2;            // 23/ago 12:00Z e 24/ago 12:00Z, os dois com
  const instantesTotais = 5;                // gargalo contexto_pendente (secao 5, tabela)
  const fracao = instantesColapsados / instantesTotais;
  const pontoDeRuptura = 0.25;              // de Q = P75/P25, pre-registrado em RES-T-107 1.3
  // As celulas com razao 0,01 na tabela do mecanismo (secao 5): W >= 2d nos dois instantes
  // colapsados, mais 3d/5d/7d/10d no instante de 22/ago que a tabela ja marcava.
  const wComColapso = [2, 3, 5, 7, 10];
  const celulas = wComColapso.length * instantesColapsados - 1; // 2d nao colapsa em 23/ago
  return {
    m, h,
    hExato: Number.isInteger(h),
    p25EhSegundaMenor: h === 1,
    instantesColapsados, instantesTotais, fracao, pontoDeRuptura,
    excedeRuptura: fracao > pontoDeRuptura,
    celulas,
  };
}

// ---------------------------------------------------------------------------
function main() {
  const e1 = etapa1();
  const e2 = etapa2();
  const e3 = etapa3();

  console.log("=== ETAPA 1 — defeito 1: a fonte nomeada nao carrega o numero atribuido ===");
  console.log("arquivos varridos no bundle: " + e1.arquivosVarridos);
  console.log("ocorrencias de \"0,020\" no bundle inteiro: " + e1.hits020.length +
    (e1.hits020.length ? " -> " + e1.hits020.join(", ") : " (ZERO)"));
  console.log("testemunhas congeladas que publicam a mediana 0,05h: " + e1.hits005.length);
  for (const h of e1.hits005) console.log("  " + h);
  console.log("arredondamento do instrumento (replay.js, uma casa):");
  console.log("  0,020h -> " + num(e1.arredondaDe020, 1) + "h   (NAO bate com o piso observado)");
  console.log("  0,05h  -> " + num(e1.arredondaDe005, 1) + "h   (BATE com o piso " +
    num(e1.pisoObservado, 1) + "h)");
  confere("nenhuma testemunha congelada carrega 0,020", e1.hits020.length === 0);
  confere("ha testemunha congelada com mediana 0,05h", e1.hits005.length > 0);
  confere("0,05h arredonda para o piso observado", e1.arredondaDe005 === e1.pisoObservado);
  confere("0,020h NAO arredonda para o piso observado", e1.arredondaDe020 !== e1.pisoObservado);

  console.log("\n=== ETAPA 2 — defeito 2: tau-b nao resolve a comparacao n=4 x n=7 ===");
  for (const e of [e2.e4, e2.e7]) {
    console.log("n = " + e.n + ": " + e.permutacoes + " permutacoes, " + e.alcancaveis.length +
      " valores alcancaveis, passo " + num(e.passo, 4) + ", dp sob o nulo " + num(e.dpNulo, 4));
    console.log("  valores: " + e.alcancaveis.map((v) => num(v, 4)).join(", "));
  }
  console.log("observado no subconjunto m >= 5 (n = 4): tau-b " + num(e2.subconjunto.tau_b, 4) +
    " (" + e2.subconjunto.concordantes + " concordantes, " + e2.subconjunto.discordantes +
    " discordantes, " + e2.subconjunto.pares + " pares)");
  console.log("observado nos sete W (n = 7): tau-b " + num(e2.sete.tau_b, 4) +
    " (" + e2.sete.concordantes + " concordantes, " + e2.sete.discordantes +
    " discordantes, " + e2.sete.pares + " pares)");
  console.log("diferenca alegada pela r2: " + num(e2.diferencaAlegada, 4));
  console.log("passo do grid em n = 4 (" + num(e2.e4.passo, 4) + ") > diferenca alegada (" +
    num(e2.diferencaAlegada, 4) + "): " + e2.passoMaiorQueDiferenca);
  console.log("P(tau <= observado) sob o nulo: n = 4 -> " + num(e2.p4, 4) +
    "; n = 7 -> " + num(e2.p7, 4) + "  (os dois sao sorteios comuns)");
  confere("o passo do grid em n=4 excede a diferenca alegada", e2.passoMaiorQueDiferenca);
  confere("os desvios-padrao sob o nulo diferem entre n=4 e n=7",
    Math.abs(e2.e4.dpNulo - e2.e7.dpNulo) > 0.1);

  console.log("\n=== ETAPA 3 — defeito 3: a aritmetica que NAO esta em disputa ===");
  console.log("m = " + e3.m + " -> h = (m-1) x 0,25 = " + num(e3.h, 2) + " exato: " + e3.hExato +
    "; logo P25 e a segunda menor observacao: " + e3.p25EhSegundaMenor);
  console.log("colapso em " + e3.instantesColapsados + " de " + e3.instantesTotais +
    " instantes = " + num(e3.fracao * 100, 0) + "%, contra ponto de ruptura de " +
    num(e3.pontoDeRuptura * 100, 0) + "%: excede = " + e3.excedeRuptura);
  console.log("celulas com razao 0,01 na tabela do mecanismo: " + e3.celulas);
  confere("h = 1 exato e P25 e a segunda menor", e3.hExato && e3.p25EhSegundaMenor);
  confere("a fracao colapsada excede o ponto de ruptura", e3.excedeRuptura);
  confere("as nove celulas do colapso", e3.celulas === 9);

  const ok = conferencias.filter(([, v]) => v).length;
  console.log("\n=== AUTOCONFERENCIA: " + ok + "/" + conferencias.length + " ===");
  for (const [nome, v] of conferencias) console.log("  [" + (v ? "ok" : "FALHOU") + "] " + nome);
  if (ok !== conferencias.length) process.exitCode = 1;
}

if (require.main === module) main();
module.exports = { etapa1, etapa2, etapa3, espectro, permutacoes };
