---
id: montagem:T-278:aabd0f02-7760-4712-bfa2-2b45b3459dbe
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-10-28
atualizado_em: 2026-10-28
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-278
papel: agente-cientifico
tarefa_sha256: 96f11c7848208f6a60a3d577f09b3fdd68328bd487bbc5ee5d40097c16d6d18e
tarefa_contrato_sha256: 4dca5832ed814f60c523fc2b9cd84d3bb47079e84aa352683d5971c2084a4272
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-278

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-946-bloqueios-tarefas-que-passaram-por-bloqueada-carregam-42-das.md (OP-946). Por que vale: **[não-verificado: script fora do repositório]** Números de rodadas e de horas desta OP (2161/1728 rodadas; B 15/7/6 de 195; A 42 de 2161 e 6 de 81; 953/2161 e 246; horas 30 812, 47,66% e 26,89%; 38,8% sem as cinco tarefas) vêm de `rounds.js` (sha256 `64b51730151a5fbb66766f571cd28ea358be44655a18a0c97d07452fe8212ef1`), `hrs.js` (`772f30653b9ab27d78bbc5d440c9492b2c1819097e90df71e376e637cd300020`) e `elig.js` (`7643216306ce37ae89411a83b4fb6bb94cea17f14d0f836eb0c17f8f7da96cf4`), em `C:UsersguilhAppDataLocalTempc272`, não versionados: nem `FONTES-E-ESCRITA.md` nem o schema de revisões admitem anexo de código a parecer. Por AGENTS.md §2.4 não sustentam nada até alguém versionar o script; o que sustenta os vereditos sem eles é o que o cientista publicou (A 42 teto; B 195 transições, 169 em ≤300 s) e a leitura de `tarefas.js`. Divergência 44 × 42: `rounds.js` conta as devoluções com `crit_fechou_sem_bloq=true` (44) e não filtra `repasse=true`; `elig.js` filtra os dois e dá 42 (o valor usado aqui e igual a `A.elegiveis` de `medicao_t272.json`; as 2 a mais têm fechamento do crítico sem bloqueante mas sem sinal de repasse). Custo estimado pela oportunidade: EXIGENCIAS DO PLANEJADOR (planejador-OP946-s1, 2026-10-28): (1) base e ponto de partida: research/tarefas/T-272/outbox/resultado.md sec. 3 e research/revisoes/RC-T-272-t-272-veredito-b-e-ganho-de-a-medidos-em-transicoes-em-rodad.md, mais research/tarefas/T-272/outbox/codigo/medir_bloqueios_t272.js; (2) o script de extracao, classificacao e contagem FICA VERSIONADO DENTRO DA TAREFA (outbox/codigo/, com sha256 no resultado) - o defeito desta OP foi numero de script fora do repositorio (AGENTS.md 2.4), entao numero sem script versionado nao conta; (3) a codificacao das causas (rotulos, regra de atribuicao por entrada, regra de desempate) e gravada num arquivo da tarefa e congelada ANTES de qualquer contagem, com o sha256 dela registrado antes da primeira execucao do classificador; (4) as 138 entradas sao as com estado_destino: bloqueada em research/tarefas/*/eventos/*.md, e o resultado reporta o denominador lido e quantas entradas ficaram sem causa atribuivel; (5) NAO consertar ferramenta nem norma e NAO criar tarefa de conserto: so classificar, contar, estratificar por era e dizer, por causa com >= 20 entradas, se o conserto identificavel e de ferramenta ou de norma; (6) uma causa dita 'com conserto identificavel' nomeia o arquivo e o mecanismo, sem o que nao conta para o criterio. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Morre se, classificadas as entradas em bloqueada de TODAS as eras (as 138 de research/tarefas/*/eventos, estado_destino: bloqueada), nenhuma causa responder por 20 ou mais entradas com conserto de ferramenta ou de norma identificavel (arquivo e mecanismo nomeados). O estrato T >= 200 e reportado a parte como medida descritiva, nao como gatilho de morte. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

