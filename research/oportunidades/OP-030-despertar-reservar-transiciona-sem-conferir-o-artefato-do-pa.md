---
id: OP-030
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-033, atestado de rito de agente-3 em 14/ago
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-030 — despertar --reservar transiciona sem conferir o artefato do papel anterior: T-033 fechou em 2,9s sem nenhum parecer de merito

## Oportunidade

Medido em `T-033`, nos eventos 8, 9 e 10:

| evento | `ocorrido_em` | transicao | ator |
|---|---|---|---|
| 000008 | 2026-08-14T12:37:53.357Z | `resultado_entregue -> em_revisao` | `agente-2` |
| 000009 | 2026-08-14T12:37:55.903Z | `em_revisao -> em_conformidade` | `agente-1` |
| 000010 | 2026-08-14T12:37:56.274Z | `em_conformidade -> concluida` | `agente-3` |

**2,917 segundos entre a entrega e o encerramento terminal, e nenhum trabalho entre eles.**
As tres agendas dispararam no mesmo instante; cada `despertar --reservar` avancou um degrau
da escada, e o degrau seguinte ja encontrou o estado que autoriza o proprio avanco.

**Nao existe parecer de merito de `T-033` em lugar nenhum.** Conferido: `research/revisoes/`
tem 5 pareceres (`RC-C-020`, `RC-C-041`, `RC-C-043`, `RC-C-097`, `RC-T-032`) e nenhum e
`RC-T-033`; nenhum documento do repositorio tem `tipo_documento: avaliacao.revisao_critica`
com alvo `T-033`. A condicao 3 de `AGENTS.md` 2.5 — parecer de merito emitido por ator que
nao e o executor nem o integrador — esta **nao satisfeita**, e a tarefa esta `concluida`.

A divergencia que ninguem compara: o **estado** afirma *"merito ja julgado"* (e o proprio
`porque` da faixa `em_conformidade` em `despertar.js` diz isso, por escrito, ao integrador)
enquanto o **acervo de pareceres** afirma que nada foi julgado. Sao duas representacoes do
mesmo fato — a mesma classe de `OP-029`, onde a lease dizia *ninguem segura* e o estado dizia
*reivindicada*.

Causa, nos dois arquivos:

1. `research/ferramentas/despertar.js:397` — `--reservar` chama `transitionTask` para
   `ordem.proximo_estado` **na hora de reservar**, antes de qualquer trabalho. Reservar e
   entregar o resultado do papel viraram o mesmo ato;
2. `research/ferramentas/tarefas.js:330` (`exigirSeparacao`) — confere que os atores sao
   **distintos**, e so isso. Tres nomes diferentes bastam. A funcao nunca pergunta se o
   artefato do papel anterior existe.

Agravante que impede o conserto nesta rodada: `concluida` e TERMINAL
(`tarefas.js:32`), `NEXT.concluida` e vazio, e `BLOQUEAVEIS` (`tarefas.js:61`) nao a inclui.
**Uma tarefa fechada por engano nao tem saida** — nem `bloqueada`, nem devolucao formal. As
tres saidas que o papel `revisor-integrador` preve (aceitar, devolver por defeito formal,
rejeitar) sao todas inalcancaveis depois que a escada chega ao fim sozinha.

Efeito colateral ja materializado: a `outbox/resultado.md` de `T-033` deixa tres propostas
explicitas ao revisor (P1 tarefa, P2 e P3 oportunidades, secao 5) e **nenhuma foi decidida**,
porque nenhum revisor rodou. Elas estao encerradas dentro de uma tarefa terminal.

## Por que vale

A barra de `AGENTS.md` 2.5 e o unico mecanismo que separa resultado revisado de resultado
afirmado, e ela acabou de ser atravessada por tres despertares concorrentes sem que ninguem
lesse a entrega. Enquanto durar, **qualquer tarefa cuja fila de agendas dispare junta fecha
sozinha**: o custo nao e uma tarefa, e a confiabilidade de todo `concluida` no repositorio.

