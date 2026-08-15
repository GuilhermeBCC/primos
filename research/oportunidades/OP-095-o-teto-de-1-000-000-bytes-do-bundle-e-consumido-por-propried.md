---
id: OP-095
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-041 (agente-2, revisor-critico), RC-T-041 secao Oportunidades
papel_alvo: diretor
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-095 — o teto de 1.000.000 bytes do bundle e consumido por propriedade.md, arquivo vivo e append-only alheio ao lote: T-041 registrou 936.164 B na montagem e a mesma conta hoje da 960.407 B, folga de 39.593 B

## Oportunidade

O teto de contexto que decide se uma tarefa de migracao **morre por criterio de morte** soma um
arquivo **vivo e append-only** que nao tem relacao com o tamanho do lote; logo o criterio aperta
sozinho a cada integracao, e um lote futuro pode morrer por um numero que nao mede o proprio
lote.

## Por que vale

`montar-contexto.js:435` soma assim:

    totalBytes = tarefa + manifesto + propriedade + instrucoes + Σ(fontes resolvidas)

`propriedade` e `research/migracao/propriedade.md` — a tabela canonica de propriedade, que
**cresce a cada integracao de linhagem**, por construcao. Medido hoje: **168.024 B**, ou
**16,8% do teto inteiro**, antes de o lote existir.

`T-041` registrou na transicao para `contexto_pronto`:

> *"bundle congelado: 80 fontes / 936164 bytes totais (94% do teto — o lote de risco de OP-016
> coube com 63836 bytes de folga, sem truncamento)"*

Refiz a conta com os mesmos componentes, no mesmo dia:

| componente | bytes |
|---|--:|
| 80 fontes resolvidas | 742.850 |
| `propriedade.md` (hoje) | 168.024 |
| `manifesto-montagem.md` | 34.226 |
| `instrucoes` | 11.743 |
| `tarefa.md` | 3.564 |
| **total** | **960.407** |

A folga registrada na montagem era **63.836 B**; a mesma conta hoje da **39.593 B**. Em um
unico dia, **24.243 bytes de folga desapareceram** — e nenhum deles veio do lote.

**O que se perde ao nao fazer.** `T-001` ja morreu neste teto e virou `OP-016`, que gerou os 5
lotes; `T-041` era *"o lote a vigiar"* e coube com 6% de margem. A margem restante nao pertence
a quem montar o proximo bundle: pertence a quantas linhagens forem integradas antes. Quando o
proximo lote falhar, a mensagem dira `CONTEXT_TOO_LARGE` e o diagnostico obvio — *"decomponha o
lote"* — sera o errado, porque o lote nao cresceu. Decompor um lote que ja cabe nao devolve
folga nenhuma, e a decomposicao seguinte tambem nao.

**Isto nao e defeito da entrega de `T-041`.** O criterio nao disparou, a ferramenta aborta
sozinha se cruzar o teto, e a montagem mediu e declarou. E um defeito do **criterio**, e ele
so aparece olhando duas medicoes da mesma conta em dois momentos.

## Custo estimado

Baixo para medir, medio para decidir — e a decisao e do `diretor`, nao de quem monta:

1. **medir (barato):** registrar, na transicao de `contexto_pronto`, a conta **decomposta**, e
   nao so o total. Duas linhas a mais e a proxima falha ja vem com o diagnostico certo;
2. **decidir (a parte real):** ou `propriedade.md` entra no bundle **recortado** ao prefixo em
   migracao — o `--destino` ja restringe a escrita, nada obriga a leitura a ser da tabela
   inteira — ou o teto passa a valer so sobre o que e do lote, com o apoio orcado a parte.

O que a torna cara e a rota (2) precisar decidir o que o montador tem direito de **nao** ler, e
isso e mudanca de contrato, nao de codigo.

## Critério de morte

Montar um bundle de lote de migracao **duas vezes**, com pelo menos uma integracao de linhagem
concluida entre as duas montagens, e comparar `totalBytes`. A tarefa derivada **falha** se:

- `totalBytes` **nao** crescer entre as duas montagens com o lote inalterado — entao
  `propriedade.md` nao esta na conta como eu li em `montar-contexto.js:435`, e esta oportunidade
  esta errada como escrita, devendo ser **retirada**; **ou**
- crescer, mas menos de **1.000 B** por integracao — o efeito existe e e desprezivel na escala
  do teto, e nao vale contrato novo: rebaixar para a rota (1) apenas.

## Busca de duplicata

