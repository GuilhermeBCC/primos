#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-170.medir-guarda-sem-desfecho
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-07
// atualizado_em: 2026-09-07
"use strict";

// Mede o que a guarda de `estado: sem_desfecho` cobra, contra o acervo real, pelos DOIS
// desenhos — e existe porque `RC-T-170` achado 3 acusou o primeiro de ser quase vazio:
//
//   ANTIGA (T-170 rodada 1): `/\bT-\d{2,}\b/` em qualquer posicao do corpo OU do historico;
//   NOVA   (T-170 rodada 2): entrada de historico com `origem` do ato (`sem-desfecho`) e a
//                            tarefa nomeada no `motivo` — o rastro que `oportunidades.js
//                            sem-desfecho` escreve no mesmo passo em que grava o estado.
//
// A guarda nova e lida pelo MESMO parser de tabela que `validar.js` usa (`historico.readEntries`,
// colunas numero|data|papel|origem|tipo_mudanca|motivo|digest), e nao por casamento na linha
// crua: casar na linha crua contaria `sem-desfecho` escrito dentro do motivo de outro ato, que e
// exatamente o tipo de passagem por acidente que este medidor existe para contar.
//
// Rodar: `node research/tarefas/T-170/outbox/codigo/medir-guarda-sem-desfecho.js [raiz]`
// Saida: JSON no stdout. Somente-leitura: nao escreve arquivo nenhum, nao transiciona nada.

const fs = require("node:fs");
const path = require("node:path");

const raiz = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve(__dirname, "..", "..", "..", "..", "..");
const { readEntries } = require(path.join(raiz, "research", "ferramentas", "historico.js"));
const dir = path.join(raiz, "research", "oportunidades");
const TAREFA = /\bT-\d{2,}\b/;

let total = 0;
let antiga = 0;
let nova = 0;
const porEstado = {};
const quaisNova = [];

for (const nome of fs.readdirSync(dir)) {
  if (!/^OP-\d+-.*\.md$/.test(nome) || nome.endsWith(".log.md")) continue;
  total += 1;
  const arquivo = path.join(dir, nome);
  const texto = fs.readFileSync(arquivo, "utf8");
  const fm = texto.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const estado = ((fm && (fm[1].match(/^estado:[ \t]*(.*)$/m) || [])[1]) || "(sem)").trim();
  porEstado[estado] = (porEstado[estado] || 0) + 1;

  const corpo = texto.slice(fm ? fm[0].length : 0);
  const historia = `${arquivo.slice(0, -3)}.log.md`;
  const bruto = fs.existsSync(historia) ? fs.readFileSync(historia, "utf8") : "";
  if (TAREFA.test(corpo) || TAREFA.test(bruto)) antiga += 1;

  const entradas = fs.existsSync(historia) ? readEntries(historia) : [];
  if (entradas.some((c) => /sem-desfecho/.test(String(c[3] || "")) && TAREFA.test(String(c[5] || "")))) {
    nova += 1;
    quaisNova.push(nome);
  }
}

console.log(JSON.stringify({
  total,
  passariam_guarda_antiga: antiga,
  pct_antiga: total ? ((antiga / total) * 100).toFixed(1) : null,
  passariam_guarda_nova: nova,
  pct_nova: total ? ((nova / total) * 100).toFixed(1) : null,
  quais_passariam_guarda_nova: quaisNova,
  por_estado: porEstado,
}));
