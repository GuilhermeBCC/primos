---
id: montagem:T-070:5fe13310-da3b-4588-9245-31c80e1e7e11
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-19
atualizado_em: 2026-08-19
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-070
papel: agente-cientifico
tarefa_sha256: b5041aa9bc8d7fbe5b46d57cac106085b97bcadfec0aa106b9b1e7717341cad9
outbox: [resultado.md]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-070

## Instrucoes

Proposta pelo executor de T-057, confirmada por agente-2. Motivo declarado: e a decisao que T-057 tomou, e as razoes estao no resultado.md secoes 1.1 a 3, lidas no codigo congelado do bundle. Em resumo: executando nao serve porque requireClaimLease recusaria a aresta (a claim lease e liberada na entrega original), porque executando esta fora de EXIGEM_ATOR e portanto nao grava ator, e porque a faixa de executando no despertar ja significa execucao orfanada por lease expirada. O item (d) do criterio de morte e achado desta tarefa e nao esta em OP-111, OP-155 nem OP-211: exigirSeparacao barra o executor original ao reentrar em reivindicada, com uma mensagem sobre julgar, e consertar o proprio defeito formal nao e julgar. Se esta tarefa falhar, resultado_entregue continua sendo o destino e sobra a guarda de conteudo da proposta 1. CRITERIO DE MORTE: roundtrip numa tarefa de teste. Falha se qualquer uma das quatro ocorrer — (a) a aresta em_conformidade -> devolvida for recusada por alguma porta existente; (b) despertar --ator A --reservar devolver ordem com papel revisor-critico para o ator A que devolveu como integrador; (c) a tarefa em devolvida nao for oferecida a ator nenhum, isto e, ficar invisivel por falta de faixa; (d) o executor original for barrado por SEPARACAO_VIOLADA ao transicionar devolvida -> reivindicada. Se as quatro passarem e a tarefa ainda nao andar, a decisao de rota de T-057 estava certa e a causa era outra. NAO promover claim e nao escrever em obsidian/.

ESCOPO E PERMISSOES, escrito pelo montador porque a linha padrao de montagem nao serve a esta tarefa e o conflito nao pode ficar implicito. A linha padrao diz "nao escreva fora da outbox"; o criterio de morte desta tarefa exige um roundtrip numa tarefa de teste, que so existe com a maquina de estados ja alterada. As duas coisas nao cabem juntas, e a resolucao e esta:

1. CONTEXTO: use somente o bundle. Nao pesquise o repositorio para reconstruir contexto, nao abra caminho externo, nao use rede. Se faltar fonte, devolva com ponto-alvo (papel secao 9) — a falta e falha desta montagem, nao sua.
2. EDICAO AUTORIZADA: research/ferramentas/tarefas.js e research/ferramentas/despertar.js, e somente eles, para implementar o objetivo. O precedente e T-069, mesma classe e mesmo papel: editou tarefas.js, rodou o roundtrip num diretorio de trabalho fora do repositorio, e esta em em_conformidade. O sha256 de tarefas.js congelado aqui (d8c0a7002701b1d9e42118558599d398fe14b0ca92f25d231792ebbcd1a9f266, 46.662 B) JA CONTEM o conserto de T-069 — voce edita em cima dele, nao em cima do que OP-111 descreve.
3. ROUNDTRIP: a tarefa de teste vai num diretorio de trabalho proprio, fora de research/tarefas/. Nao crie tarefa na fila real, e nao transicione tarefa real nenhuma. tarefas.js e despertar.js aceitam --root e --project-root; use-os.
4. SAIDA: outbox/resultado.md (obrigatoria) e outbox/propostas.md (opcional). Nenhum outro arquivo do repositorio, alem dos dois .js do item 2, pode ser escrito.
5. NUNCA: escrever em obsidian/ ou legacy/; promover claim; alterar research/governanca/; integrar a propria entrega.

ATENCAO A UMA INTERACAO QUE O BUNDLE CONGELA E VOCE TEM DE MEDIR: a aresta que o objetivo manda trocar — em_conformidade -> resultado_entregue — e exatamente onde T-069 instalou a guarda DEVOLUCAO_SEM_CONSERTO. Trocar o destino para devolvida move ou orfana essa guarda. Isso nao esta no criterio de morte e nao e criterio novo; e efeito colateral a medir e reportar. RES-T-069 esta congelado em arquivos/research/tarefas/T-069/outbox/resultado.md.

