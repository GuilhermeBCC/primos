---
id: bundle:12a3b0cc-100b-4919-ae44-1844323a8082:prova-contexto
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:12a3b0cc-100b-4919-ae44-1844323a8082
tarefa_sha256: 3c19d240ad5bf378943fbfc595d5541e91ba177fbca8e5bc8cca745777bab56a
manifesto_propriedade_sha256: 130ccb3ac16d3025155666d66e90ea13584025ae2aa6de26c5328db6f8c730ce
contexto_sha256: 9868a213e1dc85475a7868f13b16246e09c84087d1ca5fbb001ba1f47b38610a
---

# Prova de contexto

## Fontes incorporadas

| entidade | path | origin | sha256 | bytes |
|---|---|---|---|---|
| PROP-T-072 | research/tarefas/T-072/outbox/propostas.md | research | b9c9c7c5458b5a0b3ffac1abc4fda694d7ba37e9e176cca799173a1fe112188b | 6686 |
| RES-T-072 | research/tarefas/T-072/outbox/resultado.md | research | 3b992aa872543aefd6188039e9d8ae84cb52821b8b290c5d32a62ad564a3081f | 23228 |
| RC-T-072 | research/revisoes/RC-T-072-os-14-fechamentos-que-acendem-o-alarme-ao-vivo-tem-mediana-0.md | research | bfb7da09fbbb1de04a2635dcb480d6f082b739030121d075dac5cb96edcd7ddf | 18855 |
| RES-T-047 | research/tarefas/T-047/outbox/resultado.md | research | 80399416c8c55347f70d5fd7ced6811af276c1385d3b370ec1f8e5b411921155 | 17016 |
| research.ferramentas.retrospectiva | research/ferramentas/retrospectiva.js | research | b16cfaea1f9d03c5aec25cf2fa3d51c539f1d875557129ecf143f5ff19a18bfa | 40150 |
| research.ferramentas.tarefas | research/ferramentas/tarefas.js | research | 35a338624c984c2f2cf8adf01d5e84e43f41a835163f65a918ee4f4f38007c1a | 55323 |
| RETRO-2026-08-20 | research/projecoes/retrospectiva-2026-08-20.md | research | 232ce05cd84cd134ad47138ce619b95ae0424e6eebe6d16c3b4805efa6472221 | 4872 |
| RETRO-2026-08-21 | research/projecoes/retrospectiva-2026-08-21.md | research | e93aac1ca1c7531a58a84d3198e73f0e7d5468929da54579feff023c76ceec8d | 5460 |
| OP-138 | research/oportunidades/OP-138-propor-js-le-campo-de-proposta-com-regex-de-uma-linha-e-trun.md | research | 87cdfaf3568dd6bafc6deaa18134b94cc117987ff1267a0f51448a1da3eb0d1f | 6807 |
| OP-225 | research/oportunidades/OP-225-media-horas-de-retrospectiva-js-115-e-media-cumulativa-vital.md | research | 77e7e32779f257ab406dfb702262227e7f7e389146dc79be6d961b432c96ee7f | 4713 |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | research | 9307acc851c8af6a953d9ee21d039e852db83277c9794731b9420b713bbc3566 | 7484 |

## Exclusoes

| caminho | motivo |
|---|---|
| research/projecoes/retrospectiva-2026-08-12.md a retrospectiva-2026-08-19.md (sete arquivos) | serie DENTRO da amostra. Os oito valores estao tabulados com fonte e linha em RES-T-047 secao 4 e reproduzidos com n e razao por W em RES-T-072 secoes 5 e 6, os dois congelados aqui; e esta medido que nenhuma das sete contem media_recente_horas, entao elas nao acrescentam a grandeza que T-106 calibra. Excluidas por redundancia declarada, e nao por esquecimento — foi a omissao SILENCIOSA das de 20 e 21/ago que OP-367 mediu contra a montagem de T-072 |
| research/oportunidades/OP-367 | achado sobre a montagem de T-072, com papel_alvo montador-contexto: e dirigido a mim e foi atendido nesta montagem, congelando as projecoes de 20 e 21/ago e declarando as sete de 12 a 19/ago. Nao e contexto do executor |
| research/oportunidades/OP-336, OP-179, OP-212, OP-251 e OP-143 | achados de processo ja resumidos nas Instrucoes com o que o executor precisa fazer a respeito; congelar os cinco integrais convidaria a reconciliar defeito de fluxo alheio, que nao e esta tarefa |
| research/oportunidades/OP-142 | encerrada em 2026-08-17 como duplicata exata de OP-138; congelar as duas serviria dois documentos do mesmo achado |
| research/tarefas/T-047/outbox/propostas.md e research/tarefas/T-073/outbox/resultado.md | pertencem a cadeia de T-072 e nao a de T-106: o que T-106 precisa de T-047 e a secao 4, e o estado de partida de T-073 ja esta consumido dentro de RES-T-072 |
| research/tarefas/T-105 | tarefa irma, criada da mesma decisao de agente-3 e ainda nao executada. Ela varre todos os estados; T-106 calibra a janela. Congela-la convidaria a fazer as duas, e RC-T-072 achado 2 mede que o criterio de morte de T-105 muda com a razao simetrica — decisao que nao e desta tarefa |
| research/tarefas/T-072/bundle/ | copia congelada mais antiga das mesmas fontes; usar as vivas evita servir dois hashes do mesmo arquivo no mesmo bundle |
| research/migracao/propriedade.md | nenhuma das onze entidades deste bundle aparece no manifesto de propriedade, conferido por busca; ele e lido para validar a montagem e nao e fonte desta tarefa |
| legacy/ | nenhuma fonte legada e necessaria: o objeto e parametro de ferramenta de fluxo, nao corpus. A varredura de precedencia leu REGISTRY.md e RETRACTIONS.md e o resultado esta na secao acima |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
| o replay as-of que produziu RES-T-072 secoes 4 a 9 | RC-T-072 achado 3 conferiu que ele nao esta no repositorio nem na entrega: a outbox de T-072 tem so propostas.md e resultado.md, e a busca por as-of, as_of e replay em research/ferramentas/ nao devolve nada. Nao ha o que congelar. O bundle supre o INSUMO (tarefas.js) e abre a outbox para que o de T-106 nao se perca do mesmo jeito |
| projecoes de 22, 23, 24 e 25/ago | nao existem no repositorio: research/projecoes/ tem nove arquivos de retrospectiva, de 12 a 21/ago sem 17/ago. A amostra fora da amostra publicada termina em 21/ago, e todo instante posterior so existe por replay |
| media_recente_horas em qualquer projecao publicada | medido: zero das nove projecoes tem a coluna. A grandeza que T-106 calibra nunca foi impressa em projecao nenhuma, porque a coluna entrou em retrospectiva.js depois delas. Declarado, e nao suprido por esta montagem |
| serie de vazao.paradas filtrada por estado ao longo do tempo | herdada de RES-T-047 secao 5 e de RES-T-072 secao 12 item 5: exige o log de eventos historico por data que nenhuma projecao expoe e que medirVazao nao serializa por tarefa. Continua nao resolvida, e RC-T-072 achado 1 a torna mais relevante — e ela que distinguiria represamento liberado de degradacao de fluxo |

Total de bytes de origem: 224869. Limite: 1000000.