DECLARACAO DE LEITURA (etapa 0, antes do congelamento): (1) o Objetivo da tarefa diz 'partindo do estrato mais recente (T >= 200)', copiado da OP; isso contradiz a reformulacao do planejador. Prevalecem o criterio de morte e as exigencias: classificar as 138 entradas em bloqueada de TODAS as eras; T >= 200 e so descritivo. (2) Os eventos de research/tarefas/*/eventos sao lidos do disco pelo script; o bundle nao os congela. (3) A codificacao das causas sera gravada em outbox/tabelas/codificacao_causas.json e congelada por sha256 ANTES da primeira contagem. (4) Nao consertar nada: so classificar e contar.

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
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 59139b2f8c9a1db5b9335dc75f98424845a91cf229f1466a08496e92dc251899 | perfil normativo e papel |  |
| research.ferramentas.busca-literal | research/ferramentas/busca-literal.js | d494c4811ea192bea48b2b3464f0db4f02c0b1347388da6881c28cea86cb1ca1 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | 99226f19366b2bb6124b07d6aea5325a10b8dd6928ed41d08dddd48789b46335 | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | db74adb4d2c49d1e33b4368289a86be2b00bdd476ccfaee339d46539a2435c63 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | 4f75874a7d773190f0d6c3641680e9b3140155e41a6c381f731c975fb3e510bf | Wikilink normativo de research/governanca/PAPEIS.md |  |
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
| AGENTS | AGENTS.md | 25100c7c6265209c38b64a7be411e22db86fefd2bf26a089744c5c15434de61b | norma 2.4, 2.5, 2.9, 2.10 |  |
| RES-T-272 | research/tarefas/T-272/outbox/resultado.md | d38004242a0a090102b4d9793553b04ecd2274e1ec98eeb06d0371b5720052a8 | base: sec. 3 bloqueios (T-272 concluida) |  |
| medir_bloqueios_t272 | research/tarefas/T-272/outbox/codigo/medir_bloqueios_t272.js | 51ac8201ddb8cede8eda9a339ae440b542d6346c404f67c7d27cb44e91381165 | script base de leitura dos eventos |  |
| saida_bloqueios_t272 | research/tarefas/T-272/outbox/tabelas/saida_bloqueios.txt | 9dc1a158c2cb207a181ccef45503cf8ae76f741b8617903704e9c3b40dd1bdcf | denominador de T-272 (138 entradas) |  |
| OP-946 | research/oportunidades/OP-946-bloqueios-tarefas-que-passaram-por-bloqueada-carregam-42-das.md | 07ccb5ed2a13846e6755110ea1e084fac7cf3198f8e335ffdb837d1182f02f14 | oportunidade de origem |  |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | b684a22780540d1c677dca1f2126fb9ec76d344344e227f795e590633b2bfee2 | NEXT/arestas para bloqueada; mecanismo do conserto |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/tarefas/*/eventos/*.md (todos) | dados medidos: lidos DIRETO DO DISCO pelo script em outbox/codigo, somente leitura (milhares de arquivos; teto de 1000000 B). A leitura e o proprio instrumento; o resultado publica o denominador lido |
| research/tarefas/*/tarefa.md, research/revisoes/RC-*.md, research/oportunidades/OP-*.md (exceto OP-946) | o motivo de cada bloqueio vem do campo motivo do evento; pareceres e OPs so seriam lidos se a causa de uma entrada nao se decidisse pelo evento, caso em que a entrada fica SEM CAUSA e e contada como tal |
| research/tarefas/T-272/outbox/tabelas/* (exceto saida_bloqueios.txt), codigo/* (exceto medir_bloqueios_t272.js) | nao instruem esta classificacao |
| research/ferramentas/catraca-normativa.js | dependencia estatica de tarefas.js, nao lida na etapa 1: a classificacao e por eventos e a tarefa so classifica e registra oportunidade |
| research/ferramentas/metadata.js | dependencia estatica de tarefas.js, nao lida na etapa 1: a classificacao e por eventos e a tarefa so classifica e registra oportunidade |
| research/ferramentas/montar-contexto.js | dependencia estatica de tarefas.js, nao lida na etapa 1: a classificacao e por eventos e a tarefa so classifica e registra oportunidade |
| research/ferramentas/papeis.js | dependencia estatica de tarefas.js, nao lida na etapa 1: a classificacao e por eventos e a tarefa so classifica e registra oportunidade |
| research/ferramentas/revisao-critica.js | dependencia estatica de tarefas.js, nao lida na etapa 1: a classificacao e por eventos e a tarefa so classifica e registra oportunidade |
| research/ferramentas/evidencia.js | dependencia estatica de tarefas.js, nao lida na etapa 1: a classificacao e por eventos e a tarefa so classifica e registra oportunidade |
| research/ferramentas/historico.js | dependencia estatica de tarefas.js, nao lida na etapa 1: a classificacao e por eventos e a tarefa so classifica e registra oportunidade |
| research/ferramentas/zeladoria.js | dependencia estatica de tarefas.js, nao lida na etapa 1: a classificacao e por eventos e a tarefa so classifica e registra oportunidade |
| research/ferramentas/lease.js | dependencia estatica de tarefas.js, nao lida na etapa 1: a classificacao e por eventos e a tarefa so classifica e registra oportunidade |
| research/ferramentas/propor.js | dependencia estatica de tarefas.js, nao lida na etapa 1: a classificacao e por eventos e a tarefa so classifica e registra oportunidade |
| fontes-legadas/ (REGISTRY, STATE, RETRACTIONS entram por perfil automatico) | sem afirmacao cientifica envolvida nesta tarefa |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
