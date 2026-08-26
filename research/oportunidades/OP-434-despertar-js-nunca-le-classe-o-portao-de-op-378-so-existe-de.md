---
id: OP-434
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-104 (montagem, agente-2)
papel_alvo: diretor
criado_em: 2026-08-26
medido_em:
  - research/ferramentas/despertar.js@c233fe14ea8e
  - research/ferramentas/propor.js@cb07b151b828
  - research/oportunidades/OP-378-tarefas-de-pesquisa-nova-ficam-congeladas-enquanto-o-passivo.md@5ceb8573e2ec
  - research/tarefas/T-104/tarefa.md@719dd7be9536
atualizado_em: 2026-08-26
---

# OP-434 — despertar.js nunca le classe: o portao de OP-378 so existe depois dos ramos de tarefa, entao com o congelamento ativo as 9 tarefas despachaveis sao todas classe pesquisa e nenhuma e barrada, enquanto propor.js barra a mesma classe na admissao

## Oportunidade

`despertar.js` decide **toda** ordem de tarefa sem nunca ler `classe`: `grep -c "classe"
research/ferramentas/despertar.js` devolve **0**, contra **10** em `propor.js`. O
congelamento de `OP-378` existe no arquivo (`congelamentoPesquisaAtivo`, `despertar.js:322`),
mas so e consultado em `despertar.js:599`, `618`, `626` e `643` — os quatro ramos de **lab**
(orfaos e curadoria). Os ramos de **tarefa** terminam antes: as faixas de `PRIORIDADE`
(`:345`), o muro, `bloqueadas` (`:546`) e `falhasNaoAbsorvidas` (`:576`) todos retornam
acima da linha `597`, onde a flag e calculada. O portao so e alcancado quando a fila de
tarefas ja esta vazia.

O unico ramo de tarefa que cita `OP-378` (`:553`) nao e portao de admissao: ele suprime o
**re-despacho ao diretor** de tarefa que ja esta em `bloqueada` com aquela oportunidade.
Tarefa que saiu de `bloqueada` — por qualquer motivo — deixa de ser vista por ele.

## Por que vale

Medido hoje, 2026-08-26, com o congelamento **ativo**:

```
node -e "const d=require('./research/ferramentas/despertar.js');
         console.log(d.congelamentoPesquisaAtivo('research/tarefas'))"   -> true
```

E a fila despachavel, lida de `estado_operacional` e `classe` em cada `tarefa.md`:

| tarefa | estado_operacional | classe |
|---|---|---|
| `T-074` | `contexto_pendente` | `pesquisa` |
| `T-078` | `montando_contexto` | `pesquisa` |
| `T-092` | `reivindicada` | `pesquisa` |
| `T-100` | `reivindicada` | `pesquisa` |
| `T-104` | `montando_contexto` | `pesquisa` |
| `T-105` | `contexto_pendente` | `pesquisa` |
| `T-107` | `contexto_pendente` | `pesquisa` |
| `T-108` | `contexto_pendente` | `pesquisa` |
| `T-109` | `contexto_pendente` | `pesquisa` |

**9 de 9 sao `classe: pesquisa`, e nenhuma e barrada.** Duas delas — `T-092` e `T-100` —
estavam com lease **viva** no instante desta medicao (`agente-3` ate 06:48:48Z, `agente-1`
ate 07:39:02Z, lidas em `recusadas` do mesmo despertar): pesquisa nova sendo executada
agora, sob congelamento aberto.

A assimetria e o achado. `propor.js:181` fecha a porta de **admissao** com exatamente a
comparacao que falta do outro lado:

```js
if (congelamentoPesquisaAtivo(tarefasRoot) && classe === "pesquisa") {
```

e o comentario que a introduz (`propor.js:130-131`) declara o pressuposto que esta medicao
desmente: *"OP-378 congelou pesquisa nova, mas a primeira implementacao so filtrava o
despacho"*. O despacho nao filtra. A porta de entrada da fila esta fechada e a porta de
saida esta aberta, entao o estoque congelado drena pela unica via que ninguem confere.

O proprio corpo de `OP-378` afirma o contrario do medido: *"`despertar.js` e `propor.js`
consultam o estado atual desta OP, novamente `aberta`, e portanto voltam a barrar despacho e
admissao de pesquisa nova."* Vale para `propor.js`; nao vale para `despertar.js`.

O custo ja foi pago nesta rodada: `T-104` foi servida a `agente-2` como pesquisa nova
(8 corridas, `~1h45m` a `~2h` declaradas na propria `tarefa.md`) com o congelamento ativo.

