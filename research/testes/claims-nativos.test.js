// research-meta
// id: research.testes.claims-nativos
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-25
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
    id: `EVD-A-BRAIN-${N}`, tipo_documento: "evidencia.dossie", estado_documental: "em_revisao", autoria: "Guilherme Farias Lima",
    criado_em: "2026-11-24", atualizado_em: "2026-11-24", alvo: `"${ANCORA}"`, tipo_enunciado: "afirmacao_condicional",
    estado_epistemico: "apoiado", rigor: "R3", originalidade: "nao_avaliada",
    origem_claim: "nativa", tarefa_origem: "T-900", parecer_merito: "RC-T-900", conformidade_evento: "research/tarefas/T-900/eventos/000009-tarefa-transicao.md",
    ator_executor: "exec-a", ator_critico: "crit-b", ator_criacao: "integ-c", rascunho_sha256: "ab" + "0".repeat(62), ...extra,
  };
  const linhas = Object.entries(c).filter(([, v]) => v !== null).map(([k, v]) => `${k}: ${v}`);
  return ["---", ...linhas, "modo_sustentacao:", "  - argumento_teorico", "---"].join("\n");
};
const corpo = `\n\n# ${N}\n\n> [!afirmacao] A-BRAIN-${N} — afirmacao_condicional\n> enunciado\n> Evidência: [[research/evidencias/brain/${N}/evidencia.md]]\n^A-BRAIN-${N}\n\n## Enunciado-alvo\n\ntexto\n`;

// T-304 (OP-1008): o parecer carrega `ator` (padrao crit-b = ator_critico do cabecalho) e o evento de aceite tambem (padrao integ-c).
// `parecerAtor: null` omite a chave; `pareceres` substitui o parecer unico por varios de mesmo id (rodadas), cada um {ator}.
function fixture({ extra = {}, semBloco = false, registry = "| C-001 | claim |\n", propriedade = null, parecer = true, parecerAtor = "crit-b", pareceres = null, evento = true, tarefa = true, legado = null, eventoMeta = "tarefa_id: T-900\nestado_destino: concluida\nator: integ-c" } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "t300-"));
  const w = (rel, txt) => { const d = path.join(root, rel); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, txt); };
  w(`research/evidencias/brain/${N}/evidencia.md`, cabecalho({ ...extra, ...(legado ? { legado_id: legado } : {}) }) + (semBloco ? "\n\n# x\n" : corpo));
  w("fontes-legadas/brain/REGISTRY.md", registry);
  w("research/migracao/propriedade.md", propriedade || "# vazio\n");
  if (tarefa) w("research/tarefas/T-900/tarefa.md", "---\nid: T-900\n---\n");
  if (evento) {
    w("research/tarefas/T-900/eventos/000009-tarefa-transicao.md", `---\n${eventoMeta}\n---\n`);
    w("research/tarefas/T-900/eventos/000001-tarefa-criada.md", "---\ntarefa_id: T-900\ntipo_evento: tarefa.criada\n---\n");
  }
  if (parecer) {
    const lista = pareceres || [{ ator: parecerAtor }];
    lista.forEach((p, i) => w(i === 0 ? "research/revisoes/RC-T-900-x.md" : `research/revisoes/RC-T-900-x${i}.md`, `---\nid: RC-T-900\nalvo_entidade: T-900\n${p.ator === null || p.ator === undefined ? "" : `ator: ${p.ator}\n`}---\n`));
  }
  return { root, issues: () => { const i = []; const n = g.conferirClaimsNativos(root, i); return { i, n }; }, limpar: () => fs.rmSync(root, { recursive: true, force: true }) };
}
const com = (opts, fn) => () => { const f = fixture(opts); try { fn(f); } finally { f.limpar(); } };
const acusa = (achados, trecho) => assert(achados.some((x) => x.includes(trecho)), `esperava '${trecho}' em ${JSON.stringify(achados)}`);

