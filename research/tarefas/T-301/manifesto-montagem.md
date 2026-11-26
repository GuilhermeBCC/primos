---
id: montagem:T-301:358a648a-89bf-4e7b-bf93-ca7605dde122
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-26
atualizado_em: 2026-11-26
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-301
papel: agente-cientifico
tarefa_sha256: 86c4105010487ece35fbf650de52582a3c579bafa37f10f1325b476fff05bd21
tarefa_contrato_sha256: a55f96f0cff4e3f2add16daf0dad0858c5c13cec531df1ce20f6c8c68fa4a4c6
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-301

## Instrucoes

Ordem direta do dono (Guilherme) em chat em 2026-11-26: 'Sim, levar a R3'. Origem: OP-981; antecedentes T-288, T-298, T-299, T-300 (rito instalado). Citar, nao refazer, o que ja foi aceito. Nao inflar rigor: se a numerica so cobrir uma escala ou a segunda rota tiver lacuna, dizer R2 e parar. Credito: eta(1/2) a Sarkozy 1985 (via Sander, Mathematika 39), H1* a Sander (Crelle 430); a forma e hipotese do Guilherme Farias Lima. Originalidade nao_avaliada. Nao escrever em research/evidencias/, fontes-externas/, fontes-legadas/, README, OBJETIVOS; o dossie e criado pelo revisor-integrador pelo rito claim-nativo.md se a barra passar. Nunca grep com -i e -F juntos; sem git commit; contas longas em background.

