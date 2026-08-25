---
id: OP-410
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: cinco tarefas vivas em `em_conformidade` medidas em 2026-08-25 ao fechar OP-220/OP-406
papel_alvo: diretor
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# OP-410 — recusa por separacao na selecao nao e contada, entao a tarefa esgotada some da fila em vez de escalar

## O que foi medido

Fechar a memoria de atores (`OP-220`, `OP-406`) esgotou o conjunto elegivel de cinco
tarefas vivas paradas em `em_conformidade`:

| tarefa | executores | juizes de merito |
|---|---|---|
| `T-050` | `agente-3`, `agente-2` | `agente-1`, `agente-2`, `agente-3` |
| `T-053` | `agente-2` | `agente-3`, `agente-1` |
| `T-059` | `agente-2`, `saneamento-b` | `agente-3`, `saneamento-d`, `agente-1` |
| `T-085` | `agente-2`, `agente-1` | `agente-3` |
| `T-086` | `agente-2` | `agente-1`, `codex-root` |

A saida existe e ja e legal: `NEXT.em_conformidade` contem `bloqueada` desde `OP-354`, e
`bloqueada` fica **fora** de `EXIGEM_ATOR` (`tarefas.js:467`), entao `exigirSeparacao`
retorna na primeira linha e nao a barra. Conferido nas cinco: com o executor mais impedido
de cada uma como ator, a transicao para `bloqueada` passa.

O defeito nao e a aresta. E que **ninguem fica sabendo que ela precisa ser usada.**

`registrarTentativa` (`despertar.js:219`) so e chamada quando a ordem SAI. Uma tarefa
recusada na SELECAO — porque o ator entregou, ou ja julgou o merito — nunca grava linha
nenhuma. Entao `atoresQueBateram` devolve conjunto vazio, `bateram.size` nunca alcanca
`ATORES_ANTES_DE_ESCALAR`, o muro de `OP-099` nunca dispara, e a tarefa nao aparece nem
como ordem nem como escalada. Medido: zero linhas de tentativa nas cinco.

O muro e **reativo** — custa dois ciclos servidos em vao. O esgotamento e **provavel na
hora**, e esperar o muro e esperar por algo que nao chega: quem e barrado nem gasta ciclo,
entao a contagem que deveria escalar nunca cresce.

## Conserto

`despertar.js`:

- `registrarRecusa(dir, ator, estado)` grava a recusa por separacao no mesmo arquivo, com
  marca `recusa: true`, uma linha por ator (idempotente);
- `atoresBarrados(dir, estado)` conta so as marcadas; `atoresQueBateram` passa a ignora-las.
  As duas contagens medem coisas diferentes e nao podem se somar: `bateram` e "recebeu e nao
  andou", `barrados` e "nem chegou a receber", e o `porque` da escalada precisa dizer qual;
- as **sete** portas de separacao da selecao passam a chamar `registrarRecusa`. A lease
  nao conta: ela e temporaria e expira sozinha;
- ponto unico de escalada no topo do laco por tarefa: `barrados.size >= ATORES_ANTES_DE_ESCALAR`
  empurra para `muradas` com `esgotada: true`, e o titulo da ordem vira
  `bloquear, reescopar ou trazer ator novo para <id>, sem ator elegivel em '<estado>'`.
  `proximo_estado` continua `null` — qual saida cabe e julgamento do diretor.

Uma linha `if (status === "bloqueada") return;` foi escrita em `exigirSeparacao` e depois
**removida**: `bloqueada` nao esta em `EXIGEM_ATOR`, entao a funcao ja retornava antes. Era
codigo morto, e mante-lo teria dado a impressao de que a guarda cobre um caso que ela nunca
ve. Registrado aqui porque o erro e instrutivo: a aresta parecia barrada e nao estava.

## Medicao depois

Contra copia da arvore viva de tarefas, `despertar` com quatro atores:

```
agente-2    T-050 agente-3, agente-1 foram barrados por separacao em 'em_conformidade': sem ator elegivel (esgotamento)
codex-root  T-053 agente-2, agente-3 foram barrados por separacao em 'em_conformidade': sem ator elegivel (esgotamento)
```

As cinco deixam de ser invisiveis. Nao viram ordem imediata porque a fila tem trabalho de
prioridade maior (`T-083`, `devolvida`) — escaladas so sao servidas quando o resto drena,
que e o comportamento certo: elas nao sao urgentes, so estavam sumidas.

Suite: 86/86 (`operacao` 74, `nucleo` 12), com dois testes novos —
`OP-404: em_conformidade sem ator elegivel sai por bloqueada` e
`OP-404: tarefa sem ator elegivel escala ao diretor`.

## Busca de duplicata

- **`OP-099`** (encerrada): criou o muro e ja trocou o `return` por `continue` para nao
  esconder a fila. Mede quem RECEBEU a ordem. Nao toca em quem e barrado antes de receber;
- **`OP-354`** e **`OP-404`** (ambas encerradas): criaram e absorveram a aresta
  `em_conformidade -> bloqueada`. A aresta existe; o que faltava era o gatilho;
- **`OP-322`** (recusada): deadlock de tres atores em `T-083`, outra aresta e outra causa.

Nenhuma mede a contagem ausente. Nao e duplicata.

## Decisão

**Encerrada em 2026-08-25**, consertada na mesma rodada em que foi medida. `OP-220` e
`OP-406` fecharam a memoria de atores; esta fecha o buraco que elas abriram — sem ela, cada
tranca nova torna mais tarefas silenciosamente insolveis, e o custo so aparece quando alguem
conta as paradas a mao.
