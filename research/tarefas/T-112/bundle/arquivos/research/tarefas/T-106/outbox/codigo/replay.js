#!/usr/bin/env node
"use strict";
// Replay as-of da vazao — T-106.
//
// Por que existe: RC-T-072 achado 3 mediu que o replay que produziu RES-T-072 secoes 4 a 9
// "nao esta no repositorio nem na entrega", e que reimplementa-lo custou ~40 linhas. Este
// arquivo e a resposta: a allowlist da outbox de T-106 foi ampliada para receber
// `codigo/replay.js` para que o proximo a medir nao reimplemente o instrumento de novo.
//
// O que faz: para um instante T, descarta todo evento com `ocorrido_em > T`, deriva o status
// de cada tarefa do ultimo evento sobrevivente, e reproduz o laco de `medirVazao`
// (research/ferramentas/retrospectiva.js:97-160) com `agora = T`. Le a cadeia de eventos pela
// funcao `readEvents` da propria `research/ferramentas/tarefas.js`, que e a mesma entrada de
// `medirVazao`. Nao le documento nenhum, nao escreve nada, nao usa rede.
//
// Diferencas deliberadas em relacao a `medirVazao`, todas ADITIVAS (nenhuma altera as
// grandezas publicadas):
//   - varre varios `W` na mesma passada, em vez do unico `JANELA_RECENTE_MS`;
//   - guarda o VETOR dos `dt` da janela, e nao so a soma, para poder devolver mediana e
//     maximo (a forma que RC-T-072 achado 1 propoe como menor conserto);
//   - separa `aberto_ms` / `abertas` dentro da soma cumulativa, para poder devolver tambem a
//     razao simetrica que RC-T-072 achado 2 propoe (denominador so de passagens fechadas).
//
// Uso:
//   node replay.js --root research/tarefas --em 2026-08-20T12:00:00Z [--json]
//   node replay.js --root research/tarefas --grade primaria|secundaria [--json]

const path = require("path");

const HORA = 3_600_000;
const DIA = 24 * HORA;
const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);
// Mesmo arredondamento de retrospectiva.js:82, para que a comparacao case a case seja possivel.
const horas = (ms) => Math.round((ms / HORA) * 10) / 10;

