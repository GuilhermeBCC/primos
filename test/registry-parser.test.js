const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const {
  RegistryValidationError,
  parseRegistryFile,
} = require("../lib/registry-parser");
const { caminhoLegado } = require("../lib/legado");

const PROJECT_ROOT = path.resolve(__dirname, "..");
const REAL_REGISTRY = caminhoLegado(PROJECT_ROOT, "brain", "REGISTRY.md");
const VALIDATOR = caminhoLegado(PROJECT_ROOT, "scripts", "validate_registry.js");

function withRegistry(content, callback) {
  const temporaryDirectory = fs.mkdtempSync(path.join(os.tmpdir(), "registry-parser-"));
  const registryPath = path.join(temporaryDirectory, "REGISTRY.md");
  fs.writeFileSync(registryPath, content, "utf8");
  try {
    return callback(registryPath);
  } finally {
    fs.rmSync(temporaryDirectory, { recursive: true, force: true });
  }
}

function minimalRegistry(claimRows, retractionRows = []) {
  return [
    "# Registry de teste",
    "",
    "### Fronteira F-01: Teste",
    "",
    "| ID | Claim | Status | Evidencia | Data |",
    "|---|---|---|---|---|",
    ...claimRows,
    "",
    "## §3. Retratacoes",
    "",
    "| ID | Claim Original | Data | Motivo | Evidencia |",
    "|---|---|---|---|---|",
    ...retractionRows,
    "",
  ].join("\n");
}

test("parseia o REGISTRY real, incluindo C-046 e todos os marcadores", () => {
  const registry = parseRegistryFile(REAL_REGISTRY);

  assert.deepEqual(registry.counts, {
    claims: 80,
    retractions: 13,
    confirmed: 72,
    partial: 4,
    retracted: 4,
    // C-012 saiu de ✅ para ❌ em 2026-08-14: estava marcado confirmado enquanto o resumo
    // do proprio REGISTRY e a R-09 o declaravam retratado (OP-033). Esta contagem e o que
    // pegou a mudanca, e e por isso que ela e exata e nao um piso.
    //
    // Atualizada em 2026-08-21: 79 -> 80 claims e 71 -> 72 confirmados, pelo nascimento de
    // `C-112` na divisao de `C-097` (achado 1 de `RC-C-097`: um status nao decide dois
    // enunciados). Mudanca deliberada e com dossie, nao deriva. Mantida EXATA de proposito —
    // trocar por piso aqui compraria silencio para a proxima flipada de marcador, que e
    // exatamente o que este numero existe para pegar. Quem dividir ou retratar um claim
    // atualiza esta linha no mesmo commit, e a atualizacao e a prova de que percebeu.
    byMarker: { "✅": 72, "⚠️": 1, "🟡": 3, "❌": 4 },
  });

  const c046 = registry.claimsById.get("C-046");
  assert.equal(c046.status, "RETRACTED");
  assert.equal(c046.retraction, "R-03");
  assert.match(c046.claim, /\|π-li\|/);
  assert.equal(c046.scope, "F-05");

  assert.equal(registry.claimsById.get("C-013").statusMarker, "⚠️");
  assert.equal(registry.claimsById.get("C-092").statusMarker, "🟡");
});

test("aceita pipes internos nao escapados sem deslocar o status", () => {
  const content = minimalRegistry(
    [
      "| C-001 | desigualdade |x| < |y| | ✅ | prova | 01/ago |",
      "| C-002 | aviso | ⚠️ | evidencia | 02/ago |",
      "| C-003 | beta | 🟡 | evidencia | 03/ago |",
      "| C-004 | falso | ❌ R-01 | contraexemplo | 04/ago |",
    ],
    ["| R-01 | falso | 04/ago | contraexemplo | arquivo.js |"]
  );

  withRegistry(content, (registryPath) => {
    const registry = parseRegistryFile(registryPath);
    assert.equal(registry.claimsById.get("C-001").claim, "desigualdade |x| < |y|");
    assert.deepEqual(registry.counts.byMarker, {
      "✅": 1,
      "⚠️": 1,
      "🟡": 1,
      "❌": 1,
    });
  });
});

