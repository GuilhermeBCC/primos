---
id: montagem:T-328:d4e62d56-f5de-487f-9868-28d900aca9ed
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-12-09
atualizado_em: 2026-12-09
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-328
papel: agente-cientifico
tarefa_sha256: 46f1fda196f70450032b34532fdfeaec86ea57d96a37f7a9f563248cb3b6e870
tarefa_contrato_sha256: c152fe7bd798e8e19cd40d7883635b9c9539daa25b306ab402104fde999f3de4
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-328

## Instrucoes

DEPENDENCIA DE ORDEM: so comece (montagem do bundle) depois que T-326 estiver `concluida`: as duas mexem em research/ferramentas/validar.js e a base do patch tem de ser a de T-326. Confira com `node research/ferramentas/tarefas.js` antes de montar.

MEDIR ANTES DE DESENHAR (todo numero com o comando que o produziu, AGENTS.md §2.10). Referencias de partida, medidas pelo arquiteto em 2026-12-09 com `git grep -n -E "fontes-legadas|fontes-t(\d|NNN|\[)|RAIZ_FONTE|RAIZ_COPIA" -- "*.js" ":!research/tarefas" ":!fontes-*"`: codigo vivo que cita as raizes em research/ferramentas/{guardas-superficie,montar-contexto,validar,catraca-normativa,propor,indexar-corpus,sobrepor-nota,auditar-escala,painel/servidor}.js, lib/legado.js, lib/legado-cmd.js e brain.js; e `git grep -l` mostra que 2980 arquivos de research/tarefas, 549 de research/linhagens, 209 de research/oportunidades e 101 de research/revisoes citam as raizes pelo nome antigo. Refaca essas medicoes (podem ter mudado) e declare o denominador.

