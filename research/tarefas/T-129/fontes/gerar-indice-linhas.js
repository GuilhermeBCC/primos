// research-meta
// id: research.tarefas.t-129.gerar-indice-linhas
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-10
// atualizado_em: 2026-09-10
// gerar-indice-linhas.js — montagem (etapa 0) de T-129, agente-1, 2026-09-10.
//
// Gera `research/tarefas/T-129/fontes/indice-linhas.txt`, a fonte derivada que o bundle congela.
// Mecanico e sem juizo: para cada um dos 69 claims da populacao (e para o controle C-074),
// lista TODA linha de research/ que contem o ID do claim ou um artefato que a celula Evidencia
// do REGISTRY cita para ele. Nao decide se a linha registra reexecucao — isso e da etapa 1.
//
// Uso, da raiz do projeto:
//   node research/tarefas/T-129/fontes/gerar-indice-linhas.js . research/tarefas/T-129/fontes/indice-linhas.txt
"use strict";
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(process.argv[2] || ".");
const OUT = process.argv[3];
const rel = (p) => path.join(ROOT, p);
const lf = (s) => s.replace(/\r\n/g, "\n");
const sha = (s) => crypto.createHash("sha256").update(s).digest("hex");
const SECOES = ["Enunciado-alvo", "Escopo", "Evidências", "Controles e ground truth", "Resultado esperado e obtido", "Limitações", "Proveniência e reprodução"];
const CORTE_POPULACAO = "2026-09-01"; // dossie criado antes da proposta de T-129 (2026-08-31) entra; os 6 de T-127 (2026-09-06) nao
const CONTROLE = ["C-074"]; // o unico dossie completo: controle positivo, NAO conta nos 69
const INDICE_MIN = 15; // tabela de maquina (json/csv/tsv/txt/jsonl) que cita >= 15 dos 69 e indice, nao registro

// 1. populacao: dossies de claim com secao obrigatoria faltando, criados antes do corte
const populacao = [], foraDaPopulacao = [];
for (const c of fs.readdirSync(rel("research/evidencias/brain")).filter((d) => /^C-\d{3}$/.test(d)).sort()) {
  const p = `research/evidencias/brain/${c}/evidencia.md`;
  if (!fs.existsSync(rel(p))) continue;
  const t = lf(fs.readFileSync(rel(p), "utf8"));
  const faltam = SECOES.filter((s) => !new RegExp(`^## ${s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\s*$`, "m").test(t));
  const criado = ((t.match(/^criado_em: (.+)$/m) || [])[1] || "").trim();
  const item = { claim: c, dossie: p, criado_em: criado, faltam };
  (faltam.length && criado < CORTE_POPULACAO ? populacao : foraDaPopulacao).push(item);
}

