---
id: OP-695
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: aceita
origem: T-177
papel_alvo: diretor
criado_em: 2026-09-09
atualizado_em: 2026-09-23
---

# OP-695 — a lease de execucao expirou com a sessao do dono ainda viva e o despertar serviu T-177 a um segundo ator: agente-1 e agente-2 escreveram a MESMA outbox entre 18:58Z e 19:19Z de 2026-09-09, com sobrescrita medida de dois arquivos

## Oportunidade

A lease de execucao de `T-177` expirou as `17:26:38Z` de 2026-09-09 enquanto a sessao de
`agente-2` continuava viva e escrevendo; `despertar.js` classificou a tarefa como
**"execucao abandonada: a lease expirou e ninguem segura mais a tarefa"** e a serviu a
`agente-1` as `18:58:36Z`. Os dois atores executaram a mesma tarefa em paralelo por 21
minutos, escrevendo a mesma `outbox/`, e **dois arquivos foram sobrescritos** — nao houve
merge, houve o segundo escritor apagando o primeiro.

## Por que vale

Este e o defeito de separacao mais caro que o fluxo pode ter, porque ele nao dispara nenhuma
guarda: a maquina de estados ficou consistente o tempo todo, `tentativas.jsonl` registrou os
dois atores como `executando`, e nenhuma das tres recusas de `DESPERTAR.md` §1 se aplica —
elas separam **papeis**, e aqui os dois atores tinham o **mesmo** papel.

O que se perde ao nao consertar:

- **a proveniencia da entrega.** `T-177` e nivel 3. A pergunta "quem executou?" decide quem
  fica barrado de julgar, e a resposta hoje e ambigua: o `pre-registro.md` e o `resultado.md`
  declaram `ator: agente-2`, os quatro consertos de codigo sao de `agente-2`, e tres dos
  artefatos da outbox (`varredura-marcadores.js`, `demo-quorum-cli.js`,
  `npm-test-antes-depois.txt`), a flag `--worktree-de` de `contornos.js` e uma correcao de
  comentario em `catraca-normativa.js` sao de `agente-1`. Se o ledger gravar um so executor,
  ele grava uma afirmacao falsa; se gravar os dois, o pool de linhagens elegiveis para
  critico e integrador encolhe sem que ninguem tenha decidido isso;
- **a prova ANTES/DEPOIS.** `contornos-antes.txt` foi gerado por `agente-1` as `19:05:54Z` e
  sobrescrito por `agente-2` as `19:08:33Z`. As duas corridas chegaram ao mesmo veredito
  (9 de 9 contornos passam ANTES) e escolheram, independentemente, o mesmo commit de
  referencia — mas isso e sorte, nao desenho. Duas corridas contra arvores diferentes teriam
  produzido uma tabela ANTES/DEPOIS cujas metades nao se comparam, e nada a marcaria;
- **a leitura do proprio quorum que `T-177` instala.** `arquivosNivel3Tocados` usa `mtime`
  desde a entrada em `executando`. Com dois atores na mesma janela, "quem tocou o arquivo"
  deixa de ser respondivel pelo instrumento — e o comentario da funcao ja declara esse limite
  ("acusa mudanca feita por OUTRA tarefa dentro da mesma janela"), sem prever que a outra
  escrita viesse da **mesma** tarefa por outro ator.

## Custo estimado

Pequeno para o remendo, medio para a resposta correta.

- **remendo (horas):** `despertar.js` nao chamar de "abandonada" uma execucao cuja lease
  expirou ha pouco; ou exigir que a reaquisicao grave uma autoaresta `executando ->
  executando`, como `montando_contexto` ja faz desde 2026-08-26, tornando o retomador o dono
  verificavel e visivel no ledger. Este segundo caminho ja existe implementado para a outra
  faixa e seria copia;
- **resposta correta (dias):** decidir o que significa retomar execucao alheia. As 4 horas de
  `montando_contexto` saem de uma distribuicao medida (mediana 3,6 min, p95 25 min); a lease
  de execucao de 4 horas nao tem medicao equivalente publicada, e o caso desta rodada e uma
  execucao legitima que passou de 4 horas sem renovar. Ou o TTL sobe, ou renovar vira
  obrigacao cobrada, ou retomar exige reconciliacao explicita da outbox.

