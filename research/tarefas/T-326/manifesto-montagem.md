---
id: montagem:T-326:7088c0e2-7d18-4596-af59-7f8c9adfa82d
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-12-08
atualizado_em: 2026-12-08
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-326
papel: agente-cientifico
tarefa_sha256: 83ffa5c7d61dd480d4bcf0f386462a1de5ad550ced75334e30e0f573b266c7c3
tarefa_contrato_sha256: 3ac4b0af68863fd6b7d25ed6effd28b248b70c99c5ddf9cb4ff2ea5da3ce71f8
outbox: [resultado.md]
outbox_opcional: [schema/evidencia.schema.md, codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-326

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-1074-o-fluxo-nao-le-prova-formal-a-condicao-1-da-barra-admite-pro.md (OP-1074). TAREFA DE PLATAFORMA (classe plataforma), nao de pesquisa: nao ha delta de estado da arte a nomear, e nenhum claim e promovido por ela. ENTRADAS: lean/README.md (secoes 5, 6 e 7), lean/registro.json, lean/verificacao.json, lean/scripts/lean.js (funcoes verificar, controle, arquivoDoModulo), research/ferramentas/validar.js, research/schemas/evidencia.schema.md (linha sobre demonstracao_formal), research/governanca/FLUXO.md secao 14, research/ferramentas/catraca-normativa.js (SO LER: ancoras mecanismo-validar-require e mecanismo-validar-chamada, CORPOS_GUARDADOS, TESTES_QUORUM). SAIDAS: (a) patch em lean/scripts/lean.js que grava o sha256 do arquivo que arquivoDoModulo(modulo) compila (nao o da pasta origem em outbox, que e outra copia) em cada entrada de teoremas de verificacao.json, e verificacao.json regenerado por npm run lean:verificar (rodar uma vez; precisa de Lean e Mathlib compilado, que existem nesta maquina); (b) campo verificacao_formal no schema do dossie, com a relacao declarada para modo_sustentacao demonstracao_formal e formal.prova (o schema ja usa esses nomes: decida e escreva se o campo complementa ou substitui a exigencia, sem enfraquecer a exigencia atual); (c) conferencia em validar.js que le lean/registro.json e lean/verificacao.json (nunca roda lake, lean ou processo filho) e reprova com mensagem que nomeia o dossie e o motivo; (d) testes em research/testes/ com fixtures: dossie positivo (ok:true, digesto igual) e um negativo por braco do criterio de morte; como nenhum dossie real usa o campo (todos os teoremas de lean/registro.json tem claim: null), a conferencia e no-op na arvore real e SO as fixtures provam que ela decide algo; (e) outbox/resultado.md com comandos, saidas e o limite. FIXTURE NEGATIVA: npm run lean:controle restaura verificacao.json no fim (lean.js, funcao controle), entao o ok:false com sorryAx nao sobra em disco; construa a fixture capturando a saida do controle ou por copia de verificacao.json editada, e declare qual. QUORUM DE NIVEL 3 (FLUXO.md secao 14; AGENTS.md secao 2.5 nao e tocado): validar.js e arquivo de nivel 3, e tarefas.js recusa concluida abaixo de 3 linhagens independentes com papel (tres subagentes de rotulos distintos, nunca um nome de papel; executor, critico e integrador sao tres rotulos, e a independencia e de contexto). A catraca roda em concluida (CATRACA_N3_REPROVADA) e research:testes-quorum no preflight. Nao tente concluir com menos linhagens. Se a mudanca em validar.js tocar a lista TESTES_QUORUM ou o filtro de research:testes-quorum em package.json, confira o gate antes. MEDIR E DECLARAR NO LIMITE: a conferencia prova que o artefato gravado e coerente com a fonte em disco; nao prova que o .lean compila hoje, nem que o enunciado e o claim, e um verificacao.json editado a mao com ok:true e digesto recalculado passaria. Meca esse caso, escreva o resultado e diga o que o fecha (npm run lean:verificar regenera) sem prometer o que a conferencia nao faz. O que NAO fazer: nao rodar lake build nem exigir Lean no preflight; nao editar AGENTS.md, catraca-normativa.js, tarefas.js nem texto de norma; nao afrouxar, mover ou apagar ancora ou corpo guardado; nao remover as duas linhas ancoradas de validar.js; nao criar nem editar dossie C-NNN real, nao formalizar claim e nao promover nada; nao editar lean/registro.json; nao alterar o criterio de morte da OP. Compare a saida de node research/ferramentas/validar.js na arvore real ANTES e DEPOIS do patch (mesmo comando, mesma arvore) e reporte a diferenca, que deve ser nula. Criterio de aceitacao: a fixture positiva passa; cada braco negativo falha com mensagem propria e foi visto vermelho antes do conserto; validar.js na arvore real nao ganha erro novo; validar.js passa com o PATH sem lake; npm run lean:controle continua dando CONTROLE OK; o resultado declara o que mediu, o que nao mediu e o limite do que afirma.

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
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | be4d79e2bec5b386b87d75c206fc728d45d93d673f120df13755ef63da0529e3 | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1da2ab0ffdea2b869f79c6713cccb603daba688606bd0e7149047d645bdd0d19 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.decisoes | research/governanca/DECISOES.md | b1714fc58f5ffed94b143d5bee383b65b755bc6204b9cf28f1a7441c1403bd9c | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 78452f061e20e9311a269c522171e895e4a3d9f448068195c414d4da23f0cbad | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 3c3454204eea58fbac397f2b85fedba8a7a8e22de8b6bd284fdb1ec41159e20a | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | b243fa6f0d53744fd050779adbcc36ae1d2a60a16da6a71c613b42abd820f783 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 40ca4e852113b67a8904db074c6048afd38e0f489e3abf1938c0044015324e50 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | f8707622afcddb60350bd54864d43553bbb6654fc0529e923cbf6f3aa1651a32 | Wikilink normativo de research/governanca/FLUXO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | a372087ec2deca8651aa6640d0850cec6ec89a8c59cf44ac3340ddbb1112df93 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 617579f28c8b440ce14eeebefe7e1882a0248e0872a139814f3dbce96a42b39c | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| DEC-002 | research/migracao/DEC-002-regra-dos-talvez.md | 0c1a11f42a2d058d866b78549d3b5071e748a9cf22994c0bc6b56168d28c8215 | Wikilink normativo de research/governanca/DECISOES.md |  |
| DEC-003 | research/oportunidades/DEC-003-decisao-das-oportunidades-abertas.md | 3fd616682893f955c84b0b77a7a9ff8c9011b00237a74158cbace09c12a53b7a | Wikilink normativo de research/governanca/DECISOES.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.plano-brain.v1 | research/migracao/PLANO-BRAIN.md | 9e35ffd9bd393e698d94207ce1a805fca699ac1020838f9dd6f40bc69f15a620 | Wikilink normativo de research/migracao/DEC-002-regra-dos-talvez.md |  |
| lean.readme | lean/README.md | 4f7bfe76cff8226b4277ee8b80a1a27d891693a99a8693cd69ca71d2c2345598 | contrato do projeto Lean (secoes 5, 6, 7): o que a verificacao prova e nao prova |  |
| lean.registro | lean/registro.json | 3a424c90be4f4665475e25d290aefc8d0d546ed953dce783fde812aa28274af6 | entrada da conferencia: teoremas declarados (nao editar) |  |
| lean.verificacao | lean/verificacao.json | 4e759cb2c2157843fa1ac3d1c47637730e68f498b718ccc06b81626511d17e8b | artefato lido pela conferencia nova; formato atual sem digesto |  |
| lean.scripts.lean | lean/scripts/lean.js | 429c7aa29330f4fe6cce8dfe5f53987913705a25533d20b063372001d8531f82 | patch (a): verificar grava sha256 do .lean que arquivoDoModulo compila |  |
| lean.Primos.Piloto | lean/Primos/Piloto.lean | 7c441dd4d2a180f5f7fb8ae5caab6ccb8615efdba2f2135c77d8356ead96e206 | fonte Lean compilada de um teorema registrado (base do digesto de teste) |  |
| lean.Primos.Paley.C3 | lean/Primos/Paley/C3.lean | f81c6d62b3ddf87edd68186cd21d53a789af4d51c95cd2f8e54a7437dca8fd3f | fonte Lean compilada de dois teoremas registrados (base do digesto de teste) |  |
| research.ferramentas.validar | research/ferramentas/validar.js | 5dc7ad48c1b4f756c618fc481a5b7c2704eba035fb583c6b12f65dc0e7dd9951 | objeto do patch (c): conferencia nova; nivel 3, duas linhas ancoradas intocaveis |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | dfae14808ea613d23e43a09940bf0d8cfbfb169923e8e8325d36045f1a438c1d | SO LER: ancoras mecanismo-validar-*, CORPOS_GUARDADOS, TESTES_QUORUM, noEscopo |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | parser de front matter YAML (parseYamlSubset): suporta mapa aninhado para o campo novo |  |
| research.testes.fontes-externas-raiz | research/testes/fontes-externas-raiz.test.js | 6cd91f1574353079e6056753b58e0428f9dfdb9a574f67d1d0124c43c441a4c9 | molde de fixture: raiz temporaria + validateResearch + filtro de issues |  |
| research.tarefas.T-318.resultado | research/tarefas/T-318/outbox/resultado.md | 069a8a5776ff8afc616b6c650f9550b6231ac1aa40420fa7ee3763cba86fc9e4 | precedente de entrega de ferramenta de nivel 3 (formato de resultado e limite) |  |
| research.tarefas.T-318.nota-integrador | research/tarefas/T-318/outbox/nota-integrador.md | 552978c55636d2b5f1ded05b946b1928de86de20084d5efd3f9344def762040f | precedente: o que o integrador instala e como |  |
| EVD-A-BRAIN-C-100 | research/evidencias/brain/C-100/evidencia.md | 5c84557da836fb7ec6ccc337c99c8cfa3643762a75fa00f13845470ef0dcc6e4 | exemplo de cabecalho de dossie real (forma de alvo, modo_sustentacao); nenhum dossie usa verificacao_formal |  |
| test.run | test/run.js | 6b2a1e024df8c8673dafbf89d3fa8aa543294e07d6c1a23c5d1be6416c23833a | runner de npm test: o teste novo precisa entrar em ARQUIVOS (instalacao do integrador) |  |
| package.json | package.json | 6df21ae96493d40f221a489e7ff8c0f6fe4d73e4863c11155fd3cc4303f68c97 | scripts lean:* e research:testes-quorum; nao editado |  |
| gitattributes | .gitattributes | dea3e9b3ce5a82ad8fcaeb24e6fcf9905e785e112ee04db8cf744e1597d82c79 | politica text=auto eol=lf: base da normalizacao CRLF->LF do digesto |  |
| OP-1074 | research/oportunidades/OP-1074-o-fluxo-nao-le-prova-formal-a-condicao-1-da-barra-admite-pro.md | 35bdbd08814656e040e796f453ac429b7d91e74714498f5913be6d30feff403e | oportunidade de origem |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/propriedade.js | dependencia estatica de validar.js; nao e objeto da medicao e a tarefa nao a edita; o ensaio roda a arvore de ferramentas inteira em copia onde ela existe |
| research/ferramentas/artefatos-aposentados.js | dependencia estatica de validar.js; nao e objeto da medicao e a tarefa nao a edita; o ensaio roda a arvore de ferramentas inteira em copia onde ela existe |
| research/ferramentas/revisao-critica.js | dependencia estatica de validar.js; nao e objeto da medicao e a tarefa nao a edita; o ensaio roda a arvore de ferramentas inteira em copia onde ela existe |
| research/ferramentas/historico.js | dependencia estatica de validar.js; nao e objeto da medicao e a tarefa nao a edita; o ensaio roda a arvore de ferramentas inteira em copia onde ela existe |
| research/ferramentas/oportunidades.js | dependencia estatica de validar.js; nao e objeto da medicao e a tarefa nao a edita; o ensaio roda a arvore de ferramentas inteira em copia onde ela existe |
| research/ferramentas/papeis.js | dependencia estatica de validar.js; nao e objeto da medicao e a tarefa nao a edita; o ensaio roda a arvore de ferramentas inteira em copia onde ela existe |
| research/ferramentas/tarefas.js, gate-testes-quorum.js, guardas-superficie.js | fora do escopo (a tarefa nao os edita); o contrato da tarefa descreve o que importa deles (quorum de nivel 3, gate de TAP) |
| research/testes/catraca-normativa.test.js e linhagem-rotulo.test.js | espelho de digestos e testes de quorum; nao editados; so a lista TESTES_QUORUM (lida na catraca) importa e a tarefa nao a toca |
| lean/lakefile.toml, lean/lean-toolchain, lean/lake-manifest.json, lean/Primos.lean, lean/modelos/, lean/INVENTARIO.md | configuracao de build e inventario; irrelevantes para o digesto e para a conferencia; o ensaio de lean.js copia lean/ inteiro sem .lake em copia descartavel |
| research/evidencias/brain/C-* (exceto C-100), research/evidencias/_templates/ | 78 diretorios C-* em research/evidencias/brain/ (ls -d research/evidencias/brain/C-*/ | wc -l); nenhum usa o campo novo (git grep -c -E verificacao_formal -- research/evidencias devolveu 0 linhas, rc=1, motor git grep -E GNU); 7 dos dossies listam demonstracao_formal em modo_sustentacao (git grep -n demonstracao_formal -- research/evidencias): a relacao entre os dois e decidida no schema, e um exemplo de cabecalho basta |
| research/testes/*.test.js (exceto fontes-externas-raiz) | molde unico de fixture ja incluido; os demais testam outras superficies |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
