#!/usr/bin/env node
// research-meta
// id: T-216-comparar
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-05
// atualizado_em: 2026-10-05
// Uso: node comparar.js v0.json v1.json v2.json <pasta-saida>
// Le as tres saidas de varredura.js e escreve: contagens por termo (V0, V1, V2), V1-V2, V2-V1
// (com a linha crua) e V0-V2 classificado pelo oraculo pre-registrado (oraculo.js).
"use strict";
const fs = require("node:fs"), path = require("node:path");
const { classificar } = require("./oraculo.js");
// Corpo dentro de `comparar()` e main sob `require.main === module` (CODIGO_SEM_INTERFACE de
// tarefas.js), depois da primeira tentativa de entrega; logica inalterada.
function comparar(a0, a1, a2, out) {
const ler = (p) => JSON.parse(fs.readFileSync(p, "utf8"));
const v0 = ler(a0), v1 = ler(a1), v2 = ler(a2);
const chave = (h) => `${h.termo}\u0000${h.arquivo}\u0000${h.linha}`;
const mapa = (v) => new Map(v.hits.map((h) => [chave(h), h]));
const m0 = mapa(v0), m1 = mapa(v1), m2 = mapa(v2);
const menos = (a, b) => [...a.values()].filter((h) => !b.has(chave(h)));
const cel = (s) => String(s).replace(/\|/g, "\\|").replace(/`/g, "'");
const ROOT = path.resolve(__dirname, "..", "..", "..", "..", "..");
const cache = new Map();
const cru = (h) => { if (!cache.has(h.arquivo)) cache.set(h.arquivo, fs.readFileSync(path.join(ROOT, h.arquivo), "utf8").split(/\r?\n/)); return cache.get(h.arquivo)[h.linha - 1]; };
const cab = (titulo, fonte) => `---\nid: T-216-${titulo}\ntipo_documento: investigacao.resultado\nestado_documental: ativo\nautoria: Guilherme Farias Lima\nalvo_entidade: T-216\nator: agente-2\ncriado_em: 2026-10-05\natualizado_em: 2026-10-05\n---\n\n# T-216 — ${titulo}\n\nFonte: ${fonte}\n\n`;
const fonte = "`node research/tarefas/T-216/outbox/codigo/comparar.js` sobre as saidas de `codigo/varredura.js` para V0 (2d5804c6), V1 (107a90fe) e V2 (consertada), universo = todo .md/.txt/.tex UTF-8 de fontes-legadas/, termos = tabelas/termos-varredura.txt, maxHits = Infinity.";

// contagens
let t = cab("contagens-por-termo", fonte) + `Arquivos varridos: V0 ${v0.arquivos_varridos}, V1 ${v1.arquivos_varridos}, V2 ${v2.arquivos_varridos}; nao UTF-8: ${v0.nao_utf8.length}, ${v1.nao_utf8.length}, ${v2.nao_utf8.length}.\n\n| termo | efetiva V1 | efetiva V2 | V0 | V1 | V2 |\n|---|---|---|--:|--:|--:|\n`;
for (const q of v1.consultas) { const q2 = v2.consultas.find((x) => x.original === q.original); t += `| \`${cel(q.original)}\` | \`${cel(q.efetiva)}\` | \`${cel(q2.efetiva)}\` | ${v0.por_termo[q.original]} | ${v1.por_termo[q.original]} | ${v2.por_termo[q.original]} |\n`; }
t += `| **total** | | | ${v0.total_hits} | ${v1.total_hits} | ${v2.total_hits} |\n`;
fs.writeFileSync(path.join(out, "contagens-por-termo.md"), t);

// V1 - V2
const d12 = menos(m1, m2);
let s = cab("v1-menos-v2", fonte) + `Hits do vivo 107a90fe que a versao consertada nao devolve: **${d12.length}** (o criterio de aceitacao exige zero).\n\n| termo | arquivo | linha | linha crua |\n|---|---|--:|---|\n`;
for (const h of d12) s += `| \`${cel(h.termo)}\` | ${h.arquivo} | ${h.linha} | ${cel(cru(h)).slice(0, 300)} |\n`;
fs.writeFileSync(path.join(out, "v1-menos-v2.md"), s);

// V2 - V1
const d21 = menos(m2, m1);
const porT = {}; for (const h of d21) porT[h.termo] = (porT[h.termo] || 0) + 1;
s = cab("v2-menos-v1", fonte) + `Hits novos da versao consertada (ausentes no vivo 107a90fe): **${d21.length}**. Por termo: ${Object.entries(porT).map(([k, v]) => `\`${k}\` ${v}`).join(", ") || "nenhum"}. Cada linha com a classificacao do oraculo sobre a linha crua (informativa: o criterio (4) so a exige para V0-V2).\n\n| termo | arquivo | linha | oraculo | linha crua |\n|---|---|--:|---|---|\n`;
for (const h of d21) s += `| \`${cel(h.termo)}\` | ${h.arquivo} | ${h.linha} | ${classificar(h.termo, cru(h))} | ${cel(cru(h)).slice(0, 300)} |\n`;
fs.writeFileSync(path.join(out, "v2-menos-v1.md"), s);

// V0 - V2
const d02 = menos(m0, m2);
const cls = {}; const porTC = {};
for (const h of d02) { const c = classificar(h.termo, cru(h)); h.oraculo = c; cls[c] = (cls[c] || 0) + 1; const k = `${h.termo}\u0000${c}`; porTC[k] = (porTC[k] || 0) + 1; }
s = cab("v0-menos-v2", fonte) + `Hits da versao pre-T-214 (2d5804c6) ausentes na consertada: **${d02.length}**. Classificacao do oraculo pre-registrado: ${Object.entries(cls).map(([k, v]) => `${k} ${v}`).join("; ")}. O criterio (4) exige zero TOKEN INTEIRO.\n\n## Por termo e classe\n\n| termo | classe | n |\n|---|---|--:|\n`;
for (const [k, v] of Object.entries(porTC).sort()) { const [termo, c] = k.split("\u0000"); s += `| \`${cel(termo)}\` | ${c} | ${v} |\n`; }
s += `\n## Hits TOKEN INTEIRO e SEM OCORRENCIA CRUA (linha crua)\n\n| termo | arquivo | linha | oraculo | linha crua |\n|---|---|--:|---|---|\n`;
for (const h of d02.filter((x) => x.oraculo !== "PREFIXO/INTERIOR")) s += `| \`${cel(h.termo)}\` | ${h.arquivo} | ${h.linha} | ${h.oraculo} | ${cel(cru(h)).slice(0, 300)} |\n`;
fs.writeFileSync(path.join(out, "v0-menos-v2.md"), s);
fs.writeFileSync(path.join(out, "v0-menos-v2-prefixo.json"), JSON.stringify(d02.filter((x) => x.oraculo === "PREFIXO/INTERIOR").map((h) => ({ termo: h.termo, arquivo: h.arquivo, linha: h.linha })), null, 0));
console.log(JSON.stringify({ v0: v0.total_hits, v1: v1.total_hits, v2: v2.total_hits, v1_menos_v2: d12.length, v2_menos_v1: d21.length, v2_menos_v1_por_termo: porT, v0_menos_v2: d02.length, v0_menos_v2_classes: cls }));
}

module.exports = { comparar };

if (require.main === module) comparar(...process.argv.slice(2));
