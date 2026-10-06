---
id: montagem:T-191:ca16c522-a046-47e4-b958-ff55d25e2315
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-23
atualizado_em: 2026-10-06
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-191
papel: agente-cientifico
tarefa_sha256: 0ae783dd622288d944775ad0d8368a3810ad9443e892e480fa7aadcba7a7185e
tarefa_contrato_sha256: 01272f13e348aba2df8164ec72b3a5586563912a05815842c4e611847a147fab
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-191

## Instrucoes

Proposta pelo executor de T-172, confirmada por agente-3. Motivo declarado: sem um lugar vivo para `RE_B2`, cada nova tarefa que precisar do vinculo OP-tarefa (o `--migrar` do passo 4 de `RES-T-170` secao 8, por exemplo) tem de descobrir de novo que a regex de producao (`oportunidade-em-tarefa-sem-desfecho.js`) fica congelada por decisao e reimplementar a tolerancia a grifo, ou copia-la de um outbox de tarefa concluida — o que `medir-orfas-v2.js` (T-167) e este proprio script ja fazem, e e exatamente a duplicacao que um modulo compartilhado evita. CRITERIO DE MORTE: falha se o instrumento instalado nao reproduzir os mesmos 41 de 41 medidos aqui sobre o acervo no momento da instalacao (numero pode mudar com o acervo; o teste e reproduzir a FORMULA, nao o numero fixo), ou se `npm test` cair depois de instalado. NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Remontagem de 2026-10-06 (agente-4), depois do bloqueio por OP-766

Transcrito do motivo do evento `research/tarefas/T-191/eventos/000007-tarefa-transicao.md` (sha256 `5b316a902d9cb669afdecb935e9d02f6dd05b3c425dde08b2dbfb8796691f4fa`, ator `agente-1` como diretor), que reabriu a tarefa sem mudar o contrato. O que ele instrui a entrega, e que esta montagem adota como escopo:

1. **Entrega e candidato, nao instalacao.** O modulo (nome sugerido `vinculo-oportunidade-tarefa.js`) e o teste dele vao em `outbox/codigo/*.js`. Instalar em `research/ferramentas/` fica com quem tem autoridade sobre essa pasta (precedente `T-161`; `zelador.md` §2). Esta tarefa nao escreve fora da `outbox/`.
2. **A formula e medida sobre o acervo vivo do dia** (`research/oportunidades/**` e `research/tarefas/*/`), lido sem escrita pelo script da outbox, como `T-172` fez (ver `Exclusoes`). O criterio de morte compara a FORMULA, nao o numero fixo 41: a entrega roda o calculo de `RES-T-172` §2 (`medir-vinculo-b2-full-acervo.js`, congelado) e o candidato sobre o MESMO acervo no MESMO instante, e publica os dois numeros e a diferenca par a par.
3. **`npm test` roda com o candidato aplicado numa COPIA** da arvore (fora do repositorio, no diretorio temporario da sessao), nunca no vivo; publique o comando, a contagem de testes e o exit code, e tambem `npm test` na copia SEM o candidato, como linha de base.
4. **Restricao de `OP-752` (aceita; conserto atribuido a T-191, absorve `OP-751`):** o casamento da regex fica limitado a secao `## Decisão` (ou `## Decisao`) da oportunidade, ou ao `.log.md` companheiro, e nao ao texto inteiro. Controle negativo obrigatorio: `OP-751 -> T-050` (frase de exemplo na secao `## Oportunidade`) NAO pode sair como vinculo. Medir quantos pares o recorte por secao perde em relacao a `RE_B2` sobre o texto inteiro e classificar cada par perdido (falso positivo removido x verdadeiro perdido), sem decidir a classificacao antes de ver o par.
5. **`npm test` cobre o consumidor.** `research/testes/operacao.test.js` (sha256 `e1fb7624609a30a82cf97200aa1bac0edb061e87b99218e59b4ec3971ce76808`, 418158 bytes por `wc -c`, fora do bundle por teto) tem um teste de `medirNaoAplicado` (linhas 2212-2251) cujo vinculo e no sentido TAREFA -> OP: a fixture grava `tarefa.md` de `T-100` com o corpo `"# T-100\n\nOportunidade de origem: OP-001.\n"` e de `T-200` com `"...OP-002.\n"`, sem carimbo nenhum nas oportunidades, e afirma `r.itens[0].situacao` casando `/T-100 ja e \`falhou\`/` e `r.itens[1].situacao` casando `/T-200 viva/`. Hoje `retrospectiva.js` resolve isso com `corpo.includes(o.id)` sobre `tarefa.md` (linhas 995-1010 do arquivo congelado). Se o candidato trocar ou somar o sentido OP -> tarefa no consumidor, esse teste e o que `npm test` vai exercitar; a decisao e da etapa 1, e o resultado vai medido, nao suposto.
6. **Saidas:** `resultado.md` com pre-registro (hipotese, predicao, criterio de sucesso e de morte) escrito ANTES de medir; script de medicao em `outbox/codigo` com `module.exports` e guarda `require.main === module`; digests `sha256` (LF) dos artefatos da outbox.
7. **`package.json` nao congela (defeito conhecido de `montar-contexto.js`, alvo de `T-203`, hoje `bloqueada`): a linha de `Arquivos` fica e sai como referencia nao resolvida, declarada abaixo.** Transcrito aqui o que a etapa 1 precisa, do arquivo com sha256 `689dadb9e128413775f519447f11e9befe96159ef52540daaa6f3633a669a321` (`sha256sum package.json`, 2026-10-06): `scripts.test` = `node test/run.js`. Nenhum outro campo de `package.json` e usado pela tarefa.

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
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 10e3a28e0dbe2062632443d8c255f3f7f9e1240095b07f488b3f0276a6009dbb | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | c000dc683daf0a028426462ab088a8856a6d1afae2171d46ee518f49f34be592 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 65b6f57bf3f2d0f844fa7b3b23151eba3447c6c43cea01ee3760b798c7ccf0c8 | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 7ec6767b47386bef7e17a34b58fce39b7b18407553b95c96edd8bf698f127b0d | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | 2eb964914fa488abd383572650bd8be9625496d28b8c6ba8d9abc42d78cd2267 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |

| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | 58f89ff4229962fae59431cae548193f4da52a3bf5f763bee4f553f38479b6b8 | fonte e controle da instalacao T-191 |  |
| artefato:research/tarefas/T-172/outbox/resultado.md | research/tarefas/T-172/outbox/resultado.md | a8ba68896b5d259bcb259aa598bb763d992861e598e25f793f0c6dc678f24a9e | fonte e controle da instalacao T-191 |  |
| artefato:research/tarefas/T-172/outbox/codigo/medir-vinculo-b2-full-acervo.js | research/tarefas/T-172/outbox/codigo/medir-vinculo-b2-full-acervo.js | d1d4c4701a16662512e6aa5027594b0660ca1737b62e37197568a57d13d1a264 | fonte e controle da instalacao T-191 |  |
| artefato:research/tarefas/T-170/outbox/resultado.md | research/tarefas/T-170/outbox/resultado.md | 69f102c0d535a694770839b7fc87cdeceea7078098cdfe4aec376462a05bb864 | fonte e controle da instalacao T-191 |  |
| artefato:research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js | research/tarefas/T-167/outbox/codigo/medir-orfas-v2.js | e01bfec244e528d7cbeb5da618b0470c17d5179d92c032d0af015e5e8f94cea0 | fonte e controle da instalacao T-191 |  |
| research.evidencias.oportunidade-em-tarefa-sem-desfecho | research/evidencias/oportunidade-em-tarefa-sem-desfecho.js | b342cdbb935772f0913dcee7bce2fd891695e153e5b548374843ddaa0c3e3aef | fonte e controle da instalacao T-191 |  |
| OP-752 | research/oportunidades/OP-752-re-b2-ja-casa-vinculo-semanticamente-errado-no-acervo-de-hoj.md | f043786766956534172de4571e8555ca9d097c36f44183d86c698e4e864e9ceb | fonte e controle da instalacao T-191 |  |
| OP-751 | research/oportunidades/OP-751-re-b2-so-checa-t-nnn-existente-nao-se-e-o-vinculo-semanticam.md | 6125c5a7d97ee6691e9fb3ea2b8b89526b4d020504f3ae9c9a09e9258d046150 | fonte e controle da instalacao T-191 |  |
| OP-766 | research/oportunidades/OP-766-t-191-bundle-congelado-omite-corpus-e-ambiente-de-teste-exig.md | 3bd75c4f1fe3f7eda2c2aa1c97c5a2425b7ff558e6dd30e0ebb4cccc81db4424 | bloqueio anterior desta tarefa e motivo da remontagem |  |
| research.pacote.npm | package.json | 689dadb9e128413775f519447f11e9befe96159ef52540daaa6f3633a669a321 | define o comando `npm test` (`node test/run.js`) exigido pelo criterio de morte |  |

| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | dependencia estatica do consumidor |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | 0a58e4cc682c1ed74b146135da273e1f2cb5f5e8c0943070c8ff674611c59f49 | dependencia estatica do consumidor |  |
| research.ferramentas.revisao-critica | research/ferramentas/revisao-critica.js | 37e8be1dd6eb89f63edaf84d9c9093d11444979220e8511776d022c6a44f28f5 | dependencia estatica do consumidor |  |
| research.ferramentas.labs | research/ferramentas/labs.js | 32a8bd5a0aec4852cec9e72d4cce70582b102c78e3af700526a6faee219702a6 | dependencia estatica do consumidor |  |
| research.ferramentas.oportunidades | research/ferramentas/oportunidades.js | a5e79c0a2104570559b67460ecc096db18affca1fa35237b44d918cff48ce2a6 | dependencia estatica do consumidor |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/lease.js | dependencia transitiva do runtime da ferramenta; nao altera a logica do vinculo OP-tarefa medida nesta entrega |
| research/ferramentas/papeis.js | dependencia transitiva do runtime da ferramenta; nao altera a logica do vinculo OP-tarefa medida nesta entrega |
| research/ferramentas/catraca-normativa.js | dependencia transitiva do runtime da ferramenta; nao altera a logica do vinculo OP-tarefa medida nesta entrega |
| research/ferramentas/propor.js | dependencia transitiva do runtime da ferramenta; nao altera a logica do vinculo OP-tarefa medida nesta entrega |
| research/ferramentas/montar-contexto.js | dependencia transitiva do runtime da ferramenta; nao altera a logica do vinculo OP-tarefa medida nesta entrega |
| research/ferramentas/historico.js | dependencia transitiva do runtime da ferramenta; nao altera a logica do vinculo OP-tarefa medida nesta entrega |
| research/ferramentas/evidencia.js | dependencia transitiva do runtime da ferramenta; nao altera a logica do vinculo OP-tarefa medida nesta entrega |
| research/ferramentas/zeladoria.js | dependencia transitiva do runtime da ferramenta; nao altera a logica do vinculo OP-tarefa medida nesta entrega |
| research/oportunidades/** (exceto OP-751, OP-752 e OP-766, congeladas acima) | classe inteira: e o corpus AO VIVO que o criterio de morte manda medir "sobre o acervo no momento da instalacao" (1711 arquivos em 2026-10-06, contados por `ls research/oportunidades` com `wc -l`). Congelar copia estouraria o teto de 1000000 bytes (`DEFAULT_MAX_BYTES = 1_000_000`, montar-contexto.js linha 22) e desincronizaria a medicao do estado real; a etapa 1 le o acervo vivo, SEM ESCRITA, com os instrumentos congelados em `arquivos/` e o candidato da outbox, como `T-172` declarou na linha 171 do seu `manifesto-montagem.md` |
| research/tarefas/*/tarefa.md e research/tarefas/*/eventos/** (vivos) | mesmo motivo: o lado "tarefa existe / estado da tarefa" do vinculo e lido ao vivo, sem escrita, no instante da medicao |
| test/** e research/testes/** (arvore viva de `npm test`) | `npm test` e exigido pelo criterio de morte contra a arvore viva (`node test/run.js`, definido em `package.json` congelado acima), rodado numa COPIA da arvore com e sem o candidato, como RES-T-170 §1 e RES-T-183 rodaram `npm test` sem congelar `research/` inteiro. `research/testes/operacao.test.js` sozinho tem 418158 bytes (`wc -c`) e nao cabe no teto; o trecho que exercita o consumidor (`medirNaoAplicado`, linhas 2212-2251) esta transcrito em `Instrucoes` item 5 com o sha256 do arquivo |
| research/tarefas/T-191/eventos/000007-tarefa-transicao.md | estado da propria tarefa; o motivo que instrui esta remontagem esta transcrito em `Instrucoes` com o sha256 do evento |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| research.pacote.npm (package.json) | `montar-contexto.js build` acusa "entidade ausente do manifesto de propriedade e caminho fora de legacy/ ou obsidian/": arquivo da raiz, nascido neste repositorio, sem entidade em `propriedade.md` — defeito da ferramenta registrado em `T-203` (OP-609, OP-771), nao conflito de posse. Nao bloqueia: o unico campo usado (`scripts.test`) esta transcrito em `Instrucoes` item 7 com o sha256 do arquivo |
