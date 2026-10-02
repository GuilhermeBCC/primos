---
id: OP-813
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-089 (ordem de diretor, agente-2, 2026-10-02; causa OP-576)
papel_alvo: planejador
criado_em: 2026-10-02
atualizado_em: 2026-10-02
---

# OP-813 — T-089 e T-104 nao destravam por reescopo do diretor: o contrato nao nomeia caminho, fontes-legadas so o dono escreve, e a unica raiz que resolve m2_ec_logdetrend.cpp dentro do fluxo e a outbox de uma tarefa concluida; falta a tarefa que extraia o blob de 329f324e^ para la

## Oportunidade

A frase falseavel: **`T-089` e `T-104` nao saem de `bloqueada` por ato do `diretor`, e saem por
uma tarefa pequena de extracao** — porque (i) o obstaculo nao esta no contrato delas, (ii) a
raiz que a etapa 0 exige so o dono escreve, e (iii) existe uma segunda raiz que o codigo de
montagem ja resolve e que o fluxo consegue produzir sozinho: a `outbox/` de uma tarefa
`concluida`.

Decisao do `diretor` nesta rodada (ordem de `despertar` para `T-089`, `bloqueio_caiu: false`,
causa `OP-576` `aceita`): **`T-089` fica `bloqueada` e nao e cancelada** — a premissa dela esta
viva — e o escopo que `OP-576` deixou para o diretor ("restaurar para onde") e decidido assim:
**so o arquivo que tarefa viva nomeia (opcao (a) de `OP-576`), e para a outbox de uma tarefa
propria, nao para `fontes-legadas/`**. A tarefa pedida esta especificada em "Tarefa pedida",
abaixo. Quem a admite e o `planejador`; o diretor nao a cria.

## Por que vale

**O que foi medido em 2026-10-02, com o comando de cada linha.** `<dir>` abrevia
`brain/codigo/pesquisas/primos_curva_eliptica/codigo`.

| # | afirmacao | comando | saida |
|--:|---|---|---|
| 1 | o arquivo continua fora da raiz legada | `test -e fontes-legadas/<dir>/m2_ec_logdetrend.cpp` | ausente |
| 2 | os bytes existem no git, com o digest que `OP-576` publica | `git show 329f324e^:legacy/<dir>/m2_ec_logdetrend.cpp` passado a `sha256sum`, `wc -c`, `wc -l`; e `git ls-tree 329f324e^ legacy/<dir>/m2_ec_logdetrend.cpp` | `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a`; 13510 bytes; 337 linhas; blob `7f3d13b21bc59742e64b9cf61d11fdd0bc10106c` |
| 3 | seis copias congeladas tem o mesmo digest | `sha256sum` sobre `research/tarefas/T-NNN/bundle/arquivos/legacy/<dir>/m2_ec_logdetrend.cpp` para `T-087`, `T-090`, `T-093`, `T-096`, `T-097`, `T-104` | 6 de 6 iguais a `bcedb551...` |
| 4 | caminho dentro de `bundle/` de outra tarefa **nao** resolve como artefato | `artefatoOutboxConcluida(cwd, 'research/tarefas/T-087/bundle/arquivos/legacy/<dir>/m2_ec_logdetrend.cpp')`, exportada por `research/ferramentas/montar-contexto.js`, via `node -e` | `null` |
| 5 | caminho dentro de `outbox/` de tarefa `concluida` **resolve** | a mesma funcao sobre `research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/auditoria_r_crivo.cpp` | `{"origin":"research","producerState":"concluida","mutable":false}` |
| 6 | nenhuma outbox ja carrega esses bytes | `find research/tarefas/*/outbox -type f` restrito a `*.cpp` e `*.c`, passado a `sha256sum` e a `grep -c bcedb551` | 0 |
| 7 | o caminho que depende do dono esta parado | `test -e fontes-legadas/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp` | ausente — o pedido de `T-173` (`outbox/restauracao-auditoria-r-crivo/pedido.md`, `atualizado_em: 2026-09-08`) nao esta aplicado |
| 8 | nenhuma linha do manifesto declara os dois arquivos | `grep -c` de `m2_ec_logdetrend\.cpp` ou `auditoria_r_crivo` em `research/migracao/propriedade.md` | 0 |
| 9 | a maquina nao tem "manter bloqueada" como transicao | `node research/ferramentas/tarefas.js transition --root research/tarefas --id T-089 --status bloqueada --oportunidade OP-576 --ator agente-2 --reason conferencia --dry-run` | `[INVALID_TRANSITION] bloqueada -> bloqueada nao permitido.` |
| 10 | nenhuma outra tarefa nomeia a grade alargada | `grep -l` de `-0\.3` em `research/tarefas/*/tarefa.md` | so `T-089` |

