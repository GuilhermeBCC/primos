---
id: montagem:T-046:0e516edf-e93e-4dc1-a285-4645e829b309
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-18
atualizado_em: 2026-08-18
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-046
papel: agente-cientifico
tarefa_sha256: 44cd21a63e18789f3d6ce4030f87373d31314c1917a6898ae8e658d14c581ba9
outbox: [resultado.md]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-046

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-054-gatilho-da-melhoria-continua-nao-pertence-a-escada-do-desper.md (OP-054). Por que vale: A retrospectiva e o pulso da pesquisa são o único laço de melhoria e a única medição de Custo estimado pela oportunidade: Pequeno: uma condição na escada do `despertar.js` — contar tarefas terminais desde o NAO promover claim, nao classificar e nao escrever em obsidian/: a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Com 10+ tarefas terminais acumuladas desde a última retrospectiva, rodar o `despertar.js`: se ele não despachar o papel que executa a retrospectiva, a tarefa derivada falhou. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

ESCOPO. Medir se o gatilho por acumulo do passo 1 de melhoria-continua.md tem, em algum
ponto do sistema, quem o verifique e quem despache o ato. Nao e para executar uma
retrospectiva, nao e para alterar norma, ferramenta ou papel, e nao e para propor conserto
como se fosse achado: proposta vai em propostas.md, medida vai em resultado.md.

ENTRADAS, todas congeladas em arquivos/ e conferidas por sha256 em prova-contexto.md:

- research/governanca/protocolos/melhoria-continua.md — o gatilho, passo 1;
- research/governanca/protocolos/pulso-da-pesquisa.md — o par de mesmo gatilho;
- research/governanca/FLUXO.md e research/governanca/DESPERTAR.md — a escada declarada;
- research/ferramentas/despertar.js — a escada implementada, alvo do criterio de morte;
- research/ferramentas/planejar.js — elo intermediario: ele importa regraDoVazio de
  retrospectiva.js, entao a condicao pode nao estar em despertar.js e ainda assim existir;
- research/ferramentas/retrospectiva.js — a ferramenta que emitiria o ato;
- research/ferramentas/tarefas.js — define os estados terminais que o gatilho conta;
- research/projecoes/retrospectiva-2026-08-12.md ate -2026-08-18.md — seis retrospectivas
  ja emitidas, tipo avaliacao.retrospectiva. Elas sao evidencia direta e ambigua: existir
  uma por dia em seis datas consecutivas e compativel com cadencia de calendario, que e
  exatamente o que o passo 1 proibe. Medir, nao presumir;
- research/oportunidades/OP-054-...md — a oportunidade de origem.

ORDEM DE MEDICAO SUGERIDA, e o primeiro passo nao e opcional:

1. Estabeleca o MARCO. O gatilho conta acumulo *desde a ultima retrospectiva*, e a mais
   recente congelada aqui e de 2026-08-18. Se o acumulo desde o marco for menor que 10, a
   premissa do criterio de morte nao esta satisfeita neste instante, e isso e resultado a
   declarar — nao motivo para forcar a medicao nem para inventar outro marco.
2. Leia a escada em despertar.js e diga, com numero de linha, se existe condicao que
   despache retrospectiva. Ausencia se demonstra com a varredura que voce rodou e a lista
   de termos que ela cobriu, nao com a impressao de nao ter visto.
3. Repita em planejar.js e em FLUXO.md. Uma condicao que exista em planejar.js e nao em
   despertar.js muda a resposta do objetivo e tem de aparecer na entrega.

PERMISSAO DE COMANDO — excecao estreita e deliberada. O criterio de morte manda RODAR o
despertar.js, e nenhum bundle pode conter o estado vivo da fila. Voce esta autorizado a
executar, do diretorio do projeto, apenas esta forma:

    node research/ferramentas/despertar.js --ator <seu ator>

SEM `--reservar`. Medido nesta montagem: os dois ramos que mudam estado em despertar.js
estao ambos condicionados a `options.reservar` (linhas 511 e 514), e o comentario da linha
506 declara a intencao — "um despertar de inspecao nao deve mexer no estado". A forma
acima le e imprime. Qualquer outro comando de escrita, transicao, promocao ou geracao de
projecao esta fora, e `--reservar` em particular pegaria uma ordem que nao e sua.
Voce pode ler e varrer livremente os arquivos DENTRO de bundle/arquivos/.

O QUE ESTE BUNDLE NAO PERMITE MEDIR. O objetivo de T-046 afirma tambem que "a tabela de
comandos de AGENTS.md secao 3 nao lista o comando". AGENTS.md nao pode ser congelado por
nenhuma das tres rotas do resolvedor — nao tem cabecalho e vive na raiz — e por isso consta
na tabela de Referencias nao resolvidas, nao omitida. OP-176 registra o defeito e segue
aberta. Declare essa metade como NAO MEDIDA. Nao a substitua por leitura de memoria nem
por inferencia a partir do que o bundle contem.

CRITERIO DE MORTE, pre-registrado e repetido aqui na forma em que sera cobrado: com 10+
tarefas terminais acumuladas desde a ultima retrospectiva, rodar o despertar.js; se ele
nao despachar o papel que executa a retrospectiva, a tarefa derivada falhou. Uma tentativa,
nao varias: o objeto e uma condicao de codigo, e reexecutar nao muda leitura de fonte
congelada.

CRITERIOS DE ACEITACAO:

1. a entrega declara o que mediu, o que nao mediu, e o limite do que afirma;
2. toda afirmacao sobre o repositorio nomeia o comando que a produziu;
3. o marco do passo 1 aparece com a data e a contagem que o sustentam;
4. a metade AGENTS.md aparece explicitamente como nao medida.

