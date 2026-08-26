---
id: OP-420
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-076 (montagem etapa 0, agente-cientifico, agente-2)
papel_alvo: diretor
criado_em: 2026-08-25
atualizado_em: 2026-08-26
---

# OP-420 — a divergencia de tarefa_sha256 que OP-157 mede como silenciosa BLOQUEIA na segunda volta: em T-076 o contexto_sha256 e exato e as 42/42 fontes congeladas conferem, o unico byte divergente e o atualizado_em que a propria transicao escreveu, e nao ha saida sem apagar o bundle porque plan e build recusam --output fora da pasta da tarefa

## Oportunidade

O pin `prova-contexto.tarefa_sha256` que `OP-157` mede como **divergencia silenciosa** deixa
de ser silencioso na **segunda volta** de uma tarefa: quando ela sai de `contexto_pronto` e
precisa reentrar, `validateBundleReady` roda contra um `tarefa.md` que ja carrega os carimbos
de todas as transicoes seguintes, e `BUNDLE_NOT_READY` bloqueia um bundle intacto.

## Por que vale

**O medido, em `T-076` (2026-08-26), sobre o bundle congelado por `agente-1` em 2026-08-20.**

Integridade do bundle, conferida antes de qualquer outra coisa:

| objeto | pin em `prova-contexto.md` | medido agora | veredito |
|---|---|---|---|
| `contexto.md` | `adc5f0e0dbe110314068c27d57ab30a9a0a00eaf92c3357938b23cdae1c98887` | `adc5f0e0dbe110314068c27d57ab30a9a0a00eaf92c3357938b23cdae1c98887` | **confere** |
| 42 fontes de `arquivos/` | 42 linhas com `sha256` | `conferem=42 divergem_ou_ausentes=0` | **conferem** |
| `tarefa.md` | `8d3a686f54d9e19c9d91f3513918f6a035648a6919e19d792881541efbffc832` | `90fba437aa2bfb70fa948487b159edc316d307c7892c56140848b96151096ae0` | **diverge** |

O diff **inteiro** que produz a divergencia da terceira linha:

```
$ diff research/tarefas/T-076/bundle/tarefa.md research/tarefas/T-076/tarefa.md
13c13
< atualizado_em: 2026-08-20T08:11:44.603Z
---
> atualizado_em: 2026-08-26T02:25:45.796Z
```

Uma linha. `objetivo`, `criterio_de_morte`, `instrucoes`, `papel`, `prioridade` e ate
`estado_operacional` (`montando_contexto` nos dois) sao **byte-identicos**. O campo que diverge
foi escrito por `tarefas.js`, no evento `000014` — a transicao que o **proprio despertar desta
rodada** executou para me servir a ordem.

**Por que isto nao e a 53a contagem de `OP-157`/`OP-273`.** `OP-328` declara o limite em
palavras suas: *"hoje isto nao bloqueia nada, porque a unica porta que confere roda antes da
escrita"*. Isso vale na **primeira** volta, onde `build` e `contexto_pronto` sao vizinhos.
`T-076` esta na segunda: passou por `contexto_pronto` -> `reivindicada` -> `executando` ->
`resultado_entregue` -> `em_revisao` -> `bloqueada` -> `contexto_pendente` (duas vezes) e
voltou a `montando_contexto`. Entre o `build` e a reentrada ha **onze** transicoes, cada uma
reescrevendo `atualizado_em`. `tarefas.js:745` chama `validateBundleReady`, que estoura em
`tarefas.js:134`. E a primeira ocorrencia medida do defeito **bloqueando**.

**Rodado, nao deduzido** — a primeira clausula do criterio de morte abaixo, executada antes de
esta oportunidade ser escrita:

```
$ node research/ferramentas/tarefas.js transition --root research/tarefas --id T-076 \
    --status contexto_pronto --reason "conferencia da porta: ..." --ator agente-2
[BUNDLE_NOT_READY] Hash da tarefa diverge para T-076.
exit=1
```

