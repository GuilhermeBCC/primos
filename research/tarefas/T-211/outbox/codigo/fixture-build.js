#!/usr/bin/env node
// research-meta
// id: T-211-codigo-fixture-build
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-02
// atualizado_em: 2026-10-02
"use strict";

// T-211, passo (4) do contrato: fixture descartavel FORA do repositorio.
//
// Monta uma raiz minima a partir das copias congeladas em bundle/arquivos/ desta tarefa, poe
// nela uma copia desta tarefa marcada `concluida` (so na copia) com o arquivo recuperado na
// outbox, cria uma tarefa consumidora e roda `montar-contexto.js plan` e `build` com
// `--project-root` na fixture. Tres cenarios: POSITIVO (produtora concluida) e dois controles
// negativos (N1: produtora em `executando` sem origem_estado; N2: linha citando a copia sob
// bundle/arquivos/legacy/ de outra tarefa).
//
// Uso: node fixture-build.js <diretorio-fora-do-repositorio>
// Nao escreve nada dentro do repositorio; recusa diretorio dentro dele ou ja existente.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const RAIZ = path.resolve(__dirname, "..", "..", "..", "..", "..");
const PASTA = path.resolve(__dirname, "..", "..");
const TAREFA = path.basename(PASTA);
const FERRAMENTA = path.join(RAIZ, "research", "ferramentas", "montar-contexto.js");
const FERRAMENTA_CONGELADA = path.join(PASTA, "bundle", "arquivos", "research", "ferramentas", "montar-contexto.js");
const SHA256_ESPERADO = "bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a";
const REL_ARTEFATO = `research/tarefas/${TAREFA}/outbox/codigo-recuperado/m2_ec_logdetrend.cpp`;
const REL_TESTEMUNHA = "research/tarefas/T-087/bundle/arquivos/legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp";
const CONSUMIDORA = "T-900";

function sha256(buffer) { return crypto.createHash("sha256").update(buffer).digest("hex"); }
function dentro(pai, filho) { const r = path.relative(pai, filho); return r === "" || (!r.startsWith("..") && !path.isAbsolute(r)); }

function copiarArvore(origem, destino) {
  let arquivos = 0;
  for (const item of fs.readdirSync(origem, { withFileTypes: true })) {
    const de = path.join(origem, item.name), para = path.join(destino, item.name);
    if (item.isDirectory()) { fs.mkdirSync(para, { recursive: true }); arquivos += copiarArvore(de, para); }
    else if (item.isFile()) { fs.writeFileSync(para, fs.readFileSync(de)); arquivos += 1; }
  }
  return arquivos;
}

// Manifesto de propriedade minimo: cabecalho e texto do manifesto congelado, SEM linhas de
// entidade. O real tem centenas de linhas cujas origens e destinos nao existem na fixture e
// `validateOwnership` os conferiria no disco. Diferenca declarada no resultado.
function propriedadeMinima(textoCongelado) {
  const linhas = textoCongelado.split("\n");
  const inicio = linhas.findIndex((l) => /^\| Entidade \|/.test(l));
  if (inicio < 0) throw new Error("cabecalho da tabela de propriedade nao encontrado no manifesto congelado");
  const mantidas = linhas.filter((l, i) => i <= inicio + 1 || !/^\| /.test(l));
  return { texto: mantidas.join("\n"), linhasRemovidas: linhas.length - mantidas.length };
}

function tarefaConsumidora() {
  return [
    "---", `id: ${CONSUMIDORA}`, "tipo_documento: operacao.tarefa", "estado_documental: ativo", "autoria: Guilherme Farias Lima",
    `tarefa_id: ${CONSUMIDORA}`, "estado_operacional: montando_contexto", "papel: agente-cientifico", "classe: plataforma", "prioridade: 5",
    "criterio_de_morte: fixture de T-211; nao e tarefa real", "criado_em: 2026-10-02T00:00:00.000Z", "atualizado_em: 2026-10-02T00:00:00.000Z", "---", "",
    `# ${CONSUMIDORA} — consumidora sintetica da fixture de T-211`, "", "## Objetivo", "",
    "Tarefa sintetica: existe somente para que um manifesto cite o artefato da outbox da produtora.", "", "## Instrucoes", "",
    `Ler ${REL_ARTEFATO} a partir do bundle.`, "",
  ].join("\n");
}

