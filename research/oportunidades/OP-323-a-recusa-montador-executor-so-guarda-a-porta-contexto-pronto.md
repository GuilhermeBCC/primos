---
id: OP-323
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: recusada
origem: T-083 (eventos 4-7)
papel_alvo: diretor
criado_em: 2026-08-21
atualizado_em: 2026-08-24
---

# OP-323 — a recusa montador != executor so guarda a porta contexto_pronto -> reivindicada: em T-083 agente-2 montou, agente-3 reivindicou, e agente-2 assumiu em reivindicada -> executando, transicao que exigirSeparacao nem consulta, executando e entregando dentro do proprio bundle sem que nenhuma porta visse

## Oportunidade

A regra `executor != montador` esta declarada em tres lugares (`DESPERTAR.md` secao 1,
`PAPEIS.md` segregacao minima, e o proprio comentario de `tarefas.js:426`) e implementada em
**um unico ponto**: `tarefas.js:444`, guardado por `status === "reivindicada"`. `executando`
nem chega la — nao esta em `EXIGEM_ATOR` (`:421`), entao `exigirSeparacao` retorna na primeira
linha. E a entrega tambem nao: `:476` faz `if (status === "resultado_entregue" && previous !==
"em_conformidade") return;`, e a entrada normal `executando -> resultado_entregue` sai antes de
qualquer leitura de `montador`.

Logo, quem montou o bundle chega a executar dentro dele por um desvio de uma casa: deixar
outro ator reivindicar, e assumir em `reivindicada -> executando`.

Medido em T-083, quatro eventos consecutivos, sem nenhuma recusa em nenhum deles:

| evento | transicao | ator | o que a porta viu |
|---|---|---|---|
| 000004 | `montando_contexto -> contexto_pronto` | `agente-2` | `:442` retorna: "montagem nao tem quem excluir" |
| 000005 | `contexto_pronto -> reivindicada` | `agente-3` | `:444` confere e passa — `agente-3 != agente-2` |
| 000006 | `reivindicada -> executando` | `agente-2` | nada: `executando` fora de `EXIGEM_ATOR` |
| 000007 | `executando -> resultado_entregue` | `agente-2` | `:476` retorna antes de ler `montador` |

O motivo gravado no evento 000006 e `lease readquirida apos expiracao`, entao o desvio nao
precisou de intencao: bastou a lease de `agente-3` expirar. O resultado e que `RES-T-083` foi
produzido pelo mesmo ator que escolheu as fontes, que e exatamente o que a regra proibe, e
`ator_montagem` e `ator_entrega` de T-083 sao ambos `agente-2` no proprio indice que o
despertar le.

Falseavel: se a regra estiver implementada em algum outro ponto que eu nao achei, entao
repetir a sequencia acima num par tarefa/ator novo tem de recusar em algum dos quatro degraus.
Se nenhum recusar, o unico ponto e `:444` e ele guarda uma porta de duas.

## Por que vale

A regra que cai aqui e a mais cara das tres recusas de `DESPERTAR.md` secao 1, porque e a
unica que protege a **prova** e nao o julgamento: "quem escolhe as fontes nao executa dentro
delas: seria escolher a prova antes de fazer o teste". Um veredito produzido pelo montador
dentro do proprio bundle nao e detectavel lendo o resultado — e por isso que existe porta em
vez de conferencia posterior.

Concreto e ja pago, em duas tarefas e nao uma (varredura na secao de duplicata): T-083 e uma
entrega R3 com `criterio de morte ACIONADO`, 66 mutantes e 9.913.500 pares, cujo executor e o
montador; e T-077 e a mesma sequencia exata, ja em `em_conformidade`, a um degrau de fechar. O parecer de merito (`RC-T-083`, `agente-3`)
sustentou o veredito, entao o custo nao e refazer a ciencia — e que ninguem ate hoje sabia que
precisava conferir esse eixo, porque a porta que existia dizia que ele estava conferido.

E o preco composto: e este desvio que fabrica o estado `montador == executor` que `OP-322`
transforma em deadlock quando a tarefa e devolvida. Os dois sao a mesma linhagem: `OP-323`
deixa entrar, `OP-322` nao deixa sair.

O que se perde ao nao fazer: toda tarefa cuja lease expire uma vez pode voltar ao montador em
silencio, e `tentativas.jsonl` nao distingue essa retomada de qualquer outra.

## Custo estimado

Baixo para fechar a porta; a decisao de projeto e que pede cuidado.

