---
id: montagem:T-284:3c79e291-2d30-440e-82d0-358f91d68c6e
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-09
atualizado_em: 2026-11-09
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-284
papel: agente-cientifico
tarefa_sha256: 68ad7b2f64cb9eda56a48292353823cf8d5d075cac415a08780201b3df67e922
tarefa_contrato_sha256: 916790a522379a758d243c552de916b03ff2e93c14411084bd3866b55d986a12
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-284

## Instrucoes

Oportunidade de origem: OP-972. Artefatos: §6n e §6o do consolidado; scripts experimentos/omega4-c4-prova.js, omega-geral-ck.js, omega-geral-aleatorio.js, omega-geral-lema-a.js. Fonte externa usada: Csikvari, CPC 22 (2013), Corolario 3.4 (real.mtak.hu/8016, lido por inteiro). Etapa 0: congelar bundle com o consolidado, os scripts e a OP-972. Execucao: rodar os comandos do §8 do consolidado, conferir que os numeros citados nos §6n/§6o batem, e entregar um resultado com prova + saidas. Nao estender a matematica; nao reivindicar a metade t >= T- (Fisher 1989).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Execucao (etapa 1): rode, a partir de bundle/arquivos/research/labs/clique-maximo-espacos/, os quatro comandos do §8 (omega4-c4-prova.js <pasta> 10; omega-geral-ck.js <pasta> 9; omega-geral-aleatorio.js 20000; omega-geral-lema-a.js 9 200000), com <pasta> = scratchpad do arquiteto contendo c{n}.bin (entrada externa; registre sha256 e bytes). Confira numero a numero as tabelas do §6n e do §6o contra a saida e reporte cada divergencia; nao corrija o consolidado. Entregue: prova (pode referenciar as secoes), comandos e saidas. Criterio de aceitacao: MEDIR, nao concordar; se um numero nao bater, registre. Tente refutar a prova passo a passo (nao so rodar scripts): o passo 1 do Teorema C4 depende do Lema A do §6m; GS = Corolario 3.4 de Csikvari e fato externo nao reconferido aqui. NAO estender a matematica; NAO reivindicar t >= T- (Fisher 1989). Afirmacao de ausencia pede motor, denominador e controle positivo (grep com -i e -F juntos e proibido). Autoria de tudo: Guilherme Farias Lima. Fecha com a pergunta de transferencia (sim/nao).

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
| research.labs.clique-maximo-espacos.polinomio-de-cliques-consolidado-2026-11-09 | research/labs/clique-maximo-espacos/polinomio-de-cliques-consolidado-2026-11-09.md | 25b5d958f44b52a7ba6797820821748af917ec137526da05c0aa84980f59bcec | objeto: consolidado com §6n (Teorema C4), §6o (Teorema Ck), §6k, §6m, §8 |  |
| research.labs.clique-maximo-espacos.experimentos.omega4-c4-prova | research/labs/clique-maximo-espacos/experimentos/omega4-c4-prova.js | ffbadc28d1c11c11a952fd1fc35f83eaac62c715c6d9c12191b70698dd10c6fa | script de conferencia do §6n |  |
| research.labs.clique-maximo-espacos.experimentos.omega-geral-ck | research/labs/clique-maximo-espacos/experimentos/omega-geral-ck.js | 57002add8619435b57f5866dff4b9eac64f07183134bf1d6d1412da6f3932c3d | script de conferencia do §6o (classes ate n=9) |  |
| research.labs.clique-maximo-espacos.experimentos.omega-geral-aleatorio | research/labs/clique-maximo-espacos/experimentos/omega-geral-aleatorio.js | 6eaadbca52c45167630dfad9334764020034dd51ad360cab8adfb198a78451b3 | script de conferencia do §6o (grafos aleatorios) |  |
| research.labs.clique-maximo-espacos.experimentos.omega-geral-lema-a | research/labs/clique-maximo-espacos/experimentos/omega-geral-lema-a.js | 97b3bae2850917fad6e01d3842416ca8d80f2c3d97eadb03ad2ce2a69dabdb6b | script de conferencia do §6o (Lema A geral abstrato) |  |
| OP-972 | research/oportunidades/OP-972-mapeamento-da-volta-o-que-o-polinomio-de-cliques-e-i8-i9-diz.md | 4e8794d043dee3232e127ea313e474dd939d1d5ca45ce1dfd7a065a59d29dc3d | oportunidade de origem |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/labs/clique-maximo-espacos/experimentos/ (demais scripts) e demais notas do lab | nao sustentam o §6n/§6o; so os quatro scripts do §8 citados na tarefa entram |
| <pasta>/c1.bin..c10.bin (classes de isomorfismo, binario externo, scratchpad) | binarios gerados por gerar-classes.c; o bundle congela texto. Entrada dos scripts; sha256 e tamanho sao registrados no resultado |
| Csikvari, CPC 22 (2013), real.mtak.hu/8016 | fonte externa lida por inteiro pela autoria da tarefa antes da criacao (consolidado §6n [LIDO - texto completo]); nao copiada ao bundle; o executor nao a reconfere |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
