// research-meta
// id: research.ferramentas.gerar-historicos-artigos-t242
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
"use strict";

// Gera o TEXTO dos tres historicos retroativos que OP-909 item 2 pede (`<arquivo>.log.md` dos tres
// .tex com nota datada de T-228, T-233 e T-234). Nao se instala: o integrador copia a saida
// (`outbox/tabelas/historico-*.txt`) para o caminho `.log.md` indicado em resultado.md secao 1.
// A guarda de `artigos/` (guardas-superficie.js) so passa na arvore real depois desses tres arquivos.
//
// Entrada 1 (`criacao`) registra o estado ANTERIOR a regra: digest = sha256 de 12 hex dos bytes
// que `git show <commit>:<caminho>` devolve para o commit de importacao (cb2f8206…, 2026-08-26), que
// e o unico commit anterior as notas (`git log --format=%H -- <caminho>` lista dois commits por
// arquivo). Entrada 2 (`extensao`) = digest dos bytes atuais. Os dois sao lidos, nao digitados:
// o gerador recomputa o primeiro por `execFileSync("git", [...])` e aborta se divergir do esperado.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const COMMIT_ANTERIOR = "cb2f82060e794ec735f372e94cffe5ae7eb31674";
const ALVOS = [
  { arquivo: "artigos/05_riemann_geometric_constraint/en/main.tex", saida: "historico-05-en-main.tex.log.md.txt",
    previo: "116620ceecbb24d8c561242d04aa7a2474b0b12b58ccd0208cada520cf11850b", data: "2026-10-09", nota: "T-228 / OP-878", tarefa: "T-228" },
  { arquivo: "artigos/05_riemann_geometric_constraint/pt/main.tex", saida: "historico-05-pt-main.tex.log.md.txt",
    previo: "baab643046ea472ca06c5b8257734540de1740d5ceb19f2c515073f1cefe247e", data: "2026-10-11", nota: "T-234 / OP-892", tarefa: "T-234" },
  { arquivo: "artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex", saida: "historico-09-preprint_paley_clique_ramsey.tex.log.md.txt",
    previo: "6cfc4a11ccebb5f5fcc0f126e6e320198b0769bbf3e00d59dc7976f3eae9e828", data: "2026-10-11", nota: "T-233 / OP-894 (duas notas datadas)", tarefa: "T-233" },
];

const sha = (b) => crypto.createHash("sha256").update(b).digest("hex");

function gerar(root, alvo) {
  const previo = sha(execFileSync("git", ["show", `${COMMIT_ANTERIOR}:${alvo.arquivo}`], { cwd: root, maxBuffer: 1 << 26 }));
  if (previo !== alvo.previo) throw new Error(`${alvo.arquivo}: sha256 do blob anterior (${previo}) difere do esperado (${alvo.previo})`);
  const atual = sha(fs.readFileSync(path.join(root, ...alvo.arquivo.split("/"))));
  const d = "2026-10-12";
  const id = `artigos.historico.${alvo.arquivo.replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase()}`;
  return [
    "---", `id: ${id}`, "tipo_documento: operacao.historico_arquivo", "estado_documental: ativo", "autoria: Guilherme Farias Lima",
    `alvo: ${alvo.arquivo}`, `criado_em: ${d}`, `atualizado_em: ${d}`, "---", "",
    `# Historico - ${path.basename(alvo.arquivo)}`, "",
    "Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`; companheiro exigido por `research/governanca/FONTES-E-ESCRITA.md` secao 7 item 5.", "",
    "## Entradas", "",
    "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |",
    "|--:|------|-------|--------|--------------|--------|---------------|",
    `| 1 | ${d} | revisor-integrador | T-242 / OP-909 | criacao | historico retroativo da nota datada ja aplicada por ${alvo.tarefa}: o arquivo e anterior a regra da secao 7 e o digest e o do estado ANTES da nota (sha256 completo ${alvo.previo}, bytes de git show ${COMMIT_ANTERIOR}:${alvo.arquivo}); retirar da copia atual os blocos entre as linhas-marcador de nota datada (e a linha em branco que o integrador acrescentou depois de cada bloco, no preprint 09) reproduz esse blob byte a byte, conferido por script em T-242 | ${alvo.previo.slice(0, 12)} |`,
    `| 2 | ${d} | revisor-integrador | ${alvo.nota} (nota); T-242 / OP-909 (registro) | extensao | nota(s) datada(s) visivel(is), datada(s) de ${alvo.data}, acrescentada(s) sob a secao 7 de FONTES-E-ESCRITA.md sem alterar o texto anotado; o .pdf versionado ao lado do .tex continua defasado ate o dono recompilar; a entrada foi gravada em 2026-10-12 porque ${alvo.tarefa} aplicou a nota sem criar este historico (OP-909 item 2) | ${atual.slice(0, 12)} |`,
    "",
  ].join("\n");
}

function main(root = path.resolve(__dirname, "..", "..", "..", "..", ".."), saidaDir = path.resolve(__dirname, "..", "tabelas")) {
  fs.mkdirSync(saidaDir, { recursive: true });
  for (const alvo of ALVOS) {
    const texto = gerar(root, alvo);
    fs.writeFileSync(path.join(saidaDir, alvo.saida), texto, "utf8");
    console.log(`${alvo.saida} sha256(LF)=${sha(Buffer.from(texto, "utf8"))}`);
  }
}

if (require.main === module) main(process.argv[2] ? path.resolve(process.argv[2]) : undefined);

module.exports = { ALVOS, COMMIT_ANTERIOR, gerar, main };
