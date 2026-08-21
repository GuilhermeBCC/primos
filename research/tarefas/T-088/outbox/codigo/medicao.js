#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-088.medicao
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-21
// atualizado_em: 2026-08-21
//
// T-088 — decidir se m2_ec_fast.cpp e m2_ec_detrended.cpp implementam o mesmo detrend,
// POR LEITURA dos dois fontes congelados. Nao compila e nao executa nenhum dos dois
// binarios: a clausula 3 do criterio de morte e justamente o que se dispara se leitura
// nao bastar.
//
// Le SOMENTE de bundle/arquivos/. Escreve SOMENTE em outbox/tabelas/saida_medicao.txt.
//
// GROUND TRUTH PRIMEIRO (papel agente-cientifico secao 3): antes de qualquer medicao
// sobre os fontes, o programa (a) confere o sha256 dos dois arquivos contra o valor que
// instrucoes.md declara e (b) roda um crivo proprio para pi(10^6) e pi(10^7) e compara
// com a tabela do papel. Falhou qualquer um, nenhum numero abaixo vale.
"use strict";

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const BUNDLE = path.resolve(__dirname, "..", "..", "bundle", "arquivos");
const CODIGO = "legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo";
const RESULT = "legacy/brain/pesquisas/primos_curva_eliptica/resultados";

const SAIDA = path.resolve(__dirname, "..", "tabelas", "saida_medicao.txt");
fs.mkdirSync(path.dirname(SAIDA), { recursive: true });

const out = [];
const say = (s = "") => { out.push(s); };

function ler(rel) {
  const abs = path.join(BUNDLE, rel);
  const buf = fs.readFileSync(abs);
  return { rel, buf, sha256: crypto.createHash("sha256").update(buf).digest("hex"), linhas: buf.toString("utf8").split(/\r?\n/) };
}

// Crivo de Eratostenes proprio. Nao ha valor de pi copiado de lugar nenhum: os dois
// numeros abaixo saem daqui, e so DEPOIS sao comparados com a tabela do papel.
function pi(limite) {
  const composto = new Uint8Array(limite + 1);
  let n = 0;
  for (let i = 2; i <= limite; i++) {
    if (composto[i]) continue;
    n++;
    if (i * i <= limite) for (let j = i * i; j <= limite; j += i) composto[j] = 1;
  }
  return n;
}

// ---------------------------------------------------------------- portao 0: sha256
const DECLARADO = {
  "m2_ec_fast.cpp": "4a367ad3ab25bb4bfd5e8ddf55ed68ff60121aa396b65d912eac54a692d48e7e",
  "m2_ec_detrended.cpp": "f2c17abe7cdf0489186c98458b391ccde1f970adceb74e0b0ea7d6e8d376f210",
};

say("== PORTAO 0 — sha256 dos dois objetos contra o declarado em instrucoes.md ==");
say("");
const fontes = {};
let portao0 = true;
for (const nome of Object.keys(DECLARADO)) {
  const f = ler(CODIGO + "/" + nome);
  fontes[nome] = f;
  const ok = f.sha256 === DECLARADO[nome];
  if (!ok) portao0 = false;
  say("  " + nome.padEnd(22) + " " + f.buf.length + " B  " + f.sha256 + "  " + (ok ? "CONFERE" : "DIVERGE"));
}
say("");
say("  portao 0: " + (portao0 ? "PASSOU" : "FALHOU"));
say("");

// ---------------------------------------------------------------- portao 1: pi tabelado
// A tabela do papel agente-cientifico secao 3 traz pi(10^6)=78498 e pi(10^7)=664579.
// Rodo o crivo e comparo. pi(10^9)=50847534 tambem esta na tabela do papel e NAO e
// crivado aqui (custo); onde ele for usado abaixo, entra rotulado como TABELADO.
say("== PORTAO 1 — crivo proprio contra a tabela de ground truth do papel (secao 3) ==");
say("");
const TABELA = { 1000000: 78498, 10000000: 664579 };
let portao1 = true;
const medido = {};
for (const lim of Object.keys(TABELA).map(Number)) {
  const v = pi(lim);
  medido[lim] = v;
  const ok = v === TABELA[lim];
  if (!ok) portao1 = false;
  say("  pi(" + lim + ") crivado = " + v + "   tabelado = " + TABELA[lim] + "   " + (ok ? "CONFERE" : "DIVERGE"));
}
say("");
say("  portao 1: " + (portao1 ? "PASSOU" : "FALHOU"));
say("");
if (!portao0 || !portao1) {
  say("!! PORTAO REPROVOU — nenhum resultado deste programa vale. Interrompido.");
  fs.writeFileSync(path.resolve(__dirname, "..", "tabelas", "saida_medicao.txt"), out.join("\n") + "\n");
  process.exit(1);
}

