---
id: montagem:T-300:1c89183f-4901-4915-a5c5-a3ffdedcddc9
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-24
atualizado_em: 2026-11-24
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-300
papel: agente-cientifico
tarefa_sha256: a6016f4d12b9ff81c956e72a4157f45bfc3d35820aa7a3762e09062d8c3c40b0
tarefa_contrato_sha256: 18df34945d0e3ea02bd5da80a1e3f9b9f05a49f8aa2ddf4d486b9fb3205f42c7
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-300

## Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-24: 'Sim, levar OP-1001'. O arquiteto (sessao principal) fixa estas restricoes: o rito so ACRESCENTA passos; nao pode enfraquecer nenhuma das quatro condicoes de AGENTS 2.5 nem a conferencia de propriedade (AGENTS 2.5 e DEC-009 par. 10). Nao editar AGENTS.md, README.md, MANIFESTO.md nem OBJETIVOS. Preferir protocolo sem ferramenta nova; se ferramenta precisar mudar, o diff fica na outbox e quem aplica e o integrador, com teste. Nao criar o claim da T-299 nesta tarefa: isso e ato separado, depois do rito integrado. Toda afirmacao sobre o que o validador exige nomeia o comando (AGENTS 2.10); ausencia com motor, denominador e controle positivo. Nunca grep com -i e -F juntos. Sem git commit.

