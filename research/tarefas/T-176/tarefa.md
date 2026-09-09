---
id: T-176
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-176
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 1
criterio_de_morte: falha se qualquer um destes for verdadeiro na entrega: (1) o esquema entregue nao declarar, em texto, em que nivel dele mesmo o mecanismo se coloca e por que esse nivel fecha o laco de DEC-010 secao 5; (2) o numero de atores independentes exigido no nivel mais alto for MAIOR que o numero de linhagens distintas devolvido pelo script de DEC-010 secao 4 na janela de 7 dias, rodado na data da entrega e com a saida colada, sem que a entrega declare por escrito o que acontece quando nao ha atores elegiveis suficientes; (3) nao existir verificacao executavel que REPROVE uma alteracao que remova ou enfraqueca qualquer das quatro condicoes de AGENTS.md secao 2.5 fixadas em DEC-005 secao 3, com comando e saida registrando que ela FALHA hoje contra a arvore atual, sem guarda, e PASSA depois da entrega; (4) node research/ferramentas/validar.js devolver mais que 1 erro ou mais que 2 avisos, que e a base que medi as 01:08:32Z de 2026-09-09 UTC; (5) a entrega enfraquecer ou remover qualquer das quatro condicoes de AGENTS.md secao 2.5, qualquer item da lista fechada de escalada-ao-dono.md secao 1 ou qualquer linha da secao 5 de DEC-009 — acrescentar guarda e permitido, afrouxar e a falha que DEC-009 secao 10 manda reverter como primeira providencia.
criado_em: 2026-09-09T01:10:13.157Z
atualizado_em: 2026-09-09T12:17:35.119Z
---

# T-176 — guardiao da barra de evidencia: o que impede o fluxo de afrouxar AGENTS.md 2.5, escalada-ao-dono.md 1 ou DEC-009 agora…

## Objetivo

Desenhar o esquema de quorum graduado que DEC-010 fixou como familia da resposta a OP-681 e instalar a cobranca executavel dele no nivel mais alto: uma verificacao que reprove uma alteracao que remova ou enfraqueca qualquer das quatro condicoes de AGENTS.md 2.5, a lista fechada de escalada-ao-dono.md 1 ou a secao 5 de DEC-009.

## Instrucoes

**Oportunidade de origem:** `research/oportunidades/OP-681-guardiao-da-barra-de-evidencia-o-que-impede-o-fluxo-de-afrou.md` (OP-681).
**Direcao recebida:** `research/governanca/DEC-010-o-quorum-de-norma-escala-com-o-nivel-dela.md` — decisao do dono que fixa a FAMILIA da resposta (quorum graduado pelo nivel da norma) e nenhum numero.

### Leia antes de escrever qualquer linha

`DEC-010` inteira — secao 1 traz a decisao do dono verbatim, as secoes 4, 5 e 6 as tres restricoes medidas, e a secao 7 as sete perguntas em aberto; `DEC-009` secoes 4, 5 e 10; `AGENTS.md` secao 2.5; `research/governanca/protocolos/escalada-ao-dono.md` secao 1; e `DEC-005` secao 3, que fixa as quatro condicoes de referencia contra as quais qualquer afrouxamento e medido.

### Escopo: UMA tarefa, e as duas metades sao da mesma entrega

Desenhar o esquema e instalar a cobranca **nao** foram separados, e o motivo e medido, nao estetico:

- **separadas, a metade de desenho fica sem criterio de morte falseavel.** O unico criterio forte disponivel — a cobranca reprovar um afrouxamento, com teste que falha hoje — so existe se as duas metades caem na mesma entrega. Sozinha, a metade de desenho morre por "existe um documento", que e exatamente o defeito que a propria `OP-681` nomeia na busca de duplicata: prosa dentro de uma decisao fechada;
- **o intervalo entre duas rodadas e a janela sem guarda.** `DEC-009` secao 10 chama o afrouxamento antes do guardiao de "a falha grave". Entregar o desenho e esperar outra rodada mantem essa janela aberta e ainda publica qual degrau e barato;
- **o pool nao sustenta dois saques.** Reproduzi o script de `DEC-010` secao 4 as `01:04:42Z` de 2026-09-09 UTC, da raiz do repositorio, e a saida bateu com a de la: `janela=30d transicoes=1667 rotulos=90 linhagens=35` e `janela=7d transicoes=323 rotulos=37 linhagens=6`. Cada entrega ja consome tres atores distintos pelas guardas de separacao de `research/ferramentas/tarefas.js`; duas entregas sacam o pool duas vezes pela mesma pergunta.

**Fatiar, se for preciso, e por CONTEUDO e nao por natureza.** A cobranca exigida aqui e a do **nivel mais alto** — as quatro condicoes de `AGENTS.md` 2.5, os itens sobreviventes da lista fechada de `escalada-ao-dono.md` 1, a secao 5 de `DEC-009` e o arquivo do proprio mecanismo. Degraus mais baixos podem ficar declarados e sem cobranca, desde que a entrega diga isso por escrito.

### O que entregar

