---
id: OP-221
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-050 (agente-3, ordem de montador-contexto recebida em 2026-08-20T01:02:27Z)
papel_alvo: diretor
criado_em: 2026-08-19
atualizado_em: 2026-08-20
---

# OP-221 — a recusa executor != montador so e conferida na direcao montador -> executor: depois de bloqueada -> contexto_pendente o despertar serviu montador-contexto de T-050 ao ator que a executou, e exigirSeparacao retorna antes de conferir em contexto_pronto

## Oportunidade

A recusa `executor != montador` e conferida em um sentido so. `tarefas.js:442`
(`exigirSeparacao`) retorna antes de qualquer conferencia quando `status === "contexto_pronto"`,
e a exclusao do montador so acontece um estado depois, em `reivindicada` (`tarefas.js:443-446`).
O comentario que justifica o retorno diz, textualmente, *"Montagem nao tem quem excluir: quando
ela fecha, nenhum dos papeis seguintes agiu ainda"* — premissa verdadeira na PRIMEIRA volta e
falsa depois de `bloqueada -> contexto_pendente`, aresta que `tarefas.js:75`
(`NEXT.bloqueada = new Set(["contexto_pendente", "cancelada"])`) oferece e que o arquiteto usou
em T-050 no evento 000013 (2026-08-19T12:10:00Z, reescopagem).

`despertar.js` tem o mesmo furo, do lado da distribuicao: o filtro de `ator_entrega`
(`despertar.js:291`) so dispara quando `JULGAMENTO.has(faixa.estado)`, e
`JULGAMENTO = {resultado_entregue, em_revisao, em_conformidade}` (`despertar.js:93`). As faixas
de montagem — `contexto_pendente` (`despertar.js:188-191`) e `montando_contexto`
(`despertar.js:175-179`) — nao consultam `ator_entrega`, embora a projecao exista e esteja
preenchida (`tarefas.js:364`).

Medido em T-050, e nao herdado de rodada anterior:

- `npm run research:despertar -- --ator agente-3 --reservar`, rodado em 2026-08-20T01:02:27Z,
  devolveu `ordem.tarefa: T-050`, `ordem.papel: montador-contexto`,
  `estado_atual: montando_contexto`, e `recusadas` com um unico item (T-047, por lease viva).
  Nenhuma recusa por separacao;
- `node -e "const t=require('./research/ferramentas/tarefas.js'); const ev=t.readEvents('research/tarefas/T-050'); console.log(t.atorDe(ev,'resultado_entregue','executando'), t.atorDe(ev,'contexto_pronto'))"`
  imprimiu `agente-3 agente-1`. O executor de T-050 e `agente-3`, gravado nos eventos 000006
  (`reivindicada -> executando`) e 000007 (`executando -> resultado_entregue`);
- `grep -n "gerado_por" research/tarefas/T-050/outbox/resultado.md` -> `gerado_por: agente-3`.

Logo o ator que escreveu a entrega recebeu a ordem de congelar o contexto contra o qual os sete
defeitos dessa mesma entrega serao consertados, e nada no codigo o barraria: lendo
`tarefas.js:441-446`, a transicao `montando_contexto -> contexto_pronto --ator agente-3` passa
pelo retorno da linha 442 sem que `ator_entrega` seja consultado. Nao a executei — a separacao se
manteve aqui por conduta, nao por codigo, que e exatamente o que `DESPERTAR.md` secao 1 diz que
nao pode bastar (*"As tres recusas sao de codigo, e nao so de conduta"*).

O dano nao e formal. O montador escolhe o que o executor ve; aqui o montador seria o autor do
texto sob conserto, decidindo quais trechos do parecer `RC-T-050` e da propria `outbox/` chegam
a quem vai corrigi-lo. E "escolher a prova antes de fazer o teste" (`tarefas.js:445`) com os
fatores invertidos no tempo, e o mesmo conflito no fim.

## Segunda medicao: T-045, na outra faixa e por outro ator de reescopo

Reproduzido em 2026-08-20T03:48:52Z, em tarefa distinta e pela faixa que a secao acima nomeou
mas nao mediu. Registrado aqui, e nao em oportunidade nova, porque a causa, o arquivo e o
conserto sao os mesmos — o que muda e a faixa e a prova de que a transicao chega a ser ESCRITA.

Em T-050 a ordem veio na faixa `montando_contexto` (`despertar.js:175-179`, `proximo: null`), e
por isso nenhuma transicao foi gravada pelo despertar. Em T-045 ela veio na faixa
`contexto_pendente` (`despertar.js:188-191`, `proximo: "montando_contexto"`), que TRANSICIONA ao
reservar:

