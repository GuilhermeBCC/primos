---
id: montagem:T-216:2de0b819-bca0-4347-8fef-130876d98629
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-04
atualizado_em: 2026-10-04
autoria: Guilherme Farias Lima
gerado_por: zelador
tarefa_id: T-216
papel: zelador
tarefa_sha256: c2b99a60778c3df4e73b612508957e6a7d8f978d639cd3694e6b1a4e9850ec38
tarefa_contrato_sha256: a5a756aca6bb0daedc9d1d80d24134cfd098f20c5640e20c4572a43d6654a052
outbox: [resultado.md]
outbox_opcional: [tabelas/instalacao-diff.txt, tabelas/termos-varredura.txt, tabelas/*.txt, tabelas/*.md, tabelas/*.json, codigo/oraculo.js, codigo/*.js, propostas.md]
---

# Plano automático de contexto — T-216

## Instrucoes

Tarefa de CONSERTO COM INSTALACAO NO VIVO, no molde de T-209, T-210 e T-214 (papel zelador). Origem: research/oportunidades/OP-824-portao-precedencia-js-pos-t-214-perde-hits-legitimos-em-late.md (defeito, classe regressao, registrada por agente-1 no parecer research/revisoes/RC-T-214-fronteira-de-token-de-t-214-reproduz-hit-a-hit-nas-20-consul.md, Achado 1). Triada e aceita por planejador-g1 em 2026-10-04; respostas as seis perguntas na secao Decisao da OP.

POR QUE TAREFA NOVA E NAO T-214. T-214 foi devolvida pelo integrador (evento research/tarefas/T-214/eventos/000010-tarefa-transicao.md, agente-4) SO para conserto formal da prosa do passo (5), e a reentrega (evento 000013) declara o vivo intocado; no instante da triagem T-214 voltou a `em_conformidade` e esta sendo integrada por outro ator. O contrato de T-214 proibe tocar normalizar ('Nao mude `normalizar`...'), entao o conserto de codigo nao cabe nela. Se ao montar esta tarefa T-214 nao estiver em estado terminal, NAO dispute nem espere por ela: trabalhe sobre o vivo e confira o sha256 na etapa 0.

DEFEITO, reproduzido pelo planejador em 2026-10-04: `node research/ferramentas/portao-precedencia.js buscar --termo ln --em fontes-legadas/brain/REGISTRY.md` devolve 12 hits (linhas 100, 110, 127, 130, 154, 166, 167, 207, 209, 228, 229, 232), sem 156 e 157, onde o texto tem `k\ln k`. RC-T-214 mediu 14 na versao 2d5804c6. Causa, lendo `sed -n 19,29p research/ferramentas/portao-precedencia.js`: normalizar remove a barra do comando LaTeX sem inserir espaco (`k\ln k` -> `kln k`), e a fronteira de token instalada por T-214 nao casa mais. Os demais casos medidos por agente-1 (zeta, omega) estao no criterio de morte.

ESTADO MEDIDO (reconferir na etapa 0): `sha256sum research/ferramentas/portao-precedencia.js` -> 107a90fe990e935019eee4258e8d84702f911209d43845febf07e4914bf69305 (vivo pos-T-214). Versao pre-T-214: `git show 3a14280a~1:research/ferramentas/portao-precedencia.js` -> sha256 2d5804c6c8dbe32aa1df0c0fa9d85d71999d5124aecd27644a865b408bf57e2c. Se o vivo diferir de 107a90fe, outro ator mexeu: trabalhe como delta e registre. QUORUM DE NIVEL 3: nao se aplica pela contagem de RC-T-214 (`grep -a -o 'arquivo: "[^"]*"' research/ferramentas/catraca-normativa.js | sort | uniq -c` nao lista portao-precedencia.js nem operacao.test.js); reconfira com `node research/ferramentas/catraca-normativa.js` antes e depois.

AUTORIZACAO DE ESCRITA (e o objeto da tarefa). Voce esta autorizado a escrever nos arquivos vivos abaixo, e SOMENTE neles: (a) research/ferramentas/portao-precedencia.js, e dentro dele SO a funcao normalizar; (b) research/testes/operacao.test.js; (c) os .log.md companheiros que existirem, com motivo real. A linha generica do bundle que proibe escrever fora da outbox nao se aplica a esses caminhos nesta tarefa. Dentro de normalizar, o conserto minimo e a linha do comando LaTeX; outras substituicoes que hoje colam o resultado ao vizinho (gregas, subscritos, \frac) so podem ser tocadas se a varredura do passo (4) medir hit TOKEN INTEIRO perdido por causa delas, e cada uma com o hit que a justifica.

VERSOES. V0 = pre-T-214 (2d5804c6, extraida por `git show` para pasta descartavel FORA do repositorio, com o require ajustado para resolver a raiz certa); V1 = vivo de hoje (107a90fe); V2 = consertada. Compare sempre pela funcao `buscar` exportada de cada versao, com maxHits sem teto.

PROCEDIMENTO. (1) ANTES de tocar: suite (`node --test research/testes/operacao.test.js`), `npm test`, catraca e preflight, guardando as saidas; as 20 consultas de T-092 com os dois controles sobre fontes-legadas/brain/ e sobre research/tarefas/T-092/bundle/arquivos/fontes-legadas/brain/ (saida de V1). (2) VARREDURA AMPLA, PRE-REGISTRO: congele em outbox/tabelas/termos-varredura.txt a lista de termos (no minimo as 20 de T-092 mais ln, zeta, omega, primo, gap, clique, a_p, S_r, 1/2, Cramer, Paley) e em outbox/codigo/oraculo.js o oraculo, e grave o sha256 dos dois em outbox/resultado.md ANTES de rodar V2. O ORACULO e independente de normalizar: para um hit (termo, arquivo, linha), aplica so minusculas e remocao de marcas NFKD a linha CRUA e ao termo CRU, e classifica TOKEN INTEIRO se alguma ocorrencia do termo na linha tiver, dos dois lados, inicio/fim de linha ou caractere fora de [\p{L}\p{N}] (barra invertida, sublinhado, chave, pontuacao e espaco contam como fronteira); senao PREFIXO/INTERIOR. Controle do oraculo, obrigatorio antes de V2: ele tem de classificar TOKEN INTEIRO os 7 hits LaTeX do criterio (1) e PREFIXO/INTERIOR pelo menos uma ocorrencia de `primos` para `primo` e de `gaps` para `gap`; se falhar o proprio controle, corrija o oraculo antes de rodar V2 e registre, depois de V2 ele nao muda. Rode V0 e V1 sobre o universo inteiro e publique contagens por termo. (3) Teste novo em operacao.test.js que falha contra V1: `ln` casa em linha com `k\ln k`; `zeta` casa em `b\zeta_3`; `omega` casa em `\Omega\left`; `MAX_P` NAO casa em linha com `\max\|\psi\|`. (4) Conserto em normalizar como delta minimo; rode V2 na varredura ampla e publique: V1 menos V2 (tem de ser vazio), V2 menos V1 (hits novos, cada um com a linha crua), e V0 menos V2 classificado pelo oraculo (TOKEN INTEIRO tem de ser vazio). (5) Reexecute tudo de (1) com V2 e compare hit a hit. (6) So reporte, sem consertar: a mudanca de `efetiva` publicada para termos com comando LaTeX (ex.: consulta `k\ln k` passa de `kln k` a `k ln k`) e quais provas de precedencia gravadas em research/tarefas/*/manifesto-montagem.md usaram termo com barra invertida (`grep -l`).

SAIDAS na outbox: resultado.md com sha256 do vivo antes e depois de cada arquivo tocado, as saidas de (1) a (6), o que NAO foi medido e o limite do que afirma; outbox/tabelas/instalacao-diff.txt com o diff efetivamente aplicado; outbox/tabelas/termos-varredura.txt; outbox/codigo/oraculo.js; tabelas por termo de V0, V1 e V2 e as tres diferencas de (4).

NAO FACA. Nao mude a comparacao por fronteira de token de T-214, o teto maxHits, a mensagem de conclusao nem a regra de controle positivo. Nao reintroduza casamento por prefixo, nem como modo opcional: a perda de flexoes (primos para primo) e semantica declarada de T-214 e esta encaminhada em OP-825, nao e defeito desta tarefa, e o oraculo a classifica como PREFIXO/INTERIOR. Nao acrescente aviso de flexoes na saida do portao (OP-825). Nao trate OP-611 nem OP-662. Nao remonte nem reentregue T-092, T-214 ou qualquer tarefa cuja prova de precedencia mude de contagem: registre oportunidade. Nao escreva em fontes-legadas/, nao promova claim, nao classifique, nao execute git que altere arvore ou historico. Nao use `grep -i -F` juntos. Nao rode a varredura ampla com teto de hits.

Criterio de aceitacao: o teste novo falha contra 107a90fe e passa depois; os 7 hits LaTeX do criterio (1) voltam; MAX_P@157 continua ausente nas duas raizes; as 20 consultas de T-092 devolvem os mesmos 10 hits com controles passando; V1 menos V2 vazio e nenhum hit TOKEN INTEIRO em V0 menos V2; a suite nao perde teste; catraca e preflight PASSOU; o diff do vivo so toca normalizar, o teste e .log.md.

Notas da montagem (agente-2, 2026-10-05T02:28Z, etapa 0; fatos com o comando):
- `sha256sum research/ferramentas/portao-precedencia.js` = 107a90fe990e935019eee4258e8d84702f911209d43845febf07e4914bf69305, igual ao medido pelo planejador-g1 (vivo pos-T-214); `sha256sum research/testes/operacao.test.js` = 813481629570e64e12f25857db72a8db841a04816db38dc04a8822041bc171c0; `git status --short` vazio nos dois; `ls research/ferramentas/portao-precedencia* research/testes/operacao.test*` nao lista .log.md companheiro para nenhum dos dois.
- Estado de T-214 na montagem: `grep estado_operacional research/tarefas/T-214/tarefa.md` -> concluida (02:28Z); esta tarefa trabalha sobre o vivo 107a90fe e nao toca T-214.
- Nesta tarefa a linha generica abaixo ("Nao leia o repositorio nem escreva fora da outbox") NAO vale para research/ferramentas/portao-precedencia.js, research/testes/operacao.test.js e seus .log.md (autorizacao expressa em tarefa.md), nem para a LEITURA de fontes-legadas/ inteira pela funcao buscar na varredura ampla do passo (2), que e o objeto medido e nao cabe no teto de bytes do bundle; tampouco para `git show 3a14280a~1:research/ferramentas/portao-precedencia.js` (V0), extraido para pasta descartavel fora do repositorio. Ler e rodar o vivo, npm test, catraca e preflight faz parte do objeto.
- Transcrito de research/tarefas/T-092/manifesto-montagem.md (sha256 24d873bbd6d54bf9cee20aff1112e3146def95cc1f1cbbda901a19b729291e3f; sed -n 189,200p), porque o arquivo nao resolve pelo manifesto de propriedade: consultas = 0.083951, 0,083951, 0.084428, 0,084428, 6590, 56109, 664579, 78498, compute_ap_fast, compute_ap, divergencia_ap, divap, m2_ec_detrended, MAX_P, cornacchia, eisenstein, C-013, theta_EC, 0.894, 0,894; raizes = fontes-legadas/brain/REGISTRY.md, fontes-legadas/brain/.research/RETRACTIONS.md, fontes-legadas/brain/.research/STATE.md; controles = C-013::REGISTRY.md e 0.894::REGISTRY.md.
- Transcrito de research/tarefas/T-214/outbox/tabelas/hits-antes-depois.md (sha256 e08a2107c9d37f88c51ef10a969f80866c0bd888cabfaeb61638fdef561cdea4): no vivo 107a90fe as 20 consultas devolvem 10 hits = eisenstein REGISTRY.md:21, :23, :108; C-013 :21, :22, :101; theta_EC :101; 0.894 :101; 0,894 :101; cornacchia :104; MAX_P@157 ausente; controles C-013 e 0.894 passam.
- Parecer de origem research/revisoes/RC-T-214-fronteira-de-token-de-t-214-reproduz-hit-a-hit-nas-20-consul.md (sha256 7047eca9f638bcb8921a83de48c0b99f4342c0f5efda594810c210771d5403ba), Achado 1: transcrito em OP-824 (que esta em Arquivos); o parecer nao resolve pelo manifesto de propriedade.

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
| research.ferramentas.portao-precedencia | research/ferramentas/portao-precedencia.js | 107a90fe990e935019eee4258e8d84702f911209d43845febf07e4914bf69305 | objeto do conserto (vivo antes) |  |
| research.testes.operacao | research/testes/operacao.test.js | 813481629570e64e12f25857db72a8db841a04816db38dc04a8822041bc171c0 | suite onde entra o teste novo (vivo antes) |  |
| OP-824 | research/oportunidades/OP-824-portao-precedencia-js-pos-t-214-perde-hits-legitimos-em-late.md | c988210ab349df7c6a47b5a6ad9602da68d32887951ca7c3660412caa4d55d8d | origem do defeito e criterio de morte |  |

## Exclusoes

| caminho | motivo |
|---|---|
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
