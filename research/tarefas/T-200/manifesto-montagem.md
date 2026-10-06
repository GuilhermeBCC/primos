---
id: montagem:T-200:9a77fb83-3426-4c40-b02b-78218b811586
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-06
atualizado_em: 2026-10-06
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-200
papel: agente-cientifico
tarefa_sha256: 91f208cf47c75f1fbe6d77f25bd26d2ea9bdd5185f42b60740bd05b0b05519a7
tarefa_contrato_sha256: b53fbd3f112c08ec505b06502ad0e268b282c4afded3559a0f098d9ccb1daf74
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-200

## Instrucoes

Oportunidades de origem: research/oportunidades/OP-721-*.md e research/oportunidades/OP-639-*.md. Mesmo arquivo e mesma familia de defeito (transicao que fecha ou congela tarefa sem o ator que a separacao exige), por isso uma tarefa so. Entradas: research/ferramentas/tarefas.js (EXIGEM_ATOR, linha 814 por grep em 2026-09-24; bloco QUORUM_INSUFICIENTE, linha 932, que le `status === "concluida" || status === "devolvida"`), research/testes/operacao.test.js (testes OP-081 e OP-714, que protegem a saida `bloqueada` de ator barrado por separacao). Saidas: na outbox, a copia corrigida de tarefas.js e os testes novos, com a medicao antes/depois numa raiz temporaria. tarefas.js esta em ARQUIVOS_ANCORADOS de catraca-normativa.js: a instalacao passa pelo quorum de nivel 3. NAO fazer: nao mexer nas rotas de quorum de nivel 3 que sao objeto de T-196 (OP-701), viva; nao mudar NEXT (arestas do grafo); nao reescrever eventos historicos com `ator: null`. NAO promover claim, nao classificar, nao escrever em legacy/ nem em fontes-legadas/ (a barra e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador). CRITERIO DE MORTE: ver campo. Criterio de aceitacao: a entrega declara o que mediu (com comando e saida), o que nao mediu, e o limite do que afirma; npm test e npm run research:preflight rodados depois da mudanca, com a saida registrada.