// ---------------------------------------------------------------- medicao 1: MAX_P
// Clausula 2 do criterio de morte: morre se os dois MAX_P forem IGUAIS.
say("== MEDICAO 1 — literal MAX_P em cada fonte (clausula 2 do criterio de morte) ==");
say("");
const maxp = {};
for (const nome of Object.keys(fontes)) {
  const f = fontes[nome];
  const achados = [];
  f.linhas.forEach((linha, i) => {
    const m = linha.match(/MAX_P\s*=\s*([0-9]+)/);
    if (m) achados.push({ linha: i + 1, valor: Number(m[1]), texto: linha.trim() });
  });
  maxp[nome] = achados;
  for (const a of achados) say("  " + nome.padEnd(22) + " L" + String(a.linha).padStart(3) + "  MAX_P = " + a.valor + "  (10^" + Math.log10(a.valor) + ")   " + a.texto);
}
say("");
const vFast = maxp["m2_ec_fast.cpp"][0].valor;
const vDet = maxp["m2_ec_detrended.cpp"][0].valor;
say("  MAX_P iguais? " + (vFast === vDet ? "SIM" : "NAO") + "  (" + vFast + " vs " + vDet + ", razao " + (vFast / vDet) + ")");
say("  clausula 2 dispara? " + (vFast === vDet ? "SIM" : "NAO"));
say("");

