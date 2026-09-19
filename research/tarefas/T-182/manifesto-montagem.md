---
id: montagem:T-182:b62e6fc0-3849-4880-abfe-6cf483eabd82
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-19
atualizado_em: 2026-09-19
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-182
papel: agente-cientifico
tarefa_sha256: 5f09b03a3d5010cfcdb10dc8340fbf1b223008dfb5a891b596a31c9ba7e2cbf6
tarefa_contrato_sha256: 5bac1d1aa3fce21a9d748edf89a9d259a034b2bf24b72b0800d2f7457618738c
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-182

## Instrucoes

Proposta pelo executor de T-175, confirmada por agente-2. Motivo declarado: T-175 rebaixou o dossie de C-020 para apoiado_parcialmente porque a unica evidencia e uma saida nunca reexecutada, com o fonte fora do repositorio desde o commit 329f324e (2026-08-26), e essa saida da dois pares de K_crit na mesma escala (research/tarefas/T-175/outbox/resultado.md, secao 5, anomalia 1; as tabelas sao identicas nas copias de brain/ e labs/, entao nao e defeito de copia). Sem reexecutar, ninguem separa definicao diferente de erro, e nenhuma rota sobe o rigor de C-020. Onde o fonte entra no repositorio (fontes-legadas/ tem protocolo proprio) e decisao de quem admitir. CRITERIO DE MORTE: a tarefa falha se a saida reexecutada nao reproduzir o excesso de divisibilidade da Fase 2 (1.40 e 0.60, cada um dentro de mais ou menos 0.02, para os mesmos q ate 199) ou se nenhum dos dois pares de K_crit da saida de 15/mai sair do programa; nos dois casos a saida de maio nao e saida deste programa, e o dossie de C-020 perde a unica evidencia que cita NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Nota da montagem (agente-3, etapa 0; nao altera objetivo nem criterio de morte pre-registrados acima): tres oportunidades abertas nomeiam esta tarefa e estao no bundle (OP-719, OP-720, OP-724, com os tres pareceres RC-T-175, -r2 e -r3 de onde saem). Elas dizem que o criterio de morte, como escrito, testa proveniencia da saida de 15/mai e nao a correcao do programa sobre y^2 = x^3 + 7. Portanto: (1) reporte o criterio de morte exatamente como pre-registrado, sem reescreve-lo; (2) reporte a parte, com o comando que a produziu, cada uma destas medicoes que o bundle permite, e diga o que ficou sem medir: a reexecucao do fonte como esta contra a saida de maio celula a celula; a leitura da linha 82 do fonte contra o que OP-724 afirma; a comparacao com a contagem exata de #E(F_p) que RC-T-175-r2 documenta; e K_crit em mais de uma escala de B se o fonte permitir trocar B por parametro. Tente refutar cada afirmacao dos pareceres em vez de concorda-las: elas sao de revisor, nao de fonte. Se a linha 82 for corrigida para uma medicao, a versao corrigida vai para a outbox como copia com outro nome; o fonte original nao se altera nem se escreve em fontes-legadas/.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| PSQ-RESULTADOS-NP-CM-TRANSITION-2026-05-15 | fontes-legadas/brain/pesquisas/primos_curva_eliptica/resultados/resultados_np_cm_transition_2026-05-15.md | 39a031f72f649c7a8d992218ab21f67f3b10d08b077c78e4b2bb58a78f553390 | fonte cientifica autoritativa |  |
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
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | 31ed901cd96c32a21cb92f489dfd16d9630b558d8f106f21696f9458adeef876 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | f19be1a434f4bf73d34425a8f345bb429136c6e26601085ebae932a6c5b0a6a2 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 5d9c215a03ffd5fb18944d9743c24905dcd76799ada11ccef698906bd5cf9da1 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| np_cm_transition.cpp (fonte, via T-144) | research/tarefas/T-144/outbox/codigo/np_cm_transition.cpp | 4b31ed530ad638c9f44a8ff67a5b4a9a21da529d0dbd6fb5fc37ccec6dfe1400 | fonte C++ a compilar e reexecutar: copia recuperada do git por T-144 (tarefa concluida, artefato imutavel); sha256 igual ao de `git show 5138c47a:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` (linha manual) |  |
| resultados-np-cm-transition-labs | fontes-legadas/labs/curvas_elipticas_schoof/resultados/resultados_np_cm_transition_2026-05-15.md | e8a5dc0dbd87ec597da53fb1a909ac214229e3f7e95a67f21e77e9c4b10c4f4c | segunda copia legada da saida de 15/mai (a de brain/ ja entra pela entidade PSQ); os digests diferem, o executor confere se o conteudo difere (linha manual) |  |
| RC-T-175 | research/revisoes/RC-T-175-a-transicao-sat-unsat-que-o-dossie-lista-como-apoiada-tem-ex.md | 7921de00441ea95fe443fc839ed2bc714ba386a8dff84f8b763b7525a1e911a8 | parecer que originou T-182: achado 1 e explicacao rival de OP-719 (linha manual) |  |
| RC-T-175-r2 | research/revisoes/RC-T-175-r2-a-reentrega-aplica-os-quatro-achados-de-rc-t-175-mas-a-saida.md | 01ea0180b268d69e183cd7353d3ffb0ef9eb1e3652a1e65481b45dc5d763ae7c | parecer com o script de #E(F_p) exato e a tabela de OP-720 (linha manual) |  |
| RC-T-175-r3 | research/revisoes/RC-T-175-r3-a-segunda-reentrega-aplica-rc-t-175-r2-e-a-classificacao-sob.md | f2d73f6fb488b6070fea452ef0a67325236f3d2d3e4a87c8030838526a32f5d4 | parecer com a leitura do fonte de 5138c47a e a porta fiel de OP-724 (linha manual) |  |
| T-175-resultado | research/tarefas/T-175/outbox/resultado.md | da394709a6edea153a555e7174b3c93ff14a5d7c9b4595eee945946ba26df781 | entrega de T-175 (concluida), secao 5 anomalia 1: origem do pedido de T-182 (linha manual) |  |
| OP-719 | research/oportunidades/OP-719-t-182-o-criterio-de-morte-testa-se-np-cm-transition-cpp-repr.md | 38891d7e111b65a60ac1b713000b6593d4818f2c16a84c21b8a27d087409751b | oportunidade que nomeia T-182: K_crit em varias escalas de B (linha manual) |  |
| OP-720 | research/oportunidades/OP-720-t-182-e-f-p-exato-de-y-2-x-3-7-nos-mesmos-664579-primos-nao-.md | dcab9372b047898e9bea3b2b3509fdce804782359f2537bc0b45e8e970c5103d | oportunidade que nomeia T-182: contagem exata de #E(F_p) (linha manual) |  |
| OP-724 | research/oportunidades/OP-724-t-182-np-cm-transition-cpp-nunca-testa-o-traco-2s-t-linha-82.md | f75886eba144fd0d2aa5b79919ab471c2c76d680f3b92593a487a2f6a8b1b91f | oportunidade que nomeia T-182: linha 82 do fonte (linha manual) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/revisoes/RC-T-175-*.log.md (3 arquivos) | historico append-only dos tres pareceres; registra criacao e extensao, sem conteudo cientifico alem dos proprios pareceres, que entram |
| research/oportunidades/OP-719-*.log.md, OP-720-*.log.md, OP-724-*.log.md | historico append-only das tres oportunidades; idem |
| research/tarefas/T-144/outbox/codigo/* exceto np_cm_transition.cpp (28 arquivos) e T-144/outbox/resultado.md | outros artefatos recuperados por T-144; nao pertencem ao programa nem a saida em teste. A pergunta 10 do revisor-critico pode perguntar se resultado.md de T-144 (decisao de recuperar do git) mudaria a conclusao |
| OP-007, OP-018, OP-627, OP-636, OP-661, OP-678, OP-718, OP-723 | oportunidades sobre C-020 e sobre o eixo rigor x estado citadas pelas tres oportunidades incluidas; tratam de estado e validador, nao do que o programa mede (afirmacao de OP-719/OP-720/OP-724, nao verificada pela montagem: os corpos nao foram lidos) |
| research/revisoes/RC-C-020*, research/entregas/T-009-c-020.md e demais tarefas sobre C-020 | historico do dossie de C-020 citado pela linha do REGISTRY; a montagem escolheu incluir so o que nomeia T-182 e o programa. Escolha declarada, nao prova de irrelevancia |
| series RC-T-175-* alem de r3 e outras revisoes de C-020 | nao existem rN posteriores a r3 no disco no instante da montagem (ls research/revisoes | grep T-175) |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
