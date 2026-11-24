---
id: montagem:T-296:b9fc5b44-90ab-4aba-afa0-b7887dc10595
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-23
atualizado_em: 2026-11-23
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-296
papel: agente-cientifico
tarefa_sha256: bf4caf186d03be3b007db35ea681134efa87ac7bd8a1a7a9e6ad68b6e49369bb
tarefa_contrato_sha256: 0a786fee6665f4fba80793d608b6534e9a0a3f03711c635db7aa3a07c61820ea
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-296

## Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-23: 'Sim, abrir'. Origem: RC-T-295 achado 2 e nota 'Atualizacao T-295' do lab P-007. DOMINIO FIXADO (licao de T-292 e T-295): U = V = D^(1/3) real, com b <= U testado como b^3 <= D e c <= V como c^3 <= D, em inteiros; A = D e B = floor(2001*D/1000), isto e n em (D, floor(2,001 D)], que e o caso extremo permitido por 4.1 ('A >= D, B <= 2,001D'); D percorre TODOS os inteiros de 27 a 3000 e mais D em {10^4, 10^5, 10^6, 123456, 999999, 1000000} se couber em tempo; tolerancia de ponto flutuante 1e-12 nas desigualdades com log; o rearranjo (c) se confere em aritmetica exata de coeficientes (vetor indexado por n, soma de inteiros vezes log p agrupados por primo, como em T-295 vaughan-faixas.js). Copiar estas definicoes no manifesto antes de medir. Nao escrever em dossie, fontes-externas/, fontes-legadas/, README, OBJETIVOS; quem aplica e o revisor-integrador.

