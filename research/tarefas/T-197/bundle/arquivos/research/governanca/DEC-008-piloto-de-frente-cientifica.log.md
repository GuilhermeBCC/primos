---
id: research.historico.governanca-dec-008-piloto-de-frente-cientifica
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/DEC-008-piloto-de-frente-cientifica.md
criado_em: 2026-09-08
atualizado_em: 2026-09-08
---

# Histórico — DEC-008-piloto-de-frente-cientifica.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-08 | arquiteto | decisao do dono em 2026-09-08 sobre research/avaliacoes/fluxo-ciencia-2026-09-07/proposta-final.md (entrada 2, digest 32c01a9c85fd), apos dois pareceres adversariais | criacao | A avaliacao mediu que a frente cientifica perde a vez pela ordem estrita das faixas de estado, nao pela zeladoria, que estava vazia, e que um caso cientifico completo custa da ordem de duas dezenas de rondas; a proposta consolidada fixou regra de selecao sem estado global, duas cotas separadas e leitura do portao vermelho por causa alheia. O dono adotou o piloto e mandou escrever a decisao nas normas; os arquivos que a recebem sao governanca protegida e so ele pode muda-los. Nenhum codigo muda por este ato; a tarefa de plataforma e o ato seguinte | f5bc21a9adf6 |
| 2 | 2026-09-08 | arquiteto | revisor separado sobre DEC-008 e entrada 3 de proposta-final.md (digest b1f39b7356e5) | correcao | O revisor mostrou que o item 6 dizia que OP-661 nao era pre-condicao enquanto AGENTS.md secao 3 proibe integrar com o portao vermelho, o que impede integrar a propria tarefa de plataforma; o item 6 passa a registrar impedimento de ativacao enquanto o portao estiver vermelho, sem fingir que o piloto comecou, e a secao 1 deixa de dizer que 12 era menor que qualquer caso, porque T-108 cabia; cabecalho cita a entrada 3 da proposta | af729899bc48 |
| 3 | 2026-09-08 | arquiteto | ordem direta do dono, 2026-09-08, apos avaliacao das tres ressalvas de outro agente sobre DEC-008 | correcao | Duas emendas conferidas no codigo: (1) prioridadeEfetiva so ordena dentro da faixa (uma unica chamada, na ordenacao das candidatas da faixa corrente), entao prioridade 0 nao tira a tarefa de preparacao da faixa criada e o precedente T-050 foi fechado por subator com --tarefa, nao pela prioridade; o item 8 passa a autorizar, uma unica vez e so para a preparacao, atendimento dirigido por subatores vinculados com separacao mantida. (2) O modo --tarefa cobre so as faixas de estado e sai sem procurar bloqueio nem lab (OP-475, retorno com ordem nula), entao a frente passa a ser tarefa e lab: o item 1 cobre a tarefa em bloqueada e o lab servido ao diretor para a decisao de continuidade quando a tarefa terminar; o item 2 mantem o lab na frente ate essa decisao. FLUXO.md e DESPERTAR.md recebem a mesma frase | c47fd83994cb |
| 4 | 2026-09-08 | arquiteto | revisor separado sobre a entrada 3, 2026-09-08 | correcao | Tres ajustes apontados: a citacao de linha passa a 1307-1314, o bloco inteiro que devolve ordem nula; T-050 passa a ser precedente do mecanismo e nao do gatilho, porque la o modo vinculado foi acionado por esgotamento e aqui pela decisao; a secao 3 registra a nota nova em DESPERTAR.md 5.6, sem a qual o ator que le so o proprio contrato nao saberia da excecao | 7cb8391118af |
| 5 | 2026-09-08 | arquiteto | ordem direta do dono, 2026-09-08: criar a tarefa de preparacao e transformar OP-661 em tarefa | extensao | Secao 5 nova nomeia as duas tarefas criadas pelas ferramentas do projeto: T-174, preparacao que implementa o item 1 em despertar.js com atendimento dirigido e cota de 12 rondas; T-175, derivada de OP-661 por planejar.criar, que leva o dossie C-020 ao estado que a evidencia sustenta para o portao voltar a verde, na fila ordinaria e sem atendimento dirigido. O item 6 continua valendo: T-174 nao integra enquanto o portao estiver vermelho. A secao 4 passa a dizer que nomear a tarefa foi o ato seguinte, ja feito | 2ed8e04e23ed |
| 6 | 2026-09-09 | arquiteto | ordem direta do dono, 2026-09-09: dar atendimento dirigido a T-175 | correcao | A entrada 5 deixava T-175 na fila ordinaria. Medido em 2026-09-09: T-175 continuava em criada sem ordem nem recusa (sem tentativas.jsonl) enquanto o sistema rodou cerca de 11 rondas em outras tarefas, e o portao vermelho que ela resolve impede toda integracao, inclusive a de T-174. O dono estendeu o item 8 a T-175: a secao 5 e o item 8 passam a nomear T-174 e T-175 como as unicas tarefas com atendimento dirigido | 46071a93dc44 |