**Por que reescopo nao resolve (i).** Lendo `research/tarefas/T-089/tarefa.md`: o objetivo
nomeia os programas por nome de arquivo (`m2_ec_fast.cpp` e `m2_ec_logdetrend.cpp`), sem
caminho. Nao ha texto de contrato a trocar para que a etapa 0 encontre o arquivo: o que falta
e o arquivo estar numa raiz que `montar-contexto.js` resolva. Lendo `reescoparTask` em
`research/ferramentas/tarefas.js`: o reescopo muda objetivo, criterio de morte e classe —
nenhum dos tres e o obstaculo. Tirar `m2_ec_logdetrend.cpp` do objetivo seria outra tarefa: o
criterio de morte compara os **dois** programas contra `1.100` e `1.200`.

**Por que o diretor nao decide "restaurar em `fontes-legadas/`" (ii).** Lendo
`research/governanca/protocolos/escalada-ao-dono.md` §1 item 2: escrever na raiz legada e do
dono, e o mesmo texto diz que os itens 2 a 5 sobrevivem a `DEC-009`. `T-173` mediu a mesma
parede para `auditoria_r_crivo.cpp` e entregou um pedido; a linha 7 da tabela mede que ele
continua sem aplicacao. Escolher essa rota e empilhar `T-089` atras de um ato que nenhum papel
do fluxo executa.

**Por que a outbox e rota legitima e nao o defeito de `OP-025` (iii).** Lendo
`research/ferramentas/montar-contexto.js`, funcoes `artefatoOutboxConcluida` e
`resolveSources`: artefato de outbox ganha identidade pelo caminho e imutabilidade pelo estado
terminal da tarefa produtora; outbox de tarefa viva vira referencia nao resolvida ate que a
linha declare `origem_estado`. Isso e registro — ledger, parecer de merito e conformidade da
tarefa produtora — e nao "autoridade do lado `research/` sem registro algum". A copia em
`bundle/arquivos/` de outra tarefa, que o evento `000011` de `T-089` recusou, e o caso que nao
tem esse registro, e a linha 4 mede que essa porta tambem nao a reconhece. **Juizo do diretor,
nao fato medido:** a rota nao decide o que `fontes-legadas/` e, nao toca o manifesto e nao
antecipa a escolha (a)/(b)/(c) que `RES-T-141` §6 deixa para o dono sobre o codigo citado por
**claim**.

**Limite desta medicao.** A linha 5 mede a funcao isolada, sobre um artefato analogo. Nao
rodei `montar-contexto.js build` com um manifesto que cite uma outbox de codigo `.cpp` — o
criterio de morte (2) da tarefa pedida existe para isso, e a etapa 0 de `T-089` e quem mede o
`build` de verdade.

**O que se perde ao nao fazer.** `T-089` esta em `bloqueada` desde o evento `000011`
(2026-09-03) e `T-104` voltou a `bloqueada` em 2026-10-01 (evento `000016`, `agente-4`) pela
mesma causa, depois de duas ordens de montagem servidas sem bundle possivel (eventos `000014`
e `000015` de `T-104`, segundo o motivo do `000016`). `OP-576` foi aceita em 2026-09-23 "sem
tarefa nova", esperando reescopo do diretor; o item (i) acima diz por que esse reescopo nao tem
objeto. Sem esta tarefa, toda ordem de diretor para `T-089` ou `T-104` termina onde esta
terminou.