function registrar() {
test("T-300 (d): claim nativo conforme gera zero achado e conta 1", com({}, (f) => { const { i, n } = f.issues(); assert.deepEqual(i, []); assert.equal(n, 1); }));
test("T-300 (d): dossie legado de verdade (legado_id = pasta, ID no REGISTRY) nao conta como nativo e nao gera achado", com({ legado: N, registry: `| ${N} | claim legado |\n`, extra: { origem_claim: null, tarefa_origem: null, rigor: "R2" } }, (f) => { const { i, n } = f.issues(); assert.deepEqual(i, []); assert.equal(n, 0); }));
test("T-300 K1: legado_id INVENTADO (ID fora do REGISTRY e de propriedade.md) reprova: nativo disfarcado nao escapa", com({ legado: N, extra: { origem_claim: null, tarefa_origem: null } }, (f) => { const { i, n } = f.issues(); acusa(i, "sem linha no REGISTRY legado nem em propriedade.md"); assert.equal(n, 0); }));
test("T-300 K1: legado_id diferente da pasta reprova", com({ legado: "C-001", registry: "| C-001 | claim |\n| C-200 | claim |\n", extra: { origem_claim: null, tarefa_origem: null } }, (f) => acusa(f.issues().i, "legado_id C-001 difere da pasta C-200")));
test("T-300 K1: legado_id com linha so em propriedade.md (sem REGISTRY) passa", com({ legado: N, propriedade: `| Entidade | Origem atual |\n|---|---|\n| ${N} | obsidian |\n`, extra: { origem_claim: null, tarefa_origem: null } }, (f) => assert.deepEqual(f.issues().i, [])));
test("T-300 K2: evento de CRIACAO da tarefa (000001, sem estado_destino) como conformidade_evento reprova", com({ extra: { conformidade_evento: "research/tarefas/T-900/eventos/000001-tarefa-criada.md" } }, (f) => acusa(f.issues().i, "o evento de aceite exige 'concluida'")));
test("T-300 K2: evento com estado_destino diferente de concluida reprova", com({ eventoMeta: "tarefa_id: T-900\nestado_destino: em_conformidade" }, (f) => acusa(f.issues().i, "estado_destino 'em_conformidade'")));
test("T-300 K2: evento concluida de OUTRA tarefa (tarefa_id) reprova", com({ eventoMeta: "tarefa_id: T-777\nestado_destino: concluida" }, (f) => acusa(f.issues().i, "tarefa_id 'T-777' diferente de tarefa_origem T-900")));
test("T-300 K3 (controle): o fixture conforme que K1 e K2 mutilam passa limpo, com 1 nativo contado; entao K1 e K2 reprovaram pela regra, nao por fixture quebrado", com({}, (f) => { const { i, n } = f.issues(); assert.deepEqual(i, []); assert.equal(n, 1); }));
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
for (const rigor of ["R0", "R1", "R2"]) {
  for (const estado of ["rascunho", "em_revisao", "ativo"]) {
    test(`T-300 (d): rigor ${rigor} em ${estado} reprova (R0, R1 e R2 nao entram em brain/)`, com({ extra: { rigor, estado_documental: estado } }, (f) => acusa(f.issues().i, `rigor ${rigor} nao entra na superficie canonica`)));
  }
}
test("T-300 (d): R3 em em_revisao e R4 passam", () => { for (const rigor of ["R3", "R4"]) { const f = fixture({ extra: { rigor } }); try { assert.deepEqual(f.issues().i, []); } finally { f.limpar(); } } });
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

// ---- T-304 (OP-1008): a guarda cruza o ATOR do parecer e o ATOR do evento com os atores do dossie ----
test("T-304 OP-1008: ator do parecer diferente de ator_critico reprova", com({ parecerAtor: "outro-x" }, (f) => { acusa(f.issues().i, "ator_critico crit-b difere do ator do parecer RC-T-900 (outro-x)"); }));
test("T-304 OP-1008: parecer sem campo ator reprova (nao ha ator a cruzar)", com({ parecerAtor: null }, (f) => acusa(f.issues().i, "difere do ator do parecer RC-T-900 (sem ator)")));
test("T-304 OP-1008 B3 (RC-T-304 achado 1): dois pareceres de mesmo id e alvo, um do ator_critico e outro do EXECUTOR, reprova", com({ pareceres: [{ ator: "crit-b" }, { ator: "exec-a" }] }, (f) => acusa(f.issues().i, "ator_critico crit-b difere do ator do parecer RC-T-900 (crit-b, exec-a)")));
test("T-304 OP-1008 B3 (inverso): o parecer do executor vindo primeiro tambem reprova (a ordem dos arquivos nao decide)", com({ pareceres: [{ ator: "exec-a" }, { ator: "crit-b" }] }, (f) => acusa(f.issues().i, "difere do ator do parecer RC-T-900")));
test("T-304 OP-1008 B3 (controle): dois pareceres de mesmo id e alvo, ambos do ator_critico, passam", com({ pareceres: [{ ator: "crit-b" }, { ator: "crit-b" }] }, (f) => assert.deepEqual(f.issues().i, [])));
// RC-T-304 achado 2 (B14): presenca = texto nao vazio; chave sem valor devolve `{}` do parser, que e truthy
for (const campo of ["ator_executor", "ator_critico", "ator_criacao", "rascunho_sha256", "tarefa_origem"]) {
  test(`T-304 B14: ${campo} presente mas VAZIO reprova como campo ausente`, com({ extra: { [campo]: "" } }, (f) => acusa(f.issues().i, `sem campo ${campo}`)));
}
test("T-304 B14: ator_executor com lista (nao texto) reprova", com({ extra: { ator_executor: "[exec-a, exec-z]" } }, (f) => { const i = f.issues().i; assert(i.length >= 1, JSON.stringify(i)); }));
test("T-304 OP-1008: ator do evento de conformidade igual a ator_executor reprova", com({ eventoMeta: "tarefa_id: T-900\nestado_destino: concluida\nator: exec-a" }, (f) => acusa(f.issues().i, "e o ator_executor")));
test("T-304 OP-1008: ator do evento de conformidade igual a ator_critico reprova", com({ eventoMeta: "tarefa_id: T-900\nestado_destino: concluida\nator: crit-b" }, (f) => acusa(f.issues().i, "e o ator_critico")));
test("T-304 OP-1008: evento de conformidade sem ator reprova", com({ eventoMeta: "tarefa_id: T-900\nestado_destino: concluida" }, (f) => acusa(f.issues().i, "conformidade_evento sem ator")));
test("T-304 OP-1008 K3 (controle): fixture conforme (parecer.ator == ator_critico; evento.ator distinto dos dois) passa limpo com 1 nativo; ator do evento == ator_criacao e o caso normal", com({}, (f) => { const { i, n } = f.issues(); assert.deepEqual(i, []); assert.equal(n, 1); }));
test("T-304 OP-1008: dossie legado nao e alcancado pelas conferencias novas (sem parecer, sem evento, nenhum achado)", com({ legado: N, registry: `| ${N} | claim legado |\n`, parecer: false, evento: false, extra: { origem_claim: null, tarefa_origem: null, parecer_merito: null, conformidade_evento: null, ator_executor: null, ator_critico: null, ator_criacao: null, rascunho_sha256: null, rigor: "R2" } }, (f) => { const { i, n } = f.issues(); assert.deepEqual(i, []); assert.equal(n, 0); }));

// ---- T-304 (OP-1005/Z-105): projetar.js nao imprime null para claim so_research ----
const grafoComNativo = (frontier) => ({
  claims: [{ id: "C-1", status: "confirmed", text: "a < b", source: "obsidian", presente_em: "ambos", frontier: "F-01" },
    { id: "C-2", status: null, text: null, source: "research", presente_em: "so_research", frontier, rigor: "R3", statement_type: "afirmacao_condicional" }],
  frontiers: [{ id: "F-01", title: "fronteira" }],
  retractions: [], objectives: [], external_sources: [], connections: [],
  reconciliacao: { ambos: 1, so_legado: [], so_research: ["C-2"], divergencias_de_id: [] },
  meta: { stats: { claims_confirmed: 1, claims_partial: 0, claims_retracted: 0, claims_contested: 0, claims_registry_contradiction: 0, claims_with_external_neighbours: 0, retractions_total: 0, claims_em_ambos: 1, claims_so_legado: 0, claims_so_research: 1, entidades_total: 2, entidades_migradas: 0 } },
});
test("T-304 OP-1005: renderHtml mostra rotulo e estado do so_research, sem a palavra null", () => {
  const html = projetar.renderHtml(grafoComNativo(null));
  assert.doesNotMatch(html, /\bnull\b|\bundefined\b/);
  assert.match(html, /<td>C-2<\/td><td>so research<\/td><td>dossie nativo C-2 \(R3, afirmacao_condicional\)/);
  assert.match(html, /<td>C-1<\/td><td>confirmed<\/td><td>a &lt; b<\/td>/, "a linha do claim legado nao muda");
});
test("T-304 OP-1005: renderIndex com so_research COM fronteira (a linha que imprimia null) mostra rotulo, sem null", () => {
  const index = projetar.renderIndex(grafoComNativo("F-01"));
  assert.doesNotMatch(index, /\bnull\b|\bundefined\b/);
  assert.match(index, /^- C-2: dossie nativo C-2 \(R3, afirmacao_condicional\);.*\(so research\)$/m);
  assert.match(index, /^- C-1: a < b \(confirmed\)$/m, "a linha do claim legado nao muda");
});
test("T-304 OP-1005: renderIndex com so_research SEM fronteira (o caso real do C-113) nao tem null e lista o ID na reconciliacao", () => {
  const index = projetar.renderIndex(grafoComNativo(null));
  assert.doesNotMatch(index, /\bnull\b|\bundefined\b/);
  assert.match(index, /so em `research\/`, sem linha no `REGISTRY`: \*\*1\*\* — C-2/);
});

// ---- T-304 (item 5): projetar-espinha.js lista o nativo, sem escopo, e nao toca nos legados ----
test("T-304 projetar-espinha: lerNativos lista so dossie sem legado_id (parser: legado_id com recuo e legado), pula pasta fora do padrao e dossie ilegivel", () => {
  const espinha = require("../ferramentas/projetar-espinha.js");
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "t304-esp-"));
  try {
    const w = (pasta, txt) => { fs.mkdirSync(path.join(raiz, pasta), { recursive: true }); fs.writeFileSync(path.join(raiz, pasta, "evidencia.md"), txt); };
    w("C-200", "---\nid: EVD-A-BRAIN-C-200\norigem_claim: nativa\nrigor: R3\nestado_epistemico: apoiado\ntipo_enunciado: afirmacao_condicional\nestado_documental: ativo\ntarefa_origem: T-900\n---\n# x\n");
    w("C-001", "---\nid: EVD-A-BRAIN-C-001\nlegado_id: C-001\nrigor: R2\n---\n# legado\n");
    w("C-002", "---\nid: EVD-A-BRAIN-C-002\n legado_id: C-002\nrigor: R2\n---\n# legado com recuo\n");
    w("C-003", "---\nid: aberto\nlegado_id: C-003\n# sem fechar\n");
    w("rascunho", "---\nid: X\n---\n");
    const n = espinha.lerNativos(raiz);
    assert.deepEqual(n.map((x) => x.id), ["C-200"]);
    assert.equal(n[0].rigor, "R3");
    assert.equal(espinha.lerNativos(path.join(raiz, "nao-existe")).length, 0);
    assert.deepEqual(espinha.renderizarNativos([]), [], "sem nativo, nenhuma linha: a saida dos legados nao muda");
    const txt = espinha.renderizarNativos(n).join("\n");
    assert.match(txt, /## Claims nativos — 1 claim\(s\), sem escopo/);
    assert.match(txt, /\| `C-200` \| nativa \| apoiado \| R3 \| afirmacao_condicional \| ativo \| T-900 \|/);
  } finally { fs.rmSync(raiz, { recursive: true, force: true }); }
});

