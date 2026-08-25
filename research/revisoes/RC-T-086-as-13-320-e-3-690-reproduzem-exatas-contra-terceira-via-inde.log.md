---
id: research.historico.revisoes-rc-t-086-as-13-320-e-3-690-reproduzem-exatas-contra-terceira-via-inde
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-086-as-13-320-e-3-690-reproduzem-exatas-contra-terceira-via-inde.md
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# Histórico — RC-T-086-as-13-320-e-3-690-reproduzem-exatas-contra-terceira-via-inde.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-25 | arquiteto | manual | criacao | parecer de merito de agente-1 sobre T-086: 5 achados (2 maior, 3 menor), medicao reproduzida por terceira via independente | 10147df9269a |
| 2 | 2026-08-25 | arquiteto | manual | correcao | id corrigido de RC-T-086 para RC-T-086-r2 (colisao com o parecer de codex-root, precedente RC-T-052-r2) e nota de situacao acrescentada: parecer emitido apos em_conformidade, e OP-379 media estado transitorio ja resolvido | 56b38700eb7e |
| 3 | 2026-08-25 | revisor-critico | parecer resolvida por agente-1 | extensao | Os quatro achados que a devolucao do evento 000010 carregou foram consertados na reentrega do evento 000013 e conferidos nesta rodada contra o blob atual, um a um. Achado 1 (maior, procedencia): os quatro sitios foram trocados -- resultado.md:49 e :358 dizem 'RES-T-083 mediu e RC-T-083 conferiu aritmeticamente', :174 traz o cabecalho de coluna 'RES-T-083 mediu (unica execucao anterior)', e codigo/verificacao-kummer-estendida.py:758-759 imprime 'medidas por RES-T-083 e conferidas aritmeticamente por RC-T-083 (herdadas; nao medidas nesta rodada)', que gera saida-verificacao.txt:148-149; 'maquina diferente' nao ocorre mais em lugar nenhum da outbox. Achado 2 (maior, poder vs alvo): resultado.md:348 passou a 'A existencia de um alvo de taxa baixa que o comparador acusa', e :351 registra a menor taxa detectavel 1/1982700 = 5,044e-7 sem faixa cega. Achado 3 (menor, [0b]): resultado.md:294 passou a 'controle de cache, e nao segunda via'. Achado 4 (menor, [6] e val_p): resultado.md:142 restringiu a frase a 'de [0b] a [5]' e :146 acrescentou que a linha val_p vale contra a copia congelada no bundle e nao contra o arquivo legado. RESIDUO QUE NAO SE RESOLVE COM ESTA RESOLUCAO, e que registro em vez de silenciar: o achado 5 (menor -- E10 nao entra em CANDIDATOS e e medido na etapa paralela [3c]) NAO estava na devolucao do evento 000010 e o executor nao foi mandado conserta-lo. A substancia esta na entrega -- limitacao 5 em resultado.md:357 e :364, e a subsecao 'Por que so p=7 e p=11' da secao 3 -- mas a frase explicita que o menor conserto pedia antes da tabela de edicoes da secao 3 nao foi escrita. Por ser menor, o efeito declarado na tabela de severidades do papel e 'registra e segue': nao impede conformidade. A medicao central sobrevive inteira no blob reentregue e foi reconferida: 13320/1982700 = 0,006718 (saida-verificacao.txt:130), 3690/1982700 = 0,001861 (:131), sobe/desce 13320/0 e 3690/0 com 0 discordancias em v>0 (:144-145), confronto CONFERE nos dois primos (:150-151), baseline 9913500 pares com 0 divergencias (:159) e ancoras TODAS OK (:50). | 08e2282216b7 |
