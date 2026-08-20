---
id: montagem:T-073:e071f613-a9b1-4cf2-b2f5-aff9eb7bfdf1
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-19
atualizado_em: 2026-08-19
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-073
papel: agente-cientifico
tarefa_sha256: ce0922637b25730a09c3bff9da093cc9898cf095bb536b0d86d27da7a9a0722a
outbox: [resultado.md]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-073

## Instrucoes

Proposta pelo executor de T-047, confirmada por agente-2. Motivo declarado: RES-T-047 secao 2.2 mediu que `m.vazao.gargalo` so e lido em `retrospectiva.js:409`, dentro do `if` da linha 408, e a linha 412 e o unico texto de achado que o cita; o gargalo nao tem gatilho proprio em lugar nenhum de `achados()`. CRITERIO DE MORTE: se, depois da mudanca, uma rodada com `vazao.gargalo.estado == "criada"` e zero paradas acima de 72h ainda nao produzir nenhum achado que contenha a palavra `criada`, a tarefa falhou — e exatamente a condicao medida em RES-T-047 secao 3. NAO promover claim e nao escrever em obsidian/.

ESCOPO E PERMISSOES, escrito pelo montador porque a linha padrao de montagem nao serve a esta tarefa e o conflito nao pode ficar implicito. A linha padrao diz "nao escreva fora da outbox"; o criterio de morte desta tarefa exige rodar `retrospectiva.js` DEPOIS de altera-lo, e o alvo da alteracao e um arquivo do repositorio. As duas coisas nao cabem juntas, e a resolucao e esta:

1. CONTEXTO: use somente o bundle. Nao pesquise o repositorio para reconstruir contexto, nao abra caminho externo, nao use rede. Se faltar fonte, devolva com ponto-alvo — a falta e falha desta montagem, nao sua.
2. EDICAO AUTORIZADA: `research/ferramentas/retrospectiva.js`, e somente ele. O precedente e T-069 e T-070, mesma classe e mesmo papel: editaram `tarefas.js` e `despertar.js` a partir do fonte congelado no proprio bundle. O sha256 congelado aqui (a0f8f83fa3dd06c4c8d58d85b7b6356dc80095df283698317649d85e511e588f, 32.884 B) e o estado vivo em 2026-08-19; edite em cima dele.
3. EXECUCAO SEM EFEITO COLATERAL: `retrospectiva.js` GRAVA `research/projecoes/retrospectiva-<data>.md` no fim de `main()` (linhas 579-581 do fonte congelado). A flag `--json true` retorna na linha 578, ANTES da gravacao: e o unico modo read-only. Rode so com `--json true`. Nao gere projecao nova em `research/projecoes/` — as sete projecoes de 12 a 19/ago estao congeladas neste bundle como serie medida, e sobrescrever a de hoje destroi ponto de medicao alheio. `RES-T-047` secao 3 e `OP-224` conferiram o sha256 da projecao de 19/ago antes e depois de rodar com `--json true` e ele nao mudou; reproduza essa conferencia.
4. COMO PRODUZIR A CONDICAO DO CRITERIO DE MORTE: `main()` aceita `--root <dir>` e o repassa a `medir({ root })`, que e a raiz das TAREFAS (`medirVazao(root, ...)`, linha 348). `PROJECT_ROOT` e fixo em `path.resolve(__dirname, "..", "..")` (linha 42) e continua servindo labs, oportunidades, revisoes e pulso. Isso basta para montar, num diretorio de trabalho FORA de `research/tarefas/`, uma raiz sintetica de tarefas em que `vazao.gargalo.estado == "criada"` e nenhuma parada viva cruza 72h — que e exatamente a condicao pre-registrada. Nao crie tarefa na fila real e nao transicione tarefa real nenhuma.
5. SAIDA: `outbox/resultado.md` (obrigatoria) e `outbox/propostas.md` (opcional). Nenhum outro arquivo do repositorio, alem do `.js` do item 2, pode ser escrito.
6. NUNCA: escrever em `obsidian/` ou `legacy/`; promover claim; alterar `research/governanca/`; integrar a propria entrega.

