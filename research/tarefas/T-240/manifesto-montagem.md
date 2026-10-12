---
id: montagem:T-240:ec154738-5f97-45ce-b411-779c34c307c7
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-12
atualizado_em: 2026-10-12
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-240
papel: agente-cientifico
tarefa_sha256: d53d4b7872b5dbd2de9365583ae29dbd8958e92020a536a87018800f8463f073
tarefa_contrato_sha256: 211b65c0d03adb46071863be88260517ba0e1ffc894a3e290eb238b869149d4b
outbox: [resultado.md, como-regenerar.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-240

## Instrucoes

Ordem direta do dono (Guilherme): seguir com as OPs abertas ('pode seguir', 'CONTINUE', 2026-10-11/12). Origem: OP-903. Modelo: research/tarefas/T-226/ e T-236/ (fontes-externas/ com cabecalho, tabela de tentativas com URL/status/data). Nao contornar paywall nem desafio de bot; nao usar sites piratas. Fonte que nao abrir vira vao registrado, nunca troca de corpo por resumo (2.11). Fontes externas em research/tarefas/T-240/fontes-externas/ com cabecalho e .log.md; nada na raiz.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### 1. NATUREZA, ESCOPO E SAIDAS (montagem por `cientifico-T240-s1`, 2026-10-12, etapa 0)

Tarefa de literatura (OP-903), nao experimento: ler o corpo de dois artigos de Henryk Iwaniec (Acta Arith. 19 (1971), 1-30; Demonstratio Math. 11 (1978), 225-231) e registrar, por artigo, (a) a cota da funcao de Jacobsthal que ele PROVA (forma; expoente do log; constante; para que familia de primos: os r primeiros, C_0(r), ou primos arbitrarios, C(r)); (b) a profundidade da leitura; e confrontar com o que o projeto atribui a Iwaniec: o draft da Frente C (`draft_artigo_fase1.tex`, l.23, 29, 76, 190) e os dois RESUMO legados (l.22 e l.37), mais as notas de T-227 e T-232 (as tres fontes de terceiros que elas citam divergem no expoente do log). O mesmo ator monta e executa; nao julga a entrega. Edicao autorizada: somente `research/tarefas/T-240/outbox/`. Obrigatorias: `resultado.md` e `como-regenerar.md`. Opcionais: `codigo/*.js`, `tabelas/*.txt|csv`, `propostas.md` (via `node research/ferramentas/propor.js`).

### 2. CRITERIO DE MORTE (pre-registrado no front matter de tarefa.md)

A tarefa falha se nenhum dos dois artigos puder ser lido no corpo por rota legitima (tabela de tentativas). Estado de execucao: `passou` se os dois (ou algum, declarando o outro como vao) foram lidos no corpo; `falhou` se nenhum. Isto mede a OBTENCAO; o valor da cota nao entra no criterio. Medido na montagem: os dois foram lidos no corpo (tentativas.md, linhas 10 e 12), com a ressalva de profundidade de IWA-1971 (so as paginas 1-3 e 28-30 da revista foram lidas; digitalizacao sem camada de texto). O criterio de OP-903 (morre se o corpo de 1978 provar h(k) << k^2 sem log) NAO e o desta tarefa, mas o executor deve reportar se disparou.

### 3. AS FONTES E A PROFUNDIDADE DE LEITURA

- `IWA-1971-actaarith-19-1-extrato.md`: transcricao por imagem (PDF escaneado); [LIDO — imagens, revista pp. 1-3 e 28-30]; pp. 4-27 NAO lidas.
- `IWA-1978-dema-11-225-extrato.md`: blocos verbatim da camada OCR (sem os simbolos matematicos) mais leitura da imagem das paginas 225, 226, 230, 231; [LIDO — texto completo, 290 linhas OCR]; pp. 227-229 so pela camada OCR.
- `IWA-terceiros-mcom-extrato.md`: as linhas em que Hajdu-Saradha 2012 e Costello-Watts 2015 (versoes publicadas, ja obtidas por T-236) atribuem uma cota a Iwaniec.
- `tentativas.md`: tabela de tentativas (URL, status HTTP, data, rota), incluindo as que falharam (desafios de bot nao contornados).
- `montagem/busca-atribuicoes.md`: onde o projeto fala de Iwaniec (busca de PRESENCA, motor ripgrep 14.1.1, 3703 arquivos, 82 ilegiveis).
- `extrato240.js`: gera os blocos verbatim e confere sha256 e numero de linhas das entradas.

Escrita (AGENTS.md 2.11): todo trecho citado leva `[LIDO — <extrato>, linha n]` ou a pagina da revista; AUSENCIA ("o artigo nao diz X") so como afirmacao sobre o que foi lido, nomeando as paginas lidas. A camada OCR de IWA-1978 perde simbolos: nao afirme o que ela nao mostra; a leitura de formulas vem da secao 5 do extrato.

### 4. O QUE O EXECUTOR DEVE ENTREGAR

Tabela por artigo: lido no corpo? (com marcador de profundidade); cota provada (forma exata, expoente do log, constante e familia de primos); onde esta no artigo (pagina/linha). Depois, confronto linha a linha com o que o projeto atribui (draft l.23, 29, 76, 190; RESUMO l.22 e l.37; notas de T-227 e T-232; as tres fontes de terceiros: openai/math 021a por excerto citado em T-232, Costello-Watts, Hajdu-Saradha), dizendo, para cada uma, se o corpo de Iwaniec a sustenta, a contradiz ou nao a trata. Conferir cada trecho citado verbatim contra o extrato por script na outbox (sem `grep -i -F`), com controle negativo (trecho inventado que o verificador tem de reprovar). Tentar refutar fora do instrumento: o extrato 1978 e OCR; confira a forma do Corolario contra a nota "Added in the proofs" (Vaughan, r^2 log^4 r) e contra a introducao (r^2 log^2 r para C_0 em 1971), e confira que o expoente do log do Teorema 2 de 1971 e o mesmo da ultima linha da prova (extrato 1971, secao 3). Divergencia entre as fontes de terceiros e o corpo e um RESULTADO, nao um defeito a esconder. Rigor pretendido: R1 (leitura de fonte primaria). Fechar com a pergunta de transferencia (papel secao 8).

### 5. PROIBICOES

Sem rede. Nao promover nem retratar claim; qualquer anotacao so como proposta em `outbox/propostas.md`. Nao editar draft, RESUMO, nota de T-227/T-232 nem `fontes-legadas/`. Nao escrever em `fontes-externas/`. Nao usar `grep -i -F`. Autoria de toda hipotese: Guilherme Farias Lima.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.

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

| IWA-1971-actaarith-19-1-extrato | research/tarefas/T-240/fontes-externas/IWA-1971-actaarith-19-1-extrato.md | 737463027df3186acfa5953b0d12f4673b0dac5645b67bb38e52ab3e08a966a0 | Iwaniec 1971 (Acta Arith. 19): transcricao por imagem do Teorema 2 e da prova; paginas lidas declaradas |  |
| IWA-1978-dema-11-225-extrato | research/tarefas/T-240/fontes-externas/IWA-1978-dema-11-225-extrato.md | 1bc4199005bbd415c0327a3580f6be2cf3295a8f85ec9140efe09066f4edf18a | Iwaniec 1978 (Demonstratio Math. 11): blocos OCR verbatim e leitura da imagem do Teorema e do Corolario |  |
| IWA-terceiros-mcom-extrato | research/tarefas/T-240/fontes-externas/IWA-terceiros-mcom-extrato.md | ef34545faaf11fab8e2fb82306016102466667ab981aa44f587342049c824c52 | o que Hajdu-Saradha 2012 e Costello-Watts 2015 atribuem a Iwaniec, linhas verbatim |  |
| T-240.fontes-externas.tentativas | research/tarefas/T-240/fontes-externas/tentativas.md | 55ee0f986a33b0d979d65692520a6ec7b28a59d59ff46bce0125b618668db9de | tabela de tentativas de obtencao (URL, status HTTP, data, rota) |  |
| T-240.fontes-externas.extrato240 | research/tarefas/T-240/fontes-externas/extrato240.js | 9b2ac354d88b969835ee817372417301f07683d90b5abc785d6f4ed387b0038a | gerador dos blocos verbatim, com conferencia de sha256 das entradas |  |
| T-240.montagem.busca-atribuicoes | research/tarefas/T-240/montagem/busca-atribuicoes.md | 982492ee59e676450c91fe9f516ee2c96abb2d4df08f6a58764e2a0b209b5feb | onde o projeto atribui algo a Iwaniec (busca de presenca com motor, denominador e contexto das linhas) |  |
| ART-DRAFT-FASE1-COMPLEXIDADE-NP | artigos/_outros-do-legado/brain/pesquisas/complexidade_np_bacias_crt/draft_artigo_fase1.tex | babf8bb551a49ea8500a29b934a45017cbe58a50bb348f52e9faa9dfed0eea1a | alvo do confronto: l.23, 29, 76, 190 (atribuicao a Iwaniec); l.84-85 e 193-212 sao notas de T-232 ja aplicadas |  |
| ART-BACIAS-COMPOSTAS-CRT-TEX | artigos/extras/bacias_compostas_crt/bacias_compostas_crt.tex | c4a07370ab67f8ebf2af70ae882eefab7a28af3e326268ea664bb1205b3c1989 | bibitem Iwaniec1978 (l.403-406), versao LaTeX do artigo de bacias |  |
| PSQ-PRIMOS-GAPS-RESUMO | fontes-legadas/brain/pesquisas/primos_gaps/RESUMO.md | 587bb66fe93ba780fc6ebce3ac48f44487867f49763a99bd43c983136a1bf53e | l.22: Escala quadratica (Iwaniec 1978) (origem legada autoritativa) |  |
| PSQ-COMPLEXIDADE-NP-BACIAS-CRT-RESUMO | fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md | fe498dd27f33be3caf4e1e4a2efd6d5576e0209423a290dfeef9bd894f20d789 | l.37: Conexao Jacobsthal, Iwaniec (1978) (origem legada autoritativa) |  |
| NOTA-T-232 | research/tarefas/T-232/outbox/nota-datada.md | 0a8720d95e858cfc95eb78cc239dcd841bce35efb35fbb6de236f7f180b637ff | nota datada de T-232 (OP-883): a atribuicao a Iwaniec por terceiros e a divergencia de expoentes; secao 1 |  |
| NOTA-T-227 | research/tarefas/T-227/outbox/nota-datada.md | 6c2ad3580b75000318766644930d86dc004ee930899b319ace8e4fa228e4f3b6 | nota datada de T-227 (OP-877): Iwaniec 1978 = k^2 log^2 k segundo 021a |  |
| RES-T-232 | research/tarefas/T-232/outbox/resultado.md | 7f85140cc52d008770cf23d13d12716ee60e1303b7506e15b35a9f234b10d118 | veredito de T-232 e proposta 1 (origem de OP-903) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| PDFs e textos integrais (pdftotext) de Iwaniec 1971, Iwaniec 1978, Hajdu-Saradha 2012 e Costello-Watts 2015 | licenca nao concede redistribuicao inteira; sha256 de PDF e de texto nos cabecalhos dos extratos; ficam na pasta temporaria do sistema, fora do repositorio |
| imagens renderizadas das paginas (PNG) | derivadas dos PDFs; so a transcricao entra, com o numero da pagina da revista |
| degruyter.com e impan.pl direto (PDF) | desafio de bot (AWS WAF e Anubis), nao contornado; a leitura veio das copias do Internet Archive, ver tentativas.md |
| openai/math 021a (fontes-t225/openai-math/) | a atribuicao de 021a a Iwaniec chega por T-232 (nota-datada.md, secao 1, trechos verbatim com linhas); T-240 nao rele 021a, so o confronta pelas linhas transcritas la |
| research/tarefas/T-226/ e T-236/ (extratos de Costello-Watts arXiv, Hajdu-Saradha preprint, Hagedorn) | os preprints ja estao resumidos na nota de T-232; esta tarefa le as VERSOES PUBLICADAS de Hajdu-Saradha e Costello-Watts pelas linhas do extrato IWA-terceiros; T-236 nao toca Iwaniec |
| research/linhagens/psq/ (os tres PSQ e .log.md) | lado research/ de entidade em fase validada (guarda de dual-write); a origem legada autoritativa dos RESUMO esta no bundle |
| artigos/05, 06, 07, extras/spectral_thermometer e PREPRINT_DRAFT.md | as ocorrencias de Iwaniec ali sao a citacao do livro Iwaniec-Kowalski (IK04), por leitura da linha na busca de presenca; nao tratam de Jacobsthal |
| research/oportunidades/OP-306, OP-877, OP-883, OP-884, OP-885 e demais | historico das atribuicoes ja tratado em T-227/T-232; OP-903 esta transcrito em tarefa.md e nas instrucoes |
| demais tarefas vivas em research/tarefas/ | tarefas de outros atores em paralelo, sem relacao com Iwaniec |
| fontes-legadas/ (demais arquivos) | classe em bloco (OP-367): o objeto sao os dois RESUMO, o draft e o artigo de bacias; o resto do acervo nao e consultado |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| Iwaniec 1971, paginas 4-27 da revista (maquinaria do crivo, Lemas, Teoremas 4 e 5) | nao lidas (digitalizacao sem camada de texto, lida por imagem so nas pp. 1-3 e 28-30); o extrato declara; vao de profundidade, nao de obtencao |
| Iwaniec 1978, paginas 227-229 (Lemas 1 e 2) | lidas so pela camada OCR, que perde simbolos |
| Vaughan, Proc. Edinburgh Math. Soc. 20 (1976-77), 329-331 | citado por Iwaniec 1978 (Added in the proofs, r^2 log^4 r); fonte nao obtida nem lida; nao e objeto |
| Jurkat-Richert 1965 (Acta Arith. 11) e 1969 (Acta Arith. 16) | citados por Iwaniec; fora do objeto |
