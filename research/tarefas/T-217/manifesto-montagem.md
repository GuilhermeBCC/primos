---
id: montagem:T-217:8eed514d-b1ee-4a27-9422-e5b27f56173c
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-04
atualizado_em: 2026-10-04
autoria: Guilherme Farias Lima
gerado_por: zelador
tarefa_id: T-217
papel: zelador
tarefa_sha256: 881ec37afce9a15da5c1e1a65a6f6b4b2fa4b143f0fe16e52c16f151c40b86e6
tarefa_contrato_sha256: 21af3da6218593ba61c622ecffff25bf9051a9dba515cbd25dd194995216664e
outbox: [resultado.md, tabelas/instalacao-diff.txt]
outbox_opcional: []
---

# Plano automático de contexto — T-217

## Instrucoes

Tarefa de CONSERTO DE NORMA DE NIVEL 2 (DEC-010; esquema de T-176: nivel 2 e o resto de research/governanca/, papeis e protocolos inclusive), papel zelador, no molde de T-209 (que editou research/governanca/DESPERTAR.md, nivel 2). Quorum: o do fluxo normal, tres atores distintos (este executor, revisor-critico, revisor-integrador), AGENTS.md secao 2.5 condicao 4. N3 nao se aplica se o diff ficar na lista autorizada. Origem: research/oportunidades/OP-818-nenhum-papel-autoriza-por-escrito-encerrar-oportunidade-acei.md (defeito, promovida da zeladoria research/zeladoria/Z-091-research-governanca-papeis-curador-md-proibe-o-curador-de-co.md). Triada e aceita por planejador-g1 em 2026-10-04; respostas as seis perguntas na secao Decisao da OP.

DEFEITO, conferido pelo planejador em 2026-10-04: `grep -n -i "encerr" research/governanca/papeis/*.md research/governanca/PAPEIS.md research/governanca/protocolos/oportunidades.md` so acha `oportunidades.js encerrar` em research/governanca/papeis/revisor-integrador.md linhas 89-91, no contexto da oportunidade de ORIGEM da tarefa que ele conclui; as demais ocorrencias sao encerramento de lab. research/governanca/papeis/curador.md linha 75 proibe o curador de concluir. research/governanca/protocolos/oportunidades.md secao 5 lista os estados `aberta -> aceita -> em_tarefa -> encerrada`, `em_tarefa -> sem_desfecho`, `aberta -> recusada`: nao ha aresta `aceita -> encerrada`, e encerrada 'exige apontar o que a resolveu' sem dizer quem. A ferramenta nao confere papel nem artefato: lendo `sed -n 378,412p research/ferramentas/oportunidades.js`, encerrarOportunidade aceita qualquer estado e qualquer --artefato com 3 ou mais caracteres.

MENOR CONSERTO NOMEADO PELO PLANEJADOR (o planejador nao decide a norma; voce escreve, o critico refuta, o integrador confere): estender o ato que o revisor-integrador ja tem (revisor-integrador.md linhas 87-91) a oportunidade `aceita` que nao e origem de tarefa, e acrescentar a aresta `aceita -> encerrada` em oportunidades.md secao 5 nomeando esse papel. Razoes, por leitura dos papeis: (a) planejador.md secao 1 diz que o planejador 'nao tem acesso ao resultado da pesquisa e nao deve pedir', e encerrar exige ler o artefato resolvedor contra o criterio da OP, entao dar o ato ao planejador (saida 1 de Z-091, que e a pratica de 106 encerramentos medida em OP-818) contradiz a postura do proprio papel; (b) curador.md linha 75 proibe concluir e o papel tem um ato so (comentario Z-044 em research/ferramentas/retrospectiva.js, citado em Z-091), entao a saida 3 reescreve a postura do papel; (c) conferir artefato contra criterio e o eixo de conformidade do integrador, que ja le outbox e oportunidade no mesmo passo. Voce pode escolher outra das tres saidas de Z-091 SE escrever, no resultado, a leitura que derruba (a), (b) ou (c); escolher sem isso e defeito da entrega.

