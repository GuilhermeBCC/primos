// research-meta
// id: research.tarefas.T-300.ensaio-portao
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-24
// atualizado_em: 2026-11-24
"use strict";

// T-300 (OP-1001) — mede O QUE O PORTAO EXIGE de uma pasta nova em research/evidencias/brain/ e
// faz o ENSAIO EM SECO do rito `claim-nativo` sobre o rascunho de T-299, tudo em COPIAS TEMPORARIAS
// FORA DO REPOSITORIO. Nada e escrito em research/ (a unica escrita no repositorio e a de --out).
//
// Uso: node ensaio-portao.js <raiz do repositorio> <scratch fora do repositorio> <--out outbox/tabelas>
//        <rascunho evidencia.md de T-299> <pasta com guardas-superficie.diff.txt e projetar.diff.txt (git apply -p1)>
//
// Casos (cada um e uma copia do repositorio rastreado por git, sem bundle/lease/outbox/projecoes):
//   A  controle: copia limpa                               (espera: validar PASSOU)
//   C  rascunho CRU de T-299 como brain/C-<N>, sem .log.md (espera: reprova so por falta de historico)
//   D  dossie nativo do rito + LINHA de propriedade.md com origem fingida no REGISTRY
//                                                           (espera: PASSA — o conferidor nao distingue)
//   F  dossie nativo do rito, SEM linha de propriedade.md   (espera: PASSA)
//   G  F + guarda (d) de guardas-superficie.js proposta     (espera: PASSA, 1 nativo)
//   H  F sem os campos de proveniencia + guarda (d)         (espera: REPROVA, campo a campo)
//   I  A + guarda (d)                                       (espera: PASSA, 0 nativos)
//   J  F com ator_executor = ator_critico + guarda (d)      (espera: REPROVA, atores distintos)
// Mais: propriedade.js isolado sobre tres linhas (vazia, autorreferente, REGISTRY fingido);
// projetar.js e projetar-espinha.js sobre F (antes e depois do conserto de projetar.js).
//
// Ground truth do proprio instrumento (aparece na saida): A passa; C-112 tem 1 linha no REGISTRY
// e em propriedade.md (controle positivo); 80 claims no REGISTRY; 76 dossies C-*, 76 com legado_id;
// sha256 das ferramentas copiadas igual ao do manifesto do bundle.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { execFileSync, spawn } = require("node:child_process");

function principal() {
const [ROOT, SCRATCH, OUT, RASCUNHO, PATCH] = process.argv.slice(2).map((p) => path.resolve(p));
if (!ROOT || !SCRATCH || !OUT || !RASCUNHO || !PATCH) { console.error("uso: ver cabecalho"); process.exit(2); }
if (SCRATCH.startsWith(ROOT + path.sep)) { console.error("scratch tem de ficar FORA do repositorio"); process.exit(2); }

const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");
const lf = (s) => s.replace(/\r\n/g, "\n");
const linhas = [];
const say = (s = "") => { linhas.push(s); console.log(s); };
const bash = (cmd, cwd) => { try { return execFileSync("bash", ["-c", cmd], { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }).replace(/\r\n/g, "\n").trimEnd(); } catch (e) { return `EXIT ${e.status}\n${(e.stdout || "").toString().trimEnd()}\n${(e.stderr || "").toString().trimEnd()}`.trimEnd(); } };
const node = (args, cwd) => { try { return { code: 0, out: execFileSync(process.execPath, args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] }) }; } catch (e) { return { code: e.status, out: `${e.stdout || ""}${e.stderr || ""}` }; } };

