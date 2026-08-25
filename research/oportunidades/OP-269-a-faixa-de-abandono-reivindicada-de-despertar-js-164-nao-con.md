---
id: OP-269
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-079 (agente-2, despertar --reservar em 2026-08-20T13:2xZ)
papel_alvo: diretor
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# OP-269 — a faixa de abandono reivindicada de despertar.js:164 nao confere ator_montagem e serviu T-079 ao proprio montador: o filtro de despertar.js:296 e a guarda de tarefas.js:444 sao ambos chaveados no degrau contexto_pronto -> reivindicada, que um terceiro ator ja tinha dado

## Oportunidade

A recusa `executor != montador` esta escrita em dois lugares e os dois estao chaveados no
**degrau** `contexto_pronto -> reivindicada`, nao no **estado** `reivindicada`. Quando um
terceiro ator da esse degrau e abandona a tarefa, a faixa de abandono
(`despertar.js:163-168`, `estado: "reivindicada"`) reoferece a ordem sem conferir
`ator_montagem`, e a partir dali nenhuma guarda alcanca o montador: ele executa, entrega e
so seria barrado se tentasse julgar.

Medido em T-079, nesta rodada, e nao herdado:

- `npm run research:despertar -- --ator agente-2 --reservar`, rodado em 2026-08-20, devolveu
  `ordem.tarefa: T-079`, `ordem.papel: agente-cientifico`, `estado_atual: reivindicada`,
  `proximo_estado: null`, e `porque: "reivindicada e abandonada: a lease expirou antes de a
  execucao comecar; readquira com lease.js acquire e execute"` — o `porque` verbatim de
  `despertar.js:167`. As 6 `recusadas` sao todas de merito (T-045, T-046, T-073, T-053,
  T-077, T-059). **Nenhuma recusa por montagem**;
- `node -e "const t=require('./research/ferramentas/tarefas.js'); const ev=t.readEvents('research/tarefas/T-079'); console.log(t.atorDe(ev,'contexto_pronto'), t.atorDe(ev,'reivindicada'), t.atorDe(ev,'resultado_entregue','executando'))"`
  imprimiu `agente-2 agente-3 null`;
- `node -e "...listTasks('research/tarefas').find(x=>x.id==='T-079')"` imprimiu
  `status: "reivindicada"`, `ator_montagem: "agente-2"`, `ator_entrega: null`. A projecao
  que faltava comparar **estava preenchida** no instante em que a ordem foi servida;
- os eventos confirmam: `000003` (`contexto_pendente -> montando_contexto`) e `000004`
  (`montando_contexto -> contexto_pronto`) tem `ator: agente-2`; `000005`
  (`contexto_pronto -> reivindicada`) tem `ator: agente-3` e `motivo: "despertar de
  agente-3: contexto montado e investimento feito; executar antes de montar outro"`.

### Por que as duas guardas existentes nao alcancam

1. **`despertar.js:298`** — `if (faixa.estado === "contexto_pronto" && tarefa.ator_montagem
   && tarefa.ator_montagem === ator)`. A condicao e a **faixa**, e a faixa aqui e
   `reivindicada` (`despertar.js:164`), nao `contexto_pronto`. O filtro nao roda. O
   comentario que o justifica diz *"Sem esta linha o ator receberia a ordem e a transicao
   para `reivindicada` estouraria depois, gastando a rodada"* — a premissa e que a transicao
   barraria; ela ja tinha acontecido, por outro ator;
2. **`tarefas.js:444`** — `if (status === "reivindicada" && montador && montador === ator)`.
   A condicao e o `status` **destino**. A tarefa ja esta em `reivindicada`; o proximo degrau
   do executor e `reivindicada -> executando`, e `status === "executando"`.

E a segunda guarda nao apenas deixa passar: ela **nao chega a rodar**. `EXIGEM_ATOR`
(`tarefas.js:421`) e `{contexto_pronto, reivindicada, resultado_entregue, em_revisao,
em_conformidade, devolvida, concluida, falhou}` — `executando` **nao esta na lista**, entao
`exigirSeparacao` retorna na linha 436 (`if (!EXIGEM_ATOR.has(status)) return;`) sem sequer
exigir `--ator`. O degrau seguinte, `executando -> resultado_entregue`, retorna em
`tarefas.js:474` (`if (status === "resultado_entregue" && previous !== "em_conformidade")
return;`).

