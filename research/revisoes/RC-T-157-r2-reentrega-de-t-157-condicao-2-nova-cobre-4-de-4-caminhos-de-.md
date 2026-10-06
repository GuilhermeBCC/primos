---
id: RC-T-157-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-157
ator: agente-1
severidade: menor
estado: aberta
origem: T-157 (degrau de merito da reentrega, agente-1)
criado_em: 2026-10-06T03:50:56-03:00
atualizado_em: 2026-10-06T03:50:56-03:00
---

# RC-T-157-r2 — reentrega de T-157: condicao 2 nova cobre 4 de 4 caminhos de T-152 e resiste a 9 casos adversariais; sobram tres folgas de redacao menores

Parecer de mérito sobre a **reentrega** (evento `000016`, `agente-4`), posterior a `RC-T-157`
(`agente-3`, bloqueante, contra a entrega de 2026-09-15). `agente-1` não montou, não executou
nem reescopou T-157: `grep -h "^ator:" eventos/0000{01..16}*.md | sort | uniq -c` dá
`agente-2` 8, `agente-3` 2, `agente-4` 5, nenhum `agente-1` (`ls eventos` vai de
`000001-tarefa-criada.md` a `000016-tarefa-transicao.md` antes desta rodada).
Scripts do crítico no scratchpad da sessão, pasta `agente-1-T-157/`
(`adversarial.js`, `adversarial2.js`); nada escrito fora dele e deste parecer.

## Contrato e execução

**Prometido** (critério de morte reescopado, 4 ramos): a cláusula estreita (1); não inviabiliza
a forma de T-152 (2); a condição de congelamento nova cobre os quatro caminhos de T-152 contra o
manifesto real, com tabela e comando (3); o ramo 3 não é obtido afrouxando o 1 (4).

**Reproduzido.**

- `node outbox/codigo/medir-cobertura-t157.js bundle` (cwd `research/tarefas/T-157`) → saída
  `diff` contra `outbox/tabelas/cobertura-t152.tsv`: **idêntica**. `c2_v1` SIM em 0 de 4,
  `c2_v2` SIM em 4 de 4, `c1` SIM em 3 de 4 (colunas lidas na saída por `cut`).
- `sha256sum` dos três artefatos bate com os digests do evento `000016`
  (`dede0985…`, `96feedb4…`, `60f83304…`).
- O manifesto e a `tarefa.md` de T-152 congelados no bundle são byte a byte os vivos
  (`sha256sum`: `bfd7a701…` e `73686ad2…` nos dois lados).

**Medido fora do bundle, o que a entrega declarou não medir (§6 Limites):**

- **existência na montagem dos dois caminhos de modo (c).** Montagem de T-152 fechou em
  `contexto_pronto` às 2026-09-05T04:08:29Z = 01:08:29 −03 (evento `000004` de T-152).
  `git log --diff-filter=A --format='%h %ci'`: `research/ferramentas/busca-literal.js` entra em
  `63f54ca5` 01:15:41 −03; `research/testes/busca-literal.test.js` em `0a2ca488` 01:39:58 −03.
  Os dois nasceram **depois** da montagem: o modo (c) é o correto para ambos.
- **a transcrição dos anexos é dos bytes reais, não só autoconsistente.**
  `git show 863fbb64:<caminho> | sha256sum` (`863fbb64` = último commit antes da montagem,
  01:07:01 −03): `package.json` → `efaf2c78…ca8c`, `test/run.js` → `1f5ec126…5a10`, iguais aos
  sha256 declarados nos ANEXOS A e B do manifesto de T-152.

**Lacuna:** nenhuma no que o ramo 3 pede. O 4 de 4 se sustenta também nas duas premissas que a
entrega deixou ao revisor.

## Achados

### 1. `menor` — o modo (b) confere a transcrição contra o sha256 declarado, não contra o disco: hash falso autoconsistente passa