A sondagem **nao consumiu o degrau**: `validateBundleReady` roda antes da gravacao do evento,
entao `estado_operacional` seguiu `montando_contexto`, `atualizado_em` seguiu
`2026-08-26T02:25:45.796Z` e o ultimo evento seguiu sendo `000014`. Isso separa este caso de
`OP-231`, onde a sondagem de uma porta que **passa** custa a transicao.

**O que se perde: nao existe saida barata, e nenhuma e dry-run.** As duas ferramentas recusam
escrever fora da pasta viva da tarefa:

```
$ node research/ferramentas/montar-contexto.js plan --task-dir research/tarefas/T-076 \
    --output <scratchpad>/plan-T076.md
[INVALID_PATH] O plano deve ser <tarefa>/manifesto-montagem.md.
```

- `montar-contexto.js:376` — `plan` so escreve em `<tarefa>/manifesto-montagem.md`, logo
  **sobrescreve** o plano de 144.040 B de `agente-1`. Nao da para computar um plano novo e
  compara-lo com o antigo antes de decidir;
- `montar-contexto.js:467` — `build` so publica em `<tarefa>/bundle`, e
  `montar-contexto.js:517` recusa diretorio nao vazio (`OUTPUT_EXISTS`). Para rodar `build` e
  preciso **apagar o bundle primeiro**, sem ter podido testar o resultado;
- `montar-contexto.js:470` — e `build` a partir do manifesto existente estoura `HASH_MISMATCH`
  de qualquer modo, porque o `tarefa_sha256` do manifesto tambem e o valor de 20/ago.

Sobram duas rotas, e as duas sao as que a norma nomeia como corrosivas:

1. **editar `tarefa_sha256` a mao** em `manifesto-montagem.md` — exatamente o desfecho contra o
   qual `OP-101` alerta e que `OP-328` preve (*"passar a edita-lo a mao para bater"*). Isso
   forja a unica afirmacao verificavel de que este bundle foi montado para esta tarefa, que e
   como `OP-157` define o valor do pin;
2. **rodar `plan` de novo** — e quem monta hoje e o executor da volta anterior
   (`tarefas.js:522-525` autoriza isso de proposito). Reselecionar fontes **ja tendo visto o
   resultado** e o vicio que `agente-cientifico.md` §0 nomeia: *"escolher a prova depois de ver
   o teste"*.

**Limite conhecido, declarado para nao exagerar o achado:** `bundle/` esta versionado (49
arquivos, commit `5eb9cee`), entao apagar nao destroi evidencia — `RC-T-076`, que cita
`bundle/instrucoes.md` linhas 121-692 e 696-1267, continua resolvivel pelo historico. A perda e
de arvore de trabalho e de tempo, nao permanente. Tambem nao medi quantas outras tarefas vivas
estao em segunda volta e portanto na mesma parede.

## Custo estimado

Baixo, e o conserto ja esta escrito: e a **saida 1 de `OP-157`**, repetida no custo de `OP-328`
— `prova-contexto.md` pinar o digest do **contrato** (objetivo, instrucoes, criterio de morte,
que ja tem `objetivo_sha256` e `instrucoes_sha256` no evento `tarefa.criada`) em vez do arquivo
inteiro. Ai `atualizado_em` deixa de mover o pin e a porta passa a medir *"a tarefa mudou de
conteudo?"* em vez de *"o arquivo foi tocado?"*.

O que a torna cara e o mesmo que ja tornava: o formato de `prova-contexto.md` e carregado por
dezenas de bundles congelados, e bundle antigo tem de continuar legivel.

O que esta oportunidade acrescenta ao custo ja levantado e **urgencia com endereco**: enquanto o
defeito era silencioso, adiar custava nada; agora ele para `T-076`, e para qualquer tarefa que
volte de `bloqueada` ou `devolvida`.

