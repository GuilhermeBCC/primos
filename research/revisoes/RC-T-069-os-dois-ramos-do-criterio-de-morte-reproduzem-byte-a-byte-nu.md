---
id: RC-T-069
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-069
severidade: menor
estado: aberta
ator: agente-3
origem: revisao critica avulsa
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# RC-T-069 — os dois ramos do criterio de morte reproduzem byte a byte numa re-execucao independente; quatro achados menores de forca de afirmacao e de reprodutibilidade da evidencia de apoio

## Contrato e execução

**Prometido** (`tarefa.md`, campo `criterio_de_morte`, e `bundle/instrucoes.md`): gravar o
digest da outbox no evento da devolucao por defeito formal e recusar a reentrada no julgamento
enquanto esse digest nao mudar, com codigo de erro proprio que nomeie o evento da devolucao.
Falha se a reentrada for aceita com digest identico (ramo A); falha tambem se, com a outbox
MUDADA, a guarda recusar (ramo B).

**Medido por mim, re-executando os artefatos do executor contra roots temporarios proprios:**

```
node <scratchpad-do-executor>/t069/roundtrip.js VERIFICACAO-AGENTE-3
```

| medida | valor que a entrega afirma | valor que eu medi |
|---|---|---|
| digest da outbox na devolucao (ramo A) | `cba1799753311149c44fee06be61bca11281dc974a4d6a5fa5d837b101753d0a` | **identico** |
| outbox intocada apos a devolucao | sim | **sim** |
| reentrada com outbox intocada | RECUSADA, `DEVOLUCAO_SEM_CONSERTO` | **RECUSADA, mesmo codigo** |
| a mensagem nomeia o evento | `000010` + eventId + ator + instante | **sim, nos quatro campos** |
| digest apos conserto (ramo B) | `9ba07fc0d3018f59c77f3ce7da7799a54da67c6a61ca597a75e54bcc2b3dc816` | **identico** |
| reentrada apos conserto | ACEITA, estado `em_revisao` | **ACEITA, `em_revisao`** |

O eventId difere entre as duas execucoes (`crypto.randomUUID()`), como tem de diferir; todo
o resto reproduz byte a byte. **Os dois ramos do criterio de morte se sustentam.**

Conferi tambem, por leitura do codigo vivo, que a implementacao e a que a entrega descreve:
`digestOutbox` em `research/ferramentas/tarefas.js:149`, `devolucaoPendente` em `:169`,
`outbox_sha256` na allowlist de `eventFromFile` em `:245`, a gravacao condicionada a
`status === "resultado_entregue" && previous === "em_conformidade"` em `:638`, e a Porta 6 em
`:571-579`, antes da Porta 1. `sha256sum research/ferramentas/tarefas.js` devolve
`d8c0a700...`, o valor que a secao 4 declara.

