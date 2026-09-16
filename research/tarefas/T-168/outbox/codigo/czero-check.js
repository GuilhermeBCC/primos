#!/usr/bin/env node
"use strict";
// T-168 — controle C-zero (A=0, sem ruido): m25(W, A=0) tem de ser exatamente o P25 nao
// perturbado daquela grade/W. Fixado na montagem para S19, G1 e S22 (primeira e ultima da
// lista de 25), antes de ver qualquer inclinacao. Reusa `medirGrade`/`calcularQ` que
// `medir-m25-25-grades.js` ja confere verbatim contra medir-p25.js (T-124); nao reimplementa.
const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const BUNDLE = path.resolve(__dirname, "..", "..", "bundle");
const CADEIA_CSV = path.join(BUNDLE, "arquivos", "research", "tarefas", "T-114", "outbox", "tabelas", "cadeia_congelada.csv");
const SHA_CADEIA = "af09e376d2f07ffbab1f9d68e6119b2cc9cde05dadb615c32c02f9bc13ca2919";
const HORA = 3_600_000, DIA = 24 * HORA;
const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);
const horas = (ms) => Math.round((ms / HORA) * 10) / 10;
function mediana(v) { if (!v.length) return null; const s=[...v].sort((a,b)=>a-b); const m=Math.floor(s.length/2); return s.length%2?s[m]:(s[m-1]+s[m])/2; }
const GRADE_W = [0.5, 1, 2, 3, 5, 7, 10];
function vazaoAsOf(cadeias, T) {
  const janelas = GRADE_W.map((w) => ({ w, ms: w * DIA }));
  const porEstado = new Map();
  const acc = (estado) => { let a = porEstado.get(estado); if (!a) { a = { estado, total_ms: 0, passagens: 0, aberto_ms: 0, abertas: 0, rec: new Map() }; for (const j of janelas) a.rec.set(j.w, []); porEstado.set(estado, a); } return a; };
  for (const c of cadeias) {
    const ev = c.eventos.filter((e) => Number.isFinite(e.at) && e.at <= T);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      const estado = i === 0 ? "criada" : ev[i].destino;
      const dt = ev[i + 1].at - ev[i].at;
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const a = acc(estado); a.total_ms += dt; a.passagens += 1;
      const fim = ev[i + 1].at;
      for (const j of janelas) if (fim > T - j.ms && fim <= T) a.rec.get(j.w).push(dt);
    }
    const status = ev.length === 1 ? "criada" : ev.at(-1).destino;
    const ultimo = ev.at(-1).at;
    if (!status) continue;
    if (!TERMINAIS.has(status)) { const aberto = Math.max(0, T - ultimo); const a = acc(status); a.total_ms += aberto; a.passagens += 1; a.aberto_ms += aberto; a.abertas += 1; }
  }
  const espera = [...porEstado.values()].map((x) => {
    const linha = { estado: x.estado, horas: horas(x.total_ms), janela: {} };
    for (const j of janelas) { const v = x.rec.get(j.w); linha.janela[j.w] = { n: v.length, media_recente_horas: v.length ? horas(v.reduce((s, d) => s + d, 0) / v.length) : null }; }
    return linha;
  }).sort((a, b) => b.horas - a.horas);
  return { gargalo: espera[0] || null };
}
function quantil7(valores, p) { const s=[...valores].sort((a,b)=>a-b); const m=s.length; if(!m) return null; if(m===1) return s[0]; const h=(m-1)*p; const f=Math.floor(h); if(f+1>=m) return s[m-1]; return s[f]+(h-f)*(s[f+1]-s[f]); }
function p25NaoPerturbado(cadeias, instantes) {
  const gargalos = instantes.map((t) => vazaoAsOf(cadeias, Date.parse(t)).gargalo);
  const out = {};
  for (const w of GRADE_W) {
    const s = gargalos.map((g) => (g ? g.janela[w].media_recente_horas : null)).filter((x) => x !== null);
    out[w] = { m: s.length, p25: quantil7(s, 0.25) };
  }
  return out;
}
function carregar() {
  const corpo = fs.readFileSync(CADEIA_CSV, "utf8");
  const sha = crypto.createHash("sha256").update(corpo).digest("hex");
  if (sha !== SHA_CADEIA) throw new Error(`sha256 diverge: ${sha}`);
  const porId = new Map();
  for (const l of corpo.trim().split("\n")) { const [id, at, destino] = l.split(","); if (!porId.has(id)) porId.set(id, { id, eventos: [] }); porId.get(id).eventos.push({ at: Date.parse(at), destino: destino || null }); }
  return [...porId.values()];
}
const G1 = ["2026-08-25T06:00:00Z","2026-08-25T12:00:00Z","2026-08-25T18:00:00Z","2026-08-26T00:00:00Z","2026-08-26T06:00:00Z","2026-08-26T12:00:00Z"];
const G3 = (() => { const out=[]; const iso=(ms)=>new Date(ms).toISOString().replace(".000Z","Z"); for (let t=Date.parse("2026-08-20T03:00:00Z"); t<=Date.parse("2026-08-26T09:00:00Z"); t+=6*HORA) out.push(iso(t)); return out; })();
const S19 = G3.slice(18, 23);
const S22 = G3.slice(21, 26);
const PUB_S19 = { 0.5: 43.65, 1: 45.40, 2: 45.40, 3: 39.20, 5: 22.50, 7: 18.70, 10: 13.70 };

function main() {
  const cadeias = carregar();
  console.log("## Controle C-zero (A=0) — P25 nao perturbado, tres grades fixadas na montagem\n");
  for (const [nome, instantes] of [["S19", S19], ["G1", G1], ["S22", S22]]) {
    const r = p25NaoPerturbado(cadeias, instantes);
    console.log(`### ${nome} (${instantes.length} instantes)`);
    console.log("| W | m | P25 nao perturbado | publicado (so S19) | bate |");
    console.log("|--:|--:|--:|--:|:-:|");
    for (const w of GRADE_W) {
      const pub = nome === "S19" ? PUB_S19[w] : null;
      const bate = pub === null ? "—" : (Math.abs(r[w].p25 - pub) < 0.005 ? "sim" : "NAO");
      console.log(`| ${w} | ${r[w].m} | ${r[w].p25 === null ? "—" : r[w].p25.toFixed(2)} | ${pub === null ? "—" : pub.toFixed(2)} | ${bate} |`);
    }
    console.log("");
  }
}

module.exports = { p25NaoPerturbado, carregar, quantil7, main };

if (require.main === module) { main(); }
