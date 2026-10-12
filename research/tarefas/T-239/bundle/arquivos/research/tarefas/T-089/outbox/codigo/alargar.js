// research-meta
// id: T-089:codigo:alargar
// tipo_documento: operacao.codigo
// autoria: Guilherme Farias Lima
// gerado_por: agente-cientifico (agente-2)
// tarefa_id: T-089
// ---
// Gera as variantes de m2_ec_fast.cpp e m2_ec_logdetrend.cpp a partir das copias CONGELADAS do bundle.
// Unicas alteracoes: (1) intervalo do indice da grade de alpha (passo e origem inalterados, grade antiga
// contida na nova); (2) MAX_P=10^6 nas variantes de ground truth/controle. Cada substituicao exige
// exatamente uma ocorrencia, senao aborta.
//
// Uso: node alargar.js <dir-de-trabalho-fora-do-repo>
"use strict";
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const BUNDLE = path.resolve(__dirname, "..", "..", "bundle", "arquivos");
const FONTES = {
  fast: {
    arquivo: path.join(BUNDLE, "fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_fast.cpp"),
    sha256: "4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e",
    grade: ["for(int t=0;t<3000;t++){", "for(int t=-375;t<=6373;t++){"],
    ponto: (i) => -0.2 + 0.8 * i / 2999.0,
    antigo: [0, 2999], novo: [-375, 6373],
  },
  log: {
    arquivo: path.join(BUNDLE, "research/tarefas/T-211/outbox/codigo-recuperado/m2_ec_logdetrend.cpp"),
    sha256: "bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a",
    grade: ["for(int ti=0;ti<4000;ti++){", "for(int ti=0;ti<=7199;ti++){"],
    ponto: (i) => -0.3 + 1.0 * i / 3999.0,
    antigo: [0, 3999], novo: [0, 7199],
  },
};
const MAXP = ["const i64 MAX_P=1000000000LL;", "const i64 MAX_P=1000000LL;"];

const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");

function trocarUma(texto, [de, para], rotulo) {
  const n = texto.split(de).length - 1;
  if (n !== 1) throw new Error(`${rotulo}: esperado 1 ocorrencia de ${JSON.stringify(de)}, achei ${n}`);
  return texto.replace(de, para);
}

function gerar(dir) {
  fs.mkdirSync(dir, { recursive: true });
  const linhas = [];
  for (const [nome, f] of Object.entries(FONTES)) {
    const bytes = fs.readFileSync(f.arquivo);
    const h = sha(bytes);
    if (h !== f.sha256) throw new Error(`${nome}: sha256 ${h} != congelado ${f.sha256}`);
    linhas.push(`FONTE ${nome} sha256=${h} bytes=${bytes.length}`);
    const orig = bytes.toString("utf8");
    const largo = trocarUma(orig, f.grade, `${nome}/grade`);
    const variantes = {
      [`${nome}_orig6.cpp`]: trocarUma(orig, MAXP, `${nome}/maxp`),
      [`${nome}_largo6.cpp`]: trocarUma(largo, MAXP, `${nome}/maxp`),
      [`${nome}_largo9.cpp`]: largo,
    };
    for (const [arq, txt] of Object.entries(variantes)) {
      fs.writeFileSync(path.join(dir, arq), txt);
      linhas.push(`VARIANTE ${arq} sha256=${sha(Buffer.from(txt, "utf8"))}`);
    }
    const [a0, a1] = f.antigo, [n0, n1] = f.novo;
    linhas.push(`GRADE ${nome} antiga i=[${a0},${a1}] alpha=[${f.ponto(a0).toFixed(5)},${f.ponto(a1).toFixed(5)}] pontos=${a1 - a0 + 1}`);
    linhas.push(`GRADE ${nome} nova   i=[${n0},${n1}] alpha=[${f.ponto(n0).toFixed(5)},${f.ponto(n1).toFixed(5)}] pontos=${n1 - n0 + 1} passo=${(f.ponto(1) - f.ponto(0)).toExponential(4)}`);
  }
  // por que nao manter o numero de pontos: alpha=0.6 no reticulado -0.3+1.8*t/2999
  linhas.push(`ALTERNATIVA-rejeitada fast t(alpha=0.6) com 3000 pontos em [-0.3,1.5] = ${(0.9 * 2999 / 1.8).toFixed(4)}`);
  const pre = fs.readFileSync(path.resolve(__dirname, "..", "tabelas", "preregistro.txt"));
  linhas.push(`PREREGISTRO sha256(LF)=${sha(Buffer.from(pre.toString("utf8").replace(/\r\n/g, "\n"), "utf8"))}`);
  return linhas;
}

module.exports = { gerar, trocarUma, FONTES };

if (require.main === module) {
  const dir = process.argv[2];
  if (!dir) { console.error("uso: node alargar.js <dir>"); process.exit(2); }
  for (const l of gerar(path.resolve(dir))) console.log(l);
}
