#!/usr/bin/env node
// detectar-contradicoes.js — pega o MESMO objeto dado como confirmado num
// documento e como aberto/bloqueado/retratado em outro.
//
// Por que existe: `c₆` foi declarada "R3 confirmada" por cinco agentes de IA
// diferentes. Nenhum deles foi descuidado — o ROADMAP dizia "✅ CONCLUÍDA —
// verificado exato", enquanto o REGISTRY dizia "c₆ aberta" (sem nenhum claim) e
// o lab dizia "BLOQUEADA". Três documentos carregavam um campo de status para o
// mesmo objeto e ninguém os comparava.
//
// `audit.js` verifica o brain. `verificar-loop.js` verifica a estrutura do loop.
// Este verifica o CONTEÚDO: se as fontes concordam entre si.
//
// Uso:  node obsidian/labs/_governanca/ferramentas/detectar-contradicoes.js
// Exit: 0 = coerente (avisos permitidos) · 1 = CONTRADIÇÃO

const fs = require("fs");
const path = require("path");

const OBSIDIAN = path.resolve(__dirname, "..", "..", "..");
const LABS = path.join(OBSIDIAN, "labs");
const BRAIN = path.join(OBSIDIAN, "brain");
const CFG = path.join(__dirname, "objetos-vigiados.json");

const erros = [];
const avisos = [];
const oks = [];

// ─────────────────────────────────────────────────────── léxico de polaridade
// Conservador de propósito: só marcadores FORTES contam. "promissor",
// "validado localmente" e afins não entram — geram ruído sem pegar erro real.
const POSITIVO = [
  /✅/, /\bCONCLU[IÍ]DA\b/i, /\bCONFIRMAD[OA]\b/i, /\bverificad[oa] exat/i,
  /\bR3\b/, /\bexact fit\b/i, /\bperfect fit\b/i, /\bpromovid[oa]\b/i,
];
const NEGATIVO = [
  /❌/, /⛔/, /\bRETRATAD[OA]\b/i, /\bBLOQUEAD[AO]\b/i, /\baberta\b/i,
  /\bsobreajust/i, /\boverfit/i, /\brefutad[oa]\b/i, /\bR0\b/, /\bespúri/i,
];
// Anula a linha: histórico, correção, citação do erro. Sem isto, todo documento
// que EXPLICA o erro seria acusado de cometê-lo.
const NEUTRALIZA = [
  /\bestava errad/i, /\bera errad/i, /\bfoi corrigid/i, /\bREABERTA\b/i,
  /\bhist[oó]ric/i, /\bnão\s+(é|e)\s+R3\b/i, /\bjá foi declarada\b/i,
  /\bcinco (vezes|agentes)\b/i, /\bleia\b/i, /\bveredito consolidado\b/i,
  /\bNÃO confundir\b/i, /\bnunca (entrou|teve|aceitou)\b/i,
];

const classificar = (linha) => {
  if (NEUTRALIZA.some((r) => r.test(linha))) return null;
  const pos = POSITIVO.some((r) => r.test(linha));
  const neg = NEGATIVO.some((r) => r.test(linha));
  if (pos && neg) return null; // ambíguo na mesma linha: não conta
  return pos ? "positivo" : neg ? "negativo" : null;
};

// ────────────────────────────────────── varredura: SÓ superfícies de status
// Decisão de calibração, e ela é o coração da ferramenta: o detector compara
// **superfícies autoritativas de status**, não prosa.
//
// Logs, diários e hipóteses contêm, POR DESIGN, afirmações positivas passadas
// que depois foram refutadas — é o registro cronológico funcionando (§43: log
// datado se clarifica com nota, não se reescreve). Varrê-los produziu 26
// "positivos" para c₆ na primeira execução, quase todos legítimos. Um detector
// que grita em registro histórico é ignorado, e aí não detecta nada.
//
// Autoritativo = onde alguém afirma o status VIGENTE de algo.
const AUTORITATIVO = [
  /brain[\\/]REGISTRY\.md$/i,
  /brain[\\/]ROADMAP\.md$/i,
  /brain[\\/]\.research[\\/]STATE\.md$/i,
  /labs[\\/]README\.md$/i,
  /labs[\\/][^\\/]+[\\/]README\.md$/i,
  /pesquisa[\\/]estado\.md$/i,
  /pesquisa[\\/]avancos\.md$/i,
  /pesquisa[\\/]hipoteses\.md$/i,
  /propostas[\\/]fila\.md$/i,
];
// Nunca autoritativo, mesmo que case acima.
const HISTORICO = [
  /LOG\.md$/i, /LOG_PESQUISA\.md$/i, /diario\.md$/i, /LOG-CURADORIA\.md$/i,
  /[\\/]hipoteses[\\/]/i, /RETRACTIONS\.md$/i, /[\\/]red_team[\\/]/i,
  /[\\/]vereditos[\\/]/i, /[\\/]propostas[\\/]P-/i, /[\\/]notas[\\/]/i,
];

