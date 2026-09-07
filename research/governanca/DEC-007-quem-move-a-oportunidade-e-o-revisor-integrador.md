---
id: DEC-007
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# DEC-007 — quem move a oportunidade é o `revisor-integrador`, e o dever fica escrito no papel dele

O dono decidiu, em 2026-09-07, ao ser apresentado com a `ESCALADA AO DONO (3)` de `T-170`
(`research/tarefas/T-170/outbox/resultado.md:560-566`) e com duas opções para a pergunta *"quem
leva a oportunidade de `em_tarefa` a `sem_desfecho`?"*:

> **O `revisor-integrador` ganha o dever.**

**Esta é a fonte da decisão, e é a única.** Nada abaixo a deduz de medição. A medição fez o de
sempre: mostrou que o dever não tinha chamador e ordenou as duas opções por custo e por risco —
entre elas quem escolhe é o dono, porque o arquivo que recebe a linha,
`research/governanca/papeis/revisor-integrador.md`, é governança protegida pelo item 1 da lista
fechada de `research/governanca/protocolos/escalada-ao-dono.md` §1, que acrescenta *"nenhum papel
do fluxo edita norma, nem a que descreve o próprio papel"*.

## 1. Por que isto é decisão nova, e não emenda a `DEC-006`

`DEC-006` §6d nomeia a pergunta e **declara não respondê-la**: *"Esta decisão diz **para onde** a
oportunidade vai, não **quem** a leva"*, e a §9 dela repete que *"as perguntas 7.2 (quem move) e
7.3 (o passivo já formado) seguem abertas"*. Emendar `DEC-006` para fechar a 7.2 exigiria
reescrever o limite que ela própria declarou — apagar o registro de que, naquele dia, a pergunta
ficou aberta de propósito. Um documento de decisão que se reescreve para cobrir a decisão
seguinte deixa de servir para o que serve: dizer o que foi decidido **e o que não foi**.

Então `DEC-006` fica como está, sem uma linha mudada, e esta decisão responde a §7.2 do dossiê de
`T-167` citando-a como decisão-mãe. `DEC-006` continua sendo a que diz **para onde**; esta diz
**quem leva**, e onde o dever fica escrito. A 7.3 — o passivo já formado — segue aberta, e esta
decisão não a toca.

## 2. A opção rejeitada, e o fato que a tirou

A rejeitada era um **gancho automático na transição terminal de `tarefas.js`**. Dois fatos contra,
os dois já publicados por `DEC-006`:

| fato | onde está |
|---|---|
| `tarefas.js` **não escreve uma linha** em `research/oportunidades/` — só lê. O gancho seria acoplamento novo entre a máquina de tarefas e a fila de oportunidades | `DEC-006` §6d |
| qualquer gancho depende do vínculo OP→tarefa, que hoje alcança **20 de 29** pares; o conserto da regex cega para grifo vem antes e leva a **29 de 29** | `DEC-006` §6e |

Um gancho automático sobre vínculo cego moveria as que enxerga e deixaria caladas as que não
enxerga — que é pior que não mover, porque a ausência deixa de ser visível.

## 3. Por que o integrador, nas palavras da opção escolhida

- **ele está no lugar exato do ato.** É ele quem faz a transição terminal
  `em_conformidade → concluida`, e é a transição terminal que cria a órfã;
- **é o último ator que olha para o par.** Lê a outbox da tarefa e a oportunidade de origem no
  mesmo passo; depois dele ninguém mais está olhando;
- **a norma já dizia que o dever era dele, e ele não tinha como saber.** A §5 de
  `research/governanca/protocolos/oportunidades.md` já escrevia *"é ato de **quem conclui a
  tarefa** — o `revisor-integrador`"*, mas o arquivo do papel não repetia, e
  `research/governanca/DESPERTAR.md` manda o ator **não** procurar norma fora do arquivo do
  próprio papel. O dever estava escrito num documento que o obrigado não lê.

**O defeito que isto fecha:** enquanto a linha não existisse, o comando `sem-desfecho` existia e
**não tinha chamador** — que é o defeito de `DEC-006` deslocado um nível, e não o defeito
consertado.

## 4. O que foi escrito, e onde

Item **10** da lista de conferência (§1, *Ordem de verificação*) de
`research/governanca/papeis/revisor-integrador.md`, mais o bloco de prosa que o explica logo
abaixo do parágrafo da transição terminal, na forma que a escalada propôs:

> se a tarefa nasceu de oportunidade, mova-a com
> `oportunidades.js sem-desfecho --id OP-NNN --tarefa T-NNN --motivo ...` ou registre por que não

O bloco de prosa carrega quatro coisas que a linha sozinha não carrega, e nenhuma delas é
acréscimo de norma — são limites que já valiam:

1. **a ordem é transicionar primeiro, mover depois.** O comando recusa enquanto a tarefa não
   estiver `concluida`, e a aresta é uma só, `em_tarefa → sem_desfecho`, com qualquer outro
   estado de origem recusado (`research/ferramentas/oportunidades.js`, função
   `marcarSemDesfecho`);
2. **"ou registre por que não" é parte do dever, não escape.** Dois casos legítimos de não mover:
   a tarefa não nasceu de oportunidade, ou a oportunidade **foi** resolvida — e aí o caminho é
   `oportunidades.js encerrar`, que exige apontar o artefato resolvedor;
3. **`falhou` e `cancelada` continuam fora.** `DEC-006` §6b deixou as duas em aberto de propósito,
   e o comando recusa nomeando a lacuna. Esta decisão **não** as estende: quem escolhe o dever não
   escolheu a faixa;
4. **o nome `sem_desfecho` é proposta ao dono, não decisão selada** (`DEC-006` §3, que preserva o
   "ex." do texto dele). Se o dono selar outro identificador, a troca é substituição literal, e
   nem o dever nem a aresta mudam com ela.

## 5. O que esta decisão NÃO faz

- **não move o estado de oportunidade nenhuma.** Em particular, `OP-651` continua `em_tarefa`:
  ela é a instância auto-observada do defeito (`DEC-006` §7) e o critério de morte 4 dela proíbe
  reetiquetá-la à mão. Encerrá-la é ato de outra rodada, depois que o conserto existir;
- **não toca em código.** `tarefas.js`, `oportunidades.js`, `validar.js`, `painel/quadro.js` e o
  schema ficam como `T-170` os deixou, e `T-170` está `concluida`;
- **não toca no protocolo.** A §5 de `research/governanca/protocolos/oportunidades.md` já dizia
  que o dever é do integrador; o buraco era o papel não repetir, e é o papel que muda;
- **não fecha a 7.3** — o passivo já formado, as órfãs que já existem — nem a subfaixa
  `falhou`/`cancelada` da 7.1. As duas seguem abertas;
- **não cria tarefa nem encerra oportunidade.** Uma ordem por rodada: registra a norma e para.

## 6. Como saber se falhou

Se, daqui para frente, tarefa nascida de oportunidade continuar chegando a `concluida` com a
oportunidade de origem em `em_tarefa`, o problema não é mais "o obrigado não sabia" — a linha
está no arquivo que ele lê. Passa a ser uma de duas: o vínculo OP→tarefa é cego demais para ele
descobrir que existe uma origem, ou o dever escrito não basta e o gancho automático da §2 volta à
mesa depois do conserto do vínculo. As duas são medíveis, e nenhuma delas é esta decisão.
