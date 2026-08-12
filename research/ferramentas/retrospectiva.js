#!/usr/bin/env node
// research-meta
// id: research.ferramentas.retrospectiva
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-12
// atualizado_em: 2026-08-12
"use strict";

// Mede o proprio fluxo. E a peca que separa um sistema que RODA de um que MELHORA: sem ela,
// um planejador que formula mal ou um diretor que abre lab sem rota erram indefinidamente, e
// o erro so aparece como fila que nao anda.
//
// A medida central e uma distincao que o resto da arquitetura ja tornou registravel:
//
//   morreu PELO CRITERIO      a tarefa mediu o que prometeu e o efeito nao estava la.
//                             Isso e RESULTADO, e uma taxa saudavel dele e sinal de que os
//                             criterios de morte tem dente.
//   morreu SEM criterio       a tarefa nao chegou a testar o que prometia. Defeito de
//                             formulacao — de quem escreveu a tarefa, nao de quem executou.
//
// `DEC-004` ja avisava: se a taxa de morte pelo criterio for zero, o criterio e decorativo.
// Esta ferramenta e o que torna essa frase verificavel em vez de retorica.
//
// Ela NAO conserta nada. Mede, e registra oportunidade quando o padrao passa do limiar —
// consertar e de quem tem o papel.

