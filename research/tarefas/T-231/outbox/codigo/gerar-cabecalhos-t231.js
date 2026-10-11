// research-meta
// id: T-231.outbox.gerar-cabecalhos
// tipo_documento: evidencia.codigo
// estado_documental: em_revisao
// autoria: Guilherme Farias Lima
// criado_em: 2026-10-11
// atualizado_em: 2026-10-11
"use strict";
// T-231 (OP-881). Gera e aplica os 109 arquivos de conformidade de `fontes-t225/`:
//   50 sidecars `<arquivo>.meta.md`, 50 historicos de sidecar `<arquivo>.meta.log.md` e
//   9 historicos `<copia>.log.md` para as copias `.md`. NENHUM dos 50 arquivos existentes e
//   tocado: o gerador so cria arquivo novo, e aborta antes da primeira escrita se algum alvo
//   divergir do inventario ou se algum destino ja existir.
//
// Uso:
//   node gerar-cabecalhos-t231.js plano   --raiz <raiz-do-projeto> --saida <plano.json>
//   node gerar-cabecalhos-t231.js aplicar --raiz <raiz-do-projeto> --plano <plano.json> --plano-sha256 <hex>
//
// O conteudo e deterministico: data fixa (DATA abaixo), nenhuma leitura de relogio. Rodar
// `plano` duas vezes da o mesmo JSON byte a byte. O formato de `.log.md` e o de
// `research/ferramentas/historico.js` (createHistory), reproduzido aqui porque aquela funcao
// escreve direto no disco e o plano precisa do conteudo antes da escrita.

const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");

const DATA = "2026-10-11";
const TAREFA = "T-231";
const ATOR = "cientifico-T231-s1";
const COMMIT_OAM = "fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb";
const URL_OAM = `https://github.com/openai/math/blob/${COMMIT_OAM}`;