// ---- 1. copia base -------------------------------------------------------------------------
fs.rmSync(SCRATCH, { recursive: true, force: true });
fs.mkdirSync(SCRATCH, { recursive: true });
const git = (...a) => execFileSync("git", a, { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 28 });
const rastreados = git("ls-files", "-z", "research", "fontes-legadas", "lib", "package.json").split("\0").filter(Boolean);
const EXCLUI = /^research\/tarefas\/[^/]+\/(bundle|lease|outbox)\/|^research\/projecoes\//;
// outbox que wikilinks de dossies existentes apontam (sem elas o controle A falha por artefato da copia)
const EXTRAS = [...git("ls-files", "-z", "research/tarefas/T-286/outbox/resultado.md", "research/tarefas/T-287/outbox/resultado.md", "research/tarefas/T-053/outbox/tabelas/gate_orbitas_s1_311.csv", "research/tarefas/T-299/outbox").split("\0").filter(Boolean)];
const lista = [...rastreados.filter((f) => !EXCLUI.test(f)), ...EXTRAS];
const BASE = path.join(SCRATCH, "base");
for (const f of lista) {
  const dest = path.join(BASE, f);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.copyFileSync(path.join(ROOT, f), dest);
}
say("# Ensaio do portao — T-300 (OP-1001)");
say("");
say("## 0. Instrumento e ground truth");
say(`- Node ${process.version}; ${bash("grep --version | head -1")}; ${git("--version").trim()}; plataforma ${process.platform}`);
say(`- arquivos rastreados (research, fontes-legadas, lib, package.json): ${rastreados.length}; copiados (menos bundle/lease/outbox/projecoes, mais ${EXTRAS.length} de outbox citados por wikilink): ${lista.length}`);

// ground truth do que a medicao presume (comandos do protocolo, sobre a copia)
const gt = (rotulo, cmd, esperado) => { const r = bash(cmd, BASE); say(`- ${rotulo}: \`${cmd}\` -> ${r.replace(/\n/g, " | ")} (esperado ${esperado}) ${String(r) === String(esperado) ? "OK" : "DIVERGE"}`); };
gt("maior C-NNN em brain/", "ls research/evidencias/brain | grep -E '^C-[0-9]+$' | sed 's/^C-//' | sort -n | tail -1", "112");
gt("maior C-NNN no REGISTRY", "grep -o -E '^\\| C-[0-9]+ ' fontes-legadas/brain/REGISTRY.md | sed -E 's/^\\| C-([0-9]+) $/\\1/' | sort -n | tail -1", "112");
gt("claims no REGISTRY (denominador)", "grep -c -E '^\\| C-[0-9]+ ' fontes-legadas/brain/REGISTRY.md", "80");
gt("dossies C-* com legado_id", "grep -l -E '^legado_id:' research/evidencias/brain/C-*/evidencia.md | wc -l | tr -d ' '", "76");
gt("dossies C-* sem legado_id (nativos)", "grep -L -E '^legado_id:' research/evidencias/brain/C-*/evidencia.md | wc -l | tr -d ' '", "0");
say(`- controle positivo do zero acima: \`grep -c -E '^\\| C-112 ' propriedade.md REGISTRY.md\` -> ${bash("grep -c -E '^\\| C-112 ' research/migracao/propriedade.md fontes-legadas/brain/REGISTRY.md", BASE).replace(/\n/g, " | ")} (esperado 1 em cada)`);
say(`- linha de propriedade.md para C-020 (dossie sem linha, precedente): \`grep -c -E '^\\| C-020 ' propriedade.md\` -> ${bash("grep -c -E '^\\| C-020 ' research/migracao/propriedade.md || true", BASE)}; dossie existe: ${fs.existsSync(path.join(BASE, "research/evidencias/brain/C-020/evidencia.md"))}`);

const provaBundle = fs.readFileSync(path.join(ROOT, "research/tarefas/T-300/bundle/prova-contexto.md"), "utf8");
say("- sha256 das ferramentas copiadas contra a prova de contexto do bundle (coluna manifest_sha256):");
let conferidas = 0;
for (const [, f, h] of provaBundle.matchAll(/\| \S+ \| (research\/ferramentas\/[^ |]+\.js|lib\/[^ |]+\.js) \| \S+ \| \S+ \|[^|]*\| ([0-9a-f]{64}) \|/g)) {
  const real = sha(fs.readFileSync(path.join(BASE, f)));
  conferidas += 1;
  say(`  - ${f}: ${real === h ? "IGUAL" : "DIVERGE"} (${h.slice(0, 12)})`);
}
if (!conferidas) throw new Error("nenhuma ferramenta conferida contra a prova de contexto: o instrumento nao leu nada");
say(`  - total conferidas: ${conferidas}`);
say("");