AS TRES PROVAS que o texto novo tem de exigir de quem encerra fora da origem, para nao abrir rota de fechar OP sem artefato: (i) o artefato e caminho, evento ou commit que existe no repositorio no instante do ato, nao texto livre; (ii) o --motivo nomeia o comando que reconfere, no ato, o criterio de aceitacao ou de morte da propria OP, e a saida dele (AGENTS.md secao 2.10), em vez de copiar conferencia de outro ator (Z-091 traz conferencias do curador: servem de roteiro, nao de prova); (iii) quem encerra nao e quem produziu o artefato resolvedor. Diga tambem o que o texto NAO autoriza: encerrar oportunidade cuja tarefa derivada esteja em curso, e encerrar quando o criterio da OP so foi satisfeito por leitura e nao por comando.

AUTORIZACAO DE ESCRITA (e o objeto da tarefa). Somente: (a) o arquivo de papel da saida escolhida em research/governanca/papeis/; (b) research/governanca/protocolos/oportunidades.md, secao 5; (c) research/governanca/PAPEIS.md, so a secao do papel escolhido, se ela listar atos; (d) os .log.md companheiros, com motivo real. A linha generica do bundle que proibe escrever fora da outbox nao se aplica a esses caminhos nesta tarefa. Nenhum outro arquivo vivo.

PROCEDIMENTO. (0) Rode o grep do criterio (1) e guarde a saida; rode catraca e preflight. (1) Escreva o texto. (2) PROVA DE APLICACAO, na outbox: uma tabela com OP-276, OP-281, OP-313, OP-371, OP-810 e OP-817 (estado de cada por `grep -m1 '^estado:'` no dia), e para cada uma: qual papel o texto novo designa, que artefato o ato teria de apontar (Z-091 sugere um para cada; reconfira que existe, por `ls`/`git cat-file -e`), e o comando que reconferiria o criterio. Isso e leitura do texto aplicada ao caso, NAO execucao do ato. (3) OP-408 fica fora da tabela de (2): Z-091 registra que o rotulo certo dela (encerrada x recusada x outro, sem aresta `aceita -> recusada`) e outra decisao de norma; declare no resultado que o texto novo nao resolve isso e registre oportunidade se nao houver uma. (4) Catraca e preflight de novo.

SAIDAS na outbox: resultado.md com o diff de cada arquivo tocado (sha256 antes e depois), a saida de (0) e (4), a tabela de (2), a escolha entre as tres saidas com a leitura que a sustenta, o que NAO foi medido; outbox/tabelas/instalacao-diff.txt.

NAO FACA. Nao encerre nenhuma oportunidade nesta tarefa, nem as seis da tabela: o ato vale depois de o texto passar por critico e integrador, e encerrar agora seria executar norma que ninguem julgou. Nao altere research/ferramentas/oportunidades.js (exigir papel ou artefato existente em codigo e nivel 1 e outra tarefa: registre oportunidade se julgar que vale). Nao crie aresta `aceita -> recusada` nem resolva OP-408. Nao toque AGENTS.md, escalada-ao-dono.md nem DEC-*. Nao mexa em T-066, T-082 ou nas oportunidades citadas. Nao promova, nao classifique, nao escreva em fontes-legadas/. Nao execute git que altere arvore ou historico.

