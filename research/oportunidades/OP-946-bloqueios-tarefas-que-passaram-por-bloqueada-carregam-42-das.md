---
id: OP-946
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: sem_desfecho
origem: T-272 (revisao critica, critico-T272-s1)
criado_em: 2026-10-26
atualizado_em: 2026-10-28
---

# OP-946 — Bloqueios: tarefas que passaram por bloqueada carregam 42% das transicoes e 44% das rodadas (T-272)

## Oportunidade

Classificar por tipo de causa as 138 entradas em `bloqueada` (96 de 271 tarefas) e dizer se alguma causa com >= 20 entradas tem conserto de ferramenta ou de norma, partindo do estrato mais recente (T >= 200), porque as horas de bloqueio estao concentradas em tarefas antigas.

## Por que vale

**[não-verificado: script fora do repositório]** Números de rodadas e de horas desta OP (2161/1728 rodadas; B 15/7/6 de 195; A 42 de 2161 e 6 de 81; 953/2161 e 246; horas 30 812, 47,66% e 26,89%; 38,8% sem as cinco tarefas) vêm de `rounds.js` (sha256 `64b51730151a5fbb66766f571cd28ea358be44655a18a0c97d07452fe8212ef1`), `hrs.js` (`772f30653b9ab27d78bbc5d440c9492b2c1819097e90df71e376e637cd300020`) e `elig.js` (`7643216306ce37ae89411a83b4fb6bb94cea17f14d0f836eb0c17f8f7da96cf4`), em `C:UsersguilhAppDataLocalTempc272`, não versionados: nem `FONTES-E-ESCRITA.md` nem o schema de revisões admitem anexo de código a parecer. Por AGENTS.md §2.4 não sustentam nada até alguém versionar o script; o que sustenta os vereditos sem eles é o que o cientista publicou (A 42 teto; B 195 transições, 169 em ≤300 s) e a leitura de `tarefas.js`. Divergência 44 × 42: `rounds.js` conta as devoluções com `crit_fechou_sem_bloq=true` (44) e não filtra `repasse=true`; `elig.js` filtra os dois e dá 42 (o valor usado aqui e igual a `A.elegiveis` de `medicao_t272.json`; as 2 a mais têm fechamento do crítico sem bloqueante mas sem sinal de repasse).


Medido por mim em T-272 (scripts do scratchpad, reproduziveis a partir dos eventos): as 96 tarefas que passaram por bloqueada carregam 953 das 2161 rodadas de agente (44,1%; rodada = corrida de eventos do mesmo ator com intervalo <= 300 s) e 42,22% das transicoes (RES-T-272 sec. 3); as rodadas que ENTRAM em ou SAEM de bloqueada sao 246 (11,4%), contra 42 evitaveis por A e 7 a 15 por B. Em horas das 199 concluidas, bloqueada e 41,8% a 47,7% (a conta do cientista e a minha divergem por tratamento de reescopo); 32% dessas horas vem de 5 tarefas antigas (T-080, T-082, T-072, T-089, T-119) e, em T-201..T-271, so 8 de 60 concluidas passaram por bloqueada. As candidatas A-G mexem em menos de 12% das horas e em 1% a 2% das rodadas; esta e a maior parcela medida do custo e nao tem dono.

## Custo estimado

EXIGENCIAS DO PLANEJADOR (planejador-OP946-s1, 2026-10-28): (1) base e ponto de partida: research/tarefas/T-272/outbox/resultado.md sec. 3 e research/revisoes/RC-T-272-t-272-veredito-b-e-ganho-de-a-medidos-em-transicoes-em-rodad.md, mais research/tarefas/T-272/outbox/codigo/medir_bloqueios_t272.js; (2) o script de extracao, classificacao e contagem FICA VERSIONADO DENTRO DA TAREFA (outbox/codigo/, com sha256 no resultado) - o defeito desta OP foi numero de script fora do repositorio (AGENTS.md 2.4), entao numero sem script versionado nao conta; (3) a codificacao das causas (rotulos, regra de atribuicao por entrada, regra de desempate) e gravada num arquivo da tarefa e congelada ANTES de qualquer contagem, com o sha256 dela registrado antes da primeira execucao do classificador; (4) as 138 entradas sao as com estado_destino: bloqueada em research/tarefas/*/eventos/*.md, e o resultado reporta o denominador lido e quantas entradas ficaram sem causa atribuivel; (5) NAO consertar ferramenta nem norma e NAO criar tarefa de conserto: so classificar, contar, estratificar por era e dizer, por causa com >= 20 entradas, se o conserto identificavel e de ferramenta ou de norma; (6) uma causa dita 'com conserto identificavel' nomeia o arquivo e o mecanismo, sem o que nao conta para o criterio.
Custo original da OP: Uma tarefa de pesquisa: ler o motivo das 138 entradas (rotulo por causa, codificacao registrada antes de contar), estratificar por era (T < 120, 121-200, > 200). Barata em ferramenta (leitura de eventos); cara em leitura (138 motivos longos).

## Critério de morte

Morre se, classificadas as entradas em bloqueada de TODAS as eras (as 138 de research/tarefas/*/eventos, estado_destino: bloqueada), nenhuma causa responder por 20 ou mais entradas com conserto de ferramenta ou de norma identificavel (arquivo e mecanismo nomeados). O estrato T >= 200 e reportado a parte como medida descritiva, nao como gatilho de morte.