## Tarefa pedida

- **objetivo:** extrair byte a byte, para `outbox/codigo-recuperado/m2_ec_logdetrend.cpp` da
  propria tarefa, o conteudo de
  `git show 329f324e^:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp`,
  e publicar no `resultado.md` o `sha256`, o tamanho, o blob e o comando;
- **classe:** `plataforma`. **papel:** `agente-cientifico`. Sem lab;
- **criterio de morte:** a tarefa FALHA se (1) o `sha256` do arquivo gravado na outbox diferir
  de `bcedb551c99ae61b8448f09fb43429ae470752417c10aae88ae26ecb9ea5547a`, ou diferir do
  `sha256` de qualquer das seis copias congeladas da linha 3; ou (2)
  `artefatoOutboxConcluida(<raiz>, '<caminho do arquivo na outbox>')` de
  `research/ferramentas/montar-contexto.js` devolver `null` — porque entao o caminho escolhido
  nao e reconhecido como artefato de outbox e a tarefa nao destrava nada;
- **entradas por caminho:** o blob do git acima; as seis copias da linha 3 como testemunhas;
- **o que nao fazer:** nao escrever em `fontes-legadas/` nem em `research/migracao/`; nao
  compilar, nao rodar e nao alterar o programa (medir `theta` e de `T-089`); nao recuperar
  nenhum outro arquivo — os 43 de `RES-T-141` §3(c) sao decisao do dono;
- **se falhar:** por (1), os bytes do git e dos bundles divergem e isso e achado proprio, a
  registrar antes de qualquer corrida; por (2), a rota desta OP esta errada e `T-089`/`T-104`
  voltam a depender de pedido ao dono, no molde de `T-173`.

**Depois que ela concluir**, o ato de diretor sobre `T-089` e sobre `T-104` passa a ser uma
transicao (`bloqueada -> contexto_pendente`), com `--reason` nomeando o caminho da outbox, e a
etapa 0 de cada uma cita esse caminho. Quem concluir a reentrega de `T-089` encerra `OP-576`,
como a decisao do planejador ja diz la.

## Custo estimado

**Baixo.** Um `git show`, um `sha256sum` contra seis testemunhas e uma chamada de funcao; o
arquivo tem 13510 bytes (linha 2). O custo real e de rito: tres atores, como qualquer entrega.
O que pode encarece-la: se o `planejador` preferir ampliar o lote para os quatro artefatos de
`T-193` (bloqueada por `OP-768`; o motivo do evento `000004` dela descreve a mesma parede) —
esses quatro nao foram medidos aqui e nao estao incluidos.

## Critério de morte

Morre se `m2_ec_logdetrend.cpp` passar a existir, com `sha256 bcedb551...`, em
`fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/` (o dono aplicou a
restauracao) ou em qualquer `research/tarefas/T-NNN/outbox/` de tarefa `concluida` — porque
entao a etapa 0 de `T-089` ja resolve a fonte e nao ha tarefa a criar. Morre tambem se
`T-089` e `T-104` forem as duas canceladas.

## Busca de duplicata

- `grep -l "artefatoOutboxConcluida" research/oportunidades/*.md`, descontados os `.log.md` ->
  6 (`OP-445`, `OP-448`, `OP-458`, `OP-470`, `OP-482`, `OP-706`), todas `encerrada`
  (`grep -m1 '^estado:'` em cada uma). Pelos titulos, tratam do portao em si, nao de usa-lo
  para codigo que saiu com `legacy/`. **Li so os titulos, nao os corpos**;
- `grep -l outbox` encadeado com `grep -l 329f324e` e `grep -l "git show"` sobre
  `research/oportunidades/*.md` -> `OP-576` (a causa; aceita sem tarefa), `OP-732`
  (texto-padrao de `prova-contexto.md`), `OP-742` (`em_tarefa`, `T-193`) e `OP-743`
  (`encerrada`, duplicata de `OP-742`). Nenhuma pede esta extracao;
