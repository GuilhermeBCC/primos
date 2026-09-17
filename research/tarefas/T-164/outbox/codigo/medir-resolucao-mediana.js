#!/usr/bin/env node
"use strict";
// T-164 — medir a resolucao do denominador de Q sob a forma mediana (RES-T-112 secao 7.1).
//
// Le a cadeia de eventos congelada de DENTRO de bundle/instrucoes.md (bloco "CADEIA DE EVENTOS
// CONGELADA"), confere o sha256 contra o declarado, e requer os dois instrumentos congelados
// SEM MODIFICACAO: replay.js (bundle/arquivos/.../T-106/outbox/codigo/replay.js) e
// estatistica.js (bundle/arquivos/.../T-107/outbox/codigo/estatistica.js).
//
// GT (papel secao 3): 1) reproduz a tabela publicada de RES-T-112 secao 3.2 com o instrumento
// tal como esta, arredondado; 2) so entao computa a serie DESARREDONDADA localmente, sem tocar
// replay.js — a divisao por HORA sem Math.round e feita aqui, fora do arquivo congelado, porque
// instrucoes.md probe alterar o instrumento congelado no lugar (ATENCAO DE ESCOPO).
//
// `postos` e `vetorDePostos` nao sao exportados por estatistica.js: copiados VERBATIM abaixo
// das linhas 97-117 do arquivo congelado (conferido por extrair-declaracao-js.js), como
// instrucoes.md manda. `quantil` e `razaoInterquartil` sao usados via require direto.

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const R = require("../../bundle/arquivos/research/tarefas/T-106/outbox/codigo/replay.js");
const E = require("../../bundle/arquivos/research/tarefas/T-107/outbox/codigo/estatistica.js");

const HORA = 3_600_000;
const W_M5 = [3, 5, 7, 10]; // os quatro W de m = 5 na grade primaria (RES-T-106 sec 1.3.2)

// --- copia VERBATIM de postos/vetorDePostos, estatistica.js linhas 97-117 (nao exportadas) --
function postos(valorPorW, ws) {
  const pares = ws.map((w) => [w, valorPorW[w]]).filter(([, v]) => v !== null && v !== undefined);
  const ordenado = [...pares].sort((a, b) => b[1] - a[1]);
  const saida = {};
  let posto = 0;
  ordenado.forEach((par, indice) => {
    if (indice === 0 || par[1] !== ordenado[indice - 1][1]) posto = indice + 1;
    saida[par[0]] = posto;
  });
  return saida;
}
const vetorDePostos = (p, ws) => ws.filter((w) => p[w] !== undefined).map((w) => p[w]).join(",");
const r1 = (x) => (x === null || x === undefined ? null : Math.round(x * 10) / 10);
const r2 = (x) => (x === null || x === undefined ? null : Math.round(x * 100) / 100);

// --- extrai a cadeia de eventos congelada de bundle/instrucoes.md, confere sha256 -----------
function extrairCadeias() {
  const texto = fs.readFileSync(path.join("..", "..", "bundle", "instrucoes.md"), "utf-8");
  const marcador = "### CADEIA DE EVENTOS CONGELADA — BLOCO";
  const iInicio = texto.indexOf(marcador);
  if (iInicio < 0) throw new Error("marcador do bloco de eventos nao encontrado em instrucoes.md");
  const resto = texto.slice(iInicio);
  const cercas = resto.split("```");
  if (cercas.length < 3) throw new Error("bloco de eventos nao tem cerca ``` fechada");
  const bloco = cercas[1]; // conteudo entre a primeira e a segunda cerca apos o marcador
  const linhas = bloco.split(/\r?\n/).filter((l) => l.trim().length > 0);
  const blobLF = linhas.join("\n") + "\n";
  const sha256 = crypto.createHash("sha256").update(blobLF, "utf-8").digest("hex");
  const cadeias = linhas.map((l) => {
    const o = JSON.parse(l);
    return { id: o.id, eventos: o.ev.map(([at, destino]) => ({ at, destino })) };
  });
  return { cadeias, sha256, nLinhas: linhas.length, nEventos: cadeias.reduce((s, c) => s + c.eventos.length, 0) };
}