Fora isso: use somente o bundle, nao escreva fora da outbox, e se faltar contexto registre
a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | b274433a52faf0287502589110bd62195d53d41f9213a58994ff5616600b31e6 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 23f69c66722dd48d5975bbafaa75b65d025ebcdee570c502ff45e44519853734 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | e4a3bcc33b141fed052591eee9fa92c9c51e83b395a6568c05db92837581d9f4 | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | e2d66730edf54ef9185202e6aa46b9d3a3ffc1d22dd5f70ba75e28917caea0f1 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | 7e364f1de1d13adbb8a73a57644fdd9df9e02a319635e943443ddb3b2813f68b | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | bda68d6995a32d8af2aef074bed80ca0511d4bb70dbaf75500b43624fa8f1f46 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 8300a069361cbc58cafab342abb04694231f0500090b232aa61a5e51b26cf293 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 590023eadeed99f379fc7a74f02ebf7fe3fece9dcdc6c9fb8f92c1ffce2c48e4 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 4f9f9dfd6a6da2c085c98371cd6ff4dcaabbe09b7d75030c6ec4df9cc62eaf49 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 4e115eae6c177ec711ae809634e3706345c22d245834b12510ea4b912a909e1a | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | be3e246dbb5413c2652a6a213bdce5ef494a6e29e3e87fbc3e0259fe4ba34736 | escada de despacho citada no objetivo |
| research.governanca.despertar.v1 | research/governanca/DESPERTAR.md | 6b7132fb0951991d19133b1c85b96eba16be68a15c4e20fa788e8854c5ab5002 | contrato de despertar, degraus declarados |
| OP-054 | research/oportunidades/OP-054-gatilho-da-melhoria-continua-nao-pertence-a-escada-do-desper.md | 8c93257473b34749f43c70074eb62fa19608316c0e0794d40a2897afe9f7bc23 | oportunidade de origem |
| research.ferramentas.despertar | research/ferramentas/despertar.js | 18c861d849a7a5b042ffe6c36a1854044648912cf9a9cc5ab51a9c97311944e6 | implementacao da escada; alvo do criterio de morte |
| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | a0f8f83fa3dd06c4c8d58d85b7b6356dc80095df283698317649d85e511e588f | ferramenta que executaria a retrospectiva |
| research.ferramentas.planejar | research/ferramentas/planejar.js | ae72f9cfbfd590e9176f01f97222dec210f629069dfbad26b442ab0cd737fcea | elo despertar -> planejar -> retrospectiva; importa regraDoVazio |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | 6cad24652671dfc198131f8bc7794a6473787f8cd42bbc187b624941a24e1b06 | maquina de estados; define os estados terminais que o gatilho conta |
| RETRO-2026-08-12 | research/projecoes/retrospectiva-2026-08-12.md | b4e6bec0c6724711716bf525ddcc3a76656db6d9117fbe121bdf06f2e497a8be | registro de retrospectivas ja emitidas; evidencia de cadencia |
| RETRO-2026-08-13 | research/projecoes/retrospectiva-2026-08-13.md | 51efbaf3a9bcf8e38b0e29d411da6218f34ed2bec5ff44db4ee7bf2037d22ad4 | registro de retrospectivas ja emitidas; evidencia de cadencia |
| RETRO-2026-08-14 | research/projecoes/retrospectiva-2026-08-14.md | df9ccbf5a0921e08d22adb6a0f764718bc1da14093a0c8624ee104835ae5c2b2 | registro de retrospectivas ja emitidas; evidencia de cadencia |
| RETRO-2026-08-15 | research/projecoes/retrospectiva-2026-08-15.md | 9ac13587c28374e2e010ff2e743ff62650f1749e374155d1fb5c166a301f5060 | registro de retrospectivas ja emitidas; evidencia de cadencia |
| RETRO-2026-08-16 | research/projecoes/retrospectiva-2026-08-16.md | 3f31ee732028e9a9c4a2dfad386a8167d961c6e5547124e90b12fed4de1acec0 | registro de retrospectivas ja emitidas; evidencia de cadencia |
| RETRO-2026-08-18 | research/projecoes/retrospectiva-2026-08-18.md | 2ccf173d33c256359894e81cfbdd54879fe91c338c140dadeb0b28e25a9a009f | ultima retrospectiva; marco do acumulo desde entao |

## Exclusoes

| caminho | motivo |
|---|---|
| research/projecoes/fila-oportunidades.md | 34.381 B; T-046 mede o GATILHO da retrospectiva, nao roda uma retrospectiva. A fila e entrada do passo 2 de melhoria-continua.md, nao do gatilho do passo 1. Excluida por escopo, nao por limite de bytes: o total medido do build consta em prova-contexto.md e ficou bem abaixo do teto de 1.000.000 B. |
| package.json | fora de research/ e de legacy/, e sem cabecalho: nenhuma das tres rotas de resolveSources o alcanca. Medido por `node -e` sobre package.json.scripts nesta montagem: `research:retrospectiva => node research/ferramentas/retrospectiva.js` EXISTE como script npm. Isso nao esta congelado e o executor nao pode confirma-lo pelo bundle. |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| AGENTS.md | Citada NOMINALMENTE no objetivo de T-046 (secao 3, tabela de comandos) e impossivel de congelar: nao tem front matter `---` nem bloco `// research-meta`, e vive na raiz. As tres rotas de resolveSources exigem dono em propriedade.md, caminho sob research/ com id casado, ou caminho sob legacy/ ou obsidian/. Nenhuma se aplica. OP-176 ja registra o defeito e segue aberta. CONSEQUENCIA PARA O EXECUTOR: a segunda metade do objetivo ("a tabela de comandos de AGENTS.md secao 3 nao lista o comando") NAO e verificavel a partir deste bundle, e a entrega tem de declara-la como nao medida. |
