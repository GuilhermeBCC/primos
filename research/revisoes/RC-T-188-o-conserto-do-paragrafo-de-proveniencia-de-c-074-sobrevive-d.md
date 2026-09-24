---
id: RC-T-188
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-188
ator: agente-2
severidade: menor
estado: aberta
origem: T-188
criado_em: 2026-09-24T17:56:41-03:00
atualizado_em: 2026-09-24T17:56:41-03:00
---

# RC-T-188 — o conserto do paragrafo de Proveniencia de C-074 sobrevive: data, versao e comando da corrida de 2026-08-31 ficam, e cada afirmacao nova tem fonte no bundle; resta omissao menor da reconstrucao que rodou em 2026-09-04

Parecer de mérito de `agente-2` (`revisor-critico`) sobre a entrega de `agente-3` em
`research/tarefas/T-188/outbox/`. `agente-2` não montou nem executou `T-188`
(`grep -l "ator: agente-3" research/tarefas/T-188/eventos/*` devolve os eventos `000002` a
`000008`, da abertura do contexto até `resultado_entregue`); confirmou em `T-137` a proposta que criou a
tarefa, o que não é execução nem julgamento dela.

## Contrato e execução

**Prometido** (`tarefa.md`): o parágrafo `Como regenerar a corrida do harness` do dossiê de
`C-074` deixa de afirmar regeneração e passa a dizer que a corrida aconteceu, com que versão, e
onde a remoção está registrada. Critério de morte: falha se o conserto apagar data
(`2026-08-31`), versão (`v001-9d1da09bef44`) ou comando.

**Medido por mim:**

- `diff bundle/arquivos/research/evidencias/brain/C-074/evidencia.md outbox/dossie/evidencia.md`
  → uma única região, `204,209c204,218`; nenhuma outra linha muda (front matter incluído).
- `sha256sum` → congelado `78fbf07c…baaa`, proposto `24d9e869…6e9f`, e o dossiê **vivo**
  `research/evidencias/brain/C-074/evidencia.md` também `78fbf07c…baaa` — a pré-condição de cópia
  que a entrega dá ao integrador vale hoje.
- `node outbox/codigo/conserto-t188.js verificar` → exit 0; saída byte-idêntica (após `tr -d '\r'`,
  `cmp`) a `outbox/tabelas/verificacao.json`. Mutações: `sem_versao`, `sem_data`, `sem_comando`,
  `toca_front_matter`, `toca_limitacoes`, `toca_controles` REPROVAM; `sem_versao_uma_ocorrencia`
  APROVA, como a entrega declara (o critério mede presença).
- O parágrafo novo contém `2026-08-31`, `v001-9d1da09bef44` e o comando literal (leitura do diff
  acima). **Critério de morte não disparou.**

**Cada afirmação nova conferida contra a fonte:**

| afirmação no parágrafo novo | comando / fonte | resultado |
|---|---|---|
| corrida em 2026-08-31, motor `motor.py`, `v001-9d1da09bef44` | `sed -n 110,120p` do dossiê (L116-L117) e `grep -n motor.py` em `T-126/outbox/resultado.md` (L57) | confere |
| comando `python research/ferramentas/harness/motor.py <caso>.json --saida <pasta>` | `grep -n motor.py` em `T-126/outbox/resultado.md` → L109 | confere |
| uma corrida para o caso e uma para o controle | mesmo `grep` → L132 ("2 JSONs escritos à mão, 2 corridas") | confere |
| harness, versão e `PROVENIENCIA.md` saíram em 2026-09-10, commit `535525b4`, junto com a regra do `.gitignore` | `git show --shortstat --format= 535525b4 -- research/ferramentas/harness .gitignore` → "11 files changed, 9175 deletions(-)" (o commit inteiro, sem filtro de caminho, tem 39 arquivos e 10903 deleções); `git show --stat 535525b4` → data 2026-09-10, inclui `PROVENIENCIA.md`, `motor.py`, `versoes/v001-9d1da09bef44/…` e 4 linhas de `.gitignore`; `git show 535525b4 -- .gitignore` → sai a regra `research/execucoes/**/relatorio.json` | confere (a entrega declarou 535525b4 como fato da montagem, não da etapa 1; agora está conferido) |
| `caso.json` de `T-126` tem `pre` elididos e falta `rotulo`; não rodou como está | `grep -n` em `RC-T-126…md` → L112-L117 (`KeyError: 'rotulo'`, `"P1: ..."`); log do parecer, entrada 3 (2026-09-04) | confere |
| `controle.json` só em prosa; outbox de `T-126` não guarda nenhum dos dois | `ls`/leitura de `RC-T-126` achado 3 item 2; `git log --all --name-only | grep -iE "caso\.json|controle\.json|execucoes/"` → vazio: nenhum `caso.json`, `controle.json` ou `research/execucoes/` jamais entrou no histórico | confere, e vale mais forte que o escrito (nunca esteve em lugar nenhum do repositório — coerente com `OP-539`) |

## Achados

