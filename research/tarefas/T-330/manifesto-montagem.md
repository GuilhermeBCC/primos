---
id: montagem:T-330:720032c5-ba19-45de-9fe2-7b693a2c4ab9
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-12-10
atualizado_em: 2026-12-10
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-330
papel: agente-cientifico
tarefa_sha256: fe50fee58b65ec29166427416532e9f0f4187350cac5ab1d2ba36af7ca562210
tarefa_contrato_sha256: 4d74f460a906f1bfcd09291e45dc09b9d86c1ffa1585334b3780dfed28fa9a24
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt, codigo/C109.lean, codigo/registro-patch.json, codigo/dossie-patch.md]
---

# Plano automático de contexto — T-330

## Instrucoes

TAREFA DE PLATAFORMA (classe plataforma, motivo da isencao: verificacao formal de claim existente, instrumento, sem delta sobre o estado da arte). Leia lean/README.md (§4 "Como formalizar um claim", §5 "O que a verificacao prova e nao prova"), lean/modelos/Claim.lean.txt, lean/registro.json, o schema research/schemas/evidencia.schema.md (campo verificacao_formal de T-326) e o resultado de T-326 (research/tarefas/T-326/outbox/resultado.md).

PASSO 0, ANTES DE QUALQUER LEAN: fixar o enunciado exato lendo o dossie e theorem1_proof.md linha a linha. Pontos a decidir e declarar por escrito: (i) a definicao de Delta e de delta_q (o dossie escreve Delta - delta_q; a prova define psi(x,chi_0) = psi(x) - delta_q(x)); (ii) q >= 3 e x real >= 1 ou natural, a escolha tem de ser a da prova; (iii) os caracteres sao DirichletCharacter C q do Mathlib (ZMod q)^x -> C, e chi_0 e o trivial; (iv) psi(x;q,a) soma Lambda(n) sobre n com n = a em ZMod q, e a soma V_q e sobre unidades a de ZMod q; (v) Lambda e ArithmeticFunction.vonMangoldt do Mathlib e nao definicao propria. O TIPO do teorema tem de nomear esses objetos: identidade em Z[q] ou sobre numeros soltos fecha vazia e nao prova o claim (licao de OP-691, lean/README.md §4). Prefira definicoes do Mathlib as suas; toda definicao propria entra no arquivo com docstring e o critico a audita.

Rota provavel da prova, a confirmar contra o Mathlib da versao fixada em lean/lake-manifest.json: ortogonalidade dos caracteres de Dirichlet / Parseval em (ZMod q)^x (procure em Mathlib/NumberTheory/DirichletCharacter e Mathlib/NumberTheory/LSeries e a ortogonalidade de caracteres de grupo finito abeliano), decomposicao psi(x;q,a) = (1/phi q) soma chi conj(chi a) psi(x,chi), separacao do termo chi_0. Se algum lema de Mathlib faltar, REGISTRE qual faltou e pare: falha informativa e resultado legitimo, tres rodadas no maximo (como T-198).

