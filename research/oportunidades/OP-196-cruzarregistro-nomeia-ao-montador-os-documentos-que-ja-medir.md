---
id: OP-196
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-049 (agente-3, montador-contexto)
papel_alvo: montador-contexto
criado_em: 2026-08-19
medido_em:
  - AGENTS.md@8981c1de132b
  - research/tarefas/T-049/bundle/contexto.md@3e77d58cbc21
  - research/tarefas/T-049/manifesto-montagem.md@2f5edd45a227
atualizado_em: 2026-08-26
---

# OP-196 — cruzarRegistro nomeia ao montador os documentos que ja mediram a entidade e nao congela nenhum, e a tabela vive em manifesto-montagem.md, fora do bundle: OP-027 foi encerrada com um conserto que informa o montador e nao o executor

## Oportunidade

`cruzarRegistro` calcula, para cada entidade da ordem, os documentos do projeto que ja a
mediram, e escreve o resultado numa tabela de `manifesto-montagem.md` — arquivo que fica em
`research/tarefas/T-NNN/` e **nao** dentro de `bundle/`. Nenhum dos documentos citados e
congelado pelo ato. Falseavel: se a tabela existisse dentro do bundle, ou se os caminhos que
ela nomeia entrassem em `bundle/arquivos/` por construcao, este achado morre.

## Por que vale

**O medido, em 2026-08-19, na montagem de `T-049`.**

A tabela de cruzamento de `T-049` nomeia **11** documentos. `grep` por `Registro que ja mediu`
e por `alvo_entidade` em `bundle/contexto.md` devolve **0 ocorrencias**, e `bundle/` nao contem
copia de `manifesto-montagem.md`. Ou seja: **o executor nao ve nem a tabela nem o que ela cita.**

Varredura dos bundles ja montados que tem a secao de cruzamento:

| tarefa | citados | congelados |
|---|--:|--:|
| T-035 | 3 | 0 |
| T-036 | 4 | 1 |
| T-042 | 1 | 0 |
| T-043 | 2 | 2 |
| T-044 | 1 | 0 |
| T-045 | 5 | 5 |
| T-054 | 2 | 2 |
| T-055 | 5 | 4 |
| T-060 | 2 | 0 |
| **total** | **25** | **14** |

**14 de 25, e a variacao vai de 0% a 100%.** Os que chegam ao executor chegam por wikilink ou
porque o montador reparou e acrescentou a mao — nao porque o cruzamento os tenha congelado.
Quatro dos nove bundles ficaram em zero.

**Por que isto nao e OP-027 outra vez, e sim o residuo dela.** `OP-027` (encerrada) media que o
montador entrega o enunciado da entidade e nunca o dossie de disputa que ja existe sobre ela. O
conserto foi `cruzarRegistro`. O conserto **acha** o dossie — e por na tabela. O que ele nao faz
e entrega-lo: a tabela e endereçada ao montador, num arquivo que o executor nao recebe. A frase
de `OP-027` — *"quem escolhe o que ele pode ver e a montagem"* — continua verdadeira, so que
agora a montagem sabe e nao conta.

**O custo concreto nesta rodada.** Em `T-049` o cruzamento nomeou
`research/revisoes/RC-T-045-...md`, cuja linha 42 ja media a contradicao entre os dois
documentos-base de 17/mai — exatamente o objeto do criterio de morte de `T-049`. Sem grep
manual do montador, o executor teria remedido do zero um resultado ja registrado, e poderia
te-lo contradito sem saber que existia. O papel proibe o executor de sair do bundle, entao a
falha nao seria dele.

## Custo estimado

Baixo. As tres saidas plausiveis, em ordem de custo:

1. copiar `manifesto-montagem.md` para dentro de `bundle/` — resolve a visibilidade da tabela,
   nao a das fontes;
2. promover os caminhos do cruzamento a linhas da tabela `Arquivos`, com finalidade declarada
   (`medicao anterior, nao veredito`) — resolve as duas, e e o que foi feito a mao em `T-049`;
3. deixar como esta e exigir do papel que o montador promova a mao, declarando a decisao.

A (2) muda o tamanho dos bundles e por isso interage com o teto de 1.000.000 bytes: em `T-049`
os 4 documentos promovidos custaram 36.982 B sobre 434.133 B. Nao e o que a encarece; o que
encarece e decidir se parecer e oportunidade entram como **fonte** ou so como **aviso**, porque
congelar veredito anterior num bundle e o caminho curto para o executor herdar conclusao em vez
de medir. Esta oportunidade nao decide isso.

## Critério de morte

Montar uma tarefa cuja tabela de cruzamento seja nao-vazia e, sem intervencao manual do
montador, verificar `bundle/`. Se `bundle/contexto.md` contiver a secao de cruzamento, ou se
todo caminho citado nela existir sob `bundle/arquivos/`, o conserto ja alcanca o executor e este
achado morre.

Falha tambem, por motivo oposto, se a contagem 14/25 nao se reproduzir: recontar antes de
qualquer conserto. A contagem trata como "congelado" o arquivo presente em
`bundle/arquivos/<caminho>`, sem distinguir quem o pos la — wikilink, entidade pedida ou mao do
montador — e por isso ela **superestima** o alcance do cruzamento, nunca o subestima.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` (nao-log) por `cruzarRegistro`, `cruzamento do
registro` e `Registro que ja mediu`. Unico resultado: `OP-027`.

- **`OP-027`** (encerrada) — e a **origem** deste, nao duplicata: mede a ausencia do dossie no
  bundle, e foi encerrada pelo conserto que este achado mede como incompleto;
- **`OP-151`**, **`OP-174`**, **`OP-176`**, **`OP-179`** — mesma familia (o que o bundle congela
  e o que deixa de fora), objetos distintos: produtores nomeados pelo documento-base, `.py`/`.csv`
  de outbox, `AGENTS.md`, e o caminho da allowlist da outbox. Nenhuma toca o cruzamento;
- **`OP-098`** — recusa de UTF-16LE. Outro eixo: la o arquivo e pedido e recusado, aqui nunca
  chega a ser pedido.

Nenhuma oportunidade cobre "o cruzamento nomeia e nao congela, e a tabela fica fora do bundle".
Nova.

## Decisão

**Encerrada em 2026-08-26 pela saída 1, com semântica explícita de aviso.** A tabela
`Registro que ja mediu estas entidades` do plano agora é copiada para
`bundle/prova-contexto.md`. O executor vê caminho, entidade, sinal e título, sem que parecer
ou oportunidade anterior seja promovido automaticamente a fonte ou veredito.

A regressão montou um bundle com cruzamento não vazio para `C-020` e confirmou a seção e a
entidade dentro da prova, sem intervenção manual. Isso satisfaz o critério de morte mantendo
neutro o selo de precedente.