O papel integral que voce executa esta em arquivos/research/governanca/papeis/agente-cientifico.md — bundle/papel.md e um ponteiro de 312 B, nao o papel (OP-143, aberta). O papel de quem emite a devolucao que esta tarefa reencaminha esta em arquivos/research/governanca/papeis/revisor-integrador.md; ele foi acrescentado a mao, porque PAPEIS.md nao faz wikilink para ele e a montagem automatica nunca o alcanca (OP-217, registrada nesta rodada).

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
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d4ce2958c6c5c1a2b1446dfbfaa343c21eb25e7568b19e6cfde4760cdec85589 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | d8c0a7002701b1d9e42118558599d398fe14b0ca92f25d231792ebbcd1a9f266 | maquina de estados: NEXT, EXIGEM_ATOR, requireClaimLease, exigirSeparacao — o alvo da edicao |
| research.ferramentas.despertar | research/ferramentas/despertar.js | 18c861d849a7a5b042ffe6c36a1854044648912cf9a9cc5ab51a9c97311944e6 | faixas de PRIORIDADE e roteamento de papel — item (b) e (c) do criterio de morte |
| research.ferramentas.lease | research/ferramentas/lease.js | d3e459b6188baa3ac133011ac7c188f12644d37fe86f2332cf7b4408557509ab | claim lease adquirida em reivindicada e liberada em resultado_entregue |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 6d1db5e8a034bce317971854af4f889c04d1ee47c620c1ecfc19de1c67b5ad48 | papel que emite a devolucao; ausente da montagem automatica (OP-217) |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | be3e246dbb5413c2652a6a213bdce5ef494a6e29e3e87fbc3e0259fe4ba34736 | norma que ja lista return_for_formal_fix |
| T-057-resultado | research/tarefas/T-057/outbox/resultado.md | 809d7bc8b69c7dd34fe383c94d260ea811147953368ccfed667b7cc166ccc0ea | a decisao de rota, secoes 1.1 a 3, que a tarefa manda ler |
| PROP-T-057 | research/tarefas/T-057/outbox/propostas.md | 602f924d211d2e797f253c17e6c26fbc4089a264d9302046df800171ffc2e08c | a proposta confirmada que originou T-070 |
| RES-T-069 | research/tarefas/T-069/outbox/resultado.md | d221da38cb21a0ab8a40ee024369eea14b3fb319f09a3bdbf6a81a420af91bc5 | guarda DEVOLUCAO_SEM_CONSERTO, vive na mesma aresta que T-070 substitui |
| OP-077 | research/oportunidades/OP-077-revisor-integrador-nao-tem-aresta-para-devolver-por-defeito-.md | 106ac7943e203295270384a12f5bda7d477130f30948a8846a53a5a1149bf311 | OP que abriu a aresta em_conformidade -> resultado_entregue hoje vigente |
| OP-111 | research/oportunidades/OP-111-devolucao-por-defeito-formal-reentra-em-resultado-entregue-i.md | 3abe2b1eb952051d26c0861d8707f5d8cb09ad6c5573b832233205f851aadd30 | achado nomeado pelo criterio de morte, item (d) |
| OP-155 | research/oportunidades/OP-155-reentrada-no-julgamento-apos-devolucao-formal-nao-confere-di.md | b7021248985de14e10d8e260f6a06af2cd419ff87d875c5822222cc841820c91 | achado nomeado pelo criterio de morte, item (d) |
| OP-211 | research/oportunidades/OP-211-t-046-e-a-4a-instancia-da-devolucao-formal-desfeita-sem-cons.md | 3a593eea46213c9eb47cf4be721887c09eb67b6005dd8d34ab2c4c3e06e873c7 | achado nomeado pelo criterio de morte, item (d) |

## Exclusoes

| caminho | motivo |
|---|---|
| research/migracao/propriedade.md | excluida deliberadamente pelo montador: 188.923 B, 54% do plano automatico, e ledger de MIGRACAO de entidade cientifica. T-070 nao toca entidade nenhuma — altera NEXT/EXIGEM_ATOR em tarefas.js e as faixas de despertar.js. Nao aparece na tabela de Arquivos e NAO foi congelada (OP-175: declarar nas duas tabelas e congelar mesmo assim foi lido pelo executor como ausencia) |
| AGENTS.md | fora das tres portas do resolvedor (so research/ ou raiz legada); 0 de 70 bundles o contem. OP-176, aberta. A secao 2.10, que e a que alcanca o executor, vai integral em instrucoes.md |
| research/governanca/papeis/montador-contexto.md | papel desta montagem, nao do executor; fora de escopo para quem executa. Registrado aqui porque OP-217 mostra que ele nunca chega por varredura |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
