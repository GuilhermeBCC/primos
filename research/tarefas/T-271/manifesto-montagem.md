---
id: montagem:T-271:f485ca4f-b48a-4b91-827c-aed2fdf94071
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-26
atualizado_em: 2026-10-26
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-271
papel: agente-cientifico
tarefa_sha256: ed21ca6e08233c959c8851d265290e676dcf485788545884970488f429191652
tarefa_contrato_sha256: 856ebc9ecf71084ded1549053ea6db3071eb240c97ef10d96488c79ef2cb7218
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-271

## Instrucoes

### Instrucoes (etapa 0 por cientifico-T271-s1, 2026-10-26)

Objetivo: aviso Apache-2.0 nos 10 integrais de fontes-t225/openai-math/integral/ sem mudar bytes dos .txt. Oportunidade de origem: OP-897 (decisao do dono 2026-10-26: manter; aviso conforme Apache-2.0 sec. 4). Etapa 0 (com rede, fora do bundle): LICENSE de fd4aeeb2ee4fc729c18d98444fed42fd0529eeeb baixado de raw.githubusercontent.com em tmpdir vazio, sha256 c71d239d..., 11357 bytes, cmp identico a fontes-t270/openai-math/LICENSE; NOTICE (3 grafias) 404 e listagem da raiz via API do GitHub sem NOTICE; copia verbatim gravada em fontes-t271/openai-math/LICENSE. Etapa 1 sem rede. Escrita autorizada: outbox/resultado.md, e (por ordem direta do chamador) os sidecars .meta.md e .meta.log.md dos 10 integrais, fontes-t271/openai-math/LICENSE e seu sidecar/log. Varredura de aviso proprio nos 10 .txt, feita na etapa 0 com GNU grep 3.0 em fontes-t225/openai-math/integral/*.layout.txt (10 de 10 arquivos legiveis como texto, 2477564 B por wc -c): `grep -c -i -E "copyright|license|licence|all rights"` = 0 em cada um dos 10; segunda varredura `grep -c -i -E "©|creative commons|cc[- ]by|apache|spdx|permission"` = 0 em 9 e 1 em 011a (linha 4021, a palavra matematica 'permissions', sem relacao com licenca); controle positivo `grep -c -i -E theorem` = 47, 50, 7, 71, 131, 66, 43, 38, 96, 19 (os mesmos arquivos, mesma via). Zero em texto extraido nao prova que o PDF nao traz aviso em imagem ou metadado. Medir (nao concordar): grep -i -E "copyright|license|all rights" nos 10 .txt com denominador e controle positivo; busca-literal.js ou grep -i -E, nunca -i com -F.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| OP-897 | research/oportunidades/OP-897-fontes-t225-openai-math-integral-10-textos-integrais-de-pdfs.md | a7a52e3eb0684023234867630dd285a83d6fad5148c40698fed6bf42e16c827f | oportunidade de origem e decisao do dono 2026-10-26 |  |
| EXT-T270-OAM-LICENSE | fontes-t270/openai-math/LICENSE | c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4 | LICENSE de 7ef5c0cc5ca4 (Apache-2.0), comparacao |  |
| EXT-T270-OAM-LICENSE-META | fontes-t270/openai-math/LICENSE.meta.md | 698580a48cc5fbba27749fc5f1c2bff1dac60ede7053fc739886df847e06e9cd | modelo de sidecar de LICENSE |  |
| EXT-T271-LICENSE-NOVO | fontes-t271/openai-math/LICENSE | c71d239df91726fc519c6eb72d318ec65820627232b2f796219e87dcf35d0ab4 | copia de fd4aeeb2 baixada na etapa 0 (alvo da tarefa) |  |
| EXT-T225-SIDECAR-003a | fontes-t225/openai-math/integral/003a.layout.txt.meta.md | d54b4a99b620216ff1892fb59289a76ee1215e96665e62a39d2b327524fc5448 | sidecar a atualizar (licenca; aviso de modificacao) |  |
| EXT-T225-SIDECAR-003b | fontes-t225/openai-math/integral/003b.layout.txt.meta.md | ccf71ec22009f85c2104f6634634080c2d6c9f26bfda96f94ff7d4034866726d | sidecar a atualizar (licenca; aviso de modificacao) |  |
| EXT-T225-SIDECAR-003c | fontes-t225/openai-math/integral/003c.layout.txt.meta.md | 8293cd32148af600a30c5c7ce2f6a34dfa8f891624f8f93ff2dbcc134614ed4b | sidecar a atualizar (licenca; aviso de modificacao) |  |
| EXT-T225-SIDECAR-007a | fontes-t225/openai-math/integral/007a.layout.txt.meta.md | 06e82f19a00239166fbba359edf448b04f6ef898652ab5ac1a5780786dd20137 | sidecar a atualizar (licenca; aviso de modificacao) |  |
| EXT-T225-SIDECAR-011a | fontes-t225/openai-math/integral/011a.layout.txt.meta.md | c9274950abcb92259f724f386151078198d93d403051406aa969d2f82ae3791e | sidecar a atualizar (licenca; aviso de modificacao) |  |
| EXT-T225-SIDECAR-011b | fontes-t225/openai-math/integral/011b.layout.txt.meta.md | c72abe6b3ef39e17f94846e25be27b7e0b815c2c71e67d507f33d6d8800a221f | sidecar a atualizar (licenca; aviso de modificacao) |  |
| EXT-T225-SIDECAR-011c | fontes-t225/openai-math/integral/011c.layout.txt.meta.md | f45d9edc8576d3f3caabf9af0166e7b8c2cd0d3cb524ffeed0536c096051e5d3 | sidecar a atualizar (licenca; aviso de modificacao) |  |
| EXT-T225-SIDECAR-012a | fontes-t225/openai-math/integral/012a.layout.txt.meta.md | 5af6921940975db4f3e19a75ba826c4b9b4bfecdfd089b8bd05f9196d3b2cab3 | sidecar a atualizar (licenca; aviso de modificacao) |  |
| EXT-T225-SIDECAR-021a | fontes-t225/openai-math/integral/021a.layout.txt.meta.md | 007d3ddff5bf0ad53a803d8e1c9b48f8d728207ce49404e45a14cbf188598f6c | sidecar a atualizar (licenca; aviso de modificacao) |  |
| EXT-T225-SIDECAR-026a | fontes-t225/openai-math/integral/026a.layout.txt.meta.md | 1b3a01c9e8753c323e06741e8daf05de84ccca4cedd8a29f4bd6017f84c8bee3 | sidecar a atualizar (licenca; aviso de modificacao) |  |
| EXT-T225-README | fontes-t225/README.md | a36aef0c249761a9cf790f696f06aaeb84293bbd64cfafcf5eca80040dd7d3d8 | README de fontes-t225, onde cabe o aviso global |  |

## Exclusoes

| caminho | motivo |
|---|---|
| fontes-legadas/, artigos/, research/objetivos/, REGISTRY | tarefa de aviso de licenca; nenhuma afirmacao cientifica envolvida |
| research/taxonomia/, research/schemas/ (exceto cabecalho e historico), papeis de outros atores, PAPEIS-derivados | normas de outros papeis; nao instruem esta execucao |
| fontes-t225/openai-math/integral/*.layout.txt (10 textos, 2477564 B somados por wc -c) | teto de 1000000 B (build recusou com 2855967 B); os bytes nao mudam e sao fixados por alvo_sha256 nos sidecars, que entram. A varredura de aviso foi feita na etapa 0 (ver Instrucoes) |
| fontes-t225/ (demais: comparator, excertos, lean-docs, portao, scripts, git, PDFs) | fora do alvo; so os 10 integrais, seus sidecars, README e LICENSE |
| research/tarefas/T-225..T-270 | acervo de outras tarefas; T-270 foi lida na etapa 0 so por precedente de sidecar de LICENSE |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