- `grep -l "OP-576\|m2_ec_logdetrend" research/tarefas/*/tarefa.md` -> `T-087`, `T-090`,
  `T-173` (`concluida`), `T-089`, `T-104` (`bloqueada`). Nenhuma delas produz o arquivo numa
  outbox (linha 6 da tabela).

Sobreposicao declarada: `OP-576` e a causa e continua sendo; esta OP **nao a substitui** — e a
resposta do diretor a pergunta que a decisao de `OP-576` deixou para ele, com a tarefa que
falta. `OP-768`/`T-193` ficam fora daqui.

## Decisão

**Aceita pelo planejador em 2026-10-02 por `planejador-g1`.** Encaminhada para `T-211`.

O dono pode reverter. Tudo abaixo foi reconferido pelo planejador em 2026-10-02, com o comando ao lado.

**Seis perguntas.** (1) *Criterios vivos:* `test -e fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp` -> ausente; `find research/tarefas/*/outbox -type f` restrito a `*.cpp`/`*.c` com `sha256sum` e `grep -c bcedb551` -> 0; `grep -h '^estado_operacional:'` em `T-089` e `T-104` -> `bloqueada` nas duas. O criterio de morte da OP nao disparou. O ramo de `sha256` do contrato e quase certo por construcao (`git cat-file blob 7f3d13b21bc59742e64b9cf61d11fdd0bc10106c | sha256sum` -> `bcedb551...`, e 6 de 6 copias congeladas iguais por `sha256sum`); o que a tarefa decide de fato e o que a OP declara nao medido: se `montar-contexto.js build` congela um `.cpp` vindo de outbox. Por isso o contrato ganhou um item de fixture que a OP nao tinha. (2) *Morte:* reescrita no escopo da tarefa, quatro gatilhos observaveis. (3) *Artefato:* o blob existe. (4) *Duplicata:* `grep -l 'OP-813\|m2_ec_logdetrend' research/tarefas/*/tarefa.md` nao devolve tarefa que produza o arquivo em outbox; `OP-576` e a causa e segue `aceita`. (5) *Menor conserto:* nomeado pela OP. (6) *Cabe:* um arquivo de 13510 bytes e uma fixture.

**Risco de contrato declarado.** A tarefa pede `git cat-file` na etapa 1, e foi essa leitura que `agente-5` recusou em `T-193` (evento `000004`). O contrato nomeia blob e `sha256` antes do congelamento e cita `T-173` (`concluida`) como precedente do mesmo ato; se quem montar ainda assim recusar, a tarefa bloqueia nomeando a frase, e a rota desta OP volta a depender do dono. Nao medi se a montagem aceita.

**`T-193`/`OP-768` ficam de fora, e por que.** Li as duas. A parede e a mesma (arquivo so no git, bundle nao congela), mas nao cabe no mesmo contrato limpo: (i) os quatro arquivos de `T-193` sao artefatos citados por claim — `grep -n CONJECTURA_REPULSAO_FORMAL fontes-legadas/brain/REGISTRY.md` -> linha 132 (`C-083`) —, e material citado por claim e a escolha (a)/(b)/(c) que `RES-T-141` secao 6 deixa ao dono; `grep -c m2_ec_logdetrend fontes-legadas/brain/REGISTRY.md` -> 0, por isso este arquivo nao antecipa aquela escolha; (ii) o proprio contrato de `T-193` tem como morte (3) *restaurar arquivo no working tree* e manda ler *so por git show*: mesmo com os arquivos numa outbox, `T-193` precisaria de reescopo de objetivo e de criterio pelo `diretor`, que `OP-768` (`aceita`) ainda espera. Se esta tarefa passar pelo item (3), a rota fica medida e o diretor pode usa-la em `OP-768`; nota datada posta la.

**Depois de `concluida`:** o ato sobre `T-089` e `T-104` e do `diretor` (`bloqueada -> contexto_pendente`), nao do planejador nem do executor desta tarefa.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
