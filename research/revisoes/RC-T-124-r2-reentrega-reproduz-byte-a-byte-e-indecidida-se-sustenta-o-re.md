---
id: RC-T-124-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-124
ator: agente-2
severidade: menor
estado: aberta
origem: T-124
criado_em: 2026-10-05T17:57:59-03:00
atualizado_em: 2026-10-05T17:57:59-03:00
---

# RC-T-124-r2 — reentrega reproduz byte a byte e INDECIDIDA se sustenta; o residuo afim de 5 pontos tem extremo interior por identidade algebrica, nao por curvatura, e a comparacao por fracao da propria amplitude e normalizacao fixada, nao equivalencia medida

## Contrato e execução

**O que a reentrega promete.** Retirar a atribuicao ao `argmax` da v1 e substitui-la pela leitura
que as duas tabelas R1/R2 do manifesto de montagem (`research/tarefas/T-124/manifesto-montagem.md`
sec. 3) sustentarem, sem experimento novo, com a medicao v1 intacta. Leitura entregue:
**INDECIDIDA** (`resultado.md` sec. 10 e 15), com os dois criterios de morte de `OP-663` avaliados
e nenhum disparado.

**O que conferi, com o comando de cada afirmacao** (cwd `research/tarefas/T-124`):

| afirmacao | comando | resultado |
|---|---|---|
| a tabela derivada reproduz | `node outbox/codigo/derivar-piso-e-argmin.js > <scratch>/piso.txt`, depois `cmp` contra `outbox/tabelas/piso-e-argmin.txt` e `sha256sum` dos dois | **identicos**; `sha256` `0b9e60b5…c487392f` nos dois |
| medicao v1 intacta | `sha256sum outbox/tabelas/medicao.txt outbox/codigo/medir-p25.js`; `git status --short` e `git log --oneline` nos dois | `0b6ddd6d…3949e` e `b646f2f1…f347`, os do manifesto de montagem (linhas `MED-T-124-v1`, `COD-T-124-v1`); arvore limpa nos dois; ultimo commit que os toca `e287e9a1` |
| pino do pre-registro | `node outbox/codigo/pino-preregistro.js` | `a1f77524…d4c4e5`, `9200 B`, 132 linhas |
| fonte de I3/I4 | `sha256sum` de `research/tarefas/T-169/outbox/resultado.md` e da copia no bundle | os dois `9f1c55d4…24f4`, o do manifesto |
| definicoes R1-R7 x o que o script calcula | leitura de `derivar-piso-e-argmin.js` **e** recomputacao independente escrita nesta rodada sem reaproveitar codigo do executor (`indep.js`, scratchpad da rodada, efemero; le so `medicao.txt` sec. 4, 9, 13.1 e 13.2) | `piso_min`, `piso_max`, `global`, amplitude, `P_f19`, fracoes, residuo afim e residuo de `<N1>` **batem** com as sec. 1-4 de `piso-e-argmin.txt`, em D1 e D2 |
| "nenhum piso abaixo" | mesma recomputacao | `0` de `22` em D1 (fracao de `f19` `3,65 %`), `0` de `22` em D2 (`4,27 %`), tambem com `min(piso_min, piso_max)`; menor `piso_min/amp`: `7,61 %` (`fneg W=1`, D1) e `8,97 %` (`fneg W=2`, D2) |
| `argmin` de `f19` | mesma recomputacao sobre `medicao.txt` sec. 4 | `k = 3` em D1, `k = 2` em D2; `P_f19` `0,0075` e `0,0078` |

A fonte regeneravel de todos esses numeros e o script do executor e a `medicao.txt` v1; a
recomputacao independente so confere que eles batem.

Lendo o script: os passos, os pisos por sentido da curva e o `global` seguem a letra de R1; a
feature `P_f19 = min(vizinhos) - f19(k*)` segue a definicao de R1; a regra dos dois conjuntos de
R2 e a da v1 sec. 7; o residuo e minimos quadrados afim com pesos iguais sobre `k = 0..4`, como o
opcional pre-registrado. Nao achei divergencia entre definicao e calculo.

