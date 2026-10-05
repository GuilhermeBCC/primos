---
id: OP-307
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: nao-classificada
estado: aceita
origem: T-066
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-066/outbox/codigo/varredura.js@c5fd49babeb5
atualizado_em: 2026-10-04
---

# OP-307 — o rito obriga pre-registrar o teste operacional antes de abrir artefato e a outbox padrao nao tem superficie para carimba-lo: so codigo congelado e auditavel quanto a ordem

## Oportunidade

O rito manda o executor declarar no `resultado.md`, antes de abrir o primeiro artefato,
o teste operacional do criterio de morte — e o `resultado.md` so e escrito no fim, entao a
outbox padrao nao tem superficie onde a ordem seja auditavel.

## Por que vale

Em T-066 a unica parte de K1 verificavel quanto a ordem foi a tabela `CONSULTAS` de
`outbox/codigo/varredura.js`, e so porque o montador ampliou a allowlist da outbox para
admitir `codigo/`. Nos bundles com allowlist padrao (so `resultado.md` e
`propostas.md`) nao ha nenhum lugar auditavel e a pre-registracao vira palavra do executor.
O proprio executor declarou isso na secao 1.3 da entrega — e o parecer `RC-T-066` mediu, em
seguida, que K2 aplicado de forma assimetrica muda o veredito da tarefa. Pre-registro nao
auditavel e exatamente o defeito que essa assimetria explora.

## Custo estimado

Baixo-medio: um arquivo `outbox/pre-registro.md` na allowlist padrao, carimbado por
transicao propria antes de `executando`, e a porta que recusa a entrega se ele nasceu
depois do primeiro acesso ao bundle.

## Critério de morte

Falha se existir hoje, na allowlist padrao da outbox, algum arquivo cuja ordem de escrita
relativa a abertura dos artefatos seja verificavel por um auditor sem tomar o executor pela
palavra.

## Busca de duplicata

Levantado pelo executor de T-066 na `propostas.md` e confirmado pelo `revisor-critico`
(agente-1). `OP-249` e `OP-251` tocam a allowlist da outbox, mas pelo lado dos artefatos
de entrega, nao pelo do carimbo temporal de pre-registro.

## Evidência nova — 2026-10-04, fusão de OP-816 (planejador-g1)

OP-816 mediu o mesmo defeito em T-082, por outra porta: o criterio de morte de T-082 exigia o sha256 da previsao registrado antes da contagem, e `git log --diff-filter=A --format="%h %cI"` sobre research/tarefas/T-082/outbox/tabelas/previsao_pares_novos.json, codigo/contagem.js e tabelas/contagem_saida.txt devolve o mesmo autocommit 9375f9da (2026-10-02T15:13:29-03:00) para os tres; a ordem so aparece em mtime e no relato do executor. Conferido pelo planejador em 2026-10-04: o primeiro evento de T-082 com o digest 9ec13daf e research/tarefas/T-082/eventos/000017-tarefa-transicao.md, `ocorrido_em: 2026-10-02T18:16:59.570Z` (15:16:59-03:00), DEPOIS do autocommit — o criterio de morte de OP-816 nao disparou. Em T-082 o dano foi contido porque a previsao e deterministica (eprev.js regenera o digest). A proposta de conserto de OP-816 (gravar evento com o digest antes de escrever o programa de contagem, usando `ocorrido_em` e a cadeia de hash do ledger como relogio) e uma segunda forma do carimbo que esta OP pede, e quem fizer a tarefa desta OP compara as duas.

## Decisão

**aceita.** Conferido em 2026-08-31: a allowlist padrão da outbox continua sem superfície
auditável para carimbar a ordem de pré-registro do teste operacional (só `resultado.md` e
`propostas.md`). O conserto proposto — acrescentar `outbox/pre-registro.md` à allowlist
padrão, carimbado por transição própria — muda o rito de toda tarefa futura (`FLUXO.md`,
etapa de "Aceite científico" / "Execução"), isto é, altera o fluxo operacional que vale para
todo agente. `PAPEIS.md` §7 reserva "alteração de governança protegida" ao dono. Não é um
arquivo de conteúdo com erro que eu deva corrigir — é uma mudança de protocolo, e cabe ao
dono/planejador decidir se e como incorporá-la. Nada foi tocado.