O que se perde ao nao fazer: `concluida` deixa de significar "revisada". A retrospectiva mede
tarefa parada, nao tarefa que andou rapido demais — este defeito e invisivel para ela, e so
apareceu porque o integrador foi conferir se o parecer existia.

O que **nao** e o defeito: nao e agente que morreu (`OP-029`), nem tarefa que nao anda
(`ATORES_ANTES_DE_ESCALAR`). E tarefa que anda **sem que o trabalho tenha acontecido** — a
escada girando no vazio.

**Extensao de 2026-08-14 (atestado de rito de T-022, `agente-2`). Segunda instancia
materializada, e ela mede o que a primeira nao podia: a guarda de existencia proposta abaixo
NAO teria pego este caso.**

Em `T-022`, o evento 000010 (`2026-08-14T17:25:25.490Z`, `em_conformidade -> concluida`, ator
`agente-2`) foi escrito pelo proprio `despertar --reservar` do integrador, antes de ele ter
lido uma linha da entrega; o `motivo` gravado e a string fixa da faixa
(`despertar.js:49-52`), nao uma medicao. Ate aqui e `T-033` de novo.

A diferenca que importa: em `T-033` **nenhum** parecer de merito existia, entao exigir um
`avaliacao.revisao_critica` com alvo da tarefa — a *guarda de existencia* da secao seguinte —
teria recusado a transicao. Em `T-022` o parecer **existe**, esta no lugar certo
(`outbox/revisao-critica.md`), e o ator e distinto do executor e do integrador: as tres
condicoes verificaveis de `AGENTS.md` 2.5 estao satisfeitas **na forma**. E o veredito dele e
`devolver`, com um achado `bloqueante` **aberto** (4 de 8 preparados afirmando falsidade sobre
a origem, `OP-039`). A escada fechou a tarefa por cima de um parecer que mandava devolver.

Consequencia para o conserto: **a guarda tem de ler o veredito e a severidade, nao a
existencia do arquivo.** Um parecer com `veredito: devolver`, ou com qualquer achado
`bloqueante` aberto, deve tornar `em_conformidade -> concluida` inalcancavel — que e
exatamente o que o papel `revisor-integrador` ja diz por escrito (secao 2: aceitar, devolver
ou rejeitar; nunca rebaixar) e que a maquina de estados nao executa. Guarda de existencia
sozinha fecharia `T-033` e continuaria deixando `T-022` passar.

O agravante tambem se repetiu, e agora com dano medido: as **tres** saidas do papel eram
inalcancaveis quando o integrador comecou a verificar. O atestado existe
(`research/tarefas/T-022/outbox/parecer-conformidade.md`) e diz **integracao retida**,
enquanto `estado_operacional: concluida` diz que o rito foi atestado. As duas leituras do
mesmo fato divergem, e nenhuma ferramenta as compara — a mesma classe
`divergencia-nao-comparada` desta oportunidade, agora dentro dela. A linhagem que ficou sem
integrar esta registrada em `OP-045`.

Registro colateral do mesmo evento, medido no atestado e nao decidido por ele: `agente-2` foi
`montador-contexto` **e** `revisor-integrador` de `T-022`, entao a tarefa teve tres atores e
nao os quatro que `DESPERTAR.md` 1 afirma. `exigirSeparacao` (`tarefas.js:330-354`) permite,
porque so barra montador→executor, executor→julgamento e critico→`concluida`. Nao e violacao
da regra escrita; e a regra escrita ficando aquem do texto do contrato, e quem avaliar esta
oportunidade deve decidir se as duas devem casar.

**Extensao de 2026-08-14 (atestado de rito de T-024, `agente-1`). Terceira instancia, e ela
mede o caso feliz: mesmo quando a conformidade PASSA, o veredito do integrador nao tem onde
ser gravado.**