Remontagem de 2026-10-06 (agente-4, depois do reescopo do diretor agente-1, eventos 000011 e 000012). O contrato vigente e o objetivo e o criterio_de_morte de tarefa.md, nao o paragrafo acima, que e o texto de 2026-09-24: as linhas citadas ali envelheceram (no vivo congelado aqui, sha256 0a58e4cc..., grep -n deu EXIGEM_ATOR na linha 917, QUORUM_INSUFICIENTE na 1036, NEXT.em_revisao.add("falhou") e add("cancelada") nas 83-84; em montar-contexto.js, sha256 c0b00150..., REGRA_CRITERIO_MORTE na 504), e T-196 esta concluida, entao a ressalva sobre ela fica como cautela (nao tocar rotas de quorum de nivel 3), nao como impedimento. Partir do tarefas.js congelado neste bundle (o vivo de 2026-10-06), nunca da copia d14b2a35... da outbox anterior; da entrega anterior entram so resultado.md, ensaio-tarefas.js e usar-copia.js, como registro. Escopo do conserto, em tres itens: (1) OP-721: bloqueada e cancelada passam a exigir --ator (ATOR_OBRIGATORIO) sem perder a saida bloqueada de quem esta barrado por separacao (testes OP-081 e OP-714 de operacao.test.js); (2) OP-639 e OP-783(b): falhou e cancelada entram na guarda QUORUM_INSUFICIENTE junto com concluida e devolvida, valendo a partir de em_revisao e de em_conformidade, sem mudar NEXT; (3) OP-783(a) e RC-T-200: falhou por criterio de morte e ato do revisor-integrador a partir de em_conformidade; reescrever REGRA_CRITERIO_MORTE em montar-contexto.js, o comentario de NEXT.em_revisao.add("falhou") em tarefas.js e o teste OP-362 de operacao.test.js, que pina o texto; os papeis revisor-critico.md e revisor-integrador.md estao no bundle para conferir que nenhum texto de papel contradiz a escolha (nao sao alvo de edicao). Saidas na outbox: resultado.md; codigo/tarefas.js e codigo/montar-contexto.js corrigidos; codigo/operacao.test.js corrigido; um script de sondas com module.exports e require.main que compara o congelado e a copia em raiz temporaria, uma sonda antes/depois por clausula do criterio de morte, inclusive em_conformidade -> falhou --por-criterio-de-morte por integrador distinto; tabelas/*.txt com as saidas de npm test com a copia e da corrida de controle no mesmo commit. A execucao de npm test e das sondas usa as dependencias de runtime do repositorio como ambiente (listadas em Exclusoes), sem le-las como fonte documental. Nao instalar nada no vivo: tarefa.md nao autoriza escrita fora da outbox, e tarefas.js esta em ARQUIVOS_ANCORADOS (instalacao por quorum de nivel 3).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | 0a58e4cc682c1ed74b146135da273e1f2cb5f5e8c0943070c8ff674611c59f49 | alvo do conserto (vivo de 2026-10-06) |  |
| research.ferramentas.montar-contexto | research/ferramentas/montar-contexto.js | c0b00150502d5113080f4fdd848c130ae8bf08147d6105eb4bd87634da7130a4 | alvo do conserto (REGRA_CRITERIO_MORTE) |  |
| research.testes.operacao | research/testes/operacao.test.js | e1fb7624609a30a82cf97200aa1bac0edb061e87b99218e59b4ec3971ce76808 | testes OP-081, OP-714, OP-362 e fixture T-700 |  |
| research.ferramentas.catraca-normativa | research/ferramentas/catraca-normativa.js | 265e38393141d655696948c7f588351d8ed949ec2264cc2cb435709d174916a6 | ancoragem de tarefas.js (quorum de nivel 3) |  |
| OP-721 | research/oportunidades/OP-721-bloqueada-e-cancelada-ficam-fora-de-exigem-ator-de-qualquer-.md | 4301934e82bf82f3b03451a6f0ff34074c52526f184b4a8314e16ba38e1041ab | oportunidade de origem |  |
| OP-639 | research/oportunidades/OP-639-em-revisao-falhou-fecha-terminal-com-quorum-de-um-medido-por.md | a4b7a0061cb885a35437de37625976134f84f2c38f2e88bf197b246a0cad1e38 | oportunidade de origem |  |
| OP-783 | research/oportunidades/OP-783-conserto-de-t-200-e-parcial-barra-o-juiz-de-merito-em-em-rev.md | 5a99ba1a92a9f1dbd28f4b37fb7df39817c28e96f523ae1fc8228b69429b8e1c | lacunas que o reescopo atende |  |
| RC-T-200 | research/revisoes/RC-T-200-reparo-das-portas-deixa-briefing-e-cancelamento-terminal-div.md | 00d4eaf54f0b40ee15449a2d19ff96847e2e08b198fab970b3a00f05ea58b74c | parecer de merito da entrega anterior |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 13c56b98548fcee43761749d0b469d10769fca3120ac7e868cf290211635af58 | papel do executor |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | texto de papel sobre falhou (conferencia, nao alvo) |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | 10e3a28e0dbe2062632443d8c255f3f7f9e1240095b07f488b3f0276a6009dbb | texto de papel sobre falhou (conferencia, nao alvo) |  |
| RES-T-200 | research/tarefas/T-200/outbox/resultado.md | 6e5e36491c0f5d8f7db574aa6176b577369199edeab282b56d18cb86bffba6ec | entrega anterior (registro; fonte do reescopo) | montando_contexto |
| T-200/outbox/codigo/ensaio-tarefas.js | research/tarefas/T-200/outbox/codigo/ensaio-tarefas.js | 77c4abd4c84948bd4e276696ed47fc61b913dc8221af0c7645dfc53e21a26f09 | harness do ensaio anterior (registro) | montando_contexto |
| T-200/outbox/codigo/usar-copia.js | research/tarefas/T-200/outbox/codigo/usar-copia.js | 6ea84eae169e9c5ba5f211124d99597f4244d8f26b9e5d3891e2d201ac003788 | hook do ensaio anterior (registro) | montando_contexto |

## Exclusoes

| caminho | motivo |
|---|---|
| perfil normativo automatico do plan (MANIFESTO, taxonomia, schemas, protocolos, PAPEIS.md, papeis planejador/curador/diretor/zelador, montador-contexto aposentado) | conserto de codigo de fluxo; nenhuma conclusao depende de classificacao ou schema; o papel do executor e os dois revisores entram inteiros |
| fontes-legadas/brain/REGISTRY.md, STATE.md, RETRACTIONS.md | fontes cientificas; a tarefa nao toca claim nem retratacao |
| research/migracao/propriedade.md | nenhuma entidade legada envolvida no conserto; o build o le para validar propriedade, e entrar com ele (196257 bytes por wc -c) aproximaria o total do teto sem informar o conserto |
| research/governanca/FLUXO.md | texto de fluxo, nao de papel nem briefing; grep -n falhou em 2026-10-06 achou nele so a linha 256 (escalate_to_owner vira falhou), sem atribuir falhou ao critico |
| research/tarefas/T-200/outbox/codigo/tarefas.js (sha256 d14b2a35...), outbox/codigo/operacao.test.js e outbox/tabelas/*.txt da entrega anterior | superados: partiram do congelado c5e9933e...; o reescopo manda partir do vivo |
| research/ferramentas/metadata.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| research/ferramentas/lease.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| research/ferramentas/papeis.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| research/ferramentas/propor.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| research/ferramentas/revisao-critica.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| research/ferramentas/despertar.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| research/ferramentas/planejar.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| research/ferramentas/evidencia.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| lib/legado.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| research/ferramentas/historico.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| research/ferramentas/oportunidades.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| research/ferramentas/validar.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| research/ferramentas/propriedade.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| research/ferramentas/labs.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| research/ferramentas/retrospectiva.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| research/ferramentas/preparar-linhagem.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| research/ferramentas/portao-precedencia.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| research/ferramentas/extrair-declaracao-js.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| research/ferramentas/recertificar.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| research/ferramentas/projetar.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| research/ferramentas/zeladoria.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| research/ferramentas/painel/quadro.js | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |
| package.json | comando npm test (script test: node test/run.js); fora de research/ e sem entidade no manifesto de propriedade, o build o declara nao resolvido se entrar em Arquivos; usado so como ambiente |
| test/run.js | runner de npm test; mesmo motivo de package.json |
| demais arquivos de research/testes/ e research/ferramentas/ carregados por npm test | dependencia de runtime de npm test e das sondas; execucao usa o repositorio como ambiente de teste, nao integra conclusao documental |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
