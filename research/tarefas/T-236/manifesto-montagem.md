---
id: montagem:T-236:8f2eb843-0d2f-4fb0-96e3-d226e93a618a
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-11
atualizado_em: 2026-10-11
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-236
papel: agente-cientifico
tarefa_sha256: 8a173dfd8e01de932cbd2d7de20c0c30a141685872205f1263c95b0aafc904ff
tarefa_contrato_sha256: 5be158db246ca9430fcaaf8dedf2b80acaf20ed3c8dae257cdea0353ff74c03e
outbox: [resultado.md, como-regenerar.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-236

## Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-11: 'pode seguir com as OPs abertas'. Origem: OP-887 (ler inteira). Contexto: T-226 leu Ziller 2019 e Ziller-Morack 2017; ams.org devolveu HTTP 403. Tentar rotas legitimas (arXiv, pagina dos autores, repositorios institucionais, Math. Comp. aberto apos embargo). NAO contornar paywall nem usar sites piratas. Fonte que nao abrir vira vao registrado, nunca troca de corpo por resumo (2.11). Fontes externas em research/tarefas/T-NNN/fontes-externas/ com cabecalho e .log.md (precedente T-226); nada na raiz.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T236-s1`, 2026-10-11, etapa 0)

Tarefa de literatura (OP-887), nao experimento: ler o corpo congelado de tres artigos da Math. Comp. e registrar,
por fonte, (a) se publica h(25) e com que valor, (b) o ano, (c) a precedencia frente a Ziller 2019 (arXiv:1903.11973v2,
extrato de T-226). O mesmo ator monta e executa; nao julga a entrega. Edicao autorizada: somente
`research/tarefas/T-236/outbox/`. Obrigatorias: `resultado.md` e `como-regenerar.md`. Opcionais: `codigo/*.js`
(verificador de trechos), `tabelas/*.txt|csv`, `propostas.md` (via `node research/ferramentas/propor.js`).

### 2. CRITERIO DE MORTE (pre-registrado no front matter de tarefa.md)

A tarefa falha se nenhuma das tres fontes puder ser lida no corpo por rota legitima. Estado de execucao:
`passou` se as tres (ou alguma, declarando as demais como vao) foram lidas no corpo; `falhou` se nenhuma.
Isto mede a OBTENCAO; o valor de h(25) nao entra no criterio.
Medido na montagem: as tres foram lidas no corpo (tabela de tentativas, linhas 12, 14 e 16).

### 3. AS FONTES E A PROFUNDIDADE DE LEITURA

Fontes em `research/tarefas/T-236/fontes-externas/` (pasta da tarefa; nada na raiz). Licenca: a Math. Comp. nao concede
redistribuicao aqui; cada extrato congela BLOCOS verbatim do `pdftotext -layout` (numero de linha a esquerda) e uma
VARREDURA de presenca sobre o texto integral feita na montagem (motor RegExp do Node, denominador = linhas do integral,
controle positivo). Script `fontes-externas/extrato236.js`. PDFs e textos integrais ficam fora, com sha256 no front matter.
Escrita (AGENTS.md 2.11): todo trecho citado leva `[LIDO — <extrato>, linha n]`; AUSENCIA ("a fonte X nao publica h(25)")
so pela secao 5 do extrato, como afirmacao sobre a varredura das N linhas do integral.

- Hagedorn, Math. Comp. 78 (2009) 1073-1087 (publicado em 2008-11-20): `HAG-2009-mcom-78-266-extrato.md`. Copia
  da pagina do autor via Internet Archive; ams.org direto 403. A Tabela 1 traz a linha de n = 25.
- Hajdu-Saradha, Math. Comp. 81 (2012) 2461-2471: `HSA-2012-mcom-81-280-extrato.md` (versao PUBLICADA, nao o
  preprint de T-226). Costello-Watts, Math. Comp. 84 (2015) 1389-1399: `COW-2015-mcom-84-293-extrato.md` (versao
  PUBLICADA, nao o arXiv de T-226). Ambas via Internet Archive do PDF do ams.org.
- Ziller 2019 e Ziller-Morack 2017: extratos de T-226 (`ZIL-1903-11973v2-extrato.md`, `ZIM-1611-03310v2-extrato.md`),
  congelados aqui por sha256, para a comparacao de precedencia. Leitura de T-226, nao refeita.
- `tentativas.md`: tabela de tentativas (URL, status HTTP, data, rota), incluindo as que falharam.

### 4. O QUE O EXECUTOR DEVE ENTREGAR

Tabela por fonte: lida no corpo? (com [LIDO — ...]); publica h(25)? (valor e linha); ano; relacao de precedencia com
Ziller 2019 (a data do arXiv:1903.11973v2 esta no extrato de T-226; o ano de cada Math. Comp. esta no cabecalho dos
extratos). Conferir cada trecho citado verbatim contra o extrato por script na outbox (sem `grep -i -F`), com controle
negativo (trecho inventado que o verificador tem de reprovar). Tentar refutar fora do instrumento: confira que o 258 da
Tabela 1 de Hagedorn esta na linha de n = 25 lendo o bloco de linhas, e nao so pela regex; e que a linha h(n+1) da
Tabela 3/4 (n = 24) concorda. Rigor pretendido: R1. Fechar com a pergunta de transferencia (papel secao 8).

### 5. PROIBICOES

Sem rede. Nao promover nem retratar claim; qualquer anotacao so como proposta em `outbox/propostas.md`. Nao escrever em
`fontes-legadas/`, nem em `fontes-externas/`, nem em T-226. Nao usar `grep -i -F`. Autoria de toda hipotese: Guilherme Farias Lima.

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
| HAG-2009-mcom-78-266-extrato | research/tarefas/T-236/fontes-externas/HAG-2009-mcom-78-266-extrato.md | ef0d8aff1f5091637e181bda08aa6e1e39c4623ad6589d5023d3a87292af6cf9 | Hagedorn 2009 (Math. Comp. 78): Tabela 1 h(n), n <= 49; extrato verbatim + varredura do integral |  |
| HSA-2012-mcom-81-280-extrato | research/tarefas/T-236/fontes-externas/HSA-2012-mcom-81-280-extrato.md | 7892f5a7efb31ba9f1d2880debb9f363a6db3854f70f3e2f2f0debfa1e94fcf2 | Hajdu-Saradha publicado (Math. Comp. 81): Teorema 1.2 e uso de Hagedorn; extrato + varredura |  |
| COW-2015-mcom-84-293-extrato | research/tarefas/T-236/fontes-externas/COW-2015-mcom-84-293-extrato.md | 45db13bd1c943e837f457da8ab5c0ef3e7bec388b4945de1f46ec566c56273f9 | Costello-Watts publicado (Math. Comp. 84): uso dos valores de Hagedorn; extrato + varredura |  |
| T-236.fontes-externas.tentativas | research/tarefas/T-236/fontes-externas/tentativas.md | 592ab402d4a13a0e0c04a617ed7ff7f4b3a34dc6af468b59820ec949d3c849a2 | tabela de tentativas de obtencao (URL, status HTTP, data, rota) |  |
| T-236.fontes-externas.extrato236 | research/tarefas/T-236/fontes-externas/extrato236.js | ee72ceaebc3418aeb9c1e420e4b3d7f548d44db1dd960d35f34f1de9d4c795b9 | gerador dos tres extratos (regra mecanica de blocos e varredura) |  |
| T-236.montagem.portao-precedencia | research/tarefas/T-236/montagem/portao-precedencia.md | 0d300b8b737f50624ddf83445f20c83e1640919f7fb80ff10f8fdb28c691537e | saida integral do portao de precedencia da montagem |  |
| ZIL-1903-11973v2-extrato | research/tarefas/T-226/fontes-externas/ZIL-1903-11973v2-extrato.md | 5898a5a9cbcb0451caaeabdcad2aad70caa7134d10ce980ff40e52defece9b9d | Ziller 2019 (arXiv:1903.11973v2), extrato congelado de T-226, para a precedencia |  |
| ZIM-1611-03310v2-extrato | research/tarefas/T-226/fontes-externas/ZIM-1611-03310v2-extrato.md | 57042a3468468bdffbd65310858351345773d679e133c293600b03f8f01891be | Ziller-Morack 2017, extrato de T-226 (Tabela 1 h(n), n <= 54), corrobora |  |
| T-226.resultado | research/tarefas/T-226/outbox/resultado.md | 03d3fe4468bfaa42d2748d7e880994c70310f1e1db191078d6e47ed7c1df8dd2 | resultado de T-226 (concluida): h(25) = 258 em Ziller 2019; vao de Hagedorn |  |

## Exclusoes

| caminho | motivo |
|---|---|
| PDFs e textos integrais (pdftotext) de Hagedorn, Hajdu-Saradha publicado, Costello-Watts publicado e do manuscrito de Costello-Watts do repositorio da UCD | licenca nao concede redistribuicao; sha256 de PDF e de texto no front matter de cada extrato (e na linha 17 de tentativas.md para o manuscrito); ficam no scratchpad da sessao, fora do repositorio |
| ams.org e hagedorn.pages.tcnj.edu direto (PDF e paginas) | HTTP 403 a curl (desafio de bot, nao contornado); a leitura veio das copias do Internet Archive, ver tentativas.md |
| manuscrito de Costello-Watts (UCD) | lido para cotejo (tentativas.md linha 17) mas nao incorporado: a versao publicada (cabecalho Math. Comp. 84) e a fonte lida |
| research/tarefas/T-226/ (demais arquivos: outbox/codigo, tabelas, bundle, extratos de Hajdu-Saradha preprint e Costello-Watts arXiv) | classe em bloco: T-236 le as versoes publicadas; os preprints ja estao resumidos em T-226.resultado |
| research/tarefas/T-225/ | origem remota do vao, ja condensada em T-226.resultado |
| research/tarefas/T-237, T-238 e demais tarefas vivas | tarefas de outros atores em paralelo, sem relacao com h(k) |
| research/oportunidades/OP-887-*.md | o texto de OP-887 esta transcrito em tarefa.md (Objetivo e Instrucoes) |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
