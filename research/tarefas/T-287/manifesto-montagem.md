---
id: montagem:T-287:e3b75bdb-cc7d-428b-9fb9-5df8e34a4af1
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-22
atualizado_em: 2026-11-22
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-287
papel: agente-cientifico
tarefa_sha256: 8205148510e8349c76db3c272c5e45142af6312ee5de15970571d4d11c7cf22a
tarefa_contrato_sha256: e4ce516d41787a062494a077ec3716e2e827040b03ae921e0beaa3222d2765fc
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-287

## Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-22: 'Sim, aplicar'. Origem: OP-977. Modelo: T-233 (nota datada em C-081, aplicada pelo revisor-integrador). Entradas: research/tarefas/T-286 (outbox/resultado.md, sec. 6 e 5), research/revisoes/RC-T-286-*.md, research/labs/crivagem-kummer-altas-dimensoes/expoente-squarefree-2026-11-22.md (secao 'De onde vem o 1,44'), experimentos/alfa-dois-pontos.js e .saida.txt, research/tarefas/T-144/outbox/codigo/25_densidade_nula_3d.py, os dois dossies, e o script legado de C-094 se for achado (buscar pela evidencia de C-094 e por git). Registro historico nao se reescreve (AGENTS 2.4): nota datada, sem tocar enunciado, estado_epistemico, rigor nem legado_*. Texto pronto na outbox com o lugar exato de aplicacao, segundo research/governanca/FONTES-E-ESCRITA.md e research/migracao/propriedade.md; quem aplica e o revisor-integrador. Referencia externa com marcador de profundidade (2.11). NAO escrever em fontes-legadas/.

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
| RES-T-286 | research/tarefas/T-286/outbox/resultado.md | 42927be2fee63d33403f89cc52309cf14920742f8b11b03cf622d524ce2cbf66 | resultado a ser transposto em nota (secoes 5 e 6) |  |
| RC-T-286 | research/revisoes/RC-T-286-t-286-a-prova-sobrevive-nota-de-escopo-de-c-073-e-c-094-afir.md | a78cb261826a1fd25fba650d573a2620dd771c1d90c4c25585cb500970bb76e2 | parecer com os achados maiores 1 e 2 |  |
| T-286.inclinacao-js | research/tarefas/T-286/outbox/codigo/inclinacao-pre-assintotica.js | 345d2b522792f5c7440d8b8d40f7bd4ed1249f7199dcb17a1ca077531234cfe3 | script da inclinacao OLS 1,3591 |  |
| T-286.verif-js | research/tarefas/T-286/outbox/codigo/verificacao-independente.js | fe5af4d780144924db51a47ec910006c755224f880c62c9df62560a10fae437d | verificacao independente de T-286 (referencia) |  |
| research.labs.crivagem-kummer-altas-dimensoes.expoente-squarefree-2026-11-22 | research/labs/crivagem-kummer-altas-dimensoes/expoente-squarefree-2026-11-22.md | 7d91cbceb933424824eb1befbab68e7e1053f37487051f47a7131665b3eb0306 | nota do lab: secao De onde vem o 1,44 |  |
| research.labs.crivagem-kummer-altas-dimensoes.experimentos.alfa-dois-pontos | research/labs/crivagem-kummer-altas-dimensoes/experimentos/alfa-dois-pontos.js | 1dadca9c7898e3e7d297153edb5611c58fd72c5c590ad61d27a7be34c2ed659f | script do estimador de dois pontos |  |
| research.labs.crivagem-kummer-altas-dimensoes.experimentos.alfa-dois-pontos-saida | research/labs/crivagem-kummer-altas-dimensoes/experimentos/alfa-dois-pontos.saida.txt.meta.md | 59e27824feb16361798db33cb9a67b1814bfbfafd70333f7eba244455f09d8c5 | sidecar com sha256 da saida |  |
| LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES | research/labs/crivagem-kummer-altas-dimensoes/lab.md | 12ad5425b611cefa4d9ae1a645d0b0cf7ad2d4ffe9caa1739df05c32cf91f25c | contexto do lab |  |
| T-144.25-densidade | research/tarefas/T-144/outbox/codigo/25_densidade_nula_3d.py | 4a8253084bc4928d4097962ba31b13e3ada9efd0a03c51a60e033a932af1fb81 | script legado de C-073 (1,44) |  |
| EVD-A-BRAIN-C-073 | research/evidencias/brain/C-073/evidencia.md | ce792e79373cee78613fafdaf25e4c1655652b4cc5e85bd2aad8d62fb07f3f46 | dossie alvo da nota (so leitura) |  |
| research.historico.evidencias-brain-c-073-evidencia | research/evidencias/brain/C-073/evidencia.log.md | 34e5653a31abdfcecc3340faabd86d966129917b4cf08977bdeb71017869caaa | historico do dossie alvo |  |
| EVD-A-BRAIN-C-094 | research/evidencias/brain/C-094/evidencia.md | 66108f50d2b8abd9108bf24747f90acd6b9de532906faaa8d24c7f4b9cfa1cb5 | dossie alvo da nota (so leitura) |  |
| research.historico.evidencias-brain-c-094-evidencia | research/evidencias/brain/C-094/evidencia.log.md | b203188ea5e42f86191bd6574317302551421ac9b5198d28be1e944ae7cc0d1f | historico do dossie alvo |  |
| EVD-A-BRAIN-C-081 | research/evidencias/brain/C-081/evidencia.md | ad3f103fc2f71051bf433141519edaf03ac7ffe1eeb5e4d0847ea728e1953746 | modelo: nota datada 2026-10-11 de T-233 |  |
| RES-T-233 | research/tarefas/T-233/outbox/resultado.md | ab9f7d172276b5c39c89d2641196f05a60f17e3058b8f2f01d65c837d4912412 | modelo: formato do resultado com notas prontas |  |
| research.governanca.fontes-escrita.v1 | research/governanca/FONTES-E-ESCRITA.md | d0dd0b50d6e30fc3b1161aa8cc8792cc710be04ef0096c035be3c12d117f975c | quem escreve onde |  |
| PROP-P-012 | fontes-legadas/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md | 3c27edfa8cd1d5ed4cb628a2b12d5ce7a27aee0e461b3e533927dbe93434e13b | proposta P-012 citada pelo REGISTRY para o 0,415 |  |
| OP-977 | research/oportunidades/OP-977-levar-pela-barra-o-corolario-de-granville-ramare-expoente-d-.md | 66c40848d9f8b20fb6f406407c73fa9f5b54e9f00ea16e2bfe4fdada8b71e5e4 | oportunidade de origem |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/labs/crivagem-kummer-altas-dimensoes/experimentos/alfa-dois-pontos.saida.txt | dado sem id sob research/ nao entra na montagem; referencia por sha256 5450c441162b337499eef9077681f94c0a8b6e7407326c2532a9169fc4971946 = alvo_sha256 do sidecar congelado; o executor regenera e compara |
| research/tarefas/T-286/outbox/tabelas/*.txt (4 arquivos: contagem-k-free, inclinacao-pre-assintotica, lema-e-constante, verificacao-independente) | mesma regra (dado sem id); sha256 de inclinacao-pre-assintotica.saida.txt: f00320bba13416faf64b69f902455dd6ac3716c1bf96c07baac9fda194094113; os valores citados estao transcritos em RES-T-286 secoes 4 e 5, congelada |
| research/tarefas/T-286/outbox/ (demais) e research/tarefas/T-286/bundle/ | bundle e eventos de T-286 sao a montagem dele, nao a evidencia; o que sustenta as notas e RES-T-286 e RC-T-286 |
| research/labs/crivagem-kummer-altas-dimensoes/experimentos/{contagem-k-free,lema-e-constante}.js e saidas | nao sustentam as notas de escopo (contam K-livre e o lema da janela); o resultado delas ja esta em RES-T-286 |
| research/linhagens/kum/ e fontes-legadas/labs/crivagem_kummer_altas_dimensoes/ (LOG_PESQUISA, 01_topologia) | repetem o texto de C-094 sem script nem medida; a fonte do 0,415 e o REGISTRY mais PROPOSTA P-012, ambos no bundle |
| legacy/labs_archive/relacao_primo_quadrado_avancado/experiments/19_squarefree_binomial_density.py (git blob 50f813f2f69606029f83de17fbfb4adb4fdf2afe, em 4dcad5c430476578a5aa6779f8776a7ff8592e62 = pai de 329f324e) | script legado de C-094: NAO existe no disco (legacy/ foi excluida em 2026-08-26) e nao esta em fontes-legadas/. Copia identica tambem em legacy/brain/propostas_arquivadas/P-012_.../19_squarefree_binomial_density.py (mesmo blob). Recuperado por git show na etapa 0 e lido; o executor o recupera pelo mesmo comando e confere o blob. Nao e fonte congelavel pela porta de montagem |
| legacy/labs_archive/relacao_primo_quadrado_avancado/23_Rota_Teorema_Densidade_Nula_Squarefree_Kummer.md (git blob 314909bf50cf5b2ba3bb32d4342c8887d618fa01, mesmo pai) | texto da prova da cota N^-0,415 do legado; fora do disco; lido por git show na etapa 0 |
| legacy/labs_archive/relacao_primo_quadrado_avancado/outputs/csv/kummer_squarefree_binomial_density.csv (git blob a5e83c13bc89183a6414d42905d85ccbbe4bf859, mesmo pai) | saida gravada pelo script 19 em m=1..10; fora do disco; lida por git show na etapa 0 |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| 19_squarefree_binomial_density.py | citado pelo REGISTRY (C-094); fora do disco e fora de fontes-legadas/; recuperavel so por git (ver Exclusoes). Python 3.11.9 do ambiente nao tem numpy nem matplotlib, que o script importa: nao executavel verbatim sem instalar pacotes |
