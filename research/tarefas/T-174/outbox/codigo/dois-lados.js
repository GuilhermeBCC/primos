// research-meta
// id: research.tarefas.T-174.outbox.codigo.dois-lados
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-23
// atualizado_em: 2026-09-23
"use strict";

// T-174, conserto do evento 000010: roda os oito testes de E3
// (`research/testes/frente-cientifica.test.js`) dos DOIS lados e publica, por teste, o
// veredito e, no lado sem conserto, a primeira linha da mensagem de falha.
//
//   COM = arvore atual, `despertar.js` do disco;
//   SEM = copia de `research/ferramentas`, `research/testes`, `lib` e `package.json` numa pasta
//         temporaria, com `despertar.js` trocado por `git show <base>:research/ferramentas/despertar.js`.
//
// A base e lida por `git show` via execFileSync (sem shell: papel §6.5), nunca por "ar de
// commit". GIT_DIR aponta para o repositorio real, para que o `git show` interno de E3.7/E3.8
// funcione tambem na copia. O script aborta se a base ja contiver `frenteAdmitida`.
//
// Uso: node research/tarefas/T-174/outbox/codigo/dois-lados.js [base=31a9b3fc]

const { execFileSync, spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const REPO = path.resolve(__dirname, "..", "..", "..", "..", "..");
const BASE = process.argv[2] || "31a9b3fc";
const TESTE = "research/testes/frente-cientifica.test.js";

function rodar(rotulo, raiz) {
  const hora = new Date().toISOString();
  const r = spawnSync(process.execPath, ["--test", "--test-reporter=tap", TESTE], {
    cwd: raiz, encoding: "utf8", env: { ...process.env, GIT_DIR: path.join(REPO, ".git") },
  });
  console.log(`## ${rotulo}`);
  console.log(`hora=${hora} comando="node --test ${TESTE}" exit=${r.status}`);
  let atual = null, pegar = false, pass = 0, fail = 0;
  for (const l of r.stdout.split(/\r?\n/)) {
    const ok = l.match(/^ok \d+ - (T-174 E3\.\d)/);
    if (ok) { pass += 1; console.log(`PASSA   ${ok[1]}`); continue; }
    const nok = l.match(/^not ok \d+ - (T-174 E3\.\d)/);
    if (nok) { fail += 1; atual = nok[1]; continue; }
    if (atual && /^\s+error: \|-/.test(l)) { pegar = true; continue; }
    if (atual && (pegar || /^\s+error: /.test(l))) {
      console.log(`REPROVA ${atual} -- ${l.trim().replace(/^error: /, "").slice(0, 160)}`);
      atual = null; pegar = false;
    }
  }
  console.log(`total: pass=${pass} fail=${fail}`);
  console.log("");
}

function ladoSemConserto(base = BASE) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "t174-sem-"));
  try {
    for (const d of ["research/ferramentas", "research/testes", "lib"]) fs.cpSync(path.join(REPO, d), path.join(tmp, d), { recursive: true });
    fs.copyFileSync(path.join(REPO, "package.json"), path.join(tmp, "package.json"));
    const antigo = execFileSync("git", ["show", `${base}:research/ferramentas/despertar.js`], { cwd: REPO, encoding: "utf8", maxBuffer: 1 << 26 });
    if (/frenteAdmitida/.test(antigo)) throw new Error(`${base} ja contem frenteAdmitida: nao e base sem conserto`);
    fs.writeFileSync(path.join(tmp, "research", "ferramentas", "despertar.js"), antigo);
    rodar(`SEM o conserto (despertar.js de ${base} via git show)`, tmp);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

function main(base = BASE) {
  console.log(`# T-174 E3 dos dois lados — base ${base}`);
  console.log("");
  rodar("COM o conserto (despertar.js do disco)", REPO);
  ladoSemConserto(base);
}

module.exports = { REPO, TESTE, ladoSemConserto, main, rodar };

if (require.main === module) main();
