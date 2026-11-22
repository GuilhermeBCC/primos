---
id: montagem:T-286:05751e0c-f79c-4c98-9499-8bc8d2737e2f
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-22
atualizado_em: 2026-11-22
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-286
papel: agente-cientifico
tarefa_sha256: 714388258fc23e533a51fcd8a715c41bd30a16591e88568a7952f0987a4d567a
tarefa_contrato_sha256: ea4943c9ffa634238b8d8a0d4fafa50561a17c95970ca47ab24b3c946f6db32e
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-286

## Instrucoes

Oportunidade de origem: OP-977. Fonte: research/labs/crivagem-kummer-altas-dimensoes/expoente-squarefree-2026-11-22.md (nota com prova curta, tabela e revisao exploratoria). Scripts: experimentos/contagem-k-free.js e experimentos/lema-e-constante.js do lab, com .saida.txt. Etapa 0: congelar bundle com a nota, os 2 scripts e saidas, a OP-977, o lab.md e os dossies research/evidencias/brain/C-073 e C-094. Execucao: rodar os comandos que geram as saidas, conferir que os numeros citados na nota batem, reescrever a prova como resultado com cada passo citando o teorema do artigo e a profundidade de leitura (AGENTS 2.11), e entregar. Nao modificar C-073, C-094 nem o lab: o resultado so propoe a nota de escopo. Nao estender a matematica para K>=3 (OP-978).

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
| research.labs.crivagem-kummer-altas-dimensoes.expoente-squarefree-2026-11-22 | research/labs/crivagem-kummer-altas-dimensoes/expoente-squarefree-2026-11-22.md | f331f267b1930513251b88b48c91b5a715342c2b881623ca5421c8ff14b95a4f | objeto: nota com prova curta, tabela e revisao exploratoria |  |
| LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES | research/labs/crivagem-kummer-altas-dimensoes/lab.md | 12ad5425b611cefa4d9ae1a645d0b0cf7ad2d4ffe9caa1739df05c32cf91f25c | contexto do lab (criterios de encerramento) |  |
| research.labs.crivagem-kummer-altas-dimensoes.experimentos.contagem-k-free | research/labs/crivagem-kummer-altas-dimensoes/experimentos/contagem-k-free.js | ea7380373de7aad99940ae2d74a369b13b85a728b3afded16c3e4682513245e4 | script gerador da tabela exata |  |
| research.labs.crivagem-kummer-altas-dimensoes.experimentos.contagem-k-free-saida | research/labs/crivagem-kummer-altas-dimensoes/experimentos/contagem-k-free.saida.txt.meta.md | bcff3221d110e1f5b6a6e75c4dd018f5989b061289cf31339b3dda98522f9125 | comando gerador da saida |  |
| research.labs.crivagem-kummer-altas-dimensoes.experimentos.lema-e-constante | research/labs/crivagem-kummer-altas-dimensoes/experimentos/lema-e-constante.js | 8f06f83b23327eb93891e5b54350c983b70eca35b201b36982db889782af0e7b | script do lema da janela e da constante |  |
| research.labs.crivagem-kummer-altas-dimensoes.experimentos.lema-e-constante-saida | research/labs/crivagem-kummer-altas-dimensoes/experimentos/lema-e-constante.saida.txt.meta.md | 0873461bbcc14e066844dfb0c68508e5588928383ade5765da8d3c4e64cb403e | comando gerador da saida |  |
| OP-977 | research/oportunidades/OP-977-levar-pela-barra-o-corolario-de-granville-ramare-expoente-d-.md | 614f243f7dda61d2cf7d93c17dc949ca779aaf4cdaae6bb94e144073633325bf | oportunidade de origem |  |
| EVD-A-BRAIN-C-073 | research/evidencias/brain/C-073/evidencia.md | ce792e79373cee78613fafdaf25e4c1655652b4cc5e85bd2aad8d62fb07f3f46 | dossie afetado (so leitura) |  |
| EVD-A-BRAIN-C-094 | research/evidencias/brain/C-094/evidencia.md | 66108f50d2b8abd9108bf24747f90acd6b9de532906faaa8d24c7f4b9cfa1cb5 | dossie afetado (so leitura) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/labs/crivagem-kummer-altas-dimensoes/experimentos/contagem-k-free.saida.txt | porta de montagem nao admite dado sem id sob research/; a referencia entra por sha256 (2617b986...) no sidecar .meta.md congelado (alvo_sha256); o executor regenera a saida na outbox e compara |
| research/labs/crivagem-kummer-altas-dimensoes/experimentos/lema-e-constante.saida.txt | idem; referencia sha256 e0ff65d6... no sidecar .meta.md congelado; o executor regenera e compara |
| research/labs/crivagem-kummer-altas-dimensoes/ (demais notas e experimentos) | nao sustentam o corolario; so a nota, os 2 scripts e saidas entram |
| research/evidencias/brain/C-073/evidencia.log.md e C-094/evidencia.log.md | historico dos dossies, nao o enunciado |
| PDF Granville-Ramare 1996 (cache local da sessao) | fonte externa fora do repositorio; os enunciados vem transcritos na nota, com marcador de profundidade (AGENTS 2.11) |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