const ehAutoritativo = (p) =>
  !HISTORICO.some((r) => r.test(p)) && AUTORITATIVO.some((r) => r.test(p));

function* arquivosMd(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name === "__pycache__" || e.name.startsWith(".git")) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* arquivosMd(p);
    else if (e.name.endsWith(".md") && ehAutoritativo(p)) yield p;
  }
}

const rel = (p) => path.relative(OBSIDIAN, p).replace(/\\/g, "/");

// ─────────────────────────────────────────── 1. objetos vigiados (declarados)
function checarObjetosVigiados() {
  if (!fs.existsSync(CFG)) {
    erros.push("objetos-vigiados.json ausente — o detector não tem o que vigiar.");
    return;
  }
  const cfg = JSON.parse(fs.readFileSync(CFG, "utf8"));

  for (const obj of cfg.objetos) {
    const re = new RegExp(obj.padrao, "i");
    const isento = (f) => (obj.isencoes || []).some((i) => rel(f).includes(i));
    const afirm = { positivo: [], negativo: [] };

    for (const dir of [LABS, BRAIN]) {
      if (!fs.existsSync(dir)) continue;
      for (const f of arquivosMd(dir)) {
        if (isento(f)) continue;
        const linhas = fs.readFileSync(f, "utf8").split("\n");
        linhas.forEach((l, i) => {
          if (!re.test(l)) return;
          const c = classificar(l);
          if (c) afirm[c].push({ f: rel(f), n: i + 1, l: l.trim().slice(0, 110) });
        });
      }
    }

    const p = afirm.positivo.length;
    const n = afirm.negativo.length;

    if (p && n) {
      erros.push(
        `CONTRADIÇÃO em "${obj.nome}" (${obj.descricao}): ${p} afirmação(ões) POSITIVA(s) e ${n} NEGATIVA(s).\n` +
          `        esperado: ${obj.statusEsperado} — ${obj.porque}\n` +
          afirm.positivo.slice(0, 3).map((a) => `        [+] ${a.f}:${a.n}  ${a.l}`).join("\n") +
          (afirm.positivo.length > 3 ? `\n        [+] … +${afirm.positivo.length - 3}` : "") +
          "\n" +
          afirm.negativo.slice(0, 2).map((a) => `        [−] ${a.f}:${a.n}  ${a.l}`).join("\n")
      );
    } else if (obj.statusEsperado === "negativo" && p) {
      erros.push(
        `"${obj.nome}" afirmado como POSITIVO, mas o status esperado é negativo.\n` +
          `        ${obj.porque}\n` +
          afirm.positivo.slice(0, 3).map((a) => `        [+] ${a.f}:${a.n}  ${a.l}`).join("\n")
      );
    } else {
      oks.push(`"${obj.nome}": sem contradição (${p} pos / ${n} neg fora das isenções).`);
    }
  }
}