// Inventario de 2026-10-11 (bundle T-231, instrucoes.md 2): sha256, bytes, caminho.
const INVENTARIO = `
a36aef0c249761a9cf790f696f06aaeb84293bbd64cfafcf5eca80040dd7d3d8  5046  fontes-t225/README.md
ee107ede605defa975913e0164ba248039a1dd9b1f7294ce024f21038a798024  3529  fontes-t225/SHA256SUMS-repo.txt
1d12a42a41eb014a5706b4af8bdc5860a7d9954def3cc4e75c6debfce079b139  19705  fontes-t225/git/brain-README.md
62143b575b1dff88cc165352d52929f614b42cb9cf16b1f57d8ace6733c4d8bd  7743  fontes-t225/openai-math/CONTENTS-familias.txt
5e8878ee04866f52ec942852552b9c28db278f65691c7ab49a87c9e93a9199fd  4190  fontes-t225/openai-math/README-openai-math.md
19744e09e72054f1905c9c995ab9ab8ded36815df413f3b61cf52e19c19b8b72  3134  fontes-t225/openai-math/SHA256SUMS-downloads.txt
8fb13ad977bca104591fcbc6ef01a58496e7385053c9b1445f95749afc0eff54  379  fontes-t225/openai-math/comparator/DirichletSevenEighths.lean
cb5e404fa65a502c0a9006b9ad45c28914feb79e4b7b1ffcf05e4af82ed0cfc2  10095  fontes-t225/openai-math/comparator/HeckeSevenEighths.lean
a2fe296ccf4e70242e6ce3db976d236525f7ca823e4a9a5c6fede1335ca0031e  630  fontes-t225/openai-math/comparator/Jacobsthal.lean
b1ca82177690ae1d9db59652ca64f126678f5fbe7c08b7a82243c07143f1e80a  653  fontes-t225/openai-math/comparator/JacobsthalImproved.lean
b45c341c7339e3cf13b6c62ffea0c815739b5b3a27043bfa0fca05f8b3909141  2093  fontes-t225/openai-math/comparator/JointDickman.lean
8ba147f1228f9d16c73f7dd28f1da1fc44f25e5fc6e25174133baf266102de8a  1538  fontes-t225/openai-math/comparator/OrdinaryElliott.lean
e09ff958b87d795ff14b125457531f960e91c888b12b94af672c74954f406869  2641  fontes-t225/openai-math/comparator/OrdinaryTwoPointCorrelations.lean
a8822683e840bc0f92cb3573b85a6b1d847314b869e7262c4a863b5c33858aa5  1201  fontes-t225/openai-math/comparator/PrimeGaps.lean
065f8c9a01d28db78c8b1bfc5083b535082a2d2aac2230d563f98b8caa812cc5  169  fontes-t225/openai-math/comparator/QuasiRiemannHypothesis.lean
bedaac0248a641910f79a380d9702d82c6bfbbfd3760a69d27c72c5d8fb136ce  904  fontes-t225/openai-math/comparator/SiegelZeros.lean
86acd6533b5d129e0549cd84ecde65e48f54d044966f6e81b9cd6938f255a6fa  38497  fontes-t225/openai-math/excertos/003a.excerto.txt
a6c32ea22ff0323457dd24e95dcab00e55606156b2d1c0ff22e841f045a88e8e  36658  fontes-t225/openai-math/excertos/003b.excerto.txt
0dd508b676d21a493608621b22469195ed4262326ec0b14ec3a00ee09ee932f2  23636  fontes-t225/openai-math/excertos/003c.integral-colapsado.txt
53b407ae4ef5465e1137770751e8d06558a7bdacfffe7fd2fb2c3737eb3b6111  30882  fontes-t225/openai-math/excertos/007a.excerto.txt
e1e13786e18f4341d11819ad440bf2780e4cb25f7b2769d25d3f71a7df6fffeb  31520  fontes-t225/openai-math/excertos/011a.excerto.txt
cf5be711405619a6d08831a72945c70ceef0b6145ce4e903d6a6f8fbd8a40be9  30476  fontes-t225/openai-math/excertos/011b.excerto.txt
c39d823de9899b64c34f510fae6f4eff0c54296c97aa17419e10c5a9d1da5cd3  13292  fontes-t225/openai-math/excertos/011c.excerto.txt
a492a0307a7bbb728ce4ea24d6297eafc60b0362dfcc2141ae2983aad69f0cd7  56332  fontes-t225/openai-math/excertos/012a.excerto.txt
291e9a1193047b5a11bd2db7298a2e4939e7eed8cda1fb9e03f99a3ac3c4e586  33967  fontes-t225/openai-math/excertos/021a.excerto.txt
5348becebd4f62a3ac895baa996dcd858a8f509d85d9f5909587934c9fe7c7f2  46693  fontes-t225/openai-math/excertos/026a.integral-colapsado.txt
43aa0fe2b366ff1242c96a5bf193100540da7dce4ec7dcb08ce9269c7b24ca0c  1199  fontes-t225/openai-math/formalization-extrato.yaml
50b57907e2cb82713e0903841a8d70128bd24fc90244531a02cf02b00066745c  738292  fontes-t225/openai-math/integral/003a.layout.txt
932d7186623d5e9caab652853ae3de57c3be8619431649aa5459efa3e0a6fd19  167680  fontes-t225/openai-math/integral/003b.layout.txt
f20fe26419e26b2ed6a10c6dbf2801ad83b07b08ee26e472d18225532453fe6a  31122  fontes-t225/openai-math/integral/003c.layout.txt
428073efa07b2c33681b203d44c01f741434a076924957078ee8a0a490fb60ae  283216  fontes-t225/openai-math/integral/007a.layout.txt
652ea7854a721706a6d2ef698b0cd9610734e642da42a6be5f1845828d3f89f9  229825  fontes-t225/openai-math/integral/011a.layout.txt
5282eb6e868787fab8f27c83028395ee0ce0183195cb6e5a2b5c3251d65efc9b  254807  fontes-t225/openai-math/integral/011b.layout.txt
de4eaa73779c2ac70b3360e39692d0a2217f535a8c860492f2e34857bfc80a71  147484  fontes-t225/openai-math/integral/011c.layout.txt
ffdf7ee0041a4a1f8fce48f85318be59eeb720e278c82e0a764bc7957635a326  282551  fontes-t225/openai-math/integral/012a.layout.txt
c441498080c88af78049d1962bb5835f3ed55c006b6681c57858cb02e375969e  282546  fontes-t225/openai-math/integral/021a.layout.txt
f0c9d3261b6847216f72626edce09b6e1baf93e3656a9424833a3f40ffe63dfe  60041  fontes-t225/openai-math/integral/026a.layout.txt
41e52ed718260e6feb1db218f8e97287e703cb63c6f16e6c36f5563e6e2395ce  1911  fontes-t225/openai-math/lean-docs/003.md
0ad2938aa412b0521890c05327e30567c815e781a9381b8c5ede9bf0553d3397  1331  fontes-t225/openai-math/lean-docs/007.md
8d35d76e45f9ce263f96f9b8f5560330ca73f3eba93a08d7c6060dfed1758bcb  933  fontes-t225/openai-math/lean-docs/012.md
506a0d11753aa56926eb456406fcf975c17c0e604c3248c2500485825860f7a6  1051  fontes-t225/openai-math/lean-docs/021.md
f75ae21800250eb70265e6e2e77a59f6d54513b9494b9ad7488de2d3574b3959  834  fontes-t225/openai-math/lean-docs/026.md
ec07a9d6d8a8155272ed57360226d5a5eb3c5377691b60d25103664e635c6bd4  2943  fontes-t225/portao/COMANDOS.md
2909f406179ffb402291616a45be3f04c0d66595750b9eef42837ce5b3a18d68  761  fontes-t225/portao/raizes-consultas-2-e-3.txt
b7429985384e059635dbcdd9793d5b8884e89576f472aeb4800e6794b97ec293  6454  fontes-t225/portao/t225-portao1.json
1e3c722c5190967ef03e39aa90e39750c80d2556a72d73db8e274ee6a86a6876  52276  fontes-t225/portao/t225-portao2.json
7ff841a800f42a97cfd50bf0e41e469335d00aab2e4e33e00334745098ec11db  142150  fontes-t225/portao/t225-portao3.json
9365e164906c52af5152ad54b5347e4de3fc1f535ee9206296df0f28f0891dd8  2360  fontes-t225/scripts/excerto.js
02d936c947ea6259a57af91704e26326a2076e2886158e03e79ac9566873d1e0  415  fontes-t225/scripts/familias.js
013818914a9f05bf361c125d2e4d38e5ae776665ce1ba21095cf0bb04eb1b81c  612  fontes-t225/scripts/formaliz.js
`.trim().split("\n").map((linha) => {
  const [sha256, bytes, caminho] = linha.trim().split(/\s+/);
  return { sha256, bytes: Number(bytes), caminho };
});

