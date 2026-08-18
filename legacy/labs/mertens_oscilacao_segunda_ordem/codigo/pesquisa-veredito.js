// SHIM — o motor de veredito deste lab foi unificado em 2026-07-26.
//
// Havia duas copias do mesmo script (esta e a de `_governanca/ferramentas/`) e
// elas JA TINHAM DIVERGIDO: a compartilhada passou a exigir <dir-saida>
// obrigatorio, esta mantinha um default. Duas copias de um motor de veredito
// significam que uma correcao de bug pode valer para um lab e nao para outro —
// inaceitavel num componente que o Artigo 2.2 declara ser a UNICA fonte de
// veredito.
//
// Este arquivo continua existindo porque propostas historicas (P-001..P-004), o
// `package.json` da raiz e o `LABS-INSCRITOS.md` citam este caminho. Ele agora
// so delega ao motor compartilhado, preenchendo o <dir-saida> deste lab quando o
// chamador nao informa.
//
// Uso (identico ao anterior):
//   node codigo/pesquisa-veredito.js <proposta.md> <metricas.json> [dir-saida]

const path = require("path");

const MOTOR = path.join(
  __dirname,
  "..",
  "..",
  "_governanca",
  "ferramentas",
  "veredito.js"
);

// argv: [node, este-script, proposta, metricas, dir-saida?]
if (!process.argv[4]) {
  process.argv[4] = path.join(__dirname, "..", "pesquisa", "vereditos");
}

require(MOTOR);
