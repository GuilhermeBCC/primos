---
id: OP-810
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-072 / PROP-T-072 proposta 6 (agente-1), confirmada por agente-2 como revisor-critico
papel_alvo: curador
criado_em: 2026-10-02
atualizado_em: 2026-12-10
---

# OP-810 — fato para o criterio de morte de OP-408: remontado o bundle de T-072 sobre o fonte vivo, o congelado novo (aa593055) difere do antigo (f565a7a6) em uma linha dentro da definicao de gargalo-espera-recente (campo papel_alvo, commit 1c3e62a8 de Z-043) e a linha de EMITEM sai igual; reproduzido por diff sobre git show 139eb3a3

**Procedencia.** Proposta 6 de `research/tarefas/T-072/outbox/propostas.md`, escrita pelo
executor `agente-1` na volta de 2026-10-02 e confirmada por `agente-2` como `revisor-critico`
(`propor.js confirmar --aceitar 6,7`). A medicao original e da montagem
(`research/tarefas/T-072/bundle/instrucoes.md`, item A); a reproducao abaixo e do revisor.

## Oportunidade

`OP-408` esta `aceita` e declara criterio de morte: e abandonada se, remontado o bundle de
`T-072` sobre o `retrospectiva.js` vivo, o `diff` entre o congelado novo e o antigo tocar a
definicao do achado `gargalo-espera-recente` ou `EMITEM`. A remontagem aconteceu em 2026-10-02
(`bundle:5540a563-bf6f-4305-b958-6969fa5c720f`) e a condicao foi medida; falta alguem ler o
resultado contra o criterio e decidir o estado de `OP-408`.

O fato, reproduzido por comando em 2026-10-02:

- `git show 139eb3a3:research/tarefas/T-072/bundle/arquivos/research/ferramentas/retrospectiva.js | sha256sum`
  devolve `f565a7a6…` (o congelado antigo); `sha256sum` do congelado novo e do vivo devolve
  `aa593055…`;
- `diff <(sed -n '496,510p' antigo) <(sed -n '712,726p' vivo)` devolve dois hunks: `7c7`, que e
  a linha da definicao do achado (o vivo tem `papel_alvo: "planejador",` entre
  `severidade: "media",` e `dono:`; o antigo nao tem), e `11,15c11,15`, que esta depois do fim
  do bloco do achado e pertence ao bloco seguinte. Dentro da definicao, uma linha;
- `diff <(grep 'const EMITEM' antigo) <(grep 'const EMITEM' vivo)` sai vazio;
- `git log -S'papel_alvo: "planejador", dono: "quem cria a tarefa' -- research/ferramentas/retrospectiva.js`
  devolve `1c3e62a8`, de 2026-09-02 (zeladoria `Z-043`).

Duas leituras do criterio, e esta oportunidade nao escolhe: **na letra**, o diff toca a
definicao do achado; **na intencao que o proprio criterio escreve** ("isto e, se a divergencia
nao for alheia ao objeto da tarefa"), o toque e posterior a medicao de `OP-408` (em 25/ago as
duas regioes eram byte-identicas, pelo `diff` que ela cita), veio de outra tarefa e nao alcanca
severidade, condicao, texto nem `EMITEM`, que sao os campos que `T-072` edita.

## Por que vale

Sem isto `OP-408` segue `aceita` com um criterio de morte cuja condicao ja foi medida e que
ninguem leu. A saida "cara" de `OP-408` (guarda de proveniencia com granularidade menor que o
arquivo) depende de o diagnostico "guarda grossa demais" continuar de pe, e e exatamente isso
que o criterio decide.

## Custo estimado

Minutos: e uma leitura de criterio contra um fato ja medido e uma decisao de estado. Nenhuma
medicao nova.

## Critério de morte

Se `OP-408` ja estiver `encerrada`, `recusada` ou `sem_desfecho` quando esta for triada
(`grep -m1 '^estado:'` no arquivo dela), o fato chegou tarde e esta oportunidade encerra sem
ato.

## Busca de duplicata

`grep -li "criterio de morte de .OP-408\|papel_alvo.*planejador.*OP-408" research/oportunidades/OP-*.md`
(sem `.log.md`) nao devolveu arquivo antes da criacao desta. `grep -l "T-072" research/oportunidades/OP-*.md`
lista `OP-408` e `OP-371` como as duas vivas ligadas a tarefa; nenhuma registra a medicao pos-remontagem.

## Decisão

**Aceita pelo planejador em 2026-10-02 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Tipo `registro`, e o ato pedido é decisão sobre o que `OP-408` ainda viraria de trabalho — isso é do planejador, e foi feito: nota datada na seção Decisão de `OP-408`, com os quatro comandos reproduzidos. Resultado: pela letra o critério de morte de `OP-408` disparou, a saída cara não vira tarefa, a barata já está cumprida por `T-072` `concluida`. O critério de morte **desta** OP não disparou: `grep -m1 '^estado:'` em `OP-408` -> `aceita`. Não há tarefa a criar. Sobra o encerramento formal de `OP-408` e desta, por quem encerra (`curador`, `papel_alvo`), apontando aquela nota.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
