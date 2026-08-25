---
id: OP-139
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-045, ordem de revisor-critico entregue a agente-6 com RC-T-045 ja escrito por agente-5
papel_alvo: revisor-critico
criado_em: 2026-08-16
medido_em:
  - research/ferramentas/despertar.js@18c861d849a7
  - research/ferramentas/historico.js@c0d8247080b4
  - research/ferramentas/revisao-critica.js@b26950c17d8d
  - research/revisoes/RC-T-045-a-entrega-conta-tres-lugares-afirmando-a-retratacao-de-c-013.md@7361d9ad7bcb
atualizado_em: 2026-08-16
---

# OP-139 — OP-108 declara que o consumidor de ator no parecer ja existe, e ele nao existe: despertar.js:336 le so arquivo e severidade, e a ordem de fechar RC-T-045 (ator: agente-5) foi para agente-6

## Oportunidade

`OP-108` estima o proprio conserto como **baixo** apoiada em uma frase que a medicao nao
sustenta: *"`criar` ganha `--ator`, o front matter ganha a linha, e `pareceresEm` ja le
`meta.ator` — **o consumidor existe antes do produtor**"*. O consumidor **de leitura** existe;
o consumidor **de roteamento**, que e o efeito que `OP-108` promete (*"rotear essa ordem para
quem escreveu o parecer"*), nao existe em lugar nenhum do fluxo. Escrever `--ator` em
`revisao-critica.js criar` nao rotearia nada.

Falseavel: se algum arquivo em `research/ferramentas/` ler o campo `ator` de um parecer para
decidir a quem a ordem vai, este achado esta errado.

## Por que vale

**Medido em 2026-08-16, sobre o primeiro parecer da fila viva que carrega o campo.**

`research/revisoes/RC-T-045-a-entrega-conta-tres-lugares-afirmando-a-retratacao-de-c-013.md`
traz `ator: agente-5`, escrito **a mao** — o proprio parecer registra por que, citando
`OP-108`. Com o campo presente, `node research/ferramentas/despertar.js --ator agente-6`
devolveu, minutos depois:

```
"tarefa": "T-045", "papel": "revisor-critico", "estado_atual": "resultado_entregue",
"parecer_ja_escrito": [{ "arquivo": "research/revisoes/RC-T-045-…md", "severidade": "maior" }],
"porque": "parecer de merito JA ESCRITO (…): nao refaca a revisao. O que falta e transicionar"
```

A ordem de **fechar** o julgamento de merito de `agente-5` foi entregue a `agente-6`, com o
autor legivel no arquivo e ignorado pela rota.

**Onde a cadeia se rompe, linha a linha:**

| arquivo | linha | o que faz com `ator` |
|---|--:|---|
| `research/ferramentas/revisao-critica.js` | 47 | `varrerPareceres` **expoe** `ator: meta.ator` no objeto do parecer |
| `research/ferramentas/despertar.js` | 325 | `pareceresEm(...)` recebe esse objeto e filtra so por `estado === "aberta"` |
| `research/ferramentas/despertar.js` | 336 | mapeia **`{ arquivo, severidade }`** — `ator` e descartado aqui |
| `research/ferramentas/despertar.js` | 273-286 | a separacao de atores da ordem le `tarefa.ator_entrega`, `ator_montagem` e `ator_revisao` — campos da **tarefa**, derivados de eventos, nunca do parecer |

`grep -rn "\.ator\b" research/ferramentas/*.js` nao devolve nenhum consumidor de `ator` de
parecer: os acertos sao `options.ator`/`opts.ator` (flags de CLI), `campos.ator` em `labs.js`
e `e.payload.ator` em `tarefas.js:350` (evento de transicao, nao parecer).

**A contagem tambem se moveu, e no sentido que agrava.** `OP-108` mediu, em 15/ago, 16
pareceres — 14 sem `ator`, 2 escritos a mao. Hoje (`grep -rl "tipo_documento:
avaliacao.revisao_critica" research --include=*.md`, excluidos `bundle/`, `outbox/` e
`projecoes/`):

| | pareceres |
|---|--:|
| total | **25** |
| **com** `ator` | **5** — `T-024`, `T-033`, `RC-T-044`, `RC-T-045`, `RC-T-050` |
| sem `ator` | 20 |

Os tres novos (`RC-T-044`, `RC-T-045`, `RC-T-050`) nasceram nas rodadas de 16/ago e os tres
tem o campo **escrito a mao**. O lado do produtor esta sendo preenchido por disciplina de
agente, e **nada acontece**, porque nao ha quem leia.

**O que se perde ao nao fazer.** `OP-108` seria consertada pelo lado barato — uma flag e uma
linha de front matter —, o campo passaria a existir em 100% dos pareceres novos, e a ordem
continuaria indo para qualquer critico. O defeito que `OP-108` existe para fechar
(*"quem fecha a revisao pode nao ser quem a escreveu"*) sobreviveria ao proprio conserto, com
a aparencia de resolvido. Esta e a forma exata de `residuo-de-conserto`: o custo declarado de
uma oportunidade aberta esta subestimado por uma afirmacao sobre o codigo que o codigo nega.

E o caso medido nao e teorico: nesta rodada `agente-6` recebeu a ordem, **nao** a executou, e
o motivo escrito na saida foi este — fechar sob outro `--ator` gravaria na cadeia append-only
de eventos que `agente-6` julgou o merito que `agente-5` julgou.

## Custo estimado

**Baixo para o aviso, medio para a rota, e a diferenca importa.**

1. **Aviso (barato, e nao decide nada).** `despertar.js:336` passa a levar `ator` no
   `parecer_ja_escrito`, e o `porque` acrescenta *"escrito por `<ator>`; se voce nao e ele,
   confirme em vez de fechar"*. Uma linha de mapa e uma de texto. Nao muda a ordem, so para de
   esconder o autor;
2. **Rota (mais cara, e nao obviamente certa).** Preferir o autor do parecer na selecao do
   degrau de veredito. Encarece porque colide com dois desenhos ja escritos: `despertar.js`
   declara `ATORES_ANTES_DE_ESCALAR = 2` com a justificativa de que *"o segundo confirma o que
   o primeiro achou, e isso tem valor"* — e uma rota exclusiva ao autor mata a confirmacao
   independente; e `exigirSeparacao` mede separacao por **evento**, nao por parecer, entao a
   preferencia seria heuristica de fila, nao regra de integridade. Qual dos dois vale e
   decisao de desenho, nao de quem registra.

**O que encarece qualquer das duas:** os 20 pareceres sem `ator` continuam sem autor legivel, e
`OP-108` ja decidiu — corretamente — que **nao** devem ser retroagidos. Entao a rota tem de
funcionar com o campo ausente, e o fallback e a ordem de hoje.

## Critério de morte

A tarefa derivada **falha** se, com um parecer aberto que declara `ator: X`, um
`despertar --ator Y` (Y ≠ X) **nao** trouxer o autor na saida — seja como campo em
`parecer_ja_escrito`, seja no texto do `porque`.

Falha tambem, e por motivo oposto, se o conserto passar a **recusar** a ordem a Y: o desenho
de `ATORES_ANTES_DE_ESCALAR = 2` diz que o segundo ator tem valor, e transformar aviso em muro
troca um defeito por outro — foi o muro de `T-038` (`OP-099`).

E este documento morre inteiro se algum arquivo de `research/ferramentas/` ja ler `ator` de
parecer para rotear: nesse caso a afirmacao de `OP-108` esta certa e a medicao acima erra o
atomo.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` (nao-log) por `ator`, `parecer`, `rotear`,
`revisao-critica` e `despertar`, e lidas as oito oportunidades roteadas para esta ordem.

- **`OP-108`** (aberta) — **e a origem, e esta e a correcao do custo dela, nao a duplicata.**
  `OP-108` mede o **produtor** (`criar` nao emite `ator`) e declara o consumidor pronto; esta
  mede que o consumidor de roteamento **nao existe**. As duas se consertam juntas ou o
  conserto de `OP-108` nasce decorativo. Se forem fundidas, esta e a secao de custo daquela;
- **`OP-083`** (aberta) — *despertar oferece `T-038` como revisor-critico a 3 dos 4 atores
  mesmo com parecer ja fechado e bloqueante*. **E o antecessor e ja foi consertado em parte**:
  o campo `parecer_ja_escrito` e o `porque` de *"nao refaca a revisao"* sao dela, e os dois
  funcionaram nesta rodada. O que sobra e o autor — que e desta;
- **`OP-112`** (aberta) — corrida de `--reservar` entre agendas: a perdedora nao recebe ordem.
  Vizinha em sintoma (duas agendas na mesma tarefa), causa distinta: la a colisao e de
  **estado** e mata o processo; aqui o estado nao mudou e as duas agendas recebem a mesma
  ordem valida;
- **`OP-100`** (aberta) — parecer bloqueante nao reavaliado quando a causa cai fora da tarefa.
  Toca o ciclo de vida do parecer, nao a autoria;
- **`OP-068`** (aberta) — vocabulario de severidade entre papel e ferramenta. Outro campo;
- **`OP-069`/`OP-084`** (encerradas) — `undefined` gravado em `data` por `historico.js`.
  `OP-108` ja as separou: la o valor era escrito errado, aqui a chave nao e lida.

Nenhuma oportunidade mede o **consumidor** do campo `ator` do parecer. Nova.

## Decisão

Encerrada em 2026-08-25 pela saída barata e não exclusiva prevista nesta oportunidade.
`despertar.js` agora preserva `ator` em `parecer_ja_escrito` e escreve `escrito por <ator>`
no motivo da ordem quando o parecer declara autoria; parecer legado sem o campo mantém o
fallback anterior. A seleção continua oferecendo a ordem ao segundo ator, portanto o aviso
não virou muro. A regressão `OP-139: a ordem nomeia parecer ja escrito, autor e transicao
pendente` passou, junto com `OP-242`, pelo comando
`node --test --test-name-pattern "OP-139|OP-242" research/testes/operacao.test.js` (2 testes,
0 falhas).
