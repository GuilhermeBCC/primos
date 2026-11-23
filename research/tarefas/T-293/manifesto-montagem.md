---
id: montagem:T-293:8625e044-e5c5-4d8e-917a-289c7fc1bf97
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-23
atualizado_em: 2026-11-23
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-293
papel: agente-cientifico
tarefa_sha256: c09f8e52430cfa4cec0f4c93d2a2fb373a5d34c16d552b2326aa6c2355cdeb85
tarefa_contrato_sha256: 3b77063009a119a30441e0c0dc1483d85fd74e7d0b767f33422d4bdef88fdd4c
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-293

## Instrucoes

Proposta pelo executor de T-292, confirmada por critico-t292. Motivo declarado: `RES-T-292` §4.6 lista cinco pontos citados ou esboçados; a barra pede que esses cinco sejam fechados por quem não os escreveu. CRITERIO DE MORTE: abandona se a separação por Perron com `T = D²` não fechar o custo em `x^ε` (erro de truncamento `≫ x^(11/24)` em `D ≈ √x`), ou se algum dos três lemas, lido no original, exigir hipótese que as somas de §4.2 e §4.3 violam. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Ordem direta do dono (Guilherme) em chat em 2026-11-23: "Sim, rodar T-293". A ordem manda executar a tarefa e NAO dispensa o criterio de morte (a T-292 falhou por seguir adiante depois que ele disparou). Objetivo operacional: (1) escrever por inteiro a separacao de D<mn<=2D por Perron truncado, T=D^2, extremos meio-inteiros, para o tipo II de RES-T-292 4.3, com custo explicito, conferindo o criterio de morte; (2) reler os tres lemas (Vaaler/Graham-Kolesnik A.6, contagem de Fouvry-Iwaniec, segunda derivada de van der Corput com alfa e lambda2) na fonte mais primaria abrivel legitimamente, sem espelhos nem contorno de paywall, declarando profundidade (2.11), e conferir hipoteses nas somas de 4.2 e 4.3 com faixas de H, M, N e o caso H' diferente de M; (3) se Fouvry-Iwaniec nao for legivel, provar a contagem diretamente ou substitui-la, dizendo qual; (4) algebra de expoentes em fracoes exatas e teste numerico do caso H' diferente de M; (5) entregar resultado.md (RES-T-293), codigo/, tabelas/ e propostas.md com notas prontas e lugar exato para lab P-007 (depois de Atualizacao T-292), forma-fechada-ruido-2026-11-23.md e C-091, dizendo o que mudou no grau de certeza da H1. Autoria de Guilherme Farias Lima; teoremas externos com credito aos autores. Sem git commit; nao escrever em dossie, fontes-legadas/, README, OBJETIVOS. Nunca grep com -i e -F juntos. Todo numero cita o script (2.4), toda afirmacao sobre repositorio cita o comando (2.10).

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
| RES-T-292 | research/tarefas/T-292/outbox/resultado.md | 80e6a433e7ff3b5250d8dddf6abb701845173469046d2084ddc3be0dd2323909 | origem: derivacao a fechar (secs 4.2, 4.3, 4.6); T-292 esta falhou, outbox imutavel | falhou |
| RC-T-292 | research/revisoes/RC-T-292-a-prova-propria-refaz-lwy-4-1-sem-erro-de-expoente-mas-o-cri.md | 79f81455a3e9c4c9eb4bf0ef1290eb569a31a13b91570f30c8a67fe6b310d90b | parecer de merito sobre RES-T-292 (achados 2-7: Perron, Fouvry-Iwaniec, alfa, K^(-kappa)) |  |
| OP-985 | research/oportunidades/OP-985-vao-de-literatura-corpos-de-ma-wu-period-math-hung-83-2021-e.md | 92b045789df8207100ae10ebd81384a7573eaef9ce6a5471524440a57c8698fd | vao de literatura e fontes abertas indicadas (Andamento) |  |
| PROP-T-292 | research/tarefas/T-292/outbox/propostas.md | 8d040a86b4a5dd87156b497d8f32793ab0b993169d90624ea42f5ab7fe0bf181 | modelo de propostas.md | falhou |
| COD-T-292-EXP | research/tarefas/T-292/outbox/codigo/expoentes-prova-propria.js | b41fb5494d1db80b217e45b313f0a50f26b22c5ba95ed6b38f478fa38954701e | algebra de expoentes (reaproveitar o metodo, nao os numeros) | falhou |
| COD-T-292-CONT | research/tarefas/T-292/outbox/codigo/contagem-lema21.js | deec5ea0653c7e2df3ec32a38bda203072e65b98daa1125b608eaae8a7d1eb97 | contagem do Lema 2.1 (grade sem H' diferente de M) | falhou |
| LAB-P007-LEI-PARABOLICA-R3 | research/labs/p007-lei-parabolica-r3/lab.md | b7961a99d0daef2c6c2ec038701effe310a9a6deff7fe4456507c24b8058798b | lugar da nota viva: depois de Atualizacao T-292 |  |
| research.labs.p007-lei-parabolica-r3.forma-fechada-ruido-2026-11-23 | research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md | 08de31a9fea8958a3f37ed2358c36fdea5c2aaeca698fd665d4df8a42e949135 | lugar da nota viva (fim do arquivo; defeito OP-986 conhecido) |  |
| EVD-A-BRAIN-C-091 | research/evidencias/brain/C-091/evidencia.md | 4f28fa4fe2f4d418aa3a6c70a9ef8539f0d43218e8298c43c0539f0266548374 | lugar da nota viva (arquivo CRLF) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| literatura externa lida na etapa 0, antes do congelamento, copias em scratchpad (nao congelaveis pela porta de montagem). ABERTAS E LIDAS: Liu-Wu-Yang arXiv 2105.10844 v1 (PDF sha256 8da5a58a52cc99da472f3724d7a6ad459ee3e841236095bddecfc55c1dd93d24, ar5iv sha256 db2e2876aca99fb2519fc11d78e617e2f49b3e49d8b5f57452a7ed3f5d028c95; Lemas 2.1-2.3, Prop. 3.1, 4.1), Nowak arXiv 0809.3924 v1 (PDF sha256 8731298818f3769dcc3a098f02ce81e0e05fa512d7eb78a8d489070a3f992367; Lema 1 = enunciado de Vaaler), Baker-Banks arXiv 1203.5884 (sha256 24eb5b329cb55079a1d2fc3c82837284db0db50f8d6e039ffa9bfe61c09549bc; Lema 7 = enunciado de Fouvry-Iwaniec Lema 1), Ding arXiv 2211.10621 (sha256 17bb28ab3418546e49858d0999415438b110b02b64c97c6e2d060d6c79e2fd4f; Lema 2.1 = enunciado de Graham-Kolesnik Teorema 2.2). NAO ABERTOS: Vaaler, Bull. AMS 12 (1985) 183-216 (HTTP 403 do ams.org, curl e WebFetch; nao insisti nem usei espelho); Fouvry-Iwaniec J. Number Theory 33 (1989) 311-333 (WebSearch nao devolveu texto aberto, so referencias); Graham-Kolesnik livro (pago); Ma-Wu e LWY publicado (OP-985, pago). Tambem lidas via arXiv/OP-985 por outros atores: 2205.08773, 2303.12347, 2109.01382 (so o registro em OP-985; nao reabertas por mim) | fora do repositorio; profundidades declaradas em resultado.md |
| research/avaliacoes/estudo-prova-rh-2026-11-22/, research/linhagens/, fontes-legadas/labs/, RES-T-288, RES-T-290, RC-T-290, demais RC-* e RES-T-28x/29x nao listados | fora do escopo: a tarefa e analise de soma exponencial; RES-T-292 ja resume o que importa de T-288/T-290 |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-982-enunciado-de-c-091-escreve-1-sqrt2-zeta-1-2-1-1048986-o-prod.md | C-091 | titulo | OP-982 — Enunciado de C-091 escreve (1-sqrt2)zeta(1/2) = 1,1048986; o produto vale 0,60490 |