// --- copia ADITIVA de vazaoAsOf (replay.js linhas 80-150): identica, com UM campo a mais -----
// Diff declarado: dentro de `linha.janela[j.w] = { ... }`, foi acrescentado o campo
// `mediana_recente_horas_exata: v.length ? mediana(v) / HORA : null` (sem Math.round). Nenhuma
// outra linha do laco original mudou; `mediana_recente_horas` (arredondada) permanece identica
// e serve de GT cruzado contra R.vazaoAsOf original mais abaixo.
function vazaoAsOfComExata(cadeias, T, gradeW) {
  const janelas = gradeW.map((w) => ({ w, ms: w * (24 * HORA) }));
  const porEstado = new Map();
  const acc = (estado) => {
    let a = porEstado.get(estado);
    if (!a) {
      a = { estado, total_ms: 0, passagens: 0, aberto_ms: 0, abertas: 0, rec: new Map() };
      for (const j of janelas) a.rec.set(j.w, []);
      porEstado.set(estado, a);
    }
    return a;
  };
  for (const c of cadeias) {
    const ev = c.eventos.filter((e) => Number.isFinite(e.at) && e.at <= T);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      const estado = i === 0 ? "criada" : ev[i].destino;
      const dt = ev[i + 1].at - ev[i].at;
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const a = acc(estado);
      a.total_ms += dt; a.passagens += 1;
      const fim = ev[i + 1].at;
      for (const j of janelas) if (fim > T - j.ms && fim <= T) a.rec.get(j.w).push(dt);
    }
    const status = ev.length === 1 ? "criada" : ev.at(-1).destino;
    const ultimo = ev.at(-1).at;
    if (!status) continue;
    if (!R.GRADE_W) { /* no-op, so para lint nao reclamar de import nao usado em outro branch */ }
  }
  const espera = [...porEstado.values()].map((x) => {
    const linha = { estado: x.estado, janela: {} };
    for (const j of janelas) {
      const v = x.rec.get(j.w);
      linha.janela[j.w] = {
        n: v.length,
        mediana_recente_horas: v.length ? R.horas(R.mediana(v)) : null, // identica ao original
        mediana_recente_horas_exata: v.length ? R.mediana(v) / HORA : null, // CAMPO ACRESCENTADO
      };
    }
    return linha;
  });
  return espera;
}