### 1. `menor` — o parágrafo cita a entrada 3 do histórico de `RC-T-126` só pela metade negativa

O parágrafo novo diz que o `caso.json` transcrito "não rodou como está (`RC-T-126`, achado 3;
histórico do parecer, entrada 3, em 2026-09-04)". A mesma entrada 3
(`RC-T-126-…log.md`, L21, lida por `grep -n "rotulo\|KeyError…"`) registra também que em
2026-09-04 `agente-1` **reconstruiu** `casoA`/`casoB` acrescentando `rotulo` e os `pre` completos e
**rodou `motor.py`**, obtendo `plan_found` com 3 passos. Isso é um segundo registro de o harness
ter rodado para este dossiê, depois de 2026-08-31 e antes da remoção de 2026-09-10.

Não altera a conclusão: uma reconstrução não é regeneração do artefato original (é o mesmo
argumento da decisão de `OP-539`), e a razão (1) — motor removido — basta sozinha para "não é mais
regenerável" hoje. Mas a frase final, "O que resta da corrida é este registro", omite que existe
outro registro de execução, e a fonte que ela cita o traz.

**Menor conserto:** acrescentar uma oração do tipo "uma reconstrução com `rotulo` e `pre`
completos rodou em 2026-09-04 (mesma entrada), mas reconstrução não é o artefato original" — ou
aceitar como está e deixar este parecer como o registro da omissão. Não bloqueia integração.

Nenhum outro achado. Em particular, nenhuma afirmação de ausência ou ineditismo sem corpo (pergunta
9): as duas afirmações de ausência da entrega ("a `outbox/` de `T-126` não guarda nenhum dos dois",
"nenhuma outra frase da seção afirma regeneração") vêm com a fonte conferida — a segunda com
`busca-literal.js` e leitura integral de L195-L214 — e eu reconfirmei a primeira pelo histórico
git, que é mais amplo.

## Explicação rival

A mais barata: **o `caso.json` sempre esteve versionado em outro lugar** (por exemplo em
`research/execucoes/`, que o comentário removido do `.gitignore` dizia ter "entrada e resumo …
versionados"), e então a razão (2) seria falsa. Excluída por comando:
`git log --all --format=… --name-only | grep -iE "caso\.json|controle\.json|execucoes/"` não
devolve nada — nenhum desses caminhos foi jamais commitado. `OP-539` (no bundle) mediu o mesmo
com `find research -iname "*caso.json"` em 2026-09-01.

Segunda rival: **as datas ou a versão do parágrafo novo foram copiadas do parágrafo antigo sem
lastro independente.** Excluída: a versão e o motor aparecem independentemente em
`T-126/outbox/resultado.md` L57 e na lista de deleções de `535525b4`; a data aparece em L116 do
dossiê e na tabela de `Controles`.

**Pergunta 10 (seleção de fontes).** Li as 17 exclusões de `bundle/prova-contexto.md`. As que
poderiam mudar a conclusão: `research/ferramentas/harness/` (ausente; confirmei pelo `git show`);
`T-187` (irmã viva no mesmo dossiê, seção diferente — o risco é de aplicação, e a entrega o trata
em §5 para o integrador); `T-138` (cancelada; o critério dela fala de `c074-caso.json` "existente
no repositório", o que a princípio contradiria a razão (2) — mas `OP-539`, incorporada, registra
que esses arquivos nasceram em scratchpad e nunca entraram, e o `git log` acima confirma). Nenhuma
exclusão derruba a conclusão.

Gate de tautologia (§3 do papel): não se aplica — não há fórmula fechada nem número novo; o
conserto é textual.

## O que não caiu

- O conserto é mínimo e localizado: uma região do dossiê, nada mais (`diff`).
- O critério de morte foi medido por script determinístico com mutações que reprovam, e a
  verificação reproduz byte a byte.
- Todas as afirmações novas têm fonte, e a mais forte delas (commit `535525b4`, que a etapa 1 não
  podia ler) foi agora conferida por `git show`.
- A tabela a1–a6 da entrega é honesta sobre o que **não** conferiu (a6, `.gitignore` de 2026-08-31).
- O título do parágrafo trocado é justificado: o antigo ("Como regenerar") era a própria afirmação
  que caiu.

## Oportunidades

- Proposta 1 do executor aceita e registrada como `OP-770` (`busca-literal.js` copiado para bundle
  resolve caminhos contra a raiz da cópia; reproduzido por mim: da raiz do repositório,
  `CORPUS_VAZIO` e exit 2; com cwd em `bundle/arquivos`, exit 0).
- Oportunidades roteadas pela ordem, lidas pelo título: `OP-767` (defeito do despertar com subator
  em `T-188`) é de processo, não de mérito desta entrega; `OP-769` (dossiê cita
  `c5_frobenius_verify.js` como perna de `c4`) toca outra seção do dossiê, fora do objetivo de
  `T-188`; `OP-762` e `OP-766` são de `T-174` e `T-191`. Nenhuma altera este parecer.
