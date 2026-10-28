---
id: montagem:T-274:9d315294-7ef5-4585-af7d-805d8b6ef793
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-27
atualizado_em: 2026-10-27
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-274
papel: agente-cientifico
tarefa_sha256: 6666d4f580fd73b749e195f5e15f96034d596fbccda3572d5dcc599234ec762e
tarefa_contrato_sha256: c3077d01bee3e39d0c10a1766505d941d25a1131c604bcd8f5c59297b167d9dc
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano de contexto — T-274 (montado por cientifico-T274-s1, etapa 0, 2026-10-27)

## Instrucoes

Objetivo: em tarefas.js, permitir em_revisao -> devolvida somente ao ator que abriu em_revisao, com motivo que cite RC-T-NNN e o menor conserto, mantendo QUORUM_INSUFICIENTE para concluida e SEPARACAO_VIOLADA, e o integrador obrigatorio depois. Texto integral em bundle/tarefa.md.

PRE-CONDICAO: comparar com a alternativa so-norma (o critico escreve o achado como pedido de ajuste e o integrador devolve sem rodada propria) por regra pre-registrada (sha256) ANTES de implementar; rejeitar e resultado valido (ganho medido = teto 42, minimo desconhecido).

DECLARACAO (OP-947, conserta-a para esta tarefa): o bundle inclui RC-T-272, RES-T-272, PROP-T-272 (versao corrigida) e RC-T-273, RES-T-273, como a ordem pediu.

