---
id: montagem:T-281:3f0c9a82-bb1d-4a30-b5e4-6f3f3b63654d
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-31
atualizado_em: 2026-10-31
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-281
papel: agente-cientifico
tarefa_sha256: be349a6d13e343ecac6b59d08c626621254f02d970428479a7a2a422746afdbd
tarefa_contrato_sha256: 5c28c90ab15c7bfe518b4357cee11fa09e1abf5ff00e17746bb63877397808c2
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-281

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-964-pareceresem-varre-research-inteira-a-cada-chamada-t-279.md (OP-964). Por que vale: `medir_t279.js` chamou `pareceresEm` uma vez por tarefa citada e a execucao levou cerca de 3 min de parede (relato do executor em RES-T-279 §6; o critico reproduziu cerca de 3 min em RC-T-279). Custo por chamada isolada nao foi medido (propostas.md #2). Ao nao fazer, toda medicao futura sobre pareceres paga a varredura inteira. Custo estimado pela oportunidade: Pequeno: indice em memoria por processo em `varrerPareceres`; exige parecer do critico por tocar ferramenta do fluxo. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Falha se, medido isoladamente, o tempo por chamada de `pareceresEm` for menor que 100 ms ou o indice nao reduzir o tempo total de `medir_t279.js` em pelo menos metade; limiares propostos.  REFORMULADO pelo planejador em 2026-10-31 (texto original acima, verbatim; o limiar de 100 ms e o de "metade" foram mantidos). PRE-REGISTRO: os limiares abaixo sao congelados com sha256 antes de o executor tocar `research/ferramentas/revisao-critica.js`, e nao sao ajustados depois. Escopo: mudanca de ferramenta com saida identica; a tarefa NAO muda assinatura exportada, nem o valor devolvido por `pareceresEm`, `pareceresDe`, `bloqueios`, e fica confinada a `research/ferramentas/revisao-critica.js` e a um teste novo (se tocar `tarefas.js`, preserva as duas linhas ancoradas por `catraca-normativa.js`). Medida: tempo de parede em ms, em um snapshot declarado (copia por `git archive` de um commit, a mesma para antes e depois), versao antiga e versao nova executadas intercaladas, 5 repeticoes cada, mediana; a maquina nao e quiescente (ha agendas autonomas na mesma maquina), por isso so vale a razao antes/depois dentro da mesma sessao, e nunca um tempo absoluto de outra sessao. Carga: K = 20 chamadas consecutivas de `pareceresEm` com alvos distintos no mesmo processo. A tarefa FALHA (resultado valido) se qualquer uma ocorrer: (1) uma chamada isolada em processo novo (mediana de 5) levar menos de 100 ms na versao antiga, caso em que nao ha custo a reduzir; (2) a saida da versao nova nao for byte a byte igual a da antiga (`JSON.stringify` do retorno, para os 20 alvos e para os cenarios do teste novo) em QUALQUER caso; (3) a mediana do tempo total das K = 20 chamadas na versao nova nao for pelo menos 50% menor que na antiga (razao nova/antiga acima de 0,50); (4) a chamada isolada em processo novo (mediana de 5) ficar mais de 10% mais lenta que na antiga; (5) o teste novo de regressao nao falhar contra uma variante deliberadamente defeituosa com indice sem invalidacao (parecer criado, alterado ou removido depois da primeira varredura no mesmo processo), que o executor constroi e declara; (6) `npm test` ou `npm run research:preflight` ficarem piores que antes da mudanca, medidos no mesmo commit base. Medicao antes/depois com comando e saida no resultado. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

EXIGENCIAS DO PLANEJADOR (planejador-OP962-964-s1, 2026-10-31; acrescentadas a mao porque `planejar.js` repassa so a primeira linha de cada secao da OP). (E1) E mudanca de ferramenta em `research/ferramentas/revisao-critica.js`. Conferido por `node -e` que o arquivo NAO esta em `ARQUIVOS_N3` nem em `ARQUIVOS_ANCORADOS` de `research/ferramentas/catraca-normativa.js` (nivel 3 nao se aplica; rito normal de tres atores). `tarefas.js` e `validar.js` SAO ancorados: se a mudanca os tocar, preserva as linhas ancoradas, e `node --test research/testes/catraca-normativa.test.js` roda antes e depois. Prefira nao tocar nenhum dos dois. (E2) O comportamento fica identico: mesma assinatura exportada, mesmo valor devolvido por `pareceresEm`, `pareceresDe` e `bloqueios`, em qualquer ordem de chamadas. Um indice em memoria exige invalidacao: parecer criado, alterado ou removido depois da primeira varredura, no mesmo processo, tem de aparecer na chamada seguinte (`research/testes/operacao.test.js`, perto da linha 5010, relê um parecer recem-criado). (E3) Teste novo de regressao em `research/testes/`, que cubra: saida igual a da varredura direta em cenario com varios pareceres e faixa `T-008..T-015`; parecer criado e alterado entre duas chamadas; e que FALHE contra a variante defeituosa (indice sem invalidacao), que o executor constroi e declara no resultado. (E4) Medicao antes/depois com comando e saida no resultado: snapshot por `git archive` de um commit declarado, copia identica para as duas versoes, versao antiga guardada por `git show <commit>:research/ferramentas/revisao-critica.js` com sha256, execucoes intercaladas, 5 repeticoes, mediana, K = 20 chamadas consecutivas e chamada isolada em processo novo; ratio dentro da mesma sessao, nunca tempo absoluto de outra. Declare o motor (Node, versao) e o numero de arquivos do snapshot. (E5) Criterio de morte pre-registrado: os seis bracos (100 ms, saida byte a byte, razao 0,50, chamada isolada nao mais de 10% pior, teste que detecta a variante, `npm test` e preflight nao pioram) vao para um arquivo de pre-registro com sha256 gravado ANTES de qualquer edicao em `revisao-critica.js`. (E6) Nao fazer: nao reescrever `despertar.js` nem o mapa de Z-042, nao mudar o criterio de selecao de parecer, nao mexer em `research/revisoes/`, nao apagar a varredura direta (continua como caminho de referencia do teste). Declarar o que nao mediu.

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
| research.ferramentas.revisao-critica | research/ferramentas/revisao-critica.js | 37e8be1dd6eb89f63edaf84d9c9093d11444979220e8511776d022c6a44f28f5 | alvo da mudanca: varrerPareceres/pareceresEm/pareceresDe/bloqueios |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | listMarkdownFiles e parseMarkdownFile, usados por varrerPareceres |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | 265e38393141d655696948c7f588351d8ed949ec2264cc2cb435709d174916a6 | E1: confirma que revisao-critica.js nao e ancorado nem N3 |  |
| research.ferramentas.oportunidades | research/ferramentas/oportunidades.js | a5e79c0a2104570559b67460ecc096db18affca1fa35237b44d918cff48ce2a6 | consumidor de pareceresEm (linha 357-359) |  |
| research.ferramentas.historico | research/ferramentas/historico.js | c0d8247080b40c056f1da45aa438c18425ff14e16d4d72a02fd137cd93d94742 | dependencia de revisao-critica.js (appendHistory) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/evidencia.js | dependencia estatica de oportunidades.js/catraca-normativa.js; nao lida na etapa 1: a mudanca nao a toca |
| research/ferramentas/papeis.js | dependencia estatica de oportunidades.js/catraca-normativa.js; nao lida na etapa 1: a mudanca nao a toca |
| research/ferramentas/zeladoria.js | dependencia estatica de oportunidades.js/catraca-normativa.js; nao lida na etapa 1: a mudanca nao a toca |
| test/run.js | runner de npm test (6,7 kB), sem cabecalho de entidade; o teste novo se registra nele; lido do disco por nao ter id de propriedade |
| research/ferramentas/despertar.js | consumidor de pareceresEm (linhas 25, 752, 1391); 120 kB; nao sera editado (E6 proibe reescrever); chamadas conferidas por grep na etapa 0 |
| research/ferramentas/tarefas.js | consumidor de pareceresEm (linhas 1463-1464); 112 kB; ancorado por catraca-normativa.js; nao sera editado |
| research/testes/operacao.test.js | 421 kB; contem o teste existente que relê parecer recem-criado (perto da linha 5010) e usa pareceresEm; roda inteiro via npm test; o teste novo e arquivo separado |
| research/testes/*.test.js (demais) | nao relacionados a pareceresEm; npm test os executa |
| research/revisoes/** | E6: nao mexer em research/revisoes/; e o corpus varrido, medido no snapshot por git archive |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
