// research-meta
// id: research.revisoes.rc-t-141-r2.conferencia
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-09-03
// atualizado_em: 2026-09-03
//
// RC-T-141-r2 — confere, por medicao, os numeros que ESTE parecer publica.
//
// Existe pelo motivo que o proprio parecer cobra da entrega: numero publicado tem de ter
// programa que o produza, e o programa tem de rodar. Publicar isto como `node -e` colado na
// prosa repetiria o defeito que a reentrega de T-141 ja documentou (uma continuacao de linha
// chegou ao node com a barra invertida dentro do JS).
//
// Le SOMENTE o inventario congelado em research/tarefas/T-141/fontes/. Nao roda git, nao
// escreve nada.
//
// As contagens de inventario (retratacao-* e achado1-*) usam `lerInventarioIndependente()`
// abaixo, escrito do zero para este parecer: percorre o formato agrupado, concatena diretorio
// com basename e descarta a aspa de abertura E a de fechamento. Ele NAO chama o parser da
// entrega, para que a conferencia seja independente e nao consistencia interna. O medidor da
// entrega e importado so nas duas conferencias que precisam da lista de tokens CITADOS
// (achado1-nao-citado e achado2-desambigua), que e objeto da entrega e nao do parecer.
//
// Uso: node research/revisoes/RC-T-141-r2-conferencia.js [--json]
// exit=0 se TODAS as conferencias passarem; exit=1 se qualquer uma falhar.

const path = require("path");

const RAIZ = path.resolve(__dirname, "..", "..");
const INV_PAI = path.join(RAIZ, "research/tarefas/T-141/fontes/arvore-329f324e-pai.txt");
const MEDIDOR = path.join(RAIZ, "research/tarefas/T-141/outbox/codigo/medir-artefatos-citados.js");

const ASPA = String.fromCharCode(34);
const EXT_CODIGO = ["py", "js", "cpp", "c", "cu", "sh", "h"];
const extensaoDe = (c) => c.slice(c.lastIndexOf(".") + 1);

// Parser proprio deste parecer, sem nenhuma linha da entrega. Formato do inventario, declarado
// na secao `## Formato` do proprio arquivo: uma linha `caminho/do/diretorio/` seguida das linhas
// de arquivo indentadas com TAB; o caminho completo e a concatenacao das duas. O `git` entrega
// entre aspas o caminho com caractere nao-ASCII, e a aspa de fechamento vem colada no basename.
function lerInventarioIndependente(arquivo) {
  const linhas = require("fs").readFileSync(arquivo, "utf8").replace(/\r\n/g, "\n").split("\n");
  const inicio = linhas.findIndex((l) => l.trim() === "## Inventario");
  if (inicio < 0) throw new Error("secao '## Inventario' nao encontrada em " + arquivo);
  const caminhos = [];
  let dir = null;
  for (let i = inicio + 1; i < linhas.length; i++) {
    const l = linhas[i];
    if (l === "") continue;
    if (l.startsWith("\t")) caminhos.push(dir + l.slice(1));
    else dir = l;
  }
  return caminhos;
}

const semAspas = (c) => c.split(ASPA).join("");

function conferir() {
  const medidor = require(MEDIDOR);
  const checks = [];
  const add = (id, o_que, esperado, obtido) =>
    checks.push({ id, o_que, esperado, obtido, ok: JSON.stringify(esperado) === JSON.stringify(obtido) });

  const caminhos = lerInventarioIndependente(INV_PAI);
  // A aspa de ABERTURA fica no inicio da linha de diretorio, entao o caminho cru comeca com
  // ela; por isso o filtro de `legacy/` roda sobre o caminho ja limpo, e e assim que os 2
  // caminhos acentuados aparecem — que e exatamente o que a tabela `Contagens` da fonte perde.
  const sobLegacy = caminhos.filter((c) => semAspas(c).startsWith("legacy/"));
  const contaCodigo = (lista) => lista.filter((c) => EXT_CODIGO.includes(extensaoDe(c))).length;
  const semAspa = sobLegacy.map(semAspas);

  // ---- retratacao do achado 2 de RC-T-141: o inventario entrega 3695 sob legacy/, nao 3693.
  add("retratacao-total", "caminhos no inventario do pai", 4884, caminhos.length);
  add("retratacao-legacy", "caminhos sob legacy/ (a tabela Contagens da fonte diz 3693)", 3695, sobLegacy.length);

  // ---- achado 1: a aspa de fechamento derruba 2 .cpp do 1.582 publicado na secao 3.
  add("achado1-como-a-entrega-conta", "codigo sob legacy/ com a aspa preservada (a entrega publica 1.582)",
    1582, contaCodigo(sobLegacy));
  add("achado1-com-a-aspa-removida", "codigo sob legacy/ com a aspa de fechamento removida",
    1584, contaCodigo(semAspa));

  const saida = medidor.medir();

  // ---- achado 1, controle: nenhum dos 2 caminhos afetados e citado por claim.
  add("achado1-nao-citado", "tokens citados que casam com 'autocorrela'", 0,
    saida.artefatos.filter((a) => /autocorrela/i.test(a.token)).length);

  // ---- achado 2: o token longo de C-020 resolve para 1 caminho, e esse caminho e um dos 2
  // candidatos do basename de C-011 — que a propria entrega funde como o mesmo arquivo.
  const curto = saida.artefatos.find((a) => a.token === "np_cm_transition.cpp");
  const longo = saida.artefatos.find((a) => a.token.endsWith("codigo/np_cm_transition.cpp") && a.token !== "np_cm_transition.cpp");
  const contido = Boolean(longo && longo.pai && longo.pai.em.length === 1 && curto && curto.pai.em.includes(longo.pai.em[0]));
  add("achado2-desambigua", "o caminho unico do token longo (C-020) esta entre os 2 candidatos do basename (C-011)",
    true, contido);

  return { checks, falhas: checks.filter((c) => !c.ok).length };
}

function main(argv = process.argv.slice(2)) {
  const r = conferir();
  if (argv.includes("--json")) {
    process.stdout.write(JSON.stringify(r, null, 2) + "\n");
  } else {
    for (const c of r.checks) {
      console.log(
        (c.ok ? "OK      " : "FALHOU  ") + c.id.padEnd(30) + c.o_que +
        "\n           esperado=" + JSON.stringify(c.esperado) + "  obtido=" + JSON.stringify(c.obtido)
      );
    }
    console.log("\n" + (r.checks.length - r.falhas) + " de " + r.checks.length + " conferencias passaram.");
  }
  if (r.falhas > 0) process.exitCode = 1;
  return r;
}

if (require.main === module) main();

module.exports = { conferir, main };
