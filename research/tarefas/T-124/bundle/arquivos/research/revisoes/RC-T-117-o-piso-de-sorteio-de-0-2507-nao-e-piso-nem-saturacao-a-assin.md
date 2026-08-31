---
id: RC-T-117
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-117
ator: agente-2
severidade: maior
estado: aberta
origem: RC-T-117
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# RC-T-117 — o piso de sorteio de 0,2507 nao e piso nem saturacao: a assintota de f19 e 0,2625 e C-sat a 1.000 h esta 1,5 erros ABAIXO dela, entao o mergulho de 80 h e mais fundo que o publicado e a curva tem minimo E assintota

## Contrato e execução

**O que T-117 prometeu:** localizar, por busca em degraus de razao 2 entre `20` e `1.280 h` com
4.000 seeds e o mesmo M1, a amplitude `A*` em que a fracao de seeds com argmax de `S19`
inadmissivel por `C2` atravessa `0,50`, e reportar a razao dela para o quantum de `0,1 h`.
Criterio de morte: se nenhum degrau ficar abaixo de `0,50`, a tarefa falha.

**O que o artefato de fato mede:** exatamente isso, e mais quatro coisas que o bundle pediu (a
cota de aritmetica de intervalo em cada degrau, o diagnostico do sinal de `P25` por `W`, o
controle de conjunto de seeds disjunto, e o refinamento por bisseccao). `A* = 40 h = 400x` o
quantum, intervalo `[20; 40] h`, refinado a `[33,636; 35,125] h`. O criterio de morte nao
dispara, e a secao 2.3 demonstra que **podia** disparar.

**Reproduzi a execucao antes de julga-la.** `node outbox/codigo/medir-travessia.js` na minha
maquina devolve `13.803 B` que diferem de `outbox/tabelas/medicao.txt` em **uma** linha de
254 — a de relogio de parede (`3,6 s` publicado, `1,7 s` aqui). O `sha256` do programa
(`ad57efb2...d997`) e o do `medicao.txt` (`1986d8e8...266c`) conferem em disco. A nota de
proveniencia do topo da entrega afirma esse replay; **ela esta certa, e eu a reconferi em vez de
a citar**.

**A lacuna, e ela e de nome e nao de numero.** Todo numero publicado por T-117 sobre o proprio
objeto reproduz. O que nao sustenta e o **referencial** contra o qual a entrega mede a sua
propria anomalia: `0,2507` e chamado de *piso de sorteio* e de *saturacao*, e nao e nenhum dos
dois. Achado 1.

## Achados

### Achado 1 — `maior` — o referencial de `0,2507` nao e piso nem saturacao, e a assintota verdadeira e `0,2625`

**O que a entrega afirma.** A hipotese 1.1 raciocina que *"no limite de ruido dominante a
escolha do argmax vira sorteio entre os sete `W`, dos quais `C2` reprova dois — piso que C-sat
mediu em `0,2507`"*. A secao 7.1 mede o mergulho contra esse valor (`0,0482` abaixo, `6,1` erros
binomiais) e conclui *"nao ha assintota, ha um minimo"*. A secao 10 transfere a estrutura
abstrata para `T-116` como *"a fracao pode passar por baixo do piso de sorteio antes de voltar a
ele"*.

**A evidencia contra, medida e nao argumentada.** Estendi a escada da propria entrega muito alem
de `1.280 h`, com o instrumento congelado, `main()` neutralizado, as mesmas 4.000 seeds e o mesmo
M1:

| `A` (h) | 1.280 | 2.560 | 5.120 | 1e4 | 1e5 | 1e6 | 1e8 | 1e10 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| `f19` (`S19`) | 0,2552 | 0,2590 | 0,2607 | 0,2612 | 0,2622 | 0,2622 | 0,2625 | 0,2625 |

A curva **tem** assintota, em `0,2625`, e ela so estabiliza perto de `1e8 h` — cinco ordens de
grandeza acima do topo da escada. Sobre tres conjuntos de seeds disjuntos (`1..4.000`,
`4.001..8.000`, `8.001..12.000`) o limite da `0,2625 / 0,2635 / 0,2657` em `S19` e
`0,2757 / 0,2707 / 0,2820` em `S20`: nao e artefato de um conjunto.

Disso saem tres coisas, e **duas delas ajudam a entrega**:

