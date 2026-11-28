---
id: OP-681
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: sem_desfecho
origem: DEC-009 secao 5, item aberto; constituido com portador apos parecer adversarial medir que o item sem portador era teste impossivel
papel_alvo: diretor
criado_em: 2026-09-08
atualizado_em: 2026-11-28
---

# OP-681 — guardiao da barra de evidencia: o que impede o fluxo de afrouxar AGENTS.md 2.5, escalada-ao-dono.md 1 ou DEC-009 agora que o item 1 da lista fechada caiu

## Oportunidade

**Enunciado falseavel:** desde que `DEC-009` §4 derrubou o item 1 da lista fechada de
`research/governanca/protocolos/escalada-ao-dono.md` §1, **nenhuma verificacao — em codigo ou em
rito conferido — recusa uma alteracao que remova ou enfraqueca qualquer das quatro condicoes da
barra de evidencia de `AGENTS.md` §2.5**, e nenhuma recusa a remocao do proprio texto que declara
a lacuna. Falsifica-se exibindo essa verificacao.

O escopo sao **tres superficies**, e nao so a primeira: `AGENTS.md` §2.5 (as quatro condicoes),
`escalada-ao-dono.md` §1 (a lista fechada, que agora e um protocolo editavel pelo fluxo e onde
moram os itens 3, 4 e 5 que `DEC-009` §6 declarou sobreviventes) e a propria `DEC-009`.
`PAPEIS.md` §7 esta na mesma condicao por reflexo.

**Este documento nao decide o guardiao.** Ele existe para que a pergunta tenha portador: sem ele,
o teste que `DEC-009` §10 enuncia — *"falha se o item da §5 nao encontrar portador"* — media
ausencia de entrada de fila, e nao ausencia de autonomia.

## Por que vale

**Medido por mim em 2026-09-08 (relogio local; horas em UTC, ja 09/set em UTC), a partir da raiz
do repositorio.**

1. **Nao ha guarda em codigo sobre `AGENTS.md`** — `00:37:23Z`:

```sh
grep -n "AGENTS" research/ferramentas/validar.js
```

Devolve tres linhas — 491, 498 e 700 —, **todas em comentario**, e todas citando `AGENTS.md` §2.4
ou um caveat. Nenhuma le o conteudo do arquivo, nenhuma e regra de validacao. O validador nao
confere `AGENTS.md`.

2. **A decisao que abriu a lacuna nao chega a ator nenhum** — `00:37:31Z`:

```sh
node research/ferramentas/busca-literal.js buscar --termo "DEC-009" --em research
grep -c "DEC-" research/ferramentas/montar-contexto.js
grep -rln "Não procure norma fora dele" research/governanca/papeis/ | wc -l
```

Antes desta oportunidade existir, `DEC-009` aparecia em **2 arquivos**: ela propria e o `.log.md`
companheiro. O montador de contexto tem **zero** ocorrencias de `DEC-`: nenhum bundle entrega
decisao a quem acorda. E **8** arquivos de papel abrem com *"Nao procure norma fora dele"*. Um ator
do fluxo pode, hoje, editar `AGENTS.md` §2.5 sem que nada no caminho dele mencione a lacuna.

Contraste util, e e o que mostra que propagar era possivel: `DEC-008`, decidida no mesmo dia,
propagou-se para `DESPERTAR.md`, `FLUXO.md`, `PAPEIS.md` §10 e `papeis/zelador.md` na mesma
rodada.

**O que se perde ao nao fazer.** O caminho de menor resistencia de um sistema medido por trabalho
concluido e afrouxar o gate que reprova o proprio trabalho. `DEC-004` §2 ja nomeou o modo de
falha — *"um agente que executa, revisa e promove o proprio resultado nao e autonomo, e o registro
que ele produz nao vale nada"*. A unica protecao que existia era o item 1 da lista fechada, e ele
caiu por `DEC-009` §4.

## Custo estimado

**Uma rodada de decisao, mais uma de implementacao se a resposta for em codigo.** `DEC-009` §5 ja
deixou tres candidatas nomeadas, com o custo de cada uma, para que nao sejam redescobertas:

- **(a) quorum maior para norma protegida** — mais atores distintos do que uma entrega comum.
  Barreira medida: `DEC-005` registra que o segundo refutador *"nunca foi construido"*;
