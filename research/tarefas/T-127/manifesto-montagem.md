---
id: montagem:T-127:304673c5-db75-4791-8de1-278167754461
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-01
atualizado_em: 2026-09-01
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-127
papel: agente-cientifico
tarefa_sha256: 0e3951d8fc429e32c4bcb4e3460e6e1ba0d2ae31eb6843540a4693836942a6cc
tarefa_contrato_sha256: 661ca5a0feb4314100255a10c353276fb7839129ccf4f6eef022f9abd1dc35bc
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-127

## Instrucoes

ORIGEM: ordem do dono em 2026-08-31 ("completar os dossies"). Medido nesta data: o `REGISTRY`
tem 80 claims e `research/evidencias/brain/` tem 70 dossies de claim (mais 13 de retratacao).
A diferenca sao 10, e esta tarefa cobre 8 deles.

OS DOIS QUE FICAM DE FORA, e por que: `C-012` e `C-013` estao sob CONTRADICAO VIVA do proprio
`REGISTRY` — a prosa da fronteira F-02 diz "Claims retratados: C-012, C-013" e a tabela diz
`retracted` e `partial`. Esta registrado em `OP-020` desde 2026-08-12 e o criterio de morte de
la e explicito: escolher entre as duas afirmacoes e revisao cientifica do dono, nao conserto de
registro. Preparar dossie para eles agora transcreveria uma das duas versoes e daria a
aparencia de que a escolha foi feita. NAO os prepare.

FERRAMENTA, um ato so por claim:
`node research/ferramentas/migrar.js prepare-claim --claim C-0XX --tipo-enunciado <t> --rigor <R> --originalidade <o> --modos <m1,m2>`.
Ela le o `REGISTRY`, escreve o dossie em `research/evidencias/brain/C-0XX/evidencia.md`, grava
os tres digests legados e ACRESCENTA a linha em `research/migracao/propriedade.md`. Conferido
em 2026-08-31: a ferramenta funciona (`compare-claim --claim C-097` devolve `ok: true`).

COMO DERIVAR A CLASSIFICACAO, e o limite dela: o vocabulario esta em
`research/taxonomia/enunciados.md` e `research/taxonomia/estados.md`. Derive do que a celula do
`REGISTRY` declara e do artefato que ela cita — nao do que voce acha que o claim deveria ser.
Dois avisos medidos: (1) `C-112` nasceu em 2026-08-21 da divisao de `C-097` e e `no_go`
(barreira espectral para SRGs cospectrais de mesmos parametros), com `depende_de C-097` — o
escopo correto esta na celula, ja corrigido, e e mais estreito que o enunciado antigo;
(2) `C-020` teve a celula `Evidencia` reescrita em 2026-08-21 e o achado 3 de `RC-C-020`
continua de pe: o verbo "governa" afirma causalidade que evidencia de correlacao nao autoriza —
isso limita `estado_epistemico`, e esta escrito na propria celula.

HARNESS, e o limite dele NESTA tarefa: `research/ferramentas/harness/motor.py` confere claim
dando o estado da arte como `corpus` e o claim como `destino`, e `no_verified_path` e candidato
a retratacao. Isso vale, e NAO e desta tarefa: preparar e TRANSCREVER o legado verbatim, e um
veredito do harness nao pode mudar o que se transcreve — mudaria, e ai a fase `preparada`
deixaria de ser verbatim. Se voce rodar por conta propria e der `no_verified_path` em algum dos
8, registre como oportunidade e seja explicito que e relativo ao corpus declarado; a decisao de
retratar e de outro papel, na fase `migrada`.

ENTRADAS POR CAMINHO: `fontes-legadas/brain/REGISTRY.md` (as 8 linhas);
`research/schemas/evidencia.schema.md`; `research/taxonomia/enunciados.md`;
`research/taxonomia/estados.md`; os pareceres `research/revisoes/RC-C-020-*.md` e
`RC-C-043-*.md`, que estao `resolvida` e cujas notas de encerramento dizem o que ficou de pe.