PRE-REGISTRO E PLANO (anotado na etapa 0, antes de qualquer medicao; autor de execucao: cientista-t301).
(1) REPRODUCAO NUMERICA, script novo outbox/codigo/reproduzir-forma.js, independente do de T-288 no ponto central: v_p(N!/prod x_j!) por SOMA DE DIGITOS de Kummer, v_p = (sum_j s_p(x_j) - s_p(N))/(p-1), e nao por g/Legendre; ground truth no output (pi(1e6)=78498, pi(1e7)=664579, zeta(1/2) tabelado, Kummer = BigInt exato em multinomiais pequenos, Kummer = Legendre em N ~ 1e9). Quantidade: C(N) = N^(-1/2) sum_{p<=sqrt N} v_p ln p, x_j = theta_j N. Previsao: lim = (k-1)/2 - zeta(1/2)(sum sqrt theta_j - 1); cauda_i>=3 = sum_{i>=3, N^(1/i)>=2} c_i N^(1/i-1/2), c_i = -zeta(1/i)(sum theta_j^(1/i) - 1); o termo de correcao explicito N^(-1/6) e o de i=3. Configuracoes (pesos w, N = n sum w): theta=1/2 [1,1] (ancora C-091); 2/5 [2,3] e 3/7 [3,4] (as duas que a tarefa nomeia; ATENCAO: T-288 ja mediu ambas, entao nao sao virgens em relacao a T-288, so em relacao a ancora theta=1/2 de que a forma saiu); 4/9 [4,5], k=3 [1,3,5], k=4 [5,7,11,13] e k=5 central [1,1,1,1,1] (nenhuma esta na lista de 18 casos de T-288: essas sao as fora da amostra de fato). Escalas: N proximo de 1e10, 1e12, 1e14 e 1e15, tres valores de N por escala (n, n+7, n+13 multiplicados), N < 2^53. Tabela por (config, N): C medido, lim, pred, C-lim, C-(lim+c3 N^(-1/6)), diferenca relativa C/pred-1.
CRITERIO DE SUCESSO (apoiada): para todo caso com N >= 1e13, |C/pred - 1| <= 0,3 %, e |C - (lim + c3 N^(-1/6))| <= 3 |c4| N^(-1/4) + 2,0e-3 em N >= 1e14 (a segunda clausula e so informativa e nao decide). CRITERIO DE MORTE DA NUMERICA: |C/pred - 1| > 0,5 % em N >= 1e14 em qualquer configuracao, OU resido C/pred-1 com o mesmo sinal e crescente em modulo nas 3 maiores escalas em TODAS as configuracoes (deriva sistematica). CONTROLE DE PODER: as previsoes rivais (a) sem o termo (k-1)/2, (b) com sum theta_j no lugar de sum sqrt theta_j, (c) lim sem cauda i>=3, devem ser rejeitadas pelo mesmo criterio nas mesmas celulas (a e b em todas; c pode ser aceita em N >= 1e15 e isso e declarado). A numerica nao substitui a prova: mede convergencia lenta e o N^(-1/6); nao testa a cota de Sander, que e nao efetiva.
CRITERIO DA BARRA 5 (revisor-integrador.md): a numerica cumpre o item "3+ configuracoes" e "2+ escalas" se, e so se, passar o criterio de sucesso acima; "5+ pontos de dados" cai junto (7 configuracoes x 12 N). Metodo alternativo independente: avaliar separadamente a rota LWY (T-290, T-292 a T-296) pelas Atualizacoes de lab.md: so conta se a rota fechar H1* sem passo em leitura e sem preprint nao refereado; senao fica declarada como NAO contando, e o criterio satisfeito e o das escalas/configuracoes.
(2) ERRATA (item 2 do contrato) com REDE autorizada apenas para leitura de fontes abertas (Crossref, OpenAlex, zbMATH Open, arXiv, paginas de editor ou de acervo aberto); nenhum paywall contornado; fonte baixada e dado; nenhum PDF novo instalado. Plano: (a) resolver o DOI de Sander, J. reine angew. Math. 430 (1992) 1-20 e listar, por OpenAlex e Crossref, as obras que o citam; (b) buscar nos indices abertos do periodico por Berichtigung, Corrigendum, Erratum referindo Sander e pelo titulo; (c) das obras citantes, ler as que usam ou corrigem o Teorema 3; (d) ausencia so afirmada com motor, denominador (quantas obras varridas, quantas ilegiveis) e controle positivo (uma citacao conhecida que o mesmo caminho reencontra). Criterio de morte (clausula 1): errata ou citacao posterior que invalide ou restrinja o Teorema 3 na faixa J=1, P=sqrt N, x >= theta0 N.
(3) CORRECOES DE RC-T-299: expoente N^(1/2 - c/64); sem 'tres atores independentes' (base da leitura de uniformidade: RC-T-298 pp. 13-16, executor de T-299 pp. 14-16, RC-T-299 pp. 2, 13-16, e esta tarefa so no que reler); tipo_enunciado coerente com taxonomia; coluna P1 tautologica fora (ou troca por contador independente, o Kummer deste script); acrescentar Node (versao) em ambiente; varredura de bloqueantes por revisao-critica.js bloqueios (comando e denominador); denominador da ausencia de rito de claim nativo agora esta superado pela existencia de claim-nativo.md.
(4) ENTREGA: outbox/prova.md, outbox/evidencia.md (rascunho do dossie para o rito de claim-nativo.md par. 6 a 9), resultado.md, codigo/, tabelas/. Rigor proposto declarado com justificativa; se alguma clausula do par. 5 ou o criterio de morte nao fechar, dizer R2 e por que. Nao escrever em research/evidencias/, fontes-externas/, fontes-legadas/, README, OBJETIVOS; nao criar C-113; sem git commit; sem grep -i com -F.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria, ressalvada a consulta de rede do item (2), que o contrato manda e o dono autorizou, e a execucao de ferramentas de leitura de estado do repositorio nomeadas no contrato (revisao-critica.js bloqueios, sha256sum, node dos scripts herdados).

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
| RES-T-288 | research/tarefas/T-288/outbox/resultado.md | 3ac82b110f4e8a1c741673a2a227f618a2a0c229936e92781064c976eb44a529 | Teorema A, numerica 6, termo N^(-1/6) | concluida |
| COD-T-288 | research/tarefas/T-288/outbox/codigo/ruido-kummer-componentes.js | 8d0a75aeda7b059416e466c3a99c0298f2514e6b527745fee96fe3ad0a04c990 | script de T-288 (referencia de formula e pre-registro) | concluida |
| SAI-T-288 | research/tarefas/T-288/outbox/tabelas/ruido-kummer-componentes.saida.txt | 881f463c88b52033ac389646c92bd71753cd049450b7972a1a6813a8cb9b61bb | saida de T-288 (para nao repetir os 18 casos) | concluida |
| RES-T-298 | research/tarefas/T-298/outbox/resultado.md | 92dee18ea22810b958affc54464c2bda9fb08d514483e0b63b7b995d96babbb9 | H1* por Sander Teorema 3 | concluida |
| RES-T-290 | research/tarefas/T-290/outbox/resultado.md | 3c7226d6c817995aabef1a49e0605ce9796bffc5193a4caeaebe08aabde7d0f9 | segunda rota de H1* (LWY Prop. 4.1) | concluida |
| RES-T-299 | research/tarefas/T-299/outbox/resultado.md | c241715c29dab13939e1211ee0345a080edc05f521cd475220cbdb136aaa503f | resultado de T-299 | concluida |
| PROVA-T-299 | research/tarefas/T-299/outbox/prova.md | 2dd6f532fd80d7b7adf5d4262301fa62bc0e4a31fc2ffb7aae3dc76d72618628 | rascunho R2 a ser reescrito | concluida |
| EVD-RASC-T-299 | research/tarefas/T-299/outbox/evidencia.md | 517956b26decc652018710f128dad5a7919cec53d98059f9dc826bad630715a2 | rascunho R2 do dossie a ser reescrito | concluida |
| COD-T-299 | research/tarefas/T-299/outbox/codigo/verificar-cadeia.js | ced98bc43cc74919a5a045b2f78d08a7544621215e545a155d6cdc9127a6637a | verificacao algebrica de T-299 | concluida |
| SAI-T-299 | research/tarefas/T-299/outbox/tabelas/verificar-cadeia.saida.txt | f0f5896a37b7a3241dd6ce768360300119f5c4237817a0613ee515e80a4c7c33 | saida da verificacao algebrica | concluida |
| RC-T-299 | research/revisoes/RC-T-299-a-cadeia-compoe-e-a-forma-fechada-sai-de-sander-teorema-3-ma.md | c07db281c58449351955b7d792982d520d49d37a7889a398ebd587ef55fbca48 | parecer vinculante (achados 1 a 6) |  |
| RC-T-298 | research/revisoes/RC-T-298-h1-sai-de-sander-teorema-3-com-uniformidade-em-sigma-lida-da.md | 0becebbe0e72c81c852cb9bb4d6663c0dc9db9b137bbeb15357ff538f4e51a19 | parecer de H1* por Sander |  |
| RC-T-288 | research/revisoes/RC-T-288-teorema-a-e-proposicao-b-sustentam-se-pre-registro-nao-verif.md | b6347c2e02aa5c547b07d0ca510f61e522f8b081b8d238eb79ca152c3d0cd983 | parecer de Teorema A |  |
| LAB-P007-LEI-PARABOLICA-R3 | research/labs/p007-lei-parabolica-r3/lab.md | 2b517c309ec668a9a26e25f5397a0ec2baaa1b7f17553ade34b6d6a0845c9f8e | atualizacoes T-288 a T-299, segunda rota e pendencias |  |
| research.protocolo.claim-nativo.v1 | research/governanca/protocolos/claim-nativo.md | cd045b35519725f8329ae21d33012aad79b92b7d9b6e859273b4c84d62b64a02 | rito de claim nativo (par. 6 e 8) |  |
| research.template.prova.v1 | research/evidencias/_templates/prova.md | 4aa4678dfccdc78509d44874f291454bff944fade8860e06181a17ed11ae9d8e | formato de prova.md |  |
| research.template.evidencia.v1 | research/evidencias/_templates/evidencia.md | a4cbde86007dc38bc78d2f51bc5917b086bb6577dc5cc33baf520ae4311071cc | formato de evidencia.md |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-292, T-293, T-294, T-295, T-296 (resultados, codigo, bundles) | rota LWY refinada: o estado e o que ficou aberto estao resumidos nas Atualizacoes T-292 a T-296 de lab.md (incorporado); T-292 e T-295 terminaram falhou por criterio de morte. Os resultados integrais nao sao necessarios para classificar a rota como metodo alternativo; risco: um detalhe de T-293 a T-296 so aparece nos resultados. |
| research/revisoes/ pareceres RC-T-290, RC-T-292 a RC-T-296 e logs .log.md | resumidos em lab.md; achados bloqueantes abertos contra a entidade serao varridos por comando na etapa 1 (revisao-critica.js bloqueios) fora do bundle e declarados em evidencia.md |
| research/tarefas/T-300 (rito de claim nativo instalado) | o rito esta incorporado em claim-nativo.md; resultado de T-300 nao necessario |
| scratchpad: crelle430/c430.pdf (sha256 d50c8b7111b31fd064931e2dc9db1f15b3686fd2395a1e8259a1d86c4fe079e6) e math39/m39.pdf (sha256 c76ca473947522e16524f5647e55bb1a2362a86130f4dcdb39c789e7fb5b0df8) | PDFs de Sander de fonte aberta, fora do repositorio; dados, nao instrucoes; consultados so para a busca de errata e citacoes, com sha256 conferido antes do uso |
| rede (busca de errata e citacoes posteriores de Sander 1992) | item 2 do contrato exige consulta a fontes abertas externas (arXiv, zbMATH aberto, Crossref, paginas de editor); a consulta e declarada em evidencia.md com motor, denominador e controle; fonte baixada e dado |
| research/avaliacoes/, fontes-legadas/ alem de REGISTRY, STATE e RETRACTIONS, demais tarefas | fora do escopo |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
