// research-meta
// id: research.tarefas.t243.demonstrar-truncamento
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-12
// atualizado_em: 2026-10-12
"use strict";

// Reproduz a causa de OP-901 numa arvore dada (copia fora do repositorio): (1) mostra que
// `String.replace` com texto contendo `$` + crase duplica o inicio do arquivo, inclusive um segundo
// `## Instrucoes`; (2) monta esse manifesto com a ferramenta da arvore e diz o que sai em
// `bundle/instrucoes.md` (ou o erro). Texto-alvo e do tipo do que T-234 colou.
// uso: node demonstrar-truncamento.js <arvore>
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const FINAL = "FIM-DO-BRIEFING-QUE-NAO-PODE-SE-PERDER";

function demonstrar(arvore) {
  const raiz = fs.mkdtempSync(path.join(os.tmpdir(), "t243-demo-"));
  {
    const { mountContext } = require(path.join(arvore, "research", "ferramentas", "montar-contexto.js"));
    const { createTask } = require(path.join(arvore, "research", "ferramentas", "tarefas.js"));
    const crypto = require("node:crypto");
    const tarefas = path.join(raiz, "tarefas");
    return createTask(tarefas, { morte: "criterio de teste: a asercao seguinte nao se sustenta", id: "T-007", title: "Demo", objective: "Demo.", role: "agente-cientifico", instructions: "Siga o bundle." }).then(() => {
      const papeis = path.join(raiz, "research", "governanca", "papeis");
      fs.mkdirSync(papeis, { recursive: true });
      fs.writeFileSync(path.join(papeis, "agente-cientifico.md"), "---\nid: research.papel.agente-cientifico.fixture\ntipo_documento: governanca.papel\nestado_documental: ativo\nautoria: Guilherme Farias Lima\n---\n\n# Papel\n\nx\n");
      const taskDir = path.join(tarefas, "T-007");
      const hash = crypto.createHash("sha256").update(fs.readFileSync(path.join(taskDir, "tarefa.md"))).digest("hex");
      const limpo = ["---", "id: montagem:T-007", "tipo_documento: operacao.manifesto_contexto", "estado_documental: em_revisao", "autoria: Guilherme Farias Lima", "tarefa_id: T-007", "papel: agente-cientifico", `tarefa_sha256: ${hash}`, "outbox: [resultado.md]", "---", "", "# Montagem", "", "## Instrucoes", "", "MARCADOR", "", "## Arquivos", "", "| entidade | caminho | sha256 | finalidade |", "|---|---|---|---|", "", "## Exclusoes", "", "| caminho | motivo |", "|---|---|", "", "## Referencias nao resolvidas", "", "| referencia | motivo |", "|---|---|", ""].join("\n");
      const texto = `en/main.tex titula \`Conditional on $C_k = O(k)$\` e depois ${FINAL}`;
      const corrompido = limpo.replace("MARCADOR", texto); // a linha que causou T-234: replace com '$' + crase no texto
      const ocorrencias = (corrompido.match(/^## Instrucoes$/gm) || []).length;
      const manifesto = path.join(raiz, "montagem.md");
      fs.writeFileSync(manifesto, corrompido);
      const propriedade = path.join(raiz, "propriedade.md");
      fs.writeFileSync(propriedade, ["# Propriedade", "", "| Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em |", "|---|---|---|---|---|---|---|", ""].join("\n"));
      const saida = { arvore, secoes_instrucoes_apos_replace: ocorrencias };
      try {
        mountContext({ taskDir, projectRoot: raiz, manifestPath: manifesto, ownershipPath: propriedade });
        const instrucoes = fs.readFileSync(path.join(taskDir, "bundle", "instrucoes.md"), "utf8");
        saida.desfecho = "montou";
        saida.instrucoes_md_contem_o_final_do_briefing = instrucoes.includes(FINAL);
        saida.instrucoes_md_termina_em = JSON.stringify(instrucoes.split("# Instrucoes")[1].trim().slice(0, 70));
      } catch (error) {
        saida.desfecho = `recusou: ${error.code}`;
        saida.mensagem = String(error.message).slice(0, 120);
      }
      return saida;
    }).finally(() => fs.rmSync(raiz, { recursive: true, force: true }));
  }
}

if (require.main === module) {
  const arvore = process.argv[2];
  if (!arvore) { console.error("uso: demonstrar-truncamento.js <arvore>"); process.exitCode = 2; }
  else demonstrar(path.resolve(arvore)).then((saida) => console.log(JSON.stringify(saida, null, 1)));
}

module.exports = { demonstrar };
