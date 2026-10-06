---
id: montagem:T-221:027cc096-2eae-41a5-8669-af0e3c3f1bdb
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-06
atualizado_em: 2026-10-06
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-221
papel: agente-cientifico
tarefa_sha256: a3c05f207c619171c42fe53a2cb9fcc9e9e2f8363bfe7f03997ffd0f882d94ba
tarefa_contrato_sha256: 21ad16651957bfa3c1c34c1f5ad2984701d676a2737a0d1cd6fa2a3276020c46
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-221

## Instrucoes

Proposta pelo executor de T-191, confirmada por agente-3. Motivo declarado: RES-T-191 entrega o modulo como candidato isolado; o consumidor le hoje o sentido inverso (`corpo.includes(o.id)` sobre `tarefa.md`), e trocar o sentido muda o que a retrospectiva imprime, entao e medicao propria e nao ajuste desta entrega CRITERIO DE MORTE: falha se `npm test` cair (em especial o teste "retrospectiva: 'nao aplicado' acha achado antigo cuja tarefa ja morreu" de research/testes/operacao.test.js, cuja fixture usa so o sentido TAREFA -> OP), ou se alguma OP passar a apontar para tarefa diferente da que o carimbo na `## Decisão` nomeia NAO promover claim e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Montagem de 2026-10-06 (agente-1): escopo que esta montagem adota