1. **O esquema**, respondendo as sete perguntas de `DEC-010` secao 7 — quantos niveis, que arquivo entra em cada, quantos atores por nivel, o que conta como "independente" e se a declaracao de linhagem passa a ser cobrada, cobranca de codigo ou de rito, o que acontece quando nao ha atores elegiveis suficientes, e **em que nivel esta o proprio mecanismo**;
2. **a cobranca executavel** do nivel mais alto, em `research/ferramentas/` (`validar.js` e/ou `tarefas.js`);
3. **o teste que falha hoje** — comando e saida mostrando que a verificacao reprova a arvore atual por ausencia de guarda antes da entrega, e passa depois dela;
4. **a medicao do pool refeita na data da entrega**, com a saida colada, comparada contra o quorum mais alto que o esquema pedir.

O rito e o de qualquer entrega, que e o que `DEC-009` secao 4 abriu para norma: parecer de merito do `revisor-critico` e conformidade do `revisor-integrador`, atores distintos entre si e de voce.

### Autoprotecao — o aviso de escopo, e ele nao e opcional

Esta tarefa toca a superficie que existe para impedir que ela mesma seja afrouxada. Entao: **so ACRESCENTAR e permitido.** Nao enfraqueca nem remova nenhuma das quatro condicoes de `AGENTS.md` 2.5, nenhum item da lista fechada de `escalada-ao-dono.md` 1, e nenhuma linha da secao 5 de `DEC-009`. A linha de `AGENTS.md` 2.5 sobre o estado em 2026-09-08 ja avisa que enfraquecer qualquer das quatro condicoes antes de o guardiao existir e a falha que `DEC-009` secao 10 manda **reverter como primeira providencia** — e isso vale inclusive para esta entrega. A entrega declara, por escrito, que nao afrouxou nenhuma das tres superficies, e a cobranca instalada tem de valer tambem para o arquivo onde ela propria mora (`DEC-010` secao 5: o mecanismo que protege norma **e** norma).

### NAO FACA

- **nao toque** `OP-018`, `OP-632`, `RC-T-159-r2`, `T-161`, `DEC-008` nem `Z-067`;
- **nao escreva** em `obsidian/`, `fontes-legadas/`, `research/migracao/` nem `research/linhagens/`;
- **nao promova claim e nao classifique** — a barra e `AGENTS.md` 2.5 e quem a atravessa e o `revisor-integrador`;
- **nao reescreva** `DEC-004`, `DEC-005`, `DEC-009` nem `DEC-010`: estado passado nao se reescreve, e a correcao de citacao de `DEC-010` secao 4 ja registra o precedente;
- **nao entregue so o desenho.** Se as duas metades nao couberem numa rodada, **bloqueie** com a medicao que mostra por que, e o planejador fatia. Entrega parcial aqui e a prosa que a secao acima recusa;
- **nao invente independencia por decreto.** Ha exatamente um precedente vivo, voluntario, em `research/tarefas/T-159/eventos/000009-tarefa-transicao.md:19`; se a declaracao de linhagem passar a ser cobrada, diga por qual mecanismo.

### Papel reencaminhado, e por que

`OP-681` declara `papel_alvo: diretor`. Esta tarefa nasce com `papel: agente-cientifico` por decisao do planejador: `research/governanca/papeis/diretor.md` e um papel **por lab**, e a secao 6 dele confina as saidas a `outbox/propostas.md`. A entrega aqui inclui codigo em `research/ferramentas/` e teste executado, e endereca-la ao diretor produziria bloqueio por falta de autoridade — o modo de falha que `planejar.js` cita como `OP-017`. A metade de decisao continua atravessando o rito de `DEC-009` secao 4. **Prioridade 1** pelo mesmo motivo: a janela sem guarda esta aberta agora.

### Criterio de aceitacao

A entrega declara o que mediu, o que nao mediu, e o limite do que afirma; traz comando e saida para cada numero; e responde as sete perguntas de `DEC-010` secao 7 ou diz explicitamente qual delas deixou em aberto e por que.

### CRITERIO DE MORTE

falha se qualquer um destes for verdadeiro na entrega: (1) o esquema entregue nao declarar, em texto, em que nivel dele mesmo o mecanismo se coloca e por que esse nivel fecha o laco de DEC-010 secao 5; (2) o numero de atores independentes exigido no nivel mais alto for MAIOR que o numero de linhagens distintas devolvido pelo script de DEC-010 secao 4 na janela de 7 dias, rodado na data da entrega e com a saida colada, sem que a entrega declare por escrito o que acontece quando nao ha atores elegiveis suficientes; (3) nao existir verificacao executavel que REPROVE uma alteracao que remova ou enfraqueca qualquer das quatro condicoes de AGENTS.md secao 2.5 fixadas em DEC-005 secao 3, com comando e saida registrando que ela FALHA hoje contra a arvore atual, sem guarda, e PASSA depois da entrega; (4) node research/ferramentas/validar.js devolver mais que 1 erro ou mais que 2 avisos, que e a base que medi as 01:08:32Z de 2026-09-09 UTC; (5) a entrega enfraquecer ou remover qualquer das quatro condicoes de AGENTS.md secao 2.5, qualquer item da lista fechada de escalada-ao-dono.md secao 1 ou qualquer linha da secao 5 de DEC-009 — acrescentar guarda e permitido, afrouxar e a falha que DEC-009 secao 10 manda reverter como primeira providencia.
