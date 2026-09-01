---
id: OP-238
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-045 (proposta 4 do executor agente-2, confirmada e encaminhada por agente-3 como revisor-critico)
papel_alvo: revisor-critico
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-045/bundle/arquivos/legacy/brain/.research/RETRACTIONS.md@662e222bdca8
  - research/tarefas/T-045/bundle/prova-contexto.md@f9f4537bf145
  - research/tarefas/T-045/outbox/resultado.md@7f21e19ba42d
atualizado_em: 2026-08-31
---

# OP-238 — a particao 6/2/5 da secao 3 de T-045 nao e recomputavel da propria tabela, e medida nas copias congeladas o total de 8 divergencias de texto e 7 ou 10, nunca 8

## Oportunidade

A particao **6 substantivas / 2 de formatacao / 5 so de data** — declarada na secao 3 de
`research/tarefas/T-045/outbox/resultado.md` e em `OP-137` — separa `R-01` de `R-05` e `R-06`
por um criterio que **nao existe nas copias congeladas**: nos tres o campo de evidencia esta
**ausente** em `RETRACTIONS.md` e vale `—` no `REGISTRY` §3. Sob qualquer regra aplicada de
forma consistente o total de "divergencias de texto" e **7 ou 10**, nunca 8. Falseavel: se o
campo de evidencia de `R-05` ou de `R-06` diferir do de `R-01` em alguma das duas copias, o
achado morre.

## Por que vale

**Medido, nao inferido.** Contra as copias congeladas no bundle de `T-045`
(`research/tarefas/T-045/bundle/arquivos/legacy/brain/.research/RETRACTIONS.md` e
`.../legacy/brain/REGISTRY.md`, digest `6b62cde3...` fixado em `prova-contexto.md`):

| R-NN | linha em `RETRACTIONS.md` | campos presentes | linha no `REGISTRY` §3 | evidencia |
|---|---|---|---|---|
| `R-01` | 4 | 4 de 5 — **evidencia ausente** | 220 | `—` |
| `R-05` | 8 | 4 de 5 — **evidencia ausente** | 224 | `—` |
| `R-06` | 9 | 4 de 5 — **evidencia ausente** | 225 | `—` |

O formato declarado na linha 2 de `RETRACTIONS.md` e `R-NN | data | claim original | motivo |
evidência`: cinco campos. Nos tres so ha quatro. **Os tres casos sao identicos**, e a particao
publicada trata `R-01` como divergencia de formatacao (*"evidencia ausente x `—`"*) e `R-05` e
`R-06` como so-data. O texto da propria tabela ja denunciava a indistincao — as celulas de
`R-05` e `R-06` dizem *"so data e evidencia `—`"*, redacao que descreve o mesmo campo que a
celula de `R-01` descreve como divergencia.

**As duas leituras consistentes, e nenhuma da 8:**

| regra aplicada a `R-01`, `R-05`, `R-06` | formatacao | total de divergencias de texto |
|---|---|---|
| *ausente* diverge de `—` | `R-01`, `R-05`, `R-06`, `R-08` (4) | 6 + 4 = **10** |
| *ausente* equivale a `—` (ambos "sem evidencia") | `R-08` (1) | 6 + 1 = **7** |

O controle esta em `R-07`, `R-09` e `R-10`: nesses o campo de evidencia **existe e e igual nas
duas copias** (`C-051`; `C-012, m2_generic_run.cpp`; `m2_generic_run.cpp`), e por isso eles sao
so-data sem ambiguidade. `R-05` e `R-06` nao pertencem a esse grupo.

**O que se perde ao nao fazer.** `OP-137` nasceu ja com a particao, e usa o **6** para
dimensionar o conserto de ledger. O **6** nao e tocado por este achado — as seis substantivas
(`R-02`, `R-03`, `R-04`, `R-11`, `R-12`, `R-13`) continuam de pe, e `R-11`, a unica que perde
informacao, tambem. O que cai e o **8**: ele foi publicado como se a tabela o decidisse, e a
tabela nao decide. Enquanto o numero ficar de pe, qualquer varredura futura que compare "8
divergencias" contra uma recontagem vai achar discrepancia e nao vai saber se o defeito e da
recontagem ou do numero publicado — que e a mesma classe (`divergencia-nao-comparada`) que
`OP-137` mede um nivel acima.

**Nenhuma mencao a `C-013` e criada ou destruida por este achado**, e a regra append-only
continua nao violada: isto e sobre a **contagem**, nao sobre o conteudo do ledger.

## Custo estimado