PLANO DE EXECUCAO (anotado na etapa 0, antes de concluir qualquer decisao): (1) MEDIR por comando, em copia temporaria fora de research/ (scratchpad), o que o portao (validar.js, propriedade.js, guardas-superficie.js, projetar*.js) exige de research/evidencias/brain/: copia limpa (controle), dossie nativo bem formado SEM linha em propriedade.md (caso B), rascunho cru de T-299 sem log (caso C), dossie com linha nova de propriedade com origem fingida (caso D), linha com colunas legadas vazias e linha autorreferente (propriedade.js isolado). Precedente a conferir: C-020 tem dossie e nao tem linha em propriedade.md. (2) So depois decidir (a) raiz e namespace do ID e quem atribui o proximo, (b) como a propriedade e declarada, (c) quem cria o dossie e que provas o ato exige, (d) se ferramenta muda. (3) Escrever claim-nativo.md como PROPOSTA na outbox (nao em research/governanca: alterar protocolo e nivel 2, DEC-010, e quem aplica e o integrador). (4) Ensaio em seco: rito aplicado ao rascunho de T-299 em copia temporaria; saida do validador. (5) propostas.md. Restricoes do arquiteto: so ACRESCENTA passos; nao enfraquece quatro condicoes de AGENTS 2.5 nem a conferencia de propriedade; preferir protocolo sem ferramenta. Criterio de morte: o da tarefa, pela letra. Regras: AGENTS 2.1-2.5, 2.8, 2.10, 2.11; nunca grep com -i e -F juntos; sem git commit; nao criar o claim de T-299; nao editar AGENTS, README, MANIFESTO, OBJETIVOS. Autor de execucao: executor-t300. LIMITE DECLARADO: as medicoes de reconhecimento da etapa 0 (copia limpa e casos B, C, D rodados no scratchpad antes do congelamento) serao REFEITAS na etapa 1 por script na outbox (outbox/codigo/ensaio-portao.js), de modo que a saida publicada seja regeneravel; o objeto medido (o portao) e o proprio repositorio, copiado por git ls-files, e as ferramentas copiadas conferem por sha256 com as linhas TOOL-* deste manifesto.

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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 59139b2f8c9a1db5b9335dc75f98424845a91cf229f1466a08496e92dc251899 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | db74adb4d2c49d1e33b4368289a86be2b00bdd476ccfaee339d46539a2435c63 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 4f75874a7d773190f0d6c3641680e9b3140155e41a6c381f731c975fb3e510bf | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 10e3a28e0dbe2062632443d8c255f3f7f9e1240095b07f488b3f0276a6009dbb | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 7ec6767b47386bef7e17a34b58fce39b7b18407553b95c96edd8bf698f127b0d | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| AGENTS | AGENTS.md | 25100c7c6265209c38b64a7be411e22db86fefd2bf26a089744c5c15434de61b | norma raiz: 2.5, 2.7, 2.8, 2.10 |  |
| OP-1001 | research/oportunidades/OP-1001-nao-existe-rito-documentado-para-criar-claim-nativo-nao-migr.md | 90c5cce9c6bf9e06f3617487a15398cf6b933a097d8fdde03b15c8789533d968 | oportunidade de origem |  |
| RC-T-299 | research/revisoes/RC-T-299-a-cadeia-compoe-e-a-forma-fechada-sai-de-sander-teorema-3-ma.md | c07db281c58449351955b7d792982d520d49d37a7889a398ebd587ef55fbca48 | parecer que mediu a ausencia do rito |  |
| RES-T-299 | research/tarefas/T-299/outbox/resultado.md | c241715c29dab13939e1211ee0345a080edc05f521cd475220cbdb136aaa503f | entrega de T-299 | concluida |
| EVD-RASCUNHO-T-299 | research/tarefas/T-299/outbox/evidencia.md | 517956b26decc652018710f128dad5a7919cec53d98059f9dc826bad630715a2 | rascunho de dossie para o ensaio em seco | concluida |
| PROP-T-299 | research/tarefas/T-299/outbox/propostas.md | 9666d27edbc3652588a404c4685511ec5255aad22007e47ef5d617c9c9189bd5 | proposta 1 (ausencia do rito) e comando | concluida |
| research.protocolo.migracao-entidade.v1 | research/governanca/protocolos/migracao-entidade.md | 36dcc763686baa872107b1cd8459a8852d116a0184882adb76a64c0756a65c9c | unico rito de entrada hoje |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | a82dc9972fb8fb701d4ab34fda8f047e1ee1486d82c8c2db7f6f23f852ead3ed | fluxo ponta a ponta |  |
| research.governanca.fontes-escrita.v1 | research/governanca/FONTES-E-ESCRITA.md | d0dd0b50d6e30fc3b1161aa8cc8792cc710be04ef0096c035be3c12d117f975c | quem escreve o que |  |
| DEC-009 | research/governanca/DEC-009-diretrizes-primarias.md | e3173fe61684e804b35c281ce73662ae4c7979696b132a34b50e3850b5f1f31c | restricao do arquiteto: par. 10 e quorum de norma |  |
| DEC-010 | research/governanca/DEC-010-o-quorum-de-norma-escala-com-o-nivel-dela.md | da753fb57c6e62e05268a754aedb9b1d0792e43bb5253953056d95341ddce628 | quorum de norma por nivel |  |
| research.protocolo.revisao-critica.v1 | research/governanca/protocolos/revisao-critica.md | 27c2476e5bad8b85542540766f179b7cbb7a1c7b50571ac17b6aca66c1d9a4f1 | como o parecer bloqueia |  |
| research.ferramentas.validar | research/ferramentas/validar.js | 34c10b7631dbc3517b0b30dcab2908aa21bbc04cf0e5f6299952e7de8d3e2241 | portao: o que se mede |  |
| research.ferramentas.propriedade | research/ferramentas/propriedade.js | 593f4e70f4c22b0b7d051baca2fc342333c492022b8560a5bbcbfb32488b4f08 | conferencia de propriedade |  |
| research.ferramentas.migrar | research/ferramentas/migrar.js | aef3a063c17c734417a23d3802c3414e365282c7c2b59a26a5d036cfbcba883e | prepare-claim: so entidade legada |  |
| research.ferramentas.preparar-linhagem | research/ferramentas/preparar-linhagem.js | acad415ee8819cca06c790afff040e50973768bc1a66d57c2bc8002dae4adf82 | aplicar: so linhagem legada |  |
| research.ferramentas.projetar | research/ferramentas/projetar.js | 56efd47dffa20f4da8e72cc3267fb0ab38bbeabd8de5ccd3f18ab17450655a3b | enumerarClaims: uniao dossie x REGISTRY |  |
| research.ferramentas.projetar-espinha | research/ferramentas/projetar-espinha.js | dcb280696bdff6b60970f71e91aaa8d083f56023be4f23bb99f7cb23290ae253 | exige linha em propriedade.md |  |
| research.ferramentas.sobrepor-nota | research/ferramentas/sobrepor-nota.js | 0d7fb4755bc5f15a62f9ac61f568f31be1c26c2816029e51b83c0232700ebe24 | allowlist de dossie |  |
| research.ferramentas.guardas-superficie | research/ferramentas/guardas-superficie.js | 5490347fcf5a02466fcfd0cbba5f317628cfc70dc79040986707539dd34c1b48 | segunda metade do preflight |  |
| research.ferramentas.revisao-critica | research/ferramentas/revisao-critica.js | 979d88bc70a21915f6ff4e7403767469622851c72457e2dbb8c41a2562e43543 | bloqueios() |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | parser de cabecalho |  |
| research.ferramentas.historico | research/ferramentas/historico.js | c0d8247080b40c056f1da45aa438c18425ff14e16d4d72a02fd137cd93d94742 | append de historico |  |
| EVD-A-BRAIN-C-020 | research/evidencias/brain/C-020/evidencia.md | 9e336de267f392cb6a135720cd20c14de17ac99654c95a766e3d37a82821bd89 | dossie brain SEM linha em propriedade.md (precedente medido) |  |
| EVD-A-BRAIN-C-112 | research/evidencias/brain/C-112/evidencia.md | 68cf2a175f5f6fd1f543a6ea9bc0b0a014d3278134601707e44f19415e321690 | dossie brain tipico (legado_*) |  |
| research.historico.evidencias-brain-c-112-evidencia | research/evidencias/brain/C-112/evidencia.log.md | 20edc897b8354a4e18010c9fd99043cf5f91dadee32ec56f802b92b00fd33c9a | historico tipico de dossie |  |
| research.ferramentas.artefatos-aposentados | research/ferramentas/artefatos-aposentados.js | bdab9cbaca5078c58deee64e251671a45380afcc8f055ecf111cd93c2abde31a | dependencia estatica de validar.js |  |
| DEP-lib-registry-parser-js | lib/registry-parser.js | 4b804d694514635d6042f2b61d63dadb70364906beb1b0b643c83c27e3527112 | dependencia estatica de migrar.js e projetar.js |  |
| research.lib.legado | lib/legado.js | 718a8bad76137a5358206b6f46381819eb5de6fa1c547b88eac2458074277dbe | dependencia estatica de migrar.js e projetar.js |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/catraca-normativa.js | dependencia estatica de validar.js; catraca do nivel 3 (AGENTS 2.5, escalada-ao-dono 1, DEC-009 5): nao confere dossie, so ancoras de texto de normas protegidas; excluida pelo teto de 1000000 bytes (CONTEXT_TOO_LARGE, 1014248 com ela). Risco declarado: protocolo novo em research/governanca/protocolos e nivel 2 e nao toca as ancoras do nivel 3; conferivel por validar.js na copia temporaria (conferirCatraca roda no portao). |
| research/tarefas/T-299/outbox/prova.md | prova rascunho de T-299, 19688 bytes; o ensaio em seco usa o rascunho evidencia.md e nao o conteudo da prova; excluida pelo teto de bytes. |
| research/ferramentas/oportunidades.js | dependencia estatica transitiva de validar.js (via oportunidades.js) ou do ciclo da tarefa; governa o ciclo de tarefa e oportunidade, nao a entrada de claim; excluida porque a soma passaria o teto de 1000000 bytes (medido: CONTEXT_TOO_LARGE, 1317238 bytes com elas). Risco declarado: comportamento do ciclo nao lido no bundle; a etapa 1 nao usa essas ferramentas. |
| research/ferramentas/evidencia.js | dependencia estatica transitiva de validar.js (via oportunidades.js) ou do ciclo da tarefa; governa o ciclo de tarefa e oportunidade, nao a entrada de claim; excluida porque a soma passaria o teto de 1000000 bytes (medido: CONTEXT_TOO_LARGE, 1317238 bytes com elas). Risco declarado: comportamento do ciclo nao lido no bundle; a etapa 1 nao usa essas ferramentas. |
| research/ferramentas/papeis.js | dependencia estatica transitiva de validar.js (via oportunidades.js) ou do ciclo da tarefa; governa o ciclo de tarefa e oportunidade, nao a entrada de claim; excluida porque a soma passaria o teto de 1000000 bytes (medido: CONTEXT_TOO_LARGE, 1317238 bytes com elas). Risco declarado: comportamento do ciclo nao lido no bundle; a etapa 1 nao usa essas ferramentas. |
| research/ferramentas/tarefas.js | dependencia estatica transitiva de validar.js (via oportunidades.js) ou do ciclo da tarefa; governa o ciclo de tarefa e oportunidade, nao a entrada de claim; excluida porque a soma passaria o teto de 1000000 bytes (medido: CONTEXT_TOO_LARGE, 1317238 bytes com elas). Risco declarado: comportamento do ciclo nao lido no bundle; a etapa 1 nao usa essas ferramentas. |
| research/ferramentas/zeladoria.js | dependencia estatica transitiva de validar.js (via oportunidades.js) ou do ciclo da tarefa; governa o ciclo de tarefa e oportunidade, nao a entrada de claim; excluida porque a soma passaria o teto de 1000000 bytes (medido: CONTEXT_TOO_LARGE, 1317238 bytes com elas). Risco declarado: comportamento do ciclo nao lido no bundle; a etapa 1 nao usa essas ferramentas. |
| research/ferramentas/lease.js | dependencia estatica transitiva de validar.js (via oportunidades.js) ou do ciclo da tarefa; governa o ciclo de tarefa e oportunidade, nao a entrada de claim; excluida porque a soma passaria o teto de 1000000 bytes (medido: CONTEXT_TOO_LARGE, 1317238 bytes com elas). Risco declarado: comportamento do ciclo nao lido no bundle; a etapa 1 nao usa essas ferramentas. |
| research/ferramentas/propor.js | dependencia estatica transitiva de validar.js (via oportunidades.js) ou do ciclo da tarefa; governa o ciclo de tarefa e oportunidade, nao a entrada de claim; excluida porque a soma passaria o teto de 1000000 bytes (medido: CONTEXT_TOO_LARGE, 1317238 bytes com elas). Risco declarado: comportamento do ciclo nao lido no bundle; a etapa 1 nao usa essas ferramentas. |
| research/ferramentas/montar-contexto.js | dependencia estatica transitiva de validar.js (via oportunidades.js) ou do ciclo da tarefa; governa o ciclo de tarefa e oportunidade, nao a entrada de claim; excluida porque a soma passaria o teto de 1000000 bytes (medido: CONTEXT_TOO_LARGE, 1317238 bytes com elas). Risco declarado: comportamento do ciclo nao lido no bundle; a etapa 1 nao usa essas ferramentas. |
| research/ferramentas/ alem das TOOL-* listadas (ex.: tarefas.js, montar-contexto.js, despertar.js, zeladoria.js, oportunidades.js, planejar.js, propor.js, lease.js, evidencia.js) | fora do que o portao de uma pasta em evidencias/ exige; tarefas.js e montar-contexto.js governam o ciclo da tarefa, nao a entrada de claim. Risco declarado: ferramenta fora da lista que leia evidencias/brain/ nao foi varrida por comando alem de git grep sobre 'evidencias/brain' (achou migrar.js, projetar.js, projetar-espinha.js, sobrepor-nota.js, que estao incluidos). |
| research/revisoes/ (demais pareceres alem de RC-T-299) | fora do escopo; parecer bloqueante aberto contra a entidade nao e objeto desta tarefa (nao ha entidade). A condicao 2 do rito proposto e conferida por revisao-critica.js bloqueios(), incluido. |
| research/linhagens/, research/projecoes/, research/labs/ (alem do que RC-T-299 e T-299 citam) | superficies de linhagem, projecao regeneravel e laboratorio: nao sao a raiz de claim; o lab p007 e citado por T-299, nao necessario ao rito. |
| fontes-legadas/ alem de REGISTRY, STATE e RETRACTIONS | REGISTRY entra (numeracao C-NNN que o rito precisa nao colidir); o resto esta fora do escopo. 80 claims, ultimo C-112 (medido em etapa 0: grep -c '^| C-' = 80). |
| research/tarefas/ de outras tarefas (alem de T-299 outbox) | outbox de tarefa viva ou concluida nao relacionada; T-299 e a unica tarefa que produziu o rascunho. |
| research/governanca/papeis/ (arquiteto, planejador, curador, diretor, zelador) e DEC-004..008, DEC-011, DEC-012 | DEC-009 e DEC-010 e os papeis ja incluidos cobrem o quorum de norma; os demais papeis nao criam claim. Risco declarado: papel do planejador ou do curador com norma sobre criar claim nao lido; git grep 'claim novo|criar claim|novo claim|entidade nova' sobre research/governanca devolveu so revisor-integrador.md:301 e relacoes.md:34 (RC-T-299). |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
