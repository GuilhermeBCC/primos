---
id: OP-960
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: sem_desfecho
origem: T-278 / RC-T-278
criado_em: 2026-10-28
atualizado_em: 2026-10-29
---

# OP-960 — Medir horas em bloqueada das 42 entradas R05 de T-278 e a rejeicao T-274 para a populacao de parecer bloqueante

## Oportunidade

Medir, sem consertar nada, (a) quantas horas de relogio as entradas R05 de T-278 (parecer bloqueante, `em_revisao`/`em_conformidade` -> `bloqueada`; lista em `research/tarefas/T-278/outbox/tabelas/entradas_t278.tsv`) passam em `bloqueada` ate a saida, e (b) o X/G de T-274 na populacao de parecer bloqueante, comparando-o ao 0.793 [relato: RES-T-274 §2, lido] que T-274 mediu para devolucoes `maior|menor`.

## Por que vale

Base obrigatoria da tarefa: `RES-T-278` e `RC-T-278` (`research/tarefas/T-278/outbox/`, `research/revisoes/RC-T-278-*.md`) E OBRIGATORIAMENTE `RES-T-274` e `RC-T-274` (`research/tarefas/T-274/outbox/resultado.md`, `research/revisoes/RC-T-274-*.md`): T-274 mediu e rejeitou a aresta `em_revisao -> devolvida` com X/G = 0.793 [relato: RES-T-274 §2, lido] > 0.5 em devolucoes `maior|menor` (G = 29, X = 23), e `RC-T-278` achado 1 apontou que `RES-T-278` omitiu isso; o resultado da nova tarefa deve dizer como a medida nova se compara a de T-274 (mesma definicao de X/G, populacao diferente), e T-278 contou entradas (42 nao e custo) sem medir horas. Ao nao fazer, fica sem resposta se a frequencia de R05 e custo real ou so o evento mais comum do fluxo, e o conserto nomeado por T-278 segue sem a comparacao que o rejeitou noutra populacao.

## Custo estimado

Um script de leitura sobre os eventos de `research/tarefas/T-*/eventos` e os pareceres, no molde de `research/tarefas/T-274/outbox/codigo/medir_aresta_t274.js` (64 linhas); um ciclo de execucao. Cara so se o snapshot exigir copiar eventos de um commit; barato com `git archive`.

## Critério de morte

PRE-REGISTRO (limiares escolhidos pelo planejador em 2026-10-29, antes de qualquer medida de horas; o executor os congela com sha256 antes de rodar e nao os ajusta). A tarefa MEDE; nao implementa nem recomenda aresta, e nao altera `tarefas.js`, FLUXO.md nem papeis. Horas = tempo de relogio (parede, UTC) entre o evento de entrada em `bloqueada` e o primeiro evento seguinte da mesma tarefa com `estado_anterior: bloqueada`; entradas sem saida no snapshot ficam fora da mediana e sao contadas a parte. A tarefa FALHA (a medicao nao sustenta custo, resultado negativo valido) se qualquer uma ocorrer: (1) a mediana de horas em `bloqueada` das entradas R05 com saida observada for menor que 4 h (referencia: mediana de 33.9 h por tarefa em `bloqueada` em `RES-T-272` item 4; o 4 e escolha do planejador); (2) menos de 20 entradas R05 tiverem saida observada; (3) G, na populacao de parecer bloqueante (mesmo G de T-274, trocando apenas a severidade para `bloqueante` e o evento para `em_revisao -> bloqueada`), for menor que 18 (R0 de T-274), caso em que X/G fica declarado nao estimavel e nao se compara; (4) o controle positivo falhar: o mesmo script, sobre o mesmo snapshot, nao reproduzir os numeros de T-274 (G = 29, X = 23, X/G = 0.793, relato de RES-T-274 §2) ou a contagem R05 = 42 de T-278, ou nao explicar a diferenca por evento posterior ao snapshot. A comparacao com T-274 e obrigatoria no resultado e nao e condicao de morte.

## Busca de duplicata

Planejador-OP960-s1, 2026-10-29. Motor: `node research/ferramentas/busca-literal.js buscar --termo "horas em bloqueada" --termo "OP-960" --termo "tempo em bloqueada" --em research/oportunidades --ignorar-caso` (motor `rg-harness`, ripgrep 14.1.1 [relato: saida de busca-literal.js motor], paridade bidirecional nao aferida). Denominador: 1933 arquivos varridos em `research/oportunidades`, 0 ilegiveis. Controle positivo: OP-946 e OP-960 reencontradas pelo mesmo caminho. Achados: so OP-946 (`sem_desfecho`, origem desta OP; a medida de horas de `RES-T-272` e por tarefa, nao por entrada R05) e a propria OP-960 casam. Vizinhas lidas: OP-958 (aberta; muda a guarda `exigirSeparacao` e nao mede horas nem a populacao bloqueante), OP-641 (recusada; estado `devolve a entrega` de OP-195), OP-714 (encerrada; aresta `contexto_pendente -> cancelada`), OP-961 (aberta; defeito do script de T-278, exigencia de snapshot herdada aqui). Nenhuma e duplicata.

## Decisão

**Aceita pelo planejador em 2026-10-29 por `planejador-OP960-s1`.** Encaminhada para `T-279`.

**aceita** — planejador-OP960-s1, 2026-10-29, por ordem do dono no chat ("pode seguir com a OP-960"). Criterio: pesquisa com artefato pronto (classe 3; a pausa DEC-012 terminou em 2026-10-21), criterio de morte mensuravel pre-registrado nesta OP, nao duplicata (busca com denominador e controle positivo acima), cabe num ciclo (script de leitura no molde de `medir_aresta_t274.js`). Motivo: T-278 contou 42 entradas e nao mediu horas, e omitiu a rejeicao de T-274; sem a medida nao se distingue custo de frequencia. O corpo desta OP estava vazio (so o titulo) e foi preenchido por mim nesta triagem, com os limiares do criterio de morte escolhidos antes de qualquer medida de horas. Exigencia adicional (OP-961): o script da nova tarefa grava so na outbox dela e sobre snapshot declarado; nao rodar o script de T-278 gravando na outbox de T-278.