COLISAO DECLARADA, E ELA E REAL. `T-072` — "dar limiar proprio ao gargalo, medido por espera media e nao por soma vitalicia" — nasceu da MESMA `outbox/propostas.md` de T-047, foi confirmada por `agente-2` no mesmo despacho, esta em `contexto_pendente` neste instante (medido por `node research/ferramentas/tarefas.js list --root research/tarefas`) e edita a MESMA funcao `achados()` de `retrospectiva.js`. `research/tarefas/T-072/tarefa.md` esta congelado neste bundle para voce ler o escopo dela. A divisao, lida das duas `tarefa.md`: T-073 responde COMO O GARGALO VIRA ACHADO PROPRIO, isto e, separar as duas grandezas que hoje as linhas 407-413 fundem, para que `vazao.gargalo` deixe de depender do portao de `vazao.paradas`; T-072 responde QUAL GRANDEZA E O LIMIAR desse achado. Se voce chegar a resolver as duas, isso NAO e desta tarefa: proponha em `outbox/propostas.md` e deixe a decisao para outro ator. Se a sua mudanca tornar T-072 sem objeto, diga isso no resultado — mas nao a cancele, nao e sua autoridade.

O QUE JA FOI MEDIDO E NAO PRECISA SER REMEDIDO, tudo congelado em `arquivos/`:

- `RES-T-047` secao 2.2 — `m.vazao.gargalo` so e lido em `retrospectiva.js:409`, dentro do `if` da linha 408, e a linha 412 e o unico texto de achado que o cita. Essa e a leitura que o objetivo desta tarefa cita.
- `RES-T-047` secao 2.3 e `OP-223` — `vazao.paradas` (linhas 105-109: so tarefa NAO terminal, estado ATUAL, tempo aberto desde o ultimo evento) e `vazao.espera_por_estado` (linhas 90-97: TODA tarefa, intervalos fechados) nunca olharam o mesmo conjunto. Sao populacoes disjuntas, nao um relogio que zera. `OP-055`, que e a origem declarada desta tarefa, atribui o defeito a recriacao zerar o relogio: `OP-223` mediu que esse diagnostico nao explica 1359,2h somadas em `criada` com ZERO tarefas vivas em `criada`. Leia `OP-055` pelo criterio de morte que ela pre-registrou, nao pelo mecanismo que ela supoe.
- `OP-224` — `LIMIARES.horasParadaViva` (72, linha 59) e o PRIMEIRO dos dois portoes em serie, e nunca foi cruzado de 12 a 19/ago: zero das 19 paradas vivas, maior 49,6h. A assinatura textual da linha 412 nao aparece em nenhuma das sete projecoes congeladas. Isto e o que torna a condicao do seu criterio de morte a condicao NORMAL de hoje, e nao um caso artificial: o achado esta inerte, nao so cego.
- `OP-225` — `media_horas` (linha 115) e `total_ms / passagens` sobre a soma VITALICIA, isto e, media cumulativa amortecida por construcao, nao taxa recente. Isto e material se voce for escolher grandeza; e a escolha de grandeza e de T-072, nao sua. Registrado aqui para que voce nao a adote por engano como se fosse taxa.
- `RC-T-047` (severidade `maior`, estado `aberta`) e o parecer que reproduziu integralmente a medicao de `RES-T-047`. Ele esta congelado inteiro. `RES-T-047` esta `em_revisao`: trate os numeros dele como medidos e reproduzidos, e nao como claim promovido.

SOBRE O CRITERIO DE MORTE HERDADO, e por que aqui ele vale com o sinal certo. `OP-226` mediu que o `criterio_de_morte` de uma oportunidade e copiado verbatim para a tarefa derivada e chega invertido quando a oportunidade descreve o CONSERTO e a tarefa derivada apenas MEDE o defeito — foi o que aconteceu com T-047. T-073 e a tarefa do CONSERTO, entao o criterio gravado no front matter de `research/tarefas/T-073/tarefa.md` mede voce na direcao certa e nao precisa de reconciliacao. Nao repita a distincao de `RES-T-047` secao 6 como se fosse sua.