// Z-107 (T-305, RC-T-304-r2 achado 1): divisor de linha de tabela que CONSOME o par `\\` e o par `\|` (estilo
// CommonMark). O `split(/(?<!\\)\|/)` de antes tratava toda barra antes de pipe como escape e por isso era cego a
// `a\\|b`: um `|` precedido de barra DUPLA e separador solto. Conta pedacos; 7 celulas = 9 pedacos (um vazio em cada ponta).
function dividirConsumindoPar(linha) {
  const partes = []; let atual = "";
  for (let i = 0; i < linha.length; i += 1) {
    if (linha[i] === "\\" && (linha[i + 1] === "\\" || linha[i + 1] === "|")) { atual += linha[i] + linha[i + 1]; i += 1; continue; }
    if (linha[i] === "|") { partes.push(atual); atual = ""; continue; }
    atual += linha[i];
  }
  partes.push(atual);
  return partes;
}

test("T-305 Z-107: celula() escapa a barra antes do pipe; o ataque a\\|b mantem 7 celulas num divisor que consome o par", () => {
  const espinha = require("../ferramentas/projetar-espinha.js");
  const linhaCom = (epistemico) => espinha.renderizarNativos([{ id: "C-200", origem: "nativa", epistemico, rigor: "R3", enunciado: "e", documental: "ativo", tarefa: "T-900" }]).find((l) => l.startsWith("| `C-200`"));
  // Implementacao ANTERIOR de celula() (so escapava o pipe): controle negativo, prova que o divisor novo ve o defeito.
  const celulaAntiga = (v) => String(v).replace(/\s+/g, " ").trim().replace(/\|/g, "\\|");
  const antiga = `| \`C-200\` | nativa | ${celulaAntiga("a\\|b")} | R3 | e | ativo | T-900 |`;
  assert.equal(dividirConsumindoPar(antiga).length, 10, "controle: a celula antiga desloca uma coluna (10 pedacos) para o divisor que consome o par");
  assert.equal(antiga.split(/(?<!\\)\|/).length, 9, "controle: o divisor antigo do teste NAO via o defeito (9 pedacos)");
  for (const [valor, textoEsperado] of [
    ["a\\|b", "a\\\\\\|b"],
    ["fim\\", "fim\\\\"],
    ["a\\\\|b", "a\\\\\\\\\\|b"],
    ["so|pipe", "so\\|pipe"],
    ["abc", "abc"],
  ]) {
    const linha = linhaCom(valor);
    assert(linha, `linha para ${JSON.stringify(valor)}`);
    assert.equal(dividirConsumindoPar(linha).length, 9, `7 celulas (9 pedacos) para ${JSON.stringify(valor)}: ${linha}`);
    assert.equal(linha.split(/(?<!\\)\|/).length, 9, `o divisor antigo tambem da 9 para ${JSON.stringify(valor)}`);
    assert(linha.includes(`| ${textoEsperado} |`), `celula ${JSON.stringify(textoEsperado)} em ${linha}`);
  }
});

