---
id: research.historico.governanca-despertar
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/DESPERTAR.md
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# Histórico — DESPERTAR.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-12 | arquiteto | criacao dos tres schedulers | criacao | contrato que o agente segue do despertar ao fim da rodada; versionado no repo para o prompt do scheduler ficar minimo | 2564dc7c9f4b |
| 2 | 2026-08-12 | arquiteto | livelock observado na primeira rodada real dos tres agentes | correcao | acrescenta 5.5: ordem que nao pode ser cumprida vira oportunidade mais bloqueio, em vez de terceira confirmacao do mesmo muro | c173bd129b74 |
| 3 | 2026-08-12 | arquiteto | otimizacao do fluxo: prioridade, vazao e separacao montador x executor | correcao | o contrato dizia tres atores e tres agendas, numero que deixou de valer quando a montagem passou a gravar identidade e a ser excluida da execucao | 9e249c37866b |
| 4 | undefined | arquiteto | conserto do portao de julgamento (OP-030) | correcao | documenta proximo_estado null nos degraus de veredito e as portas PARECER_AUSENTE e PARECER_BLOQUEANTE_ABERTO | 6056872253d5 |
| 5 | 2026-08-14 | arquiteto | OP-028 | correcao | documenta ordem.oportunidades e o campo opcional papel-alvo | 3063efce01f3 |
| 6 | 2026-08-15 | arquiteto | OP-072 | correcao | OP-072: secao 1 afirmava quatro atores distintos obrigatorios por tarefa, mas PAPEIS.md secao 9 ja registra que montador pode coincidir com critico ou integrador por decisao deliberada — o codigo (tarefas.js) so impoe tres exclusoes envolvendo o executor mais critico!=integrador; corrigido o texto para nao anunciar um numero que o sistema nao exige nem alcanca | 6b7132fb0951 |
| 7 | 2026-08-19 | arquiteto | T-071 (OP-111 peca 1, OP-169); medido em T-040, T-050 e T-062 | correcao | a secao 1 prometia que o critico nunca coincide com o integrador e nada guardava a volta seguinte a uma devolucao: tres atores foram servidos como revisor-critico da entrega que eles mesmos devolveram | 4ebe19ed9edc |
| 8 | 2026-08-19 | arquiteto | T-071 (revisao da propria entrada 7) | correcao | a entrada 7 atribuia a guarda de separacao a T-071, que so cobre a reescrita dos testes: a guarda nao tem tarefa e sai de OP-111 peca 1 e OP-169, entao o texto passa a datar em vez de citar tarefa errada | b13d91d90e35 |
| 9 | 2026-08-19 | arquiteto | OP-219, medido em T-069 | extensao | a secao 1 dizia 'quem deu o parecer de merito' sem definir o ato, e a exclusao lia so a entrada em em_revisao: quem FECHAVA o degrau afirmava merito julgado e seguia elegivel a integrar a mesma tarefa | 1ed7e2c00b66 |
| 10 | 2026-08-21 | arquiteto | ordem do dono: ajustar as referencias a obsidian/ em todo o projeto, 2026-08-21 | correcao | o caminho do legado citado na norma era obsidian/, que deixou de existir no commit 425706c (2026-08-18): norma que nomeia diretorio inexistente nao proibe nem autoriza nada, e o montador-contexto.md ainda era a especificacao do que a ferramenta de fato faz | 7e8c222158f2 |
| 11 | 2026-08-25 | arquiteto | aposentadoria de montador-contexto, 2026-08-25 | consolidacao | aposentadoria do papel montador-contexto em 2026-08-25: montagem virou etapa 0 do agente-cientifico e este documento foi alinhado ao fluxo sem remover o registro historico do papel anterior | 433a1a8fc9b2 |
| 12 | 2026-08-26 | arquiteto | revisao critica da aposentadoria de montador-contexto, 2026-08-26 | correcao | revisao critica da mudanca de 2026-08-25 achou 14 defeitos, 2 bloqueantes: a guarda nova barrava o julgador so em contexto_pronto enquanto o bundle e congelado inteiro em montando_contexto, e a recusa de concorrencia nao gravava tentativa, deixando T-078 orfa sem lease, sem expiracao e sem escalada; a medicao citada para aposentar o papel (12 em contexto_pendente contra zero em contexto_pronto) mediu um despejo administrativo de 2,2s e nao o custo do handoff, e o controle compensatorio atribuido ao revisor-critico nao existia em documento nenhum | ef928ace98ec |
| 13 | 2026-08-26 | arquiteto | problemas em aberto da revisao de 2026-08-26 | extensao | dois buracos que a revisao critica deixou nomeados e sem conserto: montando_contexto era a unica faixa de trabalho sem nenhuma expiracao, e o dono morto segurava a pasta para sempre (T-078, parada desde 25/ago sem lease) — a posse passa a expirar em 4h, numero tirado do ledger (158 passagens, mediana 3,6 min, p95 25 min, so tres acima de 4h e as tres travadas); e a ordem colava 109 oportunidades sem teto, agora 12 com contagem explicita do que ficou de fora e o comando que lista o resto, porque truncar em silencio e proibido | c1f1464c0159 |
| 14 | 2026-08-26 | arquiteto | OP-426 e OP-446 | extensao | o protocolo nao dizia que os 5 minutos da reivindicacao atravessavam toda a execucao nem como manter a identidade em trabalho longo; documentada a renovacao automatica para 4h ao executar e o comando de renovacao excepcional | 2d7106d34b86 |
| 15 | 2026-08-26 | sistema | revisao-adversarial-zeladoria | correcao | o contrato que todo agente le ao acordar nao mencionava a faixa mais alta da escada: um zelador despertado nao encontrava no documento nem a pasta nem o campo itens da ordem | 68860f0cdd8a |
| 16 | 2026-08-26 | diretor | ordem do dono, 2026-08-26: nao podemos ter despertar e o agente ficar travado | extensao | secao 5.6 nova - barrado por separacao nao e parado, gera um subator. O contrato mandava 'pare e deixe para outro ator' sem prever que nao houvesse outro: em 2026-08-26 o quadro de tres esgotou em DEZ tarefas de uma vez (OP-462, OP-463) e o diretor chamado sobre elas nao tinha saida que preservasse o trabalho - cancelar descarta merito julgado, bloquear torna 'concluida' inalcancavel. A regra fixa que separacao protege julgamento independente e nao uma lista de nomes, com quatro proibicoes que a impedem de apodrecer (nao entregar veredito, nao escolher a prova, um subator por rodada com a recusa valendo, profundidade 1) e o limite de que subator resolve falta de ator e nunca falta de trabalho. Verificada por execucao antes de ser escrita: sub-agente-1-a fechou T-085 achando OP-464 que os tres nao acharam, sub-agente-1-b fechou T-050 (prioridade 0, parada desde 16/ago) corrigindo tres afirmacoes de quem o instruiu. Ajustadas tambem a secao 1 (identidade), a porta SEPARACAO_VIOLADA/QUORUM_INSUFICIENTE da secao 5, o 'ordem null' da secao 2 (fila vazia e esgotamento pedem coisas opostas) e a secao 7 (nova proibicao: comprar veredito) | c072831cbdc6 |