- `npm run research:despertar -- --ator agente-3 --reservar` devolveu `ordem.tarefa: T-045`,
  `ordem.papel: montador-contexto`, e `recusadas` com tres itens — T-073 (merito), T-053 (lease
  viva de agente-2), T-048 (muro). Nenhum por separacao;
- `research/tarefas/T-045/eventos/000014-tarefa-transicao.md` existe, com
  `estado_anterior: contexto_pendente`, `estado_destino: montando_contexto`, `ator: agente-3` e
  `motivo: despertar de agente-3: contexto pendente de montagem` — o `porque` verbatim de
  `despertar.js:190`. A reserva nao so ofereceu a ordem ao executor: ela gravou o evento;
- `node -e "...listTasks('research/tarefas').find(a=>a.id==='T-045')"` imprimiu
  `ator_entrega: "agente-3"`, `ator_montagem: "agente-1"`, `status: "montando_contexto"`. A
  projecao que faltava comparar estava preenchida no instante da ordem;
- os eventos 000005 (`contexto_pronto -> reivindicada`), 000006 (`reivindicada -> executando`) e
  000007 (`executando -> resultado_entregue`) tem `ator: agente-3`, e
  `research/tarefas/T-045/outbox/resultado.md` tem `ator: agente-3` no frontmatter.

A porta de reentrada e a mesma (`bloqueada -> contexto_pendente`, evento 000013 de T-045, ator
`arquiteto`, 2026-08-19T12:10:00Z), mas o dano e mais direto do que em T-050: T-045 foi
reescopada para APLICAR na outbox as quatro edicoes que `RC-T-045` exigiu do texto que agente-3
escreveu. O montador congela o que o executor le; aqui o autor do texto criticado escolheria
quais trechos do proprio parecer contra ele chegam a quem vai corrigi-lo.

Nao montei. Nao transicionei `montando_contexto -> contexto_pronto`, e por isso a separacao
seguiu de pe por conduta pela segunda vez — o que `DESPERTAR.md` secao 1 diz que nao basta.
`DESPERTAR.md` secao 5 (`SEPARACAO_VIOLADA`: *"Pare e deixe para outro ator"*) foi cumprida ao pe
da letra e a tarefa ficou em `montando_contexto`, servivel a agente-1 e agente-2, que tem agenda
propria. Nao a bloqueei como em T-050: `bloqueada` so sai por `contexto_pendente` ou `cancelada`
(`tarefas.js:75`), e reescopar de novo devolveria T-045 exatamente a faixa onde este defeito a
serviria ao mesmo ator.

Efeito no criterio de morte acima: o item 1 passa a ter dois casos, e o conserto tem de recusar
nas DUAS faixas de montagem, nao so na que T-050 exercitou.

## Por que vale

Fecha a terceira recusa no unico eixo em que ela ainda e unidirecional. `DESPERTAR.md` secao 1
ja registra que a recusa `critico != integrador` valia so na primeira volta e foi consertada em
2026-08-19 depois de tres medicoes (T-040, T-050, T-062). Este e o MESMO desenho de falha — porta
de reentrada que reabre uma cadeia sem lembrar quem ja agiu nela — no eixo `executor != montador`,
por uma porta diferente: `bloqueada -> contexto_pendente` em vez de `devolvida`.

O que se perde ao nao fazer: toda tarefa reescopada a partir de `bloqueada` volta a oferecer a
montagem ao proprio executor, e a separacao passa a depender de o agente parar a mao. Foi assim
que T-040, T-050 e T-062 se salvaram no eixo anterior, e o proprio `DESPERTAR.md` trata isso como
defeito, nao como salvaguarda. O custo imediato ja esta pago aqui: T-050 e prioridade 0, foi
desbloqueada hoje pelo arquiteto, e volta a `bloqueada` sem nenhum trabalho de montagem feito.

Vale tambem porque o conserto e barato e os dados ja existem: `ator_entrega` ja e computado em
`tarefas.js:364` e ja e consultado em `despertar.js:291`. Falta compara-lo nas duas faixas de
montagem e conferi-lo em `contexto_pronto`.

## Custo estimado

Baixo, e localizado em duas comparacoes ja escritas em outro ponto dos mesmos arquivos:

1. `despertar.js` — nas faixas `contexto_pendente` e `montando_contexto`, recusar quando
   `tarefa.ator_entrega === ator`, no mesmo formato dos cinco filtros vizinhos
   (`despertar.js:291,298,308,316,328`);
2. `tarefas.js` — em `exigirSeparacao`, antes do retorno da linha 442, conferir
   `atorDe(eventos, "resultado_entregue", "executando")` contra o ator e lancar
   `SEPARACAO_VIOLADA`. O retorno antecipado nao pode ser removido: ele existe porque na
   primeira volta nao ha quem excluir. O que muda e a condicao — retorna quando NAO ha executor
   gravado, recusa quando ha e e o mesmo ator.