## Custo estimado

Baixo para o conserto, alto para o que ele evita. O conserto e um portao na selecao de
tarefa, simetrico ao de `propor.js:181`: com `congelamentoPesquisaAtivo(root)` verdadeiro,
tarefa de `classe: pesquisa` vai para `recusadas` com motivo nomeado em vez de virar ordem.
Duas decisoes de desenho ficam para o diretor e nao para quem conserta: (a) se o portao vale
tambem para tarefa **ja reivindicada** ou so para a que ainda nao comecou, e (b) se `classe`
ausente herda o default historico `pesquisa`, como `propor.js` ja decidiu.

## Critério de morte

Morre se, com `congelamentoPesquisaAtivo` verdadeiro, `selecionar` devolver `ordem: null`
ou ordem de `classe != pesquisa` para os tres atores (`agente-1`, `agente-2`, `agente-3`),
**e** as 9 tarefas da tabela acima aparecerem em `recusadas` com motivo citando `OP-378`.
Morre tambem, por outra via, se o dono retirar o congelamento ou o passivo operacional for
medido como esgotado: ai `OP-378` fecha e o portao ausente deixa de ter efeito — mas a
assimetria com `propor.js` permanece registrada para o proximo congelamento.

## Busca de duplicata

Executado `grep -rlin "congelamentoPesquisaAtivo\|OP-378" research/oportunidades
--include='*.md'`, descartando `.log.md`. Quatro arquivos: `OP-378` (a diretriz), o
agrupamento `OP-357-406-causas-raiz.md`, `OP-418` e `OP-422`.

`OP-418` (**encerrada**) e `OP-422` (**aberta**) sao a dupla proxima, e `OP-418` **cita
`despertar.js`** — `grep -cin "despertar"` devolve 6 nela e 1 em `OP-422`, entao a
separacao nao pode ser feita por ausencia de mencao. Ela e feita pelo objeto medido.

O objeto das duas e a porta de **saida** de `bloqueada`: `OP-418` que sair nao confere a
oportunidade citada no ultimo evento de bloqueio, `OP-422` que o conserto le so **um**
bloqueio quando ha duas causas. `OP-418:70-76` chega a oferecer ao diretor a alternativa
(b), *"portao mais fraco, so no `despertar.js`, que nao serve a ordem e a lista em
`recusadas` com o `OP-NNN` aberto"* — e a declara **inferior** a (a), que foi a escolhida:
o conserto que a encerrou esta em `tarefas.js` (`oportunidadeDoUltimoBloqueio`,
`BLOQUEIO_AINDA_ABERTO`), que e justamente o que `OP-422` mede como incompleto.

Mesmo a alternativa (b) de `OP-418`, se tivesse sido escolhida, **nao** cobriria o que esta
oportunidade mede: ela e por-tarefa e por-`OP-NNN`, ancorada no evento de bloqueio daquela
tarefa. O que falta aqui e por-**classe** e global — `classe: pesquisa` sob congelamento
ativo, independentemente de a tarefa ja ter sido bloqueada alguma vez. A diferenca e
verificavel na propria tabela acima: `T-105`, `T-107`, `T-108` e `T-109` estao em
`contexto_pendente` e nenhuma delas precisa de bloqueio vivo para ser despachada como
pesquisa nova, porque o despacho nunca compara `classe` — `grep -c "classe"
research/ferramentas/despertar.js` = **0**.

`OP-422` continua valendo por si e nao e substituida por esta: as duas podem ser consertadas
sem que a outra feche.

## Decisão

**Encerrada em 2026-08-26.** O mesmo estado de `OP-378` que fecha a admissão agora é
calculado antes da seleção de tarefas. Enquanto estiver aberto, tarefas `classe: pesquisa`
— inclusive legado sem classe explícita — entram em `recusadas`; `plataforma` e `migracao`
continuam servíveis. O portão vale também para tarefa já reivindicada: congelar o despacho
sem essa faixa deixaria exatamente a saída lateral medida nesta oportunidade.

Verificação: `node --test --test-name-pattern "OP-378 aberta|OP-434|OP-378: congelamento
barra proposta|OP-378: bloqueio" research/testes/operacao.test.js` passou com 4 testes e 0
falhas. A regressão cria pesquisa e plataforma simultâneas, serve apenas a plataforma com a
sentinela aberta e volta a servir a pesquisa quando a sentinela é encerrada.
