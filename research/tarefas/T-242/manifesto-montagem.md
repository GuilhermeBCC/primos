---
id: montagem:T-242:e8155ec9-c45a-4518-b1b5-1b96c13ecc47
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-12
atualizado_em: 2026-10-12
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-242
papel: agente-cientifico
tarefa_sha256: 10443a90d8bf08495a57e92143e55c63bffaad10116a5485414d121b1f73ecfa
tarefa_contrato_sha256: 17a796b13357a3b502bc0603755bbafe7255e17791c77b39c550ba72ca175728
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-242

## Instrucoes

Ordem direta do dono (Guilherme): seguir com as OPs abertas ('pode seguir', 'CONTINUE', 2026-10-11/12). Autoriza excecao a DEC-012 para esta tarefa de plataforma. Codigo e testes na outbox; instalacao pelo integrador com sha256 antes de cada escrita (modelo: T-230/T-238 resultado.md secao 1). Scratchpad so na pasta temporaria do sistema, nunca dentro do repositorio. Origens: OP-907, OP-909 (ler inteiras) e a norma aplicada em research/governanca/FONTES-E-ESCRITA.md. Se alguma guarda exigir mudar norma de nivel 3, declarar e nao fazer.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Montagem por cientifico-T242-s1 (etapa 0, 2026-10-12)