ENTREGA (so a outbox; o integrador instala): outbox/codigo/C109.lean (modulo Primos.Claims.C109, sem sorry, sem axiom, sem native_decide, proveniencia no cabecalho no formato de lean/modelos/Claim.lean.txt), a entrada para lean/registro.json com claim "C-109" e a lista de teoremas, o texto exato do bloco verificacao_formal para o dossie C-109 no formato do schema (patch do dossie), e outbox/resultado.md com: o enunciado como o Lean o imprime (#check), uma tabela dossie-vs-Lean (o que cada simbolo virou, premissas acrescentadas, o que ficou de fora), a saida de `npm run lean:verificar` e `npm run lean:controle` feitos em COPIA do repositorio (o ambiente: `PRIMOS_LEAN_PACKAGES=C:/Users/guilh/lean/primos-lean-piloto/.lake/packages npm run lean:preparar`; build frio leva dezenas de minutos, build quente ~30 s; NAO deixe lean/verificacao.json alterado na arvore real) e as axiomas impressos. Todo .js na outbox precisa de module.exports e if (require.main === module).

LIMITES: nao reclame originalidade nem afirme RH/GRH; nao edite o dossie C-109 nem lean/registro.json na arvore real (o integrador instala, depois do parecer); nao toque em AGENTS.md, validar.js, catraca, tarefas.js, nem em tarefas em curso; nao reescreva bundles; nenhum arquivo fora de research/tarefas/T-329.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes/fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes/fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes/fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | bb1c8ad7fd7e8113ca5ac3acd455d5bb1935b18fb97647185274e76574077ea4 | perfil normativo e papel |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | 972662c6fa4cc9de3f5d620259b384b80d6c8ec7673be80f87ec8f0aaa8d412a | perfil normativo e papel |  |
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
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 23b7ad9b2f0a51bd2bead13256b98775738a6c041acbd987aae9707f2c285f28 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.decisoes | research/governanca/DECISOES.md | cdc1d3fe9cfbcf87486f53e8ac2c9c2e63f02b3b638b710f22574f9cbadae71b | Wikilink normativo de research/governanca/FLUXO.md |  |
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
| EVD-A-BRAIN-C-109 | research/evidencias/brain/C-109/evidencia.md | 53c6d9936555e175f81120955e27764eb7903487710d3014857786c979c32dfb | enunciado-alvo do claim: o que o Lean tem de dizer (PASSO 0) |  |
| C-109.prova | artigos/10_rh_primorial_obstructions/theorem1_proof.md | 7954f074ff5b215fd7b5aeadda30b2cc5395fb38ec99f5de3bceafd1eb913fa2 | prova do Teorema 1 e definicoes de Delta, delta_q, psi(x;q,a), psi(x,chi), V_q (PASSO 0) |  |
| lean.readme | lean/README.md | 88d317bbb6e87350449632d093e39b9700989ecad0825def34202fb1d2b6ab4b | contrato do projeto Lean: secoes 4 e 5 |  |
| lean.registro | lean/registro.json | 3a424c90be4f4665475e25d290aefc8d0d546ed953dce783fde812aa28274af6 | formato da entrada de teoremas (nao editar na arvore real) |  |
| lean.verificacao | lean/verificacao.json | 5f53d8e640999b552c4abcd28e3aebf68a49e83bb7ee45989791f9940ec19342 | formato do artefato lido por validar.js |  |
| lean.modelo | lean/modelos/Claim.lean.txt | f6e8bb770b9d37b5bef2dc47c679e43b2408a0d7896140584894dec8a00ee2dd | modelo de cabecalho de proveniencia do .lean |  |
| lean.scripts.lean | lean/scripts/lean.js | 9034cfbde110ee17c2cc06f3df561ab405747291a5b9bb093a7e80b0ee646bb4 | preparar, verificar e controle: o que a verificacao confere |  |
| lean.lake-manifest | lean/lake-manifest.json | 161baf348307a7ca268cae27ccc8926689e0cc2aefe34222821cb10faf267896 | revisao fixada do Mathlib |  |
| lean.Primos.Paley.C3 | lean/Primos/Paley/C3.lean | f81c6d62b3ddf87edd68186cd21d53a789af4d51c95cd2f8e54a7437dca8fd3f | precedente de enunciado que nomeia o objeto (T-198) |  |
| research.ferramentas.validar | research/ferramentas/validar.js | a4ce079233b77bd8fb987713a331213d551fef5f63402b27e4e5b280ba48a5e1 | conferirVerificacaoFormal e conferencia do dossie (SO LER; o teste de aceitacao roda em copia) |  |
| research.testes.verificacao-formal | research/testes/verificacao-formal.test.js | 37701e73b5fe3bad0f15bd86d3350280a50a6d20c80f22547abd6879daefe4d8 | molde de fixture para o ensaio em copia do braco 5 do criterio de morte |  |
| T-326.resultado | research/tarefas/T-326/outbox/resultado.md | 962bdfdb1bcdd0bfbbc595c1ed50c97131a9f0f4fa7527fffb12eacdfdd3e05a | o que T-326 mediu e declarou sobre a conferencia (origem_estado concluida) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/metadata.js | dependencia estatica de validar.js (fechamento exigido por montar-contexto.js); nao e objeto da medicao e a tarefa nao a edita; o ensaio roda a arvore de ferramentas inteira em copia onde ela existe |
| research/ferramentas/propriedade.js | dependencia estatica de validar.js (fechamento exigido por montar-contexto.js); nao e objeto da medicao e a tarefa nao a edita; o ensaio roda a arvore de ferramentas inteira em copia onde ela existe |
| research/ferramentas/artefatos-aposentados.js | dependencia estatica de validar.js (fechamento exigido por montar-contexto.js); nao e objeto da medicao e a tarefa nao a edita; o ensaio roda a arvore de ferramentas inteira em copia onde ela existe |
| research/ferramentas/revisao-critica.js | dependencia estatica de validar.js (fechamento exigido por montar-contexto.js); nao e objeto da medicao e a tarefa nao a edita; o ensaio roda a arvore de ferramentas inteira em copia onde ela existe |
| research/ferramentas/historico.js | dependencia estatica de validar.js (fechamento exigido por montar-contexto.js); nao e objeto da medicao e a tarefa nao a edita; o ensaio roda a arvore de ferramentas inteira em copia onde ela existe |
| lib/legado.js | dependencia estatica de validar.js (fechamento exigido por montar-contexto.js); nao e objeto da medicao e a tarefa nao a edita; o ensaio roda a arvore de ferramentas inteira em copia onde ela existe |
| research/ferramentas/catraca-normativa.js | dependencia estatica de validar.js (fechamento exigido por montar-contexto.js); nao e objeto da medicao e a tarefa nao a edita; o ensaio roda a arvore de ferramentas inteira em copia onde ela existe |
| research/ferramentas/oportunidades.js | dependencia estatica de validar.js (fechamento exigido por montar-contexto.js); nao e objeto da medicao e a tarefa nao a edita; o ensaio roda a arvore de ferramentas inteira em copia onde ela existe |
| research/ferramentas/papeis.js | dependencia estatica de validar.js (fechamento exigido por montar-contexto.js); nao e objeto da medicao e a tarefa nao a edita; o ensaio roda a arvore de ferramentas inteira em copia onde ela existe |
| research/evidencias/brain/C-* (exceto C-109) | 77 dos 78 dossies de research/evidencias/brain/C-*/ (ls -d research/evidencias/brain/C-*/ | wc -l devolveu 78); a tarefa formaliza um unico claim e nenhum outro e objeto da medicao |
| lean/Primos/Piloto.lean, lean/lakefile.toml, lean/lean-toolchain, lean/Primos.lean, lean/INVENTARIO.md | configuracao de build e prova de ambiente; a copia de trabalho copia lean/ inteiro sem .lake; irrelevantes ao enunciado |
| research/ferramentas/ (exceto validar.js, busca-literal.js, extrair-declaracao-js.js) | a copia descartavel do ensaio executa a arvore de ferramentas inteira, mas a tarefa so le validar.js; nenhuma outra e objeto |
| research/tarefas/T-198/ (paley-c3.lean e resultado) | o .lean ja esta congelado em lean/Primos/Paley/C3.lean (copia byte a byte, lean/README.md secao 1); resultado.md de T-198 e historico |
| research/tarefas/T-323, T-324, T-325, T-327 | tarefas em curso fora do escopo; o contrato proibe tocar nelas |
| Mathlib compilado em C:/Users/guilh/lean/primos-lean-piloto/.lake/packages | fonte externa ao repositorio e de gigabytes; entra como ambiente (PRIMOS_LEAN_PACKAGES), nao como arquivo do bundle; a revisao fixada esta em lean/lake-manifest.json |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| outbox/codigo/C109.lean e entregas | o contrato do texto diz "nenhum arquivo fora de research/tarefas/T-329", mas a pasta da tarefa e T-330: lido como T-330 (erro de digitacao do contrato; nada fora de research/tarefas/T-330 sera escrito) |