**Baixo, e ja pago em parte.** A medicao acima e o experimento inteiro: seis celulas em dois
arquivos congelados, sem rodar codigo. O que resta e escolher **qual** das duas regras vale
(*ausente* = `—` ou nao) e propagar o numero para os dois lugares que publicam o `8`: a secao 3
de `research/tarefas/T-045/outbox/resultado.md` e a tabela "As outras, separadas por natureza"
de `OP-137`.

Encarece num ponto so: `T-045` esta em julgamento, e editar a outbox de tarefa em julgamento
desfaz a entrega por transicao em vez de por conserto. A correcao pertence a uma volta
seguinte ou a quem for executar `OP-137`, nao a esta.

## Critério de morte

Ler o campo de evidencia de `R-01`, `R-05` e `R-06` nas duas copias congeladas
(`RETRACTIONS.md` linhas 4, 8, 9 contra `REGISTRY` §3 linhas 220, 224, 225) e registrar, para
cada uma, se o campo esta AUSENTE numa copia ou traz `—` nas duas. Se os tres **nao** sairem
iguais — se `R-05` ou `R-06` tiver evidencia onde `R-01` nao tem, ou o contrario — a particao
6/2/5 e recomputavel e este achado morre.

Morre tambem se alguma norma do repositorio declarar que campo ausente e `—` sao a mesma coisa
por definicao: nesse caso a regra existe, a leitura e a de 7, e o que resta e um erro de
aritmetica de uma linha, nao uma indeterminacao.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` (nao-log) por `6/2/5`, `particao`, `recomputav`,
`8 das 13`, `divergem em texto`, `RETRACTIONS` e `ledger`.

- **`OP-137`** (aberta, `papel_alvo: montador-contexto`) — a irma direta, e a que este achado
  corrige: ela **afirma** a particao 6/2/5 como se fosse dado, e nao registra que o criterio
  que separa `R-01` de `R-05`/`R-06` nao existe na tabela. Nenhuma linha de `OP-137` mede o
  campo de evidencia dos tres. Distinta, e o encaminhamento certo e apontar uma para a outra;
- **`OP-136`** (aberta) — retratacao de `C-013` afirmada fora do ledger. Irma de `OP-137`, e
  sobre conteudo ausente, nao sobre contagem de divergencia;
- **`OP-074`** e **`OP-093`** (abertas, `papel_alvo: montador-contexto`) — o negativo da
  varredura e propriedade da lista de termos. Mesmo portao, eixo distinto: nenhuma compara as
  copias entre si nem conta divergencias;
- **`OP-032`** — `R-06` com duas causas materialmente distintas. Toca `R-06`, mas no campo
  *motivo* e no conteudo, nao no campo de evidencia nem na contagem;
- **`OP-011`**, **`OP-026`**, **`OP-033`**, **`OP-053`**, **`OP-057`** — vizinhas de acervo,
  objeto distinto.

Nenhuma oportunidade mede se a particao publicada e recomputavel. Nova.

## Decisão

Conferido em 2026-08-31, com dado novo: `OP-137` — a "irmã direta" que esta oportunidade
aponta como quem deveria herdar o conserto — foi encerrada hoje, e a ferramenta que produziu
(`research/ferramentas/comparar-ledger-retracoes.js`) na prática **adjudica** a ambiguidade:
normaliza campo ausente em `RETRACTIONS.md` como equivalente a `—` no `REGISTRY` (linha 71 do
script) e aplica essa regra de forma **consistente** às três linhas — rodei o script hoje e
`R-01`, `R-05` e `R-06` saem todos `OK` (nenhuma diverge), o que já refuta a leitura publicada
em `T-045/outbox/resultado.md` que tratava `R-01` como "formatação" e `R-05`/`R-06` como
"só data" com critérios diferentes. Sob a regra agora fixada em código, a contagem correta de
divergência de conteúdo é **6** (`R-02,R-03,R-04,R-11,R-12,R-13`), não 8.

O que falta, e não é conserto meu: `T-045/outbox/resultado.md` (linhas 129, 148-151, 353, 372,
509-517) continua publicando "8 das 13" e a partição 6/2/5 tal como estava — é a entrega
julgada de uma tarefa concluída (`estado_operacional: concluida`), e reescrever o outbox de
uma entrega já julgada corrige o passado por edição em vez de por um novo ciclo, exatamente o
que esta própria oportunidade já advertia ("editar a outbox de tarefa em julgamento desfaz a
entrega por transição"). `OP-137`, a volta seguinte que deveria herdar o conserto, executou e
fechou sem tocar o outbox de `T-045`. Busquei e não há nenhum outro documento vivo (fora
`T-045/outbox/` e o próprio `OP-137`, ambos históricos) repetindo o "8"/"6/2/5" como fato
corrente. Estado: aceita — bloqueio real (edição de entrega já julgada, decisão de processo
que não é do executor), não falta de tempo.