function rodar(args, cwd) {
  const r = spawnSync(process.execPath, [FERRAMENTA, ...args], { cwd, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  let json = null; try { json = JSON.parse(r.stdout); } catch { /* saida nao-JSON fica em stdout */ }
  return { comando: `node research/ferramentas/montar-contexto.js ${args.join(" ")}`, exit: r.status, stderr: r.stderr.trim(), json, stdout_nao_json: json ? "" : r.stdout.trim() };
}

function resumoBuild(json) {
  if (!json) return null;
  const fonte = (json.sources || []).find((s) => s.path === REL_ARTEFATO || s.path === REL_TESTEMUNHA) || null;
  return { bundleId: json.bundleId, totalBytes: json.totalBytes, fontes: (json.sources || []).length, unresolvedReferences: json.unresolvedReferences, fonte_do_cpp: fonte && { entity: fonte.entity, path: fonte.path, origin: fonte.origin, producerState: fonte.producerState, sha256: fonte.sha256, bytes: fonte.bytes, rawBytes: fonte.rawBytes, encoding: fonte.encoding } };
}

function cenario(base, nome, { estadoProdutora, linha }) {
  const raiz = path.join(base, nome);
  fs.mkdirSync(raiz, { recursive: true });
  const copiados = copiarArvore(path.join(PASTA, "bundle", "arquivos"), raiz);

  const propriedade = propriedadeMinima(fs.readFileSync(path.join(raiz, "research", "migracao", "propriedade.md"), "utf8"));
  const propriedadePath = path.join(raiz, "propriedade-minima.md");
  fs.writeFileSync(propriedadePath, propriedade.texto);

  // Copia desta tarefa: o tarefa.md congelado no bundle, com o estado trocado SO na copia.
  const produtora = path.join(raiz, "research", "tarefas", TAREFA);
  fs.mkdirSync(path.join(produtora, "outbox", "codigo-recuperado"), { recursive: true });
  const tarefaCongelada = fs.readFileSync(path.join(PASTA, "bundle", "tarefa.md"), "utf8");
  if (!/^estado_operacional: .+$/m.test(tarefaCongelada)) throw new Error("estado_operacional ausente da tarefa congelada");
  fs.writeFileSync(path.join(produtora, "tarefa.md"), tarefaCongelada.replace(/^estado_operacional: .+$/m, `estado_operacional: ${estadoProdutora}`));
  const bytes = fs.readFileSync(path.join(PASTA, "outbox", "codigo-recuperado", "m2_ec_logdetrend.cpp"));
  fs.writeFileSync(path.join(produtora, "outbox", "codigo-recuperado", "m2_ec_logdetrend.cpp"), bytes);
  // Copia "testemunha" para o controle N2: mesmos bytes, sob bundle/arquivos/legacy/ de outra tarefa.
  const testemunha = path.join(raiz, ...REL_TESTEMUNHA.split("/"));
  fs.mkdirSync(path.dirname(testemunha), { recursive: true });
  fs.writeFileSync(testemunha, bytes);

  const consumidora = path.join(raiz, "research", "tarefas", CONSUMIDORA);
  fs.mkdirSync(consumidora, { recursive: true });
  fs.writeFileSync(path.join(consumidora, "tarefa.md"), tarefaConsumidora());

  const comuns = ["--task-dir", consumidora, "--project-root", raiz, "--ownership", propriedadePath];
  const plan = rodar(["plan", ...comuns, "--outbox", "resultado.md"], raiz);
  const saida = { cenario: nome, raiz, estado_da_produtora_na_copia: estadoProdutora, arquivos_copiados_do_bundle: copiados, linhas_de_propriedade_removidas: propriedade.linhasRemovidas, linha_acrescentada: linha, plan: { comando: plan.comando, exit: plan.exit, stderr: plan.stderr, files: plan.json?.files, unresolvedReferences: plan.json?.unresolvedReferences, exclusions: plan.json?.exclusions } };
  if (plan.exit !== 0) return saida;

  const manifesto = path.join(consumidora, "manifesto-montagem.md");
  const texto = fs.readFileSync(manifesto, "utf8");
  const marca = "\n## Exclusoes";
  if (texto.split(marca).length !== 2) throw new Error("secao Exclusoes nao encontrada uma unica vez no plano");
  fs.writeFileSync(manifesto, texto.replace(marca, `${linha}\n${marca}`).replace(/\n\n(\| artefato:)/, "\n$1"));

  const build = rodar(["build", "--task-dir", consumidora, "--manifest", manifesto, "--project-root", raiz, "--ownership", propriedadePath], raiz);
  saida.build = { comando: build.comando, exit: build.exit, stderr: build.stderr, resumo: resumoBuild(build.json), stdout_nao_json: build.stdout_nao_json };
  const relCongelado = linha.split("|")[2].trim();
  const congelado = path.join(consumidora, "bundle", "arquivos", ...relCongelado.split("/"));
  saida.arquivo_congelado = fs.existsSync(congelado)
    ? { caminho: path.relative(raiz, congelado).split(path.sep).join("/"), bytes: fs.statSync(congelado).size, sha256: sha256(fs.readFileSync(congelado)), igual_ao_criterio: sha256(fs.readFileSync(congelado)) === SHA256_ESPERADO }
    : { caminho: path.relative(raiz, congelado).split(path.sep).join("/"), existe: false };
  const prova = path.join(consumidora, "bundle", "prova-contexto.md");
  if (fs.existsSync(prova)) saida.prova_contexto_linhas_com_o_arquivo = fs.readFileSync(prova, "utf8").split("\n").filter((l) => l.includes("m2_ec_logdetrend.cpp"));
  return saida;
}

function montarFixture(base) {
  const alvo = path.resolve(base || "");
  if (!base) throw new Error("uso: node fixture-build.js <diretorio-fora-do-repositorio>");
  if (dentro(RAIZ, alvo)) throw new Error(`fixture dentro do repositorio recusada: ${alvo}`);
  if (fs.existsSync(alvo)) throw new Error(`diretorio de fixture ja existe: ${alvo}`);
  fs.mkdirSync(alvo, { recursive: true });

  const vivo = sha256(fs.readFileSync(FERRAMENTA)), congelado = sha256(fs.readFileSync(FERRAMENTA_CONGELADA));
  const artefato = fs.readFileSync(path.join(PASTA, "outbox", "codigo-recuperado", "m2_ec_logdetrend.cpp"));
  const linhaOutbox = (estado) => `| artefato:${TAREFA}:m2_ec_logdetrend.cpp | ${REL_ARTEFATO} | ${sha256(artefato)} | programa recuperado do git por ${TAREFA} | ${estado} |`;
  const saida = {
    tarefa: TAREFA, quando_utc: new Date().toISOString(), node: process.version, base: alvo, fora_do_repositorio: !dentro(RAIZ, alvo),
    ferramenta: { caminho: "research/ferramentas/montar-contexto.js", sha256_vivo: vivo, sha256_congelado_no_bundle: congelado, iguais: vivo === congelado },
    artefato_de_entrada: { caminho: REL_ARTEFATO, bytes: artefato.length, sha256: sha256(artefato) },
    cenarios: [
      cenario(alvo, "positivo-concluida", { estadoProdutora: "concluida", linha: linhaOutbox("") }),
      cenario(alvo, "N1-executando-sem-origem-estado", { estadoProdutora: "executando", linha: linhaOutbox("") }),
      cenario(alvo, "N2-copia-sob-bundle-de-outra-tarefa", { estadoProdutora: "concluida", linha: `| artefato:T-087:m2_ec_logdetrend.cpp | ${REL_TESTEMUNHA} | ${sha256(artefato)} | copia congelada em bundle alheio |  |` }),
    ],
  };
  const [pos, n1, n2] = saida.cenarios;
  const congelou = (c) => Boolean(c.build?.resumo?.fonte_do_cpp) && c.arquivo_congelado?.igual_ao_criterio === true;
  saida.veredito = {
    criterio_3: pos.build?.exit === 0 && congelou(pos) && (pos.build.resumo.unresolvedReferences || []).length === 0 ? "nao disparou: build congelou o arquivo com o sha256 do criterio e unresolvedReferences []" : "DISPAROU ou fixture nao montou: ver cenario positivo",
    controle_N1: congelou(n1) ? "FALHOU: produtora viva sem origem_estado foi congelada" : "recusou, como pre-registrado",
    controle_N2: congelou(n2) ? "FALHOU: copia sob bundle alheio foi congelada" : "recusou, como pre-registrado",
  };
  return saida;
}

module.exports = { CONSUMIDORA, FERRAMENTA, REL_ARTEFATO, REL_TESTEMUNHA, SHA256_ESPERADO, cenario, montarFixture, propriedadeMinima, sha256, tarefaConsumidora };

if (require.main === module) {
  try {
    const saida = montarFixture(process.argv[2]);
    process.stdout.write(`${JSON.stringify(saida, null, 2)}\n`);
    if (Object.values(saida.veredito).some((v) => /^(DISPAROU|FALHOU)/.test(v))) process.exitCode = 1;
  } catch (error) { process.stderr.write(`[ERRO] ${error.message}\n`); process.exitCode = 2; }
}