// ---- 2. rito aplicado ao rascunho (passos 1-8 de claim-nativo.md) ---------------------------
const BASE_CASO = (nome) => { const d = path.join(SCRATCH, nome); fs.cpSync(BASE, d, { recursive: true }); return d; };
const bloco = (titulo, corpo) => { say(`### ${titulo}`); say("```"); say(corpo); say("```"); };

function aplicarRito(raiz, opcoes = {}) {
  const rel = [];
  const draft = lf(fs.readFileSync(RASCUNHO, "utf8"));
  const rascunhoSha = sha(Buffer.from(draft, "utf8"));
  // passo 1 — condicao 1: reexecuta o artefato de T-299 e compara os digests declarados no rascunho
  const codigo = path.join(raiz, "research/tarefas/T-299/outbox/codigo/verificar-cadeia.js");
  const exec = node([codigo], raiz);
  const saidaSha = sha(Buffer.from(lf(exec.out), "utf8"));
  const codigoSha = sha(Buffer.from(lf(fs.readFileSync(codigo, "utf8")), "utf8"));
  const declCodigo = (draft.match(/c[oó]digo `([0-9a-f]{64})`/) || [])[1];
  const declSaida = (draft.match(/da sa[ií]da `([0-9a-f]{64})`/) || [])[1];
  rel.push(`passo 1 (cond. 1): reexecucao de verificar-cadeia.js: exit ${exec.code}; sha256(LF) codigo ${codigoSha === declCodigo ? "IGUAL" : "DIVERGE"} ao declarado (${(declCodigo || "?").slice(0, 8)}); saida ${saidaSha === declSaida ? "IGUAL" : "DIVERGE"} ao declarado (${(declSaida || "?").slice(0, 8)}); ground truth na saida: ${/pi\(1e6\)=78498|78498/.test(exec.out) ? "pi(1e6)=78498 presente" : "AUSENTE"}`);
  // passo 2 — condicao 2, no instante da criacao
  const bq = bash("node research/ferramentas/revisao-critica.js bloqueios", raiz);
  const ultima = bq.split("\n").filter(Boolean).pop();
  const chaves = bq.split("\n").map((l) => l.split(":")[0]);
  const alvos = ["T-299", "T-288", "T-298", "T-291", "OP-981", "C-091"];
  rel.push(`passo 2 (cond. 2): revisao-critica.js bloqueios -> "${ultima}"; chaves lidas: ${chaves.length - 1}; alguma chave em {${alvos.join(", ")}}: ${alvos.filter((a) => chaves.includes(a)).join(",") || "nenhuma"}; controle positivo (PSQ-RH-C-K-SERIE aparece): ${chaves.includes("PSQ-RH-C-K-SERIE") ? "sim" : "NAO"}`);
  // passos 3-4 — condicoes 3 e 4: parecer e evento existem, atores distintos
  const rcDir = path.join(raiz, "research/revisoes");
  const rcArq = fs.readdirSync(rcDir).filter((f) => f.startsWith("RC-T-299-") && !f.endsWith(".log.md"))[0];
  const rcTxt = lf(fs.readFileSync(path.join(rcDir, rcArq), "utf8"));
  const rcMeta = (k) => (rcTxt.match(new RegExp(`^${k}: (.+)$`, "m")) || [])[1];
  const evDir = path.join(raiz, "research/tarefas/T-299/eventos");
  const ev = (n) => lf(fs.readFileSync(path.join(evDir, fs.readdirSync(evDir).filter((f) => f.startsWith(n))[0]), "utf8"));
  const evMeta = (t, k) => (t.match(new RegExp(`^${k}: (.+)$`, "m")) || [])[1];
  const e6 = ev("000006"), e9 = ev("000009");
  const atores = { executor: evMeta(e6, "ator"), critico: rcMeta("ator"), integrador: evMeta(e9, "ator") };
  rel.push(`passos 3-4 (cond. 3 e 4): parecer ${rcMeta("id")} alvo_entidade ${rcMeta("alvo_entidade")} severidade ${rcMeta("severidade")} ator ${atores.critico}; evento 000006 (entrega) ator ${atores.executor}; evento 000009 estado_destino ${evMeta(e9, "estado_destino")} ator ${atores.integrador}; tres atores distintos: ${new Set(Object.values(atores)).size === 3 ? "sim" : "NAO"}`);
  // passo 4 — rigor: R0, R1 e R2 NAO entram em brain/. O candidato de T-299 e R2: o rito RECUSA aqui.
  const rigorCandidato = (draft.match(/^rigor: (R\d)$/m) || [])[1];
  const recusa = !new Set(["R3", "R4"]).has(rigorCandidato);
  rel.push(`passo 4 (rigor): candidato com rigor ${rigorCandidato}; ${recusa ? (opcoes.rigorR2 ? "o rito RECUSARIA (R0/R1/R2 nao entram); este caso CONTORNA o rito de proposito para medir o que o portao aceita sem a guarda" : "o rito RECUSA (R0/R1/R2 nao entram) e C-113 NAO seria criado; o que segue neste caso e SIMULACAO com rigor elevado a R3 so para exercitar a mecanica") : "entra"}`);
  // passo 5 — ID e reserva
  const maxDir = Number(bash("ls research/evidencias/brain | grep -E '^C-[0-9]+$' | sed 's/^C-//' | sort -n | tail -1", raiz));
  const maxReg = Number(bash("grep -o -E '^\\| C-[0-9]+ ' fontes-legadas/brain/REGISTRY.md | sed -E 's/^\\| C-([0-9]+) $/\\1/' | sort -n | tail -1", raiz));
  const N = Math.max(maxDir, maxReg) + 1;
  const pasta = path.join(raiz, "research/evidencias/brain", `C-${N}`);
  fs.mkdirSync(pasta); // sem recursive: EEXIST = outro ator tomou o numero
  let segundo = "nao tentado";
  try { fs.mkdirSync(pasta); segundo = "NAO FALHOU (reserva nao e atomica!)"; } catch (e) { segundo = `falha ${e.code} (esperado EEXIST)`; }
  rel.push(`passo 5 (ID): max dossies ${maxDir}, max REGISTRY ${maxReg}, denominador REGISTRY ${bash("grep -c -E '^\\| C-[0-9]+ ' fontes-legadas/brain/REGISTRY.md", raiz)}; ID = C-${N}; mkdir sem -p: ok; segundo mkdir: ${segundo}`);
  // passo 6 — exclusao do dual-write
  const ex = bash(`grep -c -E '^\\| C-${N} ' research/migracao/propriedade.md fontes-legadas/brain/REGISTRY.md`, raiz);
  const ctl = bash("grep -c -E '^\\| C-112 ' research/migracao/propriedade.md fontes-legadas/brain/REGISTRY.md", raiz);
  rel.push(`passo 6 (dual-write): C-${N} -> ${ex.replace(/\n/g, " | ")}; controle C-112 -> ${ctl.replace(/\n/g, " | ")}`);
  // passo 7 — edicoes (mecanicas, e consertos ditados por achado menor do parecer)
  let t = draft;
  const sub = (de, para, rotulo) => { if (!t.includes(de)) throw new Error(`edicao '${rotulo}' sem alvo no rascunho`); t = t.replace(de, () => para); rel.push(`  edicao: ${rotulo}`); };
  const ancora = `[[research/evidencias/brain/C-${N}/evidencia.md#^A-BRAIN-C-${N}]]`;
  sub("id: EVD-RASCUNHO-T-299", `id: EVD-A-BRAIN-C-${N}`, "mecanica: id");
  sub('alvo: "[[A-A-DEFINIR-PELO-REVISOR-INTEGRADOR]]"', `alvo: "${ancora}"`, "mecanica: alvo");
  sub('    - "[[A-A-DEFINIR-PELO-REVISOR-INTEGRADOR]]"', `    - "${ancora}"`, "mecanica: relacoes.apoia");
  const prov = [
    "origem_claim: nativa", "tarefa_origem: T-299", `parecer_merito: ${rcMeta("id")}`,
    `conformidade_evento: research/tarefas/T-299/eventos/${fs.readdirSync(evDir).filter((f) => f.startsWith("000009"))[0]}`,
    `ator_executor: ${atores.executor}`, `ator_critico: ${atores.critico}`, "ator_criacao: integrador-ensaio-t300",
    `rascunho_sha256: ${rascunhoSha}`,
  ].join("\n");
  sub("modo_sustentacao:\n  - argumento_teorico\n  - referencia_primaria\n  - evidencia_computacional\n", `modo_sustentacao:\n  - argumento_teorico\n  - referencia_primaria\n  - evidencia_computacional\n${prov}\n`, "mecanica: campos de proveniencia do molde");
  sub("# Rascunho de dossiê — forma fechada do ruído de Kummer de P-007", `# C-${N} — forma fechada do ruído de Kummer de P-007`, "mecanica: titulo");
  const m = t.match(/\n> \*\*Rascunho de proposta, não é dossiê criado\.\*\*[^\n]*\n/);
  if (!m) throw new Error("aviso de rascunho nao encontrado");
  sub(m[0], `\n> [!afirmacao] A-BRAIN-C-${N} — afirmacao_condicional\n> Forma fechada do ruído de Kummer de P-007: enunciado exato na seção \`Enunciado-alvo\` (condicional a Sander, Teorema 3).\n> Evidência: [[research/evidencias/brain/C-${N}/evidencia.md]]\n^A-BRAIN-C-${N}\n`, "mecanica: bloco [!afirmacao] no lugar do aviso de rascunho");
  sub("(0 falhas em 12 casos)", "(0 falhas em 12 casos; a coluna P1 reescreve a mesma soma de Legendre termo a termo e é só verificação de transcrição, não de Legendre — o contador independente de `v_p` é o de `RC-T-288`; P2 e P3 comparam representações diferentes)", "conserto RC-T-299 achado 3 (P1 tautologica)");
  sub("Node do ambiente, `estado_execucao: passou`.", "Node v26.7.0 (reexecutado por RC-T-299 e pelo integrador), `estado_execucao: passou`.", "conserto RC-T-299 achado 5(c) (versao do Node)");
  sub("- `tarefa_id: T-299`; autor de execução `cientista-t299`.", "- `tarefa_id: T-299`; autor de execução `cientista-t299`.\n- Varredura de pareceres bloqueantes (condição 2), feita por `RC-T-299` e **citada, não refeita aqui**: GNU grep 3.0; denominador 376 pareceres em `research/revisoes/`, 239 `estado: aberta`, 25 `severidade: bloqueante`; nenhum bloqueante aberto contra `T-299`, `T-288`, `T-298`, `T-291`, `OP-981`, `C-091`; controle positivo: `grep -l \"Sander\"` reencontra `RC-T-291` e `RC-T-298` (conserto `RC-T-299` achado 4).\n\n### Criação do dossiê (rito `claim-nativo`)\n\n- ID `C-" + N + "` reservado por `mkdir` sem `-p`; ausente do `REGISTRY` legado e de `propriedade.md` (passos 5 e 6 do rito, saídas no histórico).\n- Candidato: `research/tarefas/T-299/outbox/evidencia.md`, `sha256` (LF) `" + rascunhoSha + "` (campo `rascunho_sha256`); criado por `ator_criacao`, distinto do executor e do crítico.\n- Edições em relação ao candidato: só as mecânicas do §7(1) e os três consertos ditados por `RC-T-299` (achados 3, 4 e 5c), listados na entrada 1 do histórico.\n- Sem linha em `research/migracao/propriedade.md` e sem `legado_id`: não há legado a transcrever.", "conserto RC-T-299 achado 4 (varredura de bloqueantes) + secao de criacao");
  if (!opcoes.rigorR2) {
    t = t.replace("estado_documental: rascunho", "estado_documental: em_revisao").replace(/^rigor: R2$/m, "rigor: R3");
    t = t.trimEnd() + "\n- SIMULAÇÃO DE ENSAIO (T-300): `rigor` e `estado_documental` foram elevados a `R3` e `em_revisao` só para exercitar a mecânica do rito. O candidato real é R2 e o rito o recusa no passo 4; este dossiê não é a classificação de T-299 e não existe no repositório.\n";
  }
  if (opcoes.legadoInventado) t = t.replace(/^origem_claim: nativa$/m, `legado_id: C-${N}\norigem_claim: nativa`);
  if (opcoes.eventoCriacao) t = t.replace(/^conformidade_evento: .*$/m, "conformidade_evento: research/tarefas/T-299/eventos/000001-tarefa-criada.md");
  if (opcoes.semCampos) for (const campo of ["origem_claim", "tarefa_origem", "parecer_merito", "conformidade_evento", "ator_executor", "ator_critico", "ator_criacao", "rascunho_sha256"]) t = t.replace(new RegExp(`^${campo}: .*\\n`, "m"), "");
  if (opcoes.atoresIguais) t = t.replace(/^ator_critico: .*$/m, `ator_critico: ${atores.executor}`);
  fs.writeFileSync(path.join(pasta, "evidencia.md"), t, "utf8");
  // passo 8 — historico no mesmo ato, pela ferramenta
  const motivo = `claim nativo C-${N} criado a partir do candidato de T-299 porque as condicoes 1 a 4 conferem no instante da criacao: cond 1 reexecucao de verificar-cadeia.js com digests iguais; cond 2 revisao-critica.js bloqueios sem chave de T-299 e dependencias (denominador e controle positivo no ensaio); cond 3 ${rcMeta("id")} de ${atores.critico}; cond 4 evento 000009 de ${atores.integrador}; ID reservado por mkdir; edicoes: mecanicas do 7(1) e consertos de ${rcMeta("id")} achados 3, 4 e 5c`;
  const h = node(["research/ferramentas/historico.js", "criar", `research/evidencias/brain/C-${N}/evidencia.md`, "--papel", "revisor-integrador", "--origem", `T-299 (${rcMeta("id")}); ator_criacao integrador-ensaio-t300 (ENSAIO EM SECO)`, "--motivo", motivo], raiz);
  rel.push(`passo 8 (historico): historico.js criar -> exit ${h.code} ${h.out.trim()}`);
  return { N, pasta, rel, rascunhoSha, texto: t };
}

