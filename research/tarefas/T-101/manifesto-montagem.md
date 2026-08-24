---
id: montagem:T-101:a5a26873-4fd8-4b66-8bc4-a045b4f7ba4d
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-08-24
atualizado_em: 2026-08-24
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
tarefa_id: T-101
papel: agente-cientifico
tarefa_sha256: 0d9d9391a505c122e18862f4f74393f21cef0597d5bc55e9a0fe809d7bf9c03a
outbox: [resultado.md, codigo/gate-tautologia-cli.js, tabelas/saida-regressao.txt, como-regenerar.md]
outbox_opcional: [propostas.md]
---

# Plano automático de contexto — T-101

## Instrucoes

Proposta pelo executor de T-095, confirmada por agente-3. Motivo declarado: detector-tautologia-v2.js resolveu o regime mas nao o dominio; rodado sobre o dataset desta tarefa deu 11 campos e ZERO vereditos decisivos, porque a lista de formulas fechadas e um dicionario embutido nas linhas 87-91 sem entrada de linha de comando, e editar esse dicionario e escrita fora da outbox para todo executor — logo nenhum agente-cientifico consegue veredito decisivo do proprio ajuste, que e exatamente o que o passo 5 de toda tarefa desta linha manda fazer. CRITERIO DE MORTE: se o instrumento novo nao reproduzir os 8 corpos GF(q) e os 3 casos de representacao multipla (q = 25, 169, 289) que RES-T-095 secao 7.2 e 7.3 publicam, com os mesmos inteiros, ele nao substitui nada e a tarefa falha. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

### Escopo da implementacao

Esta e tarefa de **plataforma**, nao de pesquisa nova. `OP-346` e a origem do defeito e `T-101`
e a unica tarefa encontrada com o objetivo de aceitar candidata pela linha de comando; a busca
por `aceita candidata`, `formula candidata por argumento`, `linha de comando` e
`FORMULAS_FECHADAS` em `research/tarefas/` e `research/oportunidades/` nao encontrou tarefa
duplicada.

Implemente em `outbox/codigo/gate-tautologia-cli.js`. O executor nao esta autorizado a editar
`research/evidencias/detector-tautologia-v2.js`: o novo instrumento nasce na outbox e so outro
papel podera integra-lo depois. A CLI deve receber uma candidata declarada pelo usuario, sem
editar dicionario no fonte. A sintaxe pode ser uma expressao documentada ou um JSON de monomios,
mas precisa:

1. representar exatamente candidatas racionais em `q` e `a`, sem `eval`/`Function` sobre texto
   arbitrario e sem decidir igualdade por ponto flutuante;
2. contar `c_3` e `c_4` nos oito corpos `GF(r^e)` publicados em `RES-T-095` §§7.2-7.3;
3. enumerar todas as representacoes admissiveis `q=a^2+b^2` com `a` impar, `b` par, declarando
   a convencao de sinal;
4. comparar a candidata com a contagem por aritmetica exata e emitir o regime e o veredito sem
   confundir `continua valendo em nao-primo` com `e teorema novo`;
5. rejeitar argumento ausente, sintaxe invalida, variavel nao autorizada e denominador zero com
   codigo de saida nao-zero e mensagem acionavel.

### Regressao obrigatoria — o criterio de morte operacional

O comando documentado em `outbox/como-regenerar.md` deve gerar
`outbox/tabelas/saida-regressao.txt`. A regressao precisa reproduzir estes inteiros, provenientes
de `RES-T-095` §7.2 e recontados independentemente em `RC-T-095`:

| q | r^e | c3 | c4 |
|---:|:---:|---:|---:|
| 9 | 3^2 | 6 | 0 |
| 25 | 5^2 | 250 | 75 |
| 49 | 7^2 | 2156 | 2450 |
| 81 | 3^4 | 10260 | 21870 |
| 121 | 11^2 | 35090 | 118580 |
| 169 | 13^2 | 97006 | 462553 |
| 289 | 17^2 | 492456 | 4234428 |
| 361 | 19^2 | 963870 | 10483440 |

E precisa reproduzir os tres controles de representacao multipla da candidata de `c_4`:

- `q=25`: valores `100` e `75`; verdadeiro `75`;
- `q=169`: valores `473200` e `462553`; verdadeiro `462553`;
- `q=289`: valores `4248300` e `4234428`; verdadeiro `4234428`.

Inclua ao menos dois comandos de regressao na saida: a candidata `c_3`, livre de `a`, e a
candidata `c_4`, dependente de `a`. Se qualquer um dos oito pares de contagem ou qualquer um dos
tres pares de representacao divergir, declare `estado_execucao: falhou` por criterio de morte.
Teste tambem a CLI sem argumentos e com candidata invalida; ambos devem falhar de forma limpa.

### Proveniencia e limites