Criterio de aceitacao: o grep de (0) confirma a lacuna; depois da edicao, `grep -n -i encerr` acha o ato atribuido a exatamente um papel para oportunidade `aceita` fora da origem, com as tres provas (i)-(iii) escritas; oportunidades.md secao 5 tem a aresta `aceita -> encerrada` e nomeia o papel; a tabela de (2) designa exatamente um papel e um artefato existente para cada uma das seis; catraca e preflight PASSOU; o diff so toca a lista autorizada.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Notas da montagem (agente-3, 2026-10-05, etapa 0; fatos com o comando):
- `grep -n -i "encerr" research/governanca/papeis/*.md research/governanca/PAPEIS.md research/governanca/protocolos/oportunidades.md` (exit 0): as unicas mencoes a encerrar oportunidade sao revisor-integrador.md:89 e :91, no contexto da oportunidade de ORIGEM da tarefa que o integrador conclui; oportunidades.md:95 lista os estados sem aresta `aceita -> encerrada`, e :102 diz que encerrada exige apontar o que a resolveu, sem dizer quem; demais ocorrencias sao encerramento de lab. Nenhum texto vigente atribui o encerramento de `aceita` fora da origem: o criterio de morte (1) nao dispara.
- `node research/ferramentas/catraca-normativa.js` exit 0: "28 ancoras de nivel 3 intactas em 6 arquivos". `npm run research:preflight` exit 0: "PASSOU: 7091 documentos, 7091 IDs".
- `grep -m1 '^estado:'` nas oportunidades: OP-276, OP-281, OP-313, OP-371, OP-408, OP-810, OP-817 = aceita; OP-818 = em_tarefa; Z-091 = promovida.
- Arquivos autorizados (tarefa.md, Instrucoes) acrescentados a mao nesta tabela: OP-818, Z-091 e as sete oportunidades; o plano automatico nao as alcanca por Wikilink.
- Nesta tarefa a linha generica "Nao leia o repositorio nem escreva fora da outbox" NAO vale para os arquivos da lista autorizada em tarefa.md, nem para a leitura de `ls`/`git cat-file -e` exigida pela prova de aplicacao (2).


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
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | perfil normativo e papel |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | 265e38393141d655696948c7f588351d8ed949ec2264cc2cb435709d174916a6 | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | f19be1a434f4bf73d34425a8f345bb429136c6e26601085ebae932a6c5b0a6a2 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 5d9c215a03ffd5fb18944d9743c24905dcd76799ada11ccef698906bd5cf9da1 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 90b8b161c1b53345d47e09c45d79c740bb27d1109b608f82081c40a4c3f8e203 | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| OP-818 | research/oportunidades/OP-818-nenhum-papel-autoriza-por-escrito-encerrar-oportunidade-acei.md | 4d5419d10bf5d6d261419f86a7a413a9c8683d8c5b840bb5449a71d68602e2d8 | origem da tarefa (OP-818, Z-091 e oportunidades da prova de aplicacao) |  |
| Z-091 | research/zeladoria/Z-091-research-governanca-papeis-curador-md-proibe-o-curador-de-co.md | 784024cf9cc50ff42faffd1fe984ddf9eea4ffdee8aeef4d90dd0dad0f7299c6 | origem da tarefa (OP-818, Z-091 e oportunidades da prova de aplicacao) |  |
| OP-276 | research/oportunidades/OP-276-o-criterio-de-morte-de-t-082-e-satisfazivel-sem-medir-o-que-.md | 204577f19f1b78132e3b9490bd6c1a442a3c5bfd02b1eddb915f8cdc31f348c5 | origem da tarefa (OP-818, Z-091 e oportunidades da prova de aplicacao) |  |
| OP-281 | research/oportunidades/OP-281-a-particao-a-i-b-i-que-t-082-manda-usar-nao-esta-definida-em.md | 3f686da4c0f47b91f4ddd6def5d81e0d6fd961f11198464cb59b0ee66daa9362 | origem da tarefa (OP-818, Z-091 e oportunidades da prova de aplicacao) |  |
| OP-313 | research/oportunidades/OP-313-o-6-8-de-t-066-nao-sobrevive-as-exclusoes-a-e-c-da-propria-e.md | 1f868b218aeb5158b8f040229772d0e3f3373c3f5150e9055ea6c01fcf1b6aa3 | origem da tarefa (OP-818, Z-091 e oportunidades da prova de aplicacao) |  |
| OP-371 | research/oportunidades/OP-371-o-disparo-vivo-de-gargalo-espera-recente-e-um-lote-de-destra.md | 4e417448f1aae5b3111bfd306ea8101ea077c80618c401d54e961e1070396b6d | origem da tarefa (OP-818, Z-091 e oportunidades da prova de aplicacao) |  |
| OP-408 | research/oportunidades/OP-408-a-guarda-de-sha256-do-bundle-congela-o-fonte-compartilhado-i.md | 3e73b9127b1011089c1f7059ccc51f2db178cf02c437e95dccce453430ce9038 | origem da tarefa (OP-818, Z-091 e oportunidades da prova de aplicacao) |  |
| OP-810 | research/oportunidades/OP-810-fato-para-o-criterio-de-morte-de-op-408-remontado-o-bundle-d.md | 280e816432568bc5600db1a128804489ef4b3745b06e4d46ffa15aa40470f3e5 | origem da tarefa (OP-818, Z-091 e oportunidades da prova de aplicacao) |  |
| OP-817 | research/oportunidades/OP-817-op-276-e-op-281-seguem-aceita-com-a-decisao-bloqueada-por-au.md | 61b0b70dca6a8035ccec9ebdab2b47fb3998bb9c2e5d4eeaf516dbbab3e2edb6 | origem da tarefa (OP-818, Z-091 e oportunidades da prova de aplicacao) |  |

## Exclusoes

| caminho | motivo |
|---|---|

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
