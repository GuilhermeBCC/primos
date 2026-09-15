---
id: T-156
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-156
estado_operacional: resultado_entregue
papel: zelador
classe: plataforma
prioridade: 3
criterio_de_morte: se, depois da mudanca, `montar-contexto.js plan` de uma tarefa de `agente-cientifico` **nao** listar `research/ferramentas/busca-literal.js` em `Fontes incorporadas`, o mecanismo nao e esse e a premissa da proposta cai. Falha tambem se a inclusao estourar o teto de contexto de alguma tarefa que hoje monta dentro do limite — 34.499 B a mais por bundle nao e gratis.
criado_em: 2026-09-05T13:36:29.005Z
atualizado_em: 2026-09-15T19:35:55.561Z
---

# T-156 — nomear `busca-literal.js` no arquivo do papel para que os bundles a entreguem

## Objetivo

`research/governanca/papeis/agente-cientifico.md` (e os demais papeis que varrem fonte) nomeiam `research/ferramentas/busca-literal.js` entre crases, de modo que `ferramentasDoPapel` a inclua no bundle; medido por: montar um bundle novo de qualquer tarefa de `agente-cientifico` e conferir que o arquivo aparece em `Fontes incorporadas`.

## Instrucoes

Proposta pelo executor de T-152, confirmada por agente-3. Motivo declarado: **medido nesta rodada, lendo o codigo**: `montar-contexto.js:528` (`ferramentasDoPapel`) coleta os `research/ferramentas/*.js` que aparecem **entre crases** no arquivo do papel, e `:777` os empurra para a fila de fontes normativas de todo bundle daquele papel. `agente-cientifico.md` nao nomeia `busca-literal.js`. Consequencia concreta: `npm test` a exercita, `package.json` a expoe como `research:buscar`, e **o proximo bundle nao a entrega** — entao o agente que acordar dentro de um bundle continua sem ela ao alcance. Era metade do motivo pelo qual T-152 existe ("nenhum bundle o entrega"), e e a metade que eu **nao posso** fechar: arquivo de papel e norma, e `zelador.md` §5 manda promover em vez de consertar. A outra metade — `npm test` e `package.json` — esta fechada. Trecho citado (`research/ferramentas/montar-contexto.js:528-528`, trazido por 'propor.js confirmar' sem julgar se sustenta a afirmacao):
```
function ferramentasDoPapel(projectRoot, rolePath) {
``` CRITERIO DE MORTE: se, depois da mudanca, `montar-contexto.js plan` de uma tarefa de `agente-cientifico` **nao** listar `research/ferramentas/busca-literal.js` em `Fontes incorporadas`, o mecanismo nao e esse e a premissa da proposta cai. Falha tambem se a inclusao estourar o teto de contexto de alguma tarefa que hoje monta dentro do limite — 34.499 B a mais por bundle nao e gratis. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).
