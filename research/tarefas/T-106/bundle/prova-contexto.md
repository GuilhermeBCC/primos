---
id: bundle:5fa1f6ba-1e10-47d5-935b-ae434ad3088a:prova-contexto
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:5fa1f6ba-1e10-47d5-935b-ae434ad3088a
tarefa_sha256: 71b2babf78a5352a86d77796d9e85f6ab792bbc8b9e1d274d237a7b77f66b60c
tarefa_contrato_sha256: 3b6606e27b7dddf81d27f0aeda359a1ee1aac80688e6d99713c56cf52e79cf14
manifesto_propriedade_sha256: c7a5753f43a4c39a2a0402675d4d5cc3c7fb102eaf9ceef276cda405cd8add3e
contexto_sha256: 4e8f93d1dcb81cea119c07adbdc0571dc4c76be0e9c04f981a520e3b92341c33
---

# Prova de contexto

## Fontes incorporadas

| entidade | path | resolved_path | origin | origin_state | manifest_sha256 | encoding | raw_sha256 | raw_bytes | frozen_sha256 | frozen_bytes | ultimo_commit | data_ultimo_commit |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| RES-T-106 | research/tarefas/T-106/outbox/resultado.md | research/tarefas/T-106/outbox/resultado.md | research | montando_contexto | 02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30 | utf-8 | 02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30 | 27801 | 02f813fc798fdf8a33f3b8a51dc5d2760723a8426db752aec40199c2874f1d30 | 27801 | 3f891c89 | 2026-08-24 |
| PROP-T-106 | research/tarefas/T-106/outbox/propostas.md | research/tarefas/T-106/outbox/propostas.md | research | montando_contexto | cb0b6cea2a9d76ebe31669d6c9f858d94fbc4d53394d37aa9cd0e6a3622c40c8 | utf-8 | cb0b6cea2a9d76ebe31669d6c9f858d94fbc4d53394d37aa9cd0e6a3622c40c8 | 6178 | cb0b6cea2a9d76ebe31669d6c9f858d94fbc4d53394d37aa9cd0e6a3622c40c8 | 6178 | a1a2c0f7 | 2026-08-24 |
| T-106.outbox.varredura-w | research/tarefas/T-106/outbox/tabelas/varredura_w.txt | research/tarefas/T-106/outbox/tabelas/varredura_w.txt | research | montando_contexto | cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12 | utf-8 | cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12 | 5256 | cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12 | 5256 | 3f891c89 | 2026-08-24 |
| RC-T-106 | research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md | research/revisoes/RC-T-106-o-veredito-falha-por-falta-de-dado-e-negado-pela-propria-ent.md | research |  | 04b8e27d70e99ad49a1027ebff9be8844093be728e0b38a5c793f39ad8e6ef00 | utf-8 | 04b8e27d70e99ad49a1027ebff9be8844093be728e0b38a5c793f39ad8e6ef00 | 18718 | 04b8e27d70e99ad49a1027ebff9be8844093be728e0b38a5c793f39ad8e6ef00 | 18718 | 069b97f6 | 2026-09-04 |
| OP-375 | research/oportunidades/OP-375-t-106-atribui-a-falha-a-falta-de-dado-enquanto-a-grade-secun.md | research/oportunidades/OP-375-t-106-atribui-a-falha-a-falta-de-dado-enquanto-a-grade-secun.md | research |  | d8303e172b8d43f489cf11c05cb32c9d2e304ef1c81c1a7127ccb5e50a9187ff | utf-8 | d8303e172b8d43f489cf11c05cb32c9d2e304ef1c81c1a7127ccb5e50a9187ff | 3959 | d8303e172b8d43f489cf11c05cb32c9d2e304ef1c81c1a7127ccb5e50a9187ff | 3959 | e8ab5b19 | 2026-09-01 |

## Contabilidade do teto

| componente | bytes |
|---|---|
| tarefa.md | 1275 |
| papel congelado | 29491 |
| manifesto de montagem | 26276 |
| instrucoes | 18150 |
| fontes congeladas | 61912 |
| totalBytes comparado ao teto | 137104 |

## Exclusoes

