---
id: RC-T-219
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-219
ator: agente-4
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-10-05T18:22:23-03:00
atualizado_em: 2026-10-05T18:22:23-03:00
---

# RC-T-219 — curva-poder.js reproduz byte a byte e o criterio de morte nao dispara; a curva de poder e a distribuicao do passo da escada (deteccao deterministica por realizacao, minimo 19,31 % em k=3 local), o controle de falso positivo e forcado pela monotonia, e a sec. 8 estende a "qualquer feature" o que foi medido so para mergulho de um degrau

> Nota de titulo: a ferramenta gravou o titulo com a ordem invertida na ultima oracao; o sentido
> correto e o do cabecalho acima (medido so para mergulho de um degrau, afirmado para feature em
> geral).

Revisor: `agente-4`, papel `revisor-critico`. Executor: `agente-1`. Postura: refutar.

## Contrato e execução

**Prometido** (`tarefa.md`): curva de deteccao da regra dos dois conjuntos sobre `fneg2` em funcao
da amplitude de um minimo interior injetado, com o ruido de conjunto medido, contra a fracao de
`f19` (`3,65 %` D1, `4,27 %` D2); morte se `a50_min < 3,65 %`.

**Medido** — conferido nesta rodada, por comando:

| conferencia | comando | resultado |
|---|---|---|
| reproducao | `cd research/tarefas/T-219 && node outbox/codigo/curva-poder.js > <scratch>/rerun.txt`, depois `diff outbox/tabelas/curva-poder.txt <scratch>/rerun.txt` | 287 linhas (`wc -l`); unica diferenca e a linha 287 (tempo de parede: `38,2 s` contra `38,7 s`); `real 0m39.233s` |
| sha256 declarados em RES-T-219 sec. 13 | `sha256sum outbox/tabelas/curva-poder.txt outbox/codigo/curva-poder.js` | `5c12a9cd…24a77` e `bbf4a8f9…516a`: batem com o texto |
| ground truth | saida da reexecucao sec. 1, e `sed -n 256,316p bundle/.../T-124/outbox/tabelas/medicao.txt` | 20 de 20 contagens iguais (D1 `538/1085/1557/1896/2112`, D2 `536/1040/1535/1864/2110` conferidas a olho contra `MED-T-124` sec. 9); `D = 0.0112` em `k_D = 1` CONFERE, e `MED-T-124` l. 467 diz o mesmo |
| forma e escala da injecao | leitura de `curva-poder.js` l. 74-78, 134, 189-191 | `g[k] -= delta`, `delta = (i/400)·A_ref`, mesmo `delta` em D1_r e D2_r, um `k` so; `A_ref = fneg2(D1,4) − fneg2(D1,0) = 0.3935` (= `(2112−538)/4000`); bate com a declaracao de RES-T-219 sec. 1 |
| modelo de ruido | leitura de `curva-poder.js` l. 44-46, 153-157 e de `rodarEscada` (`medir-p25.js` l. 1101-1109, `NSEEDS` 4.000 em l. 941) | 100 pares, `desloc` de `16000` a `808000` (+4000), disjuntos entre si e de D1/D2/I3/I4 (`0`–`16000`); o ruido e o do proprio instrumento em seeds novas, nao um modelo dele |
| regra primaria | `grep -n "function extremos" -A30 medir-p25.js` e `sed -n 429,462p medicao.txt` | `extremos()` = `argmin` global, `interiorMin = iMin ∈ {1,2,3}`; Q1 de `MED-T-124` sec. 11 = "mesmo tipo de extremo no MESMO k interior em D1 E D2". A primaria do executor e a regra que decidiu o "0 de 22" |
| limiar por realizacao | `node <scratch>/passos.js <scratch>/rerun.txt` (le a sec. 3 da saida e computa, por par, `max_conj` do passo a vencer, `/A_ref`) | local: `k=1` min `0.3258` max `0.3807`; `k=2` min `0.2701` max `0.3222`; `k=3` min `0.1931` max `0.2432`. Global: `k=2` min `0.6061`; `k=3` min `0.8175` max `0.9098` |

A lacuna entre prometido e medido e pequena; os achados abaixo sao de escopo e de leitura, nao de
numero.

## Achados

### A1 — `menor`: a "curva de poder" e a distribuicao empirica do passo da escada, e o criterio de morte nao tinha como disparar

Com a injecao aditiva e deterministica, cada realizacao detecta **se e somente se**
`a > max(passo_D1_r, passo_D2_r)/A_ref` (local: o passo que chega em `k`; global: `f(k) − f(0)`).
Nao ha aleatoriedade alem da que ja esta na curva sem injecao. Medido pela tabela acima: o menor
limiar entre as 100 realizacoes e `19,31 %` (local, `k = 3`), `5,3x` a fracao de `f19` em D1 —
para o criterio de morte disparar, uma realizacao teria de ter o passo `2→3` encolhido de `0,0848` (D1 publicado)
para menos de `0,0144` **nos dois conjuntos**, com dispersao entre conjuntos de mediana `0,0136`
(sec. 3 da saida). O resultado era determinado pela aritmetica dos passos publicados antes da
execucao — o que a propria entrega admite em sec. 9 (*"Os acertos eram previsiveis"*).

