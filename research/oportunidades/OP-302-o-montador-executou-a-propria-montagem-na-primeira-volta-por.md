---
id: OP-302
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-083 / RC-T-083
papel_alvo: revisor-critico
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# OP-302 — o montador executou a propria montagem na PRIMEIRA volta porque a guarda so corre em reivindicada: em T-083 agente-3 reivindicou, agente-2 montou e entregou, e executando nao esta em EXIGEM_ATOR

## Oportunidade

A recusa *"quem montou o contexto nao executa dentro dele"* e conferida contra o ator que
**reivindica**, e nao contra o ator que **executa**. Quando os dois nao coincidem, o montador
executa a propria montagem sem que porta nenhuma dispare — e isso acontece na PRIMEIRA volta,
sem `bloqueada`, sem devolucao e sem reentrada.

## Por que vale

Medido em `T-083`, cadeia canonica de eventos, e nao herdado de rodada anterior:

| evento | transicao | ator |
|--:|---|---|
| 000003 | `contexto_pendente -> montando_contexto` | `agente-2` |
| 000004 | `montando_contexto -> contexto_pronto` | `agente-2` |
| 000005 | `contexto_pronto -> reivindicada` | `agente-3` |
| 000006 | `reivindicada -> executando` | `agente-2` |
| 000007 | `executando -> resultado_entregue` | `agente-2` |

Recomputado pelas proprias funcoes do fluxo:

```
node -e "const t=require('./research/ferramentas/tarefas.js');
const ev=t.readEvents('research/tarefas/T-083');
console.log(t.atorDe(ev,'contexto_pronto'), t.atorDe(ev,'reivindicada'),
            t.atorDe(ev,'resultado_entregue','executando'))"
-> agente-2 agente-3 agente-2
```

O fluxo **sabe** que `agente-2` montou e que `agente-2` executou. As duas respostas saem da
mesma funcao, `atorDe`, e nada as compara.

O mecanismo, em `research/ferramentas/tarefas.js`:

1. **`tarefas.js:443-446`** — a unica exclusao do montador roda em `status === "reivindicada"`
   e compara `montador === ator`, onde `ator` e quem **reivindica**. Em `T-083` quem
   reivindicou foi `agente-3`, e a guarda passou corretamente;
2. **`tarefas.js:421`** — `EXIGEM_ATOR` nao contem `executando`. A transicao
   `reivindicada -> executando` **nao exige `--ator`** e `exigirSeparacao` retorna na linha 436
   antes de qualquer conferencia. O degrau em que o executor real se define nao tem porta;
3. **`tarefas.js:476`** — `if (status === "resultado_entregue" && previous !== "em_conformidade") return;`
   devolve antes de comparar. A entrada normal em `resultado_entregue` e declarada como
   *"sempre o proprio executor gravando a si mesmo: nao ha quem excluir ainda"*, premissa que e
   verdadeira sobre o **executor** e silenciosa sobre o **montador**.

Basta, portanto, que um ator qualquer atravesse `reivindicada` para que o montador entre em
`executando` e entregue. Nao e preciso ma-fe: em `T-083` a rodada de `agente-3` reivindicou e
nao seguiu, e a rodada seguinte de `agente-2` retomou a tarefa que ele mesmo montara. O
resultado e a primeira das tres recusas de `DESPERTAR.md` secao 1 — *"o executor nunca coincide
com montador"* — quebrada sem aviso, e `DESPERTAR.md` secao 1 afirma que **as tres recusas sao
de codigo, e nao so de conduta**.

**Nao e duplicata de `OP-221`.** Aquela mede a direcao `montador -> executor` a partir de
`contexto_pronto` e depois da aresta `bloqueada -> contexto_pendente`, isto e, uma REENTRADA em
que a premissa *"nenhum dos papeis seguintes agiu ainda"* envelheceu. Esta mede a primeira
volta, sem reentrada nenhuma: a premissa continua verdadeira em `contexto_pronto`, e o furo esta
em `executando`, que `OP-221` nao nomeia. Tampouco e `OP-241` (excecao de separacao que so cobre
a reentrada por `devolvida`) nem `OP-269` (faixa de abandono de `reivindicada` no `despertar`,
que serviu a tarefa ao proprio montador — ali o montador ganhava a ordem, aqui ele nem precisa
dela).