// sha256 dos downloads, de fontes-t225/openai-math/SHA256SUMS-downloads.txt (congelado).
const PDF = {
  "003a": ["preprints/The-Quasi-Riemann-Hypothesis-September-30-2026/paper.pdf", "8fe93046f8cf5ef1ba5969c89addc02d76311adc4ee907509ff9cd96f7ec99e7"],
  "003b": ["preprints/The-Quasi-Riemann-Hypothesis-October-5-2026/paper2.pdf", "f919b57829b178c8e60e7c17b018cf773e7907cf642ef5a3347d8a826e8dbf18"],
  "003c": ["preprints/Uniform-exclusion-of-Landau-Siegel-zeros-October-1-2026/paper.pdf", "fab9f6e84ece2a37d834b2c031d8eb14e81413d9f6270791e7b5468b295214ef"],
  "007a": ["preprints/Ordinary-two-point-correlations-of-multiplicative-functions-September-24-2026/final.pdf", "ccb6f339a7505db7ab158dae4b739164ed8dda32be4012b0310198dd32f5c70a"],
  "011a": ["preprints/Weighted-Dilation-Graphs-Smooth-Shifted-Primes-and-Totient-Fibers-September-24-2026/paper.pdf", "351692885d112277e969901e75fe56eeee0d263d5d5847d0b980fe2c8c7744c0"],
  "011b": ["preprints/The-Poisson-Dirichlet-Law-for-Prime-Predecessors-September-24-2026/paper.pdf", "4b54d35506a1928022ac21e6d270d30f6533423ddc5990975270a1e39a87bce7"],
  "011c": ["preprints/Prime-Predecessors-with-an-Even-Number-of-Prime-Factors-September-17-2026/paper.pdf", "8ee2d8f79198dd5f09c5fbf71e309a63493d1c089772499614ee58dc8575eae9"],
  "012a": ["preprints/The-joint-Dickman-law-for-consecutive-integers-September-24-2026/paper.pdf", "e66b4e8a1fe197d3bb2c195548cd3bdd3fba8595db1356e571205a6baab43cb3"],
  "021a": ["preprints/A-quadratic-bound-for-Jacobsthals-function-September-25-2026/paper.pdf", "f80267eebc82a9b8905057b45b35ef8734485b2b0b7b809a3051c06240cf0b1e"],
  "026a": ["preprints/Positive-lower-density-of-large-prime-gaps-September-25-2026/main.pdf", "7a4a37fa92b30f4e9749ed16a6e8d715eb98ab0c0332cc5061ac6b2a067009ed"],
};

