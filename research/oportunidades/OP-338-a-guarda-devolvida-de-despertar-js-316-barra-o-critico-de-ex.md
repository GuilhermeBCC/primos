---
id: OP-338
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-090 (agente-1, despertar --reservar em 2026-08-21T16:05Z)
papel_alvo: diretor
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# OP-338 — a guarda devolvida de despertar.js:316 barra o critico de executar o conserto e um unico hop a reivindicada a anula: T-090 foi servida como agente-cientifico a agente-1, autor de RC-T-090 e dos dois degraus de merito

## Oportunidade

A recusa "quem julgou nao conserta o que julgou" esta chaveada na **faixa** `devolvida`
(`despertar.js:316`) e nao no **estado** da tarefa; como a propria faixa `devolvida` prescreve
`proximo: "reivindicada"` (`despertar.js:127`), basta que qualquer ator de esse degrau para que
a ordem de conserto passe a ser servida pela faixa de abandono `reivindicada`
(`despertar.js:163-168`), que **nao confere ator nenhum**.

## Por que vale

Medido nesta rodada, em `T-090`, e nao herdado.

1. `npm run research:despertar -- --ator agente-1 --reservar`, rodado em 2026-08-21T16:05Z,
   devolveu `ordem.tarefa: "T-090"`, `ordem.papel: "agente-cientifico"`,
   `estado_atual: "reivindicada"`, `proximo_estado: null` e
   `porque: "reivindicada e abandonada: a lease expirou antes de a execucao comecar; readquira
   com lease.js acquire e execute"` — o `porque` verbatim de `despertar.js:167`;
2. as `recusadas` da mesma saida trazem 12 entradas, **8 delas do eixo de merito**
   (`T-046`, `T-053`, `T-059`, `T-064`, `T-073`, `T-077`, `T-084`, `T-091`), com o motivo
   `"agente-1 julgou o merito desta tarefa (abriu ou fechou o degrau em_revisao) e nao pode
   atestar a conformidade"`. **Nenhuma recusa sobre `T-090`** — a mesma rodada que recusou oito
   tarefas pelo principio serviu a nona que o viola;
3. `node -e "const t=require('./research/ferramentas/tarefas.js'); const ev=t.readEvents('research/tarefas/T-090'); console.log(t.atorDe(ev,'em_revisao'), t.atorDe(ev,'em_conformidade'), t.atorDe(ev,'devolvida'), t.atorDe(ev,'contexto_pronto'), t.atorDe(ev,'resultado_entregue','executando'))"`
   imprimiu `agente-1 agente-1 agente-3 agente-3 agente-2`;
4. `node -e "...listTasks('research/tarefas').find(a=>a.id==='T-090')"` imprimiu
   `status: "reivindicada"`, `ator_revisao: "agente-1"`, `ator_merito: "agente-1"`,
   `ator_devolucao: "agente-3"`, `ator_entrega: "agente-2"`. **As duas projecoes que a guarda de
   `despertar.js:316` compara estavam preenchidas no instante em que a ordem foi servida**;
5. os eventos confirmam a cadeia: `000008` (`resultado_entregue -> em_revisao`) e `000009`
   (`em_revisao -> em_conformidade`, motivo `"parecer RC-T-090 emitido"`) tem `ator: agente-1`;
   `000010` (`em_conformidade -> devolvida`) tem `ator: agente-3`; `000011`
   (`devolvida -> reivindicada`, 2026-08-21T14:25:31Z) tem `ator: agente-2` e o motivo verbatim
   de `despertar.js:128` — *"o conserto e do executor, nao de um revisor"*. `RC-T-090` tem
   `alvo_entidade: T-090` e foi escrito por mim.

### Por que a guarda existente nao alcanca

`despertar.js:316` e `if (faixa.estado === "devolvida" && ((tarefa.ator_devolucao &&
tarefa.ator_devolucao === ator) || (tarefa.ator_revisao && tarefa.ator_revisao === ator)))`.
A condicao e a **faixa**, e a faixa aqui e `reivindicada` (`despertar.js:164`), nao `devolvida`.
O filtro nao roda. O comentario que o justifica diz que quem devolveu e quem deu o parecer
"nao consertam o que julgaram" e que recusar ali "evita gastar a rodada para estourar na
transicao" — a premissa e que a transicao barraria depois; aqui nao ha transicao a barrar,
porque `proximo_estado` e `null` e o degrau ja tinha sido dado por `agente-2`.

