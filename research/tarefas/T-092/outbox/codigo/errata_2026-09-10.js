#!/usr/bin/env node
// errata_2026-09-10.js — recomputa, a partir das tabelas congeladas desta outbox, todo numero
// que a segunda volta de T-092 (errata de 2026-09-10, resultado.md secao 13) publica.
// Nao reexecuta o instrumento: le as saidas ja pinadas na secao 11 e faz aritmetica sobre elas.
// Uso: node errata_2026-09-10.js [dir-das-tabelas]   (padrao: ../tabelas ao lado deste arquivo)
// Como modulo: require("./errata_2026-09-10.js").calcular(dir) devolve as linhas do relatorio;
// fase2(texto) e lerCortes(texto) sao os dois leitores de tabela, reutilizaveis sozinhos.
// Numeros que NAO saem de tabela desta outbox sao constantes nomeadas abaixo, com a fonte.
"use strict";
const fs = require("fs");
const path = require("path");

const TOL = 0.01; // tarefa.md, criterio_de_morte

// RC-T-091 Achado 2, linhas 114-122 (congelado no bundle): nenhum-candidato de FAST com o
// representante de eisenstein, p <= 10^6. Numero de revisao, nao de tabela desta outbox.
const NC_EIS_10E6 = 6478;
const PRIMOS_AP_DIFERENTE_EIS = 1809;

// OP-152, secao Decisao (encerrada 2026-08-31), congelada no bundle: contador de falha de
// compute_ap_fast em m2_ec_psiE.cpp. Numeros de oportunidade, nao de tabela desta outbox.
const OP152 = [
  { escala: "10^6", falha: 6589, den: 78496 },
  { escala: "10^7", falha: 56108, den: 664577 },
  { escala: "10^8", falha: 486644, den: 5761453 },
];

// OP-436, secao Decisao (encerrada 2026-09-01): tres rodadas do binario congelado de T-091.
const T091_S = 50.8, T092_S = 538.7, OP436_S = [55.1, 53.6, 57.3];

// Le a Fase 2 de uma saida do instrumento (saida_10e6_*.txt, saida_10e7.txt).
function fase2(texto, rotulo = "saida") {
  texto = texto.replace(/\r\n/g, "\n");
  const num = (re) => {
    const m = texto.match(re);
    if (!m) throw new Error(`${rotulo}: linha ausente ${re}`);
    return Number(m[1]);
  };
  const par = (re) => {
    const m = texto.match(re);
    if (!m) throw new Error(`${rotulo}: linha ausente ${re}`);
    return { fast: Number(m[1]), det: Number(m[2]) };
  };
  return {
    processados: num(/primos processados: (\d+)/),
    divergem: num(/DIVERGEM \(inteiro devolvido diferente\): (\d+)/),
    balde1: num(/balde 1 - [^\n]*?(\d+)\n/),
    inerte: par(/inerte\(p%3==2\)\s+(\d+)\s+(\d+)/),
    guardaPequeno: par(/guarda-pequeno\s+(\d+)\s+(\d+)/),
    guardaMaReducao: par(/guarda-ma-reducao\s+(\d+)\s+(\d+)/),
    nenhumCandidato: par(/nenhum-candidato\s+(\d+)\s+(\d+)/),
  };
}

// Le a tabela cumulativa de fracao_por_escala_10e7.txt.
function lerCortes(texto) {
  const cortes = [];
  for (const linha of texto.replace(/\r\n/g, "\n").split("\n")) {
    const m = linha.match(/^\s+(\d+)\s+(\d+)\s+(\d+)\s+0\.\d+/);
    if (m) cortes.push({ corte: Number(m[1]), pi: Number(m[2]), div: Number(m[3]) });
  }
  return cortes;
}