- **(b) refutador adversarial dedicado a mudanca de norma** — a Saida A de `DEC-005` §2 aplicada a
  outro alvo. Custo: um papel novo, e o papel novo e norma;
- **(c) catraca: a barra so endurece** — remover ou enfraquecer condicao e recusado em codigo;
  acrescentar passa pelo rito normal. A mais barata de implementar e a mais facil de contornar por
  reescrita da propria catraca. As duas coisas precisam ser medidas antes de escolher.

Escolher entre elas e o ato caro; nenhuma das tres foi medida contra as outras.

## Critério de morte

Os tres desfechos abaixo sao os de `DEC-009` §5, e sao falseaveis nos dois sentidos:

- **morre por resposta** — existe decisao registrada, com parecer de merito do `revisor-critico` e
  conformidade do `revisor-integrador`, que fixa o guardiao das tres superficies sob a diretriz 3;
- **morre por refutacao** — e medido que a barra **ja** tem guarda contra afrouxamento por agente:
  uma verificacao, em codigo ou em rito conferido, que recuse uma alteracao de `AGENTS.md` §2.5 que
  remova ou enfraqueca qualquer das quatro condicoes. A medicao de hoje devolve o contrario, e o
  comando esta na secao acima;
- **morre por duplicata** — outro documento vivo carrega a mesma pergunta com portador.

E ha um desfecho que **nao** e morte do item, e sim falha do sistema: se qualquer das quatro
condicoes de `AGENTS.md` §2.5 for removida ou enfraquecida **antes** de o guardiao existir, o risco
se materializou, e a alteracao e revertida como primeira providencia. As quatro condicoes de
referencia estao fixadas em `DEC-005` §3.

## Busca de duplicata

Buscado em 2026-09-08, `00:37:31Z`, com
`node research/ferramentas/busca-literal.js buscar --termo "DEC-009" --em research`: antes desta
oportunidade, os unicos portadores eram `DEC-009` e o `.log.md` dela — isto e, prosa dentro de uma
decisao fechada, que e exatamente o defeito que `OP-670` registra para outra pergunta.

- **`OP-670`** — mesma forma, alvo diferente: a subfaixa `falhou`/`cancelada` de `DEC-006` §6b.
  **Nao e duplicata**, e o precedente de tipo (`registro`, `papel_alvo: diretor`) que esta
  oportunidade segue;
- **`Z-067`** — criado na mesma rodada, sobre `DEC-008`. Alvo e defeito diferentes (citacao
  apresentada como verbatim). **Nao e duplicata**;
- **`OP-018`, `OP-632`, `RC-T-159-r2`, `T-161`** — citados em `DEC-009` §8 como intocados. Nenhum
  enuncia a pergunta do guardiao.

**Roteamento declarado, porque foi forcado.** `oportunidades.js criar` roteia para a zeladoria todo
titulo que nomeia so norma ou ferramenta do fluxo, e o titulo desta nomeia `AGENTS.md` e
`escalada-ao-dono.md`. Foi criada com `--forcar-op true` **de proposito**, e o motivo e a regra
§2-bis do proprio `papeis/zelador.md`: so entra na zeladoria o achado cujo conserto **fecha na
rodada**. Este nao fecha — ele compra uma decisao de outro papel, com parecer de merito e
conformidade, que e para o que a oportunidade foi desenhada. Um item assim preso na zeladoria
travaria a faixa mais alta da escada, que e o defeito que `Z-001` mediu.

## Direcao recebida — `DEC-010`, em 2026-09-08

**A direcao chegou; o desenho nao.** `research/governanca/DEC-010-o-quorum-de-norma-escala-com-o-nivel-dela.md`
registra decisao do dono, verbatim: *"o sistema deve ser totalmente alteravel pelos agentes,
porem precisamos criar mecanismos para alteracoes de normas mais importantes, exemplo: quanto
maior o nivel da norma mais agentes independentes de concordar com a alteracao"*.

Isso fixa a **familia** da resposta a esta oportunidade — e a candidata **(a)** de `DEC-009` §5,
*"quorum maior para norma protegida"*, porem **graduada** e nao binaria: o quorum e funcao do
nivel da norma. As candidatas (b) e (c) continuam disponiveis, e podem preencher um degrau da
escala.