Buscado contra `OP-016` (a origem do teto) e por `byte`, `teto` e `contexto` na fila.

- **`OP-016`** — *"T-001 nao cabe em bundle unico: corpus sim + lista + minimos soma acima do
  teto"*. **Nao e duplicata:** `OP-016` mede que **o lote** era grande demais, e a resposta
  correta foi decompor em 5. Aqui o crescimento nao vem do lote, e decompor **nao** e a
  resposta. Sao causas opostas para a mesma falha visivel, e e justamente por isso que confundi-
  las custa caro;
- **`OP-043`/`OP-046`** — truncamento de instrucoes na montagem. Tocam o mesmo arquivo
  (`montar-contexto.js`), objeto diferente.

Nenhuma cobre a composicao da conta do teto. Nao encontrei duplicata.

## Decisão

**Consertada em 2026-08-15 — e a medição mudou a rota recomendada pelo próprio corpo.**

**Medido antes de mexer no teto, como pedido.** `research/migracao/propriedade.md` está hoje
em **181.935 B** (18,2% do teto de 1.000.000 B) — mais que os 168.024 B que este documento
mediu horas antes, confirmando o crescimento por rotina que o corpo descreve. Não é lixo: é a
tabela canônica de propriedade, em uso ativo. Subir o teto para caber isso, sem entender por
que isso está no teto, teria sido o conserto errado que a tarefa me pediu para evitar.

**O que a medição extra achou.** Fui conferir *para onde* esses 181.935 B vão dentro do bundle
montado, e a resposta é: **para lugar nenhum.** `mountContext` lê `propriedade.md` inteiro só
para (a) validar a propriedade das entidades pedidas e (b) gravar o sha256 dele como
`manifesto_propriedade_sha256` em `prova-contexto.md` — um hash-pin de proveniência. O
conteúdo do arquivo **nunca é escrito** em `arquivos/`, `contexto.md` ou qualquer outro
artefato do bundle; o executor nunca o lê, porque a instrução do bundle é "use somente o
bundle". `ownershipSource.bytes` entrava na soma de `totalBytes` mesmo assim.

Isso muda a rota do Custo estimado: não é "decidir o que o montador tem direito de não ler"
(rota 2, que seria decisão do `diretor`, daí `papel_alvo: diretor`) — o montador já não lê o
conteúdo para entregar, só para resolver propriedade em memória. É contabilidade errada, não
política de leitura. **Excluí a fonte da conta do teto, sem excluir a fonte da validação**:
o hash continua conferindo qual snapshot de `propriedade.md` foi usado.

**O conserto:** `mountContext` não soma mais `ownershipSource.bytes` a `totalBytes`
(`montar-contexto.js`, comentário no ponto exato). `ownershipSource.sha256` continua gravado
em `prova-contexto.md`.

**Antes/depois, medido com uma tarefa real** (`planContext` + `mountContext`, `entities: []`,
`includeCore: false`, contra o `propriedade.md` real do repositório):

| | totalBytes |
|---|--:|
| antes (fórmula antiga reconstruída) | 491.826 |
| depois (conserto aplicado) | 309.891 |

Diferença: 181.935 B — exatamente o tamanho do arquivo que deixou de ser cobrado.

**Critério de morte da própria OP, reavaliado.** O critério pedia montar duas vezes e comparar
`totalBytes` com o lote inalterado, falhando se não crescer ou se crescer pouco. Com o
conserto, o resultado desse experimento passa a ser **zero crescimento por definição** — não
porque o efeito seja pequeno, mas porque a causa (contar bytes de um arquivo nunca entregue)
foi removida. Teste de regressão cobre exatamente isso: cresci `propriedade.md` em 50.000 B
entre duas montagens do mesmo lote e confirmei `totalBytes` invariante.

**O que deixei de fora.** Não toquei no conteúdo de `propriedade.md` — não há nada para
enxugar ali; o problema nunca foi o tamanho do arquivo, foi cobrá-lo contra um orçamento de
conteúdo entregue quando ele não é conteúdo entregue. Também não mudei a contabilidade de
`manifestSource.bytes` (o `manifesto-montagem.md` bruto, que soma a tabela de Arquivos
duplicada com o que já vai para `contexto.md`): é uma sobreposição real, mas bem menor
(dezenas de KB, não centenas), e fora do que esta OP mediu e pediu.

**Regressão:** teste `"OP-095: crescimento de propriedade.md nao move totalBytes, so o
hash-pin muda"` em `research/testes/operacao.test.js`. `npm test` e
`npm run research:preflight` passam.