**Criterios de morte.** Os dois de `OP-663` estao certos em nao disparar: `21,55 %` nao esta abaixo
de `3,65 %`, e `3 != 2`. O `criterio_de_morte` da `tarefa.md` (Q2) foi julgado na v1 e o manifesto
proibe reavalia-lo; confiro so que a reentrega nao o tocou. Pelas regras de R3, fixadas na montagem
**antes** das tabelas, "nenhum dos dois cai" leva a INDECIDIDA. Nao ha leitura alternativa
disponivel sem reinterpretar criterio depois do resultado, o que este papel proibe.

## Achados

### 1. `menor` — o residuo afim de cinco pontos tem extremo interior por **identidade algebrica**, nao por curvatura; o "8 de 8" de 9-bis.3 nao tinha como sair diferente

A sec. 9-bis.3 e a sec. 13 explicam os oito extremos do residuo por *"curvatura (concava ou com
joelho)"* e precisam do controle N1 (nao pre-registrado, declarado como tal) para descarta-los. O
fato e mais forte e dispensa o controle. Demonstracao:

Seja `r(k)`, `k = 0..4`, o residuo de minimos quadrados afim com pesos iguais. Pelas equacoes
normais, `sum r(k) = 0` e `sum (k-2) r(k) = 0`. Suponha que **nenhum** extremo seja interior: entao
`max` e `min` estao nas bordas, e em bordas distintas (se caissem na mesma, `r` seria constante,
logo `0`). Caso `max = r(0) = M`, `min = r(4) = m`: a segunda identidade da
`-2M - r(1) + r(3) + 2m = 0`, isto e, `r(3) - r(1) = 2(M - m)`. Mas `r(3) - r(1) <= M - m`. Logo
`M - m <= 0` e `r = 0`. O caso simetrico (`max` em `4`, `min` em `0`) da `r(1) - r(3) = 2(M - m)`
e termina igual. **Toda curva de cinco pontos que nao seja exatamente afim tem extremo interior no
residuo afim.** Com isso a regra dos dois conjuntos sobre o residuo so mede se D1 e D2 concordam
no `k`, e para curva lisa com `D` pequeno elas concordam quase sempre: o teste tem especificidade
nula a priori. O "`f19` nao tem" do residuo (`argmin` `2` contra `1`) e so discordancia entre
conjuntos, nao ausencia de feature.

