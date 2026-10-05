#!/usr/bin/env node
"use strict";
// research-meta
// id: T-105/outbox/codigo/reentrega.js
// tipo_documento: investigacao.codigo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (agente-2)
// criado_em: 2026-10-05
//
// Reentrega de T-105 (itens R1 a R5 de bundle/instrucoes.md). NAO altera o programa da v1:
// importa a interface que `varredura-estados.js` ja exporta (vazaoAsOf, cadeias, PONTOS,
// razao, cruza, passagensAsOf, kEmbaralhado, xorshift) e mede o que o parecer RC-T-105 cobrou.
//
//   R1  confere TODAS as celulas `horas | passagens | media` da secao Vazao das sete projecoes
//       congeladas no bundle contra a varredura, nos `T` declarados da v1;
//   R2  criterio de morte de OP-648: `T = 2026-08-15T16:16Z` deve fechar 30/30 em 15/ago;
//       varre tambem o dia minuto a minuto (15/ago e 19/ago) para publicar quais instantes
//       fecham, sem trocar o `T` de nenhum ponto alem de 15/ago;
//   R3  recomputa conjunto, contagens da secao 5 e da 7.1, e o exemplo da 7.3, nas duas versoes
//       de 15/ago (T declarado e T corrigido);
//   R4  denominador simetrico (`media_horas_fechadas`, OP-650): conjunto por ponto e o criterio
//       de morte de OP-650;
//   R5  passagens abertas de `criada` em 12 e 13/ago (secao 7.5);
//   +   controle shuffle (30 seeds, mesmas sementes da v1) no ponto de 15/ago corrigido.
//
// Entrada: unicamente a cadeia congelada (via varredura-estados.js, que aborta se o sha256
// divergir) e as sete projecoes congeladas em bundle/arquivos/research/projecoes/.
// Uso: node outbox/codigo/reentrega.js > outbox/tabelas/reentrega.txt

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const V1 = require("./varredura-estados.js");

const RAIZ = path.resolve(__dirname, "..", "..");
const PROJ = path.join(RAIZ, "bundle", "arquivos", "research", "projecoes");
const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");

const HORA = 3_600_000;
const W = V1.W;
const T15_CORRIGIDO = "2026-08-15T16:16:00Z";

// Os sete pontos com projecao primaria. O oitavo ("19 vivo") nao tem projecao.
const PROJECOES = {
  "2026-08-12": "retrospectiva-2026-08-12.md",
  "2026-08-13": "retrospectiva-2026-08-13.md",
  "2026-08-14": "retrospectiva-2026-08-14.md",
  "2026-08-15": "retrospectiva-2026-08-15.md",
  "2026-08-16": "retrospectiva-2026-08-16.md",
  "2026-08-18": "retrospectiva-2026-08-18.md",
  "2026-08-19": "retrospectiva-2026-08-19.md",
};

