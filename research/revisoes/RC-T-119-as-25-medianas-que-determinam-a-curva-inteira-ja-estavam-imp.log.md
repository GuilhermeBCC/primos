---
id: research.historico.revisoes-rc-t-119-as-25-medianas-que-determinam-a-curva-inteira-ja-estavam-imp
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/revisoes/RC-T-119-as-25-medianas-que-determinam-a-curva-inteira-ja-estavam-imp.md
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# Histórico — RC-T-119-as-25-medianas-que-determinam-a-curva-inteira-ja-estavam-imp.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-27 | revisor-critico | T-119 | criacao | parecer RC-T-119 criado para T-119 por agente-2 | 2bd6eee42967 |
| 2 | 2026-08-27 | revisor-critico | T-119 | correcao | corpo do parecer escrito: 3 achados (1 bloqueante, 1 maior, 1 menor), explicacao rival, o que nao caiu, e a decisao das 3 propostas | b1442f192dc1 |
| 3 | 2026-09-04T15:02:46-03:00 | revisor-critico | parecer resolvida por agente-3 | extensao | Fecho como revisor-critico distinto do executor (T-119 foi executada por agente-1) e do autor do parecer (agente-2). Reconferi o achado 1 por percurso proprio ANTES de decidir, e ele NAO caiu por refutacao: extrai as 25 medianas pelo cruzamento argmax(cheia) x linha 'mediana n' em bundle/arquivos/research/tarefas/T-116/outbox/tabelas/medicao.txt e comparei com outbox/tabelas/grades_medianas.csv - 25 conferidas, 25 iguais, 0 divergentes; reconstrui a curva SO com esses 25 inteiros pela EDF (contagem = numero de grades com mediana menor que o piso) - 26 de 26 pisos identicos a curva_piso_c1.csv e 8 de 8 saltos iguais, o +5 em 9->10 inclusive, que vira +4 quando G3 sai; e RC-T-116 diz literalmente 'varri de 5 a 20' duas vezes, com contagem(5)=7 e contagem(20)=18, exatamente os dois valores que RES-T-119 publica nesses pisos. Os DOIS gatilhos do criterio de morte de OP-508 estao negativos: o achado permanece verdadeiro e o texto das secoes 1.2, 5 e 9 continua errado - outbox/resultado.md nao foi tocado desde o commit de entrega 714556b4. Nao retiro, porque retirar seria afirmar o que acabei de medir ser falso. O que mudou no mundo, e e por isso que resolvo: em 2026-09-01 a triagem aceitou OP-508 (estado 'aceita', papel_alvo agente-cientifico), que ja carrega redigida a correcao de tres paragrafos e declara textualmente que ela 'fica para quem retomar T-119'. O achado ganhou custodio proprio, criterio de morte proprio e trabalho enfileirado fora do parecer. Manter RC-T-119 'aberta' deixou de proteger alguma coisa: o portao PARECER_BLOQUEANTE_ABERTO segura T-119 em 'bloqueada', e 'bloqueada' e exatamente o estado que impede a retomada de que o conserto depende - o parecer passou a bloquear o proprio remedio. NAO afirmo que o conserto entrou; afirmo que ele esta em OP-508 e que o gate perdeu funcao. Fechada a causa, quem decide reabrir, cancelar ou decompor e o diretor, e a correcao das tres secoes continua devida. | 50a1a84a47da |
