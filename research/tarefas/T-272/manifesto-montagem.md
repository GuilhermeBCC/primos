---
id: montagem:T-272:b5c25148-09ba-4b6c-8170-9990139c8666
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-26
atualizado_em: 2026-10-26
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-272
papel: agente-cientifico
tarefa_sha256: 8cfa7c9d2d422f86c0dfdaed7e2284a2465ef73d904027f3a1c9194ede1de5c7
tarefa_contrato_sha256: beacd243062a6af5841365baac0e7caf12839b6cb9a902fe5f91fda1478846f0
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---


# Plano de contexto — T-272 (montado por cientifico-T272-s1, etapa 0, 2026-10-26)

## Instrucoes

Objetivo: medir, por script versionado em outbox/codigo, o custo e as falhas do fluxo nas tarefas existentes e dar parecer por candidata A-G (sustenta / nao sustenta, ganho medido, risco as quatro condicoes de AGENTS.md 2.5 e a separacao de atores). Texto integral da tarefa em bundle/tarefa.md.

DECLARACAO DE ESCOPO DA LEITURA (etapa 0, feita antes do congelamento): os DADOS MEDIDOS NAO entram no bundle. research/tarefas/*/eventos/*.md, research/tarefas/*/tarefa.md e research/oportunidades/OP-*.md sao lidos DIRETO DO DISCO pelo script de outbox/codigo, em modo somente leitura, porque o corpus e grande (milhares de arquivos) e congela-lo estouraria o teto. Consequencia declarada: o corpus medido NAO e imutavel por digest; ele cresce a cada tarefa. O script publica no cabecalho de saida o denominador (numero de tarefas, eventos e OPs lidos, o numero ilegivel, o timestamp maximo de evento lido e um digest agregado dos nomes de arquivo lidos), para que a corrida seja comparavel e uma segunda corrida mostre a deriva. Esta tarefa (T-272) e a tarefa T-273+ eventualmente criadas depois entram ou saem do denominador conforme o instante da corrida; o script exclui T-272 da medicao para nao medir a si mesmo.

Na etapa 0 foram lidos, alem do que esta no bundle: AGENTS.md (pinado), tarefas.js linhas 40-152 e 936-1075 e 1300-1370 (pinado, integral), catraca-normativa.js linhas 240-262 (NAO pinado, nao esta no bundle: usado so para saber como linhagemDe colapsa rotulos; a regra de linhagem desta tarefa e pre-registrada e declarada no pre-registro, nao herdada por referencia), os papeis. Nada foi medido na etapa 0 alem do que o arquiteto ja publicou em tarefa.md e de uma contagem de formatos de rotulo de ator (3382 eventos com campo ator; comando em prova-contexto).