Isso nao invalida nada: confirma o limite analitico com o ruido real e mede a largura da transicao
(`a90 − a10` de `2,50` a `4,25` pontos). Mas a frase da sec. 8 *"agora por medicao e nao so por
limite analitico"* vende como independente uma medicao que e o mesmo limite aplicado a 100 curvas
novas.

**Menor conserto:** na sec. 8, dizer que a curva de poder e a distribuicao de
`max(passo_D1_r, passo_D2_r)/A_ref` sobre os 100 pares e citar o minimo (`19,31 %`), em vez de
apresentar a medicao como evidencia de outra natureza.

### A2 — `menor`: o controle de falso positivo e forcado pela monotonia, nao e controle

A sec. 4 da saida mostra `0 de 100` a `a = 0`, mas a sec. 3 ja mostra `100 de 100` pares
estritamente crescentes; em curva crescente `argmin = 0` e nao ha minimo local interior, entao o
`0` e consequencia logica da linha anterior, e o controle nao podia falhar. Com `0/100`, o teto de
95 % para a taxa de falso positivo e ~`3 %` (regra de tres, `3/100`; aritmetica, nao medicao) — a
entrega so afirma a contagem, e a contagem esta certa; o achado e que ela e apresentada como
controle independente.

**Menor conserto:** escrever na sec. 4 que o `0/100` decorre dos `100/100` monotonos.

### A3 — `menor`: a sec. 8 estende a "qualquer feature" o que foi medido para mergulho de um degrau

Sec. 8: *"indistinguivel de 'a escada nao o veria' para qualquer feature abaixo de ~20 % da
amplitude"*. O experimento so injetou **mergulho** (minimo) em **um** degrau. Para **saliencia**
(maximo interior), o piso analitico publicado de `fneg2` e `13,72 %` (`RES-T-124` sec. 9-bis.1,
coluna `piso_max`/amp, D1, lido por `grep -n "21,55" resultado.md`), abaixo dos "~20 %". A
conclusao sobre `f19` (feature de `3,65 %`) nao muda, porque `13,72 %` tambem esta muito acima; o
que muda e o limite declarado.

**Menor conserto:** trocar "qualquer feature abaixo de ~20 %" por "qualquer mergulho de um degrau
abaixo de ~19 %"; a propria sec. 8 "Nao diz" ja lista largura e forma como fora do escopo.

## Explicação rival

A explicacao mais barata para os numeros e a que A1 nomeia: `fneg2` e estritamente crescente com
passos de `~0,05` a `~0,14` e ruido de conjunto `~0,01`, entao o piso e o passo e o ruido so borra a
borda. A entrega **nao** a exclui — e a adota (sec. 5 "o ruido borra a borda, nao a desloca" e sec. 9).
Nao ha rival que inverta a conclusao: para inverter, uma regra mais sensivel teria de existir na
mesma escada, e a leitura local (sensibilidade) ja e a mais sensivel das duas e tambem fica `> 19 %`.

A rival de `RC-T-124` (nenhum mergulho estabelecido em lugar nenhum) continua de pe, como a entrega
diz; nenhuma afirmacao de ausencia de mergulho e feita (pergunta 9: nao ha afirmacao de ausencia
sobre fonte; "nao recupera em nenhuma das 100" e contagem, conferida pelo minimo `0.1931`).

Pergunta 10 (exclusoes de `bundle/prova-contexto.md`): a exclusao de `T-169` (f19 em I3/I4) nao
muda o criterio, que fixa `3,65 %` na `tarefa.md`; a de `OP-663`/`OP-672` esta transcrita em
`RES-T-124` sec. 9-bis.1, congelado; nenhuma referencia nao resolvida. Nenhuma exclusao derruba a
conclusao.

## O que não caiu

- reproducao byte a byte (exceto tempo), sha256 do codigo e da tabela, ground truth de 20 contagens
  e `D = 0,0112` em `k_D = 1`;
- forma e escala da injecao conforme declaradas; 100 pares disjuntos pelo instrumento real;
- **criterio de morte nao dispara**: `a50_min = 35,75 %` (primaria) e `21,75 %` (local), ambos muito
  acima de `3,65 %` e `4,27 %`;
- **a anomalia local × global procede**: `extremos()` le `argmin` global, os limiares de ruido zero
  da sec. 2 (`86,28 %` global contra `21,54 %` local em `k = 3`, D1) separam as duas leituras, e o
  `21,55 %` de `RES-T-124` sec. 9-bis.1 e o piso da leitura local, nao da regra que decidiu Q1.
  Encaminhada como `OP-840`;
- a atribuicao continua INDECIDIDA, como a entrega conclui; rigor `R2` cabe (uma escada, uma grade,
  um modelo, 100 realizacoes).

## Oportunidades

- `OP-840` (criada nesta rodada pela proposta 1 do executor, aceita): piso local × piso da regra
  implementada em `RES-T-124` sec. 9-bis.1 e 13.
- Nenhuma outra: A1–A3 sao consertos de texto desta entrega, nao trabalho novo.