AGENTS.md secao 2.10, integral, porque ela alcanca voce e nao pode ser congelada (o resolvedor so aceita fonte sob `research/` ou raiz legada; `OP-176`, aberta): "Ao afirmar algo sobre o estado do repositorio, nomeie o comando que produziu a afirmacao — `grep`, o script que rodou, o teste que passou. Se a afirmacao veio de LER e nao de RODAR, ela e leitura e se escreve como leitura: 'lendo X, parece que...'. [...] E verificacao de artefato, nao de intencao: leia o parecer, a decisao ou o resultado e pergunte, por afirmacao, 'onde esta o comando?'. Afirmacao sem comando e NAO-VERIFICADA e nao sustenta conclusao — mesma consequencia que a secao 2.4 da a numero sem fonte. [...] Nao pede comando para juizo, para citacao de documento que voce reproduz literalmente, nem para o que voce declara como hipotese. Pede para o que voce apresenta como FATO DO REPOSITORIO."

O papel integral que voce executa esta em `arquivos/research/governanca/papeis/agente-cientifico.md` — `bundle/papel.md` e um ponteiro de 312 B, nao o papel (`OP-143`, aberta).

Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 66a2fc0d49eca0ff1044cb763f7f240fbc4e929ec5138ff223935dcad9562864 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 7d48ba5dcc613a7e44342ae89e4d8f56b92d2254e5de90b935cf7866b6f3d4ff | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | e2d66730edf54ef9185202e6aa46b9d3a3ffc1d22dd5f70ba75e28917caea0f1 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | bda68d6995a32d8af2aef074bed80ca0511d4bb70dbaf75500b43624fa8f1f46 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d4ce2958c6c5c1a2b1446dfbfaa343c21eb25e7568b19e6cfde4760cdec85589 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | a0f8f83fa3dd06c4c8d58d85b7b6356dc80095df283698317649d85e511e588f | o alvo da edicao: LIMIARES linhas 57-60, medirVazao linhas 84-125, achados() e o bloco fila-parada linhas 405-413 |
| RES-T-047 | research/tarefas/T-047/outbox/resultado.md | 80399416c8c55347f70d5fd7ced6811af276c1385d3b370ec1f8e5b411921155 | a medicao que a tarefa cita: secao 2.2 (o gargalo nao e gatilho), 2.3 (populacoes disjuntas), 3 (estado vivo), 4 (a serie), 5 (anomalia) |
| PROP-T-047 | research/tarefas/T-047/outbox/propostas.md | 761a09069bde492eb26bb00f140e61b727abad09cd24db7ff946744059f97747 | a proposta confirmada que originou T-073, e a decisao de agente-2 que tambem criou T-072 |
| RC-T-047 | research/revisoes/RC-T-047-a-medicao-de-res-t-047-reproduz-integralmente-e-a-leitura-de.md | a718d0f9984abed1bddd1f670ef6842a30d442533b885c47ab883cfbd12b6e5f | parecer que reproduziu integralmente a medicao de RES-T-047; severidade maior, estado aberta |
| OP-055 | research/oportunidades/OP-055-recriacao-de-tarefa-zera-o-relogio-de-parada-e-o-gargalo-cri.md | edc9b0904c4d746250a4c20cea7dbcff695d7048aa16d8b086db9ba45ba5fe2d | origem declarada da tarefa e o criterio de morte pre-registrado; o mecanismo que ela supoe foi corrigido por OP-223 |
| OP-223 | research/oportunidades/OP-223-op-055-atribui-o-defeito-a-recriacao-zerar-o-relogio-e-o-mec.md | e208c84dc68f8bdedf75c587dcc027424f301ddac96c7e0b3c62dcc543ad1622 | corrige o mecanismo de OP-055: populacoes disjuntas, nao relogio zerado |
| OP-224 | research/oportunidades/OP-224-limiares-horasparadaviva-72h-nunca-foi-cruzado-de-12-a-19-ag.md | 55ca3817ad29c79e090f0637fd75407cd02ebc239d5c77d7e67fd3c197810552 | o portao de 72h nunca mordeu na janela medida: e o que torna normal a condicao do criterio de morte |
| OP-225 | research/oportunidades/OP-225-media-horas-de-retrospectiva-js-115-e-media-cumulativa-vital.md | 41a1aa9e755a2e92ac3fba0f4d380f42e0a3961aca39d7cd45a1f00bf30fb7d4 | media_horas e media cumulativa vitalicia, nao taxa recente; a escolha de grandeza e de T-072, registrada aqui para nao ser adotada por engano |
| OP-226 | research/oportunidades/OP-226-criterio-de-morte-da-oportunidade-e-copiado-verbatim-para-a-.md | 2215e0e2e2539261dc438d894ebbd155d86b0efa7a945c0252c89a155e4953f9 | criterio herdado chega invertido quando a derivada mede em vez de consertar; T-073 conserta, entao aqui o sinal esta certo |
| T-072 | research/tarefas/T-072/tarefa.md | b6c437828e5e129ca3ae2827942210742276294122c8fca33143ba8d345cc500 | tarefa irma, mesma origem e mesma funcao achados(); congelada para o executor ler a fronteira de escopo |
| RETRO-2026-08-12 | research/projecoes/retrospectiva-2026-08-12.md | b4e6bec0c6724711716bf525ddcc3a76656db6d9117fbe121bdf06f2e497a8be | serie congelada: ponto 1 dos 7 em que fila-parada nao aparece |
| RETRO-2026-08-13 | research/projecoes/retrospectiva-2026-08-13.md | 51efbaf3a9bcf8e38b0e29d411da6218f34ed2bec5ff44db4ee7bf2037d22ad4 | serie congelada: ponto 2 dos 7 |
| RETRO-2026-08-14 | research/projecoes/retrospectiva-2026-08-14.md | df9ccbf5a0921e08d22adb6a0f764718bc1da14093a0c8624ee104835ae5c2b2 | serie congelada: ponto 3 dos 7 |
| RETRO-2026-08-15 | research/projecoes/retrospectiva-2026-08-15.md | 9ac13587c28374e2e010ff2e743ff62650f1749e374155d1fb5c166a301f5060 | serie congelada: ponto 4 dos 7 |
| RETRO-2026-08-16 | research/projecoes/retrospectiva-2026-08-16.md | 3f31ee732028e9a9c4a2dfad386a8167d961c6e5547124e90b12fed4de1acec0 | serie congelada: ponto 5 dos 7 |
| RETRO-2026-08-18 | research/projecoes/retrospectiva-2026-08-18.md | 2ccf173d33c256359894e81cfbdd54879fe91c338c140dadeb0b28e25a9a009f | serie congelada: ponto 6 dos 7 |
| RETRO-2026-08-19 | research/projecoes/retrospectiva-2026-08-19.md | 06dca6eb90b255d3f5002e24163c303d858178836fe33cf1a645a5f418f2597f | serie congelada: ponto 7 dos 7, e a projecao cujo sha256 nao pode mudar por causa desta tarefa |