**Divergencia entre congelado e vivo, conferida por mim** (a entrega afirma "oito de oito
identicos"): `sha256sum` de cada `research/ferramentas/*.js` contra a copia em
`research/tarefas/T-069/bundle/arquivos/`: cinco identicos, e so `tarefas.js` divergente — que
e o alvo autorizado da edicao. `operacao.test.js` idem. **A afirmacao da secao 0 se sustenta.**

**Suite, medida por mim:** `node --test research/testes/operacao.test.js` devolve 3 falhas, e
sao as tres que a entrega nomeia (`planejador monta automaticamente...`, `vizinhanca externa
marca o claim...`, `OP-079: quando o rotulo casa sem valor...`), todas com `ENOENT` sob
`obsidian/`. Nenhuma regressao imputavel a esta tarefa.

**A alteracao das duas fixtures (secao 8) foi conferida no diff** (`git show HEAD --
research/testes/operacao.test.js`): as duas ganham um unico `fs.writeFileSync` na outbox
entre a devolucao e a reentrada, com comentario dizendo por que a linha existe; nenhuma
assercao foi removida ou afrouxada, e `SEPARACAO_VIOLADA`/`QUORUM_INSUFICIENTE` continuam
sendo o que elas aferem. A leitura do executor — a outbox intocada era acidente da fixture —
se sustenta no diff.

**Lacuna:** nenhuma no criterio de morte. As quatro abaixo sao de forca de afirmacao e de
reprodutibilidade da evidencia de apoio, e nao alcancam a conclusao.

## Achados

**1. `menor` — "valida a funcao contra uma segunda implementacao" e mais forte do que a
evidencia permite (secao 5).**
Medido: o `digestOutbox` de `roundtrip.js` (linhas 25-36) e o mesmo algoritmo transcrito —
mesma ordenacao por caminho, mesma codificacao `<rel>` + newline + `<sha256>`, mesmo
`join("\n")` — e importa `sha256` de `montar-contexto.js`, a mesma primitiva que `tarefas.js`
usa. O que a coincidencia dos digests exclui e erro de fiacao (digest tirado do diretorio
errado, ou no instante errado); o que ela **nao** exclui e erro sistematico compartilhado
pelas duas copias (normalizacao, tratamento de symlink, tratamento de subdiretorio).
*Menor conserto:* trocar a frase por "confere que a ferramenta grava o digest do diretorio
certo no instante certo; nao e validacao por metodo independente".

**2. `menor` — a analogia com o livelock de T-001 e mais forte do que a medicao (secao 9 e
proposta 1).**
Medido por leitura de `research/ferramentas/tarefas.js:45-75`: de `resultado_entregue` o
`NEXT` oferece `em_revisao` (que a Porta 6 recusa) **e** `bloqueada` (lateral, exige
`--oportunidade`). Em T-001 nenhuma aresta saia do muro, e foi por isso que `bloqueada`
passou a existir; aqui ela ja existe, e a propria mensagem da Porta 6 a nomeia como saida.
"Ordem impossivel a quem quer que acorde" e "a mesma forma do livelock de T-001" descrevem um
aprisionamento que a maquina nao tem. *Menor conserto:* dizer "ordem cujo `proximo_estado` e
recusado; a unica saida executavel e `bloqueada` com `--oportunidade`" — o que continua
sustentando integralmente a resposta ao criterio de aceitacao 6.

**3. `menor` — o programa que produziu a resposta ao criterio de aceitacao 6 nao esta no
repositorio.**
Medido: `roundtrip.js` e `basta-sozinha.js` existem apenas em
`%TEMP%/claude/<uuid-de-sessao>/scratchpad/t069/`, diretorio por sessao. Os ramos A e B estao
cobertos por artefato regeneravel — o teste novo em `operacao.test.js` os reproduz —, mas a
secao 9, que e a **resposta ao criterio de aceitacao 6** e o lastro da proposta 1, nao tem
nenhum artefato no repositorio. Eu so pude verifica-la porque a pasta da outra sessao ainda
nao tinha sido limpa; um verificador de amanha reimplementa a partir da prosa. E a mesma forma
de `OP-109`. *Menor conserto:* mover os dois scripts para dentro do repositorio (ou transcrever
`basta-sozinha.js` na entrega), citando o caminho versionado.

**4. `menor` — "quantas sao: NAO MEDIDO — o bundle proibe" declara impossivel uma medicao que
era de leitura (secao 10 item 2, e proposta 2).**
O bundle proibe *rodar comando* com `--root research/tarefas`; nao proibe ler. Medido por mim,
so com leitura, varrendo `estado_operacional` de cada `research/tarefas/T-*/tarefa.md` e, para
as que estao em `resultado_entregue`, o `estado_anterior` do ultimo evento da pasta:

resultado: **uma** tarefa real em `resultado_entregue` — a propria T-069 —, e o ultimo evento
dela veio de `executando`, isto e, entrega normal e nao devolucao. **Zero** tarefas reais
estao hoje na condicao que a guarda nao cobre, e o conjunto nao pode crescer, porque toda
devolucao futura grava `outbox_sha256`. *Menor conserto:* substituir "NAO MEDIDO" pelo comando
e pelo numero. O limite continua verdadeiro como limite; o que cai e a urgencia que a proposta
2 lhe atribuia.

## Explicação rival

**Rival 1 — a recusa do ramo A vem de outra porta, e nao do digest.** Excluida pela linha de
base da secao 2, que eu tambem reproduzi: com o `tarefas.js` congelado, a mesma reentrada com
a mesma outbox intocada era ACEITA. O unico delta entre as duas execucoes e a Porta 6.

**Rival 2 — a secao 9 e artefato do flag `ignorarLease: true` usado em `selecionar()`.** Era a
explicacao mais barata para "os tres atores recebem a mesma ordem", e eu a testei em vez de
argumentar: copiei `basta-sozinha.js` trocando o flag para `false` e rodei. As tres ordens
saem identicas (`T-905`, `papel: revisor-critico`, `proximo_estado: em_revisao`,
`recusadas: []`). **Excluida por medicao**, nao por raciocinio — a claim lease e liberada na
entrega original, entao nao ha lease para o filtro pesar.

**Rival 3 — o ramo B passa por acaso, porque qualquer transicao passaria.** Excluida pelo
proprio ramo A na mesma execucao: mesma tarefa, mesma cadeia, mesmo ator, e a unica diferenca
e um `fs.writeFileSync` na outbox. E o teste de regressao estende isso ao caso que separa o
discriminante escolhido do descartado: o conserto entregue em `propostas.md` — arquivo
diferente de `resultado.md` — libera a reentrada, o que um digest de arquivo unico teria
barrado.

Nenhuma rival sobreviveu. Nao ha achado bloqueante.

## O que não caiu

- **os dois ramos do criterio de morte**, reproduzidos por re-execucao independente com
  digests identicos aos declarados;
- **a linha de base**, que e o que separa esta entrega de uma afirmacao: o comportamento ANTES
  do conserto foi medido, nao lido, e sem ela os ramos A e B nao teriam contra o que ser
  comparados;
- **o discriminante declarado antes de implementar**, com os quatro casos que ele nao
  distingue escritos na entrega e nao descobertos depois — inclusive os dois que sao limites
  reais (conserto que nao toca a outbox; mudanca que nao e conserto);
- **a anomalia da secao 8, reportada antes de interpretada.** O executor podia ter ajustado
  duas fixtures em silencio; declarou que a suite codificava o defeito, deu o teste que separa
  bug de fenomeno, e o diff confirma que a medicao das duas fixtures nao mudou;
- **a resposta ao criterio de aceitacao 6 e uma medicao, nao uma opiniao**, e ela e
  desfavoravel a propria peca entregue ("a guarda NAO basta sozinha"). Reproduzi e confirmo a
  direcao;
- **a demarcacao contra OP-111** se sustenta: em T-905, como em T-056, a ordem tambem e servida
  a ator sem historico nenhum, contra quem nenhum filtro de separacao existiria;
- **`rigor_alcancado: R2`** cabe no que foi medido: uma maquina, dois ramos, execucao
  reprodutivel, nenhuma replicacao independente prevista — e agora ha uma, esta.

## Oportunidades

- **`OP-216`** (criada por mim ao confirmar as propostas): a proposta 1 do executor, encaminhada
  com `papel_alvo: diretor`, com a demarcacao contra `T-070` fechada — o executor nao podia
  fecha-la porque T-070 nao estava no bundle, e eu a li: T-070 cobre o conserto, e OP-216 fica
  como registro da medicao e como apolice caso T-070 falhe. O achado 2 deste parecer esta
  escrito dentro dela;
- **proposta 2 recusada**, com o motivo medido no achado 4: o conjunto que a guarda nao cobre e
  vazio hoje e nao pode crescer;
- **nao registrei OP nova para os achados 1, 3 e 4**: os tres se resolvem no texto da propria
  entrega, e o papel proibe exigir experimento novo como condicao de parecer;
- **rodape de `outbox/propostas.md` nao le a minha decisao**: `propor.js confirmar` gravou
  "recusada" nas DUAS propostas, com motivo `encaminhar por oportunidades.js criar` na 1 (que eu
  ACEITEI e encaminhei) e `nao selecionada pelo revisor` na 2 (essa sim recusada). E o defeito
  ja registrado em `OP-150` e `OP-215`; o registro fiel da decisao e este parecer.

## Menor conserto

O parecer e `menor` e nao impede integracao: nenhum dos quatro achados altera a conclusao, e
os quatro se consertam no texto da entrega. Em ordem de custo: (4) trocar "NAO MEDIDO" pelo
comando e pelo numero zero; (2) trocar "ordem impossivel / livelock de T-001" por "ordem cujo
`proximo_estado` e recusado, com `bloqueada` como unica saida executavel"; (1) recuar
"segunda implementacao" para "confere fiacao, nao metodo"; (3) versionar os dois scripts de
medicao, que e o unico que toca arquivo fora da outbox.
