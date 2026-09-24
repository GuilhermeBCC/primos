---
id: montagem:T-194:7861a88c-ae89-41c1-a1f0-69a6da4daf4d
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-24
atualizado_em: 2026-09-24
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-194
papel: agente-cientifico
tarefa_sha256: a2d50e6ab2c0946371c3c2f008e6d56b520b4f26fff695c74e637e8096bfd7be
tarefa_contrato_sha256: 927b3c12db4d5d798fcc69fa9162256ac44ed30816f671a4731ef3f501cd928b
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-194

## Instrucoes

Origem research/oportunidades/OP-716-o-portao-codigo-sem-interface-barra-a-reentrega-de-tarefa-qu.md (defeito, achado em T-092, que esta bloqueada por ela). Triada e aceita por planejador-g1 em 2026-09-23; respostas na secao Decisao da OP. DEFEITO. A isencao de OP-571 no portao CODIGO_SEM_INTERFACE (research/ferramentas/tarefas.js, comentario perto da linha 228 e manifestoCodigoOutbox perto da linha 313) so conhece a fotografia de outbox/codigo gravada no evento de devolvida. Tarefa que volta a executando por bloqueio nao tem essa fotografia, e o portao exige interface de .js ja entregue e pinado por sha256. Caso real T-092: fracao_por_escala.js e patch_divergencia_ap.js, pinados em RES-T-092 secao 11 (ultimo evento de T-092, bloqueada, motivo). CONSERTO NOMEADO PELA OP: a fotografia de referencia passa a ser a de outbox/codigo no ULTIMO resultado_entregue da tarefa (qualquer que seja o caminho de volta), e nao so a de devolvida. Se o ultimo resultado_entregue nao gravou fotografia (evento anterior a OP-571), o executor decide entre (a) gravar a fotografia tambem no evento de resultado_entregue daqui para a frente e (b) outra fonte que nao exija ler prosa; ler sha256 de resultado.md esta fora. O QUE FAZER. (0) Passo 0: git status de tarefas.js e research/testes/operacao.test.js; base de npm test; base de node research/ferramentas/validar.js; node research/ferramentas/catraca-normativa.js conferir. Escrever o teste e roda-lo SEM a mudanca, registrando a falha. (1) Conserto e comentario citando OP-716. (2) Teste em raiz temporaria com tarefa sintetica: entrega com .js sem interface, bloqueio, volta, reentrega com o mesmo byte passa; com byte alterado, nao passa. (3) Declarar se T-092 passaria a reentregar, sem tocar T-092. QUORUM DE NIVEL 3: tarefas.js esta em ARQUIVOS_ANCORADOS de catraca-normativa.js; conferir com node research/ferramentas/catraca-normativa.js quorum --id desta tarefa. NAO FACA. Nao tocar T-092 nem sua outbox. Nao afrouxar o portao para primeira entrega. Nao editar norma, validar.js, catraca-normativa.js nem EXIGEM_ATOR. Nao usar grep -i -F junto. NAO promover claim. CRITERIO DE MORTE: a tarefa falha se (1) o teste sintetico novo, rodado no passo 0 contra tarefas.js sem a mudanca, nao reproduzir CODIGO_SEM_INTERFACE numa reentrega que volta por bloqueada com .js byte-identico ao do ultimo resultado_entregue; (2) com a mudanca, a mesma reentrega nao passar, ou um .js NOVO ou ALTERADO sem interface passar numa reentrega (a isencao nao pode cobrir byte que nao foi entregue antes), ou a primeira entrega de qualquer tarefa pular o portao; (3) npm test tiver algum fail, ou total diferente da base do passo 0 mais os testes novos; (4) validar.js acusar erro que nao esta na base do passo 0; (5) catraca-normativa.js conferir nao der PASSOU, ou mudar o texto das duas linhas ancoradas de tarefas.js (o require de ./catraca-normativa.js e a chamada exigirQuorumNivel3 em transitionTask); (6) a tarefa chegar a concluida sem 3 linhagens distintas com papel entre executor, critico e integrador Criterio de aceitacao: teste falha antes e passa depois, suite e validador sem regressao, e a entrega declara o que mediu, o que nao mediu e o limite do que afirma.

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
| OP-716 | research/oportunidades/OP-716-o-portao-codigo-sem-interface-barra-a-reentrega-de-tarefa-qu.md | 7683094a4164d5d0f8dad05666c1985dad239e3076e4c256843e5194530cade9 | oportunidade de origem |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | b53eafa24b754ca7829b8f328358e54750d0a89c7d86b814308b5f5366bdd78c | fotografia antes da mudanca |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | 265e38393141d655696948c7f588351d8ed949ec2264cc2cb435709d174916a6 | ancoras de tarefas.js e quorum de nivel 3, somente leitura |  |
| 1020bfb4-0c5e-4228-a591-54abe2d74bf2 | research/tarefas/T-092/eventos/000001-tarefa-criada.md | d8ce7176c9611f79f3d12bcd3b0c7df14e546a3e9d68766a9c98799636b3a189 | ledger de T-092, caso real, somente leitura |  |
| f77a51ea-9379-484b-af34-6e9734ffbd0d | research/tarefas/T-092/eventos/000002-tarefa-transicao.md | b79c4717f7dc0b13080e7c72adbc86759a3637a2e40f2241cf98faeb1a51ffd3 | ledger de T-092, caso real, somente leitura |  |
| c5b7cf76-f336-4909-971e-3cf1d2eb1a70 | research/tarefas/T-092/eventos/000003-tarefa-transicao.md | 55d27cc8b4b453c4797a2be8a9e6dd4ab476fb1bb12a9e61372682919c7d223f | ledger de T-092, caso real, somente leitura |  |
| c0424c46-c907-4852-abc3-2247f8b0c24a | research/tarefas/T-092/eventos/000004-tarefa-transicao.md | 88e77010c5019c8367be07bc5731b8e14c9958f47632521d383a97aa5e943d51 | ledger de T-092, caso real, somente leitura |  |
| 782b9838-2ddf-4b1d-a03b-7755e7744c81 | research/tarefas/T-092/eventos/000005-tarefa-transicao.md | e0c397daa0bc47177afa4dc7b6b027180906c2cb44e640fb7fc30e57e37208c0 | ledger de T-092, caso real, somente leitura |  |
| 161ad818-b6b4-4f88-a973-f4ab61b519a0 | research/tarefas/T-092/eventos/000006-tarefa-transicao.md | 93e8cbdef534976bdfc42605e8693f02e813f2b830de46acc56da8b3c686f5a3 | ledger de T-092, caso real, somente leitura |  |
| a7160bce-d746-4b59-9445-838554549367 | research/tarefas/T-092/eventos/000007-tarefa-transicao.md | aad61e32925889f31181be7862bd5ddfccb082ed2d7bc5f505366fdb09c170fe | ledger de T-092, caso real, somente leitura |  |
| d8aac7eb-e01d-4833-b6fd-68b4ceca25f2 | research/tarefas/T-092/eventos/000008-tarefa-transicao.md | d6181c3b57b8274f271077ba4d6428dc51872355ce6b694eb6f21734ef2b5d1b | ledger de T-092, caso real, somente leitura |  |
| 1378684a-acd2-4ca6-8c41-a842864676f6 | research/tarefas/T-092/eventos/000009-tarefa-transicao.md | 012e0c637e3f83b10d97a7314d028c1fb9999440e06671a77cd77b887c042bb1 | ledger de T-092, caso real, somente leitura |  |
| 5fe686f7-3e22-420e-9064-9eed05ef988b | research/tarefas/T-092/eventos/000010-tarefa-transicao.md | 6e3dd76dbf05ba488a8e0a5aa188059424036f718a7251746310ab1e5fe44444 | ledger de T-092, caso real, somente leitura |  |
| 11ae5c9e-41d3-431f-a382-7a93235f598a | research/tarefas/T-092/eventos/000011-tarefa-transicao.md | afe3b4c343c9ca9c83e8d943487a77d7076e29cee6596f9f57f41247a92d079d | ledger de T-092, caso real, somente leitura |  |
| b959e427-c253-42f4-a638-1836afa97a20 | research/tarefas/T-092/eventos/000012-tarefa-transicao.md | 8dcc8acfea5730001ee49be5e66610c784c4b6b299f96dae5dbbb622d7d9dcec | ledger de T-092, caso real, somente leitura |  |
| a64284ac-babd-4a77-9c66-52bd519416ec | research/tarefas/T-092/eventos/000013-tarefa-transicao.md | 48f39767651c72d57004ebf498b528ae7ab70180fa6992c0da8cbd2c227e5648 | ledger de T-092, caso real, somente leitura |  |
| 34df5426-2bd4-4077-aaa8-4d0d060c527b | research/tarefas/T-092/eventos/000014-tarefa-transicao.md | e035d4992496d980919bcc607a143c5306a5b97f25f047d202fd4b3c03efdb54 | ledger de T-092, caso real, somente leitura |  |
| a53c5279-a3a2-4b01-8eb1-6b34552206df | research/tarefas/T-092/eventos/000015-tarefa-transicao.md | 8004294ddd94eaf815397dc1c611e0607a738c88dc988c683bf8c24e4ec524bb | ledger de T-092, caso real, somente leitura |  |
| 1624254f-753b-4e66-8ce4-d7da9be43499 | research/tarefas/T-092/eventos/000016-tarefa-transicao.md | 939c728e668a275cf310f0f4c4a42ee6c21dd61e2b58580399d1f6d52d7e5316 | ledger de T-092, caso real, somente leitura |  |
| 827cd05b-b70c-43ab-99ff-a29d00e8cdbe | research/tarefas/T-092/eventos/000017-tarefa-transicao.md | a590f15479a166cfdc64c5530a6a4189eb1826076bad477c55a072d4a263f43c | ledger de T-092, caso real, somente leitura |  |
| c9e9606c-bff6-42e5-b6f2-711c38cd3b32 | research/tarefas/T-092/eventos/000018-tarefa-transicao.md | e1a3b70738ec7405c9c111d01f7fa3f6152db2c531d4b6a5683e5b35aff8808c | ledger de T-092, caso real, somente leitura |  |
| 379a7302-f824-4919-9068-9670cc75a4a6 | research/tarefas/T-092/eventos/000019-tarefa-transicao.md | 81c9de403335762a13fb39a0afc59c3d40dc9ae6de975cf51261fe69b69a7d1d | ledger de T-092, caso real, somente leitura |  |
| 6de3b4c6-c046-414e-b4e4-fdf7d42cc4c0 | research/tarefas/T-092/eventos/000020-tarefa-transicao.md | eb73bcb09362110850e00d836b901af61ab3c02a5aea33ec0eebfb4560d1786b | ledger de T-092, caso real, somente leitura |  |
| 6c8878dd-a26f-4f91-b5bc-962543749d9c | research/tarefas/T-092/eventos/000021-tarefa-transicao.md | 8072eb8cd57659fda5bbb104d270be5b004fb86b11f16efeb2b4d9c2c8fc3d2d | ledger de T-092, caso real, somente leitura |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/testes/operacao.test.js | 398994 bytes (Get-Item); somado as fontes estouraria o teto de 1000000; arquivo onde a tarefa manda acrescentar os testes |
| research/ferramentas/metadata.js | dependencia estatica de tarefas.js; fora do portao CODIGO_SEM_INTERFACE |
| research/ferramentas/lease.js | dependencia estatica de tarefas.js; fora do portao CODIGO_SEM_INTERFACE |
| research/ferramentas/papeis.js | dependencia estatica de tarefas.js; fora do portao CODIGO_SEM_INTERFACE |
| research/ferramentas/propor.js | dependencia estatica de tarefas.js; fora do portao CODIGO_SEM_INTERFACE |
| research/ferramentas/montar-contexto.js | dependencia estatica de tarefas.js; fora do portao CODIGO_SEM_INTERFACE |
| research/ferramentas/revisao-critica.js | dependencia estatica de tarefas.js; fora do portao CODIGO_SEM_INTERFACE |
| research/ferramentas/validar.js | a tarefa manda roda-lo e proibe edita-lo; codigo nao e fonte do conserto |
| research/tarefas/T-092/outbox/ | a tarefa proibe tocar T-092 e sua outbox; o passo 3 le o ledger, nao a outbox |
| research/tarefas/T-092/tarefa.md | estado corrente ja consta no ultimo evento do ledger incluido |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
