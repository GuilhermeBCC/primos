const fs = require("fs");
const path = require("path");
const {
  criarCarimboArquivo,
  formatarNumero,
  salvarJson,
  salvarTexto,
} = require("../../../../lib/pesquisa");

// Artigo 2.4 da constituicao: falha relativa >= 0.25 implica REFUTADO.
const MARGEM_REFUTACAO_RELATIVA = 0.25;

function extrairCriterios(markdown) {
  const marcador = "```json criterios";
  const inicio = markdown.indexOf(marcador);
  if (inicio === -1) {
    throw new Error("Bloco '```json criterios' nao encontrado na proposta.");
  }

  const aposAbertura = markdown.indexOf("\n", inicio) + 1;
  const fim = markdown.indexOf("```", aposAbertura);
  if (fim === -1) {
    throw new Error("Bloco de criterios sem fechamento.");
  }

  return JSON.parse(markdown.slice(aposAbertura, fim));
}

function avaliarRegra(regra, metricas) {
  const bruto = metricas[regra.metrica];
  if (typeof bruto !== "number" || Number.isNaN(bruto)) {
    throw new Error(`Metrica '${regra.metrica}' ausente ou invalida nas metricas.`);
  }

  let alvo;
  if (typeof regra.valor === "number") {
    alvo = regra.valor;
  } else if (regra.referencia) {
    const referencia = metricas[regra.referencia];
    if (typeof referencia !== "number" || Number.isNaN(referencia)) {
      throw new Error(`Referencia '${regra.referencia}' ausente ou invalida nas metricas.`);
    }
    alvo = referencia * (typeof regra.fator === "number" ? regra.fator : 1);
  } else {
    throw new Error(`Regra '${regra.id}' sem 'valor' nem 'referencia'.`);
  }

  const usaAbsoluto = regra.comparador.startsWith("abs");
  const observado = usaAbsoluto ? Math.abs(bruto) : bruto;
  const comparador = usaAbsoluto ? regra.comparador.slice(3) : regra.comparador;

  let passou;
  if (comparador === "<") {
    passou = observado < alvo;
  } else if (comparador === "<=") {
    passou = observado <= alvo;
  } else if (comparador === ">") {
    passou = observado > alvo;
  } else if (comparador === ">=") {
    passou = observado >= alvo;
  } else {
    throw new Error(`Comparador desconhecido na regra '${regra.id}': ${regra.comparador}`);
  }

  const escala = Math.max(Math.abs(alvo), 1e-15);
  const falhaRelativa = passou ? 0 : Math.abs(observado - alvo) / escala;

  return {
    id: regra.id,
    descricao: regra.descricao || "",
    metrica: regra.metrica,
    comparador: regra.comparador,
    observado,
    alvo,
    passou,
    falhaRelativa,
  };
}

const propostaPath = process.argv[2] ? path.resolve(process.argv[2]) : null;
const metricasPath = process.argv[3] ? path.resolve(process.argv[3]) : null;
// Ferramenta COMPARTILHADA: dir-saida e OBRIGATORIO, para nunca gravar veredito no lugar errado.
if(!process.argv[4]){console.error("Uso: node _governanca/ferramentas/veredito.js <proposta.md> <metricas.json> <dir-saida-OBRIGATORIO>");process.exit(1);}
const saidaDir = process.argv[4]
  ? path.resolve(process.argv[4])
  : path.join(__dirname, "..", "pesquisa", "vereditos");

if (!propostaPath || !metricasPath) {
  console.error("Uso: node scripts/pesquisa-veredito.js <proposta.md> <metricas.json> [dir-saida]");
  process.exit(1);
}

const criterios = extrairCriterios(fs.readFileSync(propostaPath, "utf8"));
const payloadMetricas = JSON.parse(fs.readFileSync(metricasPath, "utf8"));
const metricas = payloadMetricas.metricas || payloadMetricas;

if (!Array.isArray(criterios.regras) || criterios.regras.length === 0) {
  throw new Error("O bloco de criterios nao contem regras.");
}

const resultados = criterios.regras.map((regra) => avaliarRegra(regra, metricas));
const todasPassaram = resultados.every((resultado) => resultado.passou);
const falhaDecisiva = resultados.some(
  (resultado) => resultado.falhaRelativa >= MARGEM_REFUTACAO_RELATIVA
);

let veredito;
if (todasPassaram) {
  veredito = "CONFIRMADO";
} else if (falhaDecisiva) {
  veredito = "REFUTADO";
} else {
  veredito = "INCONCLUSIVO";
}

const carimbo = criarCarimboArquivo();
const idProposta = criterios.proposta || path.basename(propostaPath, ".md");
const baseSaida = path.join(saidaDir, `veredito-${idProposta}-${carimbo}`);

salvarJson(`${baseSaida}.json`, {
  geradoEm: new Date().toISOString(),
  proposta: idProposta,
  arquivoProposta: propostaPath,
  arquivoMetricas: metricasPath,
  margemRefutacaoRelativa: MARGEM_REFUTACAO_RELATIVA,
  veredito,
  regras: resultados,
});

const relatorio = `# Veredito mecanico: ${idProposta}

Gerado em: ${new Date().toISOString()}
Proposta: \`${propostaPath}\`
Metricas: \`${metricasPath}\`

## Veredito

**${veredito}**

Regra da constituicao (Artigo 2): todas as regras passam => CONFIRMADO;
qualquer falha relativa >= ${MARGEM_REFUTACAO_RELATIVA} => REFUTADO;
caso contrario => INCONCLUSIVO. Este veredito e inapelavel.

## Regras avaliadas

| id | metrica | comparador | observado | alvo | passou | falha relativa |
| --- | --- | --- | ---: | ---: | --- | ---: |
${resultados
  .map(
    (item) =>
      `| ${item.id} | ${item.metrica} | ${item.comparador} | ${formatarNumero(item.observado)} | ${formatarNumero(item.alvo)} | ${item.passou ? "sim" : "nao"} | ${formatarNumero(item.falhaRelativa, 6)} |`
  )
  .join("\n")}
`;

salvarTexto(`${baseSaida}.md`, relatorio);

console.log(`Veredito: ${veredito}`);
resultados.forEach((item) => {
  console.log(
    `- ${item.id} [${item.passou ? "ok" : "falhou"}] ${item.metrica} ${item.comparador} ${formatarNumero(item.alvo)} (observado: ${formatarNumero(item.observado)})`
  );
});
console.log(`Arquivos: ${baseSaida}.md, ${baseSaida}.json`);