Escrita autorizada: apenas outbox/ (resultado.md, propostas.md, codigo/*, tabelas/*). Nao implementar nada. Candidatas que exigem mudar tarefas.js, oportunidades.js, montar-contexto.js ou papeis viram PROPOSTAS (propor.js), nunca edicao. AGENTS.md e nivel 3: nao propor mudanca nele.

Medir (nao concordar): o numero preliminar do arquiteto e hipotese a reproduzir; se divergir, o resultado diz e corrige. Afirmacao de ausencia (por exemplo "0 devolucoes do critico") exige motor, denominador e controle positivo conforme AGENTS.md 2.10.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| AGENTS | AGENTS.md | 25100c7c6265209c38b64a7be411e22db86fefd2bf26a089744c5c15434de61b | norma 2.4, 2.5, 2.10, 2.11 |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | principios |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | ciclo da tarefa |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | papel do executor |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | papel do critico (candidatas A, C) |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 10e3a28e0dbe2062632443d8c255f3f7f9e1240095b07f488b3f0276a6009dbb | papel do integrador (candidatas A, C, D) |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | db74adb4d2c49d1e33b4368289a86be2b00bdd476ccfaee339d46539a2435c63 | papel do planejador (candidata D) |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | d8f9ba950a9ea3b9015140de32eca9bf3863bde0b61170349e533bc752434c6a | fluxo e 3-ter |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | segregacao minima, exclusoes do codigo |  |
| DEC-005 | research/governanca/DEC-005-quorum-e-um-refutador-mais-um-auditor.md | ebe34e2f83e3ef6fc044ea1e0f6f78ff53d1e31c48a498aa023672cce1819293 | condicao 3 e 4 |  |
| DEC-010 | research/governanca/DEC-010-o-quorum-de-norma-escala-com-o-nivel-dela.md | da753fb57c6e62e05268a754aedb9b1d0792e43bb5253953056d95341ddce628 | nivel de norma, linhagem |  |
| Z-100 | research/zeladoria/Z-100-tarefa-criada-por-tarefas-js-create-a-partir-de-op-aberta-se.md | 88c765656216828c19f966f7f9e97240f89e2f04a56656d4e64838289ac98250 | candidata D |  |
| OP-935 | research/oportunidades/OP-935-tarefa-em-reivindicada-com-lease-de-5-min-expirada-nao-tem-a.md | 34e0198a424c4252fd0c235685fdbd4239f4887f7fb908c4fd322762a300c5ee | candidata B |  |
| OP-936 | research/oportunidades/OP-936-montar-contexto-build-hasheia-saida-txt-em-lf-e-o-sha256sum-.md | 452398c8da3728b2c8d67e77e1e54afe1333d9eac6d10e766aa8fcf5468fb5c4 | candidata F |  |
| OP-937 | research/oportunidades/OP-937-lease-de-5-min-da-reivindicacao-vence-durante-o-pre-registro.md | 0f7c8ffa4d5fe40551329cd59f75e4e13eb235a096fe9b0ddd6067a3573aafe0 | candidata B |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 7ec6767b47386bef7e17a34b58fce39b7b18407553b95c96edd8bf698f127b0d | candidatas D, E |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | 93219dbbaf8f552d5422fb5156b0b1931ebc1d40b04bebcc11d5e7e06758cec7 | NEXT, exigirSeparacao, CLAIM_TTL_MS |  |
| research.ferramentas.oportunidades | research/ferramentas/oportunidades.js | a5e79c0a2104570559b67460ecc096db18affca1fa35237b44d918cff48ce2a6 | candidatas D, E |  |
| research.ferramentas.propor | research/ferramentas/propor.js | e3ef753fd1af026d951e90b9781bb5ca4820a8e17913ae5da078df0a490fc591 | formato das propostas |  |
| research.ferramentas.lease | research/ferramentas/lease.js | ce71df7653ad315d99dc2b05d2d43924a84265608feecee2d1ea6474e6d47ed2 | lease |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | afirmacao de ausencia |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | cabecalho |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | historico |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/*/eventos/*.md, research/tarefas/*/tarefa.md, research/oportunidades/OP-*.md (todos, exceto OP-935/936/937 e Z-100 acima) | dados medidos: lidos direto do disco pelo script, nao congelados (teto de 1000000 B; milhares de arquivos); ver Instrucoes, declaracao de escopo da leitura |
| research/tarefas/T-*/outbox, bundle e revisoes (pareceres RC-T-*) | fora do que o objetivo mede; os motivos de devolucao e o repasse de achado vem do campo motivo do evento. Pareceres RC-T-* so seriam lidos se uma classe precisasse do corpo do parecer, o que o pre-registro nao preve |
| fontes-legadas/, artigos/, research/objetivos/, REGISTRY, labs | sem afirmacao cientifica envolvida |
| research/ferramentas/montar-contexto.js, despertar.js, planejar.js, revisao-critica.js | candidatas F e outras tocam estas ferramentas, mas a tarefa mede o comportamento por eventos e propoe; ler o codigo delas e etapa 1 proibida. Se algum parecer depender delas, fica declarado como nao conferido |
| research/zeladoria/ (exceto Z-100), research/migracao/propriedade.md, papeis curador, diretor, zelador e aposentados | nao instruem esta medicao |
| catraca-normativa.js (leitura de linhagemDe nas linhas 240-262) | nao pinado; regra de linhagem da tarefa e propria e pre-registrada |
| research/ferramentas/catraca-normativa.js | dependencia estatica de tarefas.js ou oportunidades.js, nao lida na etapa 1: a medicao e por eventos e a tarefa so propoe |
| research/ferramentas/metadata.js | dependencia estatica de tarefas.js ou oportunidades.js, nao lida na etapa 1: a medicao e por eventos e a tarefa so propoe |
| research/ferramentas/montar-contexto.js | dependencia estatica de tarefas.js ou oportunidades.js, nao lida na etapa 1: a medicao e por eventos e a tarefa so propoe |
| research/ferramentas/papeis.js | dependencia estatica de tarefas.js ou oportunidades.js, nao lida na etapa 1: a medicao e por eventos e a tarefa so propoe |
| research/ferramentas/revisao-critica.js | dependencia estatica de tarefas.js ou oportunidades.js, nao lida na etapa 1: a medicao e por eventos e a tarefa so propoe |
| research/ferramentas/evidencia.js | dependencia estatica de tarefas.js ou oportunidades.js, nao lida na etapa 1: a medicao e por eventos e a tarefa so propoe |
| research/ferramentas/historico.js | dependencia estatica de tarefas.js ou oportunidades.js, nao lida na etapa 1: a medicao e por eventos e a tarefa so propoe |
| research/ferramentas/zeladoria.js | dependencia estatica de tarefas.js ou oportunidades.js, nao lida na etapa 1: a medicao e por eventos e a tarefa so propoe |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