// 2. celula Evidencia do REGISTRY. `\|` (LaTeX) nao separa coluna; `|` nu dentro de celula
// (C-020, C-046, C-082 — medido em T-141 §4.1) desloca colunas, por isso a celula e lida
// ancorando no status: e a coluna logo depois dele.
const registry = lf(fs.readFileSync(rel("fontes-legadas/brain/REGISTRY.md"), "utf8"));
const STATUS = /^(✅|❌.*|⚠️|🟡)$/u;
const celula = {};
for (const linha of registry.split("\n")) {
  const m = linha.match(/^\| (C-\d{3}) \|/);
  if (!m) continue;
  const cols = linha.split(/(?<!\\)\|/).map((s) => s.trim());
  const iStatus = cols.findIndex((c, i) => i >= 3 && STATUS.test(c));
  celula[m[1]] = iStatus > 0 ? cols.slice(iStatus + 1, -2).join(" | ") : null;
}
const artefatosDe = (cel) => [...new Set([...String(cel || "").matchAll(/`([^`]+)`/g)].map((x) => x[1].trim())
  .map((x) => x.split("/").pop().replace(/[§#].*$/, "").trim())
  .filter((x) => /^[A-Za-z0-9_.+\-]+\.(md|js|py|cpp|c|cu|exe|txt|json|csv)$/.test(x)))];

// 3. termos por claim, serializados (papel §0.2)
const alvos = [...populacao.map((p) => p.claim), ...CONTROLE];
const termos = {};
for (const c of alvos) termos[c] = { id: c, artefatos: artefatosDe(celula[c]), celula_encontrada: celula[c] != null };
const n = (c) => c.slice(2);
// Grafias do ID: canonica `C-081`, sem hifen `C081` (ex.: MED-C081), minuscula `c-081` (ex.: nome
// T-011-c-097.md) e hifen Unicode. Nao-alfanumerico dos dois lados, para nao casar dentro de hex.
const reId = Object.fromEntries(alvos.map((c) => [c, new RegExp(`(?<![A-Za-z0-9])[Cc][-\\u2010\\u2011\\u2012\\u2013\\u2014]?${n(c)}(?![0-9A-Za-z])`)]));
const GRAFIAS = { canonica: /(?<![A-Za-z0-9])C-\d{3}(?![0-9A-Za-z])/, sem_hifen: /(?<![A-Za-z0-9])C\d{3}(?![0-9A-Za-z])/, minuscula: /(?<![A-Za-z0-9])c-\d{3}(?![0-9A-Za-z])/, hifen_unicode: /(?<![A-Za-z0-9])[Cc][‐-—]\d{3}(?![0-9A-Za-z])/u };

// 4. corpus. Camadas: nao varrido | varrido e excluido por classe | indice de maquina | integral | indice de linhas
const NAO_VARRIDO = [
  [/^research\/tarefas\/T-129\//, "a propria tarefa"],
  [/^research\/tarefas\/T-\d{3}\/bundle\//, "copia congelada de fonte de outra montagem (a fonte viva e varrida)"],
  [/^research\/tarefas\/T-\d{3}\/eventos\//, "cadeia de eventos: transicao, nao registro de medicao"],
  [/^research\/rodadas\//, "estado de rodada do despertar"],
  [/^research\/linhagens\/src\//, "instantaneos verbatim do REGISTRY: casariam todo claim por construcao"],
  [/(^|\/)node_modules\//, "dependencia"],
  [/^research\/\.rag/, "indice RAG gerado"],
  [/\.log\.md$/, "historico de arquivo"],
];
const EXCLUIDO_POR_CLASSE = [
  [/^research\/tarefas\/T-\d{3}\/manifesto-montagem\.md$/, "plano de montagem de outra tarefa: lista fonte, nao registra medicao"],
  [/^research\/tarefas\/T-\d{3}\/outbox\/linhagens\//, "transcricao verbatim de documento legado preparada por tarefa (preparar-linhagem): registra o legado, nao execucao nesta camada"],
  [/^research\/linhagens\//, "transcricao verbatim de documento legado (preparar-linhagem): registra o legado, nao execucao nesta camada"],
  [/^research\/projecoes\//, "projecao gerada a partir do registro"],
  [/^research\/migracao\//, "ledger e inventario de migracao"],
  [/^research\/avaliacoes\//, "metricas do fluxo"],
  [/^research\/ferramentas\//, "codigo de plataforma"],
  [/^research\/testes\//, "testes de plataforma"],
  [/^research\/zeladoria\//, "fila de zeladoria"],
  [/^research\/governanca\//, "norma"],
];
const INTEGRAIS = new Set([
  ...populacao.map((p) => p.dossie), ...CONTROLE.map((c) => `research/evidencias/brain/${c}/evidencia.md`),
  "research/tarefas/T-126/outbox/resultado.md", "research/tarefas/T-126/outbox/propostas.md",
  "research/tarefas/T-141/outbox/resultado.md", "research/tarefas/T-141/outbox/tabelas/artefatos-citados.tsv",
  "research/tarefas/T-173/outbox/resultado.md", "research/tarefas/T-173/outbox/censo-citacoes-registry/censo.csv",
  "research/oportunidades/OP-593-c-090-esta-confirmed-em-r3-por-evidencia-computacional-e-o-u.md",
]);
const EXT = /\.(md|txt|csv|tsv|json|jsonl|js|py|cpp|c|h|sh)$/i;
const arquivos = [], naoVarridos = {};
(function walk(dir) {
  for (const e of fs.readdirSync(rel(dir), { withFileTypes: true })) {
    const r = `${dir}/${e.name}`;
    const nv = NAO_VARRIDO.find(([re]) => re.test(e.isDirectory() ? `${r}/` : r));
    if (nv) { naoVarridos[nv[1]] = (naoVarridos[nv[1]] || 0) + 1; continue; }
    if (e.isDirectory()) walk(r); else if (EXT.test(e.name)) arquivos.push(r);
  }
})("research");
arquivos.sort();

// 5. busca
const porGrafia = Object.fromEntries(Object.keys(GRAFIAS).map((g) => [g, { linhas: 0, exemplo: null }]));
const excluidos = [], indices = [], integraisComHit = [], blocos = [];
const claimsPorArquivo = {};
const hitsPorClaim = Object.fromEntries(alvos.map((c) => [c, new Set()]));
for (const a of arquivos) {
  const buf = fs.readFileSync(rel(a));
  if (buf.length > 5e6) continue;
  const texto = lf(buf.toString("utf8"));
  const linhas = texto.split("\n");
  const hits = [];
  linhas.forEach((l, i) => {
    const cs = new Set();
    for (const c of alvos) {
      if (reId[c].test(l)) cs.add(c);
      for (const art of termos[c].artefatos) if (l.includes(art)) cs.add(c);
    }
    if (cs.size) hits.push([i, cs]);
  });
  if (!hits.length) continue;
  for (const l of hits.map(([i]) => linhas[i])) for (const [g, re] of Object.entries(GRAFIAS)) if (re.test(l)) { porGrafia[g].linhas++; porGrafia[g].exemplo ||= a; }
  const todos = new Set(hits.flatMap(([, cs]) => [...cs]));
  for (const c of todos) hitsPorClaim[c].add(a);
  const meta = { arquivo: a, bytes: buf.length, sha256_lf: sha(texto), linhas_hit: hits.length, claims: [...todos].sort() };
  claimsPorArquivo[a] = meta.claims;
  const ex = EXCLUIDO_POR_CLASSE.find(([re]) => re.test(a));
  if (ex) { excluidos.push({ ...meta, motivo: ex[1] }); continue; }
  if (INTEGRAIS.has(a)) { integraisComHit.push(meta); continue; }
  const naPopulacao = meta.claims.filter((c) => !CONTROLE.includes(c)).length;
  if (/\.(json|csv|tsv|txt|jsonl)$/i.test(a) && naPopulacao >= INDICE_MIN) { indices.push(meta); continue; }
  blocos.push({ ...meta, linhas: hits.map(([i, cs]) => `L${i + 1} [${[...cs].sort().join(",")}] ${linhas[i]}`) });
}

// 6. saida
const head = (() => { try { return execFileSync("git", ["rev-parse", "HEAD"], { cwd: ROOT }).toString().trim(); } catch { return "indisponivel"; } })();
const fonte = fs.readFileSync(__filename, "utf8");
const agora = new Date().toISOString();
const tabela = (cab, linhas) => [`| ${cab.join(" | ")} |`, `|${cab.map(() => "---").join("|")}|`, ...linhas.map((l) => `| ${l.join(" | ")} |`)].join("\n");
const out = [];
out.push("---", "id: research.tarefas.t-129.indice-linhas", "tipo_documento: evidencia.saida_bruta", "estado_documental: final", "autoria: Guilherme Farias Lima", "criado_em: 2026-09-10", "atualizado_em: 2026-09-10", "---", "");
out.push("# T-129 — indice mecanico de linhas: onde os 69 claims da populacao (e o controle C-074) aparecem em research/", "");
out.push("## Por que este arquivo existe", "",
  "Derivado da montagem (etapa 0) de T-129 por agente-1. As linhas de research/ que citam um dos 69 claims por ID, ou citam",
  "um artefato que a celula Evidencia do REGISTRY nomeia para ele, estao espalhadas em centenas de arquivos que somam",
  "varios MB — acima do teto de 1.000.000 B do bundle. Este arquivo congela CADA UMA dessas linhas, verbatim, com o",
  "numero da linha e o sha256 (LF) do arquivo de origem. Os arquivos integrais nao entram, e isso esta declarado nas",
  "Exclusoes da montagem. Nada aqui decide se uma linha registra reexecucao ou reproducao: isso e o trabalho da etapa 1.",
  "", "Este arquivo NAO afirma ausencia. Claim sem linha aqui significa: zero hits para os termos e as raizes declarados",
  "abaixo — nunca 'nenhuma tarefa reexecutou'. Reproducao que nao nomeia nem o ID nem o artefato e invisivel a ele.", "");
out.push("## Proveniencia", "", `- gerado em: ${agora}`, `- HEAD do repositorio: ${head} (a arvore de trabalho pode conter arquivos ainda nao commitados de outras sessoes)`,
  `- node: ${process.version}`, "- comando: `node research/tarefas/T-129/fontes/gerar-indice-linhas.js . research/tarefas/T-129/fontes/indice-linhas.txt`",
  `- gerador: research/tarefas/T-129/fontes/gerar-indice-linhas.js, sha256 (LF) ${sha(lf(fonte))}, ${Buffer.byteLength(lf(fonte))} B. Fica fora do bundle (teto); o executor nao regenera, o revisor pode`, "");
out.push("## Populacao", "",
  `Dossie de claim em research/evidencias/brain/C-NNN/evidencia.md com pelo menos uma das 7 secoes obrigatorias de evidencia.schema.md faltando, criado antes de ${CORTE_POPULACAO}. Total: **${populacao.length}**.`, "",
  tabela(["claim", "criado_em", "secoes faltando", "celula no REGISTRY", "artefatos extraidos da celula"], populacao.map((p) => [p.claim, p.criado_em, String(p.faltam.length), termos[p.claim].celula_encontrada ? "sim" : "NAO", termos[p.claim].artefatos.map((x) => `\`${x}\``).join(", ") || "(nenhum)"])), "",
  "Fora da populacao:", "", tabela(["claim", "criado_em", "secoes faltando", "por que fora"], foraDaPopulacao.map((p) => [p.claim, p.criado_em, String(p.faltam.length), p.faltam.length ? `criado em ${p.criado_em}, depois da proposta que fixou 69 (T-127)` : "dossie completo: e o controle positivo"])), "");