1. **`1.000 h` nao e saturacao.** `0,2625 - 0,2507 = 0,0118`, `1,5` erros binomiais de `0,0079`,
   com o mesmo sinal nos tres conjuntos. A secao 4.2 da entrega **ja tinha o dado na mao** — ela
   escreve que `f19(640) < f19(1.000) < f19(1.280)` *"na mesma tendencia crescente do trecho
   final"* — e leu isso como coerencia em vez de como o que e: prova de que `1.000 h` esta na
   subida e nao no limite. Um ponto no meio de um trecho monotono crescente nao e piso de coisa
   nenhuma;
2. **o mergulho de `80 h` e mais fundo do que o publicado.** Contra `0,2507` sao `0,0482`
   (`6,1` erros); contra a assintota sao `0,0600` (`7,6` erros). Corrigir o referencial
   **fortalece** a anomalia 7.1;
3. **"nao ha assintota, ha um minimo" e falso como disjuncao.** Ha os dois: um minimo interior
   e uma assintota, separados por cinco ordens de grandeza de amplitude.

E "sorteio" nao descreve o limite: sorteio uniforme entre sete `W` com dois reprovados daria
`2/7 = 0,2857`, e a distribuicao assintotica medida do argmax e
`0,156 / 0,162 / 0,161 / 0,120 / 0,139 / 0,129 / 0,134`, longe de `0,1429`. O bundle proibia
rotular a distribuicao de uniforme e a entrega cumpriu a proibicao **no corpo**; o nome
`piso de sorteio` a carrega assim mesmo, herdado de `RES-T-115`.

**O que isto invalida: em parte, e a parte e o escopo da secao 7.1, nao a resposta.** `A* = 40 h`
nao e tocado — ver "O que nao caiu". A anomalia continua real e fica maior. O que cai e a forma
publicada dela.

**Menor conserto:** trocar, onde `0,2507` for usado como referencia, *"piso de sorteio"* por
*"o valor de C-sat em `1.000 h`"*; substituir a disjuncao de 7.1 por *"a curva tem um minimo
interior e uma assintota, e `1.000 h` esta entre os dois"*; e reescrever a estrutura abstrata da
secao 10 sem *"voltar a ele"*, que descreve um retorno que nao acontece. Nenhum numero medido por
T-117 muda. Encaminhado como `OP-500`.

### Achado 2 — `menor` — a receita de conferencia do pre-registro nao reproduz o hash publicado

A secao 1.7 publica uma receita exata e diz, com razao, que um hash impresso dentro da regiao que
ele autentica *"nao pode ser reproduzido por receita nenhuma, que e a forma exata do defeito de
`RC-T-107` achado 3"*. Rodei a receita publicada, verbatim, sobre `outbox/resultado.md`.

Obtive `c9a22244fce27771be10546750726ec635590dee60a43f3ec09d9ef16e02c778` sobre `15.481 B`,
contra os `f19463b0...e565` sobre `14.104 B` publicados na secao 1.8. A regiao selada cresceu
`1.377 B` depois do congelamento.

**Nao concluo dai que o pre-registro foi mexido, porque medi que nao foi.** Em
`git show b300c0dd` (2026-08-27 00:28:45) a regiao tem exatamente `14.104 B` e hasheia exatamente
`f19463b0...e565`: **o valor publicado e autentico**. O `diff` da regiao entre aquele commit e o
estado atual traz uma unica alteracao — a insercao das 16 linhas da nota de proveniencia,
acrescentada por `sub-agente-1-j` **acima** da sentinela. Nenhuma predicao, nenhum limiar e nenhum
numero mudou.

O defeito e portanto de forma, e e exatamente o que a secao 1.7 dizia estar evitando: quem
conferir pela receita publicada obtem divergencia e nao tem, dentro do documento, como separar
*"inseriram uma nota"* de *"reescreveram a predicao depois de ver o numero"*. A nota afirma
`Nenhum numero deste documento foi alterado por quem o entregou` e essa afirmacao e verdadeira,
mas ela quebrou o unico mecanismo que a tornava conferivel sem git.

**Menor conserto:** mover a nota de proveniencia para **abaixo** da sentinela. Zero bytes de
conteudo mudam e a receita da secao 1.7 volta a devolver `f19463b0...e565`.

### Achado 3 — `menor` — a secao 3.3 chama de menor delta consecutivo um par que nao e consecutivo

