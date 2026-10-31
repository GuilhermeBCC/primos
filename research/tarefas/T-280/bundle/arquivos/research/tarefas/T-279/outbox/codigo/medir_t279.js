// research-meta
// id: research.tarefas.t-279.medir-t279
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-29
// atualizado_em: 2026-10-29
//
// T-279: (a) horas em `bloqueada` das entradas R05 de T-278; (b) X/G de T-274 na populacao
// em_revisao -> bloqueada (parecer bloqueante); (c) controles positivos (T-274 e R05=42).
// Somente leitura sobre SNAPSHOT DE COMMIT (git archive), grava SOMENTE em research/tarefas/T-279/outbox/.
// Uso (raiz do repositorio): node research/tarefas/T-279/outbox/codigo/medir_t279.js --commit <sha> --prereg-sha256 <sha256 LF do pre-registro> [--saida-dir research/tarefas/T-279/outbox/tabelas]
"use strict";
const fs = require("fs"), path = require("path"), os = require("os"), crypto = require("crypto");
const { execFileSync, spawnSync } = require("child_process");
const RAIZ = path.resolve(__dirname, "../../../../..");
const OUTBOX = path.join(RAIZ, "research/tarefas/T-279/outbox");
const PREREG = path.join(OUTBOX, "tabelas/pre-registro.txt");
const COD_SHA = "3056319ac4a0cad20b7c3c9886986a6c16cdb48725eda3ec01999113944e188d";
const MS_POR_HORA = 3600 * 1000;
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const campo = (s, k) => { const m = s.match(new RegExp("^" + k + ": (.*)$", "m")); return m ? m[1].trim() : ""; };
const die = (m) => { console.error("ABORTA: " + m); process.exit(2); };
const arg = (k) => { const i = process.argv.indexOf(k); return i >= 0 ? process.argv[i + 1] : null; };

// ---- gravacao: unica porta, recusa fora da outbox de T-279
function gravar(destino, txt) {
  const abs = path.resolve(destino);
  if (!(abs + path.sep).startsWith(OUTBOX + path.sep)) die("gravacao fora de research/tarefas/T-279/outbox/: " + abs);
  fs.writeFileSync(abs, txt);
}

// ---- snapshot
function gitShow(commit, caminho) { return execFileSync("git", ["show", commit + ":" + caminho], { cwd: RAIZ, maxBuffer: 1 << 28 }); }
function extrair(commit) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "t279-snap-"));
  const tar = execFileSync("git", ["archive", commit, "--", "research", ":(exclude,glob)research/**/bundle/**", ":(exclude,glob)research/**/outbox/**", ":(exclude,glob)research/**/lease/**", ":(exclude,glob)research/projecoes/**", ":(exclude,glob)research/linhagens/**"], { cwd: RAIZ, maxBuffer: 1 << 30 });
  const r = spawnSync("tar", ["-x"], { input: tar, cwd: dir }); if (r.status !== 0) die("tar falhou: " + String(r.stderr));
  return dir;
}
function lerTsv(buf) { const l = buf.toString("utf8").replace(/\r\n/g, "\n").trim().split("\n"); const cab = l[0].split("\t"); return l.slice(1).map((x) => { const c = x.split("\t"); return Object.fromEntries(cab.map((k, i) => [k, c[i]])); }); }

function mediana(a) { const s = [...a].sort((x, y) => x - y); const n = s.length; if (!n) return null; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }
function quantil(a, q) { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const p = (s.length - 1) * q, i = Math.floor(p); return s[i] + (s[Math.min(i + 1, s.length - 1)] - s[i]) * (p - i); }

