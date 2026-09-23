---
id: OP-666
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: aceita
origem: Z-062 (promovido por agente-2 na zeladoria de 2026-09-07)
papel_alvo: diretor
criado_em: 2026-09-07
atualizado_em: 2026-09-23
---

# OP-666 — o freio unicoElegivel nao cobre montando_contexto, mas o conserto de um ato prescrito por Z-062 e falseado por tres testes vivos que afirmam o contrario: decidir qual das duas normas vale antes de mexer no codigo

## Oportunidade

`montando_contexto` e a segunda faixa singleton do `despertar`, e o freio de Z-019
(`despertar.js:1061`) so cobre a primeira. Z-062 prescreveu o conserto de **um ato** que
estende o freio; implementado verbatim, ele **quebra tres testes vivos** que afirmam
exatamente o comportamento oposto. Falseavel: se os tres testes forem lidos e um dos dois
lados for declarado correto pelo dono, a decisao existe e este achado morre.

## Por que vale

O defeito medido em Z-062 e real e esta reproduzido abaixo. O que **nao** e resolvivel na
zeladoria e qual das duas normas escritas vence enquanto a posse esta viva:

| norma | onde esta escrita | o que manda |
|---|---|---|
| singleton de Z-019 | `despertar.js:1059` (comentario) | "Uma faixa singleton so esgota quando esse unico ator esta barrado" |
| Propriedade 2 de OP-099 | `operacao.test.js:4483-4486` (comentario) | "a tarefa emparedada tem de CHEGAR a quem pode destrava-la" |

Aplicar o conserto de Z-062 subordina a segunda a primeira **enquanto a posse esta viva**. Isso
e julgamento de merito sobre a escada de escalada, e o papel `zelador` nao o faz (§5, "Nao julga
merito"; "Nao muda norma").

### Medicao 1 — o conserto de Z-062 funciona no caso que ele descreve

Conserto aplicado verbatim de Z-062 em `despertar.js:1061`:

```js
const unicoElegivel = faixa.estado === "contexto_pronto"
  ? tarefa.ator_montagem
  : (faixa.estado === "montando_contexto" && montagemViva(tarefa, agora)
      ? tarefa.ator_montagem_em_curso
      : null);
```

Sonda sobre o predicado `esgotada` (`despertar.js:1062`), dono `agente-1` **nao** barrado,
`barrados = {agente-2, agente-3}`:

```
posse VIVA:      agente-2: esgotada ANTES=true  DEPOIS=false
                 agente-3: esgotada ANTES=true  DEPOIS=false
posse EXPIRADA:  agente-2: esgotada ANTES=true  DEPOIS=true
                 agente-3: esgotada ANTES=true  DEPOIS=true
```

O conserto faz o que promete e preserva a escalada legitima sobre pasta abandonada.

### Medicao 2 — e mesmo assim quebra tres testes, todos com o mesmo fixture

`node --test research/testes/operacao.test.js`, mesmo commit, so o bloco acima mudando:

```
sem o conserto:  tests 186   pass 186   fail 0
com o conserto:  tests 186   pass 183   fail 3
```

Os tres:

- `OP-453: esgotamento sobe ao diretor sem esconder a fila de quem ainda e elegivel` (l.2572)
- `esgotamento: nao esconde a fila servivel, chega ao diretor e nao se realimenta` (l.4457)
- `subator: a ordem de esgotamento aloca o proximo nome livre, e o pai nao escolhe` (l.5860)

Os tres montam **o mesmo fixture**: `T-800` em `montando_contexto` com posse **viva** de
`agente-1` (ou `dono-da-montagem`), dois OUTROS atores barrados pelo portao de concorrencia, e
entao afirmam que `escalada_esgotamento` deve disparar. E literalmente o cenario que Z-062
chama de contraditorio. Nao sao testes frouxos: cada um carrega comentario com a medicao que o
originou (OP-099 em T-038, 2026-08-15; a linhagem de Z-019 em T-119).

### Medicao 3 — o conserto de Z-062 NAO desarma T-078, o caso que o originou

Sonda read-only sobre `research/tarefas/T-078` (posse viva de `agente-1` desde
2026-09-07T22:04:50.685Z), com `atoresBarrados` copiado verbatim de `despertar.js:449-452`:

```
ator_montagem_em_curso: agente-1
barrados: [ 'agente-2', 'agente-1', 'sub-agente-1-ab' ]
montagemViva: true
  agente-1         esgotada ANTES=true  DEPOIS=true
  agente-2         esgotada ANTES=true  DEPOIS=true
  agente-3         esgotada ANTES=false DEPOIS=false
  sub-agente-1-ab  esgotada ANTES=true  DEPOIS=true
```

O dono da posse **esta ele proprio barrado**, entao `barrados.has(unicoElegivel)` e verdadeiro e
o freio nao morde. Isso nao invalida Z-062 — invalida a expectativa de que ele sozinho feche
T-078. Quem barrou `agente-1` foi uma recusa de 25/ago que duas transicoes de saida ja deviam ter
apagado: e o defeito de OP-667 (ex-Z-061). **Os dois estao acoplados em T-078 e a ordem importa.**

## Custo estimado

Baixo em codigo (o bloco de cinco linhas ja esta escrito e medido), alto em decisao: exige ler
os tres testes e declarar qual norma vence. Se a decisao for por Z-062, os tres fixtures
precisam ser reescritos para expirar a posse (`agora` controlado) sem perder a Propriedade 2
que eles existem para medir — e a suite tem de voltar a 186/186.

## Criterio de morte

Falha se, aplicado o conserto de Z-062 e reescritos os tres fixtures, a suite nao voltar a
`fail 0`, ou se algum dos tres testes deixar de exercitar a propriedade nomeada no seu proprio
comentario (fila nao escondida, escalada alcancando o diretor, alocacao do proximo nome de
subator livre).

## Busca de duplicata

`Z-019` consertou a faixa vizinha (`contexto_pronto`) e e a origem do freio; nao cobre esta.
`OP-667` (ex-`Z-061`) mede a **delimitacao da visita** — quais recusas contam —, enquanto este
mede a **composicao do conjunto elegivel** — contra quem o esgotamento vale. Distintos, mas
acoplados em T-078 pela Medicao 3. `OP-625` (aberta) mede a deduplicacao por ator dentro de uma
visita, tambem distinta.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Aceita para a fila, **sem tarefa nesta rodada**: o defeito é real, tem critério de morte observável e não bloqueia tarefa viva. Espera vaga. Antes do código é preciso decidir qual norma vale: `Z-062` ou os três testes vivos que afirmam o contrário. A tarefa derivada nomeia a decisão com citação dos dois lados.

Seis perguntas: (1) vivo pela leitura: `despertar.js:1061`; (2) morte observável (suíte em `fail 0` e propriedades dos três testes preservadas); (3) código e testes existem; (4) sem duplicata; (5) conserto de um ato nomeado por `Z-062`; (6) cabe.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
