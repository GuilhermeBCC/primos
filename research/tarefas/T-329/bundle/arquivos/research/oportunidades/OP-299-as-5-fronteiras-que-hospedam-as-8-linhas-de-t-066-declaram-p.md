---
id: OP-299
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aceita
origem: T-066
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - research/ferramentas/validar.js@a38042ddbfe2
atualizado_em: 2026-08-31
---

# OP-299 — as 5 fronteiras que hospedam as 8 linhas de T-066 declaram pasta_legado para prefixos que nao existem: 4 apontam legado2/ e F-09 aponta labs/ramsey_paley_clique/, e a secao 1 do REGISTRY repete o segundo para F-03

## Oportunidade

O campo `pasta_legado` do front matter dos documentos de fronteira aponta, nas cinco fronteiras que
hospedam as oito linhas de `T-066`, para caminhos que **nao existem em disco** — e nada no
repositorio compara os dois lados.

Medido na montagem de `T-066` em 2026-08-20, com `test -e` sobre cada prefixo, tanto na raiz quanto
sob `legacy/`. **O titulo desta oportunidade diz 5 porque foi assim que o defeito apareceu — nas
fronteiras das oito linhas. A varredura completa dos 8 documentos de fronteira veio em seguida, e o
numero e 8 de 8:**

| fronteira | `pasta_legado` declarada | existe? | caminho real |
|---|---|:--:|---|
| F-01 | `legado2/pesquisas/uniformidade_tensorial_vaughan/` | **nao** | `legacy/brain/pesquisas/uniformidade_tensorial_vaughan/` |
| F-02 | `legado2/pesquisas/primos_curva_eliptica/` | **nao** | `legacy/brain/pesquisas/primos_curva_eliptica/` |
| F-03 | `legado2/pesquisas/complexidade_np_bacias_crt/` | **nao** | `legacy/brain/pesquisas/complexidade_np_bacias_crt/` |
| F-04 | `legado2/pesquisas/ponte_mat_cs/` | **nao** | `legacy/brain/pesquisas/ponte_mat_cs/` |
| F-05 | `legado2/pesquisas/teoria_rh/` | **nao** | `legacy/brain/pesquisas/teoria_rh/` |
| F-06 | `legado2/pesquisas/primos_gaps/` | **nao** | `legacy/brain/pesquisas/primos_gaps/` |
| F-07 | `labs/bitcoin_puzzle/` | **nao** | nao localizado nesta varredura |
| F-09 | `labs/ramsey_paley_clique/` | **nao** | `legacy/labs_archive/ramsey_paley_clique/` |

F-08 nao tem documento em `legacy/brain/fronteiras/` — sao 8 arquivos, nao 9, e por isso o
denominador e 8. **Zero de 8 resolvem.**

`legado2/` **nao existe em lugar nenhum do repositorio** (`ls -d legado2` devolve exit 1). E uma
grafia anterior a `obsidian/` e portanto anterior tambem a `legacy/`: sao **tres** prefixos em
sequencia para o mesmo corpus, e so o ultimo resolve.

O erro de F-09 e de outra natureza e por isso conta separado: `labs/` existe (`legacy/labs/`), mas
o lab `ramsey_paley_clique` mora em `legacy/labs_archive/`. **A secao 1 do `REGISTRY.md` repete
essa mesma grafia errada para F-03**, no campo Artefatos: `labs/ramsey_paley_clique/`. Um caminho
que existe pela metade e pior que um prefixo obviamente morto, porque `ls legacy/labs/` devolve
resultado e a ausencia do subdiretorio se le como lab apagado.

## Por que vale

**O ganho e uma rodada de montagem por fronteira tocada.** O `montador-contexto` e o unico papel
autorizado a percorrer o projeto completo, e `pasta_legado` e o ponteiro que a fronteira oferece
para os artefatos dela. Seguir o ponteiro devolve nada, cinco vezes em cinco.

**O que se perde ao nao fazer e pior que o tempo:** ausencia por caminho morto e indistinguivel de
ausencia por artefato inexistente. `OP-233` ja mediu exatamente esse custo com o prefixo anterior —
*"em T-045 o caminho morto cai dentro do criterio de morte: procurar `REGISTRY:21` em `obsidian/` e
nao achar"*. `T-066` corre o mesmo risco: o criterio de morte dela conta linhas para as quais um
consumidor e *"achado trivialmente nos artefatos"*, e se o montador tivesse aceitado `pasta_legado`
como endereco, as cinco fronteiras teriam devolvido zero artefato e o criterio dispararia por
defeito de caminho, nao por medicao.

