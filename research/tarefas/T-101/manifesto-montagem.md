---
id: montagem:T-101:20260825-interface-target
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-25
atualizado_em: 2026-08-25
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-101
papel: agente-cientifico
tarefa_sha256: 7883c6556e7a3fd1c4ebbc918e42f78b0170ef7a43a8be39d6091f14dbd809ea
outbox: [resultado.md, codigo/gate-tautologia-cli.js]
outbox_opcional: []
---

# Plano de contexto minimo — T-101

## Instrucoes

1. Use somente este bundle e os dois alvos vivos autorizados: `outbox/codigo/gate-tautologia-cli.js` (sha256 `f08012365127facaf44b22748e8ab5c1c13a908f0343067d0414a212af913783`) e `outbox/resultado.md` (sha256 `96017e14a5ca8b9a63203e234112b20866dca3333fe071e7eecb60656262df22`).
2. Confira os dois digests antes de editar. Se algum divergir, devolva sem sobrescrever.
3. Implemente exatamente o reescopo de `tarefa.md`: `target` obrigatorio e validado em `c3|c4`, `name` apenas rotulo, regressao de renomeacao e remocao do `countOk` tautologico.
4. Rode `node --check` e a regressao existente. Acrescente testes negativos para `target` ausente e desconhecido. Nao altere a matematica das contagens.
5. Atualize o resultado com antes/depois, comandos e saidas. Preserve a reproducao 8/8 e 3/3.
6. Nao escreva fora dos dois alvos, nao promova claim, nao altere parecer/oportunidade e nao escreva em `legacy/`.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| RC-T-101 | research/revisoes/RC-T-101-nome-livre-seleciona-silenciosamente-a-contagem-alvo.md | 912e1d50f689227d3be81eb373ad2bd5a9a817114bcb585cdeccec5ac4ba8c7d | reproducao bloqueante e menor conserto |
| OP-355 | research/oportunidades/OP-355-gate-cli-usa-nome-livre-como-seletor-silencioso-de-contagem.md | 70a69b35d23ebc1305b30fc720ed29e9204801cc7fc9252a4d2b59086dc05531 | registro formal do defeito de interface |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | contrato integral do executor |

## Exclusoes

| caminho | motivo |
|---|---|
| demais artefatos da execucao original | as regressoes ja estao no proprio gate e o conserto nao muda as contagens |
| legacy/ | fora do escopo |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