| caminho | motivo |
|---|---|
| bundle de 2026-08-25 (`bundle:12a3b0cc-100b-4919-ae44-1844323a8082`, 18 arquivos, 11 fontes) | retirado do disco antes do `build` por `OUTPUT_EXISTS` e movido para o scratchpad do ator; rastreado em git (`git ls-files research/tarefas/T-106/bundle` devolve 18 caminhos, ultimo commit `7a8fb2e9`). Foi o mundo da MEDICAO; esta volta nao mede |
| research/ferramentas/retrospectiva.js | o terceiro lugar do menor conserto do achado 1, ja corrigido por outro ator em 2026-09-01 e fora da area de escrita desta volta. As dez linhas que importam (89-98) estao transcritas verbatim na secao 4 das Instrucoes, com `sha256` do arquivo e o comando. Congelar o arquivo inteiro (83.241 B) arrastaria o fecho de `require` da ferramenta e convidaria a edita-lo |
| research/tarefas/T-106/outbox/codigo/replay.js | instrumento da medicao de 2026-08-25. O escopo do diretor e *"sem medicao nova"* e o instrumento le a cadeia de eventos viva, fora do bundle; inclui-lo convidaria a remedicao que o escopo proibe. Continua na outbox viva, pinado na secao 5 das Instrucoes |
| research/ferramentas/tarefas.js, research/projecoes/retrospectiva-2026-08-20.md e retrospectiva-2026-08-21.md, research/tarefas/T-072/outbox/resultado.md e propostas.md, research/tarefas/T-047/outbox/resultado.md, RC-T-072, OP-138, OP-225 | as outras fontes do bundle de 2026-08-25: insumo do replay, ancoras de ground truth e contexto da entrega-mae. Nenhuma e necessaria para trocar a causa nem para os achados 2 a 5; o criterio de morte integral, que em agosto so existia em `PROP-T-072`, hoje esta inteiro em `tarefa.md` (evento `000010`) |
| research/projecoes/retrospectiva-*.md (serie inteira presente no disco) | classe excluida em bloco: esta volta nao usa projecao nenhuma, nem como ancora nem como dado |
| research/revisoes/RC-T-106-*.log.md e research/oportunidades/OP-375-*.log.md | historicos companheiros. O fato que importa deles (por que `RC-T-106` esta `resolvida` sem a outbox corrigida) esta dito na finalidade da linha `RC-T-106` e na secao 3 das Instrucoes |
| research/oportunidades/OP-373-*.md e OP-374-*.md | `encerrada` e `recusada` por `grep -m1 "^estado:"`. Sao o destino da proposta 3 e o defeito do carimbo de `propor.js`; o que o executor precisa delas (a classe usada, e que a oportunidade ja existe) esta na secao 6 das Instrucoes e no proprio parecer |
| research/oportunidades/OP-371-*.md | `aceita`; trata do achado 1 de `RC-T-072` (forma da grandeza recente) e e a razao de `W` nao ser recalibrado. O estado esta citado na secao 4 das Instrucoes; o conteudo nao e insumo de conserto de prosa |
| research/oportunidades/OP-450-*.md e OP-488-*.md | `aceita` as duas; pelo titulo e pela `origem` (`T-113`, `T-116`) medem defeitos do criterio `C` pre-registrado na secao 1.4 de `RES-T-106`. Fora do escopo do evento `000011` e dentro da faixa autenticada; nomeadas na secao 7 das Instrucoes para que a entrega declare que nao foram tratadas. A montagem leu so titulo, origem e estado |
| as outras 22 oportunidades que `grep -l "T-106" research/oportunidades/*.md` devolve (27 arquivos nao-log no total; `OP-373`, `OP-374`, `OP-375`, `OP-450` e `OP-488` tratadas acima) | lidas por titulo e estado na montagem: `OP-368`, `OP-431`, `OP-443`, `OP-445`, `OP-447`, `OP-448`, `OP-449`, `OP-451`, `OP-452`, `OP-461`, `OP-489`, `OP-491`, `OP-495`, `OP-521`, `OP-524`, `OP-559`, `OP-564`, `OP-566`, `OP-633`, `OP-645`, `OP-740`, `OP-749`. Tratam de ferramenta do fluxo, de outras tarefas da linhagem ou citam `T-106` de passagem; `grep -m1 "^origem:"` nas 22 nao devolve `T-106` em nenhuma (as de origem `T-106` sao `OP-373`, `OP-374` e `OP-375`). Exclusao por titulo e leitura rasa: se alguma mudaria a conclusao, a pergunta 10 do revisor a alcanca por esta lista |
| research/oportunidades/OP-786-*.md e OP-803-*.md | vieram na ordem do despertar. `OP-786` (`papel_alvo declarado`, `recusada`) trata de `despertar.js` e nome de subator; `OP-803` (`cita ferramenta ou artefato desta ordem`, `aberta`) trata dos achados 2 e 3 de `RC-T-119` sem conserto em `RES-T-119`. Lidas inteiras; nenhuma toca `T-106`. `OP-803` e a mesma familia de defeito em outra tarefa (parecer resolvido com achados menores sem conserto), nao insumo |
| research/tarefas/T-107/, T-105/, T-072/ e as tarefas posteriores da linhagem que citam `RC-T-106` | `T-107` (`concluida`) nasceu da proposta 2 e recebeu o achado 5 como insumo; `T-105` e `T-072` estao `bloqueada`. Esta volta nao afirma nada sobre o que elas fizeram; a montagem leu so `estado_operacional` |
| nucleo legado (`fontes-legadas/brain/REGISTRY.md`, `.research/STATE.md`, `.research/RETRACTIONS.md`) e perfil normativo (`research/MANIFESTO.md`, taxonomia, schemas, protocolos) | esta volta nao afirma novidade cientifica nem toca claim; o objeto e parametro de ferramenta de fluxo. `grep -c "RC-T-106\|OP-375\|RES-T-106\|PROP-T-106" research/migracao/propriedade.md` devolve 0: nenhuma das entidades do bundle esta no manifesto de propriedade, todas do lado `research/` |
| research/tarefas/T-106/eventos/ e tentativas.jsonl | historico operacional. O motivo do evento `000011`, que define o escopo, esta citado verbatim na secao 2 das Instrucoes |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|

Total comparado ao teto (`totalBytes`): 137104. Limite: 1000000.