**O que se perde ao nao corrigir:** a separacao montador x executor passa a valer apenas quando
o mesmo ator faz os dois degraus seguidos, que e o caso facil. Quem escolheu as fontes volta a
executar dentro delas — *escolher a prova antes de fazer o teste* —, e o unico registro do fato
fica na cadeia de eventos, onde ninguem o le. Em `T-083` o efeito material foi limitado: o
executor mediu contra a propria montagem e ainda assim registrou dois defeitos dela
(`OP-300`, e a secao 9 de `RES-T-083` contra `custo.py`). Mas isso e propriedade do agente, nao
da porta, e a proxima ocorrencia nao tem por que se repetir assim.

## Custo estimado

Baixo, e ha duas correcoes independentes:

1. **acrescentar `executando` a `EXIGEM_ATOR`** (`tarefas.js:421`) e conferir ali
   `montador !== ator`, com a mesma mensagem de `SEPARACAO_VIOLADA` que `reivindicada` ja usa.
   E o degrau em que o executor real se define, e hoje e o unico da rota de trabalho sem ator
   gravado;
2. **em `resultado_entregue` vindo de `executando`**, comparar
   `atorDe(eventos,"contexto_pronto")` contra o ator da entrega antes do `return` da linha 476.
   Pega tambem cadeias legadas, em que `executando` ja foi gravado sem ator.

A segunda sozinha ja fecha o buraco medido; a primeira o fecha um degrau antes e torna o evento
auditavel. O risco de travar tarefa em quadro pequeno de atores e real e conhecido — e o mesmo
que `PAPEIS.md` secao 9 pesa para montador x critico —, mas aqui a recusa e uma das tres que
`DESPERTAR.md` secao 1 declara inegociaveis, e a saida ja existe: outro ator executa, ou a
tarefa espera.

## Criterio de morte

A tarefa derivada falha se, aplicada a correcao e reexecutada a cadeia de `T-083` num
repositorio de teste, a sequencia `contexto_pronto(agente-2) -> reivindicada(agente-3) ->
executando(agente-2) -> resultado_entregue(agente-2)` **nao** for recusada com
`SEPARACAO_VIOLADA` — e nesse caso o resultado e o ponto exato em que a conferencia deixou de
disparar, e a declaracao de que o furo NAO esta em `executando` nem no `return` da linha 476.

Falha tambem, pelo lado oposto, se a correcao recusar alguma das 8 cadeias completas ja
gravadas no repositorio em que montador e executor sao atores distintos: isso seria regressao, e
o resultado e a lista das cadeias recusadas.

## Busca de duplicata

Buscado em `research/oportunidades/` por `executando`, `EXIGEM_ATOR`, `reivindicada` e
`separacao`. Encontradas e lidas: `OP-029` (executor de tarefa reivindicada que morre),
`OP-207` (`tentativas.jsonl` so registra montagem que produziu bundle), `OP-220` (`atorDe`
devolve so o ator mais recente), `OP-221` (direcao `montador -> executor` na reentrada por
`bloqueada`), `OP-241` (excecao de separacao restrita a reentrada por `devolvida`), `OP-269`
(faixa de abandono de `reivindicada` no `despertar` serve ao proprio montador). Nenhuma nomeia
`executando` como degrau sem ator nem mede o caso da primeira volta com reivindicante
intermediario. Nenhuma duplicata encontrada.

## Decisão

Encerrada em 2026-08-25. `executando` entrou em `EXIGEM_ATOR`; a identidade vem da lease
ativa e e comparada com o montador mesmo quando outro ator fez a reivindicacao. O fixture
reproduz a cadeia montador A, reivindicante B, executor A e exige `SEPARACAO_VIOLADA`,
enquanto executor C completa o degrau.
