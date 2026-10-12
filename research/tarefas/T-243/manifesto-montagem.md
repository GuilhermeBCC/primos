---
id: montagem:T-243:69405256-c3f1-47e0-b927-954ccf39a293
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-12
atualizado_em: 2026-10-12
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-243
papel: agente-cientifico
tarefa_sha256: bdbdec61bf1aca1751158b30563bbe003261871a5904a4b98be2199d8418a942
tarefa_contrato_sha256: e417af0564a6eee0d7f96768f3e04a4fbc09e279d7326cf7cb288f2d01ba3869
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-243

## Instrucoes

Ordem direta do dono (Guilherme): seguir com as OPs abertas ('pode seguir', 'CONTINUE', 2026-10-11/12). Autoriza excecao a DEC-012 para esta tarefa de plataforma. Codigo e testes na outbox; instalacao pelo integrador com sha256 antes de cada escrita (modelo: T-230/T-238 resultado.md secao 1). Scratchpad so na pasta temporaria do sistema, nunca dentro do repositorio. Origens: OP-901, OP-908 (ler inteiras); caso real: bundle/instrucoes.md de T-234. Nao pode quebrar a remontagem de bundles existentes: rodar operacao.test.js e npm test antes/depois.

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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | perfil normativo e papel |  |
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
| research.ferramentas.montar-contexto | research/ferramentas/montar-contexto.js | fef855fd43d10734c057ae83362b17185929f86fb28c6f7ff6f065580266d2bf | objeto da tarefa: ferramenta viva a corrigir (candidato vai na outbox) |  |
| research.governanca.fontes-escrita.v1 | research/governanca/FONTES-E-ESCRITA.md | d0dd0b50d6e30fc3b1161aa8cc8792cc710be04ef0096c035be3c12d117f975c | norma citada pela tarefa para a porta nascido-no-repositorio (secoes 7 e 8) |  |
| OP-901 | research/oportunidades/OP-901-bundle-instrucoes-md-de-t-234-truncado-no-cifrao-da-montagem.md | 083cd938e2d7cee54863f50575858bcc9753605f6b5cb4acedac86d53cf94996 | origem da tarefa |  |
| OP-908 | research/oportunidades/OP-908-montar-contexto-js-a-porta-nascidonorepositorio-l-377-424-ac.md | c9c52e6e877905a0d636becc232f122a12f4f9fce4e8ca3e8ad5d5b1bb076cde | origem da tarefa |  |
| montagem:T-234:3cf01438-b9d7-4b14-813f-45a23cfa0179 | research/tarefas/T-234/manifesto-montagem.md | b37d9f31c4af9b15a68410e4b5304f7b8b0f0464b688cff9cbbc2331c7e39693 | caso real do truncamento (manifesto com segunda secao Instrucoes) |  |
| RES-T-238 | research/tarefas/T-238/outbox/resultado.md | 3e885ba128b5baa8dcf6d45f35f768c8f8573e7d1a1a877656fbfa4d82011f39 | modelo da instrucao de aplicacao com sha256 (secao 1); T-238 concluida, imutavel |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | parser de front matter usado pela ferramenta |  |
| research.ferramentas.validar | research/ferramentas/validar.js | 34c10b7631dbc3517b0b30dcab2908aa21bbc04cf0e5f6299952e7de8d3e2241 | regra de cabecalho de fontes-tNNN (validateExternalSourceRoots, checkCodeHeader) que a porta deve espelhar |  |
| repo:test/run.js | test/run.js | 7d53e3dc14f75bad0297f7ce29c23dca5ab4697dd239155d2d4b4335f6efa92e | lista ARQUIVOS onde o integrador registra o teste novo; fonte nascida no repositorio |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/testes/operacao.test.js | arquivo grande: com ele o total passaria do limite de bytes da montagem; o executor roda a suite numa copia do HEAD fora do repositorio (nao a le pelo bundle) e o integrador roda antes/depois |
| research/ferramentas/papeis.js | dependencia estatica de montar-contexto.js, fora do objeto da mudanca; a copia do HEAD que o executor usa fora do repositorio a contem |
| research/ferramentas/propriedade.js | idem (dependencia estatica de montar-contexto.js e validar.js) |
| research/ferramentas/tarefas.js | idem (dependencia estatica de montar-contexto.js) |
| lib/legado.js | idem (dependencia estatica de montar-contexto.js) |
| research/ferramentas/artefatos-aposentados.js | idem (dependencia estatica de validar.js) |
| research/ferramentas/revisao-critica.js | idem (dependencia estatica de validar.js) |
| research/ferramentas/historico.js | idem (dependencia estatica de validar.js) |
| research/ferramentas/catraca-normativa.js | idem (dependencia estatica de validar.js) |
| research/ferramentas/oportunidades.js | idem (dependencia estatica de validar.js) |
| research/tarefas/T-234/bundle/instrucoes.md | o defeito esta no manifesto-montagem.md de T-234 (incorporado); o bundle/ e saida congelada, nao fonte |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
