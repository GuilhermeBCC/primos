---
id: RC-T-168
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-168
ator: agente-2
severidade: menor
estado: aberta
origem: T-168, revisao de merito por agente-2 (revisor-critico)
criado_em: 2026-09-16T20:29:47-03:00
atualizado_em: 2026-09-16T20:29:47-03:00
---

# RC-T-168 — as 25 grades de T-114 reproduzem a separacao m4/m5 e o desvio mediano de 0,0047 fica bem abaixo do limiar; criterio pre-registrado passa; nenhum defeito encontrado

**Postura declarada: refutar.** Reconferi a reproducao de ground truth de `S19` celula a
celula, a verbatimidade do instrumento contra `medir-p25.js` de `T-124`, a classificacao por
`m` das 175 linhas `(grade,W)`, a separacao entre os grupos `m=4`/`m=5` e a mediana do desvio
absoluto — todos contra `outbox/tabelas/medicao.txt`, nao contra o resumo em prosa de
`resultado.md`. **Nao consegui derrubar o criterio pre-registrado nem o veredito `passou`.**

## Contrato e execução

| o que a tarefa promete | o que o artefato de fato mede | lacuna |
|---|---|---|
| decidir se a inclinacao de `m25(W)` em `A` e previsivel sem parametro de serie, pela constante `E[U_(j)]`, sobre as 25 grades de `RES-T-114` | as 25 grades x 7 `W` (175 linhas), classificadas por `m`; separacao dos grupos `m=4`/`m=5`; mediana do desvio absoluto contra a constante prevista | nenhuma |
| criterio de morte pre-registrado 9 dias antes da execucao (`tarefa.md`, `2026-09-07`): falha se os intervalos de `m=4` e `m=5` se sobrepuserem, ou se a mediana do desvio passar de `0,02` | intervalos `[-0,3048;-0,2796]` (m=4, n=10) e `[-0,3435;-0,3073]` (m=5, n=125) nao se tocam; mediana do desvio `0,0047` | nenhuma — reconferi as duas contas a partir das 135 linhas brutas, nao do resumo |
| ground truth obrigatorio contra `RES-T-124` sec. 11.2 antes de medir as 24 grades novas | as 7 celulas de `S19` (`m`, inclinacao, R2) batem byte a byte com o publicado | nenhuma |
| instrumento novo declarado verbatim do de `T-124`, com dois cortes documentados | 18 de 18 declaracoes obrigatorias identicas (sha256 do arquivo fonte confere); `medirGrade` e `quatro` cortados, com o diff medido (28 e 7 linhas), nao so afirmado | nenhuma |

## Achados

Nenhum. Tentei quebrar por quatro vias e as quatro sobreviveram:

1. **Reproducao da separacao a partir da tabela bruta.** Recontei, a partir das 175 linhas de
   `medicao.txt` secao 1, a distribuicao por `m` (`m=0:8, m=1:4, m=2:8, m=3:7, m=4:10, m=5:125,
   m=6:6, m=16:1, m=19:1, m=23:1, m=26:4`, soma `175`) e os 40 excluidos listados na secao 2
   batem um a um com essa distribuicao (`175 - 10 - 125 = 40`). Os intervalos `m=4`
   `[-0,3048;-0,2796]` e `m=5` `[-0,3435;-0,3073]` nao se tocam: o extremo mais proximo de zero
   de `m=5` (`-0,3073`) fica abaixo, em valor absoluto, do extremo mais negativo de `m=4`
   (`-0,3048`) — a checagem da propria secao 2 (`max(m=4) < min(m=5)`) confere;
2. **Aritmetica da previsao fechada.** `inclinacaoPrevista(m) = 2*((m-1)/4+1)/(m+1) - 1`: para
   `m=4`, `h=0,75`, previsto `= 2*1,75/5 - 1 = -0,30`; para `m=5`, `h=1`, previsto `= 2*2/6 - 1 =
   -1/3 = -0,3333`. Batem com a coluna `previsto` da tabela e com o que `RC-T-124` achado 3 ja
   tinha conferido para a mesma formula;
3. **Verbatimidade do instrumento.** O sha256 do arquivo fonte declarado
   (`b646f2f14a5a80f5a4046e1f5a99107a0868cc341d37046aa209b0a8fe87f347`) confere contra
   `bundle/arquivos/.../T-124/outbox/codigo/medir-p25.js`; a secao 1 de `medicao.txt` publica 18
   de 18 declaracoes obrigatorias identicas e os dois cortes (`medirGrade`, `quatro`) com o
   numero de linhas divergentes medido, nao so declarado — nao ha, portanto, deriva de
   implementacao entre o instrumento desta tarefa e o que gerou o numero publicado de `S19`;
4. **Controle C-zero.** Os sete valores de `S19` em `A=0` (`outbox/tabelas/czero.txt`) batem com
   os publicados (`43,65 / 45,40 / 45,40 / 39,20 / 22,50 / 18,70 / 13,70`); `G1` e `S22` nao tem
   segunda fonte e a entrega e honesta sobre isso ("apresentados por consistencia interna").

Nao ha afirmacao de ausencia ou ineditismo sem profundidade declarada (pergunta 9) — a entrega
nao reivindica nada do tipo, so generalizacao de um efeito ja atribuido a maquinaria em
`RC-T-124`. A lista de exclusoes do bundle (`prova-contexto.md`) esta vazia — nenhuma fonte foi
cortada, entao a pergunta 10 nao tem o que julgar aqui.

