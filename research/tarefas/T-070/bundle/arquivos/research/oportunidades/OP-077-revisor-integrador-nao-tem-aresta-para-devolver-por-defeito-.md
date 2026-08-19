---
id: OP-077
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-037
papel_alvo: diretor
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# OP-077 — revisor-integrador nao tem aresta para devolver por defeito formal: de em_conformidade a maquina so oferece concluida, falhou ou cancelada, e T-037 fica retida com 2 defeitos formais medidos e o conserto sem destino

## Oportunidade

O papel `revisor-integrador` declara tres saidas — **aceitar**, **devolver por defeito
formal**, **rejeitar (`falhou`)** — mas a maquina de estados so implementa duas: de
`em_conformidade`, `NEXT` e o conjunto terminal `{concluida, falhou, cancelada}`, e
`em_conformidade` nao esta em `BLOQUEAVEIS`. **Nao existe aresta de devolucao**, entao o
defeito formal — a unica classe que o proprio papel manda *nao* consumir tentativa
cientifica — nao tem para onde ir.

## Por que vale

Medido por mim (`revisor-integrador`, `agente-3`) em T-037, lendo o disco:

- `research/ferramentas/tarefas.js:47` — `NEXT` e construido por indice sobre `STATES`, e
  `em_conformidade` e o ultimo: seus destinos sao os tres terminais;
- `tarefas.js:62` — `BLOQUEAVEIS` = `montando_contexto`, `contexto_pronto`, `reivindicada`,
  `executando`, `resultado_entregue`. `em_revisao` e `em_conformidade` ficam de fora;
- `tarefas.js:557` — os comandos sao `create|transition|recover|show|verify`. Nao ha
  `devolver`.

**O caso concreto que travou.** T-037 chegou a `em_conformidade` com parecer `RC-T-037`
(severidade gravada `maior`, leia-se `substantivo`; **nao bloqueante**). O nucleo da entrega
resiste, e reconferi eu mesmo: os 4 sha256 das origens vivas batem
(`97d33199…`/`f03ac551…`/`1c6b36cf…`/`7b8a5aaa…`), o verbatim e integral, nada foi escrito
fora da `outbox/`. Mas a ordem de verificacao do papel reprova **antes** da barra, em dois
degraus, e as duas medicoes sao minhas:

1. **degrau 5, consistencia** — `outbox/resultado.md` §3 afirma *"a execucao produziu 9
   arquivos na outbox. Os 2 a mais…"*. Contei: `find outbox -type f` = **11**, e **4 a
   mais**. O numero e oferecido como evidencia ao criterio de morte de `OP-070`, que trata o
   conjunto emitido como funcao deterministica da lista de trabalho: entregar `9 / 2` a essa
   medicao entrega o dado errado;
2. **degrau 7, linguagem epistemologica** — `outbox/auditoria-fidelidade-stv-s1.md` §3 afirma
   *"Nenhuma declaracao perdida (`OP-039`)"*. Li origem e preparado lado a lado: o `## Status`
   de `prova_composicao_j_2u_v1.md` tem duas linhas, e o bloco `o original declara` do
   preparado transcreve so a primeira, sem marca de elisao. A linha descartada e **"Promovido
   a R3 como identidade global."**

O segundo caso e o caro, e nao por gosto. Essa auditoria tem destino canonico declarado
(`research/migracao/auditorias/`): aceitar hoje grava na superficie canonica um atestado de
"nada perdido" que eu medi ser falso. E a frase perdida e exatamente o sinal que `OP-076` —
aberta neste mesmo ato e roteada a este papel — existe para preservar: `R-13` derrubou o R3
**desta linhagem** por identidade formal em `Z[p]`, e "identidade global" e a palavra do modo
de falha. Quem ler o preparado para decidir promocao le um cabecalho sem o sinal.

Os quatro consertos ja estao escritos, com precisao de linha, em `RC-T-037` §`Menor
conserto`. Nenhum exige medicao nova. **Nao ha estado para onde manda-los.**

**O que se perde ao nao fazer** e o modo de falha por rubber-stamp, e ele ja tem dois
registros no proprio historico do fluxo:

- `T-022` foi de `em_conformidade` a `concluida` com parecer de veredito **devolver e 1
  bloqueante**, e o `motivo` gravado e o texto do `porque` do despertar colado
  (`eventos/000010`). Sem aresta de devolucao, o integrador que quer devolver ou carimba ou
  para;
- `OP-042` e o outro galho: la o integrador reteve, e a oportunidade registra que *"T-021 ja
  esta em concluida, entao o conserto nao cabe nela"*. Concluir primeiro deixa o conserto sem
  casa — que e o mesmo defeito, uma rodada depois.

Sem a aresta, as duas saidas honestas sao ruins: `falhou` e terminal e descartaria uma
transcricao verbatim correta por quatro edicoes de redacao (o papel §3 diz o oposto: formal
*"devolve para conserto; **nao** consome tentativa cientifica"*), e reter sem transicionar
deixa T-037 em `em_conformidade`, onde o despertar volta a servi-la a cada integrador que
acordar — o livelock que `BLOQUEAVEIS` foi criado para conter, agora no degrau que ficou de
fora dele.

## Custo estimado

Baixo na maquina, medio na decisao. Na maquina: uma aresta
`em_conformidade -> resultado_entregue` (ou um estado `devolvida` proprio), mais a decisao de
se `em_revisao` tambem a recebe, mais `em_conformidade`/`em_revisao` em `BLOQUEAVEIS`.

