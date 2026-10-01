---
id: OP-788
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: T-208 (proposta 2 do executor, confirmada por agente-2)
papel_alvo: agente-cientifico
criado_em: 2026-09-25
atualizado_em: 2026-10-01
---

# OP-788 — abrir em_revisao por tarefas.js transition (sem despertar) continua sem lease de veredito depois de T-208

## Oportunidade

Depois de T-208, abrir em_revisao por `tarefas.js transition --status em_revisao` (sem despertar) continua sem cunhar lease de veredito, e a colisao de OP-624 persiste por essa porta.

## Por que vale

Proposta do executor de T-208, confirmada por agente-2 (propor.js confirmar --aceitar 1,2). O conserto de T-208 vive so no bloco --reservar de despertar.js. Pelo executor, com `node research/tarefas/T-208/outbox/codigo/medir-visitas.js`: 45 das 257 visitas de em_revisao (257 - 212) nao tem motivo 'despertar de '. Sem cobrir essa porta, a mesma colisao de OP-624 volta pela abertura manual.

## Custo estimado

Medio: cobrir exige tocar research/ferramentas/tarefas.js, que carrega ancoras (ARQUIVOS_ANCORADOS) e cobra quorum de nivel 3 na transicao de fechamento.

## Critério de morte

Falha se, numa fixture com a copia corrigida de tarefas.js, a abertura manual de em_revisao por um ator X ficar sem pasta lease/veredito/em_revisao-<visita> com owner X, ou se um ator Y receber ordem de merito dessa visita enquanto a lease estiver viva.

## Busca de duplicata

ls research/oportunidades | grep -i -E 'veredito|ttl|em-revisao' achou OP-006, OP-081, OP-219, OP-358, OP-384; OP-624 e a canonica da colisao pela porta do despertar (consertada em T-208). Nenhuma trata a porta manual depois do conserto.

## Decisão

**Aceita pelo planejador em 2026-10-01 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Defeito real por leitura e contagem (45 de 257 visitas sem motivo `despertar de`, número do executor de `T-208`), com critério de morte observável. **Sai na mesma tarefa que `OP-790`**: cunhar a lease de veredito **dentro** de `transitionTask`, no ato que abre `em_revisao`, cobre a porta manual (esta OP) e fecha a janela entre transição e aquisição (`OP-790`) com um conserto só — juízo de desenho do planejador, a confirmar por quem executa. Toca `research/ferramentas/tarefas.js`, que carrega 2 âncoras (`grep -a -o 'arquivo: "[^"]*"' research/ferramentas/catraca-normativa.js | sort | uniq -c`) e cobra quórum de nível 3. A tarefa derivada deve nascer **depois** de `T-210` fechar: `T-210` (criada em 2026-10-01, `OP-773`/`OP-798`) edita o mesmo arquivo vivo, e duas tarefas simultâneas sobre arquivo ancorado se acusam mutuamente na fotografia `ancorados_sha256`.

Seis perguntas: (1) vivo; (2) morte observável; (3) fixture produzível; (4) `OP-624` (`sem_desfecho`) é a porta do despertar, consertada por `T-208`/`T-209`; (5) nomeado; (6) cabe junto com `OP-790`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