DEFINICOES COPIADAS ANTES DE MEDIR (RES-T-292 4.1, letra da tarefa; nada muda depois do resultado). U = V = D^(1/3) real; b <= U testado como b^3 <= D, c <= V como c^3 <= D (inteiros/BigInt). A = D, B = floor(2001 D / 1000); n em (D, B]. c(r) = soma_{bc=r, b<=U, c<=V} mu(b) Lambda(c); beta(e) = soma_{c|e, c>V} Lambda(c). A1: b<=U, k com bk em (A,B], peso log k; A2: r<=floor(D^(2/3)) (r^3 <= D^2), k com rk em (A,B], peso -c(r); A3: b>U, e>V, be em (A,B], peso mu(b) beta(e). Lado esquerdo: coeficiente de psi(x/n) = Lambda(n). D em TODOS os inteiros de 27 a 3000 mais {10^4, 10^5, 123456, 999999, 10^6}. (a) r em 1..floor(D^(2/3)), todos; (b) e em 1..B, todos; (c) todo n em (D,B], vetor inteiro de coeficientes de log p (log p linearmente independentes sobre Q), LE = LD; (d) par ativo = coeficiente nao nulo: A3 (mu(b)beta(e) != 0) com b em (U, B/V] (b>U <=> b^3>D; b<=B/V <=> D b^3 <= B^3) e e em (V, B/U] (idem); A2 (c(r) != 0) com r^3 <= D^2. Tolerancia 1e-12 so nas desigualdades com log. CRITERIO DE MORTE (literal de tarefa.md): dispara se (a), (b), (c) ou (d) falhar em qualquer D do dominio. CONTROLES POSITIVOS declarados (devem FALHAR): sinal de A2 trocado; limite de A2 r < D^(2/3)/2; limite (a) trocado por 0,5 log r; limite (b) por 0,5 log e; faixa de b em A3 reduzida a (U, B/(2V)]. Zero de controle falho invalida o verificador. O dominio nao e alargado nem reduzido apos o resultado. A decisao de n em (D, 2,001 D] e a da tarefa; n em (D, 2D] seria mera informacao complementar.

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
| RES-T-292 | research/tarefas/T-292/outbox/resultado.md | 80e6a433e7ff3b5250d8dddf6abb701845173469046d2084ddc3be0dd2323909 | objeto de conferencia: secao 4.1 com as definicoes exatas; T-292 falhou, outbox imutavel | falhou |
| COD-T-292-VAUGHAN | research/tarefas/T-292/outbox/codigo/vaughan-identidade.js | fa462ee7264e0a26c4f0f3fb11e686259a5b5f5729fc050fbffaa7a931502a36 | script da identidade original | falhou |
| RES-T-295 | research/tarefas/T-295/outbox/resultado.md | 82640af2b88b1d2939a3067f615c5a5af47c5e233620e03726edbe1d580bb92f | resultado anterior (domina n em (D,2,001D], D=c^3-1 como grade); T-295 falhou, imutavel | falhou |
| COD-T-295-VAUGHAN-FAIXAS | research/tarefas/T-295/outbox/codigo/vaughan-faixas.js | f59294d715ee73c685c51dfda8ebaa2a6eb82a881fb865beeeba8abae3ab175d | modelo de codigo (vetores exatos por primo); nao reaproveitado como verificador | falhou |
| TAB-T-295-SAIDA | research/tarefas/T-295/outbox/tabelas/vaughan-faixas.saida.txt | 301d2fc92dfab3637137e9812842e95729047045255d9f1b25aa0c06797e70c7 | saida de referencia de T-295 | falhou |
| PROP-T-295 | research/tarefas/T-295/outbox/propostas.md | 01d4f1812bdddafc9359496c30b11a7f1e9c22242c41ac16d9b0766a01999eab | modelo das notas prontas e dos lugares exatos | falhou |
| RC-T-295 | research/revisoes/RC-T-295-a-enumeracao-confere-a-identidade-e-nao-acha-nada-fora-de-4-.md | 5993eea9477377661222f759c8d5b817a8d22c99ec49ea26bea73ef0ae99c971 | achado 2: cotas |c(r)| e |beta(e)| nao conferidas por comando |  |
| LAB-P007-LEI-PARABOLICA-R3 | research/labs/p007-lei-parabolica-r3/lab.md | 72d0b184df8370cb20bbd9f03db45432a2109fea7f488797e69bf8388533dc49 | lugar da nota viva: depois de Atualizacao T-295 |  |
| research.labs.p007-lei-parabolica-r3.forma-fechada-ruido-2026-11-23 | research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md | f9433d936d94b027faef7de7cd85555463c3e9754d4e0d9f85f36b2026bc2e34 | lugar da nota viva: fim do arquivo (nao tocar no defeito da OP-986) |  |
| EVD-A-BRAIN-C-091 | research/evidencias/brain/C-091/evidencia.md | 745a35dfdaea850175f13d61ace87ff9fa6cf568eb8cc255a5469c63d2fd2b53 | lugar da nota viva (arquivo CRLF) |  |
| OP-981 | research/oportunidades/OP-981-levar-pela-barra-a-forma-fechada-candidata-do-ruido-de-kumme.md | c71fe3d175362a0983e47d3c3cf6124106e968d7597ac465f88dc2c938a151c4 | oportunidade-mae da cadeia H1* |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-295/outbox/tabelas/vaughan-faixas-fora.csv | tabela derivada do achado de T-295 (n>2D); nao e entrada de (a)-(d) |
| research/tarefas/T-295/outbox/tabelas/vaughan-faixas-por-D.csv | tabela por D de T-295; nao e entrada |
| research/tarefas/T-295/outbox/tabelas/expoentes-cadeia.saida.txt e codigo/expoentes-cadeia.js | expoentes 11/24 e 3/7: fora do objeto de T-296 |
| research/tarefas/T-295/outbox/tabelas/vaughan-faixas.stderr.txt | vazio de interesse |
| research/tarefas/T-293/outbox/resultado.md e research/tarefas/T-294/outbox/resultado.md | Perron, Vaaler, van der Corput: fora do objeto |
| research/tarefas/T-292/outbox/tabelas/vaughan-identidade.saida.txt | saida da identidade original: coberta pelo script hasheado |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-845-indicespropriedade-de-t-155-outbox-indexar-corpus-js-e-medir.md | SRC-BRAIN-REGISTRY | titulo | OP-845 — indicesPropriedade de T-155 (outbox indexar-corpus.js e medir-dedup-t155.js) guar |
| research/revisoes/RC-T-155-r2-indicespropriedade-guarda-um-registro-por-origem-legada-e-89.md | SRC-BRAIN-REGISTRY | titulo | RC-T-155-r2 — indicesPropriedade guarda um registro por origem_legada e 89 entidades divid |