## Exclusoes

| caminho | motivo |
|---|---|
| research/migracao/propriedade.md | excluida deliberadamente pelo montador: 188.923 B, e ledger de MIGRACAO de entidade cientifica. T-073 nao toca entidade nenhuma — altera achados() e medirVazao em retrospectiva.js. NAO aparece na tabela de Arquivos e NAO foi congelada (OP-175: declarar nas duas tabelas e congelar mesmo assim foi lido pelo executor como ausencia) |
| AGENTS.md | fora das tres portas do resolvedor (so research/ ou raiz legada); OP-176, aberta. A secao 2.10, que e a que alcanca o executor, vai integral em instrucoes.md |
| research/governanca/papeis/montador-contexto.md | papel desta montagem, nao do executor; fora de escopo para quem executa. Registrado aqui porque OP-217 mostra que ele nunca chega por varredura |
| research/ferramentas/tarefas.js | nao e alvo desta tarefa: T-073 nao toca a maquina de estados. Excluido por decisao, e nao por lacuna — retrospectiva.js le eventos pelo formato deles, nao por tarefas.js |
| research/tarefas/T-047/bundle/ | o bundle da tarefa-mae. As duas saidas dela (resultado.md e propostas.md) estao congeladas por caminho proprio; congelar o bundle inteiro duplicaria fontes ja presentes |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