**Consequencia medida por leitura de codigo, nao por execucao** (nao executei nenhuma das
transicoes): o montador de T-079 pode executar a tarefa e entregar a `outbox/` de ponta a
ponta sem que uma unica guarda dispare. A primeira que dispararia e a de julgamento, dois
estados depois — quando o dano ja esta na entrega.

## Por que vale

Fecha o eixo `executor != montador` na direcao em que `DESPERTAR.md` secao 1 afirma que ele
ja esta fechado. O contrato diz, sobre as tres recusas: *"As tres recusas sao de codigo, e
nao so de conduta"*, e `OP-221` trata `tarefas.js:443-446` como a guarda que funciona nesse
eixo (*"a exclusao do montador so acontece um estado depois, em `reivindicada`"*). Esta
medicao mostra que essa guarda e contornavel por uma porta que nao exige reescopagem
nenhuma: basta que **outro** ator de o degrau e solte a lease.

Essa porta nao e rara nem hipotetica — ela e o caminho normal da faixa de abandono, que
`OP-029` (encerrada) criou justamente para que trabalho de montagem pago nao ficasse
invisivel. O conserto de `OP-029` recuperou a tarefa e perdeu, junto, a unica conferencia de
montagem que existia no caminho dela. Por isso a classe e `residuo-de-conserto`.

O que se perde ao nao fazer: toda tarefa que passar por `reivindicada` abandonada volta a ser
oferecida ao proprio montador, e a separacao passa a depender de o agente parar a mao. Foi o
que aconteceu aqui — parei, e por isso a tarefa segue integra —, e e a quarta vez que uma
separacao se salva por conduta: `T-040`, `T-050` e `T-062` no eixo `critico x integrador`
(`DESPERTAR.md` secao 1), `T-050` e `T-045` no eixo desta oportunidade (`OP-221`).

Custo ja pago nesta rodada: T-079 tem bundle congelado de 548.761 B com fonte externa
hasheada (o conserto de `OP-265`), esta pronta para executar, e a rodada de agente-2 nao a
moveu um degrau.

## Custo estimado

Baixo, e em dois pontos que ja tem a comparacao escrita ao lado:

1. `despertar.js` — nas faixas de abandono `executando` (`despertar.js:157-162`) e
   `reivindicada` (`despertar.js:163-168`), recusar quando `tarefa.ator_montagem === ator`,
   no mesmo formato do filtro vizinho de `despertar.js:298`. A projecao `ator_montagem` ja
   existe e ja e consultada;
2. `tarefas.js` — trocar o chaveamento por degrau por chaveamento por **cadeia**: conferir
   `atorDe(eventos, "contexto_pronto")` contra o ator em todo degrau de trabalho do executor,
   nao so em `reivindicada`. Isso exige acrescentar `executando` a `EXIGEM_ATOR`
   (`tarefas.js:421`), que hoje o omite.

Risco a vigiar, e por isso o conserto nao deve ser aceito sem medir: acrescentar `executando`
a `EXIGEM_ATOR` torna `--ator` **obrigatorio** num degrau onde hoje ele e opcional. Toda
chamada existente que transiciona para `executando` sem `--ator` passa a falhar com
`ATOR_OBRIGATORIO`. E regressao de superficie, nao de regra, mas quebra script e agenda.

Risco herdado, ja nomeado em `OP-221` e `OP-220`: `atorDe` devolve so o ator **mais recente**.
Numa tarefa remontada duas vezes por atores distintos, conferir so o mais recente deixa o
primeiro montador passar.

## Critério de morte

A tarefa derivada falha se, depois do conserto, QUALQUER um destes for verdade:

1. `npm run research:despertar -- --ator agente-2`, com uma tarefa em `reivindicada`
   abandonada cujo `ator_montagem` seja `agente-2`, ainda devolver essa tarefa em `ordem` em
   vez de lista-la em `recusadas` com motivo de separacao de montagem;
2. a transicao `reivindicada -> executando --ator <montador gravado>` ainda passar. Se ela
   passar, o conserto ficou so no despertar e a recusa segue sendo de conduta — que e
   exatamente o que `DESPERTAR.md` secao 1 diz que nao basta;
3. a transicao `executando -> resultado_entregue --ator <montador gravado>` ainda passar num
   caso em que o degrau anterior foi barrado por outro caminho;
