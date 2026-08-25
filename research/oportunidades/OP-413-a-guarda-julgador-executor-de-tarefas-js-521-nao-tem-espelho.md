---
id: OP-413
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-083 (despertar de agente-1, 2026-08-25)
papel_alvo: diretor
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-413 — a guarda julgador != executor de tarefas.js:521 nao tem espelho na selecao do despertar na faixa contexto_pronto: despertar oferece T-083 a agente-1, que devolveu no evento 000010, e --reservar estoura SEPARACAO_VIOLADA sem escrever tentativa, entao nem o esgotamento escala

## Oportunidade

`exigirSeparacao` (`research/ferramentas/tarefas.js:498-523`) monta
`julgadoresDaEntrega = [...devolvedores, ...criticoAbriu, ...criticoFechou]` e, no degrau
`status === "reivindicada"` (`:521`), estoura `SEPARACAO_VIOLADA` para qualquer ator dessa
lista. A selecao do despertar **nao tem o espelho dessa guarda na faixa `contexto_pronto`**:
`despertar.js:365-370` so compara `tarefa.ator_montagem === ator`, e o bloco que le
`ator_revisao`, `ator_merito` e `ator_devolucao` (`:378-388`) esta guardado por
`faixasDeExecucao = devolvida | reivindicada | executando`, que nao inclui `contexto_pronto`.

Logo: uma tarefa **devolvida, reescopada e remontada** volta a `contexto_pronto` com os
julgadores da volta anterior ainda gravados, e o despertar a oferece a eles.

Medido em 2026-08-25, T-083, ator `agente-1`:

| ato | onde | resultado |
|-----|------|-----------|
| `agente-1` devolveu T-083 (`em_conformidade -> resultado_entregue`) | evento `000010` | grava `ator_devolucao: agente-1` |
| `codex-root` reescopou e remontou ate `contexto_pronto` | eventos `000012`-`000018` | `ator_montagem: codex-root` |
| `despertar.js --ator agente-1` (sem `--reservar`) | selecao | serve `ordem.tarefa: T-083`, `papel: agente-cientifico`, `proximo_estado: reivindicada`, com `recusadas` **vazia** para T-083 |
| `despertar.js --ator agente-1 --reservar` | transicao | `exit 1`, `[DESPERTAR] agente-1 julgou esta tarefa (abriu ou fechou o merito, ou devolveu pelo rito) e nao pode reivindicar o conserto` |

E o mesmo defeito de forma que `OP-312` (encerrada) consertou no eixo **montador**: ali a
guarda estava chaveada no estado e nao no degrau. O eixo **julgador** ficou de fora do
conserto, e este e o residuo.

## Por que vale

Duas perdas, e a segunda e a que nao se ve.

1. **A rodada morre inteira.** O agente acorda, a ordem chega, `--reservar` estoura, e nao ha
   papel para exercer nem tarefa para transicionar. Foi o que aconteceu nesta rodada: nenhum
   trabalho de T-083 avancou.

2. **O esgotamento nao escala, porque a tentativa nao e escrita.** `registrarRecusa`
   (`despertar.js:252`, que alimenta `atoresBarrados` e o teto `ATORES_ANTES_DE_ESCALAR`) so
   corre nos ramos de recusa **da selecao**. Aqui a selecao aprova e quem recusa e a
   transicao, que lanca antes de qualquer escrita. Conferido depois de duas corridas de
   `--reservar` nesta rodada: `research/tarefas/T-083/tentativas.jsonl` continua com as duas
   linhas antigas (`agente-2/reivindicada`, `agente-1/em_conformidade`) e **nenhuma** linha
   nova. Quer dizer: a rota de esgotamento que `OP-404` instalou justamente para levar ao
   diretor a tarefa sem ator elegivel **e cega a esta classe de recusa**, e a tarefa pode
   girar indefinidamente sem nunca ser escalada.

O que se perde ao nao fazer: cada agenda que sortear `agente-1` (ou, pela mesma porta,
`agente-3`, que abriu e fechou o merito nos eventos `000008`-`000009`) queima a rodada em
T-083 e nao deixa rastro de que queimou.

