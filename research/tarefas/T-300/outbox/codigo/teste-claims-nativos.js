// research-meta
// id: research.tarefas.T-300.teste-claims-nativos
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-24
"use strict";

// T-300 (OP-1001) — teste do diff proposto: guarda (d) `conferirClaimsNativos` em
// research/ferramentas/guardas-superficie.js e conserto de uma linha em projetar.js `renderHtml`.
// Instalado em research/testes/, resolve `../ferramentas/...`. Fora do repositorio (ensaio), as duas
// variaveis de ambiente apontam as copias ja corrigidas:
//   GUARDAS=<.../guardas-superficie.js>  PROJETAR=<.../projetar.js>  node --test teste-claims-nativos.js
// Fixtures vivem em diretorio temporario; o repositorio vivo nao e tocado.

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const g = require(process.env.GUARDAS || "../ferramentas/guardas-superficie.js");
const projetar = require(process.env.PROJETAR || "../ferramentas/projetar.js");

const N = "C-200";
const ANCORA = `[[research/evidencias/brain/${N}/evidencia.md#^A-BRAIN-${N}]]`;
const cabecalho = (extra = {}) => {
  const c = {
    id: `EVD-A-BRAIN-${N}`, tipo_documento: "evidencia.dossie", estado_documental: "rascunho", autoria: "Guilherme Farias Lima",
    criado_em: "2026-11-24", atualizado_em: "2026-11-24", alvo: `"${ANCORA}"`, tipo_enunciado: "afirmacao_condicional",
    estado_epistemico: "apoiado", rigor: "R2", originalidade: "nao_avaliada",
    origem_claim: "nativa", tarefa_origem: "T-900", parecer_merito: "RC-T-900", conformidade_evento: "research/tarefas/T-900/eventos/000009-tarefa-transicao.md",
    ator_executor: "exec-a", ator_critico: "crit-b", ator_criacao: "integ-c", rascunho_sha256: "ab" + "0".repeat(62), ...extra,
  };
  const linhas = Object.entries(c).filter(([, v]) => v !== null).map(([k, v]) => `${k}: ${v}`);
  return ["---", ...linhas, "modo_sustentacao:", "  - argumento_teorico", "---"].join("\n");
};
const corpo = `\n\n# ${N}\n\n> [!afirmacao] A-BRAIN-${N} — afirmacao_condicional\n> enunciado\n> Evidência: [[research/evidencias/brain/${N}/evidencia.md]]\n^A-BRAIN-${N}\n\n## Enunciado-alvo\n\ntexto\n`;

function fixture({ extra = {}, semBloco = false, registry = "| C-001 | claim |\n", propriedade = null, parecer = true, evento = true, tarefa = true, legado = false } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "t300-"));
  const w = (rel, txt) => { const d = path.join(root, rel); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, txt); };
  w(`research/evidencias/brain/${N}/evidencia.md`, cabecalho({ ...extra, ...(legado ? { legado_id: N } : {}) }) + (semBloco ? "\n\n# x\n" : corpo));
  w("fontes-legadas/brain/REGISTRY.md", registry);
  w("research/migracao/propriedade.md", propriedade || "# vazio\n");
  if (tarefa) w("research/tarefas/T-900/tarefa.md", "---\nid: T-900\n---\n");
  if (evento) w("research/tarefas/T-900/eventos/000009-tarefa-transicao.md", "---\ntarefa_id: T-900\n---\n");
  if (parecer) w("research/revisoes/RC-T-900-x.md", "---\nid: RC-T-900\nalvo_entidade: T-900\n---\n");
  return { root, issues: () => { const i = []; const n = g.conferirClaimsNativos(root, i); return { i, n }; }, limpar: () => fs.rmSync(root, { recursive: true, force: true }) };
}
const com = (opts, fn) => () => { const f = fixture(opts); try { fn(f); } finally { f.limpar(); } };
const acusa = (achados, trecho) => assert(achados.some((x) => x.includes(trecho)), `esperava '${trecho}' em ${JSON.stringify(achados)}`);