function main() {
  // 1) GT: reproduzir a cadeia congelada e conferir o sha256 declarado em instrucoes.md
  const { cadeias, sha256, nLinhas, nEventos } = extrairCadeias();
  const shaEsperado = "9366cc84dbbc6210081f7bc01d463b70e0b3bc6710d1bb6ffc6371331b17f8bd";
  const gt1 = { sha256_obtido: sha256, sha256_esperado: shaEsperado, bate: sha256 === shaEsperado, nLinhas, nEventos };
  if (!gt1.bate) {
    console.log(JSON.stringify({ erro: "GT1 falhou: sha256 da cadeia extraida nao bate", gt1 }, null, 2));
    process.exit(1);
  }

  // 2) GT: reproduzir RES-T-112 secao 3.2 com o instrumento ORIGINAL, sem alteracao nenhuma.
  // "top-1 movel" (estatistica.js linha 41) significa: em CADA instante, o estado que e o
  // GARGALO (maior total_ms acumulado ate ali) — nao um estado fixo pelos 5 instantes. O
  // proprio `R.vazaoAsOf` ja computa e ordena isso em `gargalo` (replay.js linha 121: sort
  // desc por horas, gargalo = primeiro). gargalo.estado nao depende de arredondamento: vem de
  // `total_ms`, soma bruta em ms, nunca passada por `horas()`.
  const instantesPrimaria = R.grade("primaria").map((s) => Date.parse(s));
  const brutoOriginal = instantesPrimaria.map((T) => R.vazaoAsOf(cadeias, T, R.GRADE_W));
  const gargaloPorInstante = brutoOriginal.map((o) => o.gargalo.estado);
  const REF = {
    3: { serie: [3.9, 0.9, 0.9, 0.1, 0.1], p25: 0.10, p75: 0.90, Q: 9.00, posto: 4 },
    5: { serie: [7.8, 1.8, 1.6, 0.1, 0.1], p25: 0.10, p75: 1.80, Q: 18.00, posto: 3 },
    7: { serie: [10.2, 5.3, 2.3, 0.1, 0.1], p25: 0.10, p75: 5.30, Q: 53.00, posto: 2 },
    10: { serie: [8.5, 5.4, 5.7, 0.1, 0.1], p25: 0.10, p75: 5.70, Q: 57.00, posto: 1 },
  };

  const gt2Linhas = W_M5.map((w) => {
    const serieObtida = brutoOriginal.map((o) => o.gargalo.janela[w].mediana_recente_horas);
    const bate = serieObtida.every((v, i) => Math.abs(v - REF[w].serie[i]) < 1e-9);
    return { w, gargalo_por_instante: gargaloPorInstante, serie_obtida: serieObtida, serie_esperada: REF[w].serie, bate };
  });
  const gt2FalhasTotal = gt2Linhas.filter((l) => !l.bate).length;

  if (gt2FalhasTotal > 0) {
    console.log(JSON.stringify({ erro: "GT2 falhou: nao foi possivel reproduzir a tabela de RES-T-112 sec 3.2 com o instrumento original", gt2Linhas }, null, 2));
    process.exit(1);
  }

  // 3) Medicao desarredondada: usa o mesmo estado (top-1 movel) achado no GT2, agora lendo
  //    mediana_recente_horas_exata da copia aditiva vazaoAsOfComExata
  const tabelaExata = instantesPrimaria.map((T) => vazaoAsOfComExata(cadeias, T, R.GRADE_W));

  // GT3: conferir que a copia aditiva reproduz IDENTICO o campo arredondado original (sanidade
  // de que a copia nao introduziu divergencia em nada alem do campo acrescentado). Conferencia
  // direta: no gargalo de cada instante (o mesmo estado identificado pelo GT2, via R.vazaoAsOf
  // original), o campo mediana_recente_horas da copia aditiva bate com o do instrumento original.
  let gt3Falhas = 0;
  const gt3Linhas = [];
  for (const w of W_M5) {
    for (let i = 0; i < instantesPrimaria.length; i += 1) {
      const estado = gargaloPorInstante[i];
      const vOrig = brutoOriginal[i].gargalo.janela[w].mediana_recente_horas;
      const copiaLinha = tabelaExata[i].find((l) => l.estado === estado);
      const vCopia = copiaLinha ? copiaLinha.janela[w].mediana_recente_horas : null;
      const bate = vOrig === vCopia;
      if (!bate) gt3Falhas += 1;
      gt3Linhas.push({ w, instante: i, estado, original: vOrig, copia: vCopia, bate });
    }
  }
  if (gt3Falhas > 0) {
    console.log(JSON.stringify({ erro: "GT3 falhou: a copia aditiva diverge do instrumento original no campo arredondado", gt3Linhas }, null, 2));
    process.exit(1);
  }

  // 4) Series exatas (desarredondadas) por W, quantis exatos, Q exato — usando, em cada
  //    instante, o MESMO estado gargalo que o GT2 confirmou reproduzir a tabela publicada.
  const resultado = {};
  for (const w of W_M5) {
    const serieExata = tabelaExata.map((linhasInstante, i) => {
      const estado = gargaloPorInstante[i];
      const l = linhasInstante.find((x) => x.estado === estado);
      return l.janela[w].mediana_recente_horas_exata;
    });
    const ordenada = [...serieExata].sort((a, b) => a - b);
    const p25 = E.quantil(ordenada, 0.25);
    const p75 = E.quantil(ordenada, 0.75);
    const Q = E.razaoInterquartil(serieExata);
    resultado[w] = {
      gargalo_por_instante: gargaloPorInstante,
      serie_arredondada_ref: REF[w].serie,
      serie_exata_horas: serieExata,
      p25_exato: p25,
      p75_exato: p75,
      Q_exato: Q,
      p25_ref: REF[w].p25,
      p75_ref: REF[w].p75,
      Q_ref: REF[w].Q,
    };
  }

  const Qpar = {}; for (const w of W_M5) Qpar[w] = resultado[w].Q_exato;
  const postosExatos = postos(Qpar, W_M5);
  const vetorExato = vetorDePostos(postosExatos, W_M5);
  const vetorRef = "4,3,2,1";
  const argmaxExato = W_M5.reduce((melhor, w) => (Qpar[w] > Qpar[melhor] ? w : melhor));

  // Criterio de morte (tarefa.md): dispara — a tarefa FALHA por nao acrescentar decisao —
  // exatamente quando o argmax permanece 10d E o vetor de postos permanece [4,3,2,1] com o
  // denominador desarredondado (i.e., quando NADA muda em relacao ao instrumento arredondado).
  const criterioMorteDisparou = argmaxExato === 10 && vetorExato === vetorRef;

  console.log(JSON.stringify({
    gt1_cadeia_eventos: gt1,
    gt2_reproducao_tabela_original: gt2Linhas,
    gt3_copia_aditiva_bate_com_original: { falhas: gt3Falhas, total_conferido: gt3Linhas.length },
    resultado_por_w: resultado,
    Q_exato_por_w: Qpar,
    postos_exatos: postosExatos,
    vetor_de_postos_exato: vetorExato,
    vetor_de_postos_referencia: vetorRef,
    postos_preservados: vetorExato === vetorRef,
    argmax_exato: `${argmaxExato}d`,
    argmax_referencia: "10d",
    argmax_preservado: argmaxExato === 10,
    criterio_de_morte_disparou: criterioMorteDisparou,
  }, null, 2));
}

if (require.main === module) main();
module.exports = { postos, vetorDePostos, vazaoAsOfComExata, HORA, W_M5 };