Fechar: ler `montador` tambem em `reivindicada -> executando` (acrescentando `executando` a
`EXIGEM_ATOR`), e na entrada normal de `resultado_entregue` antes do `return` de `:476`. Duas
condicoes, mais os testes que fixem as quatro portas da tabela acima.

O que torna caro: a retomada por lease expirada e um caminho LEGITIMO e frequente, e fecha-lo
sem alternativa deixa a tarefa parada quando o executor original some — trocar um livelock
(`OP-322`) por outro. A saida provavel e a mesma que o resto do fluxo ja usa: recusar ao
montador e servir a retomada a outro ator, com escalada ao diretor quando nao houver nenhum.
Isso torna o conserto uma decisao de fila, nao um `if`.

Nao consertar isoladamente: `OP-322`, `OP-220` e `OP-221` mexem nas mesmas ~40 linhas
(`tarefas.js:435-500`), e quatro consertos independentes ali vao se atropelar. Um so
reescopamento de `exigirSeparacao`, com uma tabela de porta x recusa que sirva de teste, cobre
os quatro.

## Critério de morte

A tarefa derivada falha se, depois do conserto, qualquer uma destas for verdadeira:

1. a sequencia dos quatro eventos da tabela (montador monta, outro reivindica, montador assume
   em `executando`, montador entrega) completar sem recusa num par tarefa/ator novo;
2. a recusa passar a barrar a retomada por lease expirada quando o ator retomante **nao** e o
   montador — a porta tem de separar os dois casos, e nao proibir retomada;
3. `despertar.js` e `tarefas.js` discordarem em qualquer um dos quatro degraus (a mesma
   divergencia selecao/transicao que `OP-322` mede);
4. `npm run research:preflight` falhar.

## Busca de duplicata

Busquei `exigirSeparacao|SEPARACAO_VIOLADA|montador` na fila e li os vizinhos. O mais proximo
e `OP-221`, e **nao** e este:

- **`OP-221`** (aberta) — mede a direcao **inversa**: depois de `bloqueada -> contexto_pendente`
  o despertar serviu `montador-contexto` de T-050 a quem a executou, e a causa e o `return` de
  `:442` (`if (status === "contexto_pronto") return`). Ali quem chega tarde e o **montador**;
  aqui quem chega tarde e o **executor**, a causa e `EXIGEM_ATOR` nao listar `executando`, e o
  degrau e outro. Sao as duas metades da mesma regra, e um conserto conjunto e provavel — por
  isso o registro em separado, para que a tabela de portas cubra as duas e nao uma;
- **`OP-322`** (aberta, registrada nesta mesma rodada) — consequencia rio abaixo deste, nao
  duplicata: la o estado `montador == executor` ja existe e trava a devolucao;
- **`OP-220`** (aberta) — `atorDe` singular, mesmo bloco, outro eixo (critico/integrador);
- **`OP-207`** — `tentativas.jsonl` so registra montagem que produziu artefato; adjacente ao
  rastro da retomada, nao a porta.

A varredura de passivo eu **rodei** nesta rodada, em vez de deixar para a tarefa derivada:
comparei o `ator` do evento `contexto_pronto` com o do evento `executando` nas 80+ pastas de
`research/tarefas/`. Duas coincidencias reais, e sao a mesma sequencia de quatro degraus:

| tarefa | montador | executor | estado hoje |
|---|---|---|---|
| `T-077` | `agente-2` (evento 000004) | `agente-2` (eventos 000006-7, apos `agente-3` reivindicar em 000005) | **`em_conformidade`** |
| `T-083` | `agente-2` (evento 000004) | `agente-2` (eventos 000006-7, apos `agente-3` reivindicar em 000005) | `devolvida` |

`T-008` a `T-015` tambem casam, mas com `ator` **vazio nos dois lados** — sao anteriores ao
campo e nao contam como instancia; registro para que a contagem nao seja refeita e chegue a 10.

Isso muda o tamanho do achado: **T-077 esta em `em_conformidade`**, isto e, um unico degrau de
`concluida`, com o merito ja julgado, e o eixo montador/executor nunca foi conferido nela por
porta nenhuma. O passivo nao e historico — e uma tarefa viva prestes a fechar.

## Decisão

**Recusada em 2026-08-24 pelo planejador, por duplicata de `OP-302`.** Os dois documentos
medem a mesma sequencia de `T-083`: um ator reivindica, o montador original assume em
`reivindicada -> executando`, e `executando` fora de `EXIGEM_ATOR` deixa o montador executar e
entregar a propria montagem. `OP-302` e anterior.
