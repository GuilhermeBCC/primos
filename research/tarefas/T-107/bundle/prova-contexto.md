---
id: bundle:2f062cbc-9be2-4ff3-a6bf-af34d757debf:prova-contexto
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:2f062cbc-9be2-4ff3-a6bf-af34d757debf
tarefa_sha256: 5b1d8e38c2ec4ec4414a2e4263a53f048aecbc5a99bcd56dd0017742cd43df97
tarefa_contrato_sha256: e3f3bc90787243007b7f1dd148a38d82eed7cb7e4bebcfcbfa6ca4d53bd81750
manifesto_propriedade_sha256: cb3b4fc9c5a5dd1465aa53712e209b99f72bc20efa561ee3eb6ef45dbe49f27d
contexto_sha256: a72a301d3408a2b6d2c3f867e4d36fbf4eb9b99955db762f9e2ebf605d89ac30
---

# Prova de contexto

## Fontes incorporadas

| entidade | path | origin | sha256 | bytes |
|---|---|---|---|---|
| RES-T-106 | research/tarefas/T-106/outbox/resultado.md | research | 02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30 | 27801 |
| RC-T-106 | research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md | research | ba799723c655f8656dc1ed2dab68b97647c8f595c676adf03d3e2cce172cdde4 | 18700 |
| PROP-T-106 | research/tarefas/T-106/outbox/propostas.md | research | cb0b6cea2a9d76ebe31669d6c9f858d94fbc4d53394d37aa9cd0e6a3622c40c8 | 6178 |
| RES-T-072 | research/tarefas/T-072/outbox/resultado.md | research | 3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f | 23228 |
| RC-T-072 | research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md | research | bfb7da09fbbb1de04a2635dcb480d6f082b739030121d075dac5cb96edcd7ddf | 18855 |
| RES-T-047 | research/tarefas/T-047/outbox/resultado.md | research | 80399416c8c55347f70d5fd7ced6811af276c1385d3b370ec1f8e5b411921155 | 17016 |
| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | research | 5a7696111a43f2531a65bfa434fe5aa2a24c564095711bae9c216315c068ca90 | 46657 |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | research | 3e7aa07685b9de1f791253e7af6d38dde40dc666c552691bf5dbb7d77562a403 | 16920 |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/tarefas.js | congelado no bundle de T-106 porque la o replay tinha de ser escrito. Aqui NAO: a comparacao do criterio de morte e aritmetica sobre series ja publicadas e transcritas, e congelar o insumo do replay convidaria a reimplementa-lo e a medir instante novo, que e outra tarefa. Se o executor concluir que precisa medir, isso e devolucao com ponto-alvo e nao leitura extra |
| research/ferramentas/metadata.js, lease.js, papeis.js, propor.js, revisao-critica.js, labs.js, oportunidades.js | os require relativos de retrospectiva.js e tarefas.js. Excluidos porque retrospectiva.js entra como LEITURA e nao como programa; fechar a transitividade (OP-394) custaria a cadeia inteira de ferramentas para um arquivo que ninguem vai executar |
| research/projecoes/ (nove retrospectivas, 12 a 21/ago sem 17/ago) | os oito pontos de RES-T-047 secao 4 estao tabulados com fonte e linha na propria RES-T-047, e a serie de janela por W neles esta em RES-T-072 secao 5 — as duas congeladas aqui. Nenhuma projecao publicada tem coluna media_recente_horas (medido em RES-T-106 e reconferido pelo revisor em RC-T-106: zero ocorrencias em nove arquivos), entao elas nao acrescentam a grandeza que T-107 ordena. Excluidas por redundancia declarada, e nao por esquecimento — foi a omissao SILENCIOSA de projecao que OP-367 mediu contra a montagem de T-072 |
| research/oportunidades/OP-138, OP-174, OP-179, OP-212, OP-251, OP-336, OP-373, OP-394, OP-443 | achados de processo, todos resumidos nas Instrucoes com o que o executor precisa fazer a respeito e com o numero que os sustenta. Congelar nove integrais convidaria a reconciliar defeito de fluxo alheio, que nao e esta tarefa |
| research/tarefas/T-105 | tarefa irma de T-106, criada da mesma decisao. Nao toca a estatistica de selecao de janela |
| research/tarefas/T-106/bundle/ | copia congelada mais antiga das mesmas fontes (RES-T-072, RC-T-072, RES-T-047 com os mesmos sha256, e retrospectiva.js e tarefas.js com sha256 JA DIVERGENTES do vivo). Usar as vivas evita servir dois hashes do mesmo arquivo no mesmo bundle |
| research/migracao/propriedade.md | nenhuma das oito entidades deste bundle aparece no manifesto de propriedade, conferido por busca literal por RES-T-106, RC-T-106, PROP-T-106, RES-T-072, RC-T-072, RES-T-047, retrospectiva e T-107 (zero linhas). Ele e lido para validar a montagem e nao e fonte desta tarefa |
| legacy/ | nenhuma fonte legada e necessaria: o objeto e uma estatistica de selecao de parametro de alarme de fluxo, nao corpus. A varredura de precedencia leu REGISTRY.md e RETRACTIONS.md e o resultado esta na secao acima |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| research/tarefas/T-106/outbox/tabelas/varredura_w.txt | a tabela com a serie por instante de todas as grades. parseMarkdownFile devolve id nulo (artefato de outbox nasce sem front matter) e artefatoOutboxConcluida recusa porque T-106 esta bloqueada e nao concluida. Residuo de OP-174, que foi encerrada consertando o caso concluida e proibindo por criterio de morte o caso mutavel. SUPRIDA por transcricao integral acima, com sha256 cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12 |
| research/tarefas/T-106/outbox/codigo/replay.js | o instrumento que gerou a tabela acima, e cuja gravacao na outbox foi o conserto que RC-T-072 achado 3 pediu e que OP-251 ampliou a allowlist para permitir. Irresoluvel pela mesma causa. NAO suprida, e nao precisa ser: esta montagem nao autoriza medir instante novo. O ciclo que OP-251 abriu — gravar o instrumento para o proximo reusar — nao fecha enquanto a tarefa produtora estiver bloqueada |
| serie de media_recente_horas em qualquer instante posterior a 25/ago 00:00Z | so existe por replay, e replay nao esta autorizado nesta tarefa. A candidata e julgada nas duas grades que o criterio de morte nomeia, ambas historicas e congeladas |
| serie de vazao.paradas filtrada por estado ao longo do tempo | herdada de RES-T-047 secao 5, RES-T-072 secao 12 item 5 e RES-T-106 limitacao 4. Continua nao resolvida em todas as montagens desta linhagem, e nao alcanca o objeto de T-107 |

Total de bytes de origem: 242100. Limite: 1000000.
