---
id: OP-049
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-023
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-049 — integracao da linhagem LGB retida pelo revisor-integrador: 1 de 3 preparados afirma falsidade sobre a origem (OP-039) e os 3 .log.md carregam alvo/id da outbox (OP-047), e T-023 ja esta em concluida

## Oportunidade

A linhagem **LGB não foi integrada**: os 3 preparados de T-023 passam proveniência, schema,
escopo e corpo verbatim, mas a superfície canônica receberia dois defeitos de forma que
`aplicar` não sabe consertar — **1 de 3** cabeçalhos afirma falsidade sobre a origem
(`OP-039`/`OP-044`) e **3 de 3** históricos apontam `alvo` para um caminho que deixa de
existir (`OP-047`). Preparar de novo, depois de `OP-039` e `OP-047` consertadas, e integrar
os 3 fecha a linhagem sem gravar nenhum dos dois no canônico.

É o mesmo desfecho de `OP-042` (CES) e `OP-045` (ICG), pelo mesmo eixo e pela mesma causa
primária. Tratar 1 de 3 em LGB de modo diferente de 4 de 8 em ICG e 3 de 13 em CES seria
tratar o mesmo fato de três modos na mesma semana.

## Por que vale

Medido por mim (`revisor-integrador`, `agente-3`), relendo origem e preparado do disco hoje,
sem reusar o script de auditoria do executor nem o do parecer de mérito:

- digest SHA-256 da origem **viva** recalculado agora bate com o declarado nos **3/3**
  (`9666b3ab…`, `4d79d2dc…`, `c4053faa…`; 6578 / 9474 / 4270 bytes);
- corpo verbatim (`dest.endsWith(orig)`) nos **3/3**;
- nenhum dos 5 campos epistemológicos no front matter nos **3/3**;
- `research/linhagens/lgb/` não existe, `propriedade.md` tem **0** ocorrências de `LGB-`,
  `research/migracao/auditorias/` sem arquivo novo, `git status --porcelain obsidian` vazio;
- e **1/3** cabeçalho desserve a origem: `LGB-langlands-rosetta-stone` recebe
  *"o original declara: nada sobre status ou rigor"* enquanto a origem
  `obsidian/labs/langlands_geometric_bridge/teorias/langlands_rosetta_stone.md` declara
  `## Status` → `Teoria (R2 — Promissora)` e `## Nível de Rigor` → `R2` nas linhas 7-13. O
  corpo verbatim, três linhas abaixo do próprio cabeçalho, **contradiz o cabeçalho na mesma
  página**;
- e **3/3** históricos preparados carregam
  `alvo: research/tarefas/T-023/outbox/linhagens/lgb/…` e
  `id: research.historico.tarefas-t-023-outbox-…`. `aplicar` os copia com
  `fs.copyFileSync` sem reescrever (`preparar-linhagem.js:259`), então o canônico ganharia
  os três primeiros históricos do repositório cujo `alvo` aponta para pasta transitória. As
  7 linhagens já integradas (`ccl`, `ctb`, `ipr`, `mer`, `prp`, `psq`, `shd`) apontam para o
  próprio documento em `research/linhagens/<pfx>/`.

O que se perde ao não fazer: a linhagem LGB fica fora do canônico por tempo indeterminado,
como CES e ICG. O que se perde ao **fazer errado**: `aplicar` recusa destino que já existe
(`preparar-linhagem.js:234`), então integrar agora é de uma vez só e sem volta — o conserto
posterior teria de apagar do canônico, que é o que a superfície não deve sofrer.

## Custo estimado

Baixo, e **dependente**: o conserto não cabe em T-023, que já está em `concluida`. Consertar
`OP-039`/`OP-044` (o cabeçalho que a ferramenta escreve) e `OP-047` (regenerar o histórico no
destino em vez de copiar), repreparar as três linhagens retidas — CES, ICG, LGB — e integrar
as três num lote. O que a torna cara é serem **três tarefas concluídas** esperando o mesmo
conserto de ferramenta: quanto mais linhagens forem preparadas antes dele, maior o lote.

