---
id: OP-082
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-039
papel_alvo: montador-contexto
criado_em: 2026-08-15
atualizado_em: 2026-08-30
---

# OP-082 — montagem declara verdade conferida o zero de declaracoes de decomposicao_nucleos_x_par_grande_red_team, mas a origem declara R2 beta em prosa na linha 44; o criterio de aceitacao 4 obriga o executor a repetir a afirmacao falsa

## Oportunidade

Quando `transcrever()` devolve zero declaracoes, a montagem confere apenas o **cabecalho**
das primeiras 80 linhas, conclui "verdade conferida" sobre o arquivo **inteiro**, e grava
essa conclusao num **criterio de aceitacao** — que passa a obrigar o executor a repetir a
afirmacao. Em `T-039` a afirmacao e falsa: a origem declara rigor em prosa.

## Por que vale

**O medido, em T-039.** O bundle pre-registrou: *"`transcrever()` pre-medido: 185
declaracoes, zero em `decomposicao_nucleos_x_par_grande_red_team` (verdade conferida)"*, e o
criterio de aceitacao 4 exigiu que o executor declarasse esse zero **"como verdade
conferida"**. A execucao confirmou o numero — 185 declaracoes, 1 arquivo com zero — e
**refutou a qualificacao**: a origem
`obsidian/labs/sato_tate_vertical_cliques/red_team/decomposicao_nucleos_x_par_grande_red_team.md`
declara rigor nas linhas 44-45:

    O red team nao refutou a decomposicao. Ela deve ser tratada como R2 beta:
    forte o suficiente para orientar prova, mas insuficiente para promocao R3 sem

O preparado correspondente afirma *"o original declara: nada sobre status ou rigor"* — e a
negacao e falsa. O arquivo tem 47 linhas ao todo, entao o corte de 80 linhas nao explica a
omissao: o que explica e o **vocabulario de rotulos**, que e exatamente `OP-080`.

**O que e novo aqui, e nao esta em OP-080.** `OP-080` e defeito da **ferramenta**. Este e
defeito do **encadeamento montagem -> criterio de aceitacao**: a montagem transformou uma
varredura de cabecalho num predicado sobre o arquivo inteiro, e o gravou como criterio.
Criterio de aceitacao e vinculante — o executor que o cumpre ao pe da letra **assina uma
afirmacao falsa**, e a revisao que confere o criterio contra a entrega ve as duas metades
casando e aprova. Nenhuma porta do fluxo pega isto: nem digest, nem `endsWith`, nem contagem.

**O que se perde ao nao fazer.** `OP-080` sozinha conserta a ferramenta e deixa o padrao de
pe: qualquer montagem futura pode continuar convertendo amostra em predicado universal, para
qualquer campo, e a assinatura do executor continua sendo o que legitima o resultado. O par
`OP-074`/`OP-082` mede a mesma forma em dois lugares distintos — resultado negativo que e
artefato do instrumento, declarado como se fosse propriedade do objeto.

## Custo estimado

Baixo. Duas mudancas independentes, nenhuma cientifica:

1. **na montagem** — zero de `transcrever()` sai como *"nao casou o vocabulario de rotulos
   nas primeiras 80 linhas"*, que e o que foi medido, e nunca como *"o original nao declara"*,
   que e conclusao alem da amostra;
2. **no criterio de aceitacao** — criterio pede **medicao**, nao concordancia: "confira se a
   origem declara rigor fora do vocabulario de rotulos e registre o achado", nao "declare o
   zero como verdade conferida".

O passivo ja integrado nao precisa de migracao: e reconferencia de leitura, nao reescrita de
corpo.

## Critério de morte

Varrer, nos preparados ja integrados em `research/linhagens/` que trazem *"nada sobre status
ou rigor"*, a origem legada correspondente, procurando declaracao de rigor ou status **em
prosa** (`R1`..`R5`, `beta`, `PASSOU`, `FALHOU`, `refutad`, `promo`) fora de rotulo. **Se
zero origens declararem** — isto e, se todo zero de `transcrever()` for de fato ausencia de
declaracao —, entao a qualificacao "verdade conferida" nunca foi arriscada na pratica, o
defeito e teorico, e esta oportunidade **morre**. O caso de `T-039` ja garante >= 1, entao
o que a medicao decide e a **magnitude**, e ela e que decide se vale mexer no encadeamento
ou so na ferramenta (`OP-080`).

## Busca de duplicata

Buscado na fila por termo exato: `nada sobre status ou rigor`, `verdade conferida`,
`transcrever`, `criterio de aceitacao`, `conclusao-alem-da-amostra`.

- **`OP-080`** — mesmo sintoma observavel, **objeto distinto**: la o defeito e de
  `preparar-linhagem.js` (o vocabulario de rotulos nao cobre prosa); aqui e da montagem, que
  converte a varredura em predicado universal e o grava como criterio vinculante. Consertar
  `OP-080` **nao** fecha esta: uma ferramenta corrigida continuaria sendo conferida por uma
  montagem que declara mais do que mediu. **Nao reaberta, nao duplicada** — esta cita aquela;
- **`OP-074`** — mesma **classe** (resultado negativo como artefato do instrumento), lugar
  distinto: la e a varredura de `RETRACTIONS` a partir de lista de termos incompleta, aqui e
  o zero de `transcrever()`. Sao instancias irmas, e o parentesco e a razao de registrar;
- **`OP-039`** — encerrada, e explicitamente **excluida** pelo proprio bundle: la o rotulo
  nao casava; aqui nao ha rotulo nenhum, a declaracao e prosa corrida;
- **`OP-075`**, **`OP-079`** — outros ramos de `transcrever()` (elisao da primeira linha
  fisica; valor vazio em bloco cercado). Distintos: ambos produzem declaracao **presente e
  incompleta**, este produz **negacao explicita e falsa**.

Nenhuma oportunidade aberta cobre o encadeamento montagem -> criterio de aceitacao.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