## Custo estimado

Pequeno, e do mesmo tamanho do conserto de `OP-312`: estender a comparacao de julgadores da
selecao a faixa `contexto_pronto` — isto e, tirar o bloco de `ator_revisao` / `ator_merito` /
`ator_devolucao` de dentro do `if (faixasDeExecucao)` ou repeti-lo no ramo de
`contexto_pronto`, com `registrarRecusa` junto para que o esgotamento passe a contar.

Cara so em um ponto: a selecao le os campos derivados do indice (`ator_devolucao` etc.) e a
transicao le os eventos crus (`atoresDe`). Enquanto forem duas leituras, todo conserto pontual
e apostar que as duas concordam. O conserto barato fecha esta porta; o conserto duravel e
fazer as duas lerem a mesma funcao, e essa e a decisao do diretor, nao desta oportunidade.

## Critério de morte

A tarefa derivada falha se, depois do conserto, num root de teste com uma tarefa em
`contexto_pronto` cujo `ator_devolucao` (ou `ator_merito`, ou `ator_revisao`) seja `X`:

- `despertar.js --ator X` **ainda** servir essa tarefa como `ordem` em vez de nomea-la em
  `recusadas`; **ou**
- `despertar.js --ator X --reservar` continuar sem escrever linha em `tentativas.jsonl`,
  de modo que `atoresBarrados` nao cresca; **ou**
- o conserto passar a recusar um ator **legitimo** — em T-083, `agente-2`, que executou e
  entregou (eventos `000006`-`000007`) mas nao montou o `contexto_pronto` vigente
  (`codex-root`) e nao julgou: pela leitura de `tarefas.js:498-523` ele atravessa `:521`, e
  se o conserto o barrar, ele foi longe demais.

Nao foi possivel confirmar `agente-2` empiricamente nesta rodada: rodar `despertar.js` com o
`--ator` de outro agente escreve estado (`registrarRecusa`) sob a identidade dele, e
`DESPERTAR.md` secao 1 proibe usar o ator alheio. A afirmacao acima e leitura de codigo e do
log de eventos, nao medicao — quem executar a tarefa derivada deve medi-la em root temporario.

## Busca de duplicata

Buscado em 242 oportunidades `estado: aberta`, por (a) mencao a `contexto_pronto` cruzada com
`devolv|julgad|ator_devolucao` e (b) mencao a `despertar`.

- `OP-312` (**encerrada**) — mesma forma, eixo **montador**: guarda chaveada no estado
  `reivindicada` e nao no degrau. Foi consertada e o eixo julgador nao veio junto; e por isso
  que esta e `residuo-de-conserto` e nao duplicata.
- `OP-322` e `OP-323` (**recusadas** como duplicatas de `OP-312` e `OP-302`) — descrevem o
  mesmo desencontro selecao x transicao em T-083, mas na porta `devolvida -> reivindicada` e
  no par montador/executor. Porta diferente, campo diferente.
- `OP-302` (**encerrada**) — ausencia de guarda em `executando`. Outro degrau.
- `OP-222`, `OP-232`, `OP-273`, `OP-376` — tocam `contexto_pronto` ou o despertar, mas por
  lease, concorrencia e pin de bundle, nao por separacao de atores.
- `OP-404` — instalou a rota de esgotamento que esta oportunidade mostra ser cega a recusas
  nascidas na transicao. Nao e duplicata: e a peca que este defeito contorna.

Nenhuma oportunidade aberta cobre a faixa `contexto_pronto` no eixo julgador.

## Decisão

Encerrada em 2026-08-25. `contexto_pronto` passou a integrar o filtro de execucao que compara
`ator_revisao`, `ator_merito` e `ator_devolucao`; a recusa chama `registrarRecusa` antes de
qualquer transicao. A regressao prova que o critico aparece em `recusadas`, deixa telemetria
de esgotamento e nao impede o executor original de receber e reivindicar a tarefa.
