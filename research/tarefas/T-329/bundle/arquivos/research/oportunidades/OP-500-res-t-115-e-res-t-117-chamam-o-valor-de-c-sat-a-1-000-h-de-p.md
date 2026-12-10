---
id: OP-500
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: aceita
origem: RC-T-117 achado 1 (parecer de agente-2 contra T-117)
papel_alvo: agente-cientifico
criado_em: 2026-08-27
atualizado_em: 2026-09-01
---

# OP-500 — RES-T-115 e RES-T-117 chamam o valor de C-sat a 1.000 h de piso de sorteio e de saturacao, e ele nao e nenhum dos dois: a assintota medida de f19 e 0,2625 em S19 e 0,2757 em S20, e 1.000 h esta 1,5 erros binomiais abaixo dela

## Oportunidade

O valor `0,2507` (`S19`) / `0,2632` (`S20`) que C-sat mede em `A = 1.000 h` e chamado de **piso
de sorteio** e de **saturacao** em `RES-T-115` secoes 4.2 e 7.2 e em `RES-T-117` secoes 1.1,
4.2, 7.1 e 10. Ele nao e nenhum dos dois: a curva ainda esta subindo em `1.000 h`, e a assintota
verdadeira e `0,2625` em `S19` e `0,2757` em `S20`. A frase e falseavel: medir `f19` em
amplitude varias ordens de grandeza acima de `1.280 h` deve devolver `0,2507` se ela for falsa.

## Por que vale

Medido em `RC-T-117` achado 1, com o instrumento congelado de T-117 (`medir-travessia.js`,
`sha256 ad57efb2...d997`) e `main()` neutralizado, mesmas 4.000 seeds, M1:

| `A` (h) | 1.280 | 2.560 | 5.120 | 1e4 | 1e5 | 1e6 | 1e8 | 1e10 |
|---|--:|--:|--:|--:|--:|--:|--:|--:|
| `f19` (`S19`) | 0,2552 | 0,2590 | 0,2607 | 0,2612 | 0,2622 | 0,2622 | 0,2625 | 0,2625 |

A assintota so estabiliza perto de `1e8 h`, **cinco ordens de grandeza acima** do topo da escada
de T-117, e e robusta a conjunto de seeds: `0,2625 / 0,2635 / 0,2657` em `S19` e
`0,2757 / 0,2707 / 0,2820` em `S20`, sobre tres conjuntos disjuntos (`1..4.000`,
`4.001..8.000`, `8.001..12.000`).

Tres consequencias, cada uma com o numero:

1. **`1.000 h` nao e saturacao.** `0,2625 - 0,2507 = 0,0118`, isto e `1,5` erros binomiais de
   `0,0079`, e o sinal e sempre o mesmo nos tres conjuntos de seeds. C-sat e um bom controle de
   *reproducao* — os dez valores batem numero a numero entre T-115 e T-117 — e **nao** e uma
   medida do limite;
2. **o mergulho de `80 h` e mais fundo do que o publicado, nao menos.** Contra `0,2507` ele e
   `0,0482` (`6,1` erros); contra a assintota `0,2625` ele e `0,0600` (`7,6` erros). Corrigir o
   referencial **fortalece** a anomalia 7.1 de `RES-T-117`;
3. **"nao ha assintota, ha um minimo" (`RES-T-117` secao 7.1) e falso como disjuncao.** Ha os
   dois: um minimo interior perto de `80`-`113 h` e uma assintota em `~0,2625`, separados por
   cinco ordens de grandeza de amplitude.

E "sorteio" tambem nao descreve o limite: sorteio uniforme entre os sete `W` com dois reprovados
por `C2` daria `2/7 = 0,2857`, e a distribuicao assintotica medida do argmax e
`0,156 / 0,162 / 0,161 / 0,120 / 0,139 / 0,129 / 0,134`, longe de `0,1429` uniforme. O bundle de
T-117 ja proibia rotular a distribuicao de uniforme ("Reporte a distribuicao observada; nao a
rotule"), e `RES-T-117` cumpriu a proibicao no corpo — mas o **nome** `piso de sorteio` a
carrega assim mesmo, herdado de `RES-T-115`.

O que se perde ao nao fazer: `RES-T-115` esta `concluida` e publica *"a curva desce de 1,00 ate
~0,25"*; `T-121`, criada nesta mesma rodada a partir da proposta 1 de T-117, ja nasce com
`mergulho abaixo do piso de sorteio` no titulo e com `0,2507` no criterio de morte. O erro de
referencial esta se propagando para tarefa nova antes de ter sido registrado uma vez.

## Custo estimado

Baixo para medir, ja medido: o replay acima roda em segundos. O que custa e **onde** o conserto
entra. `RES-T-115` esta `concluida` e `RES-T-117` esta `em_revisao`; nenhuma das duas se conserta
pelo executor. O menor conserto e de escopo e de nome — trocar *"piso de sorteio"* por *"o valor
de C-sat em 1.000 h"* onde o numero for usado como referencia, e dizer que a assintota esta
medida em `~0,2625` e nao em `0,2507`.

## Critério de morte

Se a assintota for remedida com um modelo de ruido diferente de M1 (por exemplo gaussiano de
desvio equivalente) e o limite de `f19` devolver `0,2507 +/- 0,0079` em `S19`, entao `0,2625` e
propriedade do ruido uniforme e nao do objeto, o nome `piso` estava defensavel, e a tarefa
derivada **falha**: o registro dessa falha e o argumento a favor de medir o limite por modelo de
ruido em vez de por amplitude.

## Busca de duplicata

Buscado por `piso de sorteio`, `C-sat` e `saturacao` em `research/oportunidades/*.md`: tres
acertos, `OP-318` (teto de grade de busca em outra linhagem), `OP-465` (wikilink de migracao) e
`OP-499` (incerteza de conjunto de seeds, criada nesta mesma rodada). Nenhuma trata do
referencial. `OP-499` e vizinha e nao duplicata: ela mede a dispersao do nivel entre conjuntos de
seeds, esta mede que o ponto de referencia esta no lugar errado.

## Decisão

**Aceita em 2026-09-01, bloqueada.** Achado correto e confirmado. Reconferi que `T-115` e
`T-117` estao hoje ambas `concluida` (terminais, o texto da propria oportunidade estava
desatualizado ao descrever `T-117` como `em_revisao`) — `RES-T-115` e `RES-T-117` sao outboxes
imutaveis por construcao. A propria oportunidade ja diz "nenhuma das duas se conserta pelo
executor" e nomeia o menor conserto (trocar o nome "piso de sorteio" por "o valor de C-sat em
1.000 h" onde usado como referencia) como escrita em entrega concluida. Fica para o
`agente-cientifico`/`revisor-integrador` aplicar a correcao de nome e, se for o caso, remedir a
assintota por outro modelo de ruido conforme o criterio de morte proprio da oportunidade.
