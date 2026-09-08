---
id: research.historico.governanca-papeis
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/PAPEIS.md
criado_em: 2026-08-04
atualizado_em: 2026-09-08
---

# Histórico — PAPEIS.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-04 | arquiteto | DEC-001 | criacao | criado no lote inicial da camada research/, conforme a decisao DEC-001 de convivencia controlada | caced46092a2 |
| 2 | 2026-08-05 | arquiteto | adicao-arquitetural-05ago | extensao | revisor-critico e o alvo de melhoria continua nao existiam no mapa de papeis | caced46092a2 |
| 3 | 2026-08-10 | arquiteto | correcao de datas, 10/ago | correcao | data corrigida de 2026-08-05 para 2026-08-10: os artefatos foram datados pela ultima atividade do loop legado em vez do relogio, e o gerador de claims expos a divergencia ao gravar a data real | b518b739034e |
| 4 | 2026-08-12 | arquiteto | avaliacao do quadro geral, achados 02-09 | extensao | diretor, planejador e curador eram despachados pelo despertar e nao existiam nesta norma; a tabela de segregacao nao cobria nenhum papel que cria trabalho | a19916c281c8 |
| 5 | 2026-08-12 | arquiteto | otimizacao do fluxo: prioridade, vazao e separacao montador x executor | extensao | a norma dizia que um agente nunca ocupa dois papeis na mesma tarefa, mas o codigo so excluia a partir de resultado_entregue: montador e executor podiam ser o mesmo ator, e nada disso estava tabelado | 59aa5bdce211 |
| 6 | 2026-08-14 | arquiteto | DEC-004, propagacao pendente | correcao | secoes 7 e 8 mantinham escala ao dono e decide o destino de cada oportunidade da fila, revogados por DEC-004; a projecao da fila chegou a rotular 18 OPs como aguardando o dono por causa desse texto | b9145456e8f8 |
| 7 | 2026-08-14 | arquiteto | revisao do sistema de papeis, 2026-08-14 | correcao | a tabela de segregacao secao 9 ainda listava o dono como destino do integrador, canal que DEC-004 e o protocolo escalada-ao-dono removeram - restos da mesma propagacao ja corrigida nas secoes 7 e 8; e a secao 10 nao citava o pulso da pesquisa que a retrospectiva emite no mesmo ato | e2d66730edf5 |
| 8 | 2026-08-20 | arquiteto | OP-125, a pedido do dono | correcao | OP-125: a proibicao "revisar entrega que produziu ou bundle que montou" era a unica fonte sem qualificacao contra quatro que a contradizem — PAPEIS secao 9 e ciclo-tarefa registram montador x critico e montador x integrador como NAO exigidas com a razao escrita (livelock em quadro pequeno de atores), DESPERTAR secao 1 diz o mesmo desde OP-072, e exigirSeparacao nunca as implementou; propagacao da decisao de OP-072, nao decisao nova. Custou duas rodadas sem trabalho (T-042, T-045 em 20/ago). Mantida intacta a exclusao que o codigo impoe: critico != executor. Na secao 9, a frase "nunca ocupa dois papeis na mesma tarefa" contradizia, 20 linhas acima, a propria tabela que declara as duas exclusoes nao impostas: qualificada para "dois papeis que o codigo exclua" | efe2bff40086 |
| 9 | 2026-08-21 | arquiteto | ordem do dono: ajustar as referencias a obsidian/ em todo o projeto, 2026-08-21 | correcao | o caminho do legado citado na norma era obsidian/, que deixou de existir no commit 425706c (2026-08-18): norma que nomeia diretorio inexistente nao proibe nem autoriza nada, e o montador-contexto.md ainda era a especificacao do que a ferramenta de fato faz | 46d1d07e2588 |
| 10 | 2026-08-25 | arquiteto | aposentadoria de montador-contexto, 2026-08-25 | consolidacao | aposentadoria do papel montador-contexto em 2026-08-25: montagem virou etapa 0 do agente-cientifico e este documento foi alinhado ao fluxo sem remover o registro historico do papel anterior | 892b89f92473 |
| 11 | 2026-08-25 | arquiteto | OP-217 | extensao | OP-217: o unico papel vivo ainda sem wikilink era revisor-integrador; o link torna seu contrato alcancavel por todo plano de contexto via PAPEIS.md | 1a821a779e77 |
| 12 | 2026-08-26 | arquiteto | revisao critica da aposentadoria de montador-contexto, 2026-08-26 | correcao | revisao critica da mudanca de 2026-08-25 achou 14 defeitos, 2 bloqueantes: a guarda nova barrava o julgador so em contexto_pronto enquanto o bundle e congelado inteiro em montando_contexto, e a recusa de concorrencia nao gravava tentativa, deixando T-078 orfa sem lease, sem expiracao e sem escalada; a medicao citada para aposentar o papel (12 em contexto_pendente contra zero em contexto_pronto) mediu um despejo administrativo de 2,2s e nao o custo do handoff, e o controle compensatorio atribuido ao revisor-critico nao existia em documento nenhum | 3882ea46f057 |
| 13 | 2026-08-26 | arquiteto | decisao do dono sobre roteamento de achados, 2026-08-26 | extensao | o papel zelador foi criado e o indice de papeis precisava lista-lo, senao o portao acusaria papel com arquivo e nao declarado na norma e nenhum agente saberia que a fila de zeladoria existe | a79b11e59490 |
| 14 | 2026-08-26 | arquiteto | Z-002, decisao do dono sobre roteamento de achados, 2026-08-26 | extensao | a entrada 13 carimbou a79b11e59490 e cobria so a listagem do zelador no indice de papeis; a especificacao do papel — secao 10, +35 linhas com Faz, Nunca faz, O que roteia para ele e Saida — foi acrescentada depois do carimbo e ficou sem entrada, deixando o preflight avisar mudou fora do protocolo desde 12:34 de 2026-08-26. O texto de PAPEIS.md nao muda neste ato: so o historico passa a registrar o acrescimo que ja ocorreu | e453065be7f8 |
| 15 | 2026-08-31 | arquiteto | OP-514 | correcao | a competencia do diretor estava acionada por duas ordens servidas sem transicao, mesmo quando as guardas aceitavam um ator e o dry-run era legal; falta de ator agora chega ao diretor apenas por esgotamento comprovado pelas guardas | a29dadf6408b |
| 16 | 2026-09-08 | dono | ordem direta do dono, 2026-09-08, sobre proposta-final.md (digest 32c01a9c85fd) e revisao-adversarial-proposta-final.md | extensao | DEC-008: o Faz do zelador (secao 10) ganha uma linha: durante o piloto de frente cientifica ele pode ser servido so depois da etapa elegivel da frente admitida, e quando servido drena ate o zero do mesmo jeito | caac39ecd178 |