test("rejeita claim duplicado", () => {
  const content = minimalRegistry([
    "| C-001 | primeiro | ✅ | prova | 01/ago |",
    "| C-001 | segundo | ✅ | prova | 02/ago |",
  ]);

  withRegistry(content, (registryPath) => {
    assert.throws(
      () => parseRegistryFile(registryPath),
      (error) =>
        error instanceof RegistryValidationError &&
        error.issues.some((issue) => /C-001 duplicado/.test(issue.message))
    );
  });
});

test("rejeita linha de claim com status desconhecido", () => {
  const content = minimalRegistry([
    "| C-001 | claim | DESCONHECIDO | prova | 01/ago |",
  ]);

  withRegistry(content, (registryPath) => {
    assert.throws(
      () => parseRegistryFile(registryPath),
      (error) =>
        error instanceof RegistryValidationError &&
        error.issues.some((issue) => /sem status reconhecido/.test(issue.message))
    );
  });
});

test("rejeita claim fora de uma fronteira ou objetivo", () => {
  const content = [
    "# Registry de teste",
    "| C-001 | claim | ✅ | prova | 01/ago |",
  ].join("\n");

  withRegistry(content, (registryPath) => {
    assert.throws(
      () => parseRegistryFile(registryPath),
      (error) =>
        error instanceof RegistryValidationError &&
        error.issues.some((issue) => /nao esta sob cabecalho/.test(issue.message))
    );
  });
});

test("rejeita retratacao duplicada e referencia de retratacao ausente", () => {
  const content = minimalRegistry(
    ["| C-001 | claim falso | ❌ R-02 | prova | 01/ago |"],
    [
      "| R-01 | original | mai | motivo um | prova |",
      "| R-01 | original | jun | motivo dois | prova |",
    ]
  );

  withRegistry(content, (registryPath) => {
    assert.throws(
      () => parseRegistryFile(registryPath),
      (error) => {
        if (!(error instanceof RegistryValidationError)) return false;
        const messages = error.issues.map((issue) => issue.message);
        return (
          messages.some((message) => /R-01 duplicado/.test(message)) &&
          messages.some((message) => /C-001 referencia R-02/.test(message))
        );
      }
    );
  });
});

// O UNICO teste destes dois arquivos que nao sobrevive a exclusao de `legacy/`.
// `lib/registry-parser.js` — o codigo vivo — e coberto pelos outros seis, que montam o
// proprio fixture ou leem `brain/REGISTRY.md`, preservado em `fontes-legadas/`. O que morre
// aqui e a CLI legada `scripts/validate_registry.js`, que NAO e origem declarada no manifesto
// e portanto nao foi copiada: e uma segunda implementacao da mesma validacao, e o teste dela
// morrer junto com ela esta certo.
//
// `skip` com motivo, e nao remocao: quem rodar num clone que ainda tem o legado continua
// exercitando a CLI, e quem rodar sem ele le por que o teste nao rodou.
const VALIDATOR_EXISTE = fs.existsSync(VALIDATOR);
test("CLI retorna codigo diferente de zero para Registry invalido", {
  skip: VALIDATOR_EXISTE ? false : "scripts/validate_registry.js so existe em legacy/ e nao e origem declarada: sai com a pasta",
}, () => {
  const content = minimalRegistry([
    "| C-001 | claim | STATUS-INVALIDO | prova | 01/ago |",
  ]);

  withRegistry(content, (registryPath) => {
    const result = spawnSync(process.execPath, [VALIDATOR, registryPath], {
      encoding: "utf8",
    });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /sem status reconhecido/);
    assert.match(result.stderr, /FALHOU/);
  });
});