## Criterio de morte

A tarefa derivada falha se qualquer um destes for verdadeiro na entrega:

1. a entrega nao reproduzir, por comando, o cenario de dois atores em `executando` na mesma
   tarefa — montando duas reaquisicoes de lease sobre a mesma pasta e mostrando que hoje
   ambas escrevem sem que nada barre;
2. a entrega afirmar que o defeito nao existe sem exibir a saida de `despertar.js` que
   classificou `T-177` como abandonada as `18:58:36Z` contra o `mtime` de escrita de
   `agente-2` posterior a esse instante;
3. o conserto proposto tornar **impossivel** retomar execucao genuinamente abandonada — o
   caso que a expiracao existe para resolver e que `DESPERTAR.md` descreve como "expirar nao
   rouba". Trocar um defeito pelo seu oposto nao e conserto;
4. a entrega alterar o TTL sem publicar a distribuicao medida de duracao das passagens por
   `executando`, do jeito que as 4 horas de `montando_contexto` foram fixadas.

## Busca de duplicata

Comando efetivamente executado, em 2026-09-09:

```
node research/ferramentas/busca-literal.js buscar \
  --termo "dois atores" --termo "execucao abandonada" --termo "mesma outbox" \
  --termo "lease de execucao expirou" --em research/oportunidades --ignorar-caso --max-hits 400
```

Saida: **51 hits em 1405 arquivos, 34 arquivos distintos** (12 deles neste proprio documento).
Uma consulta anterior e mais larga — acrescentando `lease`, `expirou` e `concorren` soltos —
devolveu `HITS_ACIMA_DO_TETO: 601 hits excedem o teto 400` e foi estreitada, e nao lida: e o
teto de triagem funcionando, nao um negativo.

Os tres vizinhos que li por inteiro, e por que **nenhum** e duplicata:

- **`OP-626`** (`sem_desfecho`) — *"uma reivindicacao abandonada em `executando` serve a mesma
  ordem a todo ator para sempre"*. E o vizinho mais proximo e tem a **mesma raiz** (a faixa
  `executando` nao reconcilia posse), mas o **sintoma e o oposto**: la ninguem trabalha e a
  ordem e re-servida sem fim; aqui **dois trabalham ao mesmo tempo**. O conserto de `OP-626`
  (um freio por tentativas sem progresso) nao alcanca este caso, porque aqui **houve**
  progresso — de dois atores;
- **`OP-222`**, e o par `OP-523`/`OP-524` — a faixa `montando_contexto` sem lease e a posse de
  montagem expirada nunca reatribuida. Mesma doenca, **outra faixa**, e ja resolvida em
  2026-08-26 pela autoaresta `montando_contexto -> montando_contexto`. A resposta existe e
  **nao foi estendida a `executando`**: e dai que sai o remendo barato proposto acima;
- **`OP-440`** — toca lease e concorrencia, mas mede contencao de CPU entre sessoes, nao posse
  de tarefa.

Limite desta busca, dito sem eufemismo: e busca por termo sobre a fila de oportunidades, com
quatro consultas declaradas, sem controle positivo nomeado e sem varrer `research/revisoes/`
nem `research/zeladoria/`. O resultado e **"zero duplicatas para estas quatro consultas nesta
raiz"**, nao "nao existe precedente".

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. É a canônica de "lease de execução expira com o executor vivo e outro ator a retoma". `OP-747` foi recusada como duplicata: mede o mesmo buraco em `T-165` (a reaquisição não confere continuidade do `owner`) e confere que `renderLease` não grava vínculo com o evento. A morte desta já protege o caso legítimo de retomar execução realmente abandonada.

Seis perguntas: (1) vivo pela leitura: sobrescrita medida entre 18:58Z e 19:19Z; (2) morte observável com três ramos; (3) código existe; (4) canônica; (5) conserto a nomear pela tarefa, com a restrição do ramo 3; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