out.push("## Termos de busca (JSON.stringify, papel secao 0.2)", "", "ID: regex por claim, grafias canonica `C-081`, sem hifen `C081`, minuscula `c-081` e hifen Unicode U+2010..U+2014, com nao-alfanumerico nos dois lados. Artefato: igualdade de substring, sensivel a caixa, do basename extraido da celula (entre crases, com extensao).", "",
  "```json", JSON.stringify(termos), "```", "",
  "Linhas com hit por classe de grafia do ID (controle de que a regex alcanca cada classe; classe com zero nao tem controle e fica declarada):", "",
  tabela(["grafia", "linhas com hit", "primeiro arquivo"], Object.entries(porGrafia).map(([g, v]) => [g, String(v.linhas), v.exemplo || "—"])), "");
const totHit = excluidos.length + indices.length + integraisComHit.length + blocos.length;
out.push("## Denominador", "", tabela(["camada", "arquivos", "bytes"], [
  ["varridos (texto, extensoes md/txt/csv/tsv/json/jsonl/js/py/cpp/c/h/sh, sob research/)", String(arquivos.length), "—"],
  ["...com pelo menos um hit", String(totHit), "—"],
  ["......excluidos por classe (lista abaixo)", String(excluidos.length), String(excluidos.reduce((s, x) => s + x.bytes, 0))],
  [`......indices de maquina (tabela que cita >= ${INDICE_MIN} dos 69)`, String(indices.length), String(indices.reduce((s, x) => s + x.bytes, 0))],
  ["......congelados integralmente no bundle", String(integraisComHit.length), String(integraisComHit.reduce((s, x) => s + x.bytes, 0))],
  ["......no indice de linhas (secao final)", String(blocos.length), String(blocos.reduce((s, x) => s + x.bytes, 0))],
]), "", "Nao varridos (diretorio ou arquivo pulado na descida, com a contagem de entradas puladas):", "",
  tabela(["motivo", "entradas puladas"], Object.entries(naoVarridos).map(([m, q]) => [m, String(q)])), "");