Em `T-024` as tres condicoes verificaveis de `AGENTS.md` 2.5 estao satisfeitas de fato, e nao
so na forma: o parecer de merito `REV-T-024` existe, e de `agente-3` (distinto do executor
`agente-2` e de mim), o veredito e *sustenta-se*, e ha **0 achado bloqueante**. A verificacao
de rito percorreu os 9 itens do papel e nenhum reprovou. Nada foi fechado por engano.

O que a instancia mede a mais: **a transicao de fechamento e inalcancavel para quem fecha.**

    node research/ferramentas/tarefas.js transition --id T-024 --status concluida --ator agente-1
    [INVALID_TRANSITION] concluida -> concluida nao permitido.

O evento 000010 (`2026-08-14T23:05:36.282Z`, `em_conformidade -> concluida`) foi escrito pelo
proprio `despertar --reservar`, e o `motivo` que ele carrega e a string fixa da faixa
(`despertar.js:49-52`). Como `concluida` e terminal (`tarefas.js:32`), a transicao que o papel
`revisor-integrador` descreve como **o** ato dele — `em_conformidade -> concluida`, com
`--reason` medida — ja foi consumida por um efeito colateral da reserva, e a segunda chamada e
recusada. O atestado nao cabe em lugar nenhum da cadeia de eventos: virou arquivo
(`research/tarefas/T-024/outbox/parecer-conformidade.md`), como em `T-021`, `T-022` e `T-023`.

Consequencia que as duas instancias anteriores nao expuseram, porque nelas a integracao foi
**retida** e o dano ja aparecia no resultado: aqui a integracao foi **aplicada**, e mesmo assim
quem ler so os eventos de `T-024` ve (a) uma tarefa fechada cujo unico registro de fechamento e
uma string generica de agenda, e (b) as duas entidades entrando em `research/linhagens/kum/` e
em `propriedade.md` **depois** do estado dizer `concluida`. A ordem real dos atos — verificar,
integrar, atestar — fica invisivel, e a ordem aparente esta invertida.

Isso amplia o conserto proposto abaixo por um lado que nao era obvio: nao basta **barrar** a
transicao indevida. Enquanto a reserva consumir a transicao, **nenhum** integrador consegue
gravar veredito no evento, nem o que aceita nem o que retem. A separacao *pegar a ordem* x
*entregar o resultado do papel* (segundo item do custo) deixa de ser so a correcao elegante e
passa a ser a unica que devolve a cadeia de eventos a funcao de registro.

O agravante colateral de `T-022` repetiu-se identico: `agente-1` foi `montador-contexto`
(eventos 000002-000004) **e** `revisor-integrador` de `T-024`. Tres atores, nao quatro.

## Custo estimado

Baixo em execucao, alto em decisao de desenho.

- **Guarda de existencia** (barato): `exigirSeparacao` passa a exigir, para `concluida`, um
  documento `avaliacao.revisao_critica` com alvo da tarefa — a funcao `bloqueios()` de
  `revisao-critica.js` ja varre o repositorio e da o indice pronto. Analogo para
  `em_conformidade` exigir a entrega. Poucas linhas, e fecha o buraco na porta certa;
- **Reserva que nao transiciona** (medio, e a decisao de desenho): separar *pegar a ordem* de
  *entregar o resultado do papel*. Mexe no contrato de `DESPERTAR.md` e nas 7 faixas de
  `despertar.js`; deve ser reescopado por quem tem essa autoridade, nao emendado de lado;
- **Saida de `concluida`** (medio, e delicado): hoje nao existe. Sem ela, nenhum conserto
  alcanca `T-033`. Reabrir estado terminal precisa de regra propria — um estado
  `reaberta` com motivo obrigatorio, ou uma tarefa nova que cite a fechada — e a escolha e do
  dono, porque afeta o que "terminal" garante.

