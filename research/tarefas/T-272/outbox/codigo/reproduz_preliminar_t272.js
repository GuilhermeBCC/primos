// research-meta
// id: research.tarefas.t-272.reproduz-preliminar-t272
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-26
// atualizado_em: 2026-10-26
//
// Reproduz as variantes que explicam os numeros preliminares do arquiteto (32,18 h; 264/39). Somente leitura.
// Executor: cientifico-T272-s1. Node, sem dependencias.
// Uso: node research/tarefas/T-272/outbox/codigo/reproduz_preliminar_t272.js > research/tarefas/T-272/outbox/tabelas/saida_reproduz_preliminar.txt
function main() {
const fs = require("fs"), path = require("path");
const R = "research/tarefas";
function q(a, p) { const s = [...a].sort((x, y) => x - y); const i = (s.length - 1) * p, lo = Math.floor(i), hi = Math.ceil(i); return s[lo] + (s[hi] - s[lo]) * (i - lo); }
const rows = [];
for (const t of fs.readdirSync(R).filter((x) => /^T-\d+$/.test(x) && x !== "T-272")) {
  const md = fs.readFileSync(path.join(R, t, "tarefa.md"), "utf8");
  const ev = fs.readdirSync(path.join(R, t, "eventos")).sort().map((f) => {
    const s = fs.readFileSync(path.join(R, t, "eventos", f), "utf8");
    return { tipo: (s.match(/^tipo_evento: (.+)$/m) || [])[1], em: Date.parse((s.match(/^ocorrido_em: (.+)$/m) || [])[1]), para: (s.match(/^estado_destino: (.+)$/m) || [])[1] };
  });
  const tr = ev.filter((e) => e.tipo === "tarefa.transicao");
  rows.push({ t, estado: (md.match(/^estado_operacional: (.+)$/m) || [])[1], criado: Date.parse((md.match(/^criado_em: (.+)$/m) || [])[1]), atual: Date.parse((md.match(/^atualizado_em: (.+)$/m) || [])[1]), ev, tr });
}
const H = 36e5;
const conc = rows.filter((r) => r.estado === "concluida");
const fech = rows.filter((r) => ["concluida", "falhou", "cancelada"].includes(r.estado));
const cf = rows.filter((r) => ["concluida", "falhou"].includes(r.estado));
const v = (name, set, f) => console.log(name, set.length, "mediana_h=", q(set.map(f), 0.5).toFixed(2), "ntr_med=", q(set.map((r) => r.tr.length), 0.5));
v("concluidas, ultimo evento - primeiro evento", conc, (r) => (r.ev[r.ev.length - 1].em - r.ev[0].em) / H);
v("concluidas, atualizado_em - criado_em (tarefa.md)", conc, (r) => (r.atual - r.criado) / H);
v("concluidas, ultimo evento - criado_em (tarefa.md)", conc, (r) => (r.ev[r.ev.length - 1].em - r.criado) / H);
v("concluida+falhou, ultimo-primeiro", cf, (r) => (r.ev[r.ev.length - 1].em - r.ev[0].em) / H);
v("fechadas(3), ultimo-primeiro", fech, (r) => (r.ev[r.ev.length - 1].em - r.ev[0].em) / H);
v("concluidas, ultima transicao - primeira transicao", conc, (r) => (r.tr[r.tr.length - 1].em - r.tr[0].em) / H);
// ---- variante 264/39: toda reivindicada pos-montador comparada com o ator do ultimo contexto_pronto da mesma tarefa
const CORTE = Date.parse("2026-08-25T00:00:00.000Z");
const linh = (a) => { const r = String(a || "").toLowerCase().replace(/^sub-/, ""); let m; if ((m = r.match(/^(agente-\d+)/))) return m[1]; if ((m = r.match(/^(cientifico|critico|integrador|diretor|planejador|zelador)-(t\d+)(-s\d+)?$/))) return m[1] + "-" + m[2]; return r; };
let same = 0, diff = 0, sameL = 0, diffL = 0, semAtor = 0, n = 0, dev = 0, cp = 0;
for (const r of rows) {
  let last = null;
  for (const f of fs.readdirSync(path.join(R, r.t, "eventos")).sort()) {
    const s = fs.readFileSync(path.join(R, r.t, "eventos", f), "utf8");
    const para = (s.match(/^estado_destino: (.+)$/m) || [])[1], de = (s.match(/^estado_anterior: (.+)$/m) || [])[1], ator = ((s.match(/^ator: (.+)$/m) || [])[1] || "").trim();
    const em = Date.parse((s.match(/^ocorrido_em: (.+)$/m) || [])[1]);
    if (para === "contexto_pronto") last = ator;
    if (para === "reivindicada" && em >= CORTE) { n++; if (de === "devolvida") dev++; else cp++; if (!ator || !last) { semAtor++; continue; } if (ator === last) same++; else diff++; if (linh(ator) === linh(last)) sameL++; else diffL++; }
  }
}
console.log("reivindicada pos-montador:", n, "(a partir de contexto_pronto:", cp, "; a partir de devolvida:", dev, ") sem ator comparavel:", semAtor);
console.log("rotulo bruto igual:", same, "diferente:", diff, "| linhagem estrita igual:", sameL, "diferente:", diffL);

}

if (require.main === module) main();
module.exports = { main };