## Busca de duplicata

Origem: RES-T-272 sec. 3 e proposta 5 do executor. Retrospectivas de bloqueio ja existem (ver bloqueios em revisao-critica.js bloqueios); a duplicata nao foi conferida com controle positivo, a triagem confere.

## Decisão

**Aceita pelo planejador em 2026-10-28 por `planejador-OP946-s1`.** Encaminhada para `T-278`.

**aceita** — planejador-OP946-s1, 2026-10-28, por ordem direta do dono no chat ("pode seguir com a OP-946"); a triagem abaixo vale por si. Criterio: pesquisa com artefato pronto (classe 3: eventos em `research/tarefas/*/eventos` e `medir_bloqueios_t272.js` existem), criterio de morte mensuravel, cabe num ciclo. DEC-012 (pesquisa a frente de defeito) nao se aplica como pausa: a pausa terminou em 2026-10-21 e a tarefa e de classe pesquisa.

**Reformulacao do criterio de morte, declarada.** O criterio original (verbatim): "Morre se, classificados os 138 bloqueios por causa, nenhuma causa responder por 20 ou mais entradas com conserto de ferramenta ou de norma identificavel; ou se, restrito a T >= 200, o total de entradas em bloqueada for menor que 20 (o estrato recente nao tem massa)." O segundo braco ja esta decidido por medicao em maos: `grep -l -E "^estado_destino: bloqueada" research/tarefas/*/eventos/*.md` (GNU grep 3.0, 278 pastas de tarefa) devolve 138 arquivos, o mesmo total da OP, e filtrados os de T >= 200 por `sed`/`awk` sobre o id sao 13 (< 20). Se o braco fosse mantido como gatilho, a tarefa nasceria morta por construcao e nao decidiria nada (pergunta 1 de papeis/planejador.md); por isso o escopo da tarefa e o braco 1, sobre todas as eras, e o estrato recente passa a medida descritiva. Essa e a premissa da OP ("partindo do estrato mais recente") que a triagem derruba: 13 entradas nao sustentam sozinhas uma causa de >= 20.

**Busca de duplicata, com controle.** Motor: GNU grep 3.0 (`grep --version`), sem `-F`; varridos 957 arquivos `OP-*.md` (sem `.log.md`) e 278 `tarefas/*/tarefa.md`. `grep -l -i -E "entradas em bloqueada|estado bloqueada|bloqueios" research/oportunidades/OP-*.md` devolveu 21 arquivos, incluindo OP-946 (controle positivo: o termo esta no corpus e foi reencontrado). Lidos os titulos de OP-378, OP-564 e OP-459 (as tres que tocam tarefa bloqueada): OP-564 (encerrada) trata do degrau 12 do despertar servir bloqueada sem olhar a OP que a bloqueou (13 das 21 bloqueadas vivas e 66 das 75 saidas feitas a mao) - mede saida de bloqueada hoje, nao classifica por causa as 138 entradas; OP-378 e OP-459 sao de outro objeto. Os demais acertos sao sobre `revisao-critica.js bloqueios`, que e outra coisa: `node research/ferramentas/revisao-critica.js bloqueios` lista 25 entidades com parecer bloqueante aberto, nao tarefas em estado `bloqueada`. Nenhuma tarefa de `tarefa.md` e duplicata (leitura dos titulos, nao de todas as 278). A nota da OP ("retrospectivas de bloqueio ja existem") fica corrigida: a ferramenta citada mede parecer, nao estado de tarefa. Ressalva: OP-564 pode fornecer causas ja nomeadas; o cientista a le na montagem.