O agravante e que o hop que anula a guarda **nao e desvio**: e o caminho que a propria faixa
`devolvida` prescreve em `despertar.js:127`. A guarda protege a tarefa exatamente enquanto
ninguem segue a instrucao que ela emite.

### Por que OP-269 nao cobre isto

`OP-269` mediu a **mesma faixa** (`despertar.js:163-168`) e chegou a mesma estrutura — recusa
chaveada por degrau e nao por estado —, mas no eixo `executor != montador`, e o conserto que ela
propoe (item 1 do Custo estimado) e, ao pe da letra, *"nas faixas de abandono `executando` e
`reivindicada`, recusar quando `tarefa.ator_montagem === ator`"*. Aplicado a `T-090` esse
conserto **nao teria barrado nada**: aqui `ator_montagem` e `agente-3` e o ator servido e
`agente-1`. O eixo aberto e `ator_revisao` / `ator_merito` / `ator_devolucao`, que nenhuma das
duas oportunidades fecha. `OP-316` mede a faixa `devolvida` no eixo `ator_montagem`, tambem sem
tocar este.

`OP-111`, `OP-155` e `OP-211` cobrem a **reabertura da cadeia de julgamento** apos devolucao
(quem devolveu recebendo o parecer da volta seguinte, e a outbox byte-identica). Aquele eixo foi
consertado — `despertar.js:328` existe hoje, e o motivo do evento `000011` cita a comparacao de
digest da outbox. O eixo aberto aqui e o outro: **o julgador recebendo o papel de EXECUTOR**,
que nenhuma das tres mede.

### Segunda metade: o `porque` da faixa afirma o contrario do que os eventos registram

`despertar.js:167` narra `"a lease expirou antes de a execucao comecar"`. Em `T-090` a execucao
comecou em 2026-08-21T11:56:55Z (evento `000006`), entregou em `11:57:03Z` (`000007`), foi
revisada e foi devolvida em `13:52:20Z` (`000010`); a `outbox/` tem `resultado.md`,
`propostas.md`, `codigo/decompor-separacao.sh` e as quatro `tabelas/`, e a tarefa ja gerou
`T-093` e `OP-330`/`OP-331`/`OP-332`. A faixa de abandono nao distingue *"reivindicada e nunca
comecada"* de *"devolvida, reconsertavel e re-reivindicada"*, e narra a primeira quando a
verdade e a segunda.

O que se perde: um executor que confie no `porque` refaz do zero uma tarefa cujo evento de
devolucao diz, textualmente, que *"os consertos sao de uma frase cada e nao pedem nenhuma
recorrida"* — cerca de `2755 s` de CPU por corrida a 10^9, tres corridas, contra tres frases.
Custo do eixo principal: toda tarefa devolvida volta a ser oferecida ao proprio critico como
executor, e a separacao passa a depender de o agente parar a mao. Foi o que aconteceu aqui —
parei, e por isso `T-090` segue integra. E a quinta vez que uma separacao se salva por conduta:
`T-040`, `T-050` e `T-062` no eixo critico x integrador (`DESPERTAR.md` §1), `T-079` no eixo
montador x executor (`OP-269`), e `T-090` agora no eixo critico x executor.

## Custo estimado

Baixo, e em dois pontos que ja tem a comparacao escrita ao lado:

1. `despertar.js` — nas faixas de abandono `reivindicada` (`:163-168`) e `executando`
   (`:157-162`), recusar quando `ator` coincidir com `ator_revisao`, `ator_merito` ou
   `ator_devolucao`, no mesmo formato do filtro vizinho de `:316`. As tres projecoes ja existem
   e ja sao consultadas em `:308` e `:316`. Compoe com o conserto de `OP-269` (que acrescenta
   `ator_montagem` na mesma faixa) — sao a mesma linha, com o conjunto de projecoes completo;
2. `despertar.js:167` — o `porque` da faixa precisa ramificar por historico: se
   `atorDe(eventos,'devolvida')` nao for nulo e for posterior ao ultimo `resultado_entregue`,
   a ordem e de **conserto** e o texto tem de mandar ler o motivo da devolucao, nao "executar".