Caso `A2` de `adversarial.js`: adulterei a transcrição do ANEXO A (`"primos"` → `"primoz"`) e
troquei o sha256 declarado pelo da transcrição adulterada. Resultado do instrumento:
`modo a-refs+anexo`, `anexo_confere SIM`, `c2_v2 SIM`. A redação de 2b ("a transcrição,
reconstruída, confere com esse `sha256`") é satisfeita pelo mesmo caso — ela pede coerência
interna, não identidade com o arquivo no instante da montagem.

**Por que é `menor` e não mais:** não abre autoridade nova. Com hash falso o caminho continua
precisando do `## Objetivo` e da lista fechada; o que se perde é a garantia de linha de base
(o que a execução mudou). No caso real de T-152 os hashes batem com o git (acima), então a
conclusão 4/4 não muda. Também não é o afrouxamento que o ramo 4 nomeia ("referência não
resolvida **sem** sha256 pinado"): o sha256 está pinado.

**Menor conserto:** que 2b nomeie o comando de conferência contra o disco, como 2c já nomeia o
`git log` — p.ex. o sha256 tem de bater também com `git show <commit da montagem>:<caminho>`.

### 2. `menor` — 2c lê "não aparece em `## Exclusoes`" literalmente, e uma exclusão em glob cobre um dos caminhos novos

A `## Exclusoes` de T-152 tem a linha `research/testes/*.test.js (nucleo, operacao, painel,
planejar, rag-piloto, zeladoria)`. Por glob, ela casa `research/testes/busca-literal.test.js`;
por string, não (`adversarial2.js`, caso `A10`: ocorrência literal 0, glob presente `true`).
O instrumento e a entrega usam a leitura literal, e o parêntese enumerativo sustenta essa
leitura neste manifesto. Mas a cláusula não diz qual leitura vale, e um manifesto futuro com
glob sem enumeração deixaria o revisor sem regra.

**Menor conserto:** dizer em 2c se "aparece" é ocorrência literal do caminho ou casamento por
padrão.

### 3. `menor` — o teste de inexistência de 2c (`git log --diff-filter=A`) não vê arquivo não rastreado

Caso `A7` (`adversarial2.js`): pus `lib/legado.js` — existente, adicionado em `ccd6558a`
2026-08-21 — na lista fechada e no `## Objetivo`, fora das três seções. O instrumento devolve
`modo b-novo`, `c2 SIM`: ele **não** distingue existente de novo, e a entrega declara isso
(§6). A cláusula, por texto, reprova o caso (o `git log` mostra adição anterior, então vale 2b,
e não há bytes). O vão que sobra é o de arquivo presente no disco e **não rastreado** (ignorado
pelo git, ou criado entre o último commit e a montagem): `git log` não o vê e ele passaria por
novo.

**Menor conserto:** que 2c aceite a inexistência por `git log` **e** pela ausência no disco
registrada na montagem, ou declare o limite.

Nenhum dos três altera a conclusão da entrega; os três são de redação da cláusula proposta.

## Explicação rival

**Rival 1: "4/4 é artefato do instrumento — o script decide o modo pela seção onde o caminho
aparece, então qualquer caminho ausente vira 'novo' e passa".** Verdadeira sobre o
instrumento (caso `A7` acima), falsa sobre o resultado: a existência dos dois caminhos de modo
(c) foi medida por `git log` e eles são de fato novos; os dois de modo (b) foram medidos contra
os blobs reais. O 4/4 sobrevive sem depender do atalho do script.

**Rival 2: "a redação nova cobre 4/4 porque virou permissiva".** Testada pelos casos que o ramo 4
e a ordem nomeiam, com o próprio script sobre manifestos derivados do de T-152
(`adversarial.js`, `adversarial2.js`):

| caso | o que é | esperado | `c2_v2` |
|---|---|---|---|
| A1 | transcrição adulterada, sha256 original | NAO | NAO |
| A3 | anexo sem sha256 declarado | NAO | NAO |
| A4 | caminho existente em `## Arquivos` sem sha256 | NAO | NAO |
| A5 | caminho inexistente citado em `## Referencias nao resolvidas` | NAO | NAO |
| A6 | caminho inexistente citado em `## Exclusoes` | NAO | NAO |
| A8 | caminho no `## Objetivo` só como assunto, fora da lista fechada | NAO | NAO |
| A9 | referência não resolvida na lista fechada, sem anexo | NAO | NAO |
| A2 | hash falso autoconsistente | NAO se 2b exigisse o disco | **SIM** (achado 1) |
| A7 | existente fora das três seções, como se fosse novo | NAO pelo texto (`git log`) | SIM no script (achado 3) |

Mais os quatro controles da própria entrega (1 positivo, 3 negativos), reproduzidos. A rival
cai: a cláusula reprova as formas de afrouxamento que o ramo 4 enumera.

## O que não caiu

1. **Ramo 3:** 4 de 4, reproduzido byte a byte, e as duas premissas fora do bundle conferidas
   por `git log`/`git show` (acima).
2. **Ramo 4, a trava:** a condição 1 **não** foi afrouxada para cobrir `test/run.js` — a coluna
   `c1` dá NAO para ele e a entrega assume a consequência (§5) em vez de aceitar "nas
   instruções". Casos A8 e A9 confirmam que nem "assunto no objetivo" nem "referência sem sha"
   passam.
3. **Ramo 1:** estreita — o próprio precedente perde autoridade escrita para `test/run.js`.
4. **Ramo 2:** a forma de T-152 continua possível (4/4 no congelamento; o custo a mais é nomear
   os caminhos no `## Objetivo`).
5. **A anomalia contra `RC-T-157` procede.** `sed -n '/^## Objetivo/,/^## /p'` sobre
   `research/tarefas/T-152/tarefa.md` (vivo e congelado, mesmo sha256) e `grep -c -F`:
   `test/run.js` 0, `run.js` 0, `busca-literal.js` 1, `busca-literal.test.js` 1,
   `package.json` 1, `npm test` 1. O item 1 de "O que não caiu" de `RC-T-157` ("o `objetivo`
   nomeia os quatro caminhos") está errado para `test/run.js`. Isso não salva nem derruba o
   achado bloqueante de `RC-T-157`, que era sobre a condição 2.
6. **Pergunta 10 (seleção de fontes):** as exclusões de `bundle/prova-contexto.md` (eventos
   antigos, `montar-contexto.js`, código de T-152, RC-T-150/152, OP-844, logs) não medem a
   cobertura por seção por outro caminho; `## Referencias nao resolvidas` está vazia. A única
   coisa que o bundle não podia dar — o disco da montagem — foi declarada como limite e medida
   aqui.
7. **Nada escrito fora da `outbox/`**: `ls -R outbox` mostra só `resultado.md`, `codigo/` e
   `tabelas/`.

**Efeito sobre `RC-T-157`:** o achado bloqueante (condição 2 não satisfeita por nenhum dos
quatro caminhos) caiu com a redação nova, medida acima. Fechado por `resolver` nesta rodada.

## Oportunidades

- Sem `outbox/propostas.md` nesta entrega: nada a confirmar pela porta `PROPOSTAS_PENDENTES`.
- Os três achados `menor` são de redação de uma cláusula **ainda não promovida**; registram-se
  aqui para quem promover `agente-cientifico.md` §9.7 (norma de nível 2). Não abro oportunidade
  separada: o portador é este parecer, alvo T-157.