DESENHO (o executor decide e justifica; o critico pode reverter):
(a) Resolucao por compatibilidade. Registro historico datado (research/tarefas/**, bundles congelados, eventos encadeados por hash, pareceres, oportunidades) NAO se reescreve. Caminho antigo fontes-tNNN/... ou fontes-legadas/... citado por wikilink, por ledger (research/migracao/propriedade.md, linhagens) ou por manifesto tem de continuar resolvendo: um ponto unico de resolucao (por exemplo estender lib/legado.js, que ja e o ponto unico da raiz legada, e reaproveitar no validar.js e nas demais ferramentas) tenta o caminho como esta e, se nao existe, tenta com o prefixo fontes/.
(b) Caminho NOVO: toda ferramenta que CRIA ou RECONHECE raiz de copia congelada passa a exigir o padrao fontes/fontes-tNNN/ (regex ancorada: so esse padrao e reconhecido, FLUXO.md §10, e fontes/<outra-coisa>/ continua recusado; a excecao historica fontes-t225 continua nomeada e nao se estende). relativoLegado, que GRAVA caminho no ledger e em dossie, grava o caminho novo daqui em diante; meca se o ledger existente precisa mudar (digests e logs) e prefira NAO reescrever linha existente: resolva em tempo de execucao.
(c) Texto de norma: AGENTS.md §4 e FLUXO.md §10 e §11 passam a dizer fontes/fontes-legadas/ e fontes/fontes-tNNN/. AGENTS.md e nivel 3 (a ancora `agents-4-fontes-legadas` de research/ferramentas/catraca-normativa.js guarda o texto de §4): a ancora e o teste catraca-normativa.test.js (tambem nivel 3) acompanham o novo texto EXATO, sem afrouxar nenhuma das quatro condicoes da §2.5 nem a lista da §2.12, e a mudanca segue o rito (3 linhagens: executor, critico, integrador de rotulos distintos; a catraca roda em `concluida` e no preflight). Se o texto novo de uma ancora ficar menos exigente que o antigo, e falha: revertir.
(d) Movimento. O executor so escreve na outbox: produz o plano e um script deterministico de movimento (git mv por raiz, sem tocar conteudo) mais os patches das ferramentas, e ENSAIA tudo em copia descartavel do repositorio no scratchpad (sem node_modules/.git/.lake). Quem instala e move na arvore real e o integrador, depois do parecer. Preservacao de bytes: sha256 de todo arquivo de fontes-* antes e depois (fontes-legadas deve manter os 547 declarados e o conteudo identico; cada fontes-tNNN o mesmo conjunto), e `git diff -M --stat` do movimento so com renomes.
(e) Documentacao viva: README.md §5 e §8, docs/historico/README.md (tabela de caminhos antigos), research/zeladoria/Z-115 (a parte que diz que as fontes nao se movem) e a memoria do projeto fora do repositorio NAO sao do executor; o integrador atualiza README.md e docs/historico/README.md e registra o historico de cada arquivo sob research/ que mudar.

LIMITES: nao toque em T-323, T-324, T-325 nem em tarefas em curso; nao reescreva research/tarefas/*/bundle, eventos/, nem manifestos congelados; nao mude o conteudo de nenhum arquivo dentro de fontes-*; fontes-t225 e a excecao historica e continua. Se algum teste de preflight exigir a raiz antiga (guardas-superficie.js le diretorios de primeiro nivel da raiz), o conserto e a nova raiz fontes/, nao relaxar a guarda.

ACEITACAO: na arvore ensaiada depois do movimento, `node research/ferramentas/validar.js` tem o mesmo numero de erros que antes (0) e nenhum aviso novo de link quebrado; `npm run research:superficies` passa e ainda reprova uma raiz fora do padrao (fixture); `node research/ferramentas/montar-contexto.js` aceita uma fonte em fontes/fontes-tNNN/ com sidecar e recusa fontes/lixo/; os testes de quorum passam; `npm test` passa; e a resolucao do caminho antigo funciona para pelo menos uma amostra de cada superficie (wikilink em linhagem, `origem_legada` do ledger, caminho citado em oportunidade). O resultado declara o limite: o que a resolucao por compatibilidade NAO cobre.

NOTAS DA MONTAGEM (etapa 0, ator sub-arq-f, 2026-12-09; tarefa de PLATAFORMA, classe plataforma: sem delta de estado da arte, sem portao de precedencia, nenhum claim e promovido). Dependencia de ordem conferida: `grep -E "^estado_operacional" research/tarefas/T-326/tarefa.md` devolveu `concluida`. Base do HEAD na montagem: `git rev-parse HEAD` = 6fd211c02f427167ecfc7c9b03affc115c973fbf. MEDIDAS da etapa 0 (denominadores; o executor as refaz na copia do ensaio): (1) `git grep -n -E "fontes-legadas|fontes-t(\d|NNN|\[)|RAIZ_FONTE|RAIZ_COPIA" -- "*.js" ":!research/tarefas" ":!fontes-*"` = 125 linhas em 30 arquivos `.js` (inclui docs/historico e research/evidencias, que nao sao codigo vivo); (2) `git grep -l -E "fontes-legadas|fontes-t[0-9]" -- <dir>`: research/tarefas 2994, research/linhagens 549, research/oportunidades 209, research/revisoes 101, research/zeladoria 12, research/evidencias 13, research/labs 13, research/testes 11, research/ferramentas 11; total fora de fontes-* = 3955 arquivos rastreados de 30629 (`git ls-files | wc -l`); (3) `grep -c -E "fontes-legadas/" research/migracao/propriedade.md` = 637 linhas (636 linhas `^\| ` de tabela); (4) raizes no disco: fontes-legadas 704 arquivos, fontes-t225 159, t270 19, t271 3, t275 55, t282 16, t310 20, t320 15 (`git ls-files -- <raiz> | wc -l` igual a `find <raiz> -type f | wc -l` nas oito); 10 arquivos de fontes-t225 estao `i/lf w/crlf` (`git ls-files --eol -- fontes-t225`), por isso o ensaio copia a ARVORE DE TRABALHO byte a byte (robocopy), nunca `git archive` (Z-110); (5) varredura completa de citacoes por `research/tarefas/T-328/outbox/codigo/medir-referencias.js medir <raiz>` sobre a arvore real: 30528 arquivos de texto varridos, 114 ignorados por extensao binaria, 4 por nao decodificar UTF-8, 285546 citacoes ancoradas (285541 em forma antiga, 5 ja em `fontes/...`), em 4156 arquivos; 283065 resolvem literalmente e 2481 ja nao resolviam ANTES de qualquer patch (placeholders `fontes-tNNN/`, globs e prosa; sao a linha de base e nao entram como regressao); 128 sao wikilink (113 resolvem); por superficie: historico de tarefa (bundle/eventos) 250597, tarefa outras 32036, ledger 637, linhagem 549, oportunidade 424, parecer 233, historico `.log.md` 182, codigo 204, research-outros 168, dentro de fontes-* 493, fora de research 23.

DESENHO ESPERADO DO ENSAIO: copia descartavel da ARVORE DE TRABALHO (robocopy, sem .git, node_modules, .lake, .rag) em duas pastas, `antes` (baseline) e `depois` (patch + movimento). O executor NAO escreve na arvore real. As ferramentas, testes e documentos que o patch toca, e que nao couberam no bundle (teto de 1000000 B), estao declarados em Exclusoes; o executor le a versao delas que esta na copia do ensaio e grava, em `outbox/tabelas/bases.tsv`, o sha256 de cada base para que o integrador confira antes de aplicar.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | bb1c8ad7fd7e8113ca5ac3acd455d5bb1935b18fb97647185274e76574077ea4 | perfil normativo e papel |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | b5e6f051f51aa35439dee32ddb29d3fd6cd14098077ca80f2befc0f8e9321bd6 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | b74a90fa9f383bc1a723cf47833bc2024f975b5f2d4ed6644b5bfc88991a080a | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1da2ab0ffdea2b869f79c6713cccb603daba688606bd0e7149047d645bdd0d19 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |

| lib.legado | lib/legado.js | 718a8bad76137a5358206b6f46381819eb5de6fa1c547b88eac2458074277dbe | objeto do patch: ponto unico de resolucao de raiz legada (compat + caminho novo) |  |
| lib.legado-cmd | lib/legado-cmd.js | 6d8c1a143aeac371d364762792a7a62f37b17b56156681e2a65e2fb56caf94b6 | cita fontes-legadas/ em mensagem; consumidor de legado.js |  |
| brain.js | brain.js | 954fbdf51b54ffae575bb76c0e2f0f0071f76d5b692da5bdfad6ef23e8cc1154 | consumidor de caminhoLegado/raizLegada (ACERVO_PARCIAL compara com a string 'fontes-legadas') |  |
| research.ferramentas.guardas-superficie | research/ferramentas/guardas-superficie.js | 6dcc332c826eaf087de3dbca88ec25626aedf3413dec6425b7340f7dcf340806 | objeto do patch: guarda de raiz fontes-tNNN e leitura de fontes-legadas/brain/REGISTRY.md |  |
| research.ferramentas.montar-contexto | research/ferramentas/montar-contexto.js | fda061aab295d7eef0b0bb902b35fc6cca3a110d2ba9c5b9371313d604c87920 | objeto do patch: porta nascido-no-repositorio e alias de raiz legada |  |
| research.ferramentas.validar | research/ferramentas/validar.js | 69e3f66a94f4a8c61564c2fbc05e4cd9932eaa54a7e74b5acfe5ab8c64a16d62 | objeto do patch (nivel 3): externalSourceRoots e normalizeWikiTarget; base e a de T-326 |  |
| research.ferramentas.propriedade | research/ferramentas/propriedade.js | 593f4e70f4c22b0b7d051baca2fc342333c492022b8560a5bbcbfb32488b4f08 | objeto do patch: resolve origem_legada do ledger |  |
| research.ferramentas.painel.servidor | research/ferramentas/painel/servidor.js | ef4324fd7be557f38ce3703d225dee793f82a38c652d567aa596fb2398c57ca2 | objeto do patch: RAIZES_SERVIVEIS e queda de legacy/ para fontes-legadas/ |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | dfae14808ea613d23e43a09940bf0d8cfbfb169923e8e8325d36045f1a438c1d | objeto do patch (nivel 3): ancora agents-4-fontes-legadas e ANCORAS_SHA256 |  |
| research.ferramentas.gate-testes-quorum | research/ferramentas/gate-testes-quorum.js | 328f65456d33ed150c599fbb8e42cba7bf7fdc6796c9b6668e8dce0c211a4061 | gate do preflight dos testes de quorum (so leitura; criterio de morte 2) |  |
| research.ferramentas.auditar-escala | research/ferramentas/auditar-escala.js | 1408b356b3e51763ebb86d5350ef51eb9d687209c751ce47cbda335077b08689 | objeto do patch: raizResolvida === 'fontes-legadas' |  |
| research.ferramentas.sobrepor-nota | research/ferramentas/sobrepor-nota.js | 0d7fb4755bc5f15a62f9ac61f568f31be1c26c2816029e51b83c0232700ebe24 | objeto do patch: recusa de alvo sob fontes-legadas/ |  |
| research.ferramentas.propor | research/ferramentas/propor.js | e3ef753fd1af026d951e90b9781bb5ca4820a8e17913ae5da078df0a490fc591 | objeto do patch: RAIZES_BUSCA_CITACAO |  |
| research.ferramentas.indexar-corpus | research/ferramentas/indexar-corpus.js | c5e18b5262e9515285dc5063b6f9eb2867d2765cc7f98732322c7108c205fc50 | objeto do patch: raizes indexadas |  |
| research.ferramentas.zeladoria | research/ferramentas/zeladoria.js | 92bcc3f27e78329fa88c8cf482a4664d1dfe0a662569b793914ed1d25e9376af | comentarios que citam fontes-legadas/ (medir se ha logica) |  |
| research.ferramentas.recertificar | research/ferramentas/recertificar.js | b46b87f943764b411f18c5cdc7f2cb285e9457a260e413c02f0e7d3d9dbd7d59 | compara origem_legada com o alvo da CLI |  |
| research.testes.catraca-normativa | research/testes/catraca-normativa.test.js | c3efa9ecf2299022898259c061a8f6a9bf0e436ed78c4a740471e18697d440cf | objeto do patch (nivel 3): espelho de ANCORAS_SHA256 |  |
| research.testes.fontes-externas-raiz | research/testes/fontes-externas-raiz.test.js | 6cd91f1574353079e6056753b58e0428f9dfdb9a574f67d1d0124c43c441a4c9 | molde de fixture da raiz fontes-tNNN (positivo e negativo) |  |
| research.testes.guardas-superficie | research/testes/guardas-superficie.test.js | a9214e16024646a352e79e808d4e92ef7a5c58e338dd37a6f0a42f551a33c2e6 | fixtures da guarda de superficie |  |
| research.testes.montar-contexto | research/testes/montar-contexto.test.js | ae7fba81674f40aa7ffe06c72efb741612b688f153d82a5bdaf933ded685d0b3 | fixtures da porta nascido-no-repositorio |  |
| agents.md | AGENTS.md | a5513a35a93ffa6bdced6368a69773135bd482bb4b80d3a6dd8d08e57d0a1bb6 | objeto do patch (nivel 3): texto de §4 |  |
| package.json | package.json | 6df21ae96493d40f221a489e7ff8c0f6fe4d73e4863c11155fd3cc4303f68c97 | scripts research:*; so leitura (ancoras do preflight em nivel 3) |  |
| test.run | test/run.js | 2ca68a1d6957f1d35a128b256e303b4e936613a98dbe6f5afe83e5047a0e85b5 | runner de npm test; so leitura |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/governanca/DECISOES.md | wikilink normativo de FLUXO.md; registro de decisoes, nao objeto de patch nem de medicao desta tarefa |
| research/governanca/papeis/planejador.md | papel de outro ator; wikilink normativo de FLUXO.md; nao e objeto desta tarefa |
| research/governanca/papeis/curador.md | papel de outro ator; wikilink normativo de FLUXO.md; nao e objeto desta tarefa |
| research/governanca/papeis/diretor.md | papel de outro ator; wikilink normativo de FLUXO.md; nao e objeto desta tarefa |
| research/governanca/papeis/revisor-critico.md | papel de outro ator; wikilink normativo de FLUXO.md; nao e objeto desta tarefa |
| research/governanca/papeis/revisor-integrador.md | papel de outro ator; wikilink normativo de FLUXO.md; nao e objeto desta tarefa |
| research/governanca/papeis/zelador.md | papel de outro ator; wikilink normativo de FLUXO.md; nao e objeto desta tarefa |
| research/migracao/MAPEAMENTO-LEGADO.md | wikilink normativo de aliases-legado.md; mapa de documento legado, nao objeto do patch |
| research/schemas/cabecalho.schema.md | wikilink normativo de documento.schema.md; contrato de cabecalho, nao alterado por T-328 |
| research/schemas/historico.schema.md | wikilink normativo de documento.schema.md; contrato de historico, nao alterado por T-328 |
| research/migracao/propriedade.md | ledger de 196257 B (wikilink normativo do papel). A medicao sobre ele esta nas Instrucoes (637 citacoes ancoradas de fontes-legadas/ ou fontes-tNNN/ em research/migracao/propriedade.md) e o ensaio roda com o ledger inteiro na copia descartavel; congelar 196 KB gastaria 20% do teto sem entrar em nenhum patch (T-328 nao reescreve linha do ledger) |
| research/migracao/DEC-002-regra-dos-talvez.md | wikilink normativo de DECISOES.md; nao objeto do patch |
| research/oportunidades/DEC-003-decisao-das-oportunidades-abertas.md | wikilink normativo de DECISOES.md; nao objeto do patch |
| research/migracao/equivalencias.md | wikilink normativo de MAPEAMENTO-LEGADO.md; nao objeto do patch |
| research/migracao/PLANO-BRAIN.md | wikilink normativo de DEC-002; nao objeto do patch |
| research/ferramentas/projetar.js | dependencia estatica de brain.js; nao e objeto de patch (consome relativoLegado/caminhoLegado de lib/legado.js, que o patch preserva); lido na copia do ensaio |
| research/ferramentas/artefatos-aposentados.js | dependencia estatica de brain.js e validar.js; nao e objeto de patch |
| research/ferramentas/metadata.js | dependencia estatica de varias ferramentas (parser de front matter); nao e objeto de patch |
| research/ferramentas/historico.js | dependencia estatica de guardas-superficie, validar, sobrepor-nota, zeladoria e recertificar; nao e objeto de patch |
| research/ferramentas/papeis.js | dependencia estatica de montar-contexto e validar; nao e objeto de patch |
| research/ferramentas/tarefas.js | 119 KB; dependencia estatica de montar-contexto, propor e dos testes de quorum; nao e objeto de patch (a cobranca de quorum e catraca de nivel 3 sao lidas, nao editadas); o ensaio roda com ele |
| research/ferramentas/revisao-critica.js | dependencia estatica de validar.js; nao e objeto de patch |
| research/ferramentas/oportunidades.js | dependencia estatica de validar.js; nao e objeto de patch |
| research/ferramentas/painel/indice.js | dependencia estatica de painel/servidor.js; nao e objeto de patch |
| research/ferramentas/painel/quadro.js | dependencia estatica de painel/servidor.js; nao e objeto de patch |
| research/ferramentas/painel/atividade.js | dependencia estatica de painel/servidor.js; nao e objeto de patch |
| research/ferramentas/painel/markdown.js | dependencia estatica de painel/servidor.js; nao e objeto de patch |
| lib/registry-parser.js | dependencia estatica de auditar-escala.js; nao e objeto de patch |
| research/ferramentas/lease.js | dependencia estatica de propor.js; nao e objeto de patch |
| research/testes/operacao.test.js | 442649 B; tem 15 linhas que citam as raizes (git grep -c) e roda em npm test; congelar estouraria o teto. O executor le a versao da copia do ensaio e grava a base em bases.tsv |
| research/testes/nucleo.test.js, painel.test.js, sobrepor-nota.test.js, zeladoria.test.js, corpus-semantico.test.js, claims-nativos.test.js, test/registry-parser.test.js | testes que citam as raizes (git grep -c: 18, 3, 4, 4, 1, 1, 1 linhas); somados a 240 KB e nao cabem com as ferramentas no teto de 1000000 B; lidos e ajustados na copia do ensaio, base em bases.tsv |
| research/tarefas/*/bundle, research/tarefas/*/eventos, research/linhagens, research/oportunidades, research/revisoes (3955 arquivos citam as raizes) | registro historico datado: NAO se reescreve (AGENTS.md 2.4). Entra na medicao como citante (medir-referencias.js), nunca como fonte a editar |
| README.md, docs/historico/README.md, research/zeladoria/Z-115-* | documentacao viva que o integrador atualiza (contrato, item e); fora do escopo do executor |
| fontes-legadas/**, fontes-t225/**, fontes-t270/**, fontes-t271/**, fontes-t275/**, fontes-t282/**, fontes-t310/**, fontes-t320/** | objeto do MOVIMENTO, nao fonte de leitura: 991 arquivos rastreados (git ls-files -- 'fontes-*' | wc -l); o criterio de morte 1 compara sha256 de todos antes e depois na copia; congelar 40 MB violaria o teto. Sao movidos so por git mv, sem alterar conteudo |
| research/governanca/papeis/agente-cientifico.md (secao 0.1) | ja esta em Arquivos (papel); o texto cita `fontes-legadas/` em tres linhas; a atualizacao e proposta em patch separado e opcional |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