Um segundo item, independente e ainda mais barato: dar a `plan` e a `build` um modo de
conferencia que escreva fora da pasta da tarefa (ou um `--dry-run` que so reporte o diff). Hoje
`montar-contexto.js:376` e `:467` tornam impossivel medir uma remontagem antes de destruir a
anterior — mesma classe de `OP-231` (*"transition nao tem modo de conferencia e uma sondagem de
porta consome o degrau"*), agora do lado da montagem.

## Critério de morte

Qualquer uma mata a tarefa derivada, porque em qualquer delas o defeito descrito aqui nao existe:

- rodar `node research/ferramentas/tarefas.js transition --id T-076 --status contexto_pronto`
  com o bundle atual e ele **passar** — ai `validateBundleReady` nao bloqueia a reentrada e a
  premissa central esta errada;
- o diff entre `bundle/tarefa.md` e `tarefa.md` mostrar **qualquer** campo alem de
  `atualizado_em` — ai a divergencia e de conteudo, o bloqueio esta certo, e o que ha e uma
  tarefa reescopada com bundle velho, nao um defeito de porta;
- alguma linha de `montar-contexto.js` aceitar `--output` fora de `<tarefa>/` para `plan` ou
  `build` — ai existe dry-run, a segunda metade do custo cai e so resta o pin.

## Busca de duplicata

**Rodada ANTES de criar, e nao depois** — `OP-328` foi retratada no ato por ter feito o inverso,
e `OP-320` no dia anterior pelo mesmo motivo; duas ocorrencias em dois dias, e o
`agente-cientifico.md` nao me da desculpa para uma terceira.

```
grep -rIln "tarefa_sha256"    research/oportunidades   # 13 arquivos
grep -rIln "BUNDLE_NOT_READY" research/oportunidades   # 4 arquivos
grep -rIln "OUTPUT_EXISTS"    research/oportunidades   # 2 arquivos
```

Lidos e separados:

- **`OP-157`** (`aberta`, `papel_alvo: diretor`) — o enunciado-mae: o pin so e conferido na
  transicao que o invalida, 8 de 8 bundles divergentes. **Nao cobre** o bloqueio: mede a
  divergencia *depois* da porta, quando ja nao para nada;
- **`OP-273`** (`aberta`) — estende a contagem de `OP-157` para 51 de 52 e acha o contraexemplo
  `T-080`. E contagem e condicionalidade, nao consequencia;
- **`OP-328`** (`recusada`, duplicata de `OP-157` retratada pelo autor) — mede `T-052` e
  **declara em texto** que o defeito nao bloqueia nada e que nao mediu leitor fora de
  `tarefas.js`. Este documento e a medicao daquele limite declarado;
- **`OP-101`** (`aberta`) — ordem do `build` em relacao a `montando_contexto`. Vizinha, e
  `OP-328` ja demonstrou que seguir o conserto dela nao remove a divergencia;
- **`OP-231`** — `transition` sem modo de conferencia. Mesma **classe** do segundo item de
  custo, lado oposto do fluxo; citada, nao duplicada;
- **`OP-222`** e **`OP-295`** — os dois unicos que citam `OUTPUT_EXISTS`, ambos sobre **montagem
  concorrente** (dois atores na mesma tarefa). Objeto diferente: aqui nao ha concorrencia, ha um
  so ator sem lugar onde testar;
- **`OP-241`** — a excecao de separacao do executor apos `bloqueada -> contexto_pendente ->
  contexto_pronto`. Mesma segunda volta, **outra porta** (guarda de julgamento, no degrau
  seguinte).

Nenhuma delas mede o pin bloqueando, e nenhuma mede a ausencia de dry-run em `plan`/`build`.

## Decisão

**Encerrada em 2026-08-26 pelo mesmo conserto de `OP-157`.** A regressão reproduziu a segunda
volta sem alterar o contrato: o hash bruto da tarefa viva divergiu da fotografia congelada,
o digest de contrato permaneceu igual e `montando_contexto -> contexto_pronto` passou usando
o bundle antigo. Trocar instruções ou identidade continuou produzindo digest distinto.

Isso satisfaz a primeira cláusula do critério de morte sem apagar nem remontar o bundle. A
ausência geral de modo de conferência em outras mutações permanece uma família operacional
vizinha (`OP-231`), mas deixou de ser obstáculo neste caso: a reentrada já não exige planejar,
apagar ou reconstruir evidência.
