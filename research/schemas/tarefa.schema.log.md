---
id: research.historico.schemas-tarefa-schema
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/schemas/tarefa.schema.md
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Histórico — tarefa.schema.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-04 | arquiteto | DEC-001 | criacao | criado no lote inicial da camada research/, conforme a decisao DEC-001 de convivencia controlada | c78ea81929ba |
| 2 | 2026-08-05 | arquiteto | adicao-arquitetural-05ago | correcao | campos de data usavam criada_em/atualizada_em, divergindo do vocabulario universal do cabecalho | ac1864bc1032 |
| 3 | 2026-08-12 | arquiteto | avaliacao do quadro geral, achado 04 | extensao | o schema nao tinha classe nem criterio_de_morte, que passaram a ser escritos no front matter pela guarda de createTask; schema atras do codigo e a mesma divergencia que a avaliacao achou na taxonomia | e82dca6c81e5 |
| 4 | 2026-08-12 | arquiteto | otimizacao do fluxo: prioridade, vazao e separacao montador x executor | extensao | faltava prioridade, que passou a governar a ordem de atendimento e o envelhecimento no despertar; schema atras do codigo repete a divergencia que a avaliacao achou na taxonomia | 7b65d1ae253b |
| 5 | 2026-08-13 | arquiteto | conserto 3 | correcao | o enum de papel listava 3 dos 7 papeis existentes e nada comparava; o comparador norma-codigo o pegou no primeiro disparo, com papel diretor ja em producao em T-034 | 23f69c66722d |
| 6 | 2026-08-13 | arquiteto | conserto 3 | correcao | o enum de papel listava 3 dos 7 papeis existentes e nada comparava; o comparador norma-codigo o pegou no primeiro disparo | 23f69c66722d |
| 7 | 2026-08-19 | arquiteto | T-071; estado devolvida instalado por T-070 | correcao | a maquina de estados do schema omitia em_conformidade e as duas saidas laterais, e nao declarava as condicionais de devolvida | 66a2fc0d49ec |
| 8 | 2026-08-25 | arquiteto | aposentadoria de montador-contexto, 2026-08-25 | consolidacao | aposentadoria do papel montador-contexto em 2026-08-25: montagem virou etapa 0 do agente-cientifico e este documento foi alinhado ao fluxo sem remover o registro historico do papel anterior | 64831088e0ca |
| 9 | 2026-08-26 | arquiteto | revisao critica da aposentadoria de montador-contexto, 2026-08-26 | correcao | revisao critica da mudanca de 2026-08-25 achou 14 defeitos, 2 bloqueantes: a guarda nova barrava o julgador so em contexto_pronto enquanto o bundle e congelado inteiro em montando_contexto, e a recusa de concorrencia nao gravava tentativa, deixando T-078 orfa sem lease, sem expiracao e sem escalada; a medicao citada para aposentar o papel (12 em contexto_pendente contra zero em contexto_pronto) mediu um despejo administrativo de 2,2s e nao o custo do handoff, e o controle compensatorio atribuido ao revisor-critico nao existia em documento nenhum | 1e693143e54f |
| 10 | 2026-08-26 | arquiteto | criacao do papel zelador, 2026-08-26 | extensao | o Par 3 do validador exige que todo papel vivo esteja no enum de papel do schema de tarefa, e o zelador tinha arquivo sem estar no enum: acrescentado para fechar o par, com a ressalva de que o zelador nao executa tarefa, ele drena a fila de zeladoria | 4ebcee17dc83 |
