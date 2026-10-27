---
id: montagem:T-273:5878ae3d-4256-4905-a436-12e890d2ae0f
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-27
atualizado_em: 2026-10-27
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-273
papel: agente-cientifico
tarefa_sha256: 05b8b1a90284b3b5cf5b43f3b3760313a963ee5fb30f9904a7d5258f7e4e1878
tarefa_contrato_sha256: cf42be571b96ef23c1d98ddcbc250f2427a1538047e5066d60985c073eea36a1
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-273 (montado por cientifico-T273-s1, etapa 0, 2026-10-27)

## Instrucoes

Objetivo: em tarefas.js, aceitar contexto_pronto -> executando (aresta nova) somente quando o ator e o signatario de contexto_pronto e nao e julgador, adquirindo a lease de execucao (EXECUCAO_CLAIM_TTL_MS) e imprimindo o token em linha propria. Texto integral em bundle/tarefa.md.

PRE-CONDICAO (RC-T-272 achado 2; propostas.md de T-272): ANTES de implementar, comparar com o rival nao excluido (elevar CLAIM_TTL_MS ou permitir renovar a lease de reivindicacao antes de executando), pelo criterio de menor mudanca que elimina OP-935/OP-937 sem enfraquecer guarda alguma (exclusividade, separacao de atores, montou===ator). O criterio de escolha e pre-registrado (sha256) ANTES da comparacao. Medir se o rival cobre tambem devolvida->reivindicada->executando.

DECLARACAO (OP-947): o bundle inclui RC-T-272, RES-T-272 (resultado.md) e PROP-T-272 (propostas.md) porque a proposta de origem ordenava; sem eles o criterio do achado 2 ficaria fora do bundle.

