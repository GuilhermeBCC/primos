---
id: T-170
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-170
estado_operacional: montando_contexto
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: A tarefa **falha** se qualquer um destes disparar, cada um medido com comando e hora na entrega: 1. `npm test` nao voltar verde depois do conserto. A linha de base desta arvore, medida em 2026-09-07T20:09:44Z, e `tests 311 / pass 309 / fail 0 / skipped 2`, saida 0; qualquer `fail` acima de 0, ou saida diferente de 0, reprova; 2. o teste novo exigido em E5 **nao** reprovar na arvore sem o conserto — teste que passa dos dois lados nao trava regressao nenhuma, e a entrega tem de mostrar as duas saidas; 3. o inventario de E1 devolver **4 ou menos** superficies, ou uma varredura de conferencia com grafia diferente das declaradas achar superficie que enumera estado de oportunidade e que a entrega nem alterou nem declarou fora de escopo com razao. O piso e **5** porque a quinta — `research/testes/painel.test.js`, fora das raizes que `DEC-006` varreu — ja foi medida em 2026-09-07T20:08:37Z; 4. uma oportunidade posta no estado novo continuar sendo servida como candidata pela triagem de `research/ferramentas/planejar.js`, ou descrita por `research/ferramentas/despertar.js` com a frase "tem tarefa a caminho ou em curso", que para este estado e falsa; 5. a entrega **selar** o nome do estado como decisao propria em vez de leva-lo ao dono como proposta, ou **passar em silencio** pela subfaixa `falhou`/`cancelada`; 6. o `estado` de `OP-651`, ou de qualquer outra oportunidade ja existente, mudar — migrar o passivo esta fora de escopo, e reetiquetar `OP-651` a mao e o ato que o criterio de morte 4 dela proibe.
criado_em: 2026-09-07T20:15:09.132Z
atualizado_em: 2026-09-07T20:18:38.142Z
---

# T-170 — Implementar DEC-006 — estado proprio para oportunidade cuja tarefa terminou sem resolve-la

## Objetivo

Instalar na maquina de oportunidades o estado novo decidido por `DEC-006` — o estado em que fica a oportunidade cuja tarefa derivada chegou a estado terminal sem resolve-la — de modo que o inventario das superficies afetadas venha de varredura propria com mais de uma grafia, e nao herdado da contagem de "4 pontos" de `DEC-006`, que ja foi medida incompleta; que `npm test` volte verde com um teste novo que reprova na arvore sem o conserto; e que o identificador do estado saia daqui como PROPOSTA ao dono, nao como decisao tomada.

## Instrucoes

### Fonte e limite

Esta tarefa implementa `DEC-006`
(`research/governanca/DEC-006-oportunidade-sem-desfecho-ganha-estado-proprio.md`), que decidiu
a **forma** — um estado novo, fora dos cinco existentes — e **nao** o identificador. Leia
`DEC-006` inteiro antes de tocar em arquivo: as secoes 3, 5, 6 e 8 sao restricoes de contrato,
nao contexto. O dossie que instruiu a decisao e `research/tarefas/T-167/outbox/resultado.md`,
secoes 7 e 8. A oportunidade de origem e `OP-651`, que segue `em_tarefa` e assim deve continuar
ate o conserto existir.

### E1. Inventario medido das superficies, antes de editar

Entradas conhecidas, por caminho:

- `research/ferramentas/oportunidades.js:47` — `STATES`;
- `research/ferramentas/validar.js:252` — `OPPORTUNITY_STATES`;
- `research/ferramentas/painel/quadro.js:71` — `ORDEM_OPORTUNIDADE`; a ordem e a fila da
  esquerda para a direita, nao alfabetica, entao acrescentar exige **decidir a posicao**;
- `research/schemas/oportunidade.schema.md:25` (enumeracao) e `:47` (exigencia de artefato de
  `encerrada`, que **nao** se enfraquece);
- `research/governanca/protocolos/oportunidades.md` secao 5 — a norma escrita;
- `research/testes/operacao.test.js`, `research/testes/painel.test.js`,
  `research/testes/planejar.test.js` — a suite que cobre estas ferramentas.