function registrar() {
test("T-300 (d): claim nativo conforme gera zero achado e conta 1", com({}, (f) => { const { i, n } = f.issues(); assert.deepEqual(i, []); assert.equal(n, 1); }));
test("T-300 (d): dossie COM legado_id nao e tocado (conta 0, zero achado)", com({ legado: true, extra: { origem_claim: null, tarefa_origem: null } }, (f) => { const { i, n } = f.issues(); assert.deepEqual(i, []); assert.equal(n, 0); }));
test("T-300 (d): brain/ inexistente devolve 0", () => { const r = fs.mkdtempSync(path.join(os.tmpdir(), "t300-")); try { assert.equal(g.conferirClaimsNativos(r, []), 0); } finally { fs.rmSync(r, { recursive: true, force: true }); } });

for (const campo of ["origem_claim", "tarefa_origem", "parecer_merito", "conformidade_evento", "ator_executor", "ator_critico", "ator_criacao", "rascunho_sha256"]) {
  test(`T-300 (d): sem o campo ${campo} reprova`, com({ extra: { [campo]: null } }, (f) => acusa(f.issues().i, `sem campo ${campo}`)));
}
test("T-300 (d): origem_claim diferente de nativa reprova", com({ extra: { origem_claim: "migrada" } }, (f) => acusa(f.issues().i, "origem_claim deve ser 'nativa'")));
test("T-300 (d): id fora do padrao reprova", com({ extra: { id: "EVD-X" } }, (f) => acusa(f.issues().i, `id deve ser EVD-A-BRAIN-${N}`)));
test("T-300 (d): alvo placeholder reprova (o portao de validar.js nao confere isto)", com({ extra: { alvo: '"[[A-A-DEFINIR-PELO-REVISOR-INTEGRADOR]]"' } }, (f) => acusa(f.issues().i, "alvo deve ser a ancora")));
test("T-300 (d): sem o block ID reprova", com({ semBloco: true }, (f) => acusa(f.issues().i, `falta o block ID ^A-BRAIN-${N}`)));
test("T-300 (d): ID existente no REGISTRY reprova (dual-write)", com({ registry: `| ${N} | claim legado |\n` }, (f) => acusa(f.issues().i, "existe no REGISTRY legado")));
test("T-300 (d): linha em propriedade.md reprova", com({ propriedade: `| Entidade | Origem atual |\n|---|---|\n| ${N} | obsidian |\n` }, (f) => acusa(f.issues().i, "tem linha em propriedade.md")));
test("T-300 (d): R1 reprova", com({ extra: { rigor: "R1" } }, (f) => acusa(f.issues().i, "R0/R1 nao entra")));
test("T-300 (d): R2 fora de rascunho reprova", com({ extra: { estado_documental: "em_revisao" } }, (f) => acusa(f.issues().i, "exige R3 ou R4")));
test("T-300 (d): R3 em em_revisao passa", com({ extra: { estado_documental: "em_revisao", rigor: "R3" } }, (f) => assert.deepEqual(f.issues().i, [])));
test("T-300 (d): tarefa_origem inexistente reprova", com({ tarefa: false }, (f) => acusa(f.issues().i, "tarefa_origem T-900 nao existe")));
test("T-300 (d): evento de conformidade inexistente reprova", com({ evento: false }, (f) => acusa(f.issues().i, "conformidade_evento research/tarefas/T-900/eventos/000009-tarefa-transicao.md nao existe")));
test("T-300 (d): evento de OUTRA tarefa reprova", com({ extra: { conformidade_evento: "research/tarefas/T-901/eventos/000009-tarefa-transicao.md" } }, (f) => acusa(f.issues().i, "deve estar em research/tarefas/T-900/eventos/")));
test("T-300 (d): parecer inexistente reprova", com({ parecer: false }, (f) => acusa(f.issues().i, "parecer_merito RC-T-900 nao existe com alvo_entidade T-900")));
test("T-300 (d): parecer com alvo_entidade de outra tarefa reprova", com({ extra: { parecer_merito: "RC-T-900" } }, (f) => {
  fs.writeFileSync(path.join(f.root, "research/revisoes/RC-T-900-x.md"), "---\nid: RC-T-900\nalvo_entidade: T-777\n---\n");
  acusa(f.issues().i, "nao existe com alvo_entidade T-900");
}));
test("T-300 (d): executor igual ao critico reprova", com({ extra: { ator_critico: "exec-a" } }, (f) => acusa(f.issues().i, "tres atores distintos")));
test("T-300 (d): criador igual ao executor reprova", com({ extra: { ator_criacao: "exec-a" } }, (f) => acusa(f.issues().i, "tres atores distintos")));

test("T-300 projetar.js: renderHtml aceita claim so_research com text null (antes: TypeError)", () => {
  const graph = { claims: [{ id: "C-1", status: "confirmed", text: "a < b", source: "obsidian" }, { id: "C-2", status: null, text: null, source: "research" }] };
  const html = projetar.renderHtml(graph);
  assert.match(html, /<td>C-2<\/td>/);
  assert.match(html, /a &lt; b/);
});
}

module.exports = { registrar };
if (require.main === module) registrar();
