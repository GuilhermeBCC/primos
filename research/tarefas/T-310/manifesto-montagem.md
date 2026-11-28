---
id: montagem:T-310:1bc98aaa-93d4-4b1a-8c93-e03bec9a2cd6
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-11-27
atualizado_em: 2026-11-27
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-310
papel: agente-cientifico
tarefa_sha256: c456976ea16a35f2690c6d814dc15dc759851cb95415621af99b205b64a8e87e
tarefa_contrato_sha256: 98d1f21f91568df247ef2cdc104d5c26890ac88498d3c1834669939a99142bc1
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-310

## Instrucoes

ORDEM DO DONO (chat, 2026-11-27, via planejador-OP1020-s1): "pode seguir com OP-1020". O contrato completo esta em tarefa.md, secao EXIGENCIAS DO PLANEJADOR (8 itens), e vale integralmente. Resumo operacional: (1) copia verbatim em commit fixo 215d34f3e54ac2151a866002fdbe6243a6a04631 (master de google-research/google-research resolvido em 2026-11-27, committer.date 2026-11-27T16:02:20Z) para fontes-t310/google-research-cogentic/, feita na etapa 0; (2) ler o CORPO dos dois extratos (pdftotext 4.00; 54 p. e 59 p.), marcador [LIDO - secao/teorema] por afirmacao; ausencia so com motor, denominador e controle positivo; (3) comparar por afirmacao com o Objetivo 3 (OBJETIVOS.md l.33-37, bloco do dono, sem editar) e declarar superado, complementado ou intocado, sem exagero; (4) numeros de comparacao so por script em outbox/codigo/*.js com constante e fonte declaradas (a constante 1,923 do GNFS so e verificada se lida; o paper integer_factorization cita (64/9)^(1/3) na secao 1.1); (5) nota para OBJETIVOS.md so como proposta em outbox/propostas.md; (6) NAO compilar Lean, NAO ler as outras 8 pastas; (7) vocabulario: "o paper afirma", nao "esta provado"; nao promover claim. Criterio de morte (tarefa.md): morre se, lido o corpo, nenhum enunciado dos dois papers tocar afirmacao do Objetivo 3 ou de claim ligado a ele.

DECLARACAO DE LEITURA ANTERIOR AO CONGELAMENTO: durante a aquisicao das copias o montador leu, nos extratos, o abstract e as secoes 1.1 a 1.3 do paper integer_factorization (Teorema 1.1, Observacao 1.2) e o abstract e a secao 1.1 do paper deterministic_factoring_l34, e contou ocorrencias de termos (Fermat, Lehman, semiprime, Lenstra, Pomerance, RSA, cryptograph, practical) nos dois extratos. Nenhuma conclusao sobre o Objetivo 3 foi formulada; a leitura do corpo, a comparacao e o veredito acontecem so apos o congelamento. Sobre o repositorio, research/ferramentas/busca-literal.js (motor rg-harness, ripgrep 14.1.1) foi rodada na etapa 0 para fatorador_crt (research + fontes-legadas: 28360 arquivos varridos, 94 ilegiveis, 27 hits em 25 arquivos), para Fermat, semiprimo e Cayley (research/{linhagens,labs,evidencias,avaliacoes,objetivos,revisoes} + fontes-legadas/brain: 3079 arquivos varridos, 5 ilegiveis; 37, 295 e 23 hits) e para fatora e RSA em REGISTRY, STATE, RETRACTIONS e research/objetivos (5 arquivos, 4 hits; em REGISTRY so a linha 72, de artefatos, sem ligacao a fatoracao). Resultado: zero hits para estas consultas em claim com C-ID ligado a fatoracao; isso NAO estabelece que nenhum claim existe.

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
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | be4d79e2bec5b386b87d75c206fc728d45d93d673f120df13755ef63da0529e3 | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 59139b2f8c9a1db5b9335dc75f98424845a91cf229f1466a08496e92dc251899 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| EXT-T310-IF-README | fontes-t310/google-research-cogentic/integer_factorization/README.md | e2a8087f532b5cb2da218b2a5a316292f6283353d791dbc2d8ff5e9dbf113104 | README do paper integer_factorization (commit 215d34f3e54a), copia verbatim; licenca CC-BY-4.0 declarada |  |
| EXT-T310-IF-README-META | fontes-t310/google-research-cogentic/integer_factorization/README.md.meta.md | b626423fd78bb26288a324ca667b20027d53758d624e5e0f58732845d6c2e586 | sidecar: sha256, comando de recuperacao, licenca |  |
| EXT-T310-IF-PAPER-EXTRAIDO | fontes-t310/google-research-cogentic/integer_factorization/paper.extraido.txt | 480708e61c87b414d26f10eef1d42cfb650e19a0e5a9873d182b9a58f4057c0c | texto integral de paper.pdf (54 p.) por pdftotext 4.00; unica via de leitura do corpo no bundle |  |
| EXT-T310-IF-PAPER-EXTRAIDO-META | fontes-t310/google-research-cogentic/integer_factorization/paper.extraido.txt.meta.md | 10cd86d7c9e5882b0e001e2f2895f17e36bb528b16458fb2e340471e82a68e79 | sidecar do extrato |  |
| EXT-T310-IF-PDF-META | fontes-t310/google-research-cogentic/integer_factorization/paper.pdf.meta.md | 0ed4f3c06f94dafd514cdeda8af04daeeb3ba8ce90d25014d86949b7c9d25369 | sidecar do PDF (sha256 do PDF binario, que nao entra no bundle) |  |
| EXT-T310-DF-README | fontes-t310/google-research-cogentic/deterministic_factoring_l34/README.md | ca9dab30f609066d77fd2cd5a8fb158c04f6e6611cb491b0d8541d3c01f8f59d | README do paper deterministic_factoring_l34 (commit 215d34f3e54a), copia verbatim; licenca CC-BY-4.0 declarada |  |
| EXT-T310-DF-README-META | fontes-t310/google-research-cogentic/deterministic_factoring_l34/README.md.meta.md | bf67aac77e40df226ed6ec98408d398a7886c8d652ee6bfbb3686740d4f0ec88 | sidecar: sha256, comando de recuperacao, licenca |  |
| EXT-T310-DF-PAPER-EXTRAIDO | fontes-t310/google-research-cogentic/deterministic_factoring_l34/paper.extraido.txt | 26e6a9cd92f19d13aee3105a25c3c547a03d1b21c377981048f8195dbbf12d3d | texto integral de paper.pdf (59 p.) por pdftotext 4.00; unica via de leitura do corpo no bundle |  |
| EXT-T310-DF-PAPER-EXTRAIDO-META | fontes-t310/google-research-cogentic/deterministic_factoring_l34/paper.extraido.txt.meta.md | c9913bd2768515c85d76a209bd71babbf5598ef7f1a7123f9f120634fba815e8 | sidecar do extrato |  |
| EXT-T310-DF-PDF-META | fontes-t310/google-research-cogentic/deterministic_factoring_l34/paper.pdf.meta.md | e9c9568cd717faa549f0c2f4d11ffc0d885b0f535631d8287f66ec7aa8fc2ec1 | sidecar do PDF (sha256 do PDF binario, que nao entra no bundle) |  |
| research.objetivos.v1 | research/objetivos/OBJETIVOS.md | df6ff6a55871b8de183875d701276415bf8396550e7fe6d825703e98ec8267e0 | Objetivo 3 (bloco do dono, linhas 33-37); lido sem editar |  |
| SHD-CRT-VS-SIEVE-LEGADO | fontes-legadas/brain/shared/referencias/fatoracao_hibrida_crt_vs_sieve.md | 5d3fef5711b748d4451613fcda0149bcc0ffc13f9ca0c587a9d3f12b4c41ae7a | origem legada autoritativa (fase preparada): experimento CRT vs sieve, 95,2% na linha 51 |  |
| SHD-LICOES-GNFS-LEGADO | fontes-legadas/brain/shared/teorias/licoes_gnfs_matrioska.md | a2744bad540264904d09240a313f50701bd05f0f47209e92a48793c93e0ddac5 | origem legada autoritativa: O(sqrt N) na linha 3 |  |
| SHD-GF2-LEGADO | fontes-legadas/brain/shared/teorias/fatoracao_sistema_booleano_gf2.md | 0b6a725f95a1e0e26ca4ee0082db570172c2514760abcda4ccbf2d1c15e62688 | origem legada: fatoracao primorial base-30 como sistema GF(2) |  |
| OP-1020 | research/oportunidades/OP-1020-google-research-cogentic-gemini-4-publicou-fatoracao-incondi.md | f9607779b42ee003e87cf76dde19ef903daed6eac2537442f7da7e161eb4233e | oportunidade de origem (texto integral) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| fontes-t310/google-research-cogentic/*/paper.pdf | binario: o bundle congela texto; o corpo entra pelo extrato paper.extraido.txt (sha256 do PDF no sidecar paper.pdf.meta.md) |
| fontes-t310/google-research-cogentic/*/*.log.md, *.meta.log.md | historicos append-only das copias; proveniencia, nao conteudo cientifico |
| research/linhagens/shd/SHD-fatoracao-hibrida-crt-vs-sieve.md, SHD-licoes-gnfs-matrioska.md, SHD-fatoracao-sistema-booleano-gf2.md | migracao fase preparada: o legado e autoritativo (AGENTS.md 4, propriedade.md); incluir os dois lados seria dual-write |
| research/linhagens/ccl/CCL-*.md e fontes-legadas/brain/concluidas/dominios_primoriais_amplos/ (hits de semiprimo em 69 arquivos) | classificacao aritmetica de semiprimos em dominios primoriais (cruzamento quadratico, portais), nao algoritmo de fatoracao; julgamento pelo caminho e pelo trecho devolvido pela busca; NAO lidos em profundidade |
| research/tarefas/T-044,T-136,T-141,T-225,T-228,T-231,T-237,T-242,T-270,T-275,T-276,T-282 (bundles) | copias congeladas de OBJETIVOS.md/README citando fatorador_crt; duplicam as fontes ja incluidas |
| research/avaliacoes/pequalnp-lemas-2026-11-23, arxiv-labs-2026-11-24, mapa-primos-grafos-2026-11-24; research/labs/ecdlp-orbit-investigation/lab.md; research/evidencias/cliques-multiplo-de-p.js; research/linhagens/{ipr,prp,psq,stv} | hits de Fermat ou Cayley, julgados pelo caminho (clique, ECDLP, RH), sem relacao aparente com fatoracao de semiprimos; NAO lidos em profundidade |
| fontes-legadas/brain/propostas_arquivadas/P-004_motor_v58_estado_atual/V58_MOTOR_COMPLETO.md, fontes-legadas/brain/pesquisas/teoria_rh/ | hit de Fermat em contexto ECDLP/RH; nao lido em profundidade |
| fontes-legadas/brain/shared/teorias/spoke_bit_original.md | hit de Cayley (SpokeBit, Objetivo 1); nao lido em profundidade |
| fontes-legadas/brain/objetivos/O-03_fatoracao_semiprimos.md | STATE.md l.29 aponta para este caminho; nao declarado em fontes-legadas/ (propriedade.md); ausencia nao prova inexistencia (AGENTS.md 4) |
| codigo/fatorador_crt_omp.c, codigo/v32_rsa_cuda.cu (OBJETIVOS, Prova de Codigo) | nao declarados em fontes-legadas/; o numero 95,2% nao e reproduzido por codigo do bundle; a leitura e de documento, nao de execucao |
| os PDFs binarios dos dois papers e as outras 8 pastas de cogentic_research_papers/ | fora do contrato (exigencia 6 do planejador) |
| Wikilink normativo (19 arquivos, 19 origens) | retirados do plano automatico para caber em 1000000 bytes com os extratos dos papers; o papel agente-cientifico.md e as normas diretas permanecem; o executor nao os le |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