**Nao e o mesmo achado que `OP-170`/`OP-233`.** Aqueles medem o rename `obsidian/ -> legacy/` e as
referencias que ficaram para tras. `legado2/` e **anterior** aos dois e nao aparece em nenhum dos
dois; e o campo `pasta_legado` do front matter de fronteira nunca foi varrido por ninguem. `OP-186`
observa que `preflight` passa hoje com zero erro: passa porque `validar.js` valida wikilink e ID, e
`pasta_legado` e string livre — nenhum gate a compara com o disco.

## Custo estimado

**Baixo, e a medicao ja esta feita e e completa.** Sao 8 documentos de fronteira em
`legacy/brain/fronteiras/`; a varredura inteira e um `grep -m1 pasta_legado` mais um `test -e` por
linha, e ela ja rodou sobre os 8. Nao sobra medicao a fazer do lado do diagnostico.

O que a torna cara e o que **nao** e desta oportunidade decidir: se o conserto e reescrever os
campos, apagar o campo, ou acrescentar um gate ao `validar.js`. Escrever em `legacy/` e proibido a
todo papel, entao qualquer conserto no lado do corpus depende do dono. Um gate no `validar.js` que
compare `pasta_legado` com o disco cabe em `research/` e nao toca o legado — mas fazer o gate
falhar o `preflight` de todo agente antes de o corpus ser consertado quebraria a rodada de todo
mundo, e essa e a decisao que o planejador tem de tomar.

## Criterio de morte

Falha se `legado2/` existir em algum ponto do repositorio, ou se existir alias, link simbolico ou
tabela de equivalencia de caminho que o resolva — nesse caso o ponteiro nao esta morto, esta so
indireto, e o achado vira defeito de documentacao do alias e nao de caminho.

**A segunda metade do criterio ja foi corrida, e nao matou o achado.** Ela previa que, se as
fronteiras fora das oito linhas resolvessem, a divergencia seria residuo de documentos especificos e
nao propriedade do campo — o que trocaria o conserto de gate por correcao pontual. A varredura dos 8
devolveu **0 que resolvem**, entao a hipotese de residuo esta descartada por medicao e nao por
argumento. O criterio fica registrado com o resultado, e nao apagado.

## Busca de duplicata

Buscado por **grafia exata do prefixo**, e nao por tema:

- `legado2` sobre `research/oportunidades/`: **zero** ocorrencias antes desta;
- `pasta_legado` sobre `research/`: **zero** ocorrencias — o campo nunca foi objeto de achado;
- `OP-170` — mede `obsidian/ -> legacy/` com 700 erros no validador; `OP-186` contesta a medicao,
  observando que `preflight` passa com 2478 documentos e zero erro. Nenhuma das duas toca
  `legado2/` nem o front matter de fronteira;
- `OP-233` — mede que 20 de 21 tarefas vivas citam `obsidian/`, prefixo que nao existe. Mesma
  familia de defeito, **prefixo diferente e superficie diferente** (`tarefa.md`, nao fronteira);
- `OP-013` (encerrada) — mede que 23 claims apontam para fronteira cujo documento nao os lista. E o
  vetor oposto: la o claim aponta para a fronteira, aqui a fronteira aponta para a pasta.

Nenhuma das quatro cobre este achado. As duas primeiras sao o precedente mais proximo e por isso
estao citadas em vez de omitidas.

## Decisão

**aceita.** Conferido em 2026-08-31: os 8 documentos de fronteira continuam com
`pasta_legado` apontando para `legado2/...` ou `labs/ramsey_paley_clique/` que não existem em
disco. Há dois lados de conserto e os dois estão bloqueados: (1) reescrever `pasta_legado` no
corpus — os documentos moram em `legacy/brain/fronteiras/`, dentro de `fontes-legadas/`,
escrita reservada ao dono por `PAPEIS.md` §7; (2) acrescentar um gate a `validar.js` que
compare `pasta_legado` com o disco — a própria oportunidade já identifica que essa é "a
decisão que o planejador tem de tomar", porque um gate assim falharia o preflight de todo
agente antes de o corpus (bloqueado por (1)) ser corrigido, quebrando a rodada de todo mundo.
Não é uma decisão que um executor de triagem deva tomar unilateralmente, por afetar o
preflight de toda a base. Nada foi tocado.