1. **O modulo nao esta instalado, e a tarefa nao o instala.** `vinculo-oportunidade-tarefa.js` existe so em `research/tarefas/T-191/outbox/codigo/` (T-191 `concluida`, outbox imutavel), congelado abaixo com o teste dele. `research/ferramentas/vinculo-oportunidade-tarefa.js` nao existe no disco no instante da montagem (`ls research/ferramentas/vinculo-oportunidade-tarefa.js` -> "No such file"). A entrega e **candidato**: uma copia modificada de `retrospectiva.js` em `outbox/codigo/retrospectiva.js` que faz `require("./vinculo-oportunidade-tarefa")`, para ser instalada ao lado do modulo por quem tem autoridade sobre `research/ferramentas/` (mesmo rito de T-191, RES-T-191 secao 5). Nada no vivo e editado.
2. **O que mudar, e o que nao mudar.** `medirNaoAplicado` (l.980-1036 do `retrospectiva.js` congelado; laco TAREFA -> OP em l.996-1005) passa a resolver o vinculo de cada OP parada pelo carimbo OP -> tarefa quando a OP tem carimbo, e mantem `tarefa.md` citando `OP-NNN` como segundo sinal quando nao tem. A fixture do teste existente (item 5) passa objetos de OP **sem** texto e sem caminho de arquivo; o candidato tem de continuar passando nela. Como o consumidor obtem o texto da OP (hoje `medir`, l.530-538, monta objetos so com campos de cabecalho) e decisao da etapa 1, pre-registrada.
3. **`OP-855` (aberta, `papel_alvo: agente-cientifico`) e entrada, nao detalhe.** O braco `.log.md` do modo `"decisao"` do candidato produz 2 pares falsos no acervo de 2026-10-06 (`OP-752 -> T-050`, `OP-577 -> T-001`; RES-T-191 secao 3). O criterio de morte desta tarefa compara o vinculo usado contra **o carimbo na `## Decisão`**; se o consumidor usar o log, a etapa 1 mede se algum par so-de-log alcanca as OPs que `medirNaoAplicado` le (as de `origem` com prefixo `retrospectiva:`). A regra (com ou sem log; o que fazer com mais de um T-NNN carimbado) e fixada no pre-registro ANTES de medir.
4. **Medicao sobre o acervo vivo do dia, sem escrita** (`research/oportunidades/**` e `research/tarefas/*/tarefa.md`, ver `Exclusoes`): rodar `medirNaoAplicado` congelado e o candidato sobre o MESMO conjunto de OPs e tarefas no MESMO instante, publicar total de itens, e a situacao par a par (antes x depois) de cada item cuja situacao mudar, com a OP, o T-NNN do carimbo e o T-NNN da citacao em `tarefa.md`. Controle do criterio de morte: para cada item, conferir que a tarefa nomeada pelo candidato e a do carimbo na `## Decisão` quando ele existe. A lista de tarefas com status vem de `listTasks` (`research/ferramentas/tarefas.js`, congelado) sobre a raiz viva.
5. **Teste do consumidor, transcrito.** `research/testes/operacao.test.js` (sha256 `e1fb7624609a30a82cf97200aa1bac0edb061e87b99218e59b4ec3971ce76808`, 418158 bytes por `wc -c`, fora do bundle por teto) tem o teste "retrospectiva: 'nao aplicado' acha achado antigo cuja tarefa ja morreu" (l.2212-2251, lido por `sed -n 2205,2255p`). A fixture cria numa raiz temporaria `T-100/tarefa.md` = `"# T-100\n\nOportunidade de origem: OP-001.\n"` e `T-200/tarefa.md` = `"# T-200\n\nOportunidade de origem: OP-002.\n"`; `tarefas = [{ id: "T-100", status: "falhou" }, { id: "T-200", status: "executando" }]`; `agora = Date.parse("2026-08-25T00:00:00Z")`; `ops` = OP-001 `em_tarefa` origem `retrospectiva:bloqueios-abertos (2026-08-12)`, OP-002 `em_tarefa` `retrospectiva:labs-sem-objeto (2026-08-20)`, OP-003 `aberta` `retrospectiva:fila-parada (2026-08-24)`, OP-004 `encerrada` `retrospectiva:ja-resolvida (2026-08-12)`, OP-005 `aberta` `T-034 proposta do executor` — objetos so com `id`, `estado`, `origem`. Asercoes: `total_marcadas === 4`; ids dos itens `["OP-001","OP-002","OP-003"]`; `itens[0].idade_dias === 13`; `itens[0].chave === "bloqueios-abertos"`; `itens[0].situacao` casa `/T-100 ja e \`falhou\`/`; `itens[1].situacao` casa `/T-200 viva/`; `itens[2].situacao` casa `/triagem/`; e `medirNaoAplicado([ops[3], ops[4]], ...)` da `itens` vazio e `total_marcadas === 1`. Unicos usuarios de `medirNaoAplicado`/`nao_aplicado` fora do proprio arquivo: `research/testes/operacao.test.js` e `research/evidencias/oportunidade-em-tarefa-sem-desfecho.js` (`grep -rln "nao_aplicado\|medirNaoAplicado" research/testes test research/ferramentas research/evidencias`).
6. **`npm test` numa COPIA da arvore** (no scratchpad da sessao, nunca no vivo), com o candidato aplicado (modulo de T-191 em `research/ferramentas/`, `retrospectiva.js` candidato no lugar do vivo) e sem ele, como linha de base; publicar comando, contagens e exit code, e o `diff` dos conjuntos de falhas. RES-T-191 secao 4 mediu 3 falhas preexistentes na linha de base (`T-174 E3.7`, `E3.8`, `nucleo.test.js:236`); o criterio de morte e sobre o que o candidato muda, e o resultado vai medido, nao suposto. Se a etapa 1 acrescentar teste do sentido OP -> tarefa, ele vai em `outbox/codigo/*.js` e a linha correspondente em `test/run.js` (`ARQUIVOS`, l.19) e aplicada so na copia.
7. **`package.json` nao congela** (mesmo defeito de `montar-contexto.js` declarado em T-191, alvo de `T-203`): a linha fica e sai como referencia nao resolvida. Transcrito do arquivo com sha256 `689dadb9e128413775f519447f11e9befe96159ef52540daaa6f3633a669a321` (`sha256sum package.json`, 2026-10-06): `scripts.test` = `node test/run.js` (`grep -n '"test"' package.json`, l.7). Nenhum outro campo e usado.
8. **Saidas:** `resultado.md` com pre-registro (hipotese, predicao, criterio de sucesso e de morte) escrito ANTES de medir; script de medicao em `outbox/codigo` com `module.exports` e guarda `require.main === module`; digests `sha256` (LF) dos artefatos da outbox.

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
| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | 58f89ff4229962fae59431cae548193f4da52a3bf5f763bee4f553f38479b6b8 | consumidor a ligar (medirNaoAplicado) e base do candidato |  |
| artefato:research/tarefas/T-191/outbox/codigo/vinculo-oportunidade-tarefa.js | research/tarefas/T-191/outbox/codigo/vinculo-oportunidade-tarefa.js | 8c4706ec5c6b60b97d8224ed2edeedea8bc52d8dec11759f0bda10ef40ba8b55 | modulo candidato de T-191 (concluida), nao instalado |  |
| artefato:research/tarefas/T-191/outbox/codigo/vinculo-oportunidade-tarefa.test.js | research/tarefas/T-191/outbox/codigo/vinculo-oportunidade-tarefa.test.js | 1acaf3ab3ce031a123195b181aa7147af0f6cf742c7451123b349f69b726376d | teste do modulo candidato, aplicado junto na copia |  |
| artefato:research/tarefas/T-191/outbox/resultado.md | research/tarefas/T-191/outbox/resultado.md | 095d0b0147d6588d836ea9313e431d35e91dc2a87236d1efe85798f458d89b94 | RES-T-191: medicao do modulo, anomalia do braco .log.md, npm test de base |  |
| artefato:research/tarefas/T-191/outbox/propostas.md | research/tarefas/T-191/outbox/propostas.md | d73f40c697f2d8740e1922ed0ab7eb99ccdb2546ad861792e3ca0b3b30d191d4 | proposta que originou T-221 e OP-855 |  |
| OP-855 | research/oportunidades/OP-855-o-braco-log-md-do-recorte-de-op-752-no-candidato-de-t-191-tr.md | 00301073a33348db992b6def84324ed882ac224b370309e21ba2969f6fcc12e7 | defeito aberto do braco .log.md, alcanca o criterio de morte |  |
| research.historico.oportunidades-op-855-o-braco-log-md-do-recorte-de-op-752-no-candidato-de-t-191-tr | research/oportunidades/OP-855-o-braco-log-md-do-recorte-de-op-752-no-candidato-de-t-191-tr.log.md | ae399efccf24ede4cd658c76d3bada9b053ded703aacd1bb2aa01a4e362a5f96 | historico de OP-855 |  |
| OP-752 | research/oportunidades/OP-752-re-b2-ja-casa-vinculo-semanticamente-errado-no-acervo-de-hoj.md | f043786766956534172de4571e8555ca9d097c36f44183d86c698e4e864e9ceb | restricao do recorte a `## Decisão` |  |
| research.historico.oportunidades-op-752-re-b2-ja-casa-vinculo-semanticamente-errado-no-acervo-de-hoj | research/oportunidades/OP-752-re-b2-ja-casa-vinculo-semanticamente-errado-no-acervo-de-hoj.log.md | 0aa65278e01fcf37b5136cc07cc5cfb639981b5038cb758b005b0974b64e6658 | controle negativo de log (OP-752 -> T-050) |  |
| OP-751 | research/oportunidades/OP-751-re-b2-so-checa-t-nnn-existente-nao-se-e-o-vinculo-semanticam.md | 6125c5a7d97ee6691e9fb3ea2b8b89526b4d020504f3ae9c9a09e9258d046150 | controle negativo de prosa (OP-751 -> T-050) |  |
| research.ferramentas.metadata | research/ferramentas/metadata.js | 0d005579c0f2b3a1fa1e719714c90a4faddf86b92db6aad0b7f3688178ccc882 | dependencia estatica do consumidor (parseMarkdownFile monta as OPs em medir) |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | 0a58e4cc682c1ed74b146135da273e1f2cb5f5e8c0943070c8ff674611c59f49 | dependencia estatica do consumidor (listTasks da a lista de tarefas e status) |  |
| research.pacote.npm | package.json | 689dadb9e128413775f519447f11e9befe96159ef52540daaa6f3633a669a321 | define o comando `npm test` (`node test/run.js`) exigido pelo criterio de morte |  |
| research.testes.run | test/run.js | 255aa2396cd1c7063a2e1b74fe51d4a19bccc5f592a10a0fd8d6cc0d675921f7 | lista `ARQUIVOS` de `npm test`, onde o teste do modulo entra na copia |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/revisao-critica.js | dependencia estatica de `retrospectiva.js` (`alvoCobre`, `bloqueios`) que nao participa de `medirNaoAplicado`; roda da arvore na copia de `npm test` |
| research/ferramentas/catraca-normativa.js | dependencia transitiva de `tarefas.js`; nao altera `listTasks` como leitura de id e status usada na medicao |
| research/ferramentas/lease.js | dependencia transitiva de `tarefas.js`; nao altera `listTasks` como leitura de id e status usada na medicao |
| research/ferramentas/montar-contexto.js | dependencia transitiva de `tarefas.js`; nao altera `listTasks` como leitura de id e status usada na medicao |
| research/ferramentas/papeis.js | dependencia transitiva de `tarefas.js`; nao altera `listTasks` como leitura de id e status usada na medicao |
| research/ferramentas/propor.js | dependencia transitiva de `tarefas.js`; nao altera `listTasks` como leitura de id e status usada na medicao |
| research/ferramentas/labs.js | dependencia estatica de `retrospectiva.js` (`lerLabs`) que nao participa de `medirNaoAplicado`; roda da arvore na copia de `npm test` |
| research/ferramentas/oportunidades.js | dependencia estatica de `retrospectiva.js` (`createOpportunity`, `listOpportunities`); os objetos de OP que `medirNaoAplicado` recebe sao montados em `retrospectiva.js` l.530-538 com `metadata.parseMarkdownFile`, nao por este arquivo |
| research/oportunidades/** (exceto OP-751, OP-752 e OP-855, congeladas acima) | classe inteira: e o corpus AO VIVO que o objetivo manda medir ("sobre o acervo vivo do dia"); 1713 entradas em 2026-10-06 (`ls research/oportunidades \| wc -l`, 858 sem `.log.md`). Congelar copia desincronizaria a medicao e estouraria o teto de 1000000 bytes; a etapa 1 le o acervo vivo, SEM ESCRITA, como T-172 e T-191 declararam |
| research/tarefas/*/tarefa.md e research/tarefas/*/eventos/** (vivos) | mesmo motivo: o sentido TAREFA -> OP e o status das tarefas sao lidos ao vivo, sem escrita, no instante da medicao (221 pastas `T-*` por `ls -d research/tarefas/T-* \| wc -l`) |
| test/** (exceto test/run.js) e research/testes/** (arvore viva de `npm test`) | `npm test` roda numa COPIA da arvore com e sem o candidato, como RES-T-191 secao 4; `research/testes/operacao.test.js` sozinho tem 418158 bytes (`wc -c`) e nao cabe no teto; o teste que exercita o consumidor esta transcrito em `Instrucoes` item 5 com o sha256 do arquivo |
| research/tarefas/T-191/outbox/codigo/explorar-t191.js, medir-t191.js e outbox/tabelas/** | instrumentos e tabelas da medicao de T-191; o resultado deles que importa aqui (os 2 pares so-de-log) esta em RES-T-191 secao 3 e em OP-855, congelados |
| research/evidencias/oportunidade-em-tarefa-sem-desfecho.js | outro leitor do vinculo, congelado por decisao (RES-T-170 secao 12.2, citado no cabecalho do modulo); fora do escopo, que e so `retrospectiva.js` |
| research/projecoes/retrospectiva-*.md | serie de projecoes geradas por `retrospectiva.js`; classe inteira fora: a medicao compara as duas versoes de `medirNaoAplicado` no mesmo instante, nao contra projecao antiga |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| research.pacote.npm (package.json) | `montar-contexto.js build` acusa "entidade ausente do manifesto de propriedade e caminho fora de legacy/ ou obsidian/": arquivo da raiz, nascido neste repositorio, sem entidade em `propriedade.md` — o mesmo defeito declarado em T-191 (alvo de `T-203`), nao conflito de posse. Nao bloqueia: o unico campo usado (`scripts.test`) esta transcrito em `Instrucoes` item 7 com o sha256 do arquivo |
| research.testes.run (test/run.js) | mesma acusacao e mesmo defeito: arquivo nascido neste repositorio, sem entidade em `propriedade.md`. Nao bloqueia: o arquivo so e usado na COPIA de `npm test` (`Instrucoes` item 6), e o que a etapa 1 precisa dele e o nome da constante `ARQUIVOS` (l.19, `grep -n ARQUIVOS test/run.js`), sha256 `255aa2396cd1c7063a2e1b74fe51d4a19bccc5f592a10a0fd8d6cc0d675921f7` (`sha256sum test/run.js`, 2026-10-06) |
