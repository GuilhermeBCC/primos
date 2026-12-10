---
id: OP-419
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-074 (persistencia de T_O, ordem do dono)
papel_alvo: diretor
criado_em: 2026-08-25
atualizado_em: 2026-12-10
---

# OP-419 — as 7 orbitas residuais de T-074 sao uma so coluna vezes 7 escalares (T_O = |O| . f(p), exato em 140 de 140 celulas), entao 'toda uma das 7' e 'nenhuma das 7' sao os dois unicos desfechos e o criterio de morte e exaustivo: a tarefa tem 1 caso de teste, nao 7

## Oportunidade

Persistidas as 20 colunas de `T_O` das 7 orbitas residuais de `T-074`
([[research/evidencias/dados/TO-7-orbitas-residuais]]), a tabela mede uma identidade exata:

    T_O(orbita, p) = |O| . f(p)

com **a mesma** `f` para as 7 orbitas, em **140 de 140** celulas (7 orbitas x 20 primos).
Divisibilidade exata (`T_O % |O| == 0`) em todas, e `f(p)` identica entre as orbitas em cada
um dos 20 primos. Tamanhos: `102: 24`, `103: 12`, `224: 24`, `479: 6`, `491: 3`, `517: 24`,
`547: 12`.

A consequencia e algebrica, nao interpretativa. Ajustar uma base de monomios `B` a orbita de
tamanho `s` e resolver `s . f(p) = sum_k c_k m_k(p)`. Se `B` cabe em `f` com coeficientes
`c`, cabe em toda orbita com `s . c`; se nao cabe em `f`, nao cabe em nenhuma. O mesmo vale
para a predicao cega, que e a mesma combinacao avaliada em outro `p`. Logo **as 7 orbitas dao
o mesmo veredito, sempre**.

Isso colide com o criterio de morte de `T-074`, que esta escrito como se as 7 fossem casos
independentes:

> falha se **toda uma** das 7 couber exatamente numa base com potencia impar de u [...];
> falha tambem se [...] **nenhuma** das 7 for predita corretamente em nenhum primo cego

Sendo as 7 proporcionais, "toda uma" e "nenhuma" nao sao duas pontas de um espectro: sao os
**dois unicos desfechos possiveis**, e um dos dois ocorre necessariamente. O criterio e
exaustivo — `T-074` morre pelo proprio criterio qualquer que seja o resultado do ajuste. O
desfecho intermediario que a redacao contempla (algumas cabem, outras nao) e aritmeticamente
impossivel.

## Por que vale

Duas coisas mudam, e as duas antes de a tarefa ser montada.

**O tamanho.** `T-074` acredita testar 7 casos e testa 1. A pergunta real e sobre `f`: existe
base com potencia impar de `u` que ajuste `f` em 16 primos e a preveja nos 4 cegos? Uma tarefa
escrita sobre `f` e menor, mais clara, e o bundle dela precisa de 20 numeros — a linha `f(p)`
— em vez de 140.

**A leitura do resultado.** Se ninguem sabe que as 7 sao proporcionais, "as 7 orbitas
falharam" le como sete confirmacoes independentes de um residuo robusto, e e uma so medicao
repetida sete vezes. E o modo de falha que `AGENTS.md` chama de contagem dupla, aqui embutido
no desenho da tarefa. O risco simetrico tambem existe: "as 7 couberam" leria como sete
sucessos.

Nao afirmo que `T-074` deva morrer — isso e merito, e e do `revisor-critico`. Afirmo que ela
nao pode ser montada com o criterio de morte que tem hoje sem que quem a executa saiba disto,
porque o criterio promete uma discriminacao que os dados nao podem entregar.

Correcao colateral, registrada porque nao se omite: `OP-372` descreveu `T_O/|O|` como
*"constante e igual a -31024 em todos os 7 primos disponiveis"*. Os sete exemplos que ela
lista sao todos em `p = 61`, e `f(61) = -31024`. A invariancia e **entre orbitas a primo
fixo**, nao entre primos — `f` assume 20 valores distintos nos 20 primos, de `f(13) = -208` a
`f(157) = -478192`. A frase de `OP-372` le como se `T_O/|O|` nao dependesse de `p`.

## Custo estimado

Baixo, e e escrita, nao computacao. Reescrever o objetivo e o criterio de morte de `T-074`
sobre `f(p)` (uma linha de 20 numeros, ja persistida), declarando que as 7 orbitas sao a mesma
coluna. Nenhum dado novo precisa ser gerado. O que a encarece e a decisao de escopo, que e do
`diretor`: reescopar `T-074` ou cancela-la e abrir a tarefa sobre `f`.

## Critério de morte

Falha se existir orbita entre as 7 e primo entre os 20 em que `T_O != |O| . f(p)` — a
identidade e o unico apoio desta oportunidade, e uma celula divergente a derruba inteira.
Falha tambem se um ajuste concreto numa base com potencia impar de `u` couber em uma das 7 e
nao couber em outra, porque ai a proporcionalidade nao propaga como o argumento algebrico
acima afirma e o criterio de morte de `T-074` discrimina de fato.

## Busca de duplicata

Buscado: `OP-250` (`T_O = |O| . W`), `OP-258` (criterio de morte insatisfazivel por
construcao), `OP-372` (a montagem de `T-074`), e os titulos `# OP-` contendo `criterio de
morte` e `orbita`.

`OP-250` nomeia a **mesma familia algebrica** e e a mais proxima: esta acrescenta a medicao
exata nas 7 orbitas x 20 primos e a consequencia para o criterio de morte de `T-074`, que
`OP-250` nao toca. `OP-258` mede criterio de morte insatisfazivel em `T-077` — mesma classe de
defeito, tarefa e causa diferentes; ali o criterio nao podia ser satisfeito, aqui e o oposto,
ele nao pode **deixar** de ser satisfeito. `OP-372` mede a montagem de `T-074` e esta
resolvida pela persistencia; esta mede o desenho da tarefa, que a persistencia nao toca.

## Decisão

**aceita, bloqueada.** A própria oportunidade nomeia a decisão como do `diretor`: "o que a
encarece é a decisão de escopo, que é do diretor: reescopar `T-074` ou cancelá-la e abrir a
tarefa sobre `f`". Conferido em 2026-09-01: `T-074` já está `estado_operacional: falhou`
(terminal) — a decisão de reescopo já não se aplica da mesma forma, mas decidir o que isso
significa para a leitura do resultado (as 7 órbitas contam como 1 medição, não 7) e se abre
tarefa nova sobre `f(p)` continua sendo decisão de mérito/escopo de `diretor`, não conserto
mecânico de arquivo. Nada foi alterado em `T-074` nem em `OP-372` (já `encerrada`, fora deste
lote).
