---
id: montagem:T-196:d2a49680-da46-4d47-a30b-759e1d60e476
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-24
atualizado_em: 2026-09-24
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-196
papel: agente-cientifico
tarefa_sha256: dbbdee4878239e524f6def3d261edd515f4951261c5dee8403929fddd4398bd0
tarefa_contrato_sha256: b564497b9e001de798cab7fcb09d0f1d29c7e3717f596d23cfd8b1f3688570c1
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-196

## Instrucoes

Origem research/oportunidades/OP-701-o-quorum-de-nivel-3-de-tarefas-js-e-dispensavel-por-duas-rot.md (defeito, achado em T-177). Triada e aceita por planejador-g1 em 2026-09-23; respostas na secao Decisao da OP. DEFEITO. exigirQuorumNivel3 (research/ferramentas/tarefas.js, perto da linha 775) decide se cobra as 3 linhagens por arquivosNivel3Tocados (perto da linha 761), que compara mtime dos ARQUIVOS_ANCORADOS contra a ULTIMA entrada em executando. Rota A: mtime rebobinado por fs.utimesSync deixa o portao mudo. Rota B: devolucao e reexecucao movem a janela e esquecem a edicao da rodada anterior. Este portao e a guarda de quorum das tarefas que tocam AGENTS.md, validar.js, tarefas.js e catraca-normativa.js, inclusive T-192 e T-194, criadas nesta mesma rodada. CONSERTO NOMEADO PELA OP (secao Custo): (1) gravar no evento de executando o sha256 de cada arquivo de ARQUIVOS_ANCORADOS e decidir por conteudo na transicao, com mtime so como pre-filtro; (2) usar a PRIMEIRA entrada em executando da cadeia corrente (ou reivindicada original), nao a ultima. Se o executor medir que (1) exige mudar o formato de evento de um jeito que quebra o hash encadeado dos eventos antigos, devolve com a medicao em vez de trocar de desenho por conta propria. O QUE FAZER. (0) Passo 0: git status de tarefas.js e research/testes/operacao.test.js (mudanca alheia se le, nao se sobrescreve); base de npm test; base de node research/ferramentas/validar.js; node research/ferramentas/catraca-normativa.js conferir. Escrever os dois testes (rotas A e B, em raiz temporaria com tarefa sintetica) e roda-los SEM a mudanca, registrando exit 0 com uma linhagem. (1) Conserto e correcao do comentario. (2) Teste de nao-regressao: tarefa que nao toca ancorado continua sem cobranca. QUORUM DE NIVEL 3: esta tarefa edita tarefas.js, que esta em ARQUIVOS_ANCORADOS; conferir com node research/ferramentas/catraca-normativa.js quorum --id desta tarefa. Rotulo distinto da mesma sessao nao e linhagem distinta. NAO FACA. Nao mudar ARQUIVOS_ANCORADOS, NIVEIS nem MARCADORES_ANULACAO de catraca-normativa.js (OP-702 e outra tarefa). Nao reescrever eventos existentes. Nao editar AGENTS.md, escalada-ao-dono.md nem DEC-009. Nao usar grep -i -F junto. NAO promover claim. CRITERIO DE MORTE: a tarefa falha se, medido por comando com saida colada e hora em UTC: (1) no passo 0, contra tarefas.js SEM a mudanca, os dois testes novos nao reproduzirem as duas rotas (A: edicao real em arquivo de ARQUIVOS_ANCORADOS com mtime rebobinado por fs.utimesSync fecha em concluida com uma linhagem e exit 0; B: edicao de nivel 3 na rodada 1, devolucao, reexecucao sem retocar, fecha em concluida com uma linhagem e exit 0); (2) com a mudanca, qualquer das duas rotas ainda fechar com uma linhagem; (3) tarefa que nao toca arquivo ancorado passar a ser cobrada; (4) npm test tiver algum fail, ou total diferente da base do passo 0 mais os testes novos; (5) validar.js acusar erro que nao esta na base do passo 0; (6) catraca-normativa.js conferir nao der PASSOU, ou mudar o texto das duas linhas ancoradas de tarefas.js (o require de ./catraca-normativa.js e a chamada exigirQuorumNivel3 em transitionTask); (7) o comentario de tarefas.js continuar afirmando que o sinal nao erra para o lado de dispensar sem as duas rotas fechadas; (8) a tarefa chegar a concluida sem 3 linhagens distintas com papel entre executor, critico e integrador Criterio de aceitacao: os dois testes falham antes e passam depois, sem regressao, e a entrega declara o que mediu, o que nao mediu e o limite do que afirma.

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
| OP-701 | research/oportunidades/OP-701-o-quorum-de-nivel-3-de-tarefas-js-e-dispensavel-por-duas-rot.md | 555c90dadf37fc9abc26699afd50eb6fec4b65889eedf4bb2214b6ffaca9a467 | oportunidade de origem, com as medicoes das rotas A e B e o conserto nomeado |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | 1d67471db90dfbe9baf30436a3f00e8cccc71ac2b7917ef91a11569a5ecd092f | fotografia antes da mudanca; objeto do conserto |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | 265e38393141d655696948c7f588351d8ed949ec2264cc2cb435709d174916a6 | ARQUIVOS_ANCORADOS, linhagensDaTarefa, noEscopo e ancoras de tarefas.js; somente leitura |  |
| research.testes.catraca-normativa | research/testes/catraca-normativa.test.js | 38562545c8be8da4a35545aade92e7654242cae90e5b5bf22d2dfb3077051c39 | arquivo de teste de quorum onde os testes novos das rotas A e B entram |  |
| research.tarefas.T-177.demo-quorum-cli | research/tarefas/T-177/outbox/codigo/demo-quorum-cli.js | 482c499ce235ed460f69adfec60a8a859d1d5980040de1dea6650a6d82fe48bd | driver de ciclo de vida sintetico e CASO A de nao-regressao citado pela OP-701; T-177 concluida |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/testes/operacao.test.js | 405525 bytes (wc -c); somado as fontes (plan: 541489 bytes antes das linhas manuais) estouraria o teto de 1000000; contem os dois testes T-177 do quorum, que continuam rodando na suite e entram no criterio 4 pela contagem; os testes novos vao para catraca-normativa.test.js |
| test/run.js | runner fora de research/ (OP-771); so lista os arquivos de teste, e catraca-normativa.test.js ja esta na lista (lido na montagem); nao e objeto do conserto |
| research/ferramentas/validar.js | a tarefa manda roda-lo (criterio 5) e nao edita-lo; codigo nao e fonte do conserto |
| research/ferramentas/metadata.js | dependencia estatica de tarefas.js (parser de front matter); fora da cobranca de quorum |
| research/ferramentas/lease.js | dependencia estatica de tarefas.js; fora da cobranca de quorum |
| research/ferramentas/papeis.js | dependencia estatica de tarefas.js; fora da cobranca de quorum |
| research/ferramentas/propor.js | dependencia estatica de tarefas.js; fora da cobranca de quorum |
| research/ferramentas/montar-contexto.js | dependencia estatica de tarefas.js; fora da cobranca de quorum |
| research/ferramentas/revisao-critica.js | dependencia estatica de tarefas.js; fora da cobranca de quorum |
| research/tarefas/T-177/outbox/ (demais arquivos) | so demo-quorum-cli.js e reusado; resultado.md e as outras sondas de T-177 medem a catraca, nao o sinal de mtime; a medicao das rotas esta transcrita na OP-701 |
| research/revisoes/RC-T-177-r2*.md | parecer que originou a OP-701; a OP transcreve as medicoes das duas rotas com hora UTC |
| research/tarefas/T-192/, research/tarefas/T-194/ | tarefas de nivel 3 citadas pela OP como protegidas; nao sao tocadas por este conserto |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