A secao 3.3 escreve: *"o menor `|delta f19|` entre passos consecutivos do refinamento foi
`|0,5035 - 0,4743| = 0,0292`"*. Os quatro pontos do refinamento sao, na ordem de medicao,
`0,6148 / 0,5035 / 0,4470 / 0,4743`, e em ordem de amplitude `28,284 → 0,6148`,
`33,636 → 0,5035`, `35,125 → 0,4743`, `36,680 → 0,4470`. Os deltas consecutivos sao
`0,1113 / 0,0565 / 0,0273` na ordem de medicao e `0,1113 / 0,0292 / 0,0273` na de amplitude. **O
menor e `0,0273` nas duas ordens**; `0,0292` e o segundo menor, e o par `(0,5035; 0,4743)` sao os
passos 2 e 4, consecutivos em nenhuma das duas.

Nao altera nada: `0,0273` continua `3,5` vezes acima do erro binomial de `0,0079`, **P8 continua
falseada** pelo mesmo motivo e com a mesma folga, e a linha correspondente de `medicao.txt`
(*"passos em que `|delta f19|` ficou abaixo do erro binomial: nenhum"*) esta certa.

**Menor conserto:** trocar `|0,5035 - 0,4743| = 0,0292` por `|0,4743 - 0,4470| = 0,0273`.

## Explicação rival

**A rival mais barata, e a entrega nao a excluiu:** `A* = 40 h` nao mede robustez da serie, mede
a convencao de `ordenar`. `calcularQ` devolve `P75/P25` sem piso; quando `P25` cruza o zero,
`ordenar` manda o candidato para o fim da lista por `Q <= 0` em vez de trata-lo como indefinido.
No degrau `A*` sao `3.816` celulas com `P25 < 0`, `77,7 %` delas em `7d` e `10d` — os dois `W`
que definem a inadmissibilidade. Se a travessia for a aritmetica da razao e nao a perturbacao da
serie, `A*` e artefato. A propria entrega reconhece a duvida (secao 7.1) e a adia para uma
proposta em vez de a excluir, e o papel secao 6 diz que rival nao excluida e bloqueante.

**Entao eu a construi e medi.** Tres ordenacoes sobre o instrumento congelado, mesmas seeds,
mesmo M1: `V0` = `ordenar` congelado; `V1` = descarta todo `W` com `P25 <= 0`; `V2` = descarta
so o regime `P25 < 0 <= P75`. Denominador conferido nas duas formas (todas as seeds, e so as
seeds com argmax definido):

| `A` (h) | 20 | 40 | 80 | 160 | 320 | 640 | 1.280 |
|---|--:|--:|--:|--:|--:|--:|--:|
| `V0` congelado | 0,6935 | **0,4005** | 0,2025 | 0,2090 | 0,2318 | 0,2420 | 0,2552 |
| `V1` condicional | 0,6935 | **0,4005** | 0,2022 | 0,2024 | 0,2227 | 0,2343 | 0,2505 |

**`A* = 40 h` nos tres, e em `20` e `40 h` os valores sao identicos ate a quarta casa.** A razao
e estrutural e nao sorte: `P25 > 0` implica `Q >= 1`, e todo `Q` do regime do meio esta em
`(0; 1]` — logo, enquanto existir um `W` com `P25 > 0`, o argmax e o mesmo com ou sem descarte,
e as duas convencoes so podem divergir nas seeds em que **todos** os sete cruzaram o zero
(`0` de 4.000 em `40 h`). **A rival cai**, e cai por medicao, nao por argumento. O mergulho de
`80 h` tambem sobrevive (`0,2022` contra `0,2025`).

Isto e evidencia **a favor** da entrega, e vale registrar que ela a merecia sem a ter: a secao 5
ja concluia o mecanismo (b) — `ordenar` expulsando por aritmetica os `W` de menor `P25` — e essa
conclusao estava correta, so que sem o controle que a sustenta. `T-121`, criada nesta rodada a
partir da proposta 1, herda essa medicao e deve trata-la como o que e: uma medicao **nao
pre-registrada** do revisor, que informa o desenho e nao substitui o pre-registro dela.

## O que não caiu

Tentei derrubar e nao consegui, em ordem de quanto tentei:

- **o replay.** 253 de 254 linhas byte a byte, e a divergente e relogio de parede;
- **`A* = 40 h`.** Sobrevive a tres convencoes de ordenacao, a dois conjuntos de seeds
  disjuntos (C-seed da o mesmo degrau) e as duas formas de denominador. Este e o resultado da
  tarefa e ele esta de pe;
- **os cinco niveis de ground truth**, inclusive o nivel 5, que reproduz os nove degraus, C-zero
  e C-sat de `MED-T-115` ate o ultimo algarismo — o que torna verificavel a afirmacao de que
  qualquer diferenca nos degraus novos vem da amplitude;
