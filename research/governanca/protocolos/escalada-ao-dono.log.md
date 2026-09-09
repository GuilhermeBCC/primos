---
id: research.historico.governanca-protocolos-escalada-ao-dono
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/protocolos/escalada-ao-dono.md
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# Histórico — escalada-ao-dono.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-14 | arquiteto | instrucao do dono, sessao 2026-08-14 | criacao | DEC-004 revogou o gate do dono mas nao dizia caso a caso o que continua dele; sem lista fechada os agentes escalavam por duvida - 18 OPs rotuladas aguardando decisao do dono e cerca de 15 tarefas de migracao exigindo decisao dele sem norma que sustente | 8aca9611d520 |
| 2 | 2026-08-15 | arquiteto | revisao adversarial da sessao, achado 1 | correcao | a lista fechada do item 1 nomeava AGENTS.md, README.md e DEC-* mas nao os papeis e protocolos de research/governanca/ - um agente lendo so este protocolo poderia concluir que edita PAPEIS.md sem o dono, contradizendo DEC-004 secao 5 que reserva mudar norma sem qualificacao | 27d542693d23 |
| 3 | 2026-08-21 | arquiteto | ordem do dono: ajustar as referencias a obsidian/ em todo o projeto, 2026-08-21 | correcao | o caminho do legado citado na norma era obsidian/, que deixou de existir no commit 425706c (2026-08-18): norma que nomeia diretorio inexistente nao proibe nem autoriza nada, e o montador-contexto.md ainda era a especificacao do que a ferramenta de fato faz | b8bc142fc05d |
| 4 | 2026-09-09 | arquiteto | ordem direta do dono, 2026-09-09: propagar DEC-009 secao 4 para os documentos vivos | correcao | DEC-009 secao 4 derrubou o item 1 desta lista fechada em 2026-09-08 e a secao 8 dela declarou que nao propagava; passados os dias, o item 1 continuava dizendo "nenhum papel do fluxo edita norma", que e o contrario do que estava decidido, e os agentes leem este arquivo e nao a decisao. O item 1 passa a declarar que caiu, com o rito que o substitui, e o numero 1 fica ocupado de proposito porque DEC-009 secao 10 mede a falha grave pelos rotulos "itens 3, 4 ou 5" e renumerar apagaria a medida. Mesma passada corrige a referencia cruzada "PAPEIS.md secao 8" para "secao 7", onde a expressao governanca protegida de fato esta (PAPEIS.md linha 208; a secao 8 e Segregacao minima). ALTERACAO FEITA NA JANELA SEM GUARDIAO: o mecanismo de quorum graduado de DEC-010 nao existe (OP-681 aberta, T-176 executando as 12:15Z de 2026-09-09 UTC), e esta escrita e estritamente corretiva/sincronizadora - nao cria permissao que DEC-009 secao 4 nao tenha criado, nao afrouxa nenhuma das quatro condicoes de AGENTS.md secao 2.5, nao remove nem altera os itens 2 a 5 desta lista, e acrescenta a advertencia de que afrouxar e a falha que DEC-009 secao 10 manda reverter | 1c3c791ea033 |
| 5 | 2026-09-09 | arquiteto | catraca de T-176 reprovando a entrada 4, na mesma rodada | correcao | corrige a entrada 4, que fica como esta pelo append-only. Duas coisas mudaram entre uma e outra. (a) A entrada 4 reescreveu o paragrafo do item 1 e apagou o texto literal "Mudar norma - AGENTS.md, README.md, as decisoes DEC-*, os papeis"; as 12:19Z de 2026-09-09 UTC node research/ferramentas/validar.js devolveu 2 erros, o segundo sendo "catraca de norma (T-176, nivel 3) reprovou 'escalada-1-item1' [escalada-ao-dono.md secao 1]: ancora presente 0x, exigido 1x". O paragrafo original volta VERBATIM e a correcao passa a ser puramente ADITIVA - um bloco de citacao logo abaixo dizendo que o item caiu, o que vale hoje, e por que o numero 1 nao e renumerado. Isso e o que a catraca permite por desenho (acrescentar passa, remover reprova) e deixa a norma derrubada legivel como registro em vez de apagada. Validador de volta a 1 erro (C-020, outro ator). (b) A entrada 4 afirmava que o guardiao nao existia: entre 12:15Z e 12:17:35Z de 2026-09-09 UTC, T-176 entregou research/ferramentas/catraca-normativa.js ligado a validar.js. O texto passa a registrar o estado medido as 12:21:58Z - T-176 resultado_entregue e NAO concluida, OP-681 em_tarefa -, ou seja, mecanismo em codigo e ja reprovando, mas ainda sem parecer de merito e conformidade. ALTERACAO FEITA NA JANELA SEM GUARDIAO INTEGRADO, estritamente corretiva: nada removido, nenhuma das quatro condicoes de AGENTS.md secao 2.5 tocada, itens 2 a 5 da lista fechada intactos e conferidos pela catraca | 35a829c4ee01 |