function mediana(v) {
  if (!v.length) return null;
  const s = [...v].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

// Grade de W pre-registrada em RES-T-106 secao 1.3.1 (identica a de RES-T-072 secao 5).
const GRADE_W = [0.5, 1, 2, 3, 5, 7, 10];

function grade(nome) {
  if (nome === "primaria") {
    // RES-T-106 secao 1.3.2 — 12:00Z de 20 a 24/ago, passo 1d. Mesma grade de RES-T-072 sec. 8.
    return ["2026-08-20", "2026-08-21", "2026-08-22", "2026-08-23", "2026-08-24"]
      .map((d) => `${d}T12:00:00Z`);
  }
  if (nome === "secundaria") {
    // RES-T-106 secao 1.3.3 — de 6 em 6h, 20/ago 00:00Z a 25/ago 00:00Z. So sensibilidade.
    const saida = [];
    for (let t = Date.parse("2026-08-20T00:00:00Z"); t <= Date.parse("2026-08-25T00:00:00Z"); t += 6 * HORA) {
      saida.push(new Date(t).toISOString().replace(".000Z", "Z"));
    }
    return saida;
  }
  throw new Error(`grade desconhecida: ${nome}`);
}

// Carrega a cadeia de eventos uma unica vez. `readEvents` e exportada por tarefas.js.
function carregarCadeias(root, ferramentas) {
  const { listTasks, readEvents } = require(path.resolve(ferramentas, "tarefas.js"));
  const cadeias = [];
  for (const t of listTasks(root)) {
    let ev = [];
    try { ev = readEvents(path.join(path.resolve(root), t.id)); } catch { ev = []; }
    if (!ev.length) continue;
    cadeias.push({
      id: t.id,
      eventos: ev.map((e) => ({ at: Date.parse(e.at), destino: e.payload?.estado_destino || null })),
    });
  }
  return cadeias;
}

// O laco de medirVazao, com `agora = T` e todo evento posterior a T descartado.
function vazaoAsOf(cadeias, T, gradeW = GRADE_W) {
  const janelas = gradeW.map((w) => ({ w, ms: w * DIA }));
  const porEstado = new Map();
  const paradas = [];
  const acc = (estado) => {
    let a = porEstado.get(estado);
    if (!a) {
      a = { estado, total_ms: 0, passagens: 0, aberto_ms: 0, abertas: 0, rec: new Map() };
      for (const j of janelas) a.rec.set(j.w, []);
      porEstado.set(estado, a);
    }
    return a;
  };

  for (const c of cadeias) {
    const ev = c.eventos.filter((e) => Number.isFinite(e.at) && e.at <= T);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      // retrospectiva.js:104 — o intervalo que sai do evento de criacao e atribuido a "criada".
      const estado = i === 0 ? "criada" : ev[i].destino;
      const dt = ev[i + 1].at - ev[i].at;
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const a = acc(estado);
      a.total_ms += dt; a.passagens += 1;
      // retrospectiva.js:117 — janela pelo instante de FECHAMENTO.
      const fim = ev[i + 1].at;
      for (const j of janelas) if (fim > T - j.ms && fim <= T) a.rec.get(j.w).push(dt);
    }
    // Status as-of: o destino do ultimo evento sobrevivente; so o evento de criacao => "criada".
    const status = ev.length === 1 ? "criada" : ev.at(-1).destino;
    const ultimo = ev.at(-1).at;
    if (!status) continue;
    if (!TERMINAIS.has(status)) {
      // retrospectiva.js:127-133 — o intervalo AINDA ABERTO entra na soma cumulativa.
      const aberto = Math.max(0, T - ultimo);
      const a = acc(status);
      a.total_ms += aberto; a.passagens += 1; a.aberto_ms += aberto; a.abertas += 1;
      paradas.push({ id: c.id, estado: status, horas: horas(aberto) });
    }
  }

  paradas.sort((a, b) => b.horas - a.horas);
  const espera = [...porEstado.values()].map((x) => {
    const fechadas = x.passagens - x.abertas;
    const linha = {
      estado: x.estado,
      horas: horas(x.total_ms),
      passagens: x.passagens,
      media_horas: horas(x.total_ms / x.passagens),
      abertas: x.abertas,
      aberto_horas: horas(x.aberto_ms),
      // RC-T-072 achado 2: denominador simetrico, so passagens fechadas.
      media_horas_fechadas: fechadas > 0 ? horas((x.total_ms - x.aberto_ms) / fechadas) : null,
      janela: {},
    };
    for (const j of janelas) {
      const v = x.rec.get(j.w);
      linha.janela[j.w] = {
        n: v.length,
        cobertura: x.passagens ? v.length / x.passagens : null,
        media_recente_horas: v.length ? horas(v.reduce((s, d) => s + d, 0) / v.length) : null,
        // RC-T-072 achado 1, menor conserto: a forma da janela junto com a media.
        mediana_recente_horas: v.length ? horas(mediana(v)) : null,
        max_recente_horas: v.length ? horas(Math.max(...v)) : null,
      };
    }
    return linha;
  }).sort((a, b) => b.horas - a.horas);

  return { em: new Date(T).toISOString(), espera_por_estado: espera, gargalo: espera[0] || null, paradas };
}

function main(argv) {
  const arg = (k, d) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : d; };
  const root = arg("--root", path.join("research", "tarefas"));
  const ferramentas = arg("--ferramentas", path.join("research", "ferramentas"));
  const cadeias = carregarCadeias(root, ferramentas);
  const instantes = argv.includes("--em")
    ? [arg("--em")]
    : grade(arg("--grade", "primaria"));
  const saida = instantes.map((s) => vazaoAsOf(cadeias, Date.parse(s)));
  process.stdout.write(`${JSON.stringify({ tarefas: cadeias.length, instantes: saida }, null, 2)}\n`);
}

if (require.main === module) main(process.argv.slice(2));
module.exports = { GRADE_W, carregarCadeias, grade, horas, mediana, vazaoAsOf };