// RIVAL DA CLAUSULA 2, e ela vem de RES-T-061 L322-325: em m2_ec_psiE.cpp:135 o
// `MAX_P` e SOBRESCRITIVEL por argv, logo ler o literal no fonte daria o PADRAO e nao a
// escala da corrida. Se qualquer um destes dois lesse argv, a comparacao de literais
// acima nao decidiria nada. Meco em vez de assumir.
say("  -- rival: o literal e so o padrao? (RES-T-061 L322-325 mede isso em m2_ec_psiE.cpp) --");
let sobrescritivel = 0;
for (const nome of Object.keys(fontes)) {
  const f = fontes[nome];
  const hits = [];
  f.linhas.forEach((linha, i) => { if (/\b(argc|argv|getenv)\b/.test(linha)) hits.push("L" + (i + 1) + ": " + linha.trim()); });
  if (hits.length) sobrescritivel++;
  const assinatura = f.linhas.map((l, i) => [i + 1, l]).filter((par) => /int\s+main\s*\(/.test(par[1]));
  say("    " + nome.padEnd(22) + " ocorrencias de argc/argv/getenv: " + hits.length + "   assinatura: " + assinatura.map((par) => "L" + par[0] + ": " + par[1].trim()).join(" "));
  for (const h of hits) say("       " + h);
}
say("    MAX_P sobrescritivel em algum dos dois? " + (sobrescritivel ? "SIM em " + sobrescritivel : "NAO"));
say("    logo o literal e a escala da corrida? " + (sobrescritivel ? "NAO — a comparacao de literais nao decide" : "SIM"));
say("");

// ---------------------------------------------------------------- medicao 2: detrend
// Clausula 1: morre se APENAS UM dos dois contiver subtracao de drift.
// Clausula 3: morre se a rotina nao for localizavel por leitura em algum dos dois.
//
// Nao busco por tema. Busco pelas TRES pecas que a subtracao S2 - mu*pi(X) exige:
//   (a) definicao de mu como media: soma / contagem de primos;
//   (b) subtracao desse mu do acumulador, uma vez por primo (ou vezes a contagem);
//   (c) o produto mu * contagem aparecendo como quantidade nomeada.
// Uma peca isolada nao decide; as tres juntas sao a rotina.
say("== MEDICAO 2 — as tres pecas da subtracao S2 - mu*pi(X), por fonte (clausulas 1 e 3) ==");
say("");
const PECAS = [
  { chave: "(a) mu = soma / contagem de primos", re: /=\s*(sum_apsp|S2)\s*\/\s*(primes\.size\(\)|total_primes|count_nonzero)/ },
  { chave: "(b) subtracao do mu do acumulado", re: /-\s*mu(_total)?\s*(\*|;|\s*\)|$)/ },
  { chave: "(c) produto mu * contagem de primos", re: /mu(_total)?\s*\*\s*(\(double\))?\s*(primes\.size\(\)|total_primes|samples\[i\]\.pi_x|\(double\)samples)/ },
];
const pecasPorFonte = {};
for (const nome of Object.keys(fontes)) {
  const f = fontes[nome];
  pecasPorFonte[nome] = {};
  say("  --- " + nome + " ---");
  for (const p of PECAS) {
    const hits = [];
    f.linhas.forEach((linha, i) => { if (p.re.test(linha)) hits.push("L" + (i + 1) + ": " + linha.trim()); });
    pecasPorFonte[nome][p.chave] = hits;
    say("   " + p.chave + ": " + hits.length + " linha(s)");
    for (const h of hits) say("      " + h);
  }
  const completo = PECAS.every((p) => pecasPorFonte[nome][p.chave].length > 0);
  say("   as tres pecas presentes? " + (completo ? "SIM" : "NAO"));
  say("");
}
const temDetrend = {};
for (const nome of Object.keys(pecasPorFonte)) temDetrend[nome] = PECAS.every((p) => pecasPorFonte[nome][p.chave].length > 0);
const quantos = Object.keys(temDetrend).filter((n) => temDetrend[n]).length;
say("  fontes com a rotina completa: " + quantos + " de 2");
say("  clausula 1 (APENAS UM detrenda) dispara? " + (quantos === 1 ? "SIM" : "NAO"));
say("");