Antes de editar, publique a lista das superficies que enumeram ou testam estado de oportunidade,
com o comando, a hora e **as grafias usadas**. A contagem "4 pontos" de `DEC-006` secao 4 e
herdada, e a propria secao 4 declara o limite: casa uma grafia literal so.

**Ela ja esta furada, e o furo foi medido no planejamento desta tarefa.** O comando
`node research/ferramentas/busca-literal.js buscar --termo (a lista literal com aspas, de recusada a encerrada) --em research/ferramentas --em research/schemas --em research/governanca --em research/testes`
rodado em 2026-09-07T20:08:37Z devolve **8** ocorrencias: as 3 de codigo dos pontos 1 a 3, 4
dentro do proprio `DEC-006` (prosa) e **1 em `research/testes/painel.test.js`**, que `DEC-006`
nao viu porque nao incluiu `research/testes` nas raizes varridas. Logo: **nao comece de "4"** —
comece da sua varredura.

Use ao menos **tres** grafias distintas, e ao menos uma que **nao** seja a lista completa
literal. Dois exemplos ja vistos aqui, que a varredura literal nao pega:
`research/ferramentas/oportunidades.js:280` enumera uma lista **parcial** (`aberta`, `aceita`,
`em_tarefa`) dentro de `aferirFila`, e `research/ferramentas/oportunidades.js:533` enumera
estados em **prosa**, na string de uso do comando.

Nao existe binario `rg` (ENOENT): use `node research/ferramentas/busca-literal.js`. Nao use
`grep -i -F` junto — aborta calado.

### E2. Proposta de nome, para o dono

`sem_desfecho` e **exemplo do dono, nao decreto** (`DEC-006` secao 3). Proponha o identificador
final com criterio escrito: o que o rotulo **afirma** (nada resolveu a oportunidade, e nao ha
tarefa a caminho), o que ele **nao** afirma, e como ele se le na coluna do painel. Entregue como
**proposta**. O nome vai parar na secao 5 do protocolo e na linha 25 do schema, e os dois sao
governanca protegida pelo item 1 de `research/governanca/protocolos/escalada-ao-dono.md` secao
1: **quem sela e o dono**. Propor outro nome nao contraria `DEC-006`; propor *nao criar estado
novo* contraria.

### E3. O conserto

Instale o estado em todas as superficies que E1 achou, e **declare a posicao escolhida na ordem
do painel, com a razao**. A entrada no estado novo tem de ser **ato com rastro**, no molde do
que `oportunidades.js` ja faz para `encerrar` (`encerrarOportunidade`, que escreve o estado no
front matter na linha 365) — **nao** edicao a mao do documento.

### E4. Classificacao explicita nas duas leituras que ja dividem estado em vivo e caido

Nao herde por omissao:

- `research/ferramentas/planejar.js:224` — a linha que recusa candidato cujo estado nao e
  `aberta` nem `aceita`. O estado novo **nao** e candidato a triagem, e e isso que o mantem fora
  do laco de recriacao (`DEC-006` secao 2). Nao altere essa linha para deixar o estado novo
  entrar;
- `research/ferramentas/despertar.js` — comentario da linha 576, filtro das linhas 594-611 e
  mensagens 656-662. Ali `aberta`, `aceita` e `em_tarefa` contam como causa de bloqueio **viva**,
  e a mensagem da linha 661 diz "tem tarefa a caminho ou em curso". Para o estado novo essa frase
  e **falsa**: a tarefa terminou e nada resolveu. Decida e **escreva** se a OP no estado novo
  continua causa de bloqueio viva — a posicao segura e que sim, porque nada a resolveu — e
  conserte a mensagem para nao afirmar tarefa a caminho.

### E5. Teste que reprova hoje

`research/tarefas/T-167/outbox/codigo/sonda-transicao-terminal.js` ja existe e hoje registra
`documento_mudou: false`; invertido — asserir que o documento mudou — ele e o teste de regressao
(dossie secao 8.3). Use esse caminho ou outro, mas o teste novo tem de **reprovar na arvore sem
o conserto e passar depois**, e a entrega mostra as duas saidas.

Linha de base do portao, medida no planejamento desta tarefa: `npm test` em 2026-09-07T20:09:44Z
devolveu `tests 311`, `pass 309`, `fail 0`, `skipped 2`, saida 0, em 52524 ms.

