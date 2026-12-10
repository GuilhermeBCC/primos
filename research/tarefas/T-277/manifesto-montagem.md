---
id: montagem:T-277:8c38e0a4-406e-46b4-a8cc-c179044691e1
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-12-10
atualizado_em: 2026-12-10
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-277
papel: agente-cientifico
tarefa_sha256: cd94a3edcb376655735f57025874d03ae0c43d8135749a1ee4915b29957f7071
tarefa_contrato_sha256: 2425fc07353feab0ff849487584fe271d137bf171784bc463158a4a1e9db5161
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-277 (montado por sub-orq1210-e, etapa 0, 2026-12-10)

## Instrucoes

Objetivo: em tarefas.js, aceitar reivindicada -> reivindicada quando a lease de claim venceu e o ator e o dono dela (o mesmo que reivindicou), mantendo CLAIM_TTL_MS em 5 min e o teste de operacao.test.js linha 230 intacto. Texto integral em bundle/tarefa.md.

PRE-CONDICAO: antes de implementar, comparar a opcao nova (variante B) com BASE/R1a/R1b/R2/A pelos mesmos 10 pares do harness comparar_opcoes_t273.js, com criterio pre-registrado (sha256) ANTES da comparacao. Nao reler T-273 alem do bundle.

CRITERIO DE MORTE (literal da tarefa): morre se, num teste automatizado, ator diferente do dono da lease vencida readquirir a claim, ou lease viva ser readquirida, ou se devolvida -> reivindicada -> executando com intervalo de 6 min nao chegar a executando, ou se a suite existente (198 testes de operacao.test.js) perder qualquer teste. O criterio de aceitacao MEDE: o executor deve tentar refutar tambem por caminho nao previsto (ex.: dono vencido contra reivindicacao concorrente, reivindicar por ator que julgou).

Implementacao: editar COPIA de tarefas.js em tmpdir, testar, so entao substituir; tarefas.js e nivel 3 (catraca-normativa.js: ancoras linhaInteira em tarefas.js devem permanecer; nao editar catraca-normativa.js nem AGENTS.md). Testes automatizados novos cobrindo os quatro casos do criterio de morte. Documentar via historico.js. Escrita autorizada: outbox/ e os arquivos de ferramenta/teste/doc citados na tarefa. NAO promover claim; NAO escrever em legacy/ nem em research/tarefas/T-325 ou T-328.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| AGENTS | AGENTS.md | 85cf2eca0a90137142bddb43d9de6c75c5cb27eb97ca8d969380d8609f6e269e | norma 2.4, 2.5, 2.10, 2.11, 2.13 |  |
| research.manifesto | research/MANIFESTO.md | bb1c8ad7fd7e8113ca5ac3acd455d5bb1935b18fb97647185274e76574077ea4 | principios |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | 972662c6fa4cc9de3f5d620259b384b80d6c8ec7673be80f87ec8f0aaa8d412a | fluxo: secao 4 (devolvida, reivindicada, lease de 5 min) |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 23b7ad9b2f0a51bd2bead13256b98775738a6c041acbd987aae9707f2c285f28 | papel do executor |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | b243fa6f0d53744fd050779adbcc36ae1d2a60a16da6a71c613b42abd820f783 | papel do critico |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 40ca4e852113b67a8904db074c6048afd38e0f489e3abf1938c0044015324e50 | papel do integrador |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | cabecalho |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 617579f28c8b440ce14eeebefe7e1882a0248e0872a139814f3dbce96a42b39c | historico |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | fdf950f91418b9cdf7d951cf5f73a1638e61eb6910e8ae7204550a7fc0e78d4a | NEXT, exigirSeparacao, CLAIM_TTL_MS, transitionTask, requireClaimLease; alvo da mudanca (nivel 3) |  |
| research.ferramentas.lease | research/ferramentas/lease.js | ce71df7653ad315d99dc2b05d2d43924a84265608feecee2d1ea6474e6d47ed2 | acquireLease/renewLease/readLease |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | 04e170d48ac3402e202cf186438df1189ed18615646367b3cf7ff9429167a58b | ancoras de nivel 3 (nao editar) |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | afirmacao de ausencia |  |
| research.governanca.decisoes | research/governanca/DECISOES.md | cdc1d3fe9cfbcf87486f53e8ac2c9c2e63f02b3b638b710f22574f9cbadae71b | DEC-005 e DEC-010 (quorum, nivel 3); os arquivos DEC-005/DEC-010 individuais foram consolidados (DEC-013) |  |
| OP-935 | research/oportunidades/OP-935-tarefa-em-reivindicada-com-lease-de-5-min-expirada-nao-tem-a.md | 34e0198a424c4252fd0c235685fdbd4239f4887f7fb908c4fd322762a300c5ee | defeito de origem (readquirir pelo mesmo ator) |  |
| OP-937 | research/oportunidades/OP-937-lease-de-5-min-da-reivindicacao-vence-durante-o-pre-registro.md | 0f7c8ffa4d5fe40551329cd59f75e4e13eb235a096fe9b0ddd6067a3573aafe0 | defeito de origem |  |
| RC-T-273 | research/revisoes/RC-T-273-aresta-contexto-pronto-executando-sem-brecha-de-separacao-re.md | ba60fc576baaab39125ce034f9f9c3c35d2e1065c94767bd4bba4f56e9f53d14 | parecer do critico de T-273 (confirmou a proposta de T-277) |  |
| RES-T-273 | research/tarefas/T-273/outbox/resultado.md | b088f1a229cc2e1c3ce25f63c84d479e46bbd37bca83af003b343ec1d1c0c8ed | secao 3: medicao de BASE/R1a/R1b/R2/A; motivo declarado desta tarefa | concluida |
| PROP-T-273 | research/tarefas/T-273/outbox/propostas.md | ed4d347a21fc6e7015b90ac14ecfc2ec718b88023ac864d362366807c5d16f79 | proposta que originou T-277 | concluida |
| comparar_opcoes_t273 | research/tarefas/T-273/outbox/codigo/comparar_opcoes_t273.js | d4eb0241deb76c19f9fde91fa15796d1a759b2a642d2efe922c288c17e2eba90 | harness dos 10 pares; comparar antes de implementar | concluida |
| medir_aresta_t273 | research/tarefas/T-273/outbox/codigo/medir_aresta_t273.js | 6e282f4dc465d079628db129a7bbee47041dc3985fb56711ac695b1520ecf055 | instrumento de T-273 | concluida |
| preload_variante_t273 | research/tarefas/T-273/outbox/codigo/preload_variante_t273.js | 20360912d594445449b039ed591f61832d6313b3e63ffb6e3a0be5b9996c4abe | apoio do harness | concluida |
| variantes_t273 | research/tarefas/T-273/outbox/codigo/variantes_t273.js | 09ecd59f3855b5de03b50235ffeb513a6dace9e96ae43ca0cbaa7e1458349fca | patches BASE/R1a/R1b/R2/A; acrescentar a variante B (reivindicada->reivindicada) | concluida |
| comparacao_opcoes_t273 | research/tarefas/T-273/outbox/tabelas/comparacao_opcoes.json | 305f58b4147c2f8e6658f508235d9b0b3c1d45640ecd751d013abc4db4c3a475 | saida de referencia do harness | concluida |
| preregistro_t273 | research/tarefas/T-273/outbox/tabelas/pre-registro-escolha.txt | 59337c0920986ca8a5644148d816093a8cec47cc1f8307099a7a6a3ba0ec44b7 | criterio de escolha de T-273 (referencia para o pre-registro novo) | concluida |

