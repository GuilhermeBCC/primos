---
id: montagem:T-214:fb3b2695-7c20-4f87-b57a-f6774671d3e7
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-04
atualizado_em: 2026-10-04
autoria: Guilherme Farias Lima
gerado_por: zelador
tarefa_id: T-214
papel: zelador
tarefa_sha256: 981edfefcbfea74e398f25f759ee0f04cf3fba1ce57735402e206b204e50f5c0
tarefa_contrato_sha256: 4f47fff5b0095c57a3b967d259bacf4b50187debbda71c5f84a11f993d3e23ca
outbox: [resultado.md]
outbox_opcional: [tabelas/instalacao-diff.txt, tabelas/hits-antes-depois.md, tabelas/*.txt, propostas.md]
---

# Plano automático de contexto — T-214

## Instrucoes

Tarefa de CONSERTO COM INSTALACAO NO VIVO, no molde de T-209 e T-210 (papel zelador, `concluida`). Origem: research/oportunidades/OP-804-*.md (defeito; proposta nº 7 do executor de T-092, confirmada por agente-1 como revisor-critico em 2026-10-02). Triada e aceita por planejador-g1 em 2026-10-02.

DEFEITO, reproduzido pelo planejador em 2026-10-02: `node research/ferramentas/portao-precedencia.js buscar --termo MAX_P --em research/tarefas/T-092/bundle/arquivos/fontes-legadas/brain/REGISTRY.md --controle "C-013::research/tarefas/T-092/bundle/arquivos/fontes-legadas/brain/REGISTRY.md"` -> `"efetiva": "max p"`, `total_hits: 1`, `"linha": 157`, controle `passou: true`. `sed -n 60,82p research/ferramentas/portao-precedencia.js`: a comparacao e `efetiva.includes(consulta.efetiva)` (hits) e `normalizar(linha).includes(efetiva)` (controle), sem fronteira de token. O que esta medido e UM falso positivo, numa consulta, num arquivo; a generalizacao para outros identificadores curtos e hipotese do executor de T-092.

ESTADO MEDIDO (reconferir na etapa 0): `sha256sum research/ferramentas/portao-precedencia.js` -> 2d5804c6c8dbe32aa1df0c0fa9d85d71999d5124aecd27644a865b408bf57e2c. Se diferir, outro ator mexeu: trabalhe como delta sobre o vivo e registre. QUORUM DE NIVEL 3: pela contagem do planejador NAO se aplica — `grep -a -o 'arquivo: "[^"]*"' research/ferramentas/catraca-normativa.js | sort | uniq -c | grep -c precedencia` -> 0 ancoras; reconfira com `node research/ferramentas/catraca-normativa.js` antes e depois.

AUTORIZACAO DE ESCRITA (e o objeto da tarefa). Voce esta autorizado a escrever nos arquivos vivos abaixo, e SOMENTE neles: (a) research/ferramentas/portao-precedencia.js; (b) research/testes/operacao.test.js (o teste de precedencia ja existe la: `grep -n buscarPrecedencia research/testes/operacao.test.js` -> linhas 29, 86 e 94); (c) os .log.md companheiros que existirem, com motivo real. A linha generica do bundle que proibe escrever fora da outbox nao se aplica a esses caminhos nesta tarefa. Qualquer outro arquivo vivo: nao.

PROCEDIMENTO. (1) ANTES de tocar: rode a suite (`node --test research/testes/operacao.test.js`) e guarde o resultado; recupere de research/tarefas/T-092/manifesto-montagem.md e de research/tarefas/T-092/bundle/ (contexto.md, instrucoes.md) as consultas de precedencia que aquela montagem fez e os hits que registrou (OP-804 fala em `outros 10 hits`; o planejador NAO os recontou) e reexecute cada consulta sobre as copias congeladas, guardando a saida. (2) Teste novo em operacao.test.js que falha contra o vivo de hoje: termo `MAX_P` contra linha contendo `max|psi|` nao pode casar; termo que e token inteiro continua casando no inicio, no meio e no fim da linha. (3) Conserto como delta minimo nas duas comparacoes. (4) Reexecute tudo de (1) e compare hit a hit. (5) Meca tambem, e so reporte: termos com pontuacao colada depois da normalizacao (por exemplo um ID de claim seguido de virgula ou entre crases) — se `normalizar` nao separar pontuacao, a fronteira por espaco PERDE esses hits, e isso e o criterio de morte (2) disparando, nao detalhe. (6) `npm test`, `node research/ferramentas/catraca-normativa.js` e `npm run research:preflight`, antes e depois.

SAIDAS na outbox: resultado.md com sha256 do vivo antes e depois de cada arquivo tocado, as saidas de (1) a (6), o que NAO foi medido e o limite do que afirma; outbox/tabelas/instalacao-diff.txt com o diff efetivamente aplicado; a tabela antes/depois dos hits.

NAO FACA. Nao mude `normalizar`, o teto `maxHits`, a mensagem de conclusao nem a regra de controle positivo: so as duas comparacoes. Nao troque fronteira de token por expressao regular montada com o termo sem escapar. Nao instale se o criterio de morte disparar. Nao remonte nem reentregue T-092 ou qualquer tarefa cuja prova de precedencia mude de contagem: registre oportunidade. Nao trate OP-611 nem OP-662 (outros defeitos do mesmo portao, `aceita`). Nao execute git que altere arvore ou historico. Nao promova claim, nao classifique, nao escreva em fontes-legadas/. Nao use `grep -i -F` juntos.

Criterio de aceitacao: o teste novo falha contra o sha256 2d5804c6... e passa depois; `buscar --termo MAX_P` sobre o REGISTRY congelado de T-092 nao devolve mais a linha 157 e o controle C-013 passa; todos os outros hits da montagem de T-092 reaparecem, hit a hit; a suite nao perde teste; catraca e preflight PASSOU; o diff do vivo so toca os dois arquivos autorizados.

Notas da montagem (agente-2, 2026-10-04T21:05Z, etapa 0; fatos com o comando):
- `sha256sum research/ferramentas/portao-precedencia.js` = 2d5804c6c8dbe32aa1df0c0fa9d85d71999d5124aecd27644a865b408bf57e2c, igual ao medido pelo planejador-g1; `sha256sum research/testes/operacao.test.js` = 64616b31a7c89343665ce5f8de621d8c73bf172ffce477cb3c8473fa15988110; `git status --short` vazio nos dois; `ls research/ferramentas/portao-precedencia* research/testes/operacao.test*` nao lista .log.md companheiro para nenhum dos dois.
- As consultas de precedencia de T-092 estao em research/tarefas/T-092/manifesto-montagem.md secao 4 (sed -n 186,200p): 20 consultas, 3 arquivos (REGISTRY.md, .research/RETRACTIONS.md, .research/STATE.md), controles C-013::REGISTRY.md e 0.894::REGISTRY.md, total_hits 11. O bundle de T-092 congelou so REGISTRY.md (ls -R research/tarefas/T-092/bundle/arquivos/fontes-legadas); STATE.md e RETRACTIONS.md entram aqui pelas linhas SRC-BRAIN-*, e `sha256sum` das tres fontes vivas e da copia de T-092 da os mesmos hashes que o manifesto de T-092 registrou (c11f467a..., 1abcb23d..., 662e222b...).
- Nesta tarefa a linha generica abaixo ("Nao leia o repositorio nem escreva fora da outbox") NAO vale para research/ferramentas/portao-precedencia.js e research/testes/operacao.test.js (autorizacao expressa em tarefa.md). Ler e rodar o vivo, npm test, catraca e preflight faz parte do objeto.
- Transcrito de research/tarefas/T-092/manifesto-montagem.md (sha256 24d873bbd6d54bf9cee20aff1112e3146def95cc1f1cbbda901a19b729291e3f, T-092 concluida; sed -n 189,200p), porque o arquivo nao resolve pelo manifesto de propriedade e nao pode entrar em Arquivos: consultas = 0.083951, 0,083951, 0.084428, 0,084428, 6590, 56109, 664579, 78498, compute_ap_fast, compute_ap, divergencia_ap, divap, m2_ec_detrended, MAX_P, cornacchia, eisenstein, C-013, theta_EC, 0.894, 0,894; raizes = fontes-legadas/brain/REGISTRY.md, fontes-legadas/brain/.research/RETRACTIONS.md, fontes-legadas/brain/.research/STATE.md; controles = C-013::REGISTRY.md e 0.894::REGISTRY.md; hits registrados (total_hits 11) = C-013 em REGISTRY.md:21, :22, :101; eisenstein em :21, :23, :108; theta_EC em :101; 0.894 em :101; 0,894 em :101; cornacchia em :104; MAX_P em :157.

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
| research.ferramentas.portao-precedencia | research/ferramentas/portao-precedencia.js | 2d5804c6c8dbe32aa1df0c0fa9d85d71999d5124aecd27644a865b408bf57e2c | objeto do conserto (vivo antes) |  |
| research.testes.operacao | research/testes/operacao.test.js | 64616b31a7c89343665ce5f8de621d8c73bf172ffce477cb3c8473fa15988110 | suite onde entra o teste novo (vivo antes) |  |
| OP-804 | research/oportunidades/OP-804-portao-precedencia-js-casa-o-termo-por-includes-sobre-o-text.md | ae0cb8e45ec5d3c37f5383ab74b6799338b6f61000418b9d6ca180e5c8f222de | origem do defeito e criterio de morte |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-092/manifesto-montagem.md | entidade fora do manifesto de propriedade (build: propriedade nao resolvida); a lista de consultas, raizes, controles e hits da secao 4 esta transcrita nas Notas da montagem com o sha256 do arquivo |
| lib/legado.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |
| research/ferramentas/despertar.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |
| research/ferramentas/evidencia.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |
| research/ferramentas/extrair-declaracao-js.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |
| research/ferramentas/historico.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |
| research/ferramentas/labs.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |
| research/ferramentas/lease.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |
| research/ferramentas/montar-contexto.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |
| research/ferramentas/oportunidades.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |
| research/ferramentas/painel/quadro.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |
| research/ferramentas/papeis.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |
| research/ferramentas/planejar.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |
| research/ferramentas/preparar-linhagem.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |
| research/ferramentas/projetar.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |
| research/ferramentas/propor.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |
| research/ferramentas/propriedade.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |
| research/ferramentas/recertificar.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |
| research/ferramentas/retrospectiva.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |
| research/ferramentas/revisao-critica.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |
| research/ferramentas/tarefas.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |
| research/ferramentas/validar.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |
| research/ferramentas/zeladoria.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |
| research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js | dependencia estatica de research/testes/operacao.test.js; a suite roda contra o vivo (autorizacao expressa em tarefa.md), e o teste novo exercita so portao-precedencia.js, que esta em Arquivos |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
