---
id: montagem:T-201:aa1bb60d-57c0-4f64-88da-a77d11b5d265
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-24
atualizado_em: 2026-09-24
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-201
papel: agente-cientifico
tarefa_sha256: 07b3441ae529c2c573e66ae13d22baea0dfcb1d7fa79259c54cace01bf67e759
tarefa_contrato_sha256: 16df296090d5e248909d1ac1ff238a676a2f736ffc925a2c8aa4e5f1f0af3bdb
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-201

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-761-*.md (medida por agente-2 numa copia da arvore, 2026-09-23). Entradas: research/ferramentas/despertar.js (registrarPiloto, linha 639; chamadas em 899, 917 e 928 por grep em 2026-09-24), a frente de DEC-008 e o teste de fixture de frente em research/testes/. Saidas: copia corrigida e teste de fixture na outbox, com as tres medicoes (sem --reservar; --reservar duas vezes; reserva que perde a corrida) antes e depois. As duas saidas que a OP nomeia valem: gravar so quando reservado, ou gravar `reservada: true|false` e o relatorio de rondas filtrar; declare qual e por que. NAO fazer: nao apagar nem reescrever linhas ja gravadas em piloto.jsonl de tarefa real (sao historico da cota de DEC-008); nao mexer em registrarRecusa. NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.

