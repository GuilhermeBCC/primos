// research-meta
// id: research.labs.clique-maximo-espacos.experimentos.conta-consultas
// tipo_documento: evidencia.codigo
// estado_documental: rascunho
// autoria: Guilherme Farias Lima
// criado_em: 2026-11-22
// atualizado_em: 2026-11-23
// Pedido do Guilherme (2026-11-22, claims-certas §74; critério dele de 2026-11-04: toda aresta conta, presente e
// ausente). Roda corrida-final.js com um contador em toda leitura de aresta, A[u][v] ou E.has do descascar, dê 0 ou 1.
// É uma unidade só para teto e busca, ao contrário dos nós (§69 a §73), cujo custo difere muito entre os dois.
// Não altera corrida-final.js: instrumenta uma cópia temporária e a executa com os mesmos argumentos e envs.
// Saída: a mesma, mais "consultas T, na busca B" no fim da thread (B = temCliqueLim + temClique).
// Uso: [envs de corrida-final] TRABALHO=1 node experimentos/conta-consultas.js <grafos>
const fs = require("fs"), os = require("os"), path = require("path"), { spawnSync } = require("child_process");

let s = fs.readFileSync(path.join(__dirname, "corrida-final.js"), "utf8");
const troca = (a, b) => { if (!s.includes(a)) throw new Error("trecho não achado: " + a); s = s.split(a).join(b); };
const DENTRO = String.raw`((?:[^\[\]]|\[[^\[\]]*\])+)`;
// leitura de A[x][y]; escrita (A[x][y] = ...) fica de fora
s = s.replace(new RegExp(String.raw`\bA\[${DENTRO}\]\[${DENTRO}\](?!\s*=[^=])`, "g"), (_, x, y) => `(CQ[0]++, A[${x}][${y}])`);
troca("E.has(k(u, v))", "(CQ[0]++, E.has(k(u, v)))");
troca("function temCliqueLim(", "function temCliqueLim0(");
troca("function temClique(", "function temClique0(");
s = `const CQ = new Float64Array(2); // [0] todas as consultas, [1] as da busca
function temCliqueLim(...a) { const c = CQ[0], r = temCliqueLim0(...a); CQ[1] += CQ[0] - c; return r; }
function temClique(...a) { const c = CQ[0], r = temClique0(...a); CQ[1] += CQ[0] - c; return r; }
` + s;
// §80: consultas gastas até o teto (as mesmas nas duas ordens, e na corrida completa o teto roda uma vez só);
// SO_TETO=1 para logo depois do teto (o ω impresso é só o guloso, não vale como resultado)
troca("ms ate o teto`;", "ms ate o teto, consultas no teto ${CQ[0]}`;");
troca('if (tg <= k) { w = k; info += ", nivel 0"; }', 'if (tg <= k || process.env.SO_TETO) { w = k; info += ", nivel 0"; }');
troca("nos de busca limitada`; parentPort", "nos de busca limitada, consultas ${CQ[0]}, na busca ${CQ[1]}`; parentPort");

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "conta-consultas-")), copia = path.join(dir, "corrida.js");
fs.writeFileSync(copia, s);
const r = spawnSync(process.execPath, [copia, ...process.argv.slice(2)], { stdio: "inherit", env: { ...process.env, TRABALHO: "1" } });
fs.unlinkSync(copia);
fs.rmdirSync(dir);
process.exit(r.status === null ? 1 : r.status);
