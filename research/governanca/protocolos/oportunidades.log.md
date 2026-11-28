---
id: research.historico.governanca-protocolos-oportunidades
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/governanca/protocolos/oportunidades.md
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Histórico — oportunidades.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-05 | arquiteto | adicao-arquitetural-05ago | criacao | oportunidade detectada durante uma tarefa morria com ela, sem fila nem tipagem | e0a7fb8326ce |
| 2 | 2026-08-05 | arquiteto | redistribuicao-agents-05ago | extensao | gatilhos de deteccao do AGENTS.md morreriam com o legado; adjacencias e serendipidade preservadas aqui | f95a7f450e03 |
| 3 | 2026-08-10 | arquiteto | correcao de datas, 10/ago | correcao | data corrigida de 2026-08-05 para 2026-08-10: os artefatos foram datados pela ultima atividade do loop legado em vez do relogio, e o gerador de claims expos a divergencia ao gravar a data real | 576fc0b1a49d |
| 4 | 2026-08-12 | arquiteto | DEC-004 | correcao | gate de aprovacao do dono substituido pela barra de evidencia de quatro condicoes | 9135522ec8d9 |
| 5 | 2026-09-07 | agente-cientifico | T-170 | extensao | DEC-006/T-170: secao 5 ganha 'sem_desfecho', a saida que 'em_tarefa' nao tinha — o que o rotulo afirma, a exigencia de nomear a tarefa, o ato com rastro, quem move e em que ponto do rito, e a faixa falhou/cancelada declarada em aberto | c1a2b2db702c |
| 6 | 2026-09-07 | agente-cientifico | T-170 rodada 2 | correcao | mesma causa do schema: a secao 5 prometia exigencia mais forte do que a maquina cobrava para sem_desfecho, e a prosa agora diz o que validar.js confere - o rastro do ato, nao citacao solta no corpo | 90b8b161c1b5 |
| 7 | 2026-10-04 | zelador | T-217 / OP-818 / Z-091 | extensao | OP-818: a secao 5 nao tinha aresta aceita -> encerrada e dizia que encerrada exige apontar o que a resolveu sem dizer quem; na pratica 106 encerramentos foram gravados como planejador sem norma que o autorizasse (medicao de Z-091). Acrescenta a aresta, nomeia o revisor-integrador como unico papel com o ato fora da origem e resume as tres provas e as vedacoes, remetendo ao arquivo do papel. Nao cria aceita -> recusada (rotulo de OP-408 segue sem decisao). Norma nivel 2: vale apos parecer e conformidade de T-217 | 7ec6767b4738 |
| 8 | 2026-11-27 | revisor-integrador | T-307 | extensao | T-307, leitura C da OP-1018: secao 5 ganha a aresta aberta->encerrada, o paragrafo das tres provas cobre aberta e aceita, sem_desfecho e recusada sem aresta, encerrar exige --papel revisor-integrador; mais uma linha de conformidade (ressalva do achado 5 do RC-T-307): --papel e rotulo declarado e a separacao de atores e do rito | 36d0a74d7b4a |
| 9 | 2026-11-27 | revisor-integrador | T-308 | extensao | Bullet da secao 5: aberta->aceita passa a se fazer por oportunidades.js aceitar (papel planejador, motivo >=20 caracteres, recusa fora de aberta e com parecer bloqueante), em vez de edicao a mao sem rastro. Z-109 parte a, instalada pelo integrador a partir do diff de T-308. | fdf8ac4af9b3 |
| 10 | 2026-11-27 | revisor-integrador | T-309 | extensao | T-309 (Z-109 parte b): bullet novo na secao 5 apos o de aceitar: tarefas.js create --oportunidade OP-NNN --ator X grava o vinculo no tarefa.criada e move aberta/aceita para em_tarefa com a marca de planejar.js, desfaz se falhar; limite do que a decisao do dono autoriza. Instalada pelo integrador a partir do diff de T-309. Codigo novo marcar-em-tarefa.js e tarefas.js/planejar.js/operacao.test.js ficam sem .log.md proprio: a ferramenta historico so aceita .md e a regra de isencao de codigo nao e deste ato; o porque esta no motivo da tarefa | 3b1ed8bb3fa1 |
| 11 | 2026-11-28 | agente-cientifico | T-311 (OP-670) | extensao | T-311: a secao 5 deixava a faixa falhou/cancelada em aberto e mandava esperar o dono, que DEC-009 secao 4 e a ordem de 2026-11-28 tiraram da decisao. Passa a escrever a regra por caso (cancelada e falhou com oportunidade vao a sem_desfecho; falhou por criterio de morte vai a sem_desfecho se o gatilho difere do da OP e a encerrada por encerrar se coincide), quem aplica (revisor-integrador em rodada propria), o campo oportunidade do evento como causa e nao origem, e por que nao aceita/aberta/recusada/encerrada nos outros casos, com a guarda de duplicata remedida (0 de 66 e 0 de 67). Nenhuma frase do bloco de 2026-09-07 de DEC-006 foi apagada; a frase da lacuna foi substituida porque passou a ser falsa. | 1bcd40894961 |
| 12 | 2026-11-28 | arquiteto | DEC-013 | correcao | DEC-013: o link para protocolos/escalada-ao-dono.md, removido, virou referencia em texto com ponteiro para AGENTS.md secao 2.12; texto de T-311 intocado | 5edb74b7bd84 |
| 13 | 2026-11-28 | agente-cientifico | T-311 (OP-670) | correcao | T-311: correcao de numero. A entrada anterior e o texto diziam que a guarda de duplicata de planejar.triar achava 0 de 66 pares OP->tarefa; a medicao saiu de um script de shell em que a barra de uma expressao regular colapsou, e foi refeita chamando planejar.triar de verdade: dispara em 33 de 66 pares (30 apontando a tarefa certa) e em nenhum dos quatro casos presos; tarefasVinculadasA acha tarefa para 0 de 67 OPs. O texto foi trocado; a conclusao de que aceita e aberta nao fecham o laco para os presos sobrevive. | 5edb74b7bd84 |