O QUE NAO FAZER: nao preparar `C-012` nem `C-013`; nao mudar fase para `migrada`; nao completar
as 7 secoes (isto e preparacao, e a fase `preparada` e transcricao — completar e o objeto da
tarefa piloto de `C-074`); nao escrever em `fontes-legadas/`; nao promover nem retratar nada.

CRITERIO DE ACEITACAO: a entrega lista, claim a claim, a classificacao escolhida e de ONDE ela
foi derivada; traz a saida de `compare-claim` para cada um dos preparados; nomeia as pendencias
que sobraram; e fecha com `validar.js` passando.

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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | a29dadf6408b456db895fa289c860dbb88066f60ae88150a8cc4929e96d024dd | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 3aa7ad8aa3ffea22c53efd0cf20823835e6cef833c2e917e42243a2f2647fc5c | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 3abc383ec02d8201157e52cc4290eb240873f9525a944e3b219d9f76eca8a1d7 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | b688137baad8a4b9521353845070149b6cc1137e5425b75cc25a58924a2f0e76 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | b05a40715a870ab759a85ba8079c4ab80660a45a37aa1b3c77be18a9c2002bd5 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| RC-C-020 | research/revisoes/RC-C-020-evidencia-declarada-e-uma-frase-nao-um-artefato.md | 2290545f40180e4617a5dc7b362fca54ba60d96435b64f6f0e37caba2a7dc1ce | parecer nomeado em ENTRADAS POR CAMINHO da tarefa; resolvida, e o achado 3 sobre o verbo governa limita o estado_epistemico de C-020 |  |
| RC-C-043 | research/revisoes/RC-C-043-o-numero-nao-se-sustenta-mas-a-auditoria-que-o-contesta-tamb.md | 29ad90ca389134abaad2faef4c94bca73f3b8af14e05918ebf6f01a7e7febc4e | parecer nomeado em ENTRADAS POR CAMINHO da tarefa; fixa o rigor R2 de C-043 e o achado 3 que segue aberto |  |
| PRP-PROPOSTAS-ARQUIVADAS-P-012-KUMMER-CARRIES-FATORACAO-BIPARTIDA-PROPOSTA | fontes-legadas/brain/propostas_arquivadas/P-012_kummer_carries_fatoracao_bipartida/PROPOSTA.md | 3c27edfa8cd1d5ed4cb628a2b12d5ce7a27aee0e461b3e533927dbe93434e13b | auditoria P-012, citada pelas celulas de C-092, C-093 e C-094 do REGISTRY como base dos vereditos de rigor e atribuicao |  |
| ENT-T-009 | research/entregas/T-009-c-020.md | 9f6f82441e6fbdb18fce6d903e2a9f6515fc40cd97e6d3bfeb5819d20315b017 | entrega citada pela celula de C-020 como quem localizou o artefato; sustenta a parte da classificacao que a celula atribui a localizacao |  |
| ENT-T-011 | research/entregas/T-011-c-097.md | ed09421a28a532c5081fc8f336537c337fe78efc86b2ea2ec775ee50d3cfa2f3 | entrega citada pela celula de C-112 como quem mediu o escopo corrigido na divisao de C-097; sem ela o escopo mais estreito fica so em prosa |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/revisoes/RC-C-020-evidencia-declarada-e-uma-frase-nao-um-artefato.log.md | historico de arquivo do parecer; a decisao que ele registra ja esta no .md incorporado, e o log nao acrescenta medicao |
| research/revisoes/RC-C-043-o-numero-nao-se-sustenta-mas-a-auditoria-que-o-contesta-tamb.log.md | historico de arquivo do parecer; mesma razao da linha acima |
| research/revisoes/ | serie RC-*: 254 arquivos .md em disco, dos quais 8 no padrao RC-C-NNN e 127 no padrao .log.md. A montagem incorpora 2 (RC-C-020 e RC-C-043) por serem os unicos nomeados em ENTRADAS POR CAMINHO; nenhum dos outros 8 claims desta tarefa aparece no nome de outro parecer |
| research/evidencias/brain/ | 83 diretorios de dossie em disco no instante da montagem. Nenhum e incorporado: os 8 claims desta tarefa nao tem dossie ali (conferido claim a claim em 2026-09-01, os 8 ausentes, e tambem C-012 e C-013), e os dossies que existem cobrem entidades em fase preparada cuja autoridade e fontes-legadas/ — incorporar a projecao research/ seria dual-write |
| research/ferramentas/migrar.js | ferramenta do fluxo, executada como comando pelo executor, nao fonte cientifica. Congela-la arrastaria o fecho estatico dela (registry-parser, metadata, propriedade, legado, historico, revisao-critica, validar) sem ganho para a transcricao; o criterio de morte (a) pede registrar o motivo do abort, que sai da mensagem de erro |
| research/ferramentas/harness/motor.py | o proprio tarefa.md declara que o veredito do harness NAO e desta tarefa, porque preparar e transcrever verbatim. Limite tecnico adicional medido nesta montagem: motor.py nao tem bloco research-meta com id, entao nao passa pela porta documental de montar-contexto.js e nao pode ser congelado por ela |
| research/ferramentas/harness/PROVENIENCIA.md | proveniencia do motor excluido na linha acima; sem o motor no bundle ela nao tem objeto |
| research/ferramentas/harness/versoes/ | copias congeladas do motor externo; mesma razao |
| research/schemas/execucao.schema.md | schema da entrada do harness, excluido junto com o harness |
| fontes-legadas/brain/propostas_arquivadas/ | 8 diretorios de proposta em disco. So P-012 e incorporado, por ser o unico citado pelas celulas dos 8 claims desta tarefa; os outros 7 nao aparecem em nenhuma das 8 linhas do REGISTRY |
| research/linhagens/ | 15 subpastas de projecao research/ das entidades legadas, entre elas src/SRC-BRAIN-REGISTRY-036C032F.md, src/SRC-BRAIN-STATE.md, src/SRC-BRAIN-RETRACTIONS.md e prp/PRP-propostas-arquivadas-p-012-kummer-carries-fatoracao-bipartida-proposta.md. Nenhuma entra: as quatro entidades correspondentes estao em fase preparada ou validada em propriedade.md, onde a autoridade e fontes-legadas/, e o bundle ja congela os quatro originais de la. Incorporar os dois lados seria dual-write |
| research/entregas/ | 2 entregas incorporadas (T-009-c-020.md e T-011-c-097.md), por serem as unicas citadas pelas celulas dos 8 claims. As demais entregas da pasta, e os arquivos .log.md das duas incorporadas, ficam de fora: nomeiam outras tarefas e outros claims, e o .log.md e historico de arquivo sem medicao propria |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp (citado por C-020) | artefato citado pela celula e ausente do disco: fontes-legadas/ preservou as origens declaradas em propriedade.md, que sao documentos, e codigo nunca esteve declarado. Conferido por find em 2026-09-01: zero ocorrencias sob fontes-legadas/ |
| brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md (citado por C-020) | mesma causa; zero ocorrencias sob fontes-legadas/ em 2026-09-01 |
| auditoria_r_crivo.cpp (citado por C-043) | mesma causa; zero ocorrencias sob fontes-legadas/ em 2026-09-01 |
| docs/CONJECTURA_REPULSAO_FORMAL.md (citado por C-083) | mesma causa; zero ocorrencias sob fontes-legadas/ em 2026-09-01 |
| 08_super_chebyshev_bounds.py (citado por C-092) | mesma causa; zero ocorrencias sob fontes-legadas/ em 2026-09-01 |
| 16_kummer_cumulative_valuation.py (citado por C-093) | mesma causa; zero ocorrencias sob fontes-legadas/ em 2026-09-01 |
| 19_squarefree_binomial_density.py (citado por C-094) | mesma causa; zero ocorrencias sob fontes-legadas/ em 2026-09-01 |
| TEOREMA_COMPLETUDE.md secao 8 (citado por C-112) | mesma causa; zero ocorrencias sob fontes-legadas/ em 2026-09-01 |
| C-044: celula sem caminho de artefato | a celula de C-044 nao cita caminho nenhum, so 'Framework completo' e a retratacao parcial R-12; R-12 esta em RETRACTIONS.md, que o bundle congela |