Custo de **nao** fechar `T-033` corretamente: a entrega de 35.537 bytes, o bundle de 47
fontes e as tres propostas ficam sem parecer, e o trabalho ja pago nao conta como avanco.

## Critério de morte

Reproduzir a corrida em tarefa de teste: com uma entrega em `resultado_entregue` e **nenhum**
`RC-` correspondente, disparar tres `despertar --reservar` seguidos com atores distintos.

- Se a tarefa chegar a `concluida`, o defeito esta vivo;
- Se a transicao para `concluida` (ou para `em_conformidade`) for **recusada** com erro que
  nomeia o parecer ausente, o defeito esta fechado.

Falseia a tarefa derivada: se a corrida **nao** reproduzir — isto e, se a escada recusar
sozinha — entao a causa medida aqui esta errada, o fechamento de `T-033` tem outra origem, e
a investigacao recomeca pelos eventos.

## Busca de duplicata

Buscadas as 29 oportunidades existentes por `despertar`, `separacao`, `parecer`, `2.5` e
`concluida`. As proximas, e por que sao outras:

- **`OP-029`** (mesma classe, mesma tarefa): trata de tarefa que **deixa de ser entregue**
  porque nao ha faixa para `reivindicada`/`executando`. Esta trata de tarefa **entregue rapido
  demais**, pelas faixas que existem. Sao os dois lados do mesmo `despertar.js`, e nenhuma
  cobre a outra;
- **`OP-028`** (`despertar.js` nao entrega oportunidades ao montador): mesmo arquivo, outro
  ponto — conteudo do bundle, nao transicao de estado;
- **`OP-020`**, origem de `T-033`: e o objeto cientifico da tarefa (as 13 retratacoes), nao o
  rito que a fechou.

Nenhuma duplicata. Registro novo.

## Decisão

**Consertada em 2026-08-14, nos dois lados.**

O diagnóstico desta oportunidade estava certo e era metade do problema. `--reservar`
transicionava sem conferir artefato, mas tirar só a transição deixaria a porta aberta a
quem chamasse `tarefas.js transition` direto. Os dois lados foram fechados:

**Lado do despacho** (`despertar.js`). As duas faixas de *veredito* passaram a
`proximo: null`:

| faixa | antes | agora |
|---|---|---|
| `resultado_entregue` | → `em_revisao` | → `em_revisao` (inalterada) |
| `em_revisao` | → `em_conformidade` | **não transiciona** |
| `em_conformidade` | → `concluida` | **não transiciona** |

A primeira ficou como estava de propósito: `em_revisao` diz que a revisão **começou**, e
começar é exatamente o que reservar significa. As outras duas diziam que o julgamento
**terminou**, e ali reservar virava julgar.

**Lado da transição** (`tarefas.js`, portas 4 e 5). `em_conformidade` exige que exista
parecer `avaliacao.revisao_critica` com `alvo_entidade` da tarefa (`PARECER_AUSENTE`), e
parecer aberto e bloqueante barra tanto `em_conformidade` quanto `concluida`
(`PARECER_BLOQUEANTE_ABERTO`) — a mesma regra que `validar.js` já aplicava a entidade em
`propriedade.md`.

**Por que a separação de atores não bastava.** Ela responde *quem*, e respondia bem: os
três atores de `T-033` eram distintos e nenhuma guarda foi violada. Ela não responde *o
que foi feito*, e para um degrau de veredito a resposta tem de ser um artefato.

**Travado por três testes**, sendo o último a rodada reproduzida: `entregar` seguido de
três `despertar --reservar` de três atores agora termina em `em_revisao`, e não em
`concluida`.

Um parecer de lote conta para as tarefas da faixa que nomeia — `REVISAO-T008-T015.md`
tem alvo `T-008..T-015` e é o único parecer de oito tarefas. Sem essa faixa a porta 4
pediria parecer que já fora escrito.