const LICENCA_OAM = "nao_verificada — o README-openai-math.md congelado nao declara licenca (grep -c -i -E 'licen|copyright|all rights|creative commons|cc[- ]by' = 0; controle 'lean' = 2, GNU grep 3.0, 1 arquivo) e o LICENSE do repositorio nao foi baixado; redistribuicao nao conferida (proposta em T-231/outbox/propostas.md)";

// Procedencia por arquivo: tipo_documento + campos de origem + uma frase de corpo.
function procedencia(rel) {
  const r = rel.replace(/^fontes-t225\//, "");
  let m;
  if ((m = r.match(/^openai-math\/integral\/(\d{3}[a-z])\.layout\.txt$/))) {
    const [pdf, sha] = PDF[m[1]];
    return { tipo: "evidencia.fonte_primaria", campos: { fonte_url: `${URL_OAM}/${pdf}`, fonte_commit: COMMIT_OAM, fonte_sha256_pdf: sha, extracao: "pdftotext -layout -enc UTF-8 (Xpdf/Poppler pdftotext 4.00, /mingw64/bin/pdftotext)", licenca: LICENCA_OAM },
      corpo: `Texto integral, sem corte, extraido do PDF \`${pdf}\` do repositorio openai/math. RC-T-225 (pergunta 10) cita este arquivo por numero de linha.` };
  }
  if ((m = r.match(/^openai-math\/excertos\/(\d{3}[a-z])\.(excerto|integral-colapsado)\.txt$/))) {
    const regra = m[2] === "excerto" ? "SECFIM=3 node fontes-t225/scripts/excerto.js" : "espacos repetidos colapsados, texto inteiro (regra de fontes-t225/README.md)";
    return { tipo: "evidencia.fonte_primaria", campos: { fonte_url: `${URL_OAM}/${PDF[m[1]][0]}`, fonte_commit: COMMIT_OAM, deriva_de: `fontes-t225/openai-math/integral/${m[1]}.layout.txt`, extracao: regra, licenca: LICENCA_OAM },
      corpo: `Extrato mecanico de \`integral/${m[1]}.layout.txt\`, com as lacunas marcadas no proprio texto. Os \`verifica-*.js\` de T-225..T-229 leem excertos deste diretorio por caminho (o de T-229 le \`003a.excerto.txt\` tambem por numero de linha).` };
  }
  if ((m = r.match(/^openai-math\/lean-docs\/(\d{3})\.md$/))) {
    return { tipo: "evidencia.fonte_primaria", campos: { fonte_url: `${URL_OAM}/lean/docs/${m[1]}.md`, fonte_commit: COMMIT_OAM, licenca: LICENCA_OAM },
      corpo: `Copia byte a byte de \`lean/docs/${m[1]}.md\` do repositorio openai/math. Copia verbatim: o cabecalho vive neste sidecar para nao mudar os bytes nem as linhas citadas.` };
  }
  if ((m = r.match(/^openai-math\/comparator\/(\w+)\.lean$/))) {
    return { tipo: "evidencia.fonte_primaria", campos: { fonte_url: `${URL_OAM}/lean/ComparatorChallenges/${m[1]}.lean`, fonte_commit: COMMIT_OAM, licenca: LICENCA_OAM },
      corpo: `Copia byte a byte de \`lean/ComparatorChallenges/${m[1]}.lean\` do repositorio openai/math (enunciado Lean do desafio).` };
  }
  const fixos = {
    "README.md": { tipo: "evidencia.workflow", campos: { origem_do_texto: "escrito por cientifico-T225-s1 na etapa 0 de T-225 (2026-10-09)" },
      corpo: "Procedencia de todo o diretorio: origem de cada copia, comandos de download, extracao e excerto. E o documento que `research/tarefas/T-225/outbox/como-regenerar.md` manda ler." },
    "SHA256SUMS-repo.txt": { tipo: "evidencia.saida_bruta", campos: { origem_do_texto: "sha256sum dos 38 arquivos de openai-math/ (T-225, 2026-10-09); conferir de dentro de openai-math/" },
      corpo: "Lista de sha256 das copias em `openai-math/`, com caminhos relativos a `openai-math/` (rodar `sha256sum -c ../SHA256SUMS-repo.txt` de dentro dela)." },
    "git/brain-README.md": { tipo: "evidencia.fonte_primaria", campos: { fonte_referencia: "git show 329f324e^:legacy/brain/README.md (ultimo estado antes da exclusao de legacy/)", fonte_sha256_congelado_t044: "1d12a42a41eb014a5706b4af8bdc5860a7d9954def3cc4e75c6debfce079b139" },
      corpo: "Recuperacao do Git do README do brain legado (texto dos seis objetivos). Registro historico: a copia nao endossa o conteudo. Consumido por numero de linha (`T-225/outbox/codigo/tabela.js`: l.50-54, 74-78, 83)." },
    "openai-math/README-openai-math.md": { tipo: "evidencia.fonte_primaria", campos: { fonte_url: `${URL_OAM}/README.md`, fonte_commit: COMMIT_OAM, licenca: LICENCA_OAM },
      corpo: "Copia integral do README.md do repositorio openai/math (inclui a ressalva sobre resultados nao formalizados)." },
    "openai-math/SHA256SUMS-downloads.txt": { tipo: "evidencia.saida_bruta", campos: { origem_do_texto: "sha256sum dos downloads de T-225 (PDFs, CONTENTS.md, formalization.yaml, README, lean/docs, comparator) em 2026-10-09" },
      corpo: "sha256 dos arquivos baixados de openai/math, inclusive dos PDFs que nao estao no repositorio. Base da conferencia de T-228 (`conferir-oam.js`)." },
    "openai-math/CONTENTS-familias.txt": { tipo: "evidencia.fonte_primaria", campos: { fonte_url: `${URL_OAM}/CONTENTS.md`, fonte_commit: COMMIT_OAM, fonte_sha256: "cc7c0b8a1cdedd845a777e77cf682657308503daf8346c1349e06e9259d063c2", extracao: "node fontes-t225/scripts/familias.js <CONTENTS.md> 003 007 011 012 021 026", licenca: LICENCA_OAM },
      corpo: "Extrato mecanico de CONTENTS.md (familias 003, 007, 011, 012, 021, 026)." },
    "openai-math/formalization-extrato.yaml": { tipo: "evidencia.fonte_primaria", campos: { fonte_url: `${URL_OAM}/lean/formalization.yaml`, fonte_commit: COMMIT_OAM, fonte_sha256: "5a8a164259591208886cd018416e61552665265ec9e20cff636f9d51117c2278", extracao: "node fontes-t225/scripts/formaliz.js <formalization.yaml> (dez nomes, ver fontes-t225/README.md)", licenca: LICENCA_OAM },
      corpo: "Extrato mecanico do catalogo de formalizacao Lean (status, os dez blocos de comparator, review)." },
    "portao/COMANDOS.md": { tipo: "evidencia.workflow", campos: { origem_do_texto: "comandos das tres consultas do portao de precedencia na etapa 0 de T-225 (2026-10-09)" },
      corpo: "Comandos exatos de `portao-precedencia.js buscar` que geraram `t225-portao{1,2,3}.json`. Copia verbatim do que T-225 escreveu: sem front matter, para nao mudar os bytes que os bundles de T-225..T-230 congelaram." },
    "portao/raizes-consultas-2-e-3.txt": { tipo: "evidencia.dados_entrada", campos: { origem_do_texto: "raizes (--em) das consultas 2 e 3 do portao de T-225" },
      corpo: "Lista de raizes passadas ao portao nas consultas 2 e 3 de T-225; T-230 (`medir-t230.js`) a rele." },
    "scripts/excerto.js": { tipo: "evidencia.codigo", campos: { origem_do_texto: "extrator escrito na etapa 0 de T-225; regra fixada antes da etapa 1" },
      corpo: "Regra mecanica de excerto (`SECFIM=3`). Sem bloco `research-meta` de proposito: os bytes estao congelados nos bundles que o citam." },
    "scripts/familias.js": { tipo: "evidencia.codigo", campos: { origem_do_texto: "extrator escrito na etapa 0 de T-225" },
      corpo: "Extrai as familias pedidas de CONTENTS.md. Sem `research-meta` pelo mesmo motivo de `excerto.js`." },
    "scripts/formaliz.js": { tipo: "evidencia.codigo", campos: { origem_do_texto: "extrator escrito na etapa 0 de T-225" },
      corpo: "Extrai os blocos de comparator de formalization.yaml. Sem `research-meta` pelo mesmo motivo de `excerto.js`." },
  };
  if (fixos[r]) return fixos[r];
  if ((m = r.match(/^portao\/t225-portao(\d)\.json$/))) {
    return { tipo: "evidencia.saida_bruta", campos: { origem_do_texto: `stdout integral da consulta ${m[1]} de portao-precedencia.js na etapa 0 de T-225 (comando em portao/COMANDOS.md)` },
      corpo: `Saida bruta da consulta ${m[1]} do portao de T-225. \`t225-portao2.json\` e a evidencia do defeito que OP-880/T-230 corrigiu.` };
  }
  throw new Error(`arquivo sem procedencia mapeada: ${rel}`);
}

const sha256 = (buf) => crypto.createHash("sha256").update(buf).digest("hex");
const slug = (rel) => rel.replace(/^research\//, "").replace(/\.md$/, "").replace(/[^A-Za-z0-9]+/g, "-").toLowerCase();
const yamlStr = (v) => JSON.stringify(String(v));

function sidecar(item) {
  const p = procedencia(item.caminho);
  const linhas = [
    "---",
    `id: fonte-externa.${slug(item.caminho)}`,
    `tipo_documento: ${p.tipo}`,
    "estado_documental: final",
    "autoria: Guilherme Farias Lima",
    `criado_em: ${DATA}`,
    `atualizado_em: ${DATA}`,
    `alvo: ${item.caminho}`,
    `alvo_sha256: ${item.sha256}`,
    `alvo_bytes: ${item.bytes}`,
    "origem: T-225 (etapa 0, cientifico-T225-s1, 2026-10-09)",
    `gerado_por: agente-cientifico`,
    `ator: ${ATOR}`,
    `tarefa_id: ${TAREFA}`,
    ...Object.entries(p.campos).map(([k, v]) => `${k}: ${yamlStr(v)}`),
    "---",
    "",
    `# Sidecar — \`${item.caminho}\``,
    "",
    "**Fonte, nao conclusao.** Este arquivo e o cabecalho (AGENTS.md 2.6) de uma copia que nao pode",
    "carregar cabecalho proprio sem mudar os bytes que `alvo_sha256` fixa e que os bundles de",
    "T-225..T-230 congelaram. `validar.js` confere `alvo_sha256` contra o disco; a copia que mudar",
    "de byte reprova o portao.",
    "",
    p.corpo,
    "",
  ];
  return linhas.join("\n");
}

function historico(alvoRel, conteudoAlvo, motivo) {
  const escape = (v) => String(v).replace(/\|/g, "\\|").replace(/\r?\n/g, " ").trim();
  return [
    "---",
    `id: research.historico.${slug(alvoRel)}`,
    "tipo_documento: operacao.historico_arquivo",
    "estado_documental: ativo",
    "autoria: Guilherme Farias Lima",
    `alvo: ${alvoRel}`,
    `criado_em: ${DATA}`,
    `atualizado_em: ${DATA}`,
    "---",
    "",
    `# Histórico — ${path.posix.basename(alvoRel)}`,
    "",
    "Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.",
    "",
    "## Entradas",
    "",
    "| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |",
    "|--:|------|-------|--------|--------------|--------|---------------|",
    `| 1 | ${DATA} | agente-cientifico | ${escape(`${TAREFA} (etapa 1, ${ATOR}; aplicado pelo revisor-integrador)`)} | criacao | ${escape(motivo)} | ${sha256(conteudoAlvo).slice(0, 12)} |`,
    "",
  ].join("\n");
}

function montarPlano(raiz) {
  const erros = [];
  for (const item of INVENTARIO) {
    const abs = path.join(raiz, ...item.caminho.split("/"));
    if (!fs.existsSync(abs)) { erros.push(`${item.caminho}: ausente`); continue; }
    const buf = fs.readFileSync(abs);
    if (sha256(buf) !== item.sha256 || buf.length !== item.bytes) erros.push(`${item.caminho}: sha256/bytes divergem do inventario`);
    procedencia(item.caminho); // falha cedo se faltar mapeamento
  }
  if (erros.length) throw new Error(`inventario nao confere:\n- ${erros.join("\n- ")}`);
  const arquivos = [];
  for (const item of INVENTARIO) {
    const scRel = `${item.caminho}.meta.md`;
    const sc = sidecar(item);
    arquivos.push({ caminho: scRel, conteudo: sc });
    arquivos.push({ caminho: `${item.caminho}.meta.log.md`, conteudo: historico(scRel, Buffer.from(sc, "utf8"),
      `OP-881: ${item.caminho} nao tinha cabecalho (AGENTS.md 2.6); sidecar em vez de cabecalho no proprio arquivo porque os bytes da copia sao evidencia citada por sha256 e por numero de linha em T-225..T-230`) });
    if (item.caminho.endsWith(".md")) {
      const buf = fs.readFileSync(path.join(raiz, ...item.caminho.split("/")));
      arquivos.push({ caminho: `${item.caminho.slice(0, -3)}.log.md`, conteudo: historico(item.caminho, buf,
        `OP-881: copia verbatim criada em T-225 (2026-10-09) sem historico companheiro (AGENTS.md 2.8); o historico comeca aqui com o digest da copia como ela chegou, sem reescrever o conteudo`) });
    }
  }
  for (const a of arquivos) a.sha256 = sha256(Buffer.from(a.conteudo, "utf8"));
  arquivos.sort((x, y) => (x.caminho < y.caminho ? -1 : x.caminho > y.caminho ? 1 : 0));
  return { tarefa: TAREFA, data: DATA, inventario: INVENTARIO, arquivos };
}

function aplicar(raiz, planoPath, planoSha) {
  const bruto = fs.readFileSync(planoPath);
  if (sha256(bruto) !== planoSha) throw new Error(`plano: sha256 ${sha256(bruto)} difere do esperado ${planoSha}; nada escrito`);
  const plano = JSON.parse(bruto.toString("utf8"));
  const conferido = montarPlano(raiz); // reconfere os 50 alvos e regenera
  if (JSON.stringify(conferido) !== JSON.stringify(plano)) throw new Error("plano no disco difere do regenerado a partir dos alvos; nada escrito");
  const existentes = plano.arquivos.filter((a) => fs.existsSync(path.join(raiz, ...a.caminho.split("/"))));
  if (existentes.length) throw new Error(`destinos ja existem (${existentes.length}); nada escrito:\n- ${existentes.map((a) => a.caminho).join("\n- ")}`);
  for (const a of plano.arquivos) fs.writeFileSync(path.join(raiz, ...a.caminho.split("/")), a.conteudo, { encoding: "utf8", flag: "wx" });
  const divergentes = plano.arquivos.filter((a) => sha256(fs.readFileSync(path.join(raiz, ...a.caminho.split("/")))) !== a.sha256);
  const alvosMudaram = plano.inventario.filter((i) => sha256(fs.readFileSync(path.join(raiz, ...i.caminho.split("/")))) !== i.sha256);
  return { escritos: plano.arquivos.length, divergentes: divergentes.map((a) => a.caminho), alvos_mudaram: alvosMudaram.map((i) => i.caminho) };
}

function args(argv) {
  const o = { _: [] };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i].startsWith("--")) o[argv[i].slice(2)] = argv[(i += 1)];
    else o._.push(argv[i]);
  }
  return o;
}