O que encarece e a regra de separacao, nao o codigo: reentrar em `resultado_entregue` faz a
tarefa passar de novo por crítico e integrador, e e preciso decidir se os atores ja gastos
podem repetir o papel na segunda volta — se nao puderem, uma devolucao consome atores que o
quorum exige e a tarefa fica sem quem a feche. Decidir isso e do `diretor`; por isso a rota.

## Critério de morte

A tarefa derivada **falha** se, apos a aresta existir, uma devolucao de T-037 (ou de qualquer
tarefa em `em_conformidade`) **nao** conseguir ser reaberta, corrigida e refechada por atores
validos — isto e, se o `QUORUM_INSUFICIENTE`/`SEPARACAO_VIOLADA` barrar a segunda volta. Nesse
caso a aresta nao resolve o problema que motivou a oportunidade, e a saida correta e outra
(por exemplo tarefa-filha de conserto, no molde de `OP-042`), nao esta.

Falha tambem se a medicao mostrar que o caso e unico: se, varrendo o historico, `T-037` for a
**unica** tarefa que chegou a `em_conformidade` com defeito formal aberto e nao bloqueante,
uma aresta nova na maquina custa mais que o caso avulso.

## Busca de duplicata

Busquei em `research/oportunidades/` por `devolv`, `em_conformidade`, `return_for_formal` e
`integrador`. Encontrei e descartei:

- `OP-042` (`encerrada`) — **retencao** da linhagem CES pelo mesmo motivo de fundo
  (integrar gravaria falsidade no canonico), mas o achado dela e o residuo de conserto de
  `T-021`, ja `concluida`; nao mede a ausencia da aresta. E o precedente que sustenta esta,
  nao a duplicata dela;
- `OP-035` e `OP-038` (`T-033` fechada sem parecer / com parecer pendente) e `OP-037`
  (`--reservar` avanca estado) — todas sobre a maquina **avancar** sem lastro. Esta e a
  simetrica: a maquina nao sabe **voltar**;
- `OP-030` (`--reservar` transiciona sem conferir o artefato do papel anterior) — vizinha, e
  sobre reserva, nao sobre saida de veredito;
- `OP-072` (quatro atores distintos por tarefa) — toca o quorum, que e o que encarece esta,
  mas mede a exigencia, nao a aresta.

Nenhuma mede o que esta mede: `NEXT.em_conformidade` nao contem destino de devolucao.

## Decisão

Aceita e consertada em 2026-08-15 (arquiteto, drenagem da fila).

**O que era.** `em_conformidade` so oferecia os tres terminais (`concluida`, `falhou`,
`cancelada`); `NEXT.em_conformidade` nao tinha aresta de devolucao. Isso contradizia dois
documentos de norma ja escritos — `revisor-integrador.md` §3 e §7 (que nomeiam "devolve para
conserto; nao consome tentativa cientifica" e `return_for_formal_fix` como decisao valida) e
`FLUXO.md` §5 (mesma lista) — entao aqui o codigo estava atras da norma, e o conserto e
alcanca-la, nao contraria-la.

**O que medi.** Reproduzi ANTES do conserto: `transitionTask(..., "resultado_entregue", ...)`
a partir de `em_conformidade` devolvia `INVALID_TRANSITION`, tanto no script de reproducao
(`node repro-antes.js`, fora do repo) quanto no teste novo `research/testes/operacao.test.js`
("OP-077: em_conformidade devolve por defeito formal...").

**O que consertei.** `research/ferramentas/tarefas.js`:
1. `NEXT.em_conformidade.add("resultado_entregue")` — a aresta de devolucao;
2. `requireClaimLease` deixou de ser exigida quando o alvo e `resultado_entregue` E a origem
   e `em_conformidade` (o integrador que devolve nunca segurou a claim lease do executor —
   ela ja foi liberada na entrega original);
3. motivo (`--reason`) passou a ser obrigatorio nesta transicao especifica, mesmo nao sendo
   terminal — e a unica coisa que fica escrita dizendo QUAL defeito formal fez a tarefa
   voltar;
4. `exigirSeparacao` recebeu o estado anterior (`previous`) e, so quando a entrada em
   `resultado_entregue` vem de `em_conformidade`, volta a rodar a checagem `executor === ator`
   que a entrada NORMAL (vinda de `executando`) pula de proposito. Sem isto o proprio
   executor poderia se autodevolver fingindo ser o integrador.

Medido DEPOIS: a mesma transicao sucede: `resultado_entregue`, e a segunda volta completa —
nova revisao (`em_revisao`, novo critico), `em_conformidade` (novo integrador, reaproveitando
o parecer nao-bloqueante da primeira volta) e `concluida` (terceiro ator) — sem
`QUORUM_INSUFICIENTE` nem `SEPARACAO_VIOLADA`, satisfazendo o criterio de morte declarado
acima. Regressao em `research/testes/operacao.test.js`.

**O que deixei de fora, e por que.** O alvo escolhido para a devolucao e `resultado_entregue`
(reentra na cadeia de julgamento existente), nao um estado `devolvida` novo — mais barato, e
o custo estimado ja listava as duas opcoes. Nao decidi (nem toquei) se `em_conformidade`
tambem entra em `BLOQUEAVEIS`: essa e uma pergunta distinta (bloquear em vez de devolver) que
nenhuma das quatro oportunidades deste lote pediu. E, mais importante: o codigo nao impede que
QUALQUER ator (nao so quem esta de fato jogando o papel `revisor-integrador`) chame esta
transicao — como em todo o resto de `tarefas.js`, a disciplina de papel e convencao (o agente
segue o `papel.md` que recebeu), nao ACL em codigo; isto e consistente com o desenho existente,
mas fica registrado como limite conhecido.