Notas da montagem (agente-3, 2026-09-25, etapa 0; fatos com o comando que os produziu, nenhuma conclusao sobre o conserto):
- consumidor de piloto.jsonl: `git grep -n "piloto.jsonl"` fora de T-201/OP-761 acha escrita so em research/ferramentas/despertar.js:642 e asserts de ausencia em research/testes/frente-cientifica.test.js:158 e :180; nenhum codigo le o arquivo. O "relatorio de rondas de DEC-008 item 3" do criterio de morte nao existe como ferramenta; DEC-008 item 3 (no bundle) define ronda, e contar-rondas.js (no bundle) e a aproximacao declarada que nao le piloto.jsonl. Declare na entrega que regra de contagem voce usou para "linha contavel como ronda servida" (se escolher o campo reservada, a regra tem de ser escrita e testada, porque nao ha relatorio que filtre).
- `ls research/governanca/piloto-frente-admitida.md` e `ls research/tarefas/*/piloto.jsonl` nao acham nada em 2026-09-25, e `git log --all -- research/governanca/piloto-frente-admitida.md` vem vazio: nao ha frente admitida nem linha real de piloto.jsonl a preservar hoje. A proibicao de reescrever linhas reais continua valendo.
- concorrencia: T-202 (estado criada em 2026-09-25) tambem edita research/ferramentas/despertar.js (guarda de --tarefa, nomearSubator). No passo 0 confira sha256 de despertar.js e frente-cientifica.test.js contra este manifesto e `git status` dos dois; se mudaram, a copia do bundle deixa de ser a base e isso se registra antes de aplicar.
- a correcao se aplica no arquivo vivo (a tarefa e de plataforma e o criterio pede npm test depois da mudanca); a outbox guarda a copia corrigida e o teste, conforme as Saidas.
- medicao "reserva que perde a corrida": OP-761 declara que nao foi medida (leitura do codigo). Reproduza-a antes do conserto, ou declare por que nao foi possivel.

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
| OP-761 | research/oportunidades/OP-761-registrarpiloto-de-t-174-anexa-linha-a-piloto-jsonl-em-todo-.md | b05846948798c3b0b6a95506f9410f92226c38356c6e7e0b27068a794ebd2f98 | oportunidade de origem, com as duas medicoes de agente-2 e as duas saidas de conserto |  |
| research.ferramentas.despertar | research/ferramentas/despertar.js | a784c05c1d09594ddbe66be0540caa1e83dafc508a8c2bfb925671bfca1c90cf | fotografia antes da mudanca; objeto do conserto (registrarPiloto, servirEtapaDaFrente, laco de --reservar) |  |
| research.testes.frente-cientifica | research/testes/frente-cientifica.test.js | b14b8ac4e82810bb9215d87522ae8b8610c408e5690d0b141dbeba374c7f8da6 | teste de fixture de frente onde as tres medicoes entram |  |
| DEC-008 | research/governanca/DEC-008-piloto-de-frente-cientifica.md | 4f1fa3fecbcb264fa10f17b4a6c4f443e87d8c1618870ee46bb1252bc9890839 | define ronda (secao 2 item 3) e as cotas que a contagem inflada consumiria |  |
| research.avaliacoes.contar-rondas | research/avaliacoes/fluxo-ciencia-2026-09-07/contar-rondas.js | 74cdff32796e5ceef82cb18983b20845f258ae6d27ca8ab120bbb0aac80d4998 | aproximacao de referencia citada por DEC-008 item 3; somente leitura |  |
| T-174 | research/tarefas/T-174/tarefa.md | 27cb406cd926e999f03a115fee0f95caf3cccade5949f1e4d27060a3c6061691 | tarefa que criou registrarPiloto (E2 bullet 4); T-174 concluida |  |
| T-174.resultado | research/tarefas/T-174/outbox/resultado.md | 3ff86402abbc6e5ae2a988df434495692dc6b73267ef1011a793ea777cc86eaf | entrega que introduziu registrarPiloto e os testes de frente; T-174 concluida |  |
| RC-T-174-r2 | research/revisoes/RC-T-174-r2-reentrega-de-t-174-reproduzida-8-de-8-reprovam-sem-o-consert.md | 3f488c8f574e094cc689020d81cabb4fcd3f03cf207f19b06366c2a81d9d1fbb | parecer que originou OP-761 (achado 1) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/testes/operacao.test.js | 405525 bytes (wc -c); estouraria o teto somado as fontes; nao testa piloto.jsonl (git grep acima); continua rodando em npm test e entra na contagem de base |
| test/run.js | runner; so lista arquivos de teste e ja inclui research/testes/frente-cientifica.test.js (lido na montagem, linha 29) |
| research/ferramentas/tarefas.js | dependencia estatica de despertar.js ou de frente-cientifica.test.js; chamada, nao alterada pelo conserto |
| research/ferramentas/revisao-critica.js | dependencia estatica de despertar.js ou de frente-cientifica.test.js; chamada, nao alterada pelo conserto |
| research/ferramentas/metadata.js | dependencia estatica de despertar.js ou de frente-cientifica.test.js; chamada, nao alterada pelo conserto |
| research/ferramentas/planejar.js | dependencia estatica de despertar.js ou de frente-cientifica.test.js; chamada, nao alterada pelo conserto |
| research/ferramentas/labs.js | dependencia estatica de despertar.js ou de frente-cientifica.test.js; chamada, nao alterada pelo conserto |
| research/ferramentas/zeladoria.js | dependencia estatica de despertar.js ou de frente-cientifica.test.js; chamada, nao alterada pelo conserto |
| research/ferramentas/papeis.js | dependencia estatica de despertar.js ou de frente-cientifica.test.js; chamada, nao alterada pelo conserto |
| research/ferramentas/lease.js | dependencia estatica de despertar.js ou de frente-cientifica.test.js; chamada, nao alterada pelo conserto |
| research/ferramentas/propor.js | dependencia estatica de despertar.js ou de frente-cientifica.test.js; chamada, nao alterada pelo conserto |
| research/ferramentas/montar-contexto.js | dependencia estatica de despertar.js ou de frente-cientifica.test.js; chamada, nao alterada pelo conserto |
| research/tarefas/T-174/bundle/, manifesto-montagem.md, eventos/ | copias e ledger da tarefa que criou o codigo; a entrega (resultado.md) e o parecer RC-T-174-r2 ja estao no bundle |
| research/revisoes/RC-T-174*.md exceto RC-T-174-r2 | pareceres anteriores sobre outros achados de T-174; OP-761 nasceu so do r2 |
| research/tarefas/T-202/ | outra tarefa sobre despertar.js (guarda de --tarefa); citada nas notas so pelo risco de edicao concorrente |
| research/tarefas/T-186, T-187, T-188 (manifestos e prova-contexto) | so citam OP-761 como oportunidade trazida pela ordem; nao contem medicao nova |
| research/rodadas/*/ordem.json e research/projecoes/fila-oportunidades.md | estado de fila e projecao gerada; so citam OP-761 |
| research/oportunidades/OP-778, OP-780, OP-692, OP-775, OP-777 | chegaram na ordem de agente-3 (papel_alvo ou mencao de ferramenta); tratam de quorum, propor.js e lease de veredito, nao de registrarPiloto |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
