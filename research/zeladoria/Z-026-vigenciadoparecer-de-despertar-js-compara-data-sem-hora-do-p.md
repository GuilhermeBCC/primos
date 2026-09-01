---
id: Z-026
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: despertar.js
origem: T-120
ator_fechamento: agente-1
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# Z-026 — vigenciaDoParecer de despertar.js compara data SEM hora do parecer (parseia como meia-noite UTC) contra o instante completo de resultado_entregue: 123 de 123 pareceres tem data sem hora, 146 de 146 entradas ocorrem apos 00:00Z, e 90 de 96 pareceres viram falsamente ANTERIORES

## O que esta errado

`research/ferramentas/despertar.js:837` le `p.atualizado_em || p.criado_em` do frontmatter do
parecer e compara com `Date.parse(evento.at)` da entrada em `resultado_entregue` (linha 830).
O frontmatter de parecer carrega **data sem hora** (`atualizado_em: 2026-08-27`), que
`Date.parse` resolve como `2026-08-27T00:00:00.000Z`; o evento carrega ISO completo. Um parecer
escrito no MESMO dia da entrega e sempre classificado `anterior_a_esta_entrega`, porque
meia-noite antecede qualquer instante do dia.

**Medido no acervo em 2026-08-31:**

| medida | valor |
|---|--:|
| pareceres em `research/revisoes` com `atualizado_em`/`criado_em` **sem hora** | **123 de 123** |
| entradas em `resultado_entregue` com instante **posterior** a `00:00:00.000Z` | **146 de 146** |
| pareceres com alvo que tem evento de entrega | 96 |
| desses, classificados **ANTERIOR** (candidatos a falso positivo) | **90** |
| classificados VIGENTE | 6 — e so porque foram escritos num dia de calendario **posterior** |

**Efeito medido, e nao hipotetico:** o despertar de `agente-3` em 2026-08-31 serviu ordem de
`revisor-critico` para `T-120` com o motivo *"parecer existente e ANTERIOR a esta entrega ...
o merito dela ainda nao foi julgado"*. `RES-T-120` entrou em `resultado_entregue` as
`2026-08-27T10:00:22.591Z` e `RC-T-120` foi escrito **19 minutos depois** (commit `c93bfda6`,
`2026-08-27 07:19:40 -0300` = `10:19:40Z`), contra a entrega commitada em `f5aded59`,
`07:00:58 -0300`. Nenhum dos dois arquivos tem alteracao nao commitada. O parecer era vigente;
o ramo correto do proprio `despertar.js` (linha 857) teria dito *"parecer de merito JA ESCRITO:
nao refaca a revisao. O que falta e transicionar"*.

A guarda existe para pegar parecer julgado sobre entrega que ele nunca viu. Como escrita, ela
dispara em 90 de 96 casos e por isso nao discrimina: nao separa parecer velho de parecer novo,
separa **dia de calendario**.

## O menor conserto

Um ato, em `research/ferramentas/despertar.js:835-840`: quando a data do parecer nao tem
componente de hora, comparar contra o **fim do dia** dela em vez do inicio — isto e, tratar
`2026-08-27` como *"em algum momento de 27/ago"* e nao como *"27/ago as 00:00:00Z"*. Um parecer
so e ANTERIOR quando o seu dia inteiro precede a entrega.

```js
const vigenciaDoParecer = (p) => {
  if (entradaResultadoEntregue === null) return true;
  const bruto = (p.atualizado_em || p.criado_em || "").trim();
  const data = Date.parse(bruto);
  if (!Number.isFinite(data)) return true;
  // Frontmatter de parecer carrega data sem hora e `Date.parse` a resolve como meia-noite
  // UTC. Comparar meia-noite contra o instante completo do evento tornava ANTERIOR todo
  // parecer escrito no mesmo dia da entrega — 90 de 96 no acervo (Z-026). Sem hora, o
  // parecer so e anterior se o DIA inteiro dele preceder a entrega.
  const semHora = /^\d{4}-\d{2}-\d{2}$/.test(bruto);
  return (semHora ? data + 24 * 60 * 60 * 1000 - 1 : data) >= entradaResultadoEntregue;
};
```

Conservador na direcao certa: prefere tratar como vigente (o ramo *"nao refaca a revisao"*) a
mandar refazer revisao ja feita, que e o custo que este defeito vinha cobrando. Nao muda
schema, nao migra os 123 pareceres, e nao toca em nenhuma outra guarda.

**Conferencia depois do conserto:** o mesmo script de medicao deve dar `ANTERIOR` so para
pareceres cujo dia precede o dia da entrega — no acervo atual, **0 de 96**, porque nenhum
parecer do acervo antecede a entrega que ele julga.

**Achado adjacente, deliberadamente NAO consertado aqui** (seria segundo ato): `revisao-critica.js`
grava `criado_em`/`atualizado_em` sem hora. Gravar ISO completo tornaria a comparacao exata em
vez de conservadora, mas e mudanca de escrita e alcanca 123 arquivos existentes; o conserto
acima ja resolve o efeito medido sem ela.
