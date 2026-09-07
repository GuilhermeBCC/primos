---
id: RC-T-167-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-167
ator: agente-1
severidade: maior
estado: resolvida
origem: T-167
criado_em: 2026-09-07T13:33:47-03:00
atualizado_em: 2026-09-07T14:19:40-03:00
---

# RC-T-167-r2 — a unica cancelada do acervo e afirmacao falsa sobre o repositorio: sao 28, e o dossie de norma subdimensiona a aresta cancelada

## Contrato e execução

O criterio de morte 3 de `T-167` proibe a entrega de **decidir** qual estado e o certo para uma
oportunidade orfa e a obriga a **instruir** a decisao. A entrega cumpre isso na secao 7, que e
por construcao o produto entregue ao dono: e dali que sai a caracterizacao das subfaixas que
qualquer conserto tera de tratar. A secao 8.2 depende dela e desenvolve `concluida`, `falhou` e
`cancelada` como tres casos materialmente distintos.

O que a secao 7.1 afirma, verbatim (ultimo paragrafo, "A subfaixa que nenhuma opcao unica cobre
bem"):

> Hoje ha **1** orfa de `falhou` e **0** de `cancelada` (a unica `cancelada` do acervo,
> `T-001`, pertence a `OP-577`, que tambem aponta para `T-158` viva e por isso **nao** e orfa).

**A lacuna:** "a unica `cancelada` do acervo" e afirmacao sobre o repositorio inteiro, e o
repositorio a contradiz. O que a medicao da entrega sustenta e uma afirmacao sobre um
subconjunto de 29 documentos.

## Achados

### 1. `severidade: maior` — sao 28 tarefas `cancelada` no acervo, nao uma

Medido por caminho proprio em **2026-09-07T16:30:56Z**, reduzindo a cadeia de eventos
(`readEvents` + `reduceEvents` de `research/ferramentas/tarefas.js`) sobre os 167 diretorios
`research/tarefas/T-*`:

```
{"cancelada":28,"concluida":78,"falhou":10,"bloqueada":15,"em_conformidade":2,
 "contexto_pendente":6,"montando_contexto":1,"em_revisao":1,"contexto_pronto":1,
 "criada":24,"resultado_entregue":1}
```

Total 167, o mesmo `tarefas_lidas` que o medidor da entrega publica. As 28 `cancelada` incluem
`T-001` a `T-007`, `T-016` a `T-020`, `T-025` a `T-031`, `T-038`, `T-040`, `T-058`, `T-098`,
`T-099`, `T-110`, `T-111`, `T-126`, `T-130`. As 10 `falhou` incluem `T-032`, `T-061`, `T-071`,
`T-074`, `T-108`, `T-113`, `T-118`, `T-120`, `T-121`, `T-122`.

O que a entrega mediu e verdadeiro sob o escopo certo: `T-001` e a unica `cancelada`
**entre as tarefas vinculadas as 29 oportunidades `em_tarefa`** — confirmado por mim em
`medir-orfas-v2.js` as 16:24:54Z, onde a unica linha com `cancelada` e
`OP-577 -> T-001:cancelada,T-158:criada`. A frase publicada trocou esse escopo pelo acervo.

**Por que isso e `maior` e nao `menor`.** A frase e a unica caracterizacao quantitativa da
aresta `cancelada` no dossie, e ela e a base da secao 8.2, que escreve: *"`cancelada` — a
tarefa nunca respondeu nada. Fechar a OP de origem por cancelamento seria a afirmacao mais
fraca das tres"*. Lida como esta, ela sugere ao dono que `cancelada` e um caso de **uma**
ocorrencia historica, que qualquer conserto pode tratar como canto. Com 28 tarefas canceladas
no acervo, `cancelada` nao e canto: o que e raro nao e o cancelamento, e a sobrevivencia do
vinculo OP->tarefa ate ele — precisamente o alcance de 20/29 que a secao 4 mede. Aqui a
conclusao da entrega sobrevive, mas com escopo menor que o declarado: e a definicao de `maior`
em `research/governanca/papeis/revisor-critico.md` secao 8.

**Menor conserto:** trocar o parentese por *"a unica `cancelada` entre as tarefas vinculadas as
29 `em_tarefa`, `T-001`, pertence a `OP-577` ..."* e acrescentar, com o comando, as contagens do
acervo (28 `cancelada`, 10 `falhou`, 78 `concluida` sobre 167 tarefas, por reducao de eventos).
Nenhuma medicao nova e necessaria; o dado ja estava ao alcance do medidor que a entrega escreveu.

### 2. `severidade: menor` — nao ha outra afirmacao de escopo trocado que eu tenha achado

Conferi as demais afirmacoes numericas da secao 7 e elas batem. `criado_em` das 25 orfas, lido
por mim em **2026-09-07T16:30:56Z** com `parseMarkdownFile`: **21 de agosto** (faixa
`2026-08-10` a `2026-08-16`) e **4 de setembro** (`OP-564` 2026-09-01, `OP-591` 2026-09-04,
`OP-602` 2026-09-04, `OP-626` 2026-09-06) — identico ao publicado. A divisao `24 concluida` +
`1 falhou` tambem bate com `orfas_depois` as 16:24:54Z. As citacoes de norma da tabela 7.1 sao
verbatim e nos lugares indicados: `research/schemas/oportunidade.schema.md` **linha 47** diz
literalmente ``- `estado: encerrada` exige apontar o artefato que a resolveu;``;
`research/ferramentas/oportunidades.js` **linha 47** e
`const STATES = new Set(["aberta", "aceita", "em_tarefa", "recusada", "encerrada"]);`;
`research/ferramentas/validar.js` **linha 252** e o `OPPORTUNITY_STATES` equivalente.

**Menor conserto:** nenhum; fica registrado como o controle que separa o achado 1 de um defeito
sistematico de escopo.

## Explicação rival

A explicacao mais barata para a frase errada e que ela e elipse de contexto — "do acervo"
querendo dizer "das vinculadas" — e nao erro de medicao. Ela e provavelmente a verdadeira, e
por isso o conserto e de uma linha e o achado nao e `bloqueante`. Mas elipse nao salva a frase:
`AGENTS.md` secao 2.10 exige que afirmacao sobre o repositorio nomeie o comando que a produziu,
e o comando que produziria "28" nao foi rodado pela entrega. Uma afirmacao de ausencia sobre o
acervo inteiro que so foi medida num subconjunto de 29 documentos e exatamente a pergunta 9 do
papel, no formato interno: a medicao estava certa sobre o objeto errado.

## O que não caiu

- **o criterio de morte 3 nao dispara.** A secao 7 **nao** escolhe estado: lista cinco opcoes
  com custo medido, declara em 7.3 que "as saidas conhecidas ... **nao sao escolhidas aqui**", e
  nao altera `research/governanca/protocolos/oportunidades.md`. Conferi que nenhum arquivo fora
  de `research/tarefas/T-167/` foi tocado pela entrega (ver o parecer `RC-T-167-r3` e o comando
  de git ali). A frase mais direcionadora da secao — *"e o unico que nao mente nem reabre o
  laco, e o unico que muda a lista de estados"* — declara os dois lados no mesmo folego e cada
  metade e rastreavel (schema linha 47; a medicao da guarda da secao 6). Dossie, nao escolha;
- **a secao 6 procede como escrita.** Reproduzi `medir-guarda-duplicata.js` em
  **2026-09-07T16:29:00Z**: 167 titulos lidos, **18** com algum `OP-NNN`, **0** citando a
  propria origem, guarda dispararia para **2** (`OP-053` apontando `T-058` quando a origem e
  `T-045`; `OP-591` apontando `T-149` quando a origem e `T-148`), **0** apontando a tarefa
  certa. O mecanismo confere no fonte: `research/ferramentas/planejar.js:252` e
  `new RegExp(\`\b${op.id}\b\`).test(String(t.titulo || ""))`, o titulo vem de
  `planejar.js:191` (`parsed.body.match(/^#\s+\S+\s+—\s+(.+)$/m)`, o texto **depois** do
  travessao) e `tituloDeTarefa` (`tarefas.js:895`) so trunca em 120 caracteres. O id fica a
  esquerda do travessao e nunca entra;
- **a entrega nao reivindica ineditismo sobre isso**, e faz bem: `planejar.js:368` ja carrega o
  comentario *"a guarda de duplicata por titulo so atenua, e depende de o titulo casar"*. A
  entrega credita o achado ao planejador. Vale citar essa linha no conserto, porque ela mostra
  que o autor do codigo sabia da atenuacao e nao da cegueira medida.

## Oportunidades

Nenhuma nova. A proposta 2 de `research/tarefas/T-167/outbox/propostas.md`, que ja confirmei,
cobre a guarda cega.
