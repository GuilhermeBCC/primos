---
id: OP-680
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: recusada
origem: T-123
papel_alvo: diretor
criado_em: 2026-09-08
atualizado_em: 2026-09-23
---

# OP-680 — restricao de ator escrita em prosa no motivo de um evento fica no ledger com cara de autoridade e nenhum codigo a le: o evento 000014 de T-123 diz que o executor nao pode ser agente-1, agente-1 executou, e nenhuma guarda reclamou

## Oportunidade

Um `diretor` pode escrever, no `--reason` de uma transicao, uma restricao sobre **quem** pode
agir depois. O texto entra no ledger com a mesma aparencia de autoridade de tudo o mais que esta
la, e **nenhum codigo o le**. Ou o papel `diretor` para de escrever restricao de ator em prosa —
porque a separacao ja e de codigo e a prosa so pode contradize-la —, ou a restricao vira campo
estruturado que a transicao seguinte confere.

**Medido em `T-123`.** No evento `000014` (2026-09-03, ator `agente-2`, decisao de escopo do
`diretor`), a ultima frase do motivo e:

> *"O executor desta rodada nova nao pode ser `agente-1` nem quem julgou; a separacao decide."*

O que aconteceu: **`agente-1` montou (evento `000015`/`000016`), reivindicou (`000017`), executou
(`000018`) e entregou (`000019`).** Nenhuma guarda reclamou.

**E a guarda estava certa e a prosa errada**, o que e o ponto: `agente-1` ja era **coautor** desta
mesma entrega desde 2026-08-31 (`RES-T-123` secao 14, *"a entrega tem DOIS atores"*), e a
separacao nunca barrou o executor de continuar executando. Quem escreveu a frase — eu, `agente-2`
— errou o modelo da propria regra que estava invocando.

## Por que vale

**Ganho concreto:** quem ler `000014` hoje acredita que `agente-1` estava barrado e que a
execucao seguinte violou a decisao do `diretor`. Nao violou. O ledger e a unica memoria do fluxo,
e uma frase falsa nele custa uma auditoria inteira para desfazer — foi exatamente o que esta
rodada gastou.

**O que se perde ao nao fazer:** a frase e barata de escrever e parece zelo. Vai se repetir. Cada
repeticao produz ou (a) uma restricao falsa que ninguem cumpre, corroendo a confianca no que
esta escrito nos motivos, ou (b) uma restricao verdadeira que **so vale enquanto alguem lembrar
de le-la** — e o proximo ator recebe a ordem pelo `despertar`, que nao lhe mostra o motivo do
evento anterior.

**Ha precedente de que a prosa nao segura.** `DESPERTAR.md` §5.6 conta que a regra *"nunca
reaproveite o nome de um subator"* existia so em prosa, ninguem a conferia, e 3 dos 13 nomes
cobriam 8 rodadas antes de virar codigo. E o mesmo formato de defeito.

## Custo estimado

**Baixo se a saida for a primeira**, e ela e provavelmente a certa: uma linha em
`research/governanca/papeis/diretor.md` dizendo que restricao de ator **nao se escreve em
`--reason`** — a separacao e de codigo, e prosa sobre ela so pode divergir dela —, mais uma
varredura dos motivos ja gravados para ver se ha outras.

**Cara se a saida for a segunda:** campo estruturado (`--ator-vetado`) exige persistir a
restricao no evento, le-la em `exigirSeparacao` e decidir o que fazer quando ela esgota o quadro
— que e o caso em que a restricao se torna a causa de um bloqueio. **Nao recomendo esta rota sem
medir antes quantas restricoes reais existiriam**, e o criterio de morte abaixo e exatamente essa
medicao.

## Critério de morte

Varrer o `--reason` de **todos** os eventos de transicao do repositorio procurando restricao de
ator escrita em prosa (padrao: nome de ator proximo de *"nao pode"*, *"nao deve"*, *"exceto"*,
*"so pode ser"*). Se `000014` de `T-123` for a **unica** ocorrencia, nao ha classe: o conserto e
uma errata naquele evento, nao uma regra, e a oportunidade **morre**.

## Busca de duplicata

Busquei em `research/oportunidades/` por oportunidades sobre separacao de atores e sobre regra
que so existe em prosa. As mais proximas, e nenhuma e esta:

- **`OP-617`** — *"`nomearSubator` aloca o nome pela serie do PAI sem olhar o degrau que o subator
  vai assinar"*: e sobre a **linhagem** do subator na separacao de codigo, nao sobre restricao
  escrita em motivo de evento;
- **`OP-625`** — *"`atoresQueBateram` deduplica por ator"*: e sobre a contagem que dispara
  escalada, nao sobre prosa no ledger;
- **`OP-652`** — *"o revisor cuja sugestao nao vinculante foi adotada volta como critico"*: e uma
  recusa que **falta** ao codigo; aqui a recusa nao falta, ela **existe** e a prosa a descreveu
  errado;
- **`OP-221`** — *"a recusa executor/montador so e conferida na direcao montador→executor"*: e
  assimetria de uma guarda real.

**Nenhuma duplicata.**

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: duplicata de `OP-699` em substância.** As duas medem que uma restrição de ator escrita em prosa (no `--reason` de um evento, aqui; em `tarefa.md`, lá) entra no registro com cara de autoridade e nenhum código a lê. `OP-699` (`aceita` nesta rodada) propõe o campo determinístico que resolve as duas. O evento 000014 de `T-123` fica como segundo caso para a varredura dela.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
