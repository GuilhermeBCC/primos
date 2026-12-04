---
id: research.historico.governanca-papeis-planejador
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/papeis/planejador.md
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# Histórico — planejador.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-12 | arquiteto | DEC-004 | criacao | quinto papel: converte fila de oportunidades em tarefas, para que o sistema nao pare quando a fila esvazia | 9ea543c015c2 |
| 2 | 2026-08-14 | arquiteto | instrucao do dono, sessao 2026-08-14 | extensao | a ordem da secao 4 punha todo defeito na frente de toda pesquisa, sem valvula: com fila dominada por rito o sistema podia rodar indefinidamente sem testar hipotese e nenhuma regra o acusava; a regra do vazio do pulso-da-pesquisa inverte classe 2 e 3 quando dois pulsos seguidos registram zero hipotese testada | cf723e7fd881 |
| 3 | 2026-08-15 | arquiteto | revisao adversarial da sessao, achado 5 | correcao | a regra do vazio dizia dois periodos consecutivos onde o protocolo diz dois pulsos - periodo nao e termo definido e convida a leitura calendarica que melhoria-continua nega | bda68d6995a3 |
| 4 | 2026-08-21 | arquiteto | ordem do dono: ajustar as referencias a obsidian/ em todo o projeto, 2026-08-21 | correcao | o caminho do legado citado na norma era obsidian/, que deixou de existir no commit 425706c (2026-08-18): norma que nomeia diretorio inexistente nao proibe nem autoriza nada, e o montador-contexto.md ainda era a especificacao do que a ferramenta de fato faz | e6b7c219f8fe |
| 5 | 2026-08-30 | arquiteto | OP-492; OP-506 | correcao | A evidencia ja escrita podia tornar o sucesso vacuo sob o nulo (T-114/T-118) ou impossibilitar o criterio de morte (T-119) antes do congelamento; o planejador passa a confrontar criterios com essa evidencia e a preregistrar limiar de vacuidade quando houver modelo nulo. | 25ae4a8b17f1 |
| 6 | 2026-08-31 | executor | OP-201, conserto real em 2026-08-31 | correcao | OP-201: criterio de morte de T-049 so previa claim vivo (substitui/convive) e o acervo ja tinha C-013 retratado sem registro no ledger, terceiro estado sem saida | dc1e34bb409c |
| 7 | 2026-08-31 | executor | OP-226, conserto real em 2026-08-31 | correcao | OP-226: criterio_de_morte copiado verbatim de oportunidade de conserto para tarefa de medicao chega com sinal invertido, sem checagem de escopo antes de herdar | 3417def10373 |
| 8 | 2026-08-31 | planejador | OP-330, conserto real em 2026-08-31 | extensao | OP-330: criterio de morte de T-090 pedia theta em tolerancia absoluta menor que o passo da grade que produz o numero, satisfazivel so quando o alvo caia quase sobre um ponto da rede | deb4c1e9b363 |
| 9 | 2026-08-31 | planejador | OP-337, conserto real em 2026-08-31 | extensao | OP-337: criterio de morte de T-068 media 6 horas de CPU sem nomear parede ou soma sobre processos, e as duas leituras davam veredito oposto perto de 5h de trabalho serial, penalizando a alavanca de paralelismo | 21d27c96a445 |
| 10 | 2026-09-01 | executor | OP-351, conserto real em 2026-09-01 | correcao | OP-351: sem norma, faixa minima de amostra podia ficar abaixo do numero de parametros do ajuste e fechar por subdeterminacao (T-095, k=6: 21 primos contra 25 monomios) | 64208714c20a |
| 11 | 2026-09-01 | executor | OP-364, conserto real em 2026-09-01 | correcao | OP-364: criterio de morte multi-ponto podia ter ponto sem poder de falseamento (restricao vira no-op), sem norma para conferir censo antes de criar a tarefa | aea32bf8a961 |
| 12 | 2026-09-01 | executor | OP-440, conserto real em 2026-09-01 | correcao | OP-440: acrescenta exigencia de declarar maquina quiescente como pre-condicao quando um criterio ancora limiar em parede medida noutra sessao, apos medir 4,4916x de divergencia sem mudanca de codigo em T-100 | 299337c37db6 |
| 13 | 2026-09-01 | executor | OP-455, conserto real em 2026-09-01 | correcao | OP-455: acrescenta na secao 5 exigencia de nao embutir mecanismo causal junto do gatilho observavel no criterio de morte, apos T-074 disparar o gatilho com mecanismo declarado medido como falso pelo proprio controle positivo | 71a80d239809 |
| 14 | 2026-09-01 | auditoria-externa | ordem direta do dono, 2026-09-01 | reclassificacao | teto automatico da fila desligado por decisao do dono: o nunca de criar acima do teto vira criar sem olhar o tamanho da fila, porque o limite deixou de decidir e o julgamento passa ao papel. Motivo medido: 119 oportunidades aceita contra teto 12, cerca de dez rodadas de espera, e aferir ja acusa 28 de 147 com evidencia movida | 189578670f0e |
| 15 | 2026-10-07 | arquiteto | DEC-012 | extensao | DEC-012: bloco de pausa de plataforma na secao 4, vigente de 2026-10-07 a 2026-10-21. O planejador le so este arquivo, entao e aqui que a decisao precisa estar para ser cumprida; sem trava em codigo porque a trava seria ela propria tarefa de plataforma | 7b67615c1e21 |
| 16 | 2026-10-07 | arquiteto | DEC-012 | correcao | DEC-012, parecer adversarial: o bloco da pausa nao dizia se prevalecia sobre a regra do vazio e sobre 'a classe 1 continua primeiro', e o planejador ficava com duas ordens sem precedencia | db74adb4d2c4 |
| 17 | 2026-11-27 | revisor-integrador | T-308 | extensao | Subsecao 'Aceitar sem criar a tarefa agora': o ato aberta->aceita tem comando (oportunidades.js aceitar) com rastro no .log.md. Z-109 parte a, instalada pelo integrador a partir do diff de T-308; atualizado_em avancado. | a8e378ca5155 |
| 18 | 2026-11-27 | revisor-integrador | T-308 | correcao | atualizado_em do cabecalho avancado para 2026-11-27 apos a instalacao da subsecao de T-308; entrada anterior foi tomada antes desta linha, e esta sela o digest final. | df6e37ca988d |
| 19 | 2026-11-28 | arquiteto | DEC-013 | correcao | DEC-013: ponteiros para arquivos de norma removidos passam a apontar para FLUXO.md, AGENTS.md ou DECISOES.md; nenhuma regra do papel mudou | c822565c086a |
| 20 | 2026-11-28 | agente-cientifico | T-311 (OP-670), devolucao formal do integrador | correcao | T-311 devolvida (item B): remissao a protocolos/oportunidades.md secao 5, apagado por DEC-013, passa a FLUXO.md secao 7. | d46ac2908a6d |
| 21 | 2026-12-02 | agente-cientifico | T-319 | extensao | §2: setima pergunta 'qual e o delta sobre o estado da arte, e onde esta a fonte?' para oportunidade pesquisa; 'seis' vira 'sete' no titulo e no §4 (AGENTS.md §2.13, DEC-015, OP-1051). | 78452f061e20 |
