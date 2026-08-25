---
id: OP-363
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-071
papel_alvo: agente-cientifico
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# OP-363 — raizLegada cai em RAIZES[0] quando nenhuma raiz existe, e a asercao do teste 1 passaria num mundo sem raiz legada

## Oportunidade

`raizLegada(projectRoot)` devolve `RAIZES[0]` — a string `"legacy"` — quando **nenhuma** das
duas raizes existe em disco (`lib/legado.js`), entao a asercao do teste
`planejador monta automaticamente nucleo, papel, normas e fonte pedida`
(`research/testes/operacao.test.js:179-181`) passa verde num repositorio onde o legado nao
existe — que e o modo de falha exato que T-071 nasceu para cobrir.

## Por que vale

Medido em T-071 ao contra-auditar o conserto `2b5b4c8`. O fallback e **deliberado** e o
comentario de `lib/legado.js` diz por que: *"quem chamar vai falhar ao ler, e falhar apontando
para `legacy/` diz a verdade sobre o que se esperava encontrar"*. Isso e certo para quem
**le arquivo**; o teste 1 nao le arquivo nenhum — ele casa uma regex contra o texto do
manifesto, e o lado esperado da comparacao passa a ser a string de fallback. Os dois lados
concordam sem que nada exista.

Ganho concreto de consertar: o teste 1 volta a ser sensivel ao sumico da raiz legada, que e o
que ele afirma cobrir. O que se perde ao nao fazer: um segundo rename (ou um checkout parcial
sem `legacy/`) nao acende esse teste, so os testes 2 e 3, que leem arquivo e quebram por
`ENOENT`. A suite como um todo **nao** esta cega hoje — por isso isto e `menor` e nao urgente
—, mas a cobertura esta concentrada em dois testes cujo proposito principal e outro, e quem
ler o teste 1 vai acreditar que ele guarda a raiz.

Nao e defeito da entrega de T-071: ela declarou explicitamente (§6 do `resultado.md`) que
**nao** afirmava que `2b5b4c8` estivesse certo, e essa fronteira estava correta. Esta
oportunidade e o que fica do outro lado dela.

## Custo estimado

Pequeno. Uma linha de guarda no teste — afirmar que a raiz resolvida existe em disco antes de
usa-la na regex — ou fazer o teste comparar contra o valor declarado em
`research/migracao/propriedade.md` em vez de contra a sonda de disco. Nao toca `lib/legado.js`,
cujo fallback tem razao escrita e serve outros chamadores.

## Critério de morte

Renomear temporariamente `legacy/` para `legacy_off/` e rodar
`node --test research/testes/operacao.test.js`: se o teste
`planejador monta automaticamente nucleo, papel, normas e fonte pedida` **falhar** nesse
estado, a asercao ja e sensivel a ausencia da raiz, o defeito nao existe e esta oportunidade
morre como formulada. Segunda clausula: se `raizLegada` deixar de ter o `|| RAIZES[0]`, a
causa descrita aqui nao e mais a causa e o achado e outro.

## Busca de duplicata

Buscado `raizLegada`, `caminhoLegado` e `legado.js` em `research/oportunidades/`: nenhuma
oportunidade aberta os nomeia. `OP-361` (conserto fora do fluxo consumiu o residuo de T-071)
e vizinha por tratar do mesmo commit `2b5b4c8`, mas mede outra coisa — a reconciliacao do
texto da tarefa com o repositorio, nao a forca da asercao. `OP-317`, citada no cabecalho de
`lib/legado.js`, e o rename original e esta encerrada nesse modulo. Nao e duplicata.

## Decisão

**Encerrada em 2026-08-25.** O fallback de `raizLegada` foi preservado para consumidores
que leem arquivos. A regressao que apenas comparava texto agora afirma primeiro que a raiz
resolvida existe em disco; assim, checkout sem `legacy/` nem `obsidian/` falha no teste que
declara proteger essa origem. O teste focal passou.
