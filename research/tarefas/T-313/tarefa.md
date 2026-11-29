---
id: T-313
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-313
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: Morre se o conserto exigir alterar ANCORAS ou ANCORAS_SHA256, ou se o teste novo nao falhar contra HEAD (um teste que passa contra o defeito nao mede o defeito), ou se depois do conserto a catraca (node research/ferramentas/catraca-normativa.js) nao der PASSOU com 29 ancoras, ou se npm test ou npm run research:preflight reprovarem por causa da mudanca, ou se sub-orq-a e orq-a deixarem de contar como duas linhagens distintas.
criado_em: 2026-11-28T22:54:35.059Z
atualizado_em: 2026-11-29T04:00:36.071Z
---

# T-313 — rotuloDe nao normaliza acento: Critico com acento e sub-critico contam como linhagem no quorum de nivel 3

## Objetivo

`rotuloDe` em `research/ferramentas/catraca-normativa.js` faz so trim e minusculas; um rotulo `Critico` com acento ou `sub-critico` conta como linhagem propria no quorum de nivel 3 em vez de cair em `nomeDePapel` (medido por `sub-orq-b` em `RC-T-312` achado 1, script de borda no scratchpad dele; leitura minha do parecer, nao rodei).

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-1030-rotulode-nao-normaliza-acento-critico-com-acento-e-sub-criti.md (OP-1030). Por que vale: Fecha uma brecha pequena de contagem; menor conserto: aplicar o mesmo `normalize("NFD")` de `linhagemDe` em `rotuloDe` e decidir se `sub-<papel>` conta. O filtro nunca foi a barreira (a independencia de contexto, `DEC-014`, nenhum codigo confere), por isso e menor, nao bloqueante. Custo estimado pela oportunidade: Uma linha em `rotuloDe` e um caso em `research/testes/linhagem-rotulo.test.js`; toca arquivo de nivel 3, entao exige tres linhagens. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Morre se o conserto exigir alterar ANCORAS ou ANCORAS_SHA256, ou se o teste novo nao falhar contra HEAD (um teste que passa contra o defeito nao mede o defeito), ou se depois do conserto a catraca (node research/ferramentas/catraca-normativa.js) nao der PASSOU com 29 ancoras, ou se npm test ou npm run research:preflight reprovarem por causa da mudanca, ou se sub-orq-a e orq-a deixarem de contar como duas linhagens distintas. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

## EXIGENCIAS DO PLANEJADOR

Origem: `OP-1030`, aceita em 2026-11-28 pelo planejador `sub-orq-e`; decisão `DEC-014` (a linhagem é o rótulo do subagente, nome de papel sozinho não conta). Leitura, não medição, onde disser "lendo". A brecha foi medida pelo planejador com `node mede-op1030.js` (scratchpad `C:\Users\guilh\AppData\Local\Temp\claude\0a824a9529cd4241\03455fda-cf03-4d8f-8aba-9c4e4c0112a6\scratchpad`): rótulos `Crítico` (com acento), `sub-critico` e `sub-orq-a` dão 3 linhagens e `nomeDePapel` vazio.

Escopo, o menor conserto, só em `research/ferramentas/catraca-normativa.js`:

1. `rotuloDe` passa a aplicar a mesma normalização de acento de `linhagemDe` (trim, minúsculas, `normalize("NFD")`, remoção dos diacríticos). A chave de linhagem continua sendo o rótulo completo normalizado.
2. O filtro de nome de papel (`LINHAGENS_QUE_SAO_PAPEL`, usado em `registrar` e em `linhagensDaTarefa`) passa a comparar o rótulo e também o rótulo sem o prefixo `sub-`. Só no filtro: NÃO tire `sub-` de `rotuloDe`. Motivo: tirar `sub-` na chave colapsaria `sub-orq-a` e `orq-a` em uma linhagem, e `DEC-014` quer os dois distintos. Resultado esperado: `sub-critico`, `sub-diretor` e `Crítico` caem em `nomeDePapel` e não contam; `sub-orq-a`, `orq-a`, `critico-T311-s1` e `critico-m` continuam contando 1 cada. Escreva no comentário do código por que o `sub-` sai só do filtro.
3. Teste novo em `research/testes/linhagem-rotulo.test.js` (acréscimo, sem tocar nos casos `DEC-014 (a)`, `(b)`, `(c)`) com raiz sintética como os testes ali: (d) `Crítico` com acento vai para `nomeDePapel` e não conta; (e) `sub-critico` vai para `nomeDePapel` e não conta; (f) `sub-orq-a` e `orq-a` contam 2 linhagens distintas; (g) o mesmo rótulo com e sem acento, onde o rótulo não é papel (por exemplo `Orq-á` e `orq-a`), conta 1. Rode o teste ANTES de editar o código e cole a saída vermelha em `outbox/resultado.md`; depois cole a verde. Teste que passa contra HEAD não mede o defeito e é critério de morte.
4. `ANCORAS` e `ANCORAS_SHA256` NÃO mudam. Rode `node research/ferramentas/catraca-normativa.js` antes e depois (PASSOU, 29 âncoras, medido pelo planejador com esse comando) e `git diff` nelas vazio. Confira antes se alguma âncora guarda o texto de `rotuloDe` ou do filtro; se guardar, é critério de morte: pare, reverta e feche como `falhou`.
5. Passam depois: `npm test` e `npm run research:preflight`. Se um teste existente quebrar por causa do acento ou do `sub-`, não o afrouxe: diga qual e por quê.
6. Atualize o comentário de `rotuloDe` ("trim e minusculas") e, se o `.md` de histórico de algum arquivo `.md` for tocado, a entrada do `.log.md` sem barra vertical no motivo.

Nível 3: o arquivo está sob âncora, então concluir cobra 3 rótulos distintos entre executor, crítico e integrador (`DEC-014`). Cada um é um subagente lançado do zero, com `--ator` próprio e nenhum nome de papel puro. Fora do escopo: tornar a independência de contexto verificável por código (nada confere isso, `DEC-014`); se o executor achar outra brecha no quórum, registre por `npm run research:oportunidade`, não amplie esta tarefa.
