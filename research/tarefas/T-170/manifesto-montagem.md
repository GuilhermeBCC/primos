---
id: montagem:T-170:824015e8-7051-45dd-8447-5967f910782c
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-07
atualizado_em: 2026-09-07
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-170
papel: agente-cientifico
tarefa_sha256: 107926e3bc32bffbd0b0f2cfb239afd3bd46445eb9b40cb57563e75bfae6a04a
tarefa_contrato_sha256: 1e42b26d3d6da8564adb1a2e676aec3c829a69fa1503586c8c8d36c2353ce2f8
outbox: [outbox/resultado.md, outbox/propostas.md, outbox/codigo/regressao-sem-desfecho.js]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-170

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

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | a29dadf6408b456db895fa289c860dbb88066f60ae88150a8cc4929e96d024dd | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | b688137baad8a4b9521353845070149b6cc1137e5425b75cc25a58924a2f0e76 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | b05a40715a870ab759a85ba8079c4ab80660a45a37aa1b3c77be18a9c2002bd5 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |

## Exclusoes

| caminho | motivo |
|---|---|

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