### As tres perguntas que `DEC-006` deixou abertas

**(i) Subfaixa `falhou`/`cancelada` (`DEC-006` secao 6b).** `DEC-006` responde a faixa
`concluida` e so ela. **No escopo desta tarefa esta declarar, nao estender por analogia:** o
conserto trata `concluida`; para `falhou` e `cancelada` a entrega escreve, em secao propria,
qual comportamento ficou instalado — o mais provavel e nenhum, a OP fica como esta — e **escala
a decisao ao dono**, com as duas subfaixas de `falhou` separadas (`research/ferramentas/tarefas.js`
exige, ao falhar, `--por-criterio-de-morte` **ou** `--oportunidade OP-NNN`; `FALHA_SEM_RASTRO`,
linhas 1215 e 1217: falha *pelo criterio de morte* e resultado, falha *com oportunidade nova* e
achado que voltou a fila, e ali a OP de origem quase certamente nao deve fechar). **Passar em
silencio reprova a entrega.**

**(ii) Passivo ja formado (`DEC-006` secao 6c). Migrar documento esta FORA DE ESCOPO.** Esta
tarefa **nao** reetiqueta oportunidade nenhuma. Retroativo obrigatorio ja mordeu este
repositorio duas vezes (`research/ferramentas/planejar.js:248`, `OP-019` e `OP-028`), e migrar
com o nome do estado ainda **nao selado** pelo dono seria migrar duas vezes. **No escopo:**
deixar o instrumento pronto — `research/tarefas/T-167/outbox/codigo/medir-orfas.js` e
`medir-orfas-v2.js` rodam hoje; a entrega diz onde esse medidor deve morar para virar varredura
permanente e o que falta para a migracao virar **um comando**, sem executa-la.

**(iii) Quem move (secao 6d) e o vinculo OP para tarefa (secao 6e).** O conserto zero da secao
8.1 do dossie — tolerar grifo na regex de vinculo, que leva o alcance de 20/29 para 29/29 — e
**pre-requisito de qualquer gancho automatico**. Se instalar gancho, o conserto zero vem antes,
no escopo de **B2 e so B2** (o caminho D foi retirado por produzir vinculo falso, secao 4.1). Se
nao instalar gancho, declare que a transicao e ato de quem conclui a tarefa e diga em que ponto
do rito ela entra. Se fizer `tarefas.js` escrever em `research/oportunidades/`, diga na entrega
que isso e **acoplamento novo**: hoje `tarefas.js` so le de la (dossie secao 7.2).

### O que NAO fazer

- **Nao mude o estado de `OP-651`**, nem de `OP-626`, `OP-632`, nem de nenhuma outra
  oportunidade. `OP-651` e a instancia auto-observada do defeito, e o criterio de morte 4 dela
  proibe reetiquetar a mao para escapar da propria estatistica;
- nao selar o nome do estado como decisao sua;
- nao enfraquecer a exigencia da linha 47 do schema — `encerrada` aponta o artefato que a
  resolveu, e e por ela que `encerrada` nao serve aqui;
- **nao reabrir a aresta de volta para `aceita` ou `aberta`.** `DEC-006` secao 5, transcrito do
  dossie secao 7.1: "as opcoes `aceita` e `aberta` so ficam seguras **depois** que a guarda de
  duplicata parar de ser cega. Isso e consequencia da secao 6, nao preferencia minha." A guarda
  foi medida cega em **29 de 29** casos (dossie secao 6). A opcao escolhida nao devolve a OP a
  fila, entao nao depende disso; mas **se a implementacao rotear a OP de volta por qualquer
  caminho, a restricao volta a valer**, e voltar aquelas duas seria decisao nova do dono;
- nao consertar a guarda de duplicata aqui: e item proprio (`DEC-006` secao 6a);
- nao tocar em `research/tarefas/T-167/` — esta `concluida` e nao se reescreve — nem em
  `obsidian/` nem em `fontes-legadas/`;
- nao usar `npm run research:preflight` como portao: ele falha hoje por
  `research/evidencias/brain/C-020/evidencia.md` (`OP-636`, outro ator). O portao desta tarefa e
  `npm test`. Nao conserte `OP-636` aqui.