- `RES-T-095` e a especificacao primaria dos valores; `RC-T-095` e a recontagem independente.
- `detector-tautologia-v2.js` e o instrumento que deve ser sucedido, nao editado.
- o detector legado e a auditoria legada entram somente como precedencia historica. A entidade
  `STV-AUDITORIA-TAUTOLOGIA-C6-RESULTADO` esta em fase `preparada`, portanto `legacy/` e a origem
  autoritativa; nenhuma copia `research/linhagens/` dela entra.
- `codigo-gate-tautologia.js` de T-095 nao entra: `parseMarkdownFile` devolve metadado nulo e o
  resolvedor recusa fonte nativa de `research/` sem ID/propriedade. Isto nao fica silencioso em
  `Exclusoes`. O algoritmo e os resultados necessarios estao integralmente descritos em
  `RES-T-095` e contra-auditados em `RC-T-095`; o novo instrumento deve ser uma implementacao
  independente desses contratos.

Nao proponha pesquisa nova. O `resultado.md` deve declarar estado de execucao, rigor, comandos,
saidas, limites e exatamente quais casos da regressao passaram.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade |
|---|---|---|---|
| SRC-BRAIN-REGISTRY | legacy/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |
| SRC-BRAIN-STATE | legacy/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |
| SRC-BRAIN-RETRACTIONS | legacy/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |
| research.manifesto | research/MANIFESTO.md | bd653976788a6836a9930af55b3a951609d752e89f1e9ecb7dca0391d1c6b653 | perfil normativo e papel |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | c0eae04d9ac7282f204d5297631b5d9852fe181d8d4326cd82420301aa053ae1 | perfil normativo e papel |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 66a2fc0d49eca0ff1044cb763f7f240fbc4e929ec5138ff223935dcad9562864 | perfil normativo e papel |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | e25943cc318d37432232b54c1267618fba901361c8872294c8dded4ce8d95732 | perfil normativo e papel |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | 7d48ba5dcc613a7e44342ae89e4d8f56b92d2254e5de90b935cf7866b6f3d4ff | perfil normativo e papel |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | perfil normativo e papel |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 46d1d07e25884b403c8c3e936591cafd7c88a70686b76a48b84fad3856d3bae3 | Wikilink normativo de research/MANIFESTO.md |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 4e13b60ae68558cfb33ed00454b57d32c3043a1b0bdebc4009afebc5e756d752 | Wikilink normativo de research/taxonomia/aliases-legado.md |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | e6b7c219f8fe63518706e3c2a08d814f11d41e3f36edf808346758da50e260c0 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 7fcd35698fcbd69100190abe21508e97d8cab19254d9bd5f69c38a0c9ab13e80 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | 6107f18ff7e9f251bfda77aab1bdd6710c756fa4625070c65fc77d3ae940ab92 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | 8a8ef817dc9a4a82af63a6b80cda92f944c39e5eba02f8236f4673393e5f2043 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 130ccb3ac16d3025155666d66e90ea13584025ae2aa6de26c5328db6f8c730ce | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |
| research.evidencias.detector-tautologia-v2 | research/evidencias/detector-tautologia-v2.js | 9f3377710c1dc027766c5f4cdfd380e83d786d7764fae8a9a33abeef8a3c15d0 | instrumento atual com dicionario embutido que a tarefa deve suceder |
| RES-T-095 | research/tarefas/T-095/outbox/resultado.md | b09f55723f1b52bd499448654a01fa096ecce083ee85fe69446553426285f6cf | especificacao primaria dos oito corpos GF(q), formulas e tres representacoes multiplas |
| RC-T-095 | research/revisoes/RC-T-095-entrega-sobrevive-a-recontagem-independente-em-21-primos-e-a.md | e3386ecf578b77855423edeecac74c84a0891231585d9511b529289231098f87 | recontagem independente dos oito corpos e dos tres casos decisivos |
| OP-346 | research/oportunidades/OP-346-o-detector-de-tautologia-que-t-095-nomeia-mede-polinomialida.md | a7e007966e687da0a375a0ea98cd0c6569e797fbc663fa047dc2dc4309570e0a | defeito de dominio e de entrada que originou esta correcao |
| LEGACY-DETECTOR-TAUTOLOGIA-POLINOMIAL | legacy/labs/sato_tate_vertical_cliques/validacoes/detector_tautologia_polinomial.js | d4441e83e84dd3dd99fae796db20ff06a7bf115c889965064f8cf013f95db07e | precedencia: detector legado mede polinomialidade de coluna, objeto diferente |
| STV-AUDITORIA-TAUTOLOGIA-C6-RESULTADO | legacy/labs/sato_tate_vertical_cliques/validacoes/auditoria_tautologia_c6_resultado.md | 42c878b67768c5398538f2b9d40ed7c05f6fb3585a16fb36bc8153c9f2c4c2dd | fonte legada autoritativa da auditoria de tautologia, fase preparada |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/T-095/outbox/codigo-gate-tautologia.js | fonte nativa sem research-meta/ID; o resolvedor de propriedade nao pode congela-la. RES-T-095 e RC-T-095 carregam a especificacao e os valores completos para implementacao independente |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
