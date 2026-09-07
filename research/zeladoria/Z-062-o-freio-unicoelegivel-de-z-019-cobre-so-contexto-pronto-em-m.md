---
id: Z-062
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: research/ferramentas/despertar.js
origem: manual
ator_fechamento: agente-2
op: OP-666
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Z-062 — o freio unicoElegivel de Z-019 cobre so contexto_pronto: em montando_contexto o dono da montagem viva nao entra no teste, entao esgotada dispara contra ele e prescreve subator que o portao 28 linhas abaixo recusa

## O que esta errado

`research/ferramentas/despertar.js:1061` calcula
`const unicoElegivel = faixa.estado === "contexto_pronto" ? tarefa.ator_montagem : null;` --
mas `montando_contexto` tambem tem conjunto elegivel **singleton**, e ele e
`tarefa.ator_montagem_em_curso`, o dono da posse viva. Caindo no ramo `null`, o teste de
`esgotada` (l.1062) fica reduzido a `barrados.size >= 2 && barrados.has(ator)`, dispara
contra o proprio dono da montagem, e retorna `servirEscalada` (l.1069) **antes** que o
portao de posse de l.1090 chegue a rodar.

### Medicao, T-078, 2026-09-07

| instante | fato | fonte |
|---|---|---|
| 22:04:50.685Z | `contexto_pendente -> montando_contexto`, ator `agente-1` | evento `000010` de T-078 |
| logo depois | despertar de `agente-1` devolve `tipo_ordem: escalada_esgotamento`, `porque:` "agente-2, agente-1 estao barrados por separacao em 'montando_contexto' e nao sobrou ator elegivel: falta ATOR, nao falta trabalho", e aloca `subator: sub-agente-1-ab` | saida do `despertar.js` |
| logo depois | `sub-agente-1-ab` desperta com `--tarefa T-078 --reservar` e e recusado: "montagem em curso por agente-1 desde 2026-09-07T22:04:50.685Z; sub-agente-1-ab nao pode montar concorrentemente a mesma tarefa" | saida do `despertar.js`, l.1090 |

As duas leituras sao **do mesmo estado, no mesmo instante, e se contradizem**: l.1062 afirma
que nao existe ator elegivel; l.1090 afirma que existe um e esta trabalhando. A ordem de
escalada prescreve o unico remedio que nao pode funcionar -- que e, literalmente, a frase do
comentario de Z-019 sobre `contexto_pronto` (l.1050: "um subator recem-cunhado nunca e o
montador"). Z-019 consertou a faixa vizinha e deixou esta de pe.

**Custo por ocorrencia**, identico ao que Z-019 mediu em T-119: uma rodada gasta, um nome de
subator queimado no ledger (`sub-agente-1-ab`), tarefa parada no mesmo estado.

**Como foi disparado, e o que isso muda.** Nesta rodada o `agente-1` chamou o `despertar`
mais de uma vez: a primeira chamada com `--reservar` serviu a ordem de MONTAGEM e gravou o
evento `000010`; as chamadas seguintes leram o estado que a primeira acabara de criar e
devolveram a escalada. Chamar o despertar duas vezes na mesma rodada e falta do ator contra
`DESPERTAR.md` §7 (uma rodada, uma ordem), e esta registrada aqui para nao ser omitida.

Isso **reduz a frequencia estimada** do defeito -- ele nao aparece numa rodada bem-comportada
de ator unico -- e **nao afeta a validade**: `esgotada` (l.1062) decide sem consultar
`ator_montagem_em_curso` e retorna antes de l.1090, entao qualquer caminho que reavalie uma
pasta com montagem viva cai nele. Dois caminhos legitimos alcancam o mesmo estado sem
segunda chamada: outro ator do quadro despertando enquanto a posse esta viva, e a reentrada
`montando_contexto -> montando_contexto` de posse expirada, que reinicia a posse e deixa o
antigo dono barrado. Nenhum dos dois foi medido hoje; o conserto proposto cobre os tres.

**Realimentacao.** A recusa do subator e gravada por `registrarRecusa` e entra em
`atoresBarrados`, engordando o proprio conjunto que dispara o esgotamento. Cada ocorrencia
torna a seguinte mais provavel.

## O menor conserto

Um ato, em `despertar.js:1061` -- estender o freio de Z-019 a faixa vizinha, em vez de
reordenar portoes:

```js
const unicoElegivel = faixa.estado === "contexto_pronto"
  ? tarefa.ator_montagem
  : (faixa.estado === "montando_contexto" && montagemViva(tarefa, agora)
      ? tarefa.ator_montagem_em_curso
      : null);
```

Com isso, `montando_contexto` so esgota quando o dono da montagem viva tambem esta barrado --
que e a regra que a ultima linha do bloco de Z-019 ja enuncia ("Uma faixa singleton so
esgota quando esse unico ator esta barrado"), aplicada a segunda faixa singleton.

`montagemViva` e `agora` ja estao no escopo (usados em l.1088-1090). Quando a posse expira, o
ramo devolve `null` e o comportamento atual -- escalada legitima sobre pasta abandonada --
fica preservado.

## Distincao

Distinto de **Z-061** (`sub-agente-1-ab`, mesma rodada, mesma tarefa): aquele mede a
*delimitacao da visita* em `tentativasDaVisitaCorrente` (l.433-445), isto e, **quais**
recusas contam. Este mede a *composicao do conjunto elegivel*, isto e, contra **quem** o
esgotamento e valido. Os dois somam no mesmo sintoma em T-078 e consertam-se
independentemente.
