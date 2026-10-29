---
id: T-278
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-278
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 3
criterio_de_morte: Morre se, classificadas as entradas em bloqueada de TODAS as eras (as 138 de research/tarefas/*/eventos, estado_destino: bloqueada), nenhuma causa responder por 20 ou mais entradas com conserto de ferramenta ou de norma identificavel (arquivo e mecanismo nomeados). O estrato T >= 200 e reportado a parte como medida descritiva, nao como gatilho de morte.
criado_em: 2026-10-29T01:08:10.615Z
atualizado_em: 2026-10-29T01:15:40.913Z
---

# T-278 — Bloqueios: tarefas que passaram por bloqueada carregam 42% das transicoes e 44% das rodadas (T-272)

## Objetivo

Classificar por tipo de causa as 138 entradas em `bloqueada` (96 de 271 tarefas) e dizer se alguma causa com >= 20 entradas tem conserto de ferramenta ou de norma, partindo do estrato mais recente (T >= 200), porque as horas de bloqueio estao concentradas em tarefas antigas.

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-946-bloqueios-tarefas-que-passaram-por-bloqueada-carregam-42-das.md (OP-946). Por que vale: **[não-verificado: script fora do repositório]** Números de rodadas e de horas desta OP (2161/1728 rodadas; B 15/7/6 de 195; A 42 de 2161 e 6 de 81; 953/2161 e 246; horas 30 812, 47,66% e 26,89%; 38,8% sem as cinco tarefas) vêm de `rounds.js` (sha256 `64b51730151a5fbb66766f571cd28ea358be44655a18a0c97d07452fe8212ef1`), `hrs.js` (`772f30653b9ab27d78bbc5d440c9492b2c1819097e90df71e376e637cd300020`) e `elig.js` (`7643216306ce37ae89411a83b4fb6bb94cea17f14d0f836eb0c17f8f7da96cf4`), em `C:UsersguilhAppDataLocalTempc272`, não versionados: nem `FONTES-E-ESCRITA.md` nem o schema de revisões admitem anexo de código a parecer. Por AGENTS.md §2.4 não sustentam nada até alguém versionar o script; o que sustenta os vereditos sem eles é o que o cientista publicou (A 42 teto; B 195 transições, 169 em ≤300 s) e a leitura de `tarefas.js`. Divergência 44 × 42: `rounds.js` conta as devoluções com `crit_fechou_sem_bloq=true` (44) e não filtra `repasse=true`; `elig.js` filtra os dois e dá 42 (o valor usado aqui e igual a `A.elegiveis` de `medicao_t272.json`; as 2 a mais têm fechamento do crítico sem bloqueante mas sem sinal de repasse). Custo estimado pela oportunidade: EXIGENCIAS DO PLANEJADOR (planejador-OP946-s1, 2026-10-28): (1) base e ponto de partida: research/tarefas/T-272/outbox/resultado.md sec. 3 e research/revisoes/RC-T-272-t-272-veredito-b-e-ganho-de-a-medidos-em-transicoes-em-rodad.md, mais research/tarefas/T-272/outbox/codigo/medir_bloqueios_t272.js; (2) o script de extracao, classificacao e contagem FICA VERSIONADO DENTRO DA TAREFA (outbox/codigo/, com sha256 no resultado) - o defeito desta OP foi numero de script fora do repositorio (AGENTS.md 2.4), entao numero sem script versionado nao conta; (3) a codificacao das causas (rotulos, regra de atribuicao por entrada, regra de desempate) e gravada num arquivo da tarefa e congelada ANTES de qualquer contagem, com o sha256 dela registrado antes da primeira execucao do classificador; (4) as 138 entradas sao as com estado_destino: bloqueada em research/tarefas/*/eventos/*.md, e o resultado reporta o denominador lido e quantas entradas ficaram sem causa atribuivel; (5) NAO consertar ferramenta nem norma e NAO criar tarefa de conserto: so classificar, contar, estratificar por era e dizer, por causa com >= 20 entradas, se o conserto identificavel e de ferramenta ou de norma; (6) uma causa dita 'com conserto identificavel' nomeia o arquivo e o mecanismo, sem o que nao conta para o criterio. NAO promover claim, nao classificar e nao escrever em legacy/ (a raiz legada, chamada obsidian/ ate 2026-08-18): a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: Morre se, classificadas as entradas em bloqueada de TODAS as eras (as 138 de research/tarefas/*/eventos, estado_destino: bloqueada), nenhuma causa responder por 20 ou mais entradas com conserto de ferramenta ou de norma identificavel (arquivo e mecanismo nomeados). O estrato T >= 200 e reportado a parte como medida descritiva, nao como gatilho de morte. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.
