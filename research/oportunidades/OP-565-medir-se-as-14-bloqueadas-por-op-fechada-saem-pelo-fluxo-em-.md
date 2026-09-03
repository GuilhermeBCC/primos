---
id: OP-565
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
classe_defeito: nao-classificada
estado: aceita
origem: proposta 1 do executor de T-146, confirmada por sub-auditoria-critico em 2026-09-01
criado_em: 2026-09-01
atualizado_em: 2026-09-03
---

# OP-565 — medir se as 14 bloqueadas por OP fechada saem pelo fluxo em 7 dias depois do conserto de T-146

## Oportunidade

Se, sete dias depois de T-146 integrar (ordenacao do degrau das bloqueadas por OP fechada
primeiro), menos de metade das 14 tarefas da linha de base de T-146 (`bundle/instrucoes.md`,
tabela das 21 bloqueadas: T-066, T-076, T-077, T-078, T-082, T-092, T-100, T-104, T-112, T-124,
T-126, T-128, T-135, T-138) tiver saido de `bloqueada` por ator de rotina (`agente-N`,
`sub-*`), entao a ordenacao nao basta e a causa e a POSICAO do degrau na escada (`FLUXO.md`),
que a OP-564 declarou fora de escopo.

## Por que vale

T-146 muda a ORDEM e o TEXTO que o degrau serve ao diretor; nao move tarefa nenhuma. A
promessa da OP-564 ("as 13 [14] tarefas saem de `bloqueada` pelo proprio fluxo") depende de o
degrau ser alcancado, e a propria OP mede que ele quase nunca e (o despertar de 2026-09-01
19:5x parou no degrau 3; a copia da fila real em RES-T-146 secao 5 parou em T-131). O que se
perde sem medir: o gargalo de 3508 h em `bloqueada` (RETRO-2026-09-01) pode seguir igual com o
conserto "concluido", e ninguem saberia se a causa e a ordenacao (resolvida) ou a posicao.

## Custo estimado

Pequeno: um script que le os eventos das 14 tarefas e conta `estado_anterior: bloqueada` com
`ocorrido_em` posterior a integracao de T-146, por ator. Sem rito alem de registrar o numero.

## Critério de morte

A tarefa derivada FALHA se (a) contar saidas de `bloqueada` sem separar ator de rotina de
ator manual (`arquiteto`, `codex-root`), porque a pergunta e sobre o fluxo, nao sobre o dono;
ou (b) medir antes de 7 dias corridos apos a integracao de T-146, porque tres agentes por hora
precisam de ao menos esse prazo para o degrau ser alcancado algumas vezes.

## Busca de duplicata

Buscado em `research/oportunidades/` por `bloqueada` com `degrau|posicao|FLUXO`: OP-564 (a
origem, em_tarefa) mede o defeito, nao o efeito do conserto; OP-418 e a direcao oposta,
encerrada. Nenhuma mede se as bloqueadas saem depois do conserto.

## Decisão

aceita. Bloqueio real e temporal, nao de escopo: T-146 integrou em
2026-09-01T20:51:44.643Z (`research/tarefas/T-146/tarefa.md`, `atualizado_em`); hoje e
2026-09-03, dois dias depois. O proprio criterio de morte desta OP (item b) declara que medir
antes de 7 dias corridos apos a integracao FALHA a tarefa derivada. Nao ha o que consertar
agora: a medicao valida so pode ser fechada a partir de 2026-09-08T20:51:44Z (7 dias corridos
apos a integracao).

Inspecao manual dos eventos das 14 tarefas (`research/tarefas/<ID>/eventos/`) em 2026-09-03,
so para registrar o que ja se ve (nao substitui a medicao formal aos 7 dias): nenhuma das 14
saiu de `bloqueada` por ator de rotina (`agente-N`, `sub-*`) desde a integracao. Cinco saidas
de `bloqueada` ocorreram depois da integracao (T-077 evento 000013, T-078 evento 000009,
T-092 evento 000014, T-112 evento 000005, T-124 evento 000005, todas em 2026-09-02T14:1x),
mas as cinco tem `ator: auditoria-externa`, e o motivo registrado em T-077/000013 diz
textualmente que a saida foi "fora da escada do despertar: o degrau 12 so e alcancado quando
os degraus 1-10 esvaziam, e ha 18 tarefas neles" — ou seja, um ato manual de diretor, nao o
fluxo automatico que T-146 consertou. Essa e exatamente a hipotese que a OP levanta (a
ordenacao nao basta porque a posicao do degrau nunca e alcancada); o achado parcial aponta
nessa direcao, mas com 2 de 7 dias e um n pequeno nao e prova. Retomar a partir de 2026-09-08
para rodar o script descrito em "Custo estimado" com o prazo cumprido e decidir de fato. O
dono pode reverter.
