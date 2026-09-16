// research-meta
// id: research.testes.determinismo-t119
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-15
// atualizado_em: 2026-09-15
"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

test("OP-740: duas execucoes isoladas de T-119 so variam nos tempos A/B, nao nas tabelas", (t) => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "op740-"));
  t.after(() => fs.rmSync(tmp, { recursive: true, force: true }));
  const origem = path.resolve(__dirname, "../tarefas/T-119");
  const destino = path.join(tmp, "T-119");
  fs.cpSync(origem, destino, { recursive: true });
  const arquivos = ["curva_piso_c1.csv", "grades_medianas.csv", "theta_por_grade.csv", "grade_x_piso.csv"];
  const rodar = () => {
    const r = spawnSync(process.execPath, [path.join(destino, "outbox/codigo/varrer-piso-c1.js")], {
      cwd: tmp, encoding: "utf8", timeout: 60000, maxBuffer: 4 * 1024 * 1024,
    });
    assert.ifError(r.error);
    assert.equal(r.status, 0, r.stderr);
    const tempos = [...r.stdout.matchAll(/(?:Tempo A|tempo B) = (\d+) ms/g)].map((m) => m[0]);
    assert.equal(tempos.length, 2, "somente os dois campos conhecidos podem ser neutralizados");
    return { stdout: r.stdout, tempos,
      tabelas: arquivos.map((nome) => fs.readFileSync(path.join(destino, "outbox/tabelas", nome))) };
  };
  const a = rodar(), b = rodar();
  const normalizar = (s) => s.replace(/((?:Tempo A|tempo B) = )\d+( ms)/g, "$1<TEMPO>$2");
  assert.equal(normalizar(a.stdout), normalizar(b.stdout), "qualquer outra diferenca reprova");
  arquivos.forEach((nome, i) => assert.deepEqual(a.tabelas[i], b.tabelas[i], nome));
  t.diagnostic(JSON.stringify({ bytesA: Buffer.byteLength(a.stdout), bytesB: Buffer.byteLength(b.stdout),
    temposA: a.tempos, temposB: b.tempos, tabelasIdenticas: arquivos }));
});