out.push("## Hits por claim (arquivos distintos, todas as camadas)", "", tabela(["claim", "arquivos com hit", "no indice de linhas", "excluidos por classe", "indices de maquina", "integrais"], alvos.map((c) => {
  const fs_ = [...hitsPorClaim[c]];
  const em = (lista) => String(lista.filter((x) => x.claims.includes(c)).length);
  return [c + (CONTROLE.includes(c) ? " (controle)" : ""), String(fs_.length), em(blocos), em(excluidos), em(indices), em(integraisComHit)];
})), "");
const classes = EXCLUIDO_POR_CLASSE.map(([, m]) => m);
out.push("## Excluidos por classe — arquivo a arquivo", "", "Classes (a coluna `classe` usa o numero):", "", ...classes.map((m, i) => `${i + 1}. ${m}`), "",
  tabela(["arquivo", "bytes", "claims", "classe"], excluidos.map((x) => [x.arquivo, String(x.bytes), x.claims.join(","), String(classes.indexOf(x.motivo) + 1)])), "");
out.push("## Indices de maquina — arquivo a arquivo", "", "Tabelas que citam muitos claims ao mesmo tempo (inventario, censo, varredura). Nao sao registro de reexecucao; os dois censos que importam (T-141 e T-173) estao congelados integralmente.", "", tabela(["arquivo", "bytes", "sha256 (LF)", "claims da populacao"], indices.map((x) => [x.arquivo, String(x.bytes), x.sha256_lf, String(x.claims.filter((c) => !CONTROLE.includes(c)).length)])), "");
out.push("## Congelados integralmente no bundle (com hit; nao repetidos abaixo)", "", tabela(["arquivo", "bytes", "claims"], integraisComHit.map((x) => [x.arquivo, String(x.bytes), x.claims.join(",")])), "");
out.push("## Indice de linhas", "", "Formato: `L<numero> [<claims casados>] <linha verbatim>`. Uma linha por hit, sem contexto vizinho. Linha que nao basta para decidir e 'indecidivel pelo bundle', nao zero.", "");
for (const b of blocos) out.push(`### ${b.arquivo}`, "", `sha256 (LF) ${b.sha256_lf} · ${b.bytes} B · ${b.linhas_hit} linha(s) com hit · claims: ${b.claims.join(", ")}`, "", ...b.linhas, "");
const texto = out.join("\n");
if (OUT) fs.writeFileSync(rel(OUT), texto, "utf8");
console.log(JSON.stringify({ populacao: populacao.length, fora: foraDaPopulacao.map((p) => p.claim), varridos: arquivos.length, com_hit: totHit, excluidos: excluidos.length, indices: indices.length, integrais_com_hit: integraisComHit.length, no_indice: blocos.length, linhas_no_indice: blocos.reduce((s, b) => s + b.linhas_hit, 0), bytes_saida: Buffer.byteLength(texto), grafias: porGrafia, celulas_nao_encontradas: alvos.filter((c) => !termos[c].celula_encontrada), sem_artefato: populacao.filter((p) => !termos[p.claim].artefatos.length).length, head }, null, 1));