if (require.main === module) {
  const o = args(process.argv.slice(2));
  try {
    if (o._[0] === "plano") {
      const plano = montarPlano(path.resolve(o.raiz));
      fs.writeFileSync(o.saida, `${JSON.stringify(plano, null, 1)}\n`, "utf8");
      console.log(JSON.stringify({ arquivos: plano.arquivos.length, sidecars: plano.arquivos.filter((a) => a.caminho.endsWith(".meta.md")).length, historicos: plano.arquivos.filter((a) => a.caminho.endsWith(".log.md")).length, plano_sha256: sha256(fs.readFileSync(o.saida)) }));
    } else if (o._[0] === "aplicar") {
      const r = aplicar(path.resolve(o.raiz), o.plano, o["plano-sha256"]);
      console.log(JSON.stringify(r));
      if (r.divergentes.length || r.alvos_mudaram.length) process.exitCode = 1;
    } else {
      console.error("uso: gerar-cabecalhos-t231.js plano --raiz R --saida P | aplicar --raiz R --plano P --plano-sha256 H");
      process.exitCode = 2;
    }
  } catch (e) {
    console.error(`[T-231] ${e.message}`);
    process.exitCode = 1;
  }
}

module.exports = { montarPlano, aplicar, procedencia, INVENTARIO };