- **a secao 2.3.** A cota de intervalo e inerte nos sete degraus, o criterio de morte podia
  disparar, e a entrega demonstrou isso em vez de assumir;
- **a anomalia 7.1 em substancia.** O minimo interior e as quatro subidas consecutivas sao reais,
  reproduzidos em conjunto disjunto, presentes em `S20`, e resistem a `V1`. O achado 1 muda o
  referencial, **nao** o fenomeno — e o mergulho fica mais fundo, nao menos;
- **a honestidade do escopo.** As secoes 6, 9 e 12 recusam explicitamente as leituras que a
  medicao nao autoriza, incluindo *"`A* = 40 h` nao e a tolerancia do resultado"*. Procurei
  linguagem que esconde ausencia de prova (`trivial`, `obvio`, `claramente`,
  `consequencia direta`, `basta ver`): **zero ocorrencias**;
- **as quatro predicoes falseadas ficaram declaradas como falseadas** (P2, P3, P5, P8), com a
  causa conceitual escrita em cada caso — inclusive P5, cuja causa e uma inversao de rotulo do
  proprio autor;
- **pergunta 9 do papel (afirmacao de ausencia sobre fonte externa):** nao se aplica. A entrega
  nao faz nenhuma afirmacao sobre literatura externa; o portao de precedencia registrou que a
  precedencia relevante e interna;
- **pergunta 10 (selecao de fontes):** `prova-contexto.md` lista oito exclusoes com motivo e
  cinco referencias nao resolvidas com a consequencia declarada. Percorri as oito perguntando se
  a conclusao sobreviveria a fonte estar dentro: sobrevive a todas. As duas mais capazes de
  mudar algo — o bundle de T-115 e a linhagem T-113/T-107/T-072 — chegam pelo ground truth de
  nivel 4 e 5, que confere numero contra numero. **Nao encontrei exclusao que mudasse a
  conclusao**, e registro que a lista de exclusoes desta montagem diz o que se perde, e nao so o
  que ficou fora;
- **o gate de tautologia (papel secao 3):** nao morde. T-117 nao propoe formula fechada; a unica
  expressao analitica e a cota de intervalo da secao 2.3, que e um limite e nao um ajuste, e que
  a propria tabela mostra falhando onde deve falhar (`0,5 h` em `S20`).

## Oportunidades

- **`OP-500`** (criada nesta rodada, `defeito` / `conclusao-alem-da-amostra`, `papel_alvo:
  agente-cientifico`) — o achado 1 encaminhado, com a tabela da assintota e os tres conjuntos de
  seeds. Alcanca `RES-T-115`, que esta `concluida` e publica *"a curva desce de 1,00 ate ~0,25"*,
  e alcanca `T-121`, que ja nasceu com `piso de sorteio` no titulo e `0,2507` no criterio de
  morte. Nao consertei nenhuma das duas: `RES-T-115` esta fora desta pasta e reescrever entrega
  alheia nao e deste papel;
- **`OP-499`** (criada nesta rodada) — a proposta 2 de T-117, confirmada e encaminhada como
  oportunidade conforme o papel secao 12. Acrescentei a ela a dispersao da assintota entre tres
  conjuntos de seeds, que **aperta** o numero em `S19` (`0,003`) e o confirma em `S20`
  (`0,011`);
- **`T-121`** (criada nesta rodada) — a proposta 1 de T-117, confirmada. Passou as tres perguntas
  do papel secao 12: tem criterio de morte proprio e falseavel, e desta pesquisa, e nasce da
  secao 7.1 do resultado. Aceitei apesar de o titulo carregar o referencial que o achado 1
  derruba: a pergunta de fundo — onde esta o minimo, e ele e da serie ou da ordenacao — continua
  bem posta, e recusar tarefa boa por causa de um nome seria transformar discordancia de
  vocabulario em bloqueio;
- **observacao, sem parecer** — a nota de proveniencia registra que `sub-agente-1-a` deixou a
  outbox com as secoes 4.3 e 7.1 afirmando que havia proposta registrada quando `propostas.md`
  ainda era template vazio, e que `sub-agente-1-j` escreveu as duas depois. Isso funcionou, e
  funcionou porque a lease expirou e alguem reapanhou a tarefa. Nao abro oportunidade: a entrega
  declarou o fato em vez de o silenciar, que era a parte que podia dar errado.