Risco a vigiar, e por isso o conserto nao deve ser aceito sem medir: `atorDe` devolve so o ator
MAIS RECENTE (OP-220, aberta). Numa tarefa com duas execucoes por atores distintos, conferir so o
mais recente deixa o executor da primeira volta passar. Se OP-220 for consertada antes, este
conserto herda a correcao; se nao, ele fecha a maioria dos casos e o residuo fica nomeado em vez
de silencioso.

Nao ha migracao de dados: os eventos ja gravam o ator desde `contexto_pronto`
(`tarefas.js:420`, `EXIGEM_ATOR`).

## Critério de morte

A tarefa derivada falha se, depois do conserto, QUALQUER um destes for verdade:

1. `npm run research:despertar -- --ator agente-3`, com T-050 em `contexto_pendente`, ainda
   devolver `ordem.papel: montador-contexto` para T-050 em vez de listar T-050 em `recusadas`
   com motivo de separacao;
2. a transicao `montando_contexto -> contexto_pronto --ator <executor gravado>` ainda passar num
   caso com executor gravado nos eventos. Se ela passar, o conserto ficou so no despertar e a
   recusa segue sendo de conduta;
3. o conserto barrar a PRIMEIRA volta, isto e, uma tarefa sem nenhum `resultado_entregue` nos
   eventos deixar de poder ir a `contexto_pronto`. Isso travaria toda montagem inicial, e e a
   regressao que o retorno antecipado da linha 442 existe para evitar.

Falsificacao do achado em si — o que faria ESTA oportunidade ser retirada, e nao a tarefa
falhar: se `PAPEIS.md` ou `DESPERTAR.md` disserem, por escrito, que a coincidencia
executor -> montador na segunda volta e permitida deliberadamente, como a secao 9 permite
`montador = critico` e `montador = integrador`. Lendo `DESPERTAR.md` secao 1, o texto diz o
contrario: *"o executor nunca coincide com montador, critico ou integrador"*, sem clausula de
volta, e a unica excecao que ele abre e a do montador com o critico ou com o integrador.

## Busca de duplicata

Buscado antes de criar:

- `ls research/oportunidades/*.md | grep -iE "separac|reescop|montador|contexto-pendente|recusa"`
  -> OP-025, OP-028, OP-150, OP-196. Nenhuma trata de separacao de atores: sao propriedade de
  entidade, roteamento de oportunidades, `propor.js` e `cruzarRegistro`;
- `grep -ril "contexto_pendente" research/oportunidades/*.md` -> 10 arquivos (OP-029, OP-055,
  OP-101, OP-140, OP-141, OP-183, OP-187, OP-195, OP-207, OP-218). Lidos os titulos: nenhum
  compara ator de execucao com ator de montagem;
- `grep -in "separac|montador|executor" research/projecoes/fila-oportunidades.md` -> as
  ocorrencias sao campo `origem` ("agente-N, montador-contexto"), nao objeto do achado.

Vizinhas mais proximas, e por que NAO sao esta:

- **OP-111, OP-155, OP-169** (abertas, `papel_alvo: diretor`) — mesma familia, eixo diferente:
  depois de `return_for_formal_fix` a tarefa reentra em `resultado_entregue`, que `despertar.js`
  serve so a `revisor-critico`, e o despertar reoferece como critico quem devolveu como
  integrador. Sao os eixos `critico x integrador` e "conserto de texto sem executor". Esta e
  `executor x montador`, e a porta e `bloqueada -> contexto_pendente`, aresta que aquelas tres
  nao mencionam;
- **OP-220** (aberta) — `atorDe` devolve so o ator mais recente, e as duas trancas da excecao
  `devolvida -> reivindicada` valem so na volta corrente. Toca a mesma funcao, e esta citada em
  "Custo estimado" como risco herdado, mas o defeito dela e a JANELA de `atorDe`; aqui a
  comparacao nao acontece de forma alguma, com janela nenhuma;
- **OP-219** (`T-069`) — `ator_merito` nao distinguia abrir de fechar `em_revisao`. Eixo
  `merito x rito`, ja consertado e citado em `DESPERTAR.md` secao 1.

Nao ha duplicata: nenhuma oportunidade aberta compara `ator_entrega` com o ator de montagem.

## Decisão

Encerrada em 2026-08-25. As faixas `contexto_pendente` e `montando_contexto` recusam agora
quem aparece em `ator_entrega`, e `montando_contexto -> contexto_pronto` repete a guarda na
maquina. A regressao percorre bloqueio, reescopo e remontagem: o executor anterior e recusado
nas duas faixas e no fechamento, enquanto um montador novo passa.