## Exclusoes

| caminho | motivo |
|---|---|
| research/testes/operacao.test.js (e demais research/testes/*.test.js) | a suite e EXECUTADA como regressao (198 testes de operacao.test.js, comando em resultado.md), nao congelada: 420 KB estouraria o teto junto com tarefas.js. O teste da linha 230 (OP-426/OP-446) e citado pela tarefa e conferido por execucao |
| research/ferramentas/despertar.js, planejar.js, montar-contexto.js, propor.js, metadata.js, papeis.js, revisao-critica.js, evidencia.js, historico.js, zeladoria.js | consumidoras de tarefas.js; a mudanca acrescenta uma aresta e nenhuma sai; regressao coberta por rodar a suite |
| research/tarefas/*/eventos/*.md (outras tarefas), research/oportunidades/OP-*.md (exceto OP-935/937), research/revisoes/RC-T-* (exceto RC-T-273) | nao instruem a mudanca |
| research/tarefas/T-325, research/tarefas/T-328 | outra sessao; fora do escopo |
| fontes/fontes-legadas/, fontes-legadas/, artigos/, REGISTRY, labs, research/objetivos/, research/taxonomia/, research/schemas/ (exceto cabecalho e historico), research/migracao/ | tarefa de plataforma, sem afirmacao cientifica; nao tocam a aresta reivindicada->reivindicada |
| research/governanca/papeis/{curador,diretor,planejador,zelador}.md, protocolos/, DEC-009 | nao instruem a mudanca; ancorados pela catraca e nao editados |

| research/ferramentas/metadata.js | dependencia estatica de tarefas.js/busca-literal.js, nao lida na etapa 1: a mudanca e na guarda de reivindicada em transitionTask (e NEXT); a regressao e coberta executando a suite existente |
| research/ferramentas/papeis.js | dependencia estatica de tarefas.js/busca-literal.js, nao lida na etapa 1: a mudanca e na guarda de reivindicada em transitionTask (e NEXT); a regressao e coberta executando a suite existente |
| research/ferramentas/propor.js | dependencia estatica de tarefas.js/busca-literal.js, nao lida na etapa 1: a mudanca e na guarda de reivindicada em transitionTask (e NEXT); a regressao e coberta executando a suite existente |
| research/ferramentas/montar-contexto.js | dependencia estatica de tarefas.js/busca-literal.js, nao lida na etapa 1: a mudanca e na guarda de reivindicada em transitionTask (e NEXT); a regressao e coberta executando a suite existente |
| research/ferramentas/marcar-em-tarefa.js | dependencia estatica de tarefas.js/busca-literal.js, nao lida na etapa 1: a mudanca e na guarda de reivindicada em transitionTask (e NEXT); a regressao e coberta executando a suite existente |
| research/ferramentas/revisao-critica.js | dependencia estatica de tarefas.js/busca-literal.js, nao lida na etapa 1: a mudanca e na guarda de reivindicada em transitionTask (e NEXT); a regressao e coberta executando a suite existente |
| research/ferramentas/extrair-declaracao-js.js | dependencia estatica de tarefas.js/busca-literal.js, nao lida na etapa 1: a mudanca e na guarda de reivindicada em transitionTask (e NEXT); a regressao e coberta executando a suite existente |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
