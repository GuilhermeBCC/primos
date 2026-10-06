#!/usr/bin/env node
// research-meta
// id: research.tarefas.T-153.outbox.criterio-de-morte
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-06
// atualizado_em: 2026-10-06
"use strict";

// T-153 — fontes por comando dos numeros do anexo de PROP-T-150 e aplicacao do criterio de
// morte (varredura de `Perron` na secao 5 de paper_spectralsquarefree.tex SOB a clausula
// proposta para AGENTS.md 2.10).
//
// Le SOMENTE o bundle congelado de T-153 (bundle:37898554). O .tex nao esta em
// bundle/arquivos: seus bytes vem do ANEXO A de research/tarefas/T-150/bundle/instrucoes.md
// (copia congelada), recuperados pela transformacao declarada naquele anexo e conferidos
// contra o sha256 pinado ANTES de qualquer medicao.
//
// Uso:
//   node criterio-de-morte.js --bundle <pasta bundle de T-153> --trabalho <pasta temporaria>
//
// `--trabalho` recebe a materializacao do .tex (inteiro e so a secao 5), porque
// busca-literal.js so varre arquivos sob uma raiz de projeto. Nada e escrito fora dela.
// A saida (JSON) vai para stdout.

const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const { spawnSync } = require("node:child_process");

const SHA_TEX = "625d154837c4150fec47a9918c1a983fb3bb561cfd144123ab450141fc31d8d0";
const BYTES_TEX = 34621;

const sha = (buf) => crypto.createHash("sha256").update(buf).digest("hex");
const ler = (p) => fs.readFileSync(p, "utf8");

// Transformacao declarada no proprio anexo: tira "> " (ou ">" sozinho) e junta com "\n".
function extrairAnexoA(instrucoes) {
  const linhas = instrucoes.split("\n");
  const ini = linhas.findIndex((l) => l.startsWith("#### ANEXO A"));
  const fim = linhas.findIndex((l, i) => i > ini && l.startsWith("#### ANEXO B"));
  if (ini < 0 || fim < 0) throw new Error("ANEXO A nao delimitado");
  const corpo = linhas.slice(ini + 1, fim).filter((l) => l.startsWith(">")).map((l) => (l === ">" ? "" : l.replace(/^> /, "")));
  return Buffer.from(corpo.join("\n"), "utf8");
}

