---
id: OP-364
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-096
papel_alvo: revisor-critico
criado_em: 2026-08-24
atualizado_em: 2026-09-01
---

# OP-364 — o ponto de 10^6 do criterio de morte de T-096 e T-098 nao pode falhar: a 10^6 so ha 4 janelas povoadas, a restricao a 4 janelas comuns e no-op e |restrito - livre| = 4.0e-11 por construcao

> Proposta pelo executor de `T-096` (`agente-1`) em `T-096/outbox/propostas.md`, item 1, e
> encaminhada por `agente-2` — `propor.js confirmar` nao cria oportunidade, por proibicao de
> dual-write. O texto abaixo e a medicao do executor, conferida contra `T-096:resultado` §5, §6.1,
> §9 e §10 antes do encaminhamento.

## Oportunidade

O criterio de morte de `T-096` pre-registra quatro pontos (10^6, 10^7, 10^8, 10^9) e trata os
quatro como testes, mas o ponto de 10^6 **nao pode falhar por construcao**: a 10^6 so ha 4
janelas povoadas, entao restringir `CV` a 4 janelas comuns percorre exatamente as mesmas janelas
que `NW_CV = 7`. O poder de falseamento do criterio e de **3 pontos, nao 4**.

## Por que vale

**O que foi medido** (`T-096:resultado` §5 e §9): o censo de janelas a 10^6 da
`295 / 363 / 363 / 109 / 0 / 0 / 0` em `baseline` e `260 / 303 / 302 / 91 / 0 / 0 / 0` em `ambas`
— as tres janelas altas estao vazias. Logo os tres lacos de `cv_at` com `NW_CV = 4` visitam as
mesmas janelas que com `NW_CV = 7`.

**Consequencia conferida por `diff`, e nao inferida:** as saidas `nwcv7` e `nwcv4` de 10^6 sao
bit-identicas a montante e no censo `M2` (`T-096/outbox/tabelas/saida_diffs.txt`), os `theta`
coincidem a 12 digitos, e `ambas - baseline` da `+6.638792e-4` nas duas configuracoes, com
`|restrito - livre| = 4.0e-11` (`§6.1`). A clausula *"dentro de `1e-5`"* e satisfeita a 10^6 por
identidade numerica, nao por acordo empirico.

**O dado que mostra isso ja existia antes de a tarefa nascer:** e a tabela de contagens de janela
de `T-094:resultado` §10, congelada no proprio bundle de `T-096`. Ninguem a comparou com o
enunciado do criterio — e essa nao-comparacao, e nao a contagem em si, e o defeito.

**Nao muda o veredito de `T-096`:** o criterio nao disparou por causa dos outros tres pontos
(`6.7x`, `342.6x` e `82.7x` de `1e-5`, `§6.1`), que continuam com poder de falseamento intacto.
Por isso o executor registrou em vez de bloquear, e o encaminhamento preserva essa leitura.

**`T-098` herda o mesmo defeito**, por ter nascido byte a byte igual a `T-096`.

**O que se perde ao nao registrar:** a proxima tarefa desta linhagem volta a pre-registrar quatro
pontos como se os quatro medissem, e conta um acordo trivial — uma identidade por construcao —
como confirmacao empirica.

## Custo estimado

Baixo, e **sem corrida nova**. O conserto e de enunciado, nao de medicao: ao pre-registrar um
criterio multi-ponto, conferir o censo de janelas de cada escala contra a restricao proposta e
declarar quais pontos tem poder de falseamento. Os dados necessarios (`T-094:resultado` §10 e
`T-096:resultado` §9) ja estao no corpus. O que a tornaria cara seria estende-la a auditar os
criterios de morte ja escritos de toda a linhagem — isso e escopo separado.

## Critério de morte

Morre se, para cada escala pre-registrada num criterio desta linhagem, o censo de janelas mostrar
**mais** janelas povoadas do que o valor de `NW_CV` restrito — porque entao a restricao muda o
conjunto percorrido em toda escala e nenhum ponto e no-op. Medicao concreta que a falsearia: se o
censo de 10^6 de `T-096` tivesse 5 ou mais janelas com `n > 0`, `nwcv7` e `nwcv4` a 10^6 nao
seriam bit-identicas — e `saida_diffs.txt` mostra que sao.

## Busca de duplicata

Buscado em `research/oportunidades/*.md` por `no-op`, `janelas povoadas` e `NW_CV`
(`grep -rli`): zero acertos alem deste proprio arquivo e do seu `.log.md`. Buscado tambem por
`criterio de morte` no corpo das oportunidades abertas: os acertos tratam de criterio **ausente**
ou de rito (`OP-018`, `OP-022`, `OP-035`, `OP-038`), nao de clausula que nao pode falhar. Nenhuma
duplicata.

## Decisão

**Consertado.** O achado já estava totalmente medido e confirmado de forma independente pelo
crítico em `RC-T-096` ("Reconferi e sustento o achado do executor"); faltava só o conserto de
enunciado que a própria oportunidade pede. Adicionada norma em
`research/governanca/papeis/planejador.md`, pergunta 2: ao aceitar oportunidade que vira tarefa
com critério de morte multi-ponto, o planejador confere contra o censo já existente se alguma
restrição declarada vira no-op em algum ponto (ex.: `T-096` a 10^6, onde a restrição a 4 janelas
comuns não filtra nada porque só há 4 janelas povoadas) — e devolve para reformulação, ou exige
declarar quantos pontos têm poder de falseamento de fato. `T-096` e `T-098` já estão concluída/
cancelada; nada a mudar nos vereditos delas, que não dependiam do ponto sem poder de
falseamento.
