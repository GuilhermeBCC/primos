---
id: OP-312
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-083 (agente-2, despertar --reservar em 2026-08-20T20:0xZ)
papel_alvo: diretor
criado_em: 2026-08-20
atualizado_em: 2026-08-25
---

# OP-312 — a guarda executor != montador de tarefas.js:444 esta chaveada no ESTADO reivindicada e nao no degrau contexto_pronto -> reivindicada, e alcanca tambem devolvida -> reivindicada: o despertar serve a ordem de conserto ao executor original de T-083 e o --reservar estoura, gastando a rodada inteira

## Oportunidade

A recusa `executor != montador` de `research/ferramentas/tarefas.js:444` esta chaveada no
**estado de destino** `reivindicada`, e nao no **degrau** `contexto_pronto -> reivindicada` que
o comentario dela descreve. Como `devolvida -> reivindicada` (`NEXT.devolvida`) tambem chega a
`reivindicada`, a guarda dispara no conserto de defeito formal — e dispara **antes** da excecao
de devolucao instalada por T-070, que fica dezesseis linhas abaixo (`tarefas.js:459`) e nunca e
alcancada quando o executor original tambem foi o montador. Do lado da distribuicao, o filtro da
faixa `devolvida` em `research/ferramentas/despertar.js:316` compara `ator_devolucao` e
`ator_revisao` e **nao compara `ator_montagem`**, entao o despertar serve a ordem que a
transicao vai recusar.

Falseavel: se existir no repositorio qualquer caminho pelo qual `devolvida -> reivindicada` com
`ator === ator_montagem` passe sem edicao manual de evento, este achado morre.

## Medicao

Medido em `T-083` em 2026-08-20, e a medicao e o proprio incidente — a rodada de `agente-2`
terminou sem ordem.

- `node research/ferramentas/despertar.js --ator agente-2` devolveu `ordem.tarefa: T-083`,
  `ordem.papel: agente-cientifico`, `estado_atual: devolvida`, `proximo_estado: reivindicada`,
  `porque: "devolvida por defeito formal: o conserto e do executor, nao de um revisor"`, e
  `recusadas: []` — **zero recusas**. A projecao que faltava comparar estava preenchida no
  instante em que a ordem foi servida: `ator_montagem: "agente-2"`;
- `npm run research:despertar -- --ator agente-2 --reservar` imprimiu, em `stderr` e sem JSON
  nenhum, `[DESPERTAR] agente-2 montou o contexto desta tarefa e nao pode executa-la` —
  verbatim de `tarefas.js:445` — e saiu com `exit=1`. Depois da tentativa, `T-083` continua
  `status: devolvida`, `lease: null`: nada avancou;
- os eventos de `T-083` confirmam a coincidencia e que ela **ja tinha sido consumada**:
  `000004` (`montando_contexto -> contexto_pronto`) tem `ator: agente-2`; `000005`
  (`contexto_pronto -> reivindicada`) tem `ator: agente-3`; `000006` e `000007` (execucao e
  `resultado_entregue`) tem `ator: agente-2`. Ou seja: `agente-2` **executou T-083 inteira**
  pela porta de OP-269, e so agora, no conserto do que ele mesmo escreveu, a guarda o alcanca.
  A projecao final e `ator_montagem: agente-2`, `ator_entrega: agente-2`,
  `ator_revisao: agente-3`, `ator_devolucao: agente-1`;
- custo da rodada, medido: com `T-083` removida de uma copia da fila em diretorio temporario,
  `despertar.js --ator agente-2 --root <copia>` devolveu `ordem.tarefa: T-086`,
  `papel: montador-contexto`, `estado_atual: criada`. Havia trabalho servivel para `agente-2`
  atras da ordem impossivel, e o `throw` aborta `despertar()` **depois** de `selecionar()` ter
  retornado, sem voltar ao laco.

## Por que vale

O ganho e uma linha em cada um dos dois lados, e o que se perde ao nao fazer e mensuravel em
rodadas. Hoje `T-083` esta `devolvida` com um conserto de texto de **cinco edicoes exatas**, ja
escritas no motivo do evento `000010` (nenhuma medicao nova, nenhum numero muda), e a
distribuicao chegou a este estado: `agente-1` recusado (`devolveu`), `agente-3` recusado
(`parecer`), `agente-2` — o unico ator que escreveu o `resultado.md` e sabe onde as cinco
linhas estao — servido e depois estourado. Sobra `agente-4`, medido como elegivel, que e
justamente quem nao tem o contexto. A faixa `devolvida` existe, no texto do proprio
`despertar.js:314`, para que *"o EXECUTOR ORIGINAL nao seja recusado — retomar o proprio
conserto e exatamente o que esta faixa existe para permitir"*; e o unico caso em que ela
importa e o unico que ela nao cobre.