Implementacao: editar COPIA de tarefas.js em tmpdir, testar, so entao substituir; tarefas.js e nivel 3 (catraca-normativa.js: 2 ancoras linhaInteira em tarefas.js devem permanecer). Testes automatizados novos cobrindo os quatro casos do criterio de morte e devolvida->reivindicada->executando; suite existente deve passar. Documentar em FLUXO.md/papel via historico.js. Escrita autorizada: outbox/ e os arquivos de ferramenta/teste/doc citados na tarefa; NAO promover claim; NAO escrever em legacy/.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| AGENTS | AGENTS.md | 25100c7c6265209c38b64a7be411e22db86fefd2bf26a089744c5c15434de61b | norma 2.5, 2.10, 2.11 |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | principios |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | ciclo da tarefa |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | papel do executor |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | papel do critico |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 10e3a28e0dbe2062632443d8c255f3f7f9e1240095b07f488b3f0276a6009dbb | papel do integrador |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | d8f9ba950a9ea3b9015140de32eca9bf3863bde0b61170349e533bc752434c6a | fluxo; documentacao a atualizar |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | segregacao minima, secao 8 |  |
| DEC-005 | research/governanca/DEC-005-quorum-e-um-refutador-mais-um-auditor.md | ebe34e2f83e3ef6fc044ea1e0f6f78ff53d1e31c48a498aa023672cce1819293 | condicoes 3 e 4 |  |
| DEC-010 | research/governanca/DEC-010-o-quorum-de-norma-escala-com-o-nivel-dela.md | da753fb57c6e62e05268a754aedb9b1d0792e43bb5253953056d95341ddce628 | nivel 3, linhagem |  |
| OP-935 | research/oportunidades/OP-935-tarefa-em-reivindicada-com-lease-de-5-min-expirada-nao-tem-a.md | 34e0198a424c4252fd0c235685fdbd4239f4887f7fb908c4fd322762a300c5ee | defeito a eliminar |  |
| OP-937 | research/oportunidades/OP-937-lease-de-5-min-da-reivindicacao-vence-durante-o-pre-registro.md | 0f7c8ffa4d5fe40551329cd59f75e4e13eb235a096fe9b0ddd6067a3573aafe0 | defeito a eliminar |  |
| RC-T-272 | research/revisoes/RC-T-272-t-272-veredito-b-e-ganho-de-a-medidos-em-transicoes-em-rodad.md | 2973a130ebb40a63dc68641e71353d376771fc05c7410b0ea1cf5d0b28f5a945 | parecer do critico de T-272: achado 2 (rival TTL/renovacao) e achado 1 (unidade); OBRIGATORIO por OP-947 |  |
| RES-T-272 | research/tarefas/T-272/outbox/resultado.md | d38004242a0a090102b4d9793553b04ecd2274e1ec98eeb06d0371b5720052a8 | secao 4.B: medicao de 195/214 pares; OBRIGATORIO por OP-947 |  |
| PROP-T-272 | research/tarefas/T-272/outbox/propostas.md | 3eca51df605b65d010f890c8c7d5c1e2c8ee73b2af5b22dd59661c76fa1cb32e | proposta que originou T-273, com a pre-condicao; OBRIGATORIO por OP-947 |  |
| medir_fluxo_t272 | research/tarefas/T-272/outbox/codigo/medir_fluxo_t272.js | cefa3035fc634c3827299a671b6cc52971217a0fd66631c5a404916689f48475 | instrumento do criterio de morte (contagem contexto_pronto->reivindicada por tarefa) |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | 93219dbbaf8f552d5422fb5156b0b1931ebc1d40b04bebcc11d5e7e06758cec7 | NEXT, exigirSeparacao, CLAIM_TTL_MS, transitionTask; alvo da mudanca (nivel 3) |  |
| research.ferramentas.lease | research/ferramentas/lease.js | ce71df7653ad315d99dc2b05d2d43924a84265608feecee2d1ea6474e6d47ed2 | acquire/renew/readLease |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | 265e38393141d655696948c7f588351d8ed949ec2264cc2cb435709d174916a6 | ancoras de nivel 3 (nao editar) |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | cabecalho |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | historico |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | afirmacao de ausencia |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/despertar.js, planejar.js, montar-contexto.js, propor.js, metadata.js, papeis.js, revisao-critica.js, evidencia.js, historico.js, zeladoria.js | dependencias/consumidoras de tarefas.js; a mudanca nao altera NEXT consumido por elas na direcao que quebraria (aresta ACRESCENTADA, nenhuma removida); a regressao delas e coberta rodando a suite existente, nao lendo o codigo |
| research/testes/operacao.test.js (420811 B) e demais research/testes/*.test.js | a suite existente e EXECUTADA como regressao (comando em resultado.md), nao lida integral; congelar 420 KB estouraria o teto junto com tarefas.js. Padroes de helper (temporaryRoot, bundle falso) lidos nas linhas ~700-760 na etapa 0 e reimplementados no teste novo |
| research/tarefas/*/eventos/*.md, tarefas.md de outras tarefas, research/oportunidades/OP-*.md (exceto OP-935/937) | dados medidos por medir_fluxo_t272.js, lidos do disco; o criterio de morte pede rodar o instrumento, nao congelar o corpus |
| research/revisoes/RC-T-* (todos exceto RC-T-272) | nao instruem esta mudanca |
| research/governanca/papeis/{curador,diretor,planejador,zelador}.md, aposentados/ | nao tocam a aresta contexto_pronto->executando |
| fontes-legadas/, artigos/, REGISTRY, labs, research/objetivos/ | sem afirmacao cientifica; tarefa de plataforma |
| research/governanca/protocolos/escalada-ao-dono.md, DEC-009 | ancorados pela catraca; nao sao editados; nao instruem a mudanca |
| research/ferramentas/metadata.js | dependencia estatica de tarefas.js (ou instrumento), nao lida na etapa 1: a mudanca e uma aresta em NEXT/exigirSeparacao/transitionTask; a regressao dela e coberta executando a suite existente |
| research/ferramentas/papeis.js | dependencia estatica de tarefas.js (ou instrumento), nao lida na etapa 1: a mudanca e uma aresta em NEXT/exigirSeparacao/transitionTask; a regressao dela e coberta executando a suite existente |
| research/ferramentas/propor.js | dependencia estatica de tarefas.js (ou instrumento), nao lida na etapa 1: a mudanca e uma aresta em NEXT/exigirSeparacao/transitionTask; a regressao dela e coberta executando a suite existente |
| research/ferramentas/montar-contexto.js | dependencia estatica de tarefas.js (ou instrumento), nao lida na etapa 1: a mudanca e uma aresta em NEXT/exigirSeparacao/transitionTask; a regressao dela e coberta executando a suite existente |
| research/ferramentas/revisao-critica.js | dependencia estatica de tarefas.js (ou instrumento), nao lida na etapa 1: a mudanca e uma aresta em NEXT/exigirSeparacao/transitionTask; a regressao dela e coberta executando a suite existente |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