function main() {
  const commit = arg("--commit"); if (!commit || !/^[0-9a-f]{40}$/.test(commit)) die("--commit (40 hex) obrigatorio");
  const preSha = arg("--prereg-sha256"); const preReal = sha(fs.readFileSync(PREREG, "utf8").replace(/\r\n/g, "\n"));
  if (!preSha) die("--prereg-sha256 obrigatorio"); if (preSha !== preReal) die(`pre-registro difere: ${preReal} != ${preSha}`);
  const saidaDir = path.resolve(RAIZ, arg("--saida-dir") || "research/tarefas/T-279/outbox/tabelas");
  const codBuf = gitShow(commit, "research/tarefas/T-278/outbox/tabelas/codificacao_causas.json");
  const codTxt = codBuf.toString("utf8").replace(/\r\n/g, "\n");
  if (sha(codTxt) !== COD_SHA) die("codificacao_causas.json do snapshot difere do sha256 congelado");
  const cod = JSON.parse(codTxt); const regras = cod.regras.map((r) => ({ ...r, re: new RegExp(r.regex, "i") }));

  const snap = extrair(commit);
  const { readEvents } = require("../../../../ferramentas/tarefas.js");
  const { pareceresEm } = require("../../../../ferramentas/revisao-critica.js");
  const dirTarefas = path.join(snap, "research/tarefas");
  const ids = fs.readdirSync(dirTarefas).filter((d) => /^T-\d+$/.test(d)).sort((a, b) => Number(a.slice(2)) - Number(b.slice(2)));

  // ---- (1) leitura crua (campos de front matter), como T-278
  const crus = {}; let eventosLidos = 0, ilegiveis = 0;
  for (const t of ids) {
    const d = path.join(dirTarefas, t, "eventos"); crus[t] = [];
    if (!fs.existsSync(d)) continue;
    for (const f of fs.readdirSync(d).sort()) {
      if (!f.endsWith(".md")) continue;
      let s; try { s = fs.readFileSync(path.join(d, f), "utf8"); } catch { ilegiveis++; continue; }
      eventosLidos++;
      if (campo(s, "tipo_evento") !== "tarefa.transicao") continue;
      crus[t].push({ seq: f.slice(0, 6), at: campo(s, "ocorrido_em"), ant: campo(s, "estado_anterior"), dest: campo(s, "estado_destino"), ator: campo(s, "ator"), motivo: campo(s, "motivo") });
    }
  }
  const resultadoEntregueT278 = (() => { const e = (crus["T-278"] || []).find((x) => x.dest === "resultado_entregue"); return e ? e.at : null; })();

  // ---- (2) R05 por reclassificacao
  const r05 = [];
  for (const t of ids) for (const e of crus[t]) {
    if (e.dest !== "bloqueada") continue;
    const m = norm(e.motivo);
    const casam = regras.filter((r) => (!r.estado_anterior || r.estado_anterior.includes(e.ant)) && r.re.test(m)).map((r) => r.id);
    const causa = casam[0] || cod.causa_residual;
    if (causa !== "R05") continue;
    const lista = crus[t]; const i = lista.indexOf(e);
    const saida = lista.slice(i + 1).find((x) => x.ant === "bloqueada") || null;
    const horas = saida ? (Date.parse(saida.at) - Date.parse(e.at)) / MS_POR_HORA : null;
    r05.push({ tarefa: t, evento: e.seq, ant: e.ant, entrada_em: e.at, saida_evento: saida && saida.seq, saida_em: saida && saida.at, saida_destino: saida && saida.dest, saida_ator: saida && saida.ator, horas });
  }
  const tsv = lerTsv(gitShow(commit, "research/tarefas/T-278/outbox/tabelas/entradas_t278.tsv"));
  const listaT278 = tsv.filter((r) => r.causa === "R05").map((r) => r.tarefa + "#" + r.evento);
  const chave = (x) => x.tarefa + "#" + x.evento;
  const mapa = new Map(r05.map((x) => [chave(x), x]));
  const faltam = listaT278.filter((k) => !mapa.has(k));
  const r05_42 = listaT278.filter((k) => mapa.has(k)).map((k) => mapa.get(k));
  const excedentes = r05.filter((x) => !listaT278.includes(chave(x)));
  const excedentesPosteriores = excedentes.filter((x) => resultadoEntregueT278 && Date.parse(x.entrada_em) > Date.parse(resultadoEntregueT278));
  const ctrlR05 = { esperado: 42, lista_t278: listaT278.length, reclassificadas_no_snapshot: r05.length, da_lista_reencontradas: r05_42.length, da_lista_ausentes_no_snapshot: faltam, excedentes: excedentes.map(chave), excedentes_com_entrada_posterior_ao_resultado_entregue_T278: excedentesPosteriores.length, resultado_entregue_T278_em: resultadoEntregueT278 };
  ctrlR05.passou = listaT278.length === 42 && faltam.length === 0 && excedentes.length === excedentesPosteriores.length;

  function resumoHoras(lista) {
    const com = lista.filter((x) => x.horas !== null), h = com.map((x) => x.horas);
    const por = {}; for (const x of com) por[x.saida_destino] = (por[x.saida_destino] || 0) + 1;
    return { entradas: lista.length, tarefas_distintas: new Set(lista.map((x) => x.tarefa)).size, com_saida_observada: com.length, sem_saida_no_snapshot: lista.length - com.length,
      mediana_h: mediana(h), q1_h: quantil(h, 0.25), q3_h: quantil(h, 0.75), min_h: h.length ? Math.min(...h) : null, max_h: h.length ? Math.max(...h) : null, saida_por_destino: por,
      horas_negativas: com.filter((x) => x.horas < 0).length };
  }
  const H42 = resumoHoras(r05_42), Hsnap = resumoHoras(r05);

  // ---- (3) X/G: mesma funcao para T-274 (controle) e para em_revisao->bloqueada
  const cacheE = new Map(), cacheP = new Map();
  const eventosDe = (id) => { if (!cacheE.has(id)) cacheE.set(id, readEvents(path.join(dirTarefas, id)).filter((e) => e.type === "tarefa.transicao")); return cacheE.get(id); };
  const pareceres = (id) => { if (!cacheP.has(id)) cacheP.set(id, pareceresEm(path.join(snap, "research"), id, snap)); return cacheP.get(id); };
  function medirXG(alvos, severidades) {
    const casos = [];
    for (const a of alvos) {
      const ts = eventosDe(a.tarefa); const dev = ts.find((e) => e.seq === Number(a.seq)); if (!dev) { casos.push({ tarefa: a.tarefa, seq: a.seq, ausente: true, G1: false, G: false }); continue; }
      const idx = ts.indexOf(dev);
      let abriu = null; for (let j = idx - 1; j >= 0; j--) if (ts[j].payload.estado_destino === "em_revisao") { abriu = ts[j]; break; }
      const citados = [...new Set((dev.payload.motivo.match(/RC-T-\d{3,}/g) || []))];
      const ok1 = [], ok2 = [];
      for (const c of citados) for (const p of pareceres(a.tarefa).filter((q) => q.id === c)) {
        const base = abriu && p.ator === abriu.payload.ator && severidades.includes(p.severidade) && p.corpo_escrito && p.estado !== "retirada";
        if (!base) continue; ok1.push(p.id);
        if (norm(fs.readFileSync(path.join(snap, p.arquivo), "utf8")).includes("menor conserto")) ok2.push(p.id);
      }
      let proximo = null; for (let j = idx + 1; j < ts.length; j++) if (ts[j].payload.estado_destino === "em_revisao") { proximo = ts[j]; break; }
      casos.push({ tarefa: a.tarefa, seq: a.seq, devolvedor: dev.payload.ator, critico_abriu: abriu && abriu.payload.ator, citados, G1: ok1.length > 0, G: ok2.length > 0, proximo_em_revisao: proximo && proximo.payload.ator, mesmo_critico_depois: !!(proximo && abriu && proximo.payload.ator === abriu.payload.ator) });
    }
    const G1 = casos.filter((c) => c.G1), G = casos.filter((c) => c.G), X = G.filter((c) => c.mesmo_critico_depois), X1 = G1.filter((c) => c.mesmo_critico_depois);
    return { E: alvos.length, G1: G1.length, G: G.length, X: X.length, X_sobre_G: G.length ? Math.round(1000 * X.length / G.length) / 1000 : null,
      X1: X1.length, X1_sobre_G1: G1.length ? Math.round(1000 * X1.length / G1.length) / 1000 : null, G_sem_proximo_em_revisao: G.filter((c) => !c.proximo_em_revisao).length, casos };
  }
  // controle T-274
  const E274 = lerTsv(gitShow(commit, "research/tarefas/T-272/outbox/tabelas/devolucoes.tsv")).filter((r) => r.de === "em_conformidade" && r.repasse === "true" && r.crit_fechou_sem_bloq === "true");
  const m274 = medirXG(E274.map((r) => ({ tarefa: r.tarefa, seq: r.seq })), ["maior", "menor"]);
  const ref274 = JSON.parse(gitShow(commit, "research/tarefas/T-274/outbox/tabelas/medir_aresta_t274.json").toString("utf8"));
  const par = (cs, f) => cs.filter(f).map((c) => c.tarefa + "#" + c.seq).sort().join(",");
  const ctrl274 = { esperado: { E: 42, G1: 30, G: 29, X: 23, X_sobre_G: 0.793 }, obtido: { E: m274.E, G1: m274.G1, G: m274.G, X: m274.X, X_sobre_G: m274.X_sobre_G },
    conjunto_G_igual_ao_json_de_T274: par(m274.casos, (c) => c.G) === par(ref274.casos, (c) => c.G), conjunto_X_igual_ao_json_de_T274: par(m274.casos, (c) => c.G && c.mesmo_critico_depois) === par(ref274.casos, (c) => c.G && c.mesmo_critico_depois) };
  ctrl274.passou = m274.E === 42 && m274.G1 === 30 && m274.G === 29 && m274.X === 23 && m274.X_sobre_G === 0.793 && ctrl274.conjunto_G_igual_ao_json_de_T274 && ctrl274.conjunto_X_igual_ao_json_de_T274;
  // populacao bloqueante
  const EB = []; for (const t of ids) for (const e of eventosDe(t)) if (e.payload.estado_anterior === "em_revisao" && e.payload.estado_destino === "bloqueada") EB.push({ tarefa: t, seq: e.seq });
  const mB = medirXG(EB, ["bloqueante"]);
  const mBr05 = medirXG(EB.filter((x) => mapa.has(x.tarefa + "#" + String(x.seq).padStart(6, "0"))), ["bloqueante"]);
  const estimavel = mB.G >= 18;

  // ---- criterio de morte
  const M = {
    M1_mediana_menor_que_4h: H42.mediana_h !== null && H42.mediana_h < 4,
    M2_menos_de_20_com_saida: H42.com_saida_observada < 20,
    M3_G_menor_que_18: mB.G < 18,
    M4_controle_falhou: !(ctrlR05.passou && ctrl274.passou),
  };
  const disparou = Object.entries(M).filter(([, v]) => v).map(([k]) => k);
  const out = {
    instrumento: "medir_t279.js", motor: "node " + process.version, commit_snapshot: commit, prereg_sha256_lf: preReal, codificacao_sha256_lf: COD_SHA,
    denominador: { tarefas_dirs: ids.length, eventos_lidos: eventosLidos, eventos_ilegiveis: ilegiveis, transicoes: Object.values(crus).reduce((a, l) => a + l.length, 0), transicoes_para_bloqueada: Object.values(crus).reduce((a, l) => a + l.filter((e) => e.dest === "bloqueada").length, 0), em_revisao_para_bloqueada: EB.length },
    controle_R05: ctrlR05, controle_T274: ctrl274,
    horas_R05_42: H42, horas_R05_snapshot: Hsnap,
    X_G_bloqueante: { populacao: "em_revisao -> bloqueada", estimavel, E: mB.E, G1: mB.G1, G: mB.G, X: mB.X, X_sobre_G: estimavel ? mB.X_sobre_G : null, X_sobre_G_se_G_fosse_estimavel: mB.X_sobre_G, descritivo_sem_exigencia_menor_conserto: { G1: mB.G1, X1: mB.X1, X1_sobre_G1: mB.X1_sobre_G1 }, G_sem_proximo_em_revisao: mB.G_sem_proximo_em_revisao, restrita_as_R05_42: { E: mBr05.E, G1: mBr05.G1, G: mBr05.G, X1: mBr05.X1 } },
    T274_para_comparacao: { E: m274.E, G: m274.G, X: m274.X, X_sobre_G: m274.X_sobre_G },
    criterio_de_morte: { ...M, disparou },
    entradas_R05_snapshot: r05, casos_bloqueante: mB.casos, casos_T274: m274.casos,
  };
  fs.rmSync(snap, { recursive: true, force: true });
  gravar(path.join(saidaDir, "medida_t279.json"), JSON.stringify(out, null, 1) + "\n");
  gravar(path.join(saidaDir, "horas_r05.tsv"), ["tarefa\tevento\testado_anterior\tentrada_em\tsaida_evento\tsaida_em\tsaida_destino\tsaida_ator\thoras\tna_lista_t278"].concat(r05.map((x) => [x.tarefa, x.evento, x.ant, x.entrada_em, x.saida_evento ?? "", x.saida_em ?? "", x.saida_destino ?? "", x.saida_ator ?? "", x.horas ?? "", listaT278.includes(chave(x))].join("\t"))).join("\n") + "\n");
  const resumo = { commit, denominador: out.denominador, ctrlR05, ctrl274, H42, Hsnap, XG: out.X_G_bloqueante, M, disparou };
  console.log(JSON.stringify(resumo, null, 1));
}
if (require.main === module) main();
module.exports = { main };