// ---------------------------------------------------------------- medicao 3: legivel
say("== MEDICAO 3 — autossuficiencia de leitura (clausula 3) ==");
say("");
let clausula3 = false;
for (const nome of Object.keys(fontes)) {
  const f = fontes[nome];
  const incs = f.linhas.filter((l) => /^\s*#include/.test(l)).map((l) => l.trim());
  const externos = incs.filter((l) => /"/.test(l));
  const temMain = f.linhas.some((l) => /int\s+main\s*\(/.test(l));
  const leArquivo = f.linhas.filter((l) => /\b(fopen|ifstream|ofstream|freopen)\b/.test(l));
  say("  " + nome);
  say("    #include: " + incs.length + " (" + incs.join(" ") + ")");
  say("    include de cabecalho local (aspas): " + externos.length);
  say("    tem int main(): " + (temMain ? "SIM" : "NAO"));
  say("    le arquivo de dados externo: " + (leArquivo.length ? "SIM" : "NAO"));
  const localizavel = temMain && externos.length === 0 && leArquivo.length === 0 && temDetrend[nome];
  if (!localizavel) clausula3 = true;
  say("    rotina de detrend localizavel so por leitura deste arquivo? " + (localizavel ? "SIM" : "NAO"));
  say("");
}
say("  clausula 3 dispara? " + (clausula3 ? "SIM" : "NAO"));
say("");

// ---------------------------------------------------------------- medicao 4: mesma conta?
// A pergunta nao e "os dois detrendam" e sim "os dois implementam O MESMO detrend".
// Aqui separo o que e IDENTICO do que so PARECE identico, linha a linha.
say("== MEDICAO 4 — o detrend e o MESMO? peca por peca, com a linha de cada fonte ==");
say("");
const EIXOS = [
  { eixo: "dominio de mu (sobre que faixa a media e tirada)", fast: /double\s+mu\s*=\s*S2\s*\/\s*total_primes/, det: /double\s+mu_total\s*=\s*sum_apsp\s*\/\s*primes\.size\(\)/ },
  { eixo: "contagem que multiplica mu", fast: /s2d\s*=\s*samples\[i\]\.s2r\s*-\s*mu\s*\*\s*\(double\)samples\[i\]\.pi_x/, det: /S2d\[i\]\s*=\s*S2d\[i-1\]\s*\+\s*ap\[i\]/ },
  { eixo: "motor de a_p", fast: /cornacchia\s*\(p,s,t\)/, det: /!eisenstein\(p,s,t\)/ },
  { eixo: "teto da busca de ponto na curva", fast: /for\(i64 x=1;x<200;x\+\+\)/, det: /for\(long long x=1;x<p&&x<1000;x\+\+\)/ },
  { eixo: "mu alternativo calculado e NAO usado no detrend", fast: /mu_split/, det: /mu_split/ },
];
for (const e of EIXOS) {
  const lf = fontes["m2_ec_fast.cpp"].linhas.map((l, i) => [i + 1, l]).filter((par) => e.fast.test(par[1]));
  const ld = fontes["m2_ec_detrended.cpp"].linhas.map((l, i) => [i + 1, l]).filter((par) => e.det.test(par[1]));
  say("  " + e.eixo);
  say("    fast      " + (lf.map((par) => "L" + par[0] + ": " + par[1].trim()).join(" | ") || "(nenhuma linha casa)"));
  say("    detrended " + (ld.map((par) => "L" + par[0] + ": " + par[1].trim()).join(" | ") || "(nenhuma linha casa)"));
  say("");
}

// ---------------------------------------------------------------- medicao 5: escala x documento
// Quem produziu o 0.894? A escala do fonte e o discriminador: pi(MAX_P) contra a
// contagem de primos que cada linha do documento cita.
say("== MEDICAO 5 — pi(MAX_P) de cada fonte contra as contagens citadas nos documentos ==");
say("");
const PI_1E9_TABELADO = 50847534; // tabela do papel secao 3; NAO crivado aqui
say("  m2_ec_detrended.cpp  MAX_P=" + vDet + "  -> pi = " + medido[10000000] + " (crivado neste programa)");
say("  m2_ec_fast.cpp       MAX_P=" + vFast + "  -> pi = " + PI_1E9_TABELADO + " (TABELADO no papel, nao crivado aqui)");
say("");
for (const doc of ["resultados_m2_ec_2026-05-16.md", "resultados_m2_ec_2026-05-14.md"]) {
  const f = ler(RESULT + "/" + doc);
  say("  --- " + doc + " (sha256 " + f.sha256.slice(0, 8) + ") — linhas com contagem de primos ---");
  f.linhas.forEach((linha, i) => {
    if (/(50\.8M|664K|5\.76M|664579|50847534)/.test(linha)) say("    L" + (i + 1) + ": " + linha.trim());
  });
  say("");
}
say("  664579 == pi(10^6)? " + (medido[1000000] === 664579 ? "SIM" : "NAO") + "   (pi(10^6) crivado = " + medido[1000000] + ")");
say("  664579 == pi(10^7)? " + (medido[10000000] === 664579 ? "SIM" : "NAO") + "   (pi(10^7) crivado = " + medido[10000000] + ")");
say("");

// ---------------------------------------------------------------- veredito das clausulas
say("== VEREDITO DAS TRES CLAUSULAS DE MORTE (pre-registradas) ==");
say("");
say("  1. apenas um dos dois contem subtracao de drift .............. " + (quantos === 1 ? "DISPARA" : "nao dispara"));
say("  2. os dois MAX_P sao iguais ................................. " + (vFast === vDet ? "DISPARA" : "nao dispara"));
say("  3. rotina nao localizavel por leitura em algum dos dois ...... " + (clausula3 ? "DISPARA" : "nao dispara"));
say("");
say("  alguma clausula disparou? " + (quantos === 1 || vFast === vDet || clausula3 ? "SIM" : "NAO"));
say("");

fs.writeFileSync(path.resolve(__dirname, "..", "tabelas", "saida_medicao.txt"), out.join("\n") + "\n");
process.stdout.write(out.join("\n") + "\n");