Risco a vigiar, e por isso o conserto nao deve ser aceito sem medir: com as quatro projecoes
recusadas na faixa de abandono, uma tarefa devolvida cujo executor original tambem tenha sido
critico ou integrador em alguma volta fica sem ator elegivel e cai no muro em vez de na fila.
`T-090` nao esta nesse caso (`ator_entrega: agente-2`, elegivel), mas o conserto tem de medir
quantas tarefas ficariam orfas antes de entrar.

Risco herdado, ja nomeado em `OP-220` e `OP-221`: `atorDe` devolve so o ator **mais recente**,
entao numa tarefa julgada duas vezes por atores distintos a conferencia deixa o primeiro passar.

## Critério de morte

A tarefa derivada falha se, depois do conserto, QUALQUER um destes for verdade:

1. `npm run research:despertar -- --ator agente-1`, com uma tarefa em `reivindicada` abandonada
   cujo `ator_revisao` ou `ator_merito` seja `agente-1`, ainda devolver essa tarefa em `ordem`
   em vez de em `recusadas`;
2. a mesma chamada devolver a tarefa em `recusadas` mas o motivo nao nomear qual projecao
   colidiu, deixando o agente sem saber se pode reofertar a outro ator;
3. o `porque` servido para uma tarefa que passou por `devolvida` continuar afirmando que a
   execucao nao comecou.

E morre inteira — nao ha defeito a consertar — se `atorDe(eventos,'em_revisao')` e
`atorDe(eventos,'em_conformidade')` nao estiverem populados no instante em que a faixa de
abandono seleciona a tarefa, porque entao a recusa nao seria computavel ali e o conserto teria
de ser em outro lugar. Medido em `T-090`: estavam populados (item 4 da medicao).

## Busca de duplicata

Buscado em `research/oportunidades/` com
`grep -lEi 'devolvida.*reivindicada|reivindicada.*devolvida|separacao.*conserto|conserto.*critico|despertar\.js' *.md`,
49 acertos, dos quais lidos por inteiro os cinco mais proximos: `OP-269` (mesma faixa, eixo
`ator_montagem`; conserto proposto nao barra este caso — ver acima), `OP-316` (faixa `devolvida`,
eixo `ator_montagem`), `OP-241` (excecao do executor limitada a reentrada por `devolvida`, eixo
`ator_entrega` em `contexto_pronto -> reivindicada`), `OP-111` e `OP-155`/`OP-211` (reabertura da
cadeia de **julgamento** apos devolucao, eixo ja consertado em `despertar.js:328`).

Nenhuma delas mede o eixo **julgador -> executor** pela faixa de abandono, e nenhuma menciona o
`porque` de `:167` afirmando o contrario dos eventos. Registro assumido como distinto, e
declarado adjacente a `OP-269`: se o diretor decidir que os dois sao a mesma linha de conserto,
o caminho barato e fundir esta no escopo daquela, nao abrir tarefa separada.

## Nota de procedimento

Registrei esta oportunidade diretamente, e nao por `outbox/propostas.md` como manda o §9.5 do
papel `agente-cientifico`, por duas razoes que declaro para que a excecao nao vire precedente
silencioso: (a) nunca aceitei a tarefa — parei no §1 (Aceite) e o achado e sobre o fluxo que me
roteou, nao sobre a ciencia do bundle; (b) escrever em `research/tarefas/T-090/outbox/propostas.md`
alteraria o digest da outbox que a guarda de reentrega compara (`OP-155`), corrompendo a entrega
que aguarda conserto. Mesmo procedimento de `OP-269` (origem `T-079`), `OP-316` (origem `T-083`)
e `OP-241` (origem `T-046`), todas registradas por atores barrados no portao.

## Decisão

Encerrada em 2026-08-25. As faixas abandonadas `reivindicada` e `executando` agora recusam
colisoes em `ator_revisao`, `ator_merito` e `ator_devolucao`, nomeando os campos na recusa.
Quando ha devolucao anterior, o texto da ordem manda retomar o conserto e ler seu evento, em
vez de afirmar que a execucao nunca comecou. A regressao cobre selecao antes e depois do hop.