const fs = require("node:fs");
const path = require("node:path");
const { dataLocal, listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { listTasks, readTask } = require("./tarefas");
const { bloqueios } = require("./revisao-critica");
const { ler: lerLabs } = require("./labs");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const RAIZ_TAREFAS = path.join("research", "tarefas");

// Limiares. Sao julgamento declarado, nao lei — mas ficam no codigo para que mudar a regua
// seja um ato visivel em vez de uma leitura generosa do relatorio.
const LIMIARES = {
  // Nenhuma morte pelo criterio depois de N falhas: os criterios nao estao mordendo.
  falhasSemNenhumaPorCriterio: 3,
  // Maioria das falhas sem chegar a testar: quem formula esta errando.
  fracaoMaFormulacao: 0.5,
  // Parecer bloqueante parado: o trabalho a jusante se acumula sobre algo contestado.
  bloqueiosAbertos: 3,
  // Lab aberto sem objeto: o diretor foi chamado e nao formulou, ou nunca foi chamado.
  labsSemObjeto: 5,
};

function eventosDe(root, id) {
  try { return readTask(root, id).events; } catch { return []; }
}

function medir(options = {}) {
  const root = options.root || RAIZ_TAREFAS;
  const tarefas = listTasks(root);
  const porEstado = {};
  for (const t of tarefas) porEstado[t.status] = (porEstado[t.status] || 0) + 1;

  const falhas = [];
  for (const t of tarefas.filter((x) => x.status === "falhou")) {
    const ev = eventosDe(root, t.id).filter((e) => e.payload?.estado_destino === "falhou").at(-1);
    falhas.push({
      id: t.id,
      lab: t.lab || null,
      porCriterio: ev?.payload?.por_criterio_de_morte === "sim",
      oportunidade: ev?.payload?.oportunidade || null,
      motivo: ev?.payload?.motivo || "",
    });
  }
  const porCriterio = falhas.filter((f) => f.porCriterio);
  const maFormulacao = falhas.filter((f) => !f.porCriterio);

  const labs = lerLabs();
  const semObjeto = labs.filter((l) => {
    try { return /Objeto nao declarado/.test(fs.readFileSync(path.join(PROJECT_ROOT, l.arquivo), "utf8")); }
    catch { return false; }
  });

  // Falha absorvida: o lab registrou a tecnica descartada nomeando a tarefa. Falha que nao
  // foi absorvida e conhecimento que o sistema pagou para obter e nao guardou.
  const naoAbsorvidas = falhas.filter((f) => {
    if (!f.lab) return false;
    const lab = labs.find((l) => l.id === f.lab);
    if (!lab) return true;
    try { return !fs.readFileSync(path.join(PROJECT_ROOT, lab.arquivo), "utf8").includes(f.id); }
    catch { return true; }
  });

  const oportunidades = [];
  const dirOP = path.join(PROJECT_ROOT, "research", "oportunidades");
  if (fs.existsSync(dirOP)) {
    for (const a of listMarkdownFiles(dirOP)) {
      if (a.endsWith(".log.md")) continue;
      try {
        const m = parseMarkdownFile(a).metadata || {};
        if (m.tipo_documento === "investigacao.oportunidade") oportunidades.push({ id: String(m.id), estado: String(m.estado), destino: m.destino ? String(m.destino) : "tarefa" });
      } catch { /* ignorado: validar.js ja reporta arquivo ilegivel */ }
    }
  }

  return {
    data: dataLocal(),
    tarefas: { total: tarefas.length, porEstado },
    falhas: {
      total: falhas.length,
      por_criterio: porCriterio.length,
      ma_formulacao: maFormulacao.length,
      nao_absorvidas_pelo_lab: naoAbsorvidas.map((f) => ({ id: f.id, lab: f.lab })),
    },
    // Transicao que era valida quando aconteceu e nao existe mais no `NEXT`. Nao e defeito
    // da tarefa: e a regua tendo mudado depois. Vale medir porque acumular muitas significa
    // que a maquina de estados esta girando mais rapido que o trabalho.
    transicoes_historicas: tarefas.reduce((n, t) => n + (t.transicoes_historicas || []).length, 0),
    bloqueios: [...bloqueios(PROJECT_ROOT)].map(([alvo, lista]) => ({ alvo, pareceres: lista.length })),
    labs: { total: labs.length, abertos: labs.filter((l) => l.estado_lab === "aberta" || l.estado_lab === "em_curso").length, sem_objeto: semObjeto.length },
    oportunidades: {
      total: oportunidades.length,
      abertas: oportunidades.filter((o) => o.estado === "aberta").length,
      para_lab: oportunidades.filter((o) => o.destino === "lab" && o.estado !== "encerrada").length,
    },
  };
}

// Achado e o que vira acao. Cada um nomeia o limiar que cruzou e QUEM conserta — retrospectiva
// que aponta problema sem dono produz relatorio, nao melhoria.
function achados(m) {
  const saida = [];
  const f = m.falhas;
  if (f.total >= LIMIARES.falhasSemNenhumaPorCriterio && f.por_criterio === 0) {
    saida.push({
      severidade: "alta", dono: "planejador e diretor",
      texto: `${f.total} tarefas falharam e NENHUMA morreu pelo proprio criterio. O criterio de morte esta decorativo: se ele nunca dispara, nao esta medindo nada. Quem formula tarefa precisa escrever criterio que possa de fato ser atingido.`,
    });
  }
  if (f.total && f.ma_formulacao / f.total >= LIMIARES.fracaoMaFormulacao) {
    saida.push({
      severidade: "alta", dono: "quem formula a tarefa",
      texto: `${f.ma_formulacao} de ${f.total} falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.`,
    });
  }
  if (f.nao_absorvidas_pelo_lab.length) {
    saida.push({
      severidade: "media", dono: "diretor do lab",
      texto: `${f.nao_absorvidas_pelo_lab.length} falha(s) nao foram absorvidas pelo lab: ${f.nao_absorvidas_pelo_lab.map((x) => `${x.id}->${x.lab}`).join(", ")}. Enquanto a tecnica nao entrar em 'Tecnicas descartadas', o proximo diretor pode repetir a tentativa — o sistema pagou pela informacao e nao guardou.`,
    });
  }
  if (m.bloqueios.length >= LIMIARES.bloqueiosAbertos) {
    saida.push({
      severidade: "alta", dono: "quem consegue produzir o artefato",
      texto: `${m.bloqueios.length} entidade(s) com parecer bloqueante aberto: ${m.bloqueios.map((b) => b.alvo).join(", ")}. Trabalho a jusante segue se apoiando no que esta contestado.`,
    });
  }
  if (m.labs.sem_objeto >= LIMIARES.labsSemObjeto) {
    saida.push({
      severidade: "media", dono: "diretor",
      texto: `${m.labs.sem_objeto} de ${m.labs.total} labs sem objeto declarado. Lab sem objeto nao admite tarefa com escopo conferivel, e o diretor e quem formula na primeira passagem.`,
    });
  }
  if (m.oportunidades.para_lab) {
    saida.push({
      severidade: "baixa", dono: "curador",
      texto: `${m.oportunidades.para_lab} oportunidade(s) marcada(s) para virar lab e ainda sem lab.`,
    });
  }
  return saida;
}

function renderizar(m, a) {
  const l = [
    "---",
    `id: RETRO-${m.data}`,
    "tipo_documento: avaliacao.retrospectiva",
    "estado_documental: final",
    "autoria: Guilherme Farias Lima",
    `criado_em: ${m.data}`,
    `atualizado_em: ${m.data}`,
    "---",
    "",
    `# Retrospectiva do fluxo — ${m.data}`,
    "",
    "> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo, não a pesquisa.",
    "",
    "## Tarefas",
    "",
    `- total: **${m.tarefas.total}**`,
    ...Object.entries(m.tarefas.porEstado).sort().map(([k, v]) => `- \`${k}\`: ${v}`),
    "",
    "## Falhas — e a distinção que importa",
    "",
    `| | |`, `|---|--:|`,
    `| falhas totais | ${m.falhas.total} |`,
    `| **morreram pelo próprio critério** (resultado) | **${m.falhas.por_criterio}** |`,
    `| morreram sem chegar a testar (formulação) | ${m.falhas.ma_formulacao} |`,
    `| não absorvidas pelo lab | ${m.falhas.nao_absorvidas_pelo_lab.length} |`,
    "",
    "## Labs e fila",
    "",
    `- labs: ${m.labs.total}, abertos ${m.labs.abertos}, sem objeto **${m.labs.sem_objeto}**`,
    `- oportunidades: ${m.oportunidades.total}, abertas ${m.oportunidades.abertas}, marcadas para lab ${m.oportunidades.para_lab}`,
    `- pareceres bloqueantes: **${m.bloqueios.length}**`,
    `- transições históricas (válidas quando ocorreram, fora do \`NEXT\` atual): ${m.transicoes_historicas}`,
    "",
    "## Achados",
    "",
  ];
  if (!a.length) l.push("Nenhum limiar cruzado nesta rodada. Isso não é atestado de saúde: os limiares cobrem o que se sabia medir.", "");
  for (const x of a) l.push(`### ${x.severidade} — dono: ${x.dono}`, "", x.texto, "");
  return l.join("\n");
}

function main(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    o[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }
  const m = medir({ root: o.root });
  const a = achados(m);
  if (o.json === "true") { process.stdout.write(`${JSON.stringify({ ...m, achados: a }, null, 2)}\n`); return 0; }
  const destino = path.join(PROJECT_ROOT, "research", "projecoes", `retrospectiva-${m.data}.md`);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, renderizar(m, a), "utf8");
  console.log(`gerado: ${path.relative(PROJECT_ROOT, destino).split(path.sep).join("/")}`);
  a.forEach((x) => console.log(`[${x.severidade}] ${x.dono}: ${x.texto.split(".")[0]}.`));
  console.log(`${a.length} achado(s)`);
  return 0;
}

if (require.main === module) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (e) { console.error(`[RETROSPECTIVA] ${e.message}`); process.exitCode = 1; }
}

module.exports = { LIMIARES, achados, medir, renderizar };
