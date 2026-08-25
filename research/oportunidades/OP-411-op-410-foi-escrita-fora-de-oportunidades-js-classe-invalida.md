---
id: OP-411
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-048, preflight de encerramento do revisor-integrador em 2026-08-25T18:52Z
papel_alvo: diretor
criado_em: 2026-08-25
medido_em:
  - research/ferramentas/oportunidades.js@35f60ed1c457
  - research/ferramentas/validar.js@a38042ddbfe2
  - research/oportunidades/OP-410-recusa-por-separacao-na-selecao-nao-e-contada-entao-a-tarefa-.md@d654eae6baf8
  - research/tarefas/T-048/outbox/propostas.md@7aa2bfee9f68
atualizado_em: 2026-08-25
---

# OP-411 — OP-410 foi escrita fora de `oportunidades.js`: a classe que `CLASSES_DEFEITO` recusaria deixou o preflight vermelho, e o id nunca entrou em `RESERVAS.jsonl`, entao a criacao seguinte reservou `OP-410` de novo

## Oportunidade

Existe um segundo caminho de escrita de oportunidade — o editor de texto — que nao passa por
`oportunidades.js`, e por isso escapa das **duas** guardas que a ferramenta aplica: a
validacao de `classe_defeito` contra `CLASSES_DEFEITO`
(`research/ferramentas/oportunidades.js:143`) e a reserva de id em
`research/oportunidades/RESERVAS.jsonl` (`reserveId`). As duas escapadas foram medidas no
mesmo documento.

**Medicao 1 — classe invalida.** `research/oportunidades/OP-410-recusa-por-separacao-na-selecao-nao-e-contada-entao-a-tarefa-.md`
declara `classe_defeito: caminho-nao-medido`. Esse valor nao esta em `CLASSES_DEFEITO`
(`oportunidades.js:37-44`, seis valores: `divergencia-nao-comparada`,
`conclusao-alem-da-amostra`, `regressao`, `residuo-de-conserto`, `passivo-cientifico`,
`nao-classificada`). `oportunidades.js:143` teria recusado a criacao com
`--classe invalida 'caminho-nao-medido'`. `validar.js:498` so descobre depois, e o preflight
que rodei as 18:52Z saiu `FALHOU (1 erro(s))`. O preflight que eu havia rodado as 18:50Z, na
mesma rodada, saiu `PASSOU: 3829 documentos, 3829 IDs` — o arquivo nasceu entre os dois
(mtime 15:50 local).

**Conserto alheio, em voo, e nao silencio.** As 15:51 local — depois de eu medir o vermelho e
antes de eu terminar de escrever este documento — o autor do `OP-410` trocou
`caminho-nao-medido` por `residuo-de-conserto` no proprio arquivo, e o preflight voltou a
`PASSOU: 3834 documentos, 3834 IDs`. A medicao 1 e, portanto, **historica**: o vermelho
existiu, foi medido, e ja nao esta de pe. O que sobrevive dela e a lacuna, nao o sintoma —
nada impediu a escrita, e o unico detector foi o preflight de um terceiro. A medicao 2
continua **viva**.

**Medicao 2 — id nao reservado, e a colisao que ele produziu.** `RESERVAS.jsonl` terminava em
`{"numero":409,...,"2026-08-25T18:29:34.843Z"}` no momento em que o `OP-410` escrito a mao ja
existia em disco. Ao registrar o achado da medicao 1 pelo caminho correto, `reserveId` me
devolveu `OP-410` — o proximo livre **segundo o ledger** —, e passaram a existir dois
documentos com `id: OP-410`, que e erro de ID duplicado para `validar.js`. Renomeei o meu
para `OP-411` e nao toquei no alheio; a entrada `{"numero":410,...}` do ledger passa a
apontar para o documento escrito a mao, o que e verdade, e a `411` foi acrescentada.

## Por que vale

O ledger existe para que agentes concorrentes nao colidam, e a lista de classes existe para
que a fila seja triavel por classe. Uma escrita a mao derruba as duas de uma vez e o custo
nao aparece em quem escreveu: aparece no proximo agente, que ou leva o preflight vermelho no
fim da propria rodada — como levei — ou, pior, cria a colisao sem perceber. Nao fazer nada
mantem o modo de falha em que o unico detector e o preflight *depois* do fato, e o detector
nem cobre a colisao de id enquanto o segundo documento nao existir.

## Custo estimado

Pequeno-medio, e o desenho e a parte cara, nao o codigo. A guarda barata e `validar.js`
passar a contar tambem id de oportunidade **ausente** de `RESERVAS.jsonl`, o que transforma
a medicao 2 de acidente em erro nomeado. A guarda cara e decidir se escrita a mao continua
permitida: proibir exige migrar quem ja escreve assim, e permitir exige um
`oportunidades.js adotar <arquivo>` que valide e reserve o que ja esta em disco.

## Criterio de morte

Escrever a mao um `research/oportunidades/OP-NNN-*.md` com id ausente de `RESERVAS.jsonl` e
rodar `npm run research:preflight`: se o preflight passar, a tarefa derivada falhou — a
lacuna que esta oportunidade mede continua invisivel ate a colisao acontecer.

## Busca de duplicata

Busquei por `classe_defeito invalida`, `escrita a mao`, `escrito a mao` e
`sem passar por oportunidades.js` em `research/oportunidades/*.md`: nove arquivos citam
escrita a mao (OP-025, OP-093, OP-101, OP-139, OP-143, OP-197, OP-233, OP-328, OP-377), e
**nenhum** e sobre a escrita a mao de uma **oportunidade** — falam de manifesto de bundle,
de lista de simbolos de retratacao, de `tarefa_sha256` e de lista de precedencia. `OP-291`
(citada em `T-048/outbox/propostas.md`) mede o oposto util: que `--classe` e obrigatoria em
`--tipo defeito`, ou seja, a guarda do caminho correto. Nao achei duplicata.

## Decisão

Encerrada em 2026-08-25. O preflight agora cruza todo documento
`investigacao.oportunidade` com `RESERVAS.jsonl` e falha nomeando qualquer `OP-NNN` ausente;
linhas JSON invalidas do ledger tambem falham com numero de linha. A regressao distingue uma
OP reservada de outra escrita manualmente sem reserva.
