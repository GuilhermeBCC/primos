// research-meta
// id: research.tarefas.t-280.classificar-saidas-t280
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-31
// atualizado_em: 2026-10-31
//
// T-280: classifica a espera de cada uma das 40 saidas de `bloqueada` das R05 de T-278 em A (ator), D (dono),
// C (congelamento) ou N (ambigua), pelas regras de outbox/tabelas/pre-registro.txt (lidas DO ARQUIVO, com sha256 conferido),
// e mede a parcela das horas em A. Controle positivo: reproduz as 40 saidas e a mediana de horas_r05.tsv de T-279.
// Somente leitura sobre SNAPSHOT DE COMMIT (git archive para diretorio temporario fora do repositorio).
// So grava com --gravar, e SOMENTE em research/tarefas/T-280/outbox/ (recusa fora dela).
// Uso (raiz do repositorio): node research/tarefas/T-280/outbox/codigo/classificar_saidas_t280.js --commit <sha> \
//   --prereg-sha256 <sha256 LF do pre-registro> --horas-tsv <caminho de horas_r05.tsv> [--gravar]
"use strict";
const fs = require("fs"), path = require("path"), os = require("os"), crypto = require("crypto");
const { execFileSync, spawnSync } = require("child_process");
const RAIZ = path.resolve(__dirname, "../../../../..");
const OUTBOX = path.join(RAIZ, "research/tarefas/T-280/outbox");
const PREREG = path.join(OUTBOX, "tabelas/pre-registro.txt");
const COD_SHA = "3056319ac4a0cad20b7c3c9886986a6c16cdb48725eda3ec01999113944e188d";
const HORAS_SHA = "fdd86e23fe6d875d51044c99ec64fd2eee55645f94806b2374dcc020cfabaf8d";
const MS_POR_HORA = 3600 * 1000;
const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const campo = (s, k) => { const m = s.match(new RegExp("^" + k + ": (.*)$", "m")); return m ? m[1].trim() : ""; };
const die = (m) => { console.error("ABORTA: " + m); process.exit(2); };
const arg = (k) => { const i = process.argv.indexOf(k); return i >= 0 ? process.argv[i + 1] : null; };

function gravar(destino, txt) {
  const abs = path.resolve(destino);
  if (!(abs + path.sep).startsWith(OUTBOX + path.sep)) die("gravacao fora de research/tarefas/T-280/outbox/: " + abs);
  fs.writeFileSync(abs, txt);
}
function gitShow(commit, caminho) { return execFileSync("git", ["show", commit + ":" + caminho], { cwd: RAIZ, maxBuffer: 1 << 28 }); }
function extrair(commit) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "t280-snap-"));
  const tar = execFileSync("git", ["archive", commit, "--", "research/tarefas", ":(exclude,glob)research/**/bundle/**", ":(exclude,glob)research/**/outbox/**", ":(exclude,glob)research/**/lease/**"], { cwd: RAIZ, maxBuffer: 1 << 30 });
  const r = spawnSync("tar", ["-x"], { input: tar, cwd: dir }); if (r.status !== 0) die("tar falhou: " + String(r.stderr));
  return dir;
}
function mediana(a) { const s = [...a].sort((x, y) => x - y); const n = s.length; if (!n) return null; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; }

// ---- regras: lidas do pre-registro (nao reescritas aqui)
function lerRegras(txt) {
  const g = (re, nome) => { const m = txt.match(re); if (!m) die("regra ausente no pre-registro: " + nome); return m[1]; };
  return {
    D: new RegExp(g(/^ {2}D = (.*)$/m, "D"), "i"),
    C: new RegExp(g(/^ {2}C = (.*)$/m, "C"), "i"),
    A: new RegExp(g(/^ {2}A = (.*)$/m, "A"), "i"),
    ator_dono: new RegExp(g(/casa (\^\([^)]*\))/m, "R-D2"), "i"),
  };
}
function classificar(saida, R) {
  const m = norm(saida.motivo);
  const d = R.D.test(m), c = R.C.test(m), a = R.A.test(m), adono = R.ator_dono.test(norm(saida.ator));
  if (d && c) return { classe: "N", regra: "R-N1" };
  if (adono) return { classe: "D", regra: "R-D2" };
  if (d) return { classe: "D", regra: "R-D" };
  if (c) return { classe: "C", regra: "R-C" };
  if (a) return { classe: "A", regra: "R-A" };
  return { classe: "N", regra: "R-N0" };
}