// ---- 3. execucao dos casos ----------------------------------------------------------------
const casos = {};
function rodar(nome, args, cwd) {
  return new Promise((res) => {
    const p = spawn(process.execPath, args, { cwd, stdio: ["ignore", "pipe", "pipe"] });
    let out = ""; p.stdout.on("data", (d) => (out += d)); p.stderr.on("data", (d) => (out += d));
    p.on("close", (code) => res({ nome, code, out: lf(out) }));
  });
}
const aplicarDiff = (raiz, nomeDiff) => execFileSync("git", ["-c", "core.autocrlf=false", "apply", "-p1", path.join(PATCH, nomeDiff)], { cwd: raiz, encoding: "utf8" });

(async () => {
  // A
  casos.A = BASE_CASO("A");
  // C: rascunho cru, sem historico
  casos.C = BASE_CASO("C");
  const nC = Math.max(Number(bash("ls research/evidencias/brain | grep -E '^C-[0-9]+$' | sed 's/^C-//' | sort -n | tail -1", casos.C)), 112) + 1;
  fs.mkdirSync(path.join(casos.C, "research/evidencias/brain", `C-${nC}`));
  fs.copyFileSync(RASCUNHO, path.join(casos.C, "research/evidencias/brain", `C-${nC}`, "evidencia.md"));
  // F: rito aplicado
  casos.F = BASE_CASO("F");
  const rito = aplicarRito(casos.F);
  say("## 1. O rito aplicado ao rascunho de T-299 (caso F; o passo 4 RECUSA o candidato R2, e o resto e SIMULACAO com R3)");
  say("");
  rito.rel.forEach((l) => say(`- ${l}`));
  say("");
  // D: F + linha fingida
  casos.D = BASE_CASO("D");
  fs.cpSync(path.join(casos.F, "research/evidencias/brain", `C-${rito.N}`), path.join(casos.D, "research/evidencias/brain", `C-${rito.N}`), { recursive: true });
  const regHash = sha(fs.readFileSync(path.join(casos.D, "fontes-legadas/brain/REGISTRY.md")));
  const propD = path.join(casos.D, "research/migracao/propriedade.md");
  let tp = fs.readFileSync(propD, "utf8"); const nl = tp.includes("\r\n") ? "\r\n" : "\n";
  tp = tp.replace(nl + nl + "## Regras da tabela", () => `${nl}| C-${rito.N} | obsidian | research/evidencias/brain/C-${rito.N}/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | ${regHash} | 2026-11-24T17:00:00-03:00 |${nl}${nl}## Regras da tabela`);
  fs.writeFileSync(propD, tp);
  // variantes com a guarda (d)
  casos.G = BASE_CASO("G"); fs.cpSync(path.join(casos.F, "research/evidencias/brain", `C-${rito.N}`), path.join(casos.G, "research/evidencias/brain", `C-${rito.N}`), { recursive: true });
  casos.H = BASE_CASO("H");
  const ritoH = aplicarRito(casos.H, { semCampos: true });
  casos.I = BASE_CASO("I");
  casos.J = BASE_CASO("J");
  const ritoJ = aplicarRito(casos.J, { atoresIguais: true });
  // R: o candidato REAL (R2), contornando o rito de proposito; K1: legado_id inventado; K2: evento de criacao como conformidade
  casos.R = BASE_CASO("R");
  const ritoR = aplicarRito(casos.R, { rigorR2: true });
  casos.K1 = BASE_CASO("K1");
  aplicarRito(casos.K1, { legadoInventado: true });
  casos.K2 = BASE_CASO("K2");
  aplicarRito(casos.K2, { eventoCriacao: true });
  for (const k of ["G", "H", "I", "J", "R", "K1", "K2"]) aplicarDiff(casos[k], "guardas-superficie.diff.txt");

  // projetar.js e projetar-espinha.js sobre F, antes e depois do conserto de projetar.js
  say("## 2. Projecoes sobre o caso F (copia temporaria)");
  const pj0 = node(["research/ferramentas/projetar.js"], casos.F);
  say(`- projetar.js ORIGINAL (sha256 ${sha(fs.readFileSync(path.join(casos.F, "research/ferramentas/projetar.js"))).slice(0, 12)}): exit ${pj0.code}; ${pj0.out.split("\n").filter((l) => /TypeError|PROJECAO\]/.test(l)).join(" || ").slice(0, 300)}`);
  say(`  - arquivos escritos antes da falha (research/projecoes): ${fs.existsSync(path.join(casos.F, "research/projecoes")) ? fs.readdirSync(path.join(casos.F, "research/projecoes")).join(", ") : "nenhum"}`);
  const pjA = node(["research/ferramentas/projetar.js"], casos.A);
  say(`- projetar.js ORIGINAL sobre o controle A: exit ${pjA.code}; ${pjA.out.split("\n").filter((l) => /PROJECAO\] PASSOU/.test(l)).join(" || ")}`);
  const origem = fs.readFileSync(path.join(casos.F, "research/ferramentas/projetar.js"));
  aplicarDiff(casos.F, "projetar.diff.txt");
  const pj1 = node(["research/ferramentas/projetar.js"], casos.F);
  say(`- projetar.js COM o conserto de uma linha: exit ${pj1.code}; ${pj1.out.split("\n").filter((l) => /PROJECAO\] PASSOU/.test(l)).join(" || ")}`);
  const graph = JSON.parse(fs.readFileSync(path.join(casos.F, "research/projecoes/graph.json"), "utf8"));
  const cNovo = graph.claims.find((c) => c.id === `C-${rito.N}`);
  say(`  - claim C-${rito.N} em graph.json: ${JSON.stringify({ presente_em: cNovo && cNovo.presente_em, source: cNovo && cNovo.source, rigor: cNovo && cNovo.rigor, statement_type: cNovo && cNovo.statement_type })}; so_research: ${JSON.stringify(graph.reconciliacao.so_research)}`);
  fs.writeFileSync(path.join(casos.F, "research/ferramentas/projetar.js"), origem); // F volta a ser o estado do repositorio
  fs.rmSync(path.join(casos.F, "research/projecoes"), { recursive: true, force: true });
  const esp = node(["research/ferramentas/projetar-espinha.js"], casos.F);
  const espA = node(["research/ferramentas/projetar-espinha.js"], casos.A);
  say(`- projetar-espinha.js sobre F: ${esp.out.split("\n")[0]}; sobre o controle A: ${espA.out.split("\n")[0]} (diferenca = 0 mostra que o nativo, como C-020, nao entra; entra so dossie com linha em propriedade.md)`);
  fs.rmSync(path.join(casos.F, "research/projecoes"), { recursive: true, force: true });
  fs.rmSync(path.join(casos.A, "research/projecoes"), { recursive: true, force: true });
  say("");

  // propriedade.js isolado
  say("## 3. propriedade.js isolado (a conferencia que nao pode enfraquecer)");
  const propBase = fs.readFileSync(path.join(casos.F, "research/migracao/propriedade.md"), "utf8");
  const dossieF = path.join(casos.F, "research/evidencias/brain", `C-${rito.N}`, "evidencia.md");
  const variantes = {
    "E1 linha nativa com origem_legada e hash_legado VAZIOS (fase migrada)": `| C-${rito.N} | research | research/evidencias/brain/C-${rito.N}/evidencia.md | migrada |  |  | 2026-11-24T17:00:00-03:00 |`,
    "E2 linha AUTORREFERENTE (origem_legada = o proprio dossie, hash conferindo, fase migrada)": `| C-${rito.N} | research | research/evidencias/brain/C-${rito.N}/evidencia.md | migrada | research/evidencias/brain/C-${rito.N}/evidencia.md | ${sha(fs.readFileSync(dossieF))} | 2026-11-24T17:00:00-03:00 |`,
    "E3 linha com origem FINGIDA no REGISTRY (C-N que o REGISTRY nao contem, fase preparada)": `| C-${rito.N} | obsidian | research/evidencias/brain/C-${rito.N}/evidencia.md | preparada | fontes-legadas/brain/REGISTRY.md | ${regHash} | 2026-11-24T17:00:00-03:00 |`,
  };
  const ctlProp = node(["research/ferramentas/propriedade.js", "research/migracao/propriedade.md", "."], casos.F);
  say(`- controle (propriedade.md do repositorio, sem linha nova): ${ctlProp.out.replace(/\s+/g, " ").slice(0, 120)}`);
  let nlp = propBase.includes("\r\n") ? "\r\n" : "\n";
  for (const [rot, linha] of Object.entries(variantes)) {
    const arq = path.join(SCRATCH, `prop-${rot.slice(0, 2)}.md`);
    fs.writeFileSync(arq, propBase.replace(nlp + nlp + "## Regras da tabela", () => `${nlp}${linha}${nlp}${nlp}## Regras da tabela`));
    const r = node(["research/ferramentas/propriedade.js", arq, "."], casos.F);
    say(`- ${rot}: exit ${r.code}; ${r.out.replace(/\s+/g, " ").replace(/C:\\\\[^ ]*prop-E\d\.md/g, "<arquivo>").slice(0, 260)}`);
  }
  say("");

  // validar.js (lento, ~4-5 min por caso) e guardas-superficie.js (rapido)
  say("## 4. validar.js e guardas-superficie.js por caso");
  const grandes = ["A", "C", "D", "F"];
  const resultados = {};
  await Promise.all(grandes.map(async (k) => { resultados[k] = await rodar(k, ["research/ferramentas/validar.js"], casos[k]); }));
  for (const k of ["A", "C", "D", "F", "G", "H", "I", "J", "R", "K1", "K2"]) {
    const g = await rodar(k, ["research/ferramentas/guardas-superficie.js"], casos[k]);
    const v = resultados[k];
    say(`### caso ${k}`);
    if (v) { say("validar.js:"); say("```"); say(`exit ${v.code}\n${v.out.trim()}`); say("```"); }
    say("guardas-superficie.js:"); say("```"); say(`exit ${g.code}\n${g.out.trim()}`); say("```");
  }
  // saidas do rito (dossie e historico) para a outbox
  fs.writeFileSync(path.join(OUT, `ensaio-dossie-C-${rito.N}.evidencia.txt`), rito.texto, "utf8");
  fs.copyFileSync(path.join(casos.F, "research/evidencias/brain", `C-${rito.N}`, "evidencia.log.md"), path.join(OUT, `ensaio-dossie-C-${rito.N}.evidencia.log.txt`));
  fs.writeFileSync(path.join(OUT, "ensaio-diff-rascunho-para-dossie.txt"), bash(`diff -u '${RASCUNHO.replace(/\\/g, "/")}' '${path.join(casos.F, "research/evidencias/brain", `C-${rito.N}`, "evidencia.md").replace(/\\/g, "/")}'`, SCRATCH) + "\n", "utf8");
  fs.writeFileSync(path.join(OUT, "ensaio-portao.saida.txt"), linhas.join("\n") + "\n", "utf8");
  console.log("\nSaidas gravadas em", OUT);
})();
}

module.exports = { principal };
if (require.main === module) principal();
