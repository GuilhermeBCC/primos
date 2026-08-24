---
id: T-103.teste-regressao
tipo_documento: estudo.protocolo
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# T-103 — regressão proposta para OP-108 e OP-357

## Objetivo

Acrescentar em `research/testes/operacao.test.js` um teste nomeado com `OP-108` e `OP-357`
que cubra as três propriedades pedidas, sem tocar em parecer canônico.

## Fixture isolada

Usar `temporaryRoot(t)` já existente. Copiar `research/ferramentas/` para
`<raizTemporaria>/research/ferramentas/` e carregar/invocar a cópia de
`revisao-critica.js`. Como `PROJECT_ROOT` é derivado de `__dirname`, tanto a API interna
quanto a CLI passam a resolver `research/revisoes/` dentro da fixture, sem alterar a API
pública nem escrever e apagar parecer no repositório real.

## Caso A — ator ausente

Executar a rota `criar` com `alvo`, `severidade` e `titulo` válidos, mas sem `ator`.

Asserções:

```js
assert.throws(
  () => criar({ alvo: "T-998", severidade: "menor", titulo: "parecer isolado sem identidade" }),
  /--ator obrigatorio/,
);
assert.throws(
  () => criar({
    alvo: "T-998",
    severidade: "menor",
    titulo: "parecer isolado com identidade vazia",
    ator: "   ",
  }),
  /--ator obrigatorio/,
);
assert.equal(fs.existsSync(path.join(raizTemporaria, "research", "revisoes")), false);
```

A última asserção garante que tanto a propriedade ausente quanto o valor vazio falham antes
de qualquer escrita.

## Caso B — CLI com `--ator` nu

Invocar a cópia temporária pela rota pública, deixando `--ator` como último argumento:

```js
const nu = spawnSync(process.execPath, [
  revisaoCli, "criar",
  "--alvo", "T-997",
  "--severidade", "menor",
  "--titulo", "parecer isolado sem valor de ator",
  "--ator",
], { encoding: "utf8" });

assert.notEqual(nu.status, 0);
assert.match(nu.stderr, /--ator obrigatorio/);
assert.equal(
  fs.existsSync(path.join(raizTemporaria, "research", "revisoes")),
  false,
  "--ator nu falha antes de qualquer escrita",
);
```

Este caso exercita o parser real: a flag nua vira `"true"` e precisa ser recusada pela
mesma guarda que recusa ausência e vazio.

## Caso C — round-trip exato

Executar `criar` com `ator: "critico-roundtrip-108"`; então chamar o parser existente
`pareceresEm` sobre a raiz temporária e selecionar `T-998`.

Asserções mínimas:

```js
const criado = criar({
  alvo: "T-998",
  severidade: "menor",
  titulo: "parecer isolado com identidade verificavel",
  ator: "critico-roundtrip-108",
});
const [relido] = pareceresEm(
  path.join(raizTemporaria, "research"),
  "T-998",
  raizTemporaria,
);
assert.equal(relido.ator, "critico-roundtrip-108");
assert.equal(relido.arquivo, criado.arquivo);
```

O valor contém hífens de propósito: a regressão deve provar persistência e leitura exatas,
não apenas presença booleana do campo.

## Comando de execução

```powershell
node --test --test-name-pattern="OP-108|OP-357" research/testes/operacao.test.js
```

## Critério de sucesso e morte

- Sucesso: o caso A recusa ausência/vazio sem escrever; o caso B recusa `--ator` nu com
  código não zero e sem escrever; e o caso C devolve exatamente o ator válido informado.
- Morte: o teste só passa mediante escrita no repositório real, migração de parecer antigo,
  alteração de schema ou mudança na semântica de severidade/estado.

## Limitação

O protocolo não foi executado nesta tarefa porque o patch produtivo não foi aplicado, por
contrato. Ele especifica a regressão que deve acompanhar a aplicação posterior.