function calcular(dir) {
  const ler = (nome) => fs.readFileSync(path.join(dir, nome), "utf8");
  const f6t = fase2(ler("saida_10e6_controle_congelado.txt"), "10^6");
  const f7t = fase2(ler("saida_10e7.txt"), "10^7");
  const cortes = lerCortes(ler("fracao_por_escala_10e7.txt"));
  if (cortes.length !== 9) throw new Error(`esperava 9 cortes, li ${cortes.length}`);

  const fx = (x, d = 6) => x.toFixed(d);
  const out = [];
  const p = (s = "") => out.push(s);

  // controle: a tabela cumulativa tem de devolver os inteiros das duas saidas da Fase 2
  const c6 = cortes.find((c) => c.corte === 1000000);
  const c7 = cortes.find((c) => c.corte === 10000000);
  if (c6.pi !== f6t.processados || c6.div !== f6t.divergem) throw new Error("corte 10^6 nao bate com saida_10e6");
  if (c7.pi !== f7t.processados || c7.div !== f7t.divergem) throw new Error("corte 10^7 nao bate com saida_10e7");
  p("== controle: corte 10^6 e 10^7 da tabela cumulativa == Fase 2 das duas saidas: OK ==");
  p();

  const n6 = f6t.processados, n7 = f7t.processados;
  const f0 = f6t.divergem / n6;
  const f7 = f7t.divergem / n7;
  const delta = f7 - f0;
  p("== A. a tolerancia em unidades de desvio binomial (Achado 2) ==");
  p(`   f(10^6) = ${f6t.divergem}/${n6} = ${fx(f0)}     f(10^7) = ${f7t.divergem}/${n7} = ${fx(f7)}`);
  p(`   diferenca = ${fx(delta)}     tolerancia = ${fx(TOL)}     tolerancia/diferenca = ${(TOL / delta).toFixed(2)}`);
  const sA = Math.sqrt((f0 * (1 - f0)) / n7);
  p(`   (i)  sigma de f(10^7) com a referencia tratada como constante: sqrt(f(1-f)/n7) = ${fx(sA)}`);
  p(`        tolerancia = ${(TOL / sA).toFixed(1)} sigma      diferenca observada = ${(delta / sA).toFixed(2)} sigma`);
  const sB = Math.sqrt(f0 * (1 - f0) * (1 / n6 - 1 / n7));
  p(`   (ii) sigma da DIFERENCA, amostras aninhadas (10^6 contido em 10^7): sqrt(f(1-f)(1/n6-1/n7)) = ${fx(sB)}`);
  p(`        tolerancia = ${(TOL / sB).toFixed(1)} sigma      diferenca observada = ${(delta / sB).toFixed(2)} sigma`);
  p(`   deriva de 10 sigma(ii) = ${fx(10 * sB)}: ${10 * sB < TOL ? "passaria" : "nao passaria"} pelo criterio`);
  p();

  p("== B. bandas disjuntas diferenciadas da tabela cumulativa (Achado 3) ==");
  p("   banda                      primos  DIVERGEM    fracao   afastamento  sigma_banda   z");
  let ant = { corte: 0, pi: 0, div: 0 };
  let maxAbs = 0, maxBanda = "", chi2 = 0;
  for (const c of cortes) {
    const n = c.pi - ant.pi, d = c.div - ant.div, f = d / n, dev = f - f0;
    const sb = Math.sqrt((f0 * (1 - f0)) / n), z = dev / sb;
    chi2 += z * z;
    const rot = `(${ant.corte}, ${c.corte}]`;
    if (Math.abs(dev) > maxAbs) { maxAbs = Math.abs(dev); maxBanda = rot; }
    p(`   ${rot.padEnd(24)} ${String(n).padStart(8)} ${String(d).padStart(9)}  ${fx(f)}  ${(dev >= 0 ? "+" : "") + fx(dev)}   ${fx(sb)}  ${(z >= 0 ? "+" : "") + z.toFixed(2)}`);
    ant = c;
  }
  p(`   afastamento maximo em banda disjunta: ${fx(maxAbs)} em ${maxBanda}; tolerancia/afastamento = ${(TOL / maxAbs).toFixed(1)}`);
  let maxCum = 0;
  for (const c of cortes) maxCum = Math.max(maxCum, Math.abs(c.div / c.pi - f0));
  p(`   afastamento maximo nos cortes CUMULATIVOS: ${fx(maxCum)}; razao banda/cumulativo = ${(maxAbs / maxCum).toFixed(1)}`);
  p(`   soma de z^2 nas 9 bandas contra f(10^6) = ${chi2.toFixed(2)} (referencia de escala: 9 graus de liberdade)`);
  p();

  p("== C. a perturbacao por representante, na unidade do criterio (Achado 2) ==");
  p(`   nenhum-candidato/processados, cornacchia: ${f6t.nenhumCandidato.fast}/${n6} = ${fx(f6t.nenhumCandidato.fast / n6)}`);
  p(`   nenhum-candidato/processados, eisenstein: ${NC_EIS_10E6}/${n6} = ${fx(NC_EIS_10E6 / n6)}   (RC-T-091, linha 119)`);
  p(`   deslocamento dessa COMPONENTE: ${fx((f6t.nenhumCandidato.fast - NC_EIS_10E6) / n6)}`);
  p(`   DIVERGEM/processados com eisenstein: NAO MEDIDO. RC-T-091 linha 122 registra ${PRIMOS_AP_DIFERENTE_EIS} primos`);
  p("   com a_p de FAST diferente conforme o representante, e esses podem mover o balde 1;");
  p("   supor balde 1 = 1 daria (6478+1)/78498 = " + fx((NC_EIS_10E6 + 1) / n6) + ", que e suposicao e nao medida.");
  p();

  p("== D. a taxa condicional de secao 6.3 (Achado 4) ==");
  for (const [rot, t] of [["10^6", f6t], ["10^7", f7t]]) {
    const naoInertes = t.processados - t.inerte.fast - t.guardaPequeno.fast - t.guardaMaReducao.fast;
    p(`   ${rot}: nao-inertes = ${t.processados} - ${t.inerte.fast} - ${t.guardaPequeno.fast} - ${t.guardaMaReducao.fast} = ${naoInertes};` +
      `  nenhum-candidato/nao-inertes = ${t.nenhumCandidato.fast}/${naoInertes} = ${fx(t.nenhumCandidato.fast / naoInertes)}`);
  }
  p(`   pontos da taxa condicional: 2;  pontos da fracao bruta (cortes): ${cortes.length}`);
  p();

  p("== E. OP-152 contra as duas tabelas desta outbox (mudanca de mundo b) ==");
  const t092 = { "10^6": f6t, "10^7": f7t };
  for (const o of OP152) {
    let linha = `   ${o.escala}: OP-152 ${o.falha}/${o.den} = ${fx(o.falha / o.den)}`;
    const t = t092[o.escala];
    if (t) {
      const falhaT = t.nenhumCandidato.fast; // decomp-falhou e ponto-falhou sao 0 nas duas tabelas
      linha += ` | T-092 nenhum-candidato FAST ${falhaT} (${falhaT === o.falha ? "IGUAL" : "DIFERENTE"})` +
        `, processados ${t.processados}, processados - den OP-152 = ${t.processados - o.den}` +
        `, guarda-pequeno ${t.guardaPequeno.fast}`;
    } else {
      linha += " | sem tabela T-092 nesta escala";
    }
    p(linha);
  }
  p("   (hipotese de leitura, nao medida: o denominador de OP-152 exclui os 2 primos da guarda-pequeno;");
  p("    m2_ec_psiE.cpp esta em Exclusoes do bundle, e a identidade da funcao nao e conferivel aqui)");
  p();

  p("== F. tempo do instrumento congelado em p <= 10^6 (mudanca que toca secoes 3 e 7.5) ==");
  const media = OP436_S.reduce((a, b) => a + b, 0) / OP436_S.length;
  p(`   RES-T-091 ${T091_S} s | RES-T-092 ${T092_S} s | OP-436 (2026-09-01) ${OP436_S.join(" / ")} s, media ${media.toFixed(1)} s`);
  p(`   RES-T-092 / media OP-436 = ${(T092_S / media).toFixed(1)}    media OP-436 / RES-T-091 = ${(media / T091_S).toFixed(3)}`);
  p(`   meia-amplitude das tres de OP-436 sobre a media: +-${((Math.max(...OP436_S) - Math.min(...OP436_S)) / 2 / media).toFixed(3)} (razao, nao porcentagem)`);
  return out;
}

module.exports = { TOL, NC_EIS_10E6, PRIMOS_AP_DIFERENTE_EIS, OP152, OP436_S, fase2, lerCortes, calcular };

if (require.main === module) {
  const dir = process.argv[2] || path.join(__dirname, "..", "tabelas");
  process.stdout.write(calcular(dir).join("\n") + "\n");
}