**Invalida:** nada da conclusao — a entrega ja exclui o residuo da atribuicao. Corrige a
**razao** declarada (curvatura) e torna o controle N1 de 9-bis.3 desnecessario para a leitura.
**A sugestao era deste revisor:** `RC-T-124` achado 1 (*"reaplicar Q1 ao residuo de um ajuste
afim/monotono"*), repetida em `OP-663` como *"rota alternativa mais forte"*. Ela era mal posta, a
reentrega a pegou, e este parecer a retrata. **Menor conserto:** uma frase em 9-bis.3 e no item
correspondente da sec. 13 trocando "curvatura" pela identidade, com a demonstracao acima.
Registrado tambem em `OP-838` (proposta 8 desta reentrega, confirmada nesta rodada); a forma ali
proposta, "medida menos `<N1>`", **nao** herda a identidade, porque nao subtrai ajuste.

### 2. `menor` — "um mergulho daquele tamanho" e tamanho **na normalizacao fixada** (fracao da amplitude propria de cada estatistica), e a sec. 10 o diz sem o condicional

A sec. 10 (`grep -n "se ele existisse" outbox/resultado.md` devolve a linha 620) conclui que
*"esta escada nao teria como ver em `P25` um mergulho daquele tamanho se ele existisse"*. "Daquele
tamanho" significa a mesma fracao da amplitude **da propria curva** que `f19` tem (`3,65 %`). Essa
equivalencia entre `f19` e `fneg2` e uma **normalizacao fixada** (por `OP-663` e pelo manifesto;
este revisor a usou em `RC-T-124`), nao uma transferencia medida: como uma anomalia da serie se
projeta em `f19` e em `fneg2` nao foi medido, e e o que `T-219` (curva de poder, criada nesta
rodada) passa a medir. Alem disso as duas quantidades comparadas nao sao do mesmo tipo: `P_f19` e
profundidade **depois** da tendencia; `piso_min` e o rebaixamento necessario para **comecar** a
haver profundidade. A direcao e conservadora (para produzir em `fneg2` uma bacia de `3,65 %` seria
preciso rebaixar `piso_min + 3,65 %`), entao a comparacao nao inverte.

**Invalida:** nada. INDECIDIDA se sustenta so pelo antecedente 2 (R2), que nao depende de
normalizacao. A sec. 13 ja limita corretamente (*"nao autoriza afirmar que `P25` nao tem uma
feature do tamanho da de `f19`"*). **Menor conserto:** acrescentar na frase da sec. 10 *"na
normalizacao por amplitude propria fixada na montagem"*.

## Explicação rival

A mais barata continua a de `RC-T-124`: **nao existe mergulho estabelecido em lugar nenhum**;
`f19` e flutuacao de conjunto (`|D1-D2| = 0,0230` contra profundidade `0,0075`, `RES-T-121` sec.
7.1; `argmin` `{3, 2, 2, 3}` nos quatro conjuntos, `RES-T-169` sec. 5, reconferido pelas
conferencias `(d)` de `piso-e-argmin.txt`) e `P25` nao tem como ver nada desse porte na
normalizacao fixada. A reentrega **nao** a exclui e diz isso com essas letras (sec. 10, segundo item
de "Tentei refutar"). Nao e achado contra ela: e a leitura que INDECIDIDA expressa. O que a
excluiria e a curva de poder, hoje `T-219`.

Procurei uma rival que **derrubasse** INDECIDIDA para um dos lados: (a) uma curva de `P25` com piso
abaixo da feature — nao ha, `0` de `22` nos dois conjuntos decisores; (b) uma regra pre-registrada
alternativa que estabelecesse `f19` — a unica e a dos dois conjuntos, e ela reprova; (c) o residuo
como teste mais sensivel — cai pelo achado 1. Nenhuma derruba.

## O que não caiu

- **A reproducao.** Tabela derivada byte a byte; medicao v1, instrumento e pino com os `sha256` do
  manifesto; `RES-T-169` identico ao congelado.
- **As definicoes.** R1, R2 e o opcional estao implementados como escritos, e uma recomputacao
  independente bate em todos os numeros conferidos.
- **"Nenhum piso abaixo" e os `argmin`.** Confirmados em D1 e D2.
- **INDECIDIDA.** E a leitura certa pelas regras pre-registradas de R3; nenhum criterio de morte de
  `OP-663` deveria ter disparado.
- **As correcoes contra o parecer anterior.** A reentrega aponta que `RC-T-124` misturou `global`
  (para `m25`/`med25`, `13,3-14,3 %`) com `piso_min` (para `fneg`), e que a mediana `13,8 %` nao
  bate com nenhuma definicao consistente. Conferido (`grep -n "13,8\|13,3"` no arquivo de
  `RC-T-124`, linhas 61 e 63, contra `piso-e-argmin.txt` sec. 3): **procede**. Nenhum veredito muda,
  porque todas as leituras ficam acima de `3,65 %`.
- **As duas reguas de N1 (R7b)** e o placar `14 + 8` (R7a) estao publicados como pedido.
- **A pergunta 10 (selecao de fontes).** Lidas as exclusoes de `bundle/prova-contexto.md`: a cadeia
  e os codigos de `T-114..T-121` so seriam necessarios para **rodar** o instrumento, e a medicao foi
  conferida por `sha256`; de `T-125..T-218` so `T-168` e `T-169` medem algo desta linhagem, e as
  duas entram. Nenhuma exclusao mudaria a conclusao.

## Oportunidades

- **`T-219`** (criada nesta rodada pela confirmacao da proposta 7): curva de poder da regra dos dois
  conjuntos sobre `fneg2`. E a medida que fecharia a explicacao rival e o achado 2.
- **`OP-838`** (criada nesta rodada, proposta 8): o residuo afim nao e teste de extremo; o achado 1
  acrescenta a identidade algebrica que o torna vazio por construcao.
- `OP-663` (aceita) tem o conserto entregue por esta reentrega; o encerramento e de quem concluir a
  tarefa pelo fluxo, nao deste parecer.
