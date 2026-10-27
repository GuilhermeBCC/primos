---
id: research.historico.governanca-fluxo
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/FLUXO.md
criado_em: 2026-08-04
atualizado_em: 2026-09-08
---

# Histórico — FLUXO.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-04 | arquiteto | DEC-001 | criacao | criado no lote inicial da camada research/, conforme a decisao DEC-001 de convivencia controlada | 81326566b53c |
| 2 | 2026-08-05 | arquiteto | adicao-arquitetural-05ago | extensao | faltava a etapa de revisao de merito entre a execucao e a integracao | 81326566b53c |
| 3 | 2026-08-10 | arquiteto | correcao de datas, 10/ago | correcao | data corrigida de 2026-08-05 para 2026-08-10: os artefatos foram datados pela ultima atividade do loop legado em vez do relogio, e o gerador de claims expos a divergencia ao gravar a data real | 531dcfb9ac01 |
| 4 | 2026-08-12 | arquiteto | avaliacao do quadro geral, achados 02-09 | extensao | o documento de ponta a ponta comecava na montagem e nao dizia de onde vem o objetivo: faltavam o despertar, os tres papeis de criacao e o estado bloqueada | 6477acef549b |
| 5 | 2026-08-15 | arquiteto | revisao adversarial da sessao, achado 3 | correcao | a lista de decisoes validas da integracao mantinha escalate_to_owner, que DEC-004 removeu e revisor-integrador.md e PAPEIS.md ja nao listam - resto de propagacao achado pela revisao adversarial de 2026-08-14 | be3e246dbb54 |
| 6 | 2026-08-25 | arquiteto | aposentadoria de montador-contexto, 2026-08-25 | consolidacao | aposentadoria do papel montador-contexto em 2026-08-25: montagem virou etapa 0 do agente-cientifico e este documento foi alinhado ao fluxo sem remover o registro historico do papel anterior | 8f2b306609ce |
| 7 | 2026-08-26 | arquiteto | revisao critica da aposentadoria de montador-contexto, 2026-08-26 | correcao | revisao critica da mudanca de 2026-08-25 achou 14 defeitos, 2 bloqueantes: a guarda nova barrava o julgador so em contexto_pronto enquanto o bundle e congelado inteiro em montando_contexto, e a recusa de concorrencia nao gravava tentativa, deixando T-078 orfa sem lease, sem expiracao e sem escalada; a medicao citada para aposentar o papel (12 em contexto_pendente contra zero em contexto_pronto) mediu um despejo administrativo de 2,2s e nao o custo do handoff, e o controle compensatorio atribuido ao revisor-critico nao existia em documento nenhum | 0ba0783dcc55 |
| 8 | 2026-08-31 | arquiteto | OP-514 / OP-523 / OP-524 | correcao | a tabela ainda enviava ao diretor duas ordens sem transicao, regra retirada por OP-514, e atribuía montagem somente ao primeiro entrante, tornando invisivel a posse reatribuida apos expiracao; alinhada ao esgotamento por guardas e ao dono vigente | bb255c294d5e |
| 9 | 2026-09-01 | executor | OP-376, conserto real em 2026-09-01 | correcao | OP-376: linha da faixa reivindicada afirmava abandono, e ausencia de transicao nao prova ausencia de processo (T-104 seguiu executando 1h03m apos a lease expirar) | c1fc81f98251 |
| 10 | 2026-09-02 | dono | ordem direta do dono, 2026-09-01 | extensao | Z-041, ordem do dono em 2026-09-01: bloqueio caido ganha faixa propria na posicao 7, acima do estoque de montagem, e a tabela renumera 7-16 para 8-17; o degrau 13 passa a ser so bloqueio com causa viva. Secao nova explica por que a posicao nao e nem acima dos julgamentos nem abaixo da montagem, e a nota do array PRIORIDADE passa a dizer que a linha 7 e avaliada dentro do laco | cc4c982e90e6 |
| 11 | 2026-09-02 | dono | ordem direta do dono, 2026-09-01 | correcao | Z-041, segunda parede: causa caida passa a exigir tres condicoes, e a terceira e nenhum parecer de merito bloqueante aberto contra a tarefa. Medido: das 6 bloqueadas com a OP encerrada em 2026-09-01, 5 tinham parecer bloqueante aberto, e nelas o ato que falta e de revisor-critico, nao de diretor | a9f9c0c48f17 |
| 12 | 2026-09-02 | dono | revisao adversarial de bb50783c, 2026-09-01 | correcao | Z-042: tabela corrigida contra o array (10 contexto_pendente e 11 criada estavam invertidos), linha 0 da zeladoria acrescentada, escalada por esgotamento sai da numeracao porque dispara de dentro do laco, prosa corrige faixa 11 para 10, 21 tarefas para 23 com a decomposicao, 5 de 6 para 5 de 5, e o argumento da terceira condicao passa a citar PARECER_BLOQUEANTE_ABERTO quatro degraus depois em vez de dizer que a porta seguinte nega. Conferencia da tabela agora e por script | 14a336c4ec01 |
| 13 | 2026-09-03 | dono | ordem direta do dono, 2026-09-02 | extensao | Z-045, ordem do dono em 2026-09-02 executando OP-566: degrau 7 novo serve parecer bloqueante aberto que trava tarefa viva ao revisor-critico, com recorte (so o que trava, 14 e nao 103), posicao depois dos degraus de julgamento e antes da faixa de bloqueio caido, separacao (executor barrado, autor autorizado explicitamente) e freio contra fome; tabela renumerada 7-16 para 8-17 e conferida contra o array por script | 5fec3c8822cc |
| 14 | 2026-09-08 | dono | ordem direta do dono, 2026-09-08, sobre proposta-final.md (digest 32c01a9c85fd) e revisao-adversarial-proposta-final.md | extensao | DEC-008: paragrafo depois da tabela de faixas registra o piloto de frente cientifica: enquanto existir piloto-frente-admitida.md e a implementacao estiver integrada, a etapa elegivel da frente e servida antes da linha 0 e de todas as demais; a tabela nao ganha linha porque espelha o array e a frente e decidida antes do laco, como a linha 0; ate a integracao a escada vale sem excecao | 04a88d21064d |
| 15 | 2026-09-08 | dono | revisor separado sobre o paragrafo de DEC-008, 2026-09-08 | correcao | O paragrafo justificava nao abrir linha na tabela por ela espelhar o array, mas a linha 0 e as linhas de traco ja estao fora do array; a razao passa a ser que a tabela descreve o que despertar.js percorre hoje, e a linha da frente entra pelo dono quando a tarefa de plataforma for integrada | 0aeabec36731 |
| 16 | 2026-09-08 | dono | ordem direta do dono, 2026-09-08, emenda 2 de DEC-008 (entrada 3) | correcao | O paragrafo do piloto dizia que a etapa elegivel servida antes de todas as faixas e a da tarefa declarada; passa a ser a da frente declarada, tarefa e lab, porque a decisao de continuidade e do diretor sobre o lab e a tarefa em bloqueada tambem precisa ser servida | d8f9ba950a9e |
| 17 | 2026-10-27 | agente-cientifico | T-273 | extensao | T-273: documenta a aresta contexto_pronto -> executando (rota direta, lease de 4 h, token em CLAIM_TOKEN=) e registra que devolvida -> reivindicada -> executando nao mudou (lease de 5 min, OP-935/OP-937 abertas para esse caminho) | a82dc9972fb8 |