// ───────────────────────────── 2. estruturais: REGISTRY × RETRACTIONS × ROADMAP
function checarIDs() {
  const registry = fs.existsSync(path.join(BRAIN, "REGISTRY.md"))
    ? fs.readFileSync(path.join(BRAIN, "REGISTRY.md"), "utf8") : "";
  const roadmap = fs.existsSync(path.join(BRAIN, "ROADMAP.md"))
    ? fs.readFileSync(path.join(BRAIN, "ROADMAP.md"), "utf8") : "";

  // 2a. claim ✅ no REGISTRY que também aparece como retratado
  const confirmados = new Set();
  const retratados = new Set();
  for (const l of registry.split("\n")) {
    const m = l.match(/^\|\s*(C-\d+)\s*\|/);
    if (!m) continue;
    if (/\|\s*✅\s*\|/.test(l)) confirmados.add(m[1]);
    if (/RETRATAD/i.test(l)) retratados.add(m[1]);
  }
  const dupla = [...confirmados].filter((c) => retratados.has(c));
  if (dupla.length) {
    erros.push(`claims marcados ✅ E retratados ao mesmo tempo: ${dupla.join(", ")}`);
  } else {
    oks.push(`REGISTRY: ${confirmados.size} claims ✅, nenhum também retratado.`);
  }

  // 2b. OP em duas seções do ROADMAP
  const secao = {};
  let atual = null;
  for (const l of roadmap.split("\n")) {
    const s = l.match(/^##\s*§(\d)\./);
    if (s) { atual = s[1]; continue; }
    const m = l.match(/^\|\s*(OP-\d+R?)\s*\|/);
    if (m && atual) (secao[m[1]] ||= new Set()).add(atual);
  }
  const emDuas = Object.entries(secao).filter(([, s]) => s.size > 1);
  if (emDuas.length) {
    for (const [id, s] of emDuas) {
      erros.push(`${id} aparece em §${[...s].join(" e §")} do ROADMAP — uma OP tem um estado só.`);
    }
  } else {
    oks.push(`ROADMAP: ${Object.keys(secao).length} OPs, cada uma numa seção só.`);
  }

  // 2c. OP fechada como CONCLUÍDA cujo objeto não tem claim no REGISTRY
  //     — foi exatamente a forma do erro do c₆.
  // só em §3 (Fechadas), e ignorando linhas que já se declaram corrigidas
  let sec = null;
  for (const l of roadmap.split("\n")) {
    const s = l.match(/^##\s*§(\d)\./);
    if (s) { sec = s[1]; continue; }
    const m = l.match(/^\|\s*(OP-\d+R?)\s*\|/);
    if (!m || sec !== "3") continue;
    if (!/✅\s*(\*\*)?CONCLU/i.test(l)) continue;
    if (/REABERTA|estava errad|corrigid|FORA DO PIPELINE/i.test(l)) continue;
    const objs = [...l.matchAll(/c[₂-₉]|c_\d/g)].map((x) => x[0]);
    for (const o of new Set(objs)) {
      const idx = o.replace(/c[_]?/, "").replace(/[₂-₉]/, (d) => "₂₃₄₅₆₇₈₉".indexOf(d) + 2);
      const temClaim = new RegExp(`\\|\\s*C-\\d+\\s*\\|[^|]*c[₂-₉_]?${idx}`, "i").test(registry);
      if (!temClaim) {
        avisos.push(
          `${m[1]} está CONCLUÍDA no ROADMAP e menciona "${o}", mas não há claim C-NNN correspondente no REGISTRY. ` +
            `Foi assim que c₆ passou por confirmado — confira antes de aceitar.`
        );
      }
    }
  }
}

// ───────────────────────────────────────────────────────────────────── main
checarObjetosVigiados();
checarIDs();

const b = (s) => `\x1b[1m${s}\x1b[0m`;
console.log(`\n${b("DETECTOR DE CONTRADIÇÕES")}\n`);
for (const m of oks) console.log(`  \x1b[32mok\x1b[0m    ${m}`);
for (const m of avisos) console.log(`  \x1b[33maviso\x1b[0m ${m}`);
for (const m of erros) console.log(`  \x1b[31mERRO\x1b[0m  ${m}`);
console.log(`\n  ${oks.length} ok | ${avisos.length} avisos | ${erros.length} contradições\n`);

if (erros.length) {
  console.log(`  \x1b[31m\x1b[1mCONTRADIÇÃO\x1b[0m — duas fontes discordam. Corrija antes de delegar ou promover.\n`);
  process.exit(1);
}
console.log(`  \x1b[32m\x1b[1mPASSOU\x1b[0m — as fontes concordam.\n`);