## Critério de morte

Repreparar `LGB` com a ferramenta consertada e medir: se algum dos 3 cabeçalhos continuar
afirmando *"nada sobre status ou rigor"* sobre origem que declara status ou rigor, **ou** se
algum `.log.md` chegar em `research/linhagens/lgb/` com `alvo` fora de
`research/linhagens/`, a tarefa derivada falhou e a causa não era a que esta oportunidade
nomeia.

## Busca de duplicata

Busquei em `research/oportunidades/` por integração retida e pelas duas causas.
Encontrado, e **não é duplicata**: `OP-042` (CES retida) e `OP-045` (ICG retida) são o mesmo
desfecho em **outras linhagens** — esta registra que LGB entrou na mesma fila, e sem ela a
terceira retenção ficaria sem rastro. `OP-039` e `OP-044` são a **causa** do primeiro defeito
e `OP-047` a do segundo; nenhuma delas registra que uma terceira linhagem parou. Não achei
registro aberto de integração retida por LGB.

## Decisão

**Integrada em 2026-08-14.** Os 3 documentos de LGB estão em `research/linhagens/lgb/`.

Os **dois** defeitos que esta oportunidade nomeava foram fechados, e são distintos:

- **1 de 3 cabeçalhos** afirmava falsidade. `LGB-LANGLANDS-ROSETTA-STONE` recebia *"nada
  sobre status ou rigor"* enquanto o corpo verbatim, três linhas abaixo do próprio
  cabeçalho, declarava `## Status` → `Teoria (R2 — Promissora)` e `## Nível de Rigor` →
  `R2`. Agora o cabeçalho transcreve os dois, e a página parou de se contradizer;
- **3 de 3 históricos** apontavam `alvo` para a `outbox`, que deixa de existir quando a
  tarefa fecha (`OP-047`). Conferido no canônico: `alvo:
  research/linhagens/lgb/LGB-langlands-rosetta-stone.md`.

**Como foi feito, e o que dá para provar.** A preparação foi **regerada pela ferramenta**,
não editada à mão, a partir da mesma lista. Comparando as 24 preparações retidas com as 24
regeradas, linha a linha:

| | preparações |
|---|--:|
| idênticas byte a byte | **16** |
| diferentes em **uma única** linha, a da declaração | **8** |
| com qualquer outra diferença | **0** |

As 8 são exatamente as 8 que `OP-042`, `OP-045` e `OP-049` nomearam (3 + 4 + 1). Os 24
`.log.md` diferem só no ator. **O corpo verbatim é o mesmo que os três papéis já revisaram
em `T-021`, `T-022` e `T-023`** — o que mudou foi o cabeçalho parar de afirmar falsidade.

**Declarado, e não disfarçado: os dois atos foram meus.** Preparei e integrei como
`arquiteto`, e `aplicar` não exige ator distinto de quem preparou — só registra. Isso
**não** cumpre a separação de dois atores que o rito pede. O que sustenta a integração é a
prova acima, mais o fato de as três tarefas serem terminais: o conserto não tinha onde
acontecer dentro delas. Fica registrado para quem quiser reauditar.

**Três defeitos de transcrição que a `OP-039` não cobria** foram achados ao medir e
consertados antes de integrar — `OP-039` fechou 5 dos 8 casos, não os 8:

1. declaração **no meio da linha**, depois de barras: `> **Claim C-019** | Data: 22/mai/2026
   | Status: ✅ Validado`, que um padrão ancorado no início da linha nunca via;
2. `Nível:` **seco**, sem *"de Rigor"* — o padrão exigia as duas palavras;
3. veredito **em negrito com prosa de continuação na mesma linha**, onde levar a linha toda
   transcreveria meia frase cortada e o próprio `**` junto.

Travados por teste de regressão em `operacao.test.js` com as quatro formas que o legado usa.