// Secao 5 = do 5o `\section{` (sem estrela) ate a linha antes do 6o.
function secao(texto, n) {
  const linhas = texto.split("\n");
  const idx = linhas.map((l, i) => (/^\\section\{/.test(l) ? i : -1)).filter((i) => i >= 0);
  const ini = idx[n - 1], fim = idx[n] !== undefined ? idx[n] : linhas.length;
  return { inicio: ini + 1, fim, titulo: linhas[ini], texto: linhas.slice(ini, fim).join("\n") + "\n" };
}

// Os termos entre crases do paragrafo de T-120 que comeca em "Termos buscados um a um com `grep -icF`".
function termosT120(manifesto) {
  const linhas = manifesto.split("\n");
  const i = linhas.findIndex((l) => l.includes("Termos buscados um a um com `grep -icF`"));
  const bloco = [];
  for (let j = i; j < linhas.length && linhas[j].trim() !== ""; j += 1) bloco.push(linhas[j]);
  const lista = bloco.join("\n").split("**:")[1] || bloco.join("\n").split(":").slice(1).join(":");
  const termos = [...lista.matchAll(/`([^`]+)`/g)].map((m) => m[1]);
  return { linha: i + 1, texto_linha: linhas[i], termos };
}

function contarLiteral(texto, termo) { return texto.split(termo).length - 1; }

// O caminho velho, como OP-598 o registrou: grep -i -F sob pipe. Executado por bash -c, com o
// status de cada estagio lido por PIPESTATUS, e um controle positivo pelo MESMO caminho.
function caminhoVelho(arquivo, termo) {
  const f = arquivo.replace(/\\/g, "/");
  const cmd = `grep -n -i -F -e '${termo}' '${f}' | head -20; echo "PIPESTATUS=\${PIPESTATUS[*]}"`;
  const r = spawnSync("bash", ["-c", cmd], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  const out = r.stdout || "";
  const ps = (out.match(/PIPESTATUS=(.*)/) || [null, ""])[1].trim();
  const linhas = out.split("\n").filter((l) => l && !l.startsWith("PIPESTATUS="));
  return { comando: `grep -n -i -F -e '${termo}' <arquivo> | head -20`, linhas_devolvidas: linhas.length, status_shell: r.status, pipestatus: ps, stderr: (r.stderr || "").trim() };
}

function grepDireto(args, arquivo) {
  const r = spawnSync("grep", [...args, arquivo], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  return { argv: ["grep", ...args, "<arquivo>"], status: r.status, signal: r.signal, stdout: (r.stdout || "").trim(), stderr: (r.stderr || "").trim(), erro: r.error ? r.error.code : null };
}

function flags(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i += 1) if (argv[i].startsWith("--")) o[argv[i].slice(2)] = argv[i + 1];
  return o;
}

function medir({ bundle, trabalho }) {
  const arq = (rel) => path.join(bundle, "arquivos", rel);
  const saida = { bundle, desvios: [] };

  // --- 1. bytes do .tex, conferidos antes de qualquer medicao
  const instrT150 = ler(arq("research/tarefas/T-150/bundle/instrucoes.md"));
  const tex = extrairAnexoA(instrT150);
  saida.tex = { sha256: sha(tex), bytes: tex.length, confere: sha(tex) === SHA_TEX && tex.length === BYTES_TEX };
  if (!saida.tex.confere) throw new Error(`ANEXO A nao reproduz o pino: ${saida.tex.sha256} ${saida.tex.bytes} B`);
  const textoTex = tex.toString("utf8");
  const s5 = secao(textoTex, 5);
  saida.secao5 = { titulo: s5.titulo, linhas: `${s5.inicio}-${s5.fim}`, bytes: Buffer.byteLength(s5.texto), sha256: sha(Buffer.from(s5.texto)), ocorrencias_Perron_por_contagem_js: contarLiteral(s5.texto, "Perron"), ocorrencias_Perron_no_arquivo_inteiro: contarLiteral(textoTex, "Perron") };

  fs.mkdirSync(trabalho, { recursive: true });
  fs.writeFileSync(path.join(trabalho, "paper_spectralsquarefree.tex"), tex);
  fs.writeFileSync(path.join(trabalho, "secao5.tex"), s5.texto);

  // --- 2. numeros do anexo, contados sobre o bundle
  const manifestoT120 = ler(arq("research/tarefas/T-120/manifesto-montagem.md"));
  const t120 = termosT120(manifestoT120);
  const op598 = ler(arq("research/oportunidades/OP-598-grep-i-f-aborta-exit-134-neste-ambiente-e-sob-pipe-devolve-z.md"));
  const op599 = ler(arq("research/oportunidades/OP-599-instancia-medida-do-defeito-de-op-598-numa-entrega-viva-t-12.md"));
  const prop = ler(arq("research/tarefas/T-150/outbox/propostas.md"));
  const ferramenta = ler(arq("research/ferramentas/busca-literal.js"));
  const anexoIni = prop.indexOf("## Anexo — redacao proposta para `AGENTS.md` §2.10");
  const anexo = prop.slice(anexoIni);
  const fm = (t, campo) => (t.match(new RegExp(`^${campo}: (.*)$`, "m")) || [null, null])[1];
  saida.numeros_do_anexo = {
    anexo_linha_inicial: prop.slice(0, anexoIni).split("\n").length,
    t120_linha_do_grep_icF: t120.linha,
    t120_termos_contados: t120.termos.length,
    t120_termos: t120.termos,
    t120_linha_diz_ZERO: /ZERO ocorrencias/.test(t120.texto_linha + manifestoT120.split("\n")[t120.linha]),
    op599_titulo_diz_22: /publica 22 termos/.test(op599),
    grafias_no_anexo: ["-iF", "-Fi", "-icF"].map((g) => ({ grafia: g, no_anexo: contarLiteral(anexo, `\`${g}\``), na_ferramenta_cabecalho: contarLiteral(ferramenta.slice(0, 4000), `\`${g}\``) })),
    data_2026_09_04: { op598_criado_em: fm(op598, "criado_em"), op599_criado_em: fm(op599, "criado_em"), anexo_diz: contarLiteral(anexo, "2026-09-04") },
    op598_assinaturas_exit: { "134": contarLiteral(op598, "134"), "1536": contarLiteral(op598, "1536") },
  };

  // --- 2b. os 22 termos de T-120 recontados sem grep (linhas que contem o termo, sem caixa),
  // sobre as copias dos tres arquivos que ESTE bundle congelou. Nao sao as copias de T-120:
  // a comparacao de contagem de linhas abaixo e o unico elo, e e fraco.
  const tres = ["fontes-legadas/brain/REGISTRY.md", "fontes-legadas/brain/.research/STATE.md", "fontes-legadas/brain/.research/RETRACTIONS.md"];
  const corpos = tres.map((r) => { const t = ler(arq(r)); return { arquivo: r, linhas: t.split("\n").length - (t.endsWith("\n") ? 1 : 0), sha256: sha(fs.readFileSync(arq(r))), texto: t }; });
  const recontagem = t120.termos.map((termo) => ({ termo, linhas: corpos.reduce((s, c) => s + c.texto.split("\n").filter((l) => l.toLowerCase().includes(termo.toLowerCase())).length, 0) }));
  saida.recontagem_t120 = {
    arquivos: corpos.map(({ arquivo, linhas, sha256 }) => ({ arquivo, linhas, sha256 })),
    t120_declarou_linhas: "REGISTRY.md 285, STATE.md 70, RETRACTIONS.md 21 (manifesto-montagem.md secao 14)",
    termos_zero: recontagem.filter((r) => r.linhas === 0).length,
    termos_nao_zero: recontagem.filter((r) => r.linhas > 0),
  };

  // --- 3. caminho velho (o que OP-598 rodou), reproduzido nesta maquina sobre a secao 5
  const f5 = path.join(trabalho, "secao5.tex");
  saida.caminho_velho = {
    versao_grep: (spawnSync("grep", ["--version"], { encoding: "utf8" }).stdout || "").split("\n")[0],
    perron_sob_pipe: caminhoVelho(f5, "Perron"),
    controle_positivo_pelo_mesmo_caminho: caminhoVelho(f5, "FFT"),
    direto_iF: grepDireto(["-c", "-i", "-F", "Perron"], f5),
    direto_iE: grepDireto(["-c", "-i", "-E", "Perron"], f5),
    direto_F: grepDireto(["-c", "-F", "Perron"], f5),
  };

  // --- 4. caminho novo: a ferramenta do fluxo (copia congelada no bundle)
  const bl = require(arq("research/ferramentas/busca-literal.js"));
  saida.caminho_novo = {
    auditoria_do_comando_velho: bl.auditarGrep(["-n", "-i", "-F", "-e", "Perron", "secao5.tex"]),
    auditoria_icF: bl.auditarGrep(["-icF", "P25", "REGISTRY.md"]),
  };
  const tentar = (rotulo, args) => {
    try { const r = bl.buscar({ projectRoot: trabalho, ...args }); return { rotulo, motor: r.motor, motor_versao: r.motor_versao, motor_porque: r.motor_porque, arquivos_varridos: r.arquivos_varridos, arquivos_ilegiveis: r.arquivos_ilegiveis, linhas_divergentes: r.linhas_divergentes, total_hits: r.total_hits, hits: r.hits.map((h) => ({ arquivo: h.arquivo, linha: h.linha, termo: h.termo })), controle_positivo: r.controle_positivo, conclusao: r.conclusao }; }
    catch (e) { return { rotulo, erro: e.code || "ERRO", mensagem: e.message }; }
  };
  saida.caminho_novo.secao5_auto = tentar("Perron, secao 5, ignorar-caso, motor auto", { termos: ["Perron"], arquivos: ["secao5.tex"], ignorarCaso: true, motor: "auto" });
  saida.caminho_novo.secao5_node = tentar("Perron, secao 5, ignorar-caso, motor node", { termos: ["Perron"], arquivos: ["secao5.tex"], ignorarCaso: true, motor: "node" });
  saida.caminho_novo.inteiro_node = tentar("Perron, arquivo inteiro, ignorar-caso, motor node", { termos: ["Perron"], arquivos: ["paper_spectralsquarefree.tex"], ignorarCaso: true, motor: "node" });
  // Controle do atestado: termo ausente da secao 5, para ver o zero com controle explicito.
  saida.caminho_novo.ausente_com_controle = tentar("termo ausente na secao 5, controle 'Perron'", { termos: ["Selberg"], arquivos: ["secao5.tex"], ignorarCaso: true, motor: "node", controle: { termo: "Perron", arquivo: "secao5.tex" } });
  saida.caminho_novo.ausente_contagem_js = contarLiteral(s5.texto.toLowerCase(), "selberg");

  return saida;
}

function main(argv = process.argv.slice(2)) {
  const o = flags(argv);
  if (!o.bundle || !o.trabalho) { process.stderr.write("uso: criterio-de-morte.js --bundle <bundle de T-153> --trabalho <pasta temporaria>\n"); return 2; }
  process.stdout.write(JSON.stringify(medir({ bundle: path.resolve(o.bundle), trabalho: path.resolve(o.trabalho) }), null, 2) + "\n");
  return 0;
}

if (require.main === module) process.exitCode = main();

module.exports = { extrairAnexoA, secao, termosT120, caminhoVelho, grepDireto, medir, main };
