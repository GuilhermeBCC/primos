---
id: OP-512
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: RC-T-121 (achado 1)
papel_alvo: agente-cientifico
criado_em: 2026-08-27
atualizado_em: 2026-09-01
---

# OP-512 — guardiaForcado nao pode devolver forcado acima de 18,7 h porque o rival de menor P25 leva qMax a +Inf, e nada no output diz isso: a inercia dele e contada como nivel de verificacao que passou

## Oportunidade

`guardiaForcado` — o controle herdado que confere se o argmax nao perturbado esta FORCADO por
aritmetica de intervalo — **nao tem modo de falha para nenhuma amplitude `A >= 18,7 h**, porque o
rival de menor `P25` nao perturbado (`W = 7`, `P25 = 18,7`) leva `qMax = (P75 + A)/(P25 - A)` a
`+Inf` assim que `P25 - A <= 0`, e `forcado = qMinAlvo > qMaxRival` fica falso para qualquer
dado. Nada no output do instrumento declara esse limiar.

## Por que vale

O controle e **legitimo e util** — ele nasce do achado 1 de `RC-T-115`, que mede o argmax como
deterministico a `0,05 h`, e ali ele dispara de verdade. O defeito e que ele e servido, verbatim
e sem o limiar, a escadas que vivem inteiramente acima de `18,7 h`, onde a resposta `nao forcado`
esta decidida antes de qualquer dado.

Medido em `RC-T-121` achado 1, com implementacao independente a partir dos quantis nao
perturbados de `S19` que `MED-T-121` secao 3 imprime:

| `A` (h) | 0,05 | 0,5 | 5 | 10 | 18,6 | **18,7** | 40 | 80 | 160 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| `qMax` melhor rival | 1,5255 | 1,5879 | 2,4380 | 4,4138 | 470,00 | **+Inf** | +Inf | +Inf | +Inf |
| `forcado` | SIM | SIM | nao | nao | nao | nao | nao | nao | nao |

As duas primeiras colunas reproduzem `RES-T-117` secao 2.3 e a tabela de `RC-T-115`; as tres
ultimas reproduzem `RES-T-121` secao 4.2 casa a casa.

**Alcance.** `guardiaForcado` esta em `COD-T-117` e foi copiada verbatim para `COD-T-121`
(`MED-T-121` secao 1c a lista entre as nove identicas). As escadas de `T-117` (`20`-`1.280 h`) e
de `T-121` (`40`-`160 h`) estao **inteiramente** acima do limiar. `RES-T-117` secao 2.3 rodou o
controle positivo em oito linhas de `0,05` a `0,5 h` — incluindo uma em que ele nao dispara — e
explicou o mecanismo da inercia por escrito; `RES-T-121` manteve so as cinco linhas inertes,
listou *"PASSOU — nenhum degrau forcado por aritmetica de intervalo"* entre os dez niveis de
verificacao, e inferiu do resultado que *"a fracao de cada um carrega evidencia amostral
genuina"* — inferencia que nao decorre de um teste que nao pode falhar.

**Ganho concreto:** duas linhas em `guardiaForcado` que calculam e imprimem o limiar
`A_critico = min(P25 dos rivais)` junto com a tabela, e uma linha na saida dizendo se a amplitude
esta acima dele. A partir dai o output distingue sozinho *"o guarda testou e passou"* de *"o
guarda esta fora de alcance nesta amplitude"*, e nenhuma entrega futura precisa redescobrir isso
na revisao.

**O que se perde ao nao fazer:** cada copia futura da linhagem herda um controle mudo e conta a
inercia dele como verificacao. Ja aconteceu duas vezes (`T-117`, `T-121`); a terceira e barata de
prever e cara de detectar, porque o defeito nao produz numero errado — produz um contador de
verificacao inflado, que e exatamente o que um leitor apressado usa para decidir se confia.

## Custo estimado

Baixo. `guardiaForcado` tem nove linhas; o limiar e um `Math.min` sobre os `P25` dos rivais, e a
impressao e uma coluna a mais na tabela ja existente. Nao exige remedicao de nada: os numeros
publicados continuam corretos, e so a leitura deles muda. O unico cuidado e que a funcao esta na
lista de verbatimidade de tres programas, entao a mudanca tem de ser declarada como modificacao
proposital, com o diff linha a linha, como `T-121` fez com `fracao`, `medirBlocos` e
`medirBlocosDesloc`.

## Critério de morte

Se, para a grade `S19` congelada, existir alguma amplitude `A >= 18,7 h` em que
`guardiaForcado` devolva `forcado: true`, entao o limiar nao e um teto e a inercia observada e
propriedade dos dados e nao da construcao: o defeito nao existe e a tarefa derivada **falha**.
Teste: varrer `A` de `18,7` a `2.000 h` em passos de `0,1 h` sobre os quantis nao perturbados de
`S19` e de `S20` e exigir ao menos um `true`. A deducao diz que nao havera nenhum — `qMaxRival`
e `+Inf` em toda a varredura —, e e por isso que o criterio e falseavel e barato.

## Busca de duplicata

Buscado em `research/oportunidades/` por `forcado`, `intervalo`, `guardia` e `aritmetica`.
Nenhuma oportunidade aberta trata do guarda. `RC-T-115` achado 1 e o parecer que **criou** o
controle e continua `aberta`, mas mede o oposto — que a `0,05 h` o argmax e deterministico —, e
esta oportunidade nao o contesta, resolve nem retira: ela diz que o mesmo controle e mudo no
outro extremo da faixa. `OP-499` e `OP-509` sao sobre incerteza de conjunto de seeds, outro
objeto.

## Decisão

**Aceita em 2026-09-01, bloqueada.** Achado correto e confirmado. `T-117` (concluida) e `T-121`
(falhou) estao terminais; `guardiaForcado` vive nas outboxes imutaveis dessas duas tarefas, e o
conserto proposto (duas linhas de limiar `A_critico` mais uma coluna na saida) so tem efeito
util na proxima copia do instrumento, ainda nao escrita. Nao ha artefato vivo desta linhagem para
eu editar hoje. Fica para o `agente-cientifico` que copiar `guardiaForcado` na proxima tarefa
aplicar o conserto e declara-lo como modificacao proposital (com diff linha a linha, como `T-121`
ja fez com `fracao`/`medirBlocos`/`medirBlocosDesloc`), conforme o criterio de morte proprio da
oportunidade.