OBJETIVO UNICO: ferramenta NOVA e vizinha (nome proposto: guardas-superficie.js, export conferirSuperficies(projectRoot, issues) e CLI), na outbox, que
faz o preflight falhar quando: (a) o bloco do dono de research/objetivos/OBJETIVOS.md muda sem entrada de historico com papel dono;
(b) copia em fontes-tNNN/ nao e verbatim do sidecar ou foi criada por ator diferente da tarefa NNN (fontes-t225 e excecao historica nomeada, FONTES-E-ESCRITA secao 8.1);
(c) nota datada em artigos/ sem historico. Escrever so em research/tarefas/T-242/outbox/ (codigo/*.js, tabelas/*.txt, resultado.md com instrucao de aplicacao com sha256 LF antes de cada escrita, modelo RES-T-238 secao 1).
NAO alterar ferramenta viva. validar.js e catraca-normativa.js estao em ARQUIVOS_N3: NAO editar; se a ligacao ao preflight exigir isso, declarar e propor rota fora do N3 (package.json).
CRITERIO DE MORTE (da tarefa): falha se algum controle plantado (bloco do dono alterado sem historico, copia fontes-tNNN divergente, nota em artigos/ sem historico) nao fizer o preflight falhar, ou se algum teste existente passar a falhar (npm test antes/depois).
MEDIR, nao concordar: controles plantados em copia (falham no candidato, passam no atual); arvore real continua passando com o candidato; tentar refutar com mutacoes do candidato.
INTERACAO: T-243 mexe em montar-contexto.js (nao tocar); T-237 ja aplicou a norma.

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
| research.ferramentas.validar | research/ferramentas/validar.js | 34c10b7631dbc3517b0b30dcab2908aa21bbc04cf0e5f6299952e7de8d3e2241 | portao vivo (N3): validateExternalSourceRoots, validateHistories; nao se altera |  |
| research.ferramentas.historico | research/ferramentas/historico.js | c0d8247080b40c056f1da45aa438c18425ff14e16d4d72a02fd137cd93d94742 | readEntries / formato de historico |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | parseMarkdownFile |  |
| research.governanca.fontes-escrita.v1 | research/governanca/FONTES-E-ESCRITA.md | d0dd0b50d6e30fc3b1161aa8cc8792cc710be04ef0096c035be3c12d117f975c | norma aplicada (secoes 7, 8, 9) |  |
| OP-907 | research/oportunidades/OP-907-norma-de-fontes-tnnn-t-237-sem-guarda-de-codigo-para-criador.md | 031a24997feb2fd3e1489356639e1de2a0cb3ace61fabdc895f9ad0ca83b0f7c | origem |  |
| OP-909 | research/oportunidades/OP-909-objetivos-md-sem-guarda-do-bloco-do-dono-e-notas-de-artigos-.md | 53523862c13c9a5ddbcfe5025c828e0865012dfdfe7d4a6479e5c222de856563 | origem |  |
| research.objetivos.v1 | research/objetivos/OBJETIVOS.md | b7ba046f422fe7568ffe81fdd74638ea5300d84ddc08160de467c99576764a2a | alvo da guarda (a) |  |
| research.historico.objetivos-objetivos | research/objetivos/OBJETIVOS.log.md | 8498cb02a9a5d1ca39cf41a4ccd8b3991d25acdc9969f0904d9121c497042beb | historico do alvo (a) |  |
| sidecar-t225 | fontes-t225/git/brain-README.md.meta.md | 02bd792d9b212382deb7ce0ffee63bd3fd6e22ff94942a6dacc35982ec8aed81 | exemplo de sidecar (campos ator, tarefa_id) |  |
| artigo-en | artigos/05_riemann_geometric_constraint/en/main.tex | b71e2c385ec6d9cd72d19f8a9f6d224e32d1bc2a29ad57f8c6c82151ea070359 | alvo da guarda (c) |  |
| artigo-pt | artigos/05_riemann_geometric_constraint/pt/main.tex | 99bd565edfe27ad3056fecf1bb49ce78e06f56dab467b39d0b08f2c8bc91f734 | alvo da guarda (c) |  |
| artigo-09 | artigos/09_paley_clique_ramsey/preprint_paley_clique_ramsey.tex | 179c46876b329fe6caf96b7619dbf251ec3d3c6ffcc5b2399dcf971d0ae8c2ba | alvo da guarda (c) |  |
| test-run | test/run.js | 7d53e3dc14f75bad0297f7ce29c23dca5ab4697dd239155d2d4b4335f6efa92e | lista ARQUIVOS de npm test |  |
| research.testes.fontes-externas-raiz | research/testes/fontes-externas-raiz.test.js | 6cd91f1574353079e6056753b58e0428f9dfdb9a574f67d1d0124c43c441a4c9 | padrao de suite e fixture |  |
| RES-T-238 | research/tarefas/T-238/outbox/resultado.md | 3e885ba128b5baa8dcf6d45f35f768c8f8573e7d1a1a877656fbfa4d82011f39 | modelo da instrucao de aplicacao (secao 1) |  |
| RC-T-237 | research/revisoes/RC-T-237-t-237-sobrevive-mas-o-precedente-fontes-t225-contradiz-a-cla.md | fdbf54e4ac06b015cadb3834de7eb92a556f0f2ed10c2b7fadcd4d354badd60c | parecer que originou OP-907/909 |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/artefatos-aposentados.js | dependencia estatica de validar.js, fora do objeto; chamada so por validar.js (N3 ou nao, nao se altera) |
| research/ferramentas/catraca-normativa.js | dependencia estatica de validar.js, fora do objeto; chamada so por validar.js (N3 ou nao, nao se altera) |
| research/ferramentas/oportunidades.js | dependencia estatica de validar.js, fora do objeto; chamada so por validar.js (N3 ou nao, nao se altera) |
| research/ferramentas/propriedade.js | dependencia estatica de validar.js, fora do objeto; chamada so por validar.js (N3 ou nao, nao se altera) |
| research/ferramentas/revisao-critica.js | dependencia estatica de validar.js, fora do objeto; chamada so por validar.js (N3 ou nao, nao se altera) |
| research/tarefas/T-243 | roda em paralelo e mexe em montar-contexto.js; nao e fonte e nao se toca |
| research/ferramentas/ (demais), research/testes/ (demais) | fora do objeto; npm test inteiro antes/depois os cobre |
| artigos/ (demais arquivos) | so os tres .tex com nota datada entram |
| git history (pre-imagem dos artigos antes das notas) | fora do bundle; usada so pelo integrador, via comando declarado no resultado, para os digests dos tres historicos |
| fontes-legadas/ | irrelevante ao objeto; nada de legado e escrito |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