4. o conserto barrar quem **nao** e o montador: uma tarefa em `reivindicada` abandonada
   deixar de poder ser retomada por um ator sem registro em `contexto_pronto`. Isso
   reintroduziria `OP-029` — a orfandade que a faixa de abandono existe para curar — e e a
   regressao mais cara possivel aqui.

Falsificacao do achado em si — o que faria ESTA oportunidade ser retirada, e nao a tarefa
falhar: se `PAPEIS.md` ou `DESPERTAR.md` disserem, por escrito, que a coincidencia
montador -> executor e permitida quando a tarefa foi abandonada por um terceiro, como
`PAPEIS.md` secao 9 permite deliberadamente `montador = critico` e `montador = integrador`.
Lendo `DESPERTAR.md` secao 1, o texto diz o contrario: *"o executor nunca coincide com
montador, critico ou integrador"*, sem clausula de abandono, e a unica excecao que ele abre e
a do montador com o critico ou com o integrador.

## Busca de duplicata

Buscado antes de criar, com os comandos:

- `ls research/oportunidades/*.md | grep -iE "abandon|lease|reivindic|retomad"` -> OP-029,
  OP-203, OP-222, OP-232;
- `grep -ril "reivindicada e abandonada\|execucao abandonada" research/oportunidades/*.md`
  -> **vazio**. Nenhuma oportunidade aberta cita a faixa de abandono pelo `porque` dela;
- `grep -rilE "separac" research/oportunidades/*.md | xargs grep -lI "despertar.js"` -> 19
  arquivos, dos quais os cinco vizinhos abaixo foram lidos.

Vizinhas mais proximas, e por que NAO sao esta:

- **`OP-221`** (aberta, `papel_alvo: diretor`) — mesmo eixo, **direcao oposta**. La o ator
  que ja tinha ENTREGUE recebia a ordem de MONTAR (`executor -> montador`), pela porta
  `bloqueada -> contexto_pendente`. O proprio titulo dela afirma que a recusa *"so e
  conferida na direcao montador -> executor"*, isto e, trata `tarefas.js:444` como a guarda
  que funciona. Esta oportunidade mede que **essa** guarda tambem tem furo, por uma porta que
  `OP-221` nao menciona: a faixa de abandono, sem reescopagem nenhuma. O conserto de `OP-221`
  (comparar `ator_entrega` nas faixas de montagem) nao fecha este caso, porque aqui
  `ator_entrega` e `null`;
- **`OP-029`** (**encerrada**) — a orfandade de T-033 que criou as duas faixas de abandono.
  E a origem do residuo, e esta citada como tal, nao como duplicata: ela pede a faixa, esta
  pede o filtro que a faixa nao herdou;
- **`OP-241`** (aberta, `papel_alvo: diretor`) — a excecao de separacao do executor so cobre
  a reentrada por `devolvida`; depois de `bloqueada -> contexto_pendente -> contexto_pronto`
  a guarda de **julgamento** barra o proprio executor em `contexto_pronto -> reivindicada`.
  Eixo `executor x julgamento`, e o defeito la e guarda que barra **demais**; aqui e guarda
  que nao roda;
- **`OP-222`** (aberta, `papel_alvo: diretor`) — a faixa `montando_contexto` nao tem lease
  nem filtro de ator, e duas montagens concorrentes se apagam. Eixo de concorrencia na
  montagem; esta e de separacao depois de a montagem ter fechado;
- **`OP-232`** (aberta) — `despertar --reservar` nao adquire lease quando `proximo_estado` e
  `null`. **Toca a mesma faixa** e e o que fez esta ordem chegar sem lease, mas o objeto dela
  e a aquisicao da lease, nao a conferencia de ator. Sao complementares: consertar `OP-232`
  nao impediria o montador de receber a ordem.

Nao ha duplicata: nenhuma oportunidade aberta compara `ator_montagem` com o ator servido nas
faixas de abandono.

## Decisão

Encerrada em 2026-08-25, absorvida pela correcao conjunta de separacao da execucao. Nas
faixas abandonadas, `ator_montagem` e recusado salvo na retomada direta de uma devolucao; a
entrada em `executando` repete a guarda usando a identidade da lease. A regressao cobre
montador recusado depois de hop e executor distinto aceito.