**Isto nao fecha esta oportunidade e nao a tria.** O `estado` segue `aberta`, o `papel_alvo`
segue `diretor`, e a secao `## Decisao` abaixo continua com o planejador. `DEC-010` §3 declara
por que o dono aqui e **fonte e nao gate** (`DEC-004` §5): nada esperava por essa fala, o item ja
estava pegavel, e uma direcao sem numeros nao satisfaz o criterio de morte acima — que exige
decisao registrada com parecer de merito do `revisor-critico` e conformidade do
`revisor-integrador` sobre um mecanismo concreto.

O que `DEC-010` acrescenta ao trabalho desta oportunidade, sem resolver:

- **teto de atores, medido** — 90 rotulos distintos em transicoes de tarefa nos ultimos 30 dias
  colapsam em 35 linhagens, e em **6 linhagens na janela de 7 dias** (`DEC-010` §4, com o script
  e a saida verbatim). Um nivel que peca 4 atores independentes consome quatro sextos do pool
  medido antes das guardas de separacao de `research/ferramentas/tarefas.js`;
- **o laco** — o mecanismo que protege norma **e** norma, e tem um nivel na propria escala que
  define. Se nao for o mais alto, afrouxar a barra vira dois atos baratos em vez de um caro
  (`DEC-010` §5). Todo desenho proposto tem de dizer em que nivel ele se coloca;
- **"independente" sem definicao operacional** — o fluxo enforca distincao de rotulo, nao
  independencia. O unico precedente vivo e declaracao voluntaria de linhagem em
  `research/tarefas/T-159/eventos/000009-tarefa-transicao.md:19` (`DEC-010` §6);
- **sete perguntas em aberto** listadas em `DEC-010` §7, nenhuma respondida la.

## Decisão

**Aceita pelo planejador em 2026-09-08 por `agente-3`.** Encaminhada para `T-176`.

**Escopo: uma tarefa, e nao duas [juizo do planejador].** As duas metades — desenhar o
esquema e instalar a cobranca — foram postas na mesma entrega por tres razoes, e nenhuma e
estetica:

1. **separadas, a metade de desenho fica sem criterio de morte falseavel.** O unico criterio
   forte disponivel — a cobranca reprovar um afrouxamento, com teste que falha hoje — so
   existe se as duas caem juntas. Sozinho, o desenho morre por "existe um documento", que e
   o defeito que a secao "Busca de duplicata" acima ja nomeia: prosa dentro de uma decisao
   fechada. O papel do planejador proibe criar tarefa sem criterio de morte, e um criterio
   assim seria oco;
2. **o intervalo entre duas rodadas E a janela sem guarda** que `DEC-009` §10 chama de "a
   falha grave". Entregar o desenho e esperar a rodada seguinte mantem a janela aberta e
   ainda publica qual degrau da escala e barato;
3. **o pool nao sustenta dois saques.** Reproduzi o script de `DEC-010` §4 as `01:04:42Z`
   de 2026-09-09 UTC, da raiz do repositorio, e a saida bateu com a de la —
   `janela=30d transicoes=1667 rotulos=90 linhagens=35` e
   `janela=7d transicoes=323 rotulos=37 linhagens=6`. Cada entrega ja consome tres atores
   distintos pelas guardas de `research/ferramentas/tarefas.js`; duas entregas sacam duas
   vezes pela mesma pergunta.

O risco de "nao cabe num ciclo" foi tratado por **fatia de conteudo, nao de natureza**: a
cobranca exigida em `T-176` e so a do nivel mais alto, e o contrato manda **bloquear** com
medicao — nunca entregar so o desenho — se as duas metades nao couberem.

**Papel reencaminhado.** `papel_alvo` segue `diretor` neste documento, mas `T-176` nasceu com
`papel: agente-cientifico`: `papeis/diretor.md` e por lab e a §6 dele confina as saidas a
`outbox/propostas.md`, enquanto a entrega inclui codigo em `research/ferramentas/` e teste
executado. Endereca-la ao diretor produziria bloqueio por falta de autoridade — o modo de
falha que `planejar.js` cita como `OP-017`. A metade de decisao continua atravessando o rito
que `DEC-009` §4 abriu.

**O que esta triagem NAO fez:** nao desenhou o esquema, nao respondeu nenhuma das sete
perguntas de `DEC-010` §7, nao editou `AGENTS.md`, `escalada-ao-dono.md`, `PAPEIS.md`,
papel nenhum nem `DEC-*`, e nao executou `T-176`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