Implementacao (se escolhida): editar COPIA de tarefas.js em tmpdir, testar, so entao substituir; nivel 3 (catraca: ancoras intactas). Testes automatizados para: devolvida por ator que nao abriu o degrau; por integrador; por executor; sem RC-T-NNN no motivo; concluida pelo ator que devolveu; QUORUM_INSUFICIENTE e guarda de em_revisao preservados; caminho em_revisao->devolvida->...->em_revisao->em_conformidade->concluida. Registrar em test/run.js; node test/run.js completo depois de substituir. Atualizar FLUXO.md e papeis do critico e integrador com .log.md via historico.js. NAO promover claim; NAO escrever em legacy/.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| AGENTS | AGENTS.md | 25100c7c6265209c38b64a7be411e22db86fefd2bf26a089744c5c15434de61b | norma 2.5, 2.10, 2.11 |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | principios |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | ciclo da tarefa |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 59139b2f8c9a1db5b9335dc75f98424845a91cf229f1466a08496e92dc251899 | papel do executor |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | papel do critico; a editar |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 10e3a28e0dbe2062632443d8c255f3f7f9e1240095b07f488b3f0276a6009dbb | papel do integrador; a editar |  |
| research.governanca.fluxo.v1 | research/governanca/FLUXO.md | a82dc9972fb8fb701d4ab34fda8f047e1ee1486d82c8c2db7f6f23f852ead3ed | fluxo; a atualizar |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | segregacao minima, secao 8 |  |
| DEC-005 | research/governanca/DEC-005-quorum-e-um-refutador-mais-um-auditor.md | ebe34e2f83e3ef6fc044ea1e0f6f78ff53d1e31c48a498aa023672cce1819293 | condicoes 3 e 4 |  |
| DEC-010 | research/governanca/DEC-010-o-quorum-de-norma-escala-com-o-nivel-dela.md | da753fb57c6e62e05268a754aedb9b1d0792e43bb5253953056d95341ddce628 | nivel 2/3 |  |
| RC-T-272 | research/revisoes/RC-T-272-t-272-veredito-b-e-ganho-de-a-medidos-em-transicoes-em-rodad.md | 2973a130ebb40a63dc68641e71353d376771fc05c7410b0ea1cf5d0b28f5a945 | parecer: achado 3 (A e teto 42, minimo desconhecido); QUORUM linha ~1036 e guarda em_revisao ~1065; OBRIGATORIO por OP-947 |  |
| RES-T-272 | research/tarefas/T-272/outbox/resultado.md | d38004242a0a090102b4d9793553b04ecd2274e1ec98eeb06d0371b5720052a8 | secao 4.A: medicao das 42 devolucoes; OBRIGATORIO por OP-947 |  |
| PROP-T-272 | research/tarefas/T-272/outbox/propostas.md | 3eca51df605b65d010f890c8c7d5c1e2c8ee73b2af5b22dd59661c76fa1cb32e | proposta que originou T-274 (versao corrigida: A = teto 42, minimo desconhecido); OBRIGATORIO por OP-947 |  |
| RC-T-273 | research/revisoes/RC-T-273-aresta-contexto-pronto-executando-sem-brecha-de-separacao-re.md | ba60fc576baaab39125ce034f9f9c3c35d2e1065c94767bd4bba4f56e9f53d14 | parecer do precedente de implementacao na mesma ferramenta |  |
| RES-T-273 | research/tarefas/T-273/outbox/resultado.md | b088f1a229cc2e1c3ce25f63c84d479e46bbd37bca83af003b343ec1d1c0c8ed | precedente: pre-registro, copia em tmpdir, testes, mutantes |  |
| medir_fluxo_t272 | research/tarefas/T-272/outbox/codigo/medir_fluxo_t272.js | cefa3035fc634c3827299a671b6cc52971217a0fd66631c5a404916689f48475 | instrumento: A.elegiveis (criterio de morte) |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | b684a22780540d1c677dca1f2126fb9ec76d344344e227f795e590633b2bfee2 | NEXT, exigirSeparacao, transitionTask; alvo (nivel 3) |  |
| research.ferramentas.revisao-critica | research/ferramentas/revisao-critica.js | 37e8be1dd6eb89f63edaf84d9c9093d11444979220e8511776d022c6a44f28f5 | estrutura/vigencia do parecer |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | 265e38393141d655696948c7f588351d8ed949ec2264cc2cb435709d174916a6 | ancoras de nivel 3 (nao editar) |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | cabecalho |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | historico |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | afirmacao de ausencia |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/metadata.js | dependencia estatica de tarefas.js/revisao-critica.js, nao lida na etapa 1; mudanca e aresta em NEXT/exigirSeparacao/transitionTask; regressao coberta pela suite executada |
| research/ferramentas/lease.js | dependencia estatica de tarefas.js/revisao-critica.js, nao lida na etapa 1; mudanca e aresta em NEXT/exigirSeparacao/transitionTask; regressao coberta pela suite executada |
| research/ferramentas/papeis.js | dependencia estatica de tarefas.js/revisao-critica.js, nao lida na etapa 1; mudanca e aresta em NEXT/exigirSeparacao/transitionTask; regressao coberta pela suite executada |
| research/ferramentas/propor.js | dependencia estatica de tarefas.js/revisao-critica.js, nao lida na etapa 1; mudanca e aresta em NEXT/exigirSeparacao/transitionTask; regressao coberta pela suite executada |
| research/ferramentas/montar-contexto.js | dependencia estatica de tarefas.js/revisao-critica.js, nao lida na etapa 1; mudanca e aresta em NEXT/exigirSeparacao/transitionTask; regressao coberta pela suite executada |
| research/ferramentas/historico.js | dependencia estatica de tarefas.js/revisao-critica.js, nao lida na etapa 1; mudanca e aresta em NEXT/exigirSeparacao/transitionTask; regressao coberta pela suite executada |
| research/ferramentas/despertar.js | lido na etapa 0 so nas linhas ~1324-1366 (ator_devolucao filtra em_revisao: o despertar ja respeita a guarda); consumidor de tarefas.js, regressao coberta pela suite executada |
| research/ferramentas/planejar.js, montar-contexto.js, propor.js, metadata.js, papeis.js, evidencia.js, historico.js, zeladoria.js, retrospectiva.js, painel/ | consumidoras; aresta ACRESCENTADA, nenhuma removida; regressao pela suite |
| research/testes/*.test.js | a suite e EXECUTADA como regressao; 420 KB estourariam o teto; helpers lidos na etapa 0 |
| research/tarefas/*/eventos/*.md, tarefa.md de outras tarefas, research/oportunidades/OP-*.md | dados lidos do disco pelos instrumentos; nao congelados |
| research/revisoes/RC-T-* (exceto RC-T-272 e RC-T-273) | nao instruem esta mudanca |
| research/governanca/papeis/{curador,diretor,planejador,zelador}.md, aposentados/ | nao tocam a aresta |
| fontes-legadas/, artigos/, REGISTRY, labs, research/objetivos/ | tarefa de plataforma, sem afirmacao cientifica |
| research/governanca/protocolos/escalada-ao-dono.md, DEC-009 | ancorados pela catraca; nao editados |
| research/governanca/DESPERTAR.md | nao incluido; a rota do conserto citada vem de FLUXO.md e do papel do integrador |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