function main() {
  const commit = arg("--commit"); if (!commit || !/^[0-9a-f]{40}$/.test(commit)) die("--commit (40 hex) obrigatorio");
  const preSha = arg("--prereg-sha256"); const preTxt = fs.readFileSync(PREREG, "utf8").replace(/\r\n/g, "\n"); const preReal = sha(preTxt);
  if (!preSha) die("--prereg-sha256 obrigatorio"); if (preSha !== preReal) die(`pre-registro difere: ${preReal} != ${preSha}`);
  const horasPath = arg("--horas-tsv"); if (!horasPath) die("--horas-tsv obrigatorio");
  const horasBuf = fs.readFileSync(path.resolve(RAIZ, horasPath));
  if (sha(horasBuf.toString("utf8").replace(/\r\n/g, "\n")) !== HORAS_SHA) die("horas_r05.tsv difere do sha256 de RES-T-279");
  const R = lerRegras(preTxt);
  const codTxt = gitShow(commit, "research/tarefas/T-278/outbox/tabelas/codificacao_causas.json").toString("utf8").replace(/\r\n/g, "\n");
  if (sha(codTxt) !== COD_SHA) die("codificacao_causas.json do snapshot difere do sha256 congelado");
  const cod = JSON.parse(codTxt); const regras = cod.regras.map((r) => ({ ...r, re: new RegExp(r.regex, "i") }));

  const snap = extrair(commit);
  const dirTarefas = path.join(snap, "research/tarefas");
  const ids = fs.readdirSync(dirTarefas).filter((d) => /^T-\d+$/.test(d)).sort((a, b) => Number(a.slice(2)) - Number(b.slice(2)));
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
  const r05 = [];
  for (const t of ids) for (const e of crus[t]) {
    if (e.dest !== "bloqueada") continue;
    const m = norm(e.motivo);
    const casam = regras.filter((r) => (!r.estado_anterior || r.estado_anterior.includes(e.ant)) && r.re.test(m)).map((r) => r.id);
    if ((casam[0] || cod.causa_residual) !== "R05") continue;
    const lista = crus[t]; const i = lista.indexOf(e);
    const saida = lista.slice(i + 1).find((x) => x.ant === "bloqueada") || null;
    r05.push({ tarefa: t, evento: e.seq, entrada_em: e.at, saida, horas: saida ? (Date.parse(saida.at) - Date.parse(e.at)) / MS_POR_HORA : null });
  }
  fs.rmSync(snap, { recursive: true, force: true });
  const comSaida = r05.filter((x) => x.saida);

  // ---- controle positivo (L3): contra horas_r05.tsv
  const tl = horasBuf.toString("utf8").replace(/\r\n/g, "\n").trim().split("\n"); const cab = tl[0].split("\t");
  const tsv = tl.slice(1).map((l) => { const c = l.split("\t"); return Object.fromEntries(cab.map((k, i) => [k, c[i]])); });
  const tsvSaidas = tsv.filter((r) => r.saida_evento);
  const chaveS = (t, e) => t + "#" + e;
  const mapaT = new Map(tsvSaidas.map((r) => [chaveS(r.tarefa, r.saida_evento), Number(r.horas)]));
  const mapaS = new Map(comSaida.map((x) => [chaveS(x.tarefa, x.saida.seq), x.horas]));
  const faltamNoScript = [...mapaT.keys()].filter((k) => !mapaS.has(k)), sobramNoScript = [...mapaS.keys()].filter((k) => !mapaT.has(k));
  let maxDif = 0; for (const [k, h] of mapaS) if (mapaT.has(k)) maxDif = Math.max(maxDif, Math.abs(h - mapaT.get(k)));
  const medS = mediana(comSaida.map((x) => x.horas)), medT = mediana(tsvSaidas.map((r) => Number(r.horas)));
  const ctrl = { saidas_script: comSaida.length, saidas_tsv: tsvSaidas.length, entradas_script: r05.length, entradas_tsv: tsv.length, faltam_no_script: faltamNoScript, sobram_no_script: sobramNoScript,
    max_diferenca_h_por_saida: maxDif, mediana_script_h: medS, mediana_tsv_h: medT, mediana_esperada_h: 114.646, dif_mediana_vs_esperada_h: Math.abs(medS - 114.646), dif_mediana_vs_tsv_h: Math.abs(medS - medT) };
  ctrl.passou = ctrl.saidas_script === 40 && ctrl.saidas_tsv === 40 && !faltamNoScript.length && !sobramNoScript.length && maxDif <= 0.001 && ctrl.dif_mediana_vs_esperada_h <= 0.001;

  // ---- classificacao (so depois do controle ser calculado; o resultado vale mesmo com controle falho, marcado)
  const linhas = comSaida.map((x) => ({ tarefa: x.tarefa, entrada: x.evento, saida_evento: x.saida.seq, saida_destino: x.saida.dest, saida_ator: x.saida.ator, horas: x.horas, ...classificar(x.saida, R), motivo: x.saida.motivo }));
  const H = { A: 0, D: 0, C: 0, N: 0 }, n = { A: 0, D: 0, C: 0, N: 0 };
  for (const l of linhas) { H[l.classe] += l.horas; n[l.classe]++; }
  const ADC = H.A + H.D + H.C, todas = ADC + H.N;
  const L = {
    L1_menos_de_20_em_ADC: n.A + n.D + n.C < 20,
    L2_horasA_menor_que_25pct_de_ADC: ADC > 0 ? H.A < 0.25 * ADC : true,
    L3_controle_falhou: !ctrl.passou,
  };
  const out = {
    instrumento: "classificar_saidas_t280.js", motor: "node " + process.version, commit_snapshot: commit, prereg_sha256_lf: preReal, codificacao_sha256_lf: COD_SHA, horas_r05_sha256_lf: HORAS_SHA,
    denominador: { diretorios_T: ids.length, eventos_lidos: eventosLidos, eventos_ilegiveis: ilegiveis },
    regras_lidas_do_prereg: { D: R.D.source, C: R.C.source, A: R.A.source, ator_dono: R.ator_dono.source },
    controle_positivo: ctrl,
    contagem: n, horas_h: H, horas_ADC_h: ADC, horas_todas_40_h: todas,
    parcela_A_sobre_ADC: ADC > 0 ? H.A / ADC : null,
    descritivo_sensibilidade_N: { piso_A_sobre_todas_40: todas > 0 ? H.A / todas : null, teto_A_mais_N_sobre_todas_40: todas > 0 ? (H.A + H.N) / todas : null },
    criterio_de_morte: { ...L, disparou: Object.entries(L).filter(([, v]) => v).map(([k]) => k) },
    saidas: linhas,
  };
  if (process.argv.includes("--gravar")) {
    gravar(path.join(OUTBOX, "tabelas/medida_t280.json"), JSON.stringify(out, null, 1) + "\n");
    gravar(path.join(OUTBOX, "tabelas/classificacao_t280.tsv"), ["tarefa\tentrada\tsaida_evento\tsaida_destino\tsaida_ator\thoras\tclasse\tregra\tmotivo"].concat(linhas.map((l) => [l.tarefa, l.entrada, l.saida_evento, l.saida_destino, l.saida_ator, l.horas, l.classe, l.regra, l.motivo.replace(/[\t\n]/g, " ")].join("\t"))).join("\n") + "\n");
  }
  console.log(JSON.stringify({ ...out, saidas: linhas.map((l) => `${l.tarefa}#${l.saida_evento} ${l.classe} ${l.regra} ${l.horas.toFixed(3)}h`) }, null, 1));
}
if (require.main === module) main();
module.exports = { main, classificar, lerRegras };
