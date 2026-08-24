---
id: T-103.teste-regressao
tipo_documento: estudo.protocolo
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# T-103 — regressão proposta para OP-108

## Objetivo

Acrescentar em `research/testes/operacao.test.js` um teste nomeado com `OP-108` que cubra
as duas propriedades pedidas, sem tocar em parecer canônico.

## Fixture isolada

Usar `temporaryRoot(t)` já existente. A fixture deve carregar o módulo congelado em um
projeto temporário ou por uma função interna injetável de teste, de modo que o diretório
`research/revisoes/` usado por `criar` fique sob a raiz temporária. Não se deve criar e
depois apagar um parecer no repositório real, pois isso introduziria escrita concorrente na
superfície canônica.

Se o isolamento exigir alterar a API pública de `criar`, o desenho deve ser recusado: a
alternativa é isolar o módulo somente no teste, preservando o patch produtivo de três
mudanças descrito em `proposta-patch.md`.

## Caso A — ator ausente

Executar a rota `criar` com `alvo`, `severidade` e `titulo` válidos, mas sem `ator`.

Asserções:

```js
assert.throws(
  () => criar({ alvo: "T-998", severidade: "menor", titulo: "parecer isolado sem identidade" }),
  /--ator obrigatorio/,
);
assert.equal(fs.existsSync(path.join(raizTemporaria, "research", "revisoes")), false);
```

A segunda asserção garante falha antes de qualquer escrita.

## Caso B — round-trip exato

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
node --test --test-name-pattern="OP-108" research/testes/operacao.test.js
```

## Critério de sucesso e morte

- Sucesso: o caso A recusa sem escrever e o caso B devolve exatamente o ator informado.
- Morte: o teste só passa mediante escrita no repositório real, migração de parecer antigo,
  alteração de schema ou mudança na semântica de severidade/estado.

## Limitação

O protocolo não foi executado nesta tarefa porque o patch produtivo não foi aplicado, por
contrato. Ele especifica a regressão que deve acompanhar a aplicação posterior.