// Le a tabela `| estado | espera acumulada | passagens | média |` da secao Vazao. Devolve
// Map estado -> {horas, passagens, media}. Aborta se a tabela nao for achada exatamente uma vez.
function tabelaVazao(texto) {
  const linhas = texto.split(/\r?\n/);
  const cab = linhas.map((l, i) => [l, i]).filter(([l]) => /^\|\s*estado\s*\|\s*espera acumulada\s*\|\s*passagens\s*\|\s*m[ée]dia\s*\|\s*$/.test(l));
  if (cab.length !== 1) throw new Error(`TABELA_VAZAO: esperado 1 cabecalho, achados ${cab.length}`);
  const out = new Map();
  for (let i = cab[0][1] + 2; i < linhas.length && linhas[i].startsWith("|"); i += 1) {
    const c = linhas[i].split("|").slice(1, -1).map((s) => s.trim());
    const estado = c[0].replace(/`/g, "");
    const num = (s) => Number(s.replace(/h$/, ""));
    out.set(estado, { horas: num(c[1]), passagens: num(c[2]), media: num(c[3]) });
  }
  return out;
}

function conferir(cadeias, T, tabela) {
  const v = V1.vazaoAsOf(cadeias, Date.parse(T));
  const porEstado = new Map(v.espera_por_estado.map((x) => [x.estado, x]));
  const linhas = [];
  let celulas = 0;
  let iguais = 0;
  const estados = new Set([...tabela.keys(), ...porEstado.keys()]);
  const soProj = [];
  const soVarr = [];
  for (const e of estados) {
    const pub = tabela.get(e);
    const obt = porEstado.get(e);
    if (!pub) { soVarr.push(e); continue; }
    if (!obt) { soProj.push(e); celulas += 3; linhas.push({ estado: e, coluna: "*", pub: "presente", obt: "AUSENTE" }); continue; }
    for (const [col, a, b] of [["horas", pub.horas, obt.horas], ["passagens", pub.passagens, obt.passagens], ["media", pub.media, obt.media_horas]]) {
      celulas += 1;
      if (a === b) iguais += 1; else linhas.push({ estado: e, coluna: col, pub: a, obt: b });
    }
  }
  return { celulas, iguais, divergentes: celulas - iguais, linhas, soProj, soVarr, v };
}

function tabelaPonto(v, p) {
  const top = v.espera_por_estado[0].estado;
  p("| estado | horas | pass | abertas | media_h | media_h_fech | n(2d) | rec2d | r | r_sim | cruza | cruza_sim |");
  p("|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|---|---|");
  for (const x of v.espera_por_estado) {
    const j = x.janela[W];
    p(`| ${x.estado}${x.estado === top ? " (TOP-1)" : ""} | ${x.horas} | ${x.passagens} | ${x.abertas} | ${x.media_horas} | ${x.media_horas_fechadas ?? "—"} | ${j.n} | ${j.media_recente_horas ?? "—"} | ${V1.razao(x) ?? "—"} | ${razaoSim(x) ?? "—"} | ${V1.cruza(x) ? "SIM" : "nao"} | ${cruzaSim(x) ? "SIM" : "nao"} |`);
  }
}

// R4 — denominador simetrico: so passagens fechadas no denominador, como no numerador.
function razaoSim(linha) {
  const j = linha.janela[W];
  if (j.media_recente_horas == null || !(linha.media_horas_fechadas > 0)) return null;
  return Math.round((j.media_recente_horas / linha.media_horas_fechadas) * 100) / 100;
}
function cruzaSim(linha) {
  const r = razaoSim(linha);
  return linha.janela[W].n >= V1.N_MIN && r != null && r >= V1.RAZAO_MIN;
}

function main() {
  const out = [];
  const p = (s) => out.push(s === undefined ? "" : s);
  const cadeias = V1.cadeias;

  p("# T-105 — reentrega: conferencia contra as projecoes, T de 15/ago, denominador simetrico");
  p();
  p("## 0. Proveniencia");
  const progV1 = path.join(__dirname, "varredura-estados.js");
  p("varredura-estados.js (v1, importado sem alteracao) sha256 " + sha(fs.readFileSync(progV1)));
  p("saida da v1 regenerada em memoria (V1.relatorio) sha256 " + sha(Buffer.from(V1.relatorio, "utf8")) + " (v1 publicou 621c8570ef60b9867930cf2353b0769192053c449a10470e0a1bc6a8a44c3827)");
  for (const [rot, arq] of Object.entries(PROJECOES)) p(`projecao ${rot}: ${arq} sha256 ${sha(fs.readFileSync(path.join(PROJ, arq)))}`);
  p();

  // ---------------------------------------------------------------- R1
  p("## 1. R1 — todas as celulas da secao Vazao das sete projecoes, nos T declarados da v1");
  p();
  p("| ponto | T | celulas | iguais | divergentes | estados so na projecao | estados so na varredura |");
  p("|---|---|--:|--:|--:|---|---|");
  const tabelas = {};
  let tot = 0, totIg = 0;
  const detalhes = [];
  for (const pt of V1.PONTOS) {
    const arq = PROJECOES[pt.rotulo];
    if (!arq) continue;
    tabelas[pt.rotulo] = tabelaVazao(fs.readFileSync(path.join(PROJ, arq), "utf8"));
    const c = conferir(cadeias, pt.T, tabelas[pt.rotulo]);
    tot += c.celulas; totIg += c.iguais;
    p(`| ${pt.rotulo} | ${pt.T} | ${c.celulas} | ${c.iguais} | ${c.divergentes} | ${c.soProj.join(", ") || "—"} | ${c.soVarr.join(", ") || "—"} |`);
    detalhes.push([pt.rotulo, c]);
  }
  p(`| TOTAL | | ${tot} | ${totIg} | ${tot - totIg} | | |`);
  p();
  p("### 1.1 Celulas divergentes (projecao x varredura)");
  for (const [rot, c] of detalhes) for (const l of c.linhas) p(`  ${rot}  ${l.estado.padEnd(20)} ${l.coluna.padEnd(10)} pub ${String(l.pub).padStart(8)}  obt ${String(l.obt).padStart(8)}`);
  p();

  // ---------------------------------------------------------------- R2
  p("## 2. R2 — criterio de morte de OP-648 (15/ago) e varredura minuto a minuto");
  p();
  const pt15 = V1.PONTOS.find((x) => x.rotulo === "2026-08-15");
  const cDecl = conferir(cadeias, pt15.T, tabelas["2026-08-15"]);
  const cCorr = conferir(cadeias, T15_CORRIGIDO, tabelas["2026-08-15"]);
  p(`T declarado ${pt15.T}: ${cDecl.iguais}/${cDecl.celulas} celulas`);
  p(`T corrigido ${T15_CORRIGIDO}: ${cCorr.iguais}/${cCorr.celulas} celulas`);
  p(`CRITERIO DE MORTE DE OP-648: ${cCorr.iguais === cCorr.celulas && cCorr.celulas === 30 ? "NAO DISPAROU (30/30 no T corrigido)" : "DISPAROU (o T corrigido nao fecha 30/30)"}`);
  p();
  p("### 2.1 Minutos do dia que fecham todas as celulas da projecao (00:00Z a 23:59Z)");
  for (const rot of ["2026-08-15", "2026-08-19"]) {
    const base = Date.parse(rot + "T00:00:00Z");
    let melhor = -1;
    const fecham = [];
    const ptos = [];
    for (let m = 0; m < 1440; m += 1) {
      const T = new Date(base + m * 60_000).toISOString();
      const c = conferir(cadeias, T, tabelas[rot]);
      ptos.push(c.iguais);
      if (c.iguais > melhor) melhor = c.iguais;
      if (c.iguais === c.celulas) fecham.push(T.slice(11, 16));
    }
    const intervalos = [];
    for (const hm of fecham) {
      const last = intervalos.at(-1);
      const min = Number(hm.slice(0, 2)) * 60 + Number(hm.slice(3));
      if (last && last.fimMin === min - 1) { last.fim = hm; last.fimMin = min; } else intervalos.push({ ini: hm, fim: hm, fimMin: min });
    }
    const melhores = [];
    for (let m = 0; m < 1440; m += 1) if (ptos[m] === melhor) melhores.push(new Date(base + m * 60_000).toISOString().slice(11, 16));
    p(`  ${rot}: celulas na projecao ${conferir(cadeias, rot + "T12:00:00Z", tabelas[rot]).celulas}; melhor pontuacao do dia ${melhor}; minutos com pontuacao maxima ${melhores.length} (primeiro ${melhores[0]}Z, ultimo ${melhores.at(-1)}Z); intervalos que fecham tudo: ${intervalos.map((x) => x.ini + "-" + x.fim + "Z").join(", ") || "nenhum"}`);
  }
  p();

  // Os oito pontos nas duas versoes de 15/ago.
  const versoes = {
    v1: V1.PONTOS.map((x) => ({ ...x })),
    corrigida: V1.PONTOS.map((x) => (x.rotulo === "2026-08-15" ? { ...x, T: T15_CORRIGIDO } : { ...x })),
  };
  const medidos = {};
  for (const [nome, pts] of Object.entries(versoes)) medidos[nome] = pts.map((pt) => ({ pt, v: V1.vazaoAsOf(cadeias, Date.parse(pt.T)) }));

  // Ground truth de `criada` nas duas versoes.
  p("### 2.2 Ground truth de `criada` em 15/ago, nas duas versoes");
  p("| versao | T | horas | pass | media_h | rec2d | n | r |  RES-T-047 (808, 41, 19,7) | RES-T-072 s6 (32, 19, 1,62) |");
  p("|---|---|--:|--:|--:|--:|--:|--:|---|---|");
  for (const nome of ["v1", "corrigida"]) {
    const it = medidos[nome].find((x) => x.pt.rotulo === "2026-08-15");
    const c = it.v.espera_por_estado.find((x) => x.estado === "criada");
    const j = c.janela[W];
    const g47 = c.horas === 808 && c.passagens === 41 && c.media_horas === 19.7;
    const g72 = j.media_recente_horas === 32 && j.n === 19 && V1.razao(c) === 1.62;
    p(`| ${nome} | ${it.pt.T} | ${c.horas} | ${c.passagens} | ${c.media_horas} | ${j.media_recente_horas} | ${j.n} | ${V1.razao(c)} | ${g47 ? "3/3 iguais" : "DIVERGE"} | ${g72 ? "3/3 iguais" : "DIVERGE"} |`);
  }
  p();

  // ---------------------------------------------------------------- R3 + R4
  p("## 3. R3/R4 — tabela de 15/ago nas duas versoes, com o denominador simetrico");
  for (const nome of ["v1", "corrigida"]) {
    const it = medidos[nome].find((x) => x.pt.rotulo === "2026-08-15");
    p();
    p(`### 15/ago, versao ${nome}, T = ${it.pt.T}`);
    tabelaPonto(it.v, p);
  }
  p();
  p("## 4. R4 — os oito pontos completos, com r (producao) e r_sim (denominador simetrico), versao corrigida");
  for (const it of medidos.corrigida) {
    p();
    p(`### ${it.pt.rotulo}, T = ${it.pt.T}`);
    tabelaPonto(it.v, p);
  }
  p();

  p("## 5. Criterio de morte da tarefa e contagens, por versao e por denominador");
  for (const nome of ["v1", "corrigida"]) {
    for (const den of ["producao", "simetrico"]) {
      const f = den === "producao" ? V1.cruza : cruzaSim;
      p();
      p(`### versao ${nome}, denominador ${den}`);
      p("| ponto | T | top-1 | conjunto que cruza | igual a {top-1}? |");
      p("|---|---|---|---|---|");
      let iguais = 0, naoTop = 0, piso = 0, topNaoCruzaOutroCruza = 0, vazios = 0;
      const distintos = new Set();
      for (const it of medidos[nome]) {
        const top = it.v.espera_por_estado[0].estado;
        const cj = it.v.espera_por_estado.filter(f);
        const nomes = cj.map((x) => x.estado);
        const igual = nomes.length === 1 && nomes[0] === top;
        if (igual) iguais += 1;
        if (!nomes.length) vazios += 1;
        if (!nomes.includes(top) && nomes.length) topNaoCruzaOutroCruza += 1;
        for (const x of cj) if (x.estado !== top) {
          naoTop += 1; distintos.add(x.estado);
          const mh = den === "producao" ? x.media_horas : x.media_horas_fechadas;
          if (mh <= 1) piso += 1;
        }
        const rf = den === "producao" ? V1.razao : razaoSim;
        p(`| ${it.pt.rotulo} | ${it.pt.T} | ${top} | {${cj.map((x) => x.estado + " " + rf(x)).join("; ")}} | ${igual ? "SIM" : "nao"} |`);
      }
      p(`identico a {top-1} em ${iguais} de 8; pontos vazios ${vazios}; top-1 nao cruza e outro cruza em ${topNaoCruzaOutroCruza}; travessias nao-top-1 ${naoTop}, das quais com media (do denominador usado) <= 1h: ${piso}; estados distintos nao-top-1 que cruzam: ${distintos.size} {${[...distintos].sort().join(", ")}}`);
    }
  }
  p();

  // Secao 7.3: maior r do ponto contra o r do top-1, em 14 e 15/ago.
  p("## 6. Secao 7.3 — r de `resultado_entregue` contra r de `criada` em 14 e 15/ago");
  for (const nome of ["v1", "corrigida"]) for (const it of medidos[nome].filter((x) => ["2026-08-14", "2026-08-15"].includes(x.pt.rotulo))) {
    const by = (e) => it.v.espera_por_estado.find((x) => x.estado === e);
    const maior = [...it.v.espera_por_estado].filter((x) => V1.razao(x) != null && x.janela[W].n >= V1.N_MIN).sort((a, b) => V1.razao(b) - V1.razao(a))[0];
    p(`  ${nome.padEnd(9)} ${it.pt.rotulo} T=${it.pt.T}: resultado_entregue r=${V1.razao(by("resultado_entregue"))} (n=${by("resultado_entregue").janela[W].n}); criada r=${V1.razao(by("criada"))}; maior r com n>=5: ${maior.estado} ${V1.razao(maior)}`);
  }
  p();

  // ---------------------------------------------------------------- R5
  p("## 7. R5 — secao 7.5: passagens de `criada` e de outros estados em 12 e 13/ago");
  p("| ponto | estado | passagens | abertas | fechadas | n(2d) | fechadas fora da janela | r | r_sim |");
  p("|---|---|--:|--:|--:|--:|--:|--:|--:|");
  for (const it of medidos.v1.filter((x) => ["2026-08-12", "2026-08-13"].includes(x.pt.rotulo))) {
    for (const x of it.v.espera_por_estado) {
      const j = x.janela[W];
      const fech = x.passagens - x.abertas;
      p(`| ${it.pt.rotulo} | ${x.estado} | ${x.passagens} | ${x.abertas} | ${fech} | ${j.n} | ${fech - j.n} | ${V1.razao(x) ?? "—"} | ${razaoSim(x) ?? "—"} |`);
    }
  }
  p();

  // ---------------------------------------------------------------- controle
  p("## 8. Controle shuffle no ponto de 15/ago corrigido (mesmas 30 sementes da v1)");
  const M = 30;
  for (const nome of ["v1", "corrigida"]) {
    const it = medidos[nome].find((x) => x.pt.rotulo === "2026-08-15");
    const T = Date.parse(it.pt.T);
    const est = V1.passagensAsOf(cadeias, T);
    const kReal = it.v.espera_por_estado.filter(V1.cruza).length;
    const ks = [];
    for (let s = 1; s <= M; s += 1) ks.push(V1.kEmbaralhado(est, V1.xorshift(s * 2654435761), T));
    const media = ks.reduce((a, b) => a + b, 0) / M;
    const sigma = Math.sqrt(ks.reduce((a, b) => a + (b - media) ** 2, 0) / M);
    const cont = {};
    for (const k of ks) cont[k] = (cont[k] || 0) + 1;
    p(`  ${nome.padEnd(9)} T=${it.pt.T}: k real ${kReal}; <k> ${media.toFixed(2)} sigma ${sigma.toFixed(2)} min ${Math.min(...ks)} max ${Math.max(...ks)}; real acima das ${M}? ${kReal > Math.max(...ks) ? "SIM" : "nao"}; distribuicao ${Object.keys(cont).sort((a, b) => a - b).map((k) => "k=" + k + ":" + cont[k]).join(" ")}`);
  }
  p(`M = ${M}; percentil extremo resolvivel = 1 - 1/${M} = p${((1 - 1 / M) * 100).toFixed(1)}.`);
  p();
  return out.join("\n") + "\n";
}

module.exports = { main, tabelaVazao, conferir, razaoSim, cruzaSim, T15_CORRIGIDO };
if (require.main === module) process.stdout.write(main());
