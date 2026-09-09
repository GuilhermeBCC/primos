---
id: research.historico.governanca-papeis-revisor-integrador
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/papeis/revisor-integrador.md
criado_em: 2026-08-04
atualizado_em: 2026-08-04
---

# Histórico — revisor-integrador.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-04 | arquiteto | DEC-001 | criacao | criado no lote inicial da camada research/, conforme a decisao DEC-001 de convivencia controlada | d282cba06357 |
| 2 | 2026-08-05 | arquiteto | redistribuicao-agents-05ago | extensao | piso de rigor R3, pacote minimo de avanco e idempotencia da transicao estavam fora do arquivo do papel | 1035ebf93a21 |
| 3 | 2026-08-10 | arquiteto | correcao de datas, 10/ago | correcao | data corrigida de 2026-08-05 para 2026-08-10: os artefatos foram datados pela ultima atividade do loop legado em vez do relogio, e o gerador de claims expos a divergencia ao gravar a data real | 9c60d699545f |
| 4 | 2026-08-12 | arquiteto | DEC-004: fechar o furo do integrador | correcao | estado em_conformidade entra no ciclo e o integrador vira condicao executavel da barra de promocao | 3a1acea9c567 |
| 5 | 2026-08-12 | arquiteto | DEC-005 | correcao | o item 9 mandava conferir um quorum de dois atores refutadores; o integrador confere que o parecer de merito existe e e de outro ator, nao que ele esta certo | 11bcce6000fb |
| 6 | 2026-08-12 | arquiteto | OP-017, rota (a) | extensao | o integrador ganhou o ato de integrar linhagem preparada, que a decisao de OP-017 criou: era o unico papel com autoridade sobre superficie canonica e nao havia procedimento escrito para ele | 0f4c669f0d2f |
| 7 | 2026-08-14 | arquiteto | DEC-004, propagacao pendente | correcao | secao 6 e a tabela R3 ainda exigiam aprovacao explicita do dono para toda promocao, e a secao 7 listava escalate_to_owner - texto pre-DEC-004 que a secao 2 do mesmo arquivo ja contradizia; o unico documento que o papel le mandava esperar por um gate revogado | 6d1db5e8a034 |
| 8 | 2026-08-19 | arquiteto | T-071; estado devolvida instalado por T-070 | extensao | a secao 7 nomeava return_for_formal_fix sem dizer qual transicao a executa: o papel prescrevia uma decisao que o integrador nao sabia como emitir | ca9aac3ac3e2 |
| 9 | 2026-08-30 | arquiteto | OP-474 | correcao | OP-474: a varredura das devolucoes encontrou prescricao de texto com premissa refutada em T-053/000016, recusa justificada de editar regiao congelada em T-107/000013 e correcao de premissa do parecer em T-117/000010; a norma passa a vincular o defeito e a evidencia, deixando redacao sugerida nao vinculante e exigindo que a divergencia medida viaje na reentrega | 51ace62a1d60 |
| 10 | 2026-08-30 | arquiteto | OP-409 | correcao | OP-409: T-048/000013 citou labs.js:203 da copia viva enquanto o executor estava limitado ao bundle, cuja mesma linha era 186 e cujo sha256 divergia; a devolucao agora qualifica cada coordenada com copia e digest, usa a copia congelada para pedir conserto e trata divergencia do vivo como achado ou bloqueio, nao como instrucao silenciosa | 3cc3eb14799d |
| 11 | 2026-08-30 | arquiteto | OP-437 | correcao | OP-437: a verificacao de proveniencia agora distingue texto versionado em LF de artefato -text ou binario em bytes brutos e exige errata LF/CRLF para pino historico, evitando que normalizacao de checkout seja confundida com adulteracao | 771cb840aae4 |
| 12 | 2026-08-30 | arquiteto | OP-109 | correcao | OP-109: a conformidade de numero computacional deixa de depender do rotulo do documento; auditoria tambem exige gerador, e gerador perdido deve ser declarado e separado de reproducao independente. | b688137baad8 |
| 13 | 2026-09-07 | arquiteto | DEC-007, decisao do dono sobre a ESCALADA AO DONO (3) de T-170 | extensao | T-170 instalou o comando `oportunidades.js sem-desfecho` e a secao 5 do protocolo de oportunidades ja atribuia o dever de chama-lo a quem conclui a tarefa - este papel -, mas o arquivo do papel nao dizia nada disso, e DESPERTAR.md manda o ator nao procurar norma fora do arquivo do proprio papel: o comando existia sem chamador porque o obrigado nao tinha como saber que era ele. Entra o item 10 da lista de conferencia mais a prosa que fixa a ordem (transicionar primeiro, mover depois), os dois casos legitimos de nao mover, a recusa de `falhou`/`cancelada` que DEC-006 secao 6b deixou em aberto, e o aviso de que o identificador `sem_desfecho` e proposta ao dono, nao decisao selada | 3032d829b32f |
| 14 | 2026-09-07 | arquiteto | parecer sub-auditoria-critico sobre a entrada 13 (DEC-007) | correcao | o revisor adversarial mostrou quatro defeitos do item 10 escrito na entrada 13: (a) 'ou registre por que nao' mandava escrever 'no motivo da transicao e no historico da tarefa', mas os dois sao o mesmo lugar e ele ja esta selado quando o item 10 vence -- historico-de-arquivo.md secao 1 isenta eventos/ e tarefa.md de .log.md, e o evento terminal nasce estado_documental final; (b) o comando do item 10 omitia --papel, que marcarSemDesfecho trata como opcional gravando papel 'sistema' no historico da OP; (c) o item 10 dizia 'se a tarefa nasceu de uma' sem a restricao a concluida que o comando impoe; (d) 'a conclusao esta pela metade' nomeava um estado que nao existe na maquina | 69f8433c7a3f |
| 15 | 2026-09-09 | arquiteto | ordem direta do dono, 2026-09-09: propagar DEC-009 secao 4 para os documentos vivos | correcao | a secao 1 sustentava a recusa de estender a faixa falhou/cancelada por analogia com "norma e do dono", afirmacao que DEC-009 secao 4 derrubou em 2026-09-08; o arquivo abre com "nao procure norma fora dele", entao o integrador que so o lesse continuaria com a razao errada para o limite certo. O LIMITE NAO MUDA - o comando recusa e a recusa continua certa -, muda o motivo: editar norma agora exige o rito inteiro (tarefa com criterio de morte, parecer de merito do revisor-critico, conformidade e registro) e, quando o mecanismo de DEC-010 existir (OP-681, T-176), o quorum do nivel da norma; um parecer de conformidade e ator unico e nao e nem o rito nem o quorum. ALTERACAO FEITA NA JANELA SEM GUARDIAO (T-176 executando as 12:15Z de 2026-09-09 UTC), estritamente corretiva: nao cria permissao nova, nao afrouxa as quatro condicoes de AGENTS.md secao 2.5 e nao estende a faixa que DEC-006 secao 6b deixou em aberto | a1e074a86fb5 |