test("T-304 projetar-espinha (RC-T-304 achado 4): renderizarNativos escapa pipe, colapsa espacos e trata objeto, lista e vazio como traco", () => {
  const espinha = require("../ferramentas/projetar-espinha.js");
  const linhas = espinha.renderizarNativos([{ id: "C-200", origem: "nativa", epistemico: "apoiado | confirmado | `x`", rigor: "R3", enunciado: {}, documental: ["a", "b"], tarefa: "T-900 |\n   x" }]);
  const linha = linhas.find((l) => l.startsWith("| `C-200`"));
  assert(linha, "linha do nativo");
  const celulas = dividirConsumindoPar(linha);
  assert.equal(celulas.length, 9, `7 celulas (9 pedacos entre barras nao escapadas, divisor que consome o par), achou ${celulas.length}: ${linha}`);
  assert.match(linha, /apoiado \\\| confirmado \\\| `x`/);
  assert.match(linha, /\| — \| — \| T-900 \\\| x \|$/, "objeto e lista viram traco; quebra e espacos colapsam");
  assert.doesNotMatch(linha, /\[object Object\]|a,b/);
});

test("T-300 projetar.js: renderHtml aceita claim so_research com text null (antes: TypeError)", () => {
  const graph = { claims: [{ id: "C-1", status: "confirmed", text: "a < b", source: "obsidian" }, { id: "C-2", status: null, text: null, source: "research" }] };
  const html = projetar.renderHtml(graph);
  assert.match(html, /<td>C-2<\/td>/);
  assert.match(html, /a &lt; b/);
});
}

module.exports = { registrar };
if (require.main === module) registrar();
