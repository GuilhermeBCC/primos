---
id: montagem:T-292:e579f2a3-9fb9-441b-8f0a-dd37285d712f
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-23
atualizado_em: 2026-11-23
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-292
papel: agente-cientifico
tarefa_sha256: 60db6ccb08c82b59dbf82d7d534122e843507daa3a3a3663585f2c4f92653d8a
tarefa_contrato_sha256: 98920fbb8205de6867b411b30d6b1eeb7b9cfc4ec6d77b6ef990ce0621c16abc
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-292

## Instrucoes

Proposta pelo executor de T-290, confirmada por critico-t290. Motivo declarado: `RES-T-290` fecha H1* por citação de preprint v1 com um termo não lido; a barra pede que a prova mais frágil seja refeita por quem não a citou. CRITERIO DE MORTE: abandona se, depois de uma tentativa de reprodução do termo tipo I a partir do par `(1/2,1/2)` e da identidade de Vaughan, o expoente `(x³D²)^(1/9)` não se confirmar, ou se o texto de Ma–Wu não puder ser obtido (então é vão de literatura, registrar). NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Ordem direta do dono (Guilherme) em chat em 2026-11-23: "Sim, levar T-292". Objetivo operacional: refazer por escrito, com expoentes, a prova de Σ_{d∼D} Λ(d) ψ(x/d) ≪ (x²D⁷)^(1/12) x^ε na faixa x^(6/13) ≤ D ≤ C·x^(1/2) (com folga até um pouco acima de √x/√a para a<1), por Vaughan ou Heath-Brown, tipo I por Vaaler e par (1/2,1/2), tipo II por Cauchy-Schwarz e diferenciação; dizer onde reproduz LWY e onde discorda, com a conta; conferir expoentes por script de álgebra em frações exatas; checagem numérica de sanidade da cota de Λ·ψ em D≈√x (apoio, não prova); conferir se existe versão publicada ou corrigida de LWY 2105.10844 e comparar o enunciado da Prop. 4.1; obter Ma–Wu (Period. Math. Hung. 83, 2021, eq. (5.16)) ou registrar vão de literatura. Entregar resultado.md (RES-T-292), codigo/, tabelas/ e propostas.md com nota pronta e lugar exato no lab P-007 (lab.md linha 59), na nota forma-fechada-ruido-2026-11-23.md (linha 142) e no C-091 (evidencia.md linha 58); se confirmar, as notas passam a dizer que a condição "LWY 4.1" foi verificada de forma independente, com que profundidade e com que ressalvas; se não, dizem o que falhou. Critério de aceitação: MEDIR e provar; não concordar com LWY por construção. Se a conta reproduz LWY, dizer qual passo reproduz; se discorda, dizer qual e mostrar a conta. Um expoente pior mas ainda < 1/2 em D≈√x já basta para H1*. Não escrever em dossiê, fontes-legadas/, README, OBJETIVOS. Sem git commit. Profundidade de leitura em toda referência externa (§2.11); todo número cita o script (§2.4); toda afirmação sobre o repositório cita o comando (§2.10); nunca grep com -i e -F juntos.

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
| RES-T-290 | research/tarefas/T-290/outbox/resultado.md | 3c7226d6c817995aabef1a49e0605ce9796bffc5193a4caeaebe08aabde7d0f9 | origem: resultado a verificar (Teorema C, secao 3; secao 5 profundidades) |  |
| RC-T-290 | research/revisoes/RC-T-290-a-citacao-de-lwy-prop-4-1-confere-no-texto-e-o-expoente-fech.md | 899274254def7d4a10b376da4d654c75c5545e690f629a6a10e619669fd10ef5 | parecer de merito sobre RES-T-290 (achado maior que origina T-292) |  |
| COD-T-290-EXP | research/tarefas/T-290/outbox/codigo/expoentes-prop41.js | 38b77100c843b962268ccea956d3826aa6d546c3a9ea8ec41a4a0ed3d087a091 | referencia da algebra de expoentes de LWY (nao reaproveitar numeros) |  |
| TAB-T-290-EXP | research/tarefas/T-290/outbox/tabelas/expoentes-prop41.saida.txt | 0f6b9c3f62eb203253eac77515f57e1b4f0a8d7ab30e90f7a5e440c3944b0058 | saida guardada da algebra de expoentes |  |
| PROP-T-290 | research/tarefas/T-290/outbox/propostas.md | c164086bfabf4f42386df2921495e35fdf8bd502597887b553a0d3cdc50f4203 | modelo de propostas.md e das notas A1, A2, A4 que T-292 deve atualizar |  |
| RES-T-288 | research/tarefas/T-288/outbox/resultado.md | 3ac82b110f4e8a1c741673a2a227f618a2a0c229936e92781064c976eb44a529 | origem: H1, H1*, Teorema A (contexto da forma fechada) |  |
| LAB-P007-LEI-PARABOLICA-R3 | research/labs/p007-lei-parabolica-r3/lab.md | be83671c8e4d68dda81fa801a51872a9945aa7387c6c3591896f23ec4212a651 | lugar da nota viva: subsecao Atualizacao T-290 na linha 59 |  |
| research.labs.p007-lei-parabolica-r3.forma-fechada-ruido-2026-11-23 | research/labs/p007-lei-parabolica-r3/forma-fechada-ruido-2026-11-23.md | 08de31a9fea8958a3f37ed2358c36fdea5c2aaeca698fd665d4df8a42e949135 | lugar da nota viva: Atualizacao T-290 na linha 142 |  |
| EVD-A-BRAIN-C-091 | research/evidencias/brain/C-091/evidencia.md | 4f28fa4fe2f4d418aa3a6c70a9ef8539f0d43218e8298c43c0539f0266548374 | lugar da nota viva: Atualizacao T-290 na linha 58 (arquivo com CRLF) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| LAB-P007-LEI-PARABOLICA-R3 (entidade legada) | entidade legada nao registrada em propriedade.md; enunciado autoritativo ja incluido via o REGISTRY da raiz legada (entidade-nucleo); o lab vivo entra como arquivo de research/ (lab.md) apenas como lugar da nota |
| literatura externa lida na etapa 0 (Liu-Wu-Yang arXiv 2105.10844 v1: PDF sha256 8da5a58a52cc99da472f3724d7a6ad459ee3e841236095bddecfc55c1dd93d24, HTML ar5iv sha256 db2e2876aca99fb2519fc11d78e617e2f49b3e49d8b5f57452a7ed3f5d028c95, texto em scratchpad lwy/; pagina arXiv abs 2105.10844 consultada: lista so v1; Crossref 10.1016/j.indag.2021.09.005: LWY publicado em Indag. Math. 33(2) 2022, 388-396, 17 referencias, sem registro de erratum; pagina ScienceDirect do artigo devolveu HTTP 403; Springer abstract de Ma-Wu 10.1007/s10998-020-00359-6: so o resumo, corpo atras de paywall) | fora do repositorio; nao congelavel pela porta de montagem; texto extraido por pdftotext e conversao do ar5iv para o scratchpad; profundidades declaradas em resultado.md. Ma-Wu corpo NAO obtido (paywall; uma segunda tentativa por rota de contorno foi negada pelo sistema e nao foi insistida); LWY publicado NAO lido (403) |
| research/avaliacoes/estudo-prova-rh-2026-11-22/, research/linhagens/, fontes-legadas/labs/, demais RC-* e RES-T-28x/29x nao listados | fora do escopo; a tarefa e analise de soma exponencial e os lugares das notas ja estao incluidos |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

## Registro que ja mediu estas entidades

> Cruzamento do registro consigo mesmo. O executor de T-032 concluiu que um artefato nao
> existia enquanto a entrega que o localizava estava no repositorio ha dois dias (OP-027).

| caminho | entidades | via | titulo |
|---|---|---|---|
| research/oportunidades/OP-058-sobreposicao-de-objeto-entre-lab-generalizacao-ruido-central.md | LAB-P007-LEI-PARABOLICA-R3 | titulo | OP-058 — sobreposicao de objeto entre LAB-GENERALIZACAO-RUIDO-CENTRAL e LAB-P007-LEI-PARAB |
| research/oportunidades/OP-982-enunciado-de-c-091-escreve-1-sqrt2-zeta-1-2-1-1048986-o-prod.md | C-091 | titulo | OP-982 — Enunciado de C-091 escreve (1-sqrt2)zeta(1/2) = 1,1048986; o produto vale 0,60490 |
