---
id: OP-250
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: aceita
origem: T-076 (montagem, agente-1)
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - legacy/brain/.research/RETRACTIONS.md@662e222bdca8
  - legacy/brain/.research/STATE.md@1abcb23d25b0
  - legacy/brain/REGISTRY.md@6b62cde389b4
  - research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js@57d84e662331
  - research/tarefas/T-076/bundle/instrucoes.md@0e40b2a11380
  - research/tarefas/T-076/outbox/resultado.md@4db970cf0e77
atualizado_em: 2026-08-31
---

# OP-250 — a segunda metade do criterio de morte de T-076 e insatisfazivel por construcao: gate_orbitas_s1_311.js:258 define T_O = soma_{S em O} W_S(p) e o proprio T-053 mediu W constante na orbita com violacoes=0 em 114.688 pares, logo |O| divide T_O exatamente em todas as 572 orbitas

## Oportunidade

O segundo ramo do criterio de morte de T-076 — *"falha tambem se `|O|` nao dividir `T_O`
exatamente em alguma orbita fora das 29, porque entao a divisao nao esta definida e a
pergunta nao se sustenta"* — nao pode disparar, porque a definicao congelada de `T_O` ja o
satisfaz identicamente.

## Por que vale

Duas medicoes, ambas sobre fonte congelada da `outbox/` de T-053, e ambas com o comando que
as produziu:

1. **A definicao.** `research/tarefas/T-053/outbox/codigo/gate_orbitas_s1_311.js` linha 258,
   verbatim: `// T_O(p) = soma sobre D4 de soma_{S em O} prod_{f em S} chi(f) = soma_{S em O} W_S(p)`.
   `T_O` e **soma sobre os membros da orbita** de `W_S(p)` — nao uma quantidade aritmetica
   independente que por acaso e divisivel por `|O|`.
   (Lido com `node -e` decodificando o arquivo. **Correção registrada em 2026-08-31, medida
   por `OP-252`:** o arquivo é UTF-8 válido, não UTF-16LE — `TextDecoder('utf-8',{fatal:true})`
   decodifica os 25.232 bytes inteiros sem lançar; a causa de `grep` reportá-lo como binário
   são 2 bytes NUL em 25.232, não encoding de 16 bits. A citação a `OP-098` acima estava
   errada: `OP-098` é sobre arquivos que **são** UTF-16LE de fato; este não é um deles.)
2. **A constancia na orbita, medida pelo proprio T-053.**
   `research/tarefas/T-053/outbox/tabelas/saida_gate_orbitas_s1_311.txt` linhas 22-23,
   verbatim:
   `[PREDICAO_2_W_CONSTANTE_NA_ORBITA]` / `orbitas=572 pares_(orbita,primo)_checados=114688 violacoes=0 desvio_max=0`.

Das duas juntas: `T_O(p) = |O| * W(p)` exatamente, em **todas** as 572 orbitas e em todos os
primos checados, onde `W(p)` e o valor de `W_S(p)` em qualquer representante. Logo `|O|`
divide `T_O` sempre, e `T_O/|O| = W(p)`.

Consequencias que a montagem de T-076 nao pode omitir:

- o ramo 2 do criterio de morte e **insatisfazivel por construcao**, exatamente a classe que
  `OP-235` mediu no criterio de morte de T-053. Um criterio que nao pode disparar nao e
  criterio: `criterio_de_morte` que so tem um ramo vivo deve dizer isso na `tarefa.md`;
- a anomalia **A1** de T-075 (`outbox/resultado.md` secao 5), que registra como estranho que
  *"o tamanho da orbita nao e quantidade aritmetica e mesmo assim divide exatamente"*, tem
  explicacao na fonte congelada que T-075 nao tinha no bundle: `gate_orbitas_s1_311.js` nao
  estava la, e nao podia estar (`OP-141`, `OP-174`). A estranheza e artefato de bundle
  incompleto, nao da matematica;