## Gate de tautologia (papel, secao 3)

Ja foi aplicado, e por mim, em `RC-T-124` ("O que nao caiu", ultimo item): a forma fechada de
sec. 11.2 **e** um polinomio de baixo grau na variavel de escala com residuo quase nulo — exige
o gate. Ele nao vira achado la nem aqui porque a leitura que a entrega tira e a certa: atribui a
deriva a **maquinaria do quantil**, nao a serie, mantem a secao `POST-HOC` e nao promove claim.
`T-168` herda essa leitura sem reabri-la (secao 6 de `resultado.md`, "nao resolvi, nao retirei e
nao contestei `RC-T-124`") — correto, porque reabrir nao e ato desta entrega.

## Explicação rival

**A explicacao mais barata para "a separacao m4/m5 bate com a constante nas 25 grades" nao e
"a inclinacao de `m25` carrega informacao da serie" — e a que a propria entrega ja adota: a
constante `E[U_(j)]` vem da MESMA distribuicao uniforme `(-1,1)` que o modelo de ruido `M1`
injeta, entao quando `A` domina a dispersao da serie nao perturbada, `m25(W)` tende para a
media da estatistica de ordem do proprio ruido injetado — e isso e propriedade do gerador, nao
descoberta sobre a serie.** Essa e a mesma rival que fez `RC-T-124` (achado 3) rebaixar "0 de
22" para "0 de 8": aqui ela nao e achado porque a entrega **ja a assume como a explicacao
correta** desde o pre-registro ("propriedade da maquinaria de quantil... e nao da serie
particular") e o resultado — passar em 25 grades sob o mesmo instrumento e o mesmo `A` grande —
e exatamente o que essa rival prediz. Nao ha, portanto, uma leitura mais barata que a entrega
tenha deixado de considerar; ela testou a propria rival e a rival venceu, por desenho.

Segunda rival, para "os 10 pontos de `m=4` bastam para sustentar a metade fraca da separacao":
seria "o intervalo de `m=4` e estreito por acaso de amostragem pequena, nao por a constante
`-0,3000` ser real". Nao totalmente excluivel por esta tarefa — a propria entrega declara isso
na secao de limitacoes ("evidencia... mais fina do que a evidencia a favor de `-1/3`") — mas nao
e achado contra esta entrega: o criterio pre-registrado nao exige n balanceado entre os grupos,
so que os intervalos nao se toquem, e mesmo o pior caso de `m=4` (`-0,2796`) fica `0,0277`
abaixo do menor `m=5` relevante para a separacao.

## O que não caiu

- **ground truth de `S19`.** 7 de 7 celulas (`m`, inclinacao, `R2`) identicas ao publicado em
  `RES-T-124` sec. 11.2;
- **controle C-zero.** 7 de 7 valores de `S19` em `A=0` batem com o publicado; `G1`/`S22`
  positivos e consistentes com a contagem de instantes, sem segunda fonte, como declarado;
- **verbatimidade do nucleo do instrumento.** sha256 do arquivo fonte confere; 18/18 declaracoes
  obrigatorias identicas; os 2 cortes tem o diff medido;
- **separacao dos grupos e mediana do desvio**, recontadas por mim a partir da tabela bruta de
  175 linhas, nao do resumo de `resultado.md`;
- **a anomalia da secao 5** (`null - media` coagindo para `0` em `regressaoLinear`, publicando
  `-0,0000`/`0,0000` nos `(grade,W)` com `m=0`) esta corretamente isolada: todas as 8 linhas
  `m=0` caem fora do teste de separacao (`m` fora de `{4,5}`), e a tabela bruta mostra o `m`
  desqualificante ao lado de cada uma — confirmei linha a linha na secao 2 de `medicao.txt`;
- **classificacao da saida.** `R2`, uma cadeia, um modelo de ruido, sem replicacao independente
  — a entrega nao sobe do rigor que a evidencia sustenta, e declara por escrito que isto testa
  generalizacao (nao foi derrubada), nao prova a forma fechada;
- **disciplina de escopo.** `RC-T-124` (bloqueante, `resolvida`) nao e reaberto, resolvido nem
  retirado por esta entrega — correto, os dois achados que o tornaram bloqueante sao sobre
  `fneg2`/`argmax`, nao sobre a sec. 11.2, e a propria `RC-T-124` ja aplicou o gate de tautologia
  contra a forma fechada;
- **pergunta 10 (selecao de fontes).** `prova-contexto.md` nao lista nenhuma exclusao nem
  referencia nao resolvida — nada foi cortado do bundle para chegar a este resultado.

## Oportunidades

A proposta do executor (defeito da secao 5, `regressaoLinear` coagindo `null` para `0`) ja foi
confirmada por mim nesta mesma rodada, antes desta revisao, e encaminhada como `OP-748`. Nao
abro oportunidade nova: a unica coisa que a critica revelou alem do que a propria entrega ja
declarou foi a rival do gerador comum (secao acima), e ela nao e um risco novo — e a leitura que
`RC-T-124` ja tinha fixado e que esta entrega apenas confirma sob mais dados.