Ha um segundo ganho, e ele e o motivo de a classe ser `residuo-de-conserto`: a excecao de
T-070 foi escrita para dizer que **consertar nao e julgar**. Ela cobriu os dois juizes
(`ator_devolucao`, `ator_revisao`) e nao cobriu o montador, porque a guarda do montador esta
acima dela e nao pergunta de onde a tarefa veio. O conserto certo nao e afrouxar a separacao: e
chavear a guarda no degrau que o comentario dela ja descreve.

## Custo estimado

Baixo, e sao duas linhas em dois arquivos:

1. `tarefas.js:444` — trocar `status === "reivindicada"` por
   `status === "reivindicada" && previous === "contexto_pronto"`, que e o degrau que o
   comentario da propria guarda nomeia;
2. `despertar.js:316` — acrescentar `ator_montagem` ao filtro da faixa `devolvida`, **ou**
   nao acrescentar, se o item 1 for feito: com o item 1 a ordem deixa de ser impossivel, e o
   filtro passa a ser desnecessario. Os dois itens sao alternativos, nao cumulativos, e fazer
   os dois barraria de novo o executor original.

O que a tornaria cara e so a decisao de qual dos dois lados vale — e ela e do dono, nao de quem
executa, porque decidir por `despertar.js` significa aceitar que o executor-montador de uma
tarefa devolvida nunca conserta a propria entrega.

## Critério de morte

Rodar `devolvida -> reivindicada` com `ator === ator_montagem` numa tarefa de teste depois do
conserto. Se ainda estourar `SEPARACAO_VIOLADA`, o conserto nao pegou. E, na direcao inversa:
se `contexto_pronto -> reivindicada` com `ator === ator_montagem` passar a **passar** depois do
conserto, o conserto afrouxou a separacao que devia manter, e o achado vira regressao — as duas
medicoes tem de ser feitas juntas.

## Busca de duplicata

Buscadas as 311 oportunidades por `despertar` (10 resultados) e por `montagem|montou` (20
resultados), e lidas as tres vizinhas:

- **OP-125** (`critico == montador`) — outra combinacao de papeis e a direcao oposta: la o
  fluxo **permite** o que o arquivo de papel proibe. Nao cobre;
- **OP-241** (`bloqueada -> contexto_pendente -> contexto_pronto -> reivindicada`) — mesma
  forma ("o despertar serve e o `--reservar` recusa") e mesma classe, mas a guarda que dispara
  la e a de `ator_entrega` (`tarefas.js:477-492`) e a porta e a de `bloqueada`. Aqui a guarda e
  a de `ator_montagem` (`tarefas.js:444`) e a porta e `devolvida`. Se o conserto de OP-241
  chavear **todas** as guardas de `exigirSeparacao` no degrau em vez do estado, este achado
  morre junto — e essa e a razao de nomear `previous` no custo acima;
- **OP-269** (faixa de abandono `reivindicada` nao confere `ator_montagem`) — e o **complemento
  exato**: la a mesma coincidencia passou permissiva e foi assim que `agente-2` executou
  `T-083` (eventos `000005`-`000007` acima sao a segunda ocorrencia medida daquele achado).
  Aqui ela barra restritiva. Mesma tarefa, mesmos dois arquivos, defeitos opostos: o par so faz
  sentido lido junto, e quem consertar um deve abrir o outro.

## Decisão

**Encerrada em 2026-08-25.** A guarda de `tarefas.js` passou a valer somente no degrau
`contexto_pronto -> reivindicada`; a retomada `devolvida -> reivindicada` pelo executor que
tambem montou deixa de cair antes da excecao formal. A regressao `OP-312` cobre as duas
direcoes: a retomada passa e a primeira reivindicacao pelo montador continua recusada.

Verificacao: `node --test --test-name-pattern "OP-312" research/testes/operacao.test.js` e
`node --test research/testes/operacao.test.js` passaram em 2026-08-25.