- o que **permanece** aberto e mensuravel e so o ramo 1 (quantas assinaturas distintas
  `T_O/|O|` assume fora das 29). Esse nao e vazio: contar valores distintos de `W(p)` nos 7
  primos do gate entre as 542 orbitas restantes e medicao real com resultado desconhecido.

**Ao nao fazer:** toda tarefa derivada desta linha herda um criterio de morte de dois ramos
em que um e decorativo, e o executor gasta rodada medindo divisibilidade que a definicao ja
garante — que foi o custo que `OP-235` registrou uma vez e que se repete aqui.

## Custo estimado

Baixo. Duas linhas: uma no protocolo de montagem obrigando o montador a congelar, ou citar
verbatim, a **definicao** do observavel quando a tarefa afirma surpresa sobre uma propriedade
dele; e a reescrita do `criterio_de_morte` de T-076 para um ramo so. A montagem desta rodada
ja cita a definicao verbatim nas `instrucoes.md`, entao a tarefa nao fica bloqueada por isto.

## Critério de morte

A tarefa derivada falha se, relida a fonte primaria, `W_S(p)` **nao** for constante na orbita
em alguma orbita fora das 572 checadas, ou se existir orbita em que `T_O` seja calculado por
via diferente da soma sobre membros — porque entao a divisibilidade volta a ser fato empirico
e o ramo 2 volta a poder disparar. Falha tambem se, aplicada a mesma leitura as tarefas ja
fechadas que usaram `T_O`, nenhum veredito mudar, porque entao a distincao nao tem
consequencia operacional.

## Busca de duplicata

Buscado `grep -rIn -e 'T_O' -e 'T_{O}'` sobre `legacy/` e `research/`: o simbolo nao aparece
em `legacy/brain/REGISTRY.md`, `legacy/brain/.research/RETRACTIONS.md` nem
`legacy/brain/.research/STATE.md` (0 linhas nos tres). No lado `research/`, encontrados
`OP-235` (insatisfazibilidade do ramo 2 do criterio de morte de **T-053**, sobre `T_O = 0`,
objeto diferente), `OP-239` (a forma fechada das 29 vale para 24), `OP-247` (o portao mede
simbolo e nao forma) e `RC-T-053`. **Nenhum** deles mede a divisibilidade por `|O|` nem cita
a linha 258 de `gate_orbitas_s1_311.js`. Nao e duplicata de `OP-235`: aquela e sobre o
criterio de T-053 e o valor zero; esta e sobre o criterio de T-076 e a divisao por `|O|`.

## Decisão

Conferido em 2026-08-31: `T-076` (`estado_operacional: bloqueada`) continua com o mesmo
`criterio_de_morte` de dois ramos, e o segundo ("falha também se `|O|` não dividir `T_O`
exatamente...") continua insatisfazível pela mesma definição congelada. Mas `T-076` está
travada por um problema **diferente e anterior**, registrado no próprio evento 000015
(2026-08-26, `OP-420`): divergência de `tarefa_sha256` que a porta `[BUNDLE_NOT_READY]` já
recusou, com o evento dizendo explicitamente "as duas saídas que restam estão fora da
autoridade deste papel... a decisão é do diretor" e "RC-T-076 segue aberta e bloqueante". Não
vou editar `criterio_de_morte` de uma tarefa viva, bloqueada e já sob disputa de contrato —
qualquer edição de critério de morte muda o `tarefa_contrato_sha256` e fecha a porta de novo
(`ciclo-tarefa.md` §"Monte o bundle DEPOIS de montando_contexto"), empilhando uma segunda
mudança não autorizada sobre uma primeira que já aguarda o diretor. A outra metade do conserto
proposto — uma regra no protocolo de montagem obrigando citar a definição verbatim — edita
`research/governanca/protocolos/`, governança protegida por `PAPEIS.md` §8. Estado: aceita —
bloqueio real duplo (tarefa viva sob disputa de contrato + governança protegida), não falta de
tempo.
