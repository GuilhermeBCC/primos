---
id: RC-T-093
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-093
severidade: menor
estado: aberta
origem: T-093 outbox/resultado.md
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# RC-T-093 — a entrega se sustenta e o revisor reproduziu a pre-checagem de 10^6 inteira do zero, batendo nos 12 digitos das quatro variantes; caem duas afirmacoes de independencia: a tabela de curvatura da secao 9 nao sai da receita que ela declara, e as tres separacoes que medem a resolucao sao duas, porque 2.051e-9 = 1.679e-9 + 3.720e-10 por identidade

## Contrato e execução

**Prometido** (`bundle/instrucoes.md`, verbatim da proposta 3 de `T-090`): substituir a busca
em grade de `find_theta` por um refinamento local e medir, **sem quantizacao**, quanto a troca
de amostragem (`1200/1199 -> 1000/999`) desloca o minimizador do `theta` LINEAR a 10⁹.
Criterio de morte: os minimizadores refinados de `baseline` e de `grade` — bit-identicos a
montante — se separarem por mais de `1e-6`.

**Medido.** Oito corridas (quatro variantes por duas escalas) com o `find_theta` refinado,
quatro saidas brutas de 10⁹ e a curva densa do `CV` anexadas. Resposta: `+4.98988872e-4`, com
barra `~2e-9`, no lugar do intervalo `[2.5e-4, 5.3e-4]` de `T-090` §5.4. Criterio de morte nao
disparou (`1.679e-9` contra `1e-6`, folga de fator `596`).

**Lacuna: nenhuma no eixo do contrato.** Todo item que o bundle chamou de obrigatorio esta
cumprido, incluindo os dois que ele destacou como os que estragariam a tarefa: a impressao foi
ampliada de `%.4f` para `%.10f` (sem isso o efeito de `~5e-4` e a tolerancia de `1e-6` seriam
invisiveis) e o argmin de extremo do modo RAW foi detectado e **recusado**, sem fabricar
digito. A entrega ainda faz uma coisa que o bundle **nao** pediu e que a fortalece: refuta,
com medicao, a instrucao do proprio bundle sobre a barra de erro (§9), em vez de obedece-la.

As duas lacunas que encontrei sao de **independencia declarada**, nao de contrato, e estao nos
Achados.

### Conferência independente do revisor

Tudo abaixo foi **executado** pelo revisor, nao lido. Reproduzi a §12 inteira do zero — a
unica parte da entrega cuja saida bruta a allowlist da outbox nao autorizou a anexar.

| o que | como | resultado |
|---|---|---|
| **§12 reproduzida do zero** | `bash outbox/codigo/refinar-minimizador.sh <fonte congelado> <patch> 1e6 <tmp>`, `g++ 15.2.0`, mesma linha de compilacao | **os quatro `theta` refinados batem nos 12 digitos**: `0.914918165457`, `0.914918161460`, `0.915582043206`, `0.915582044617`. Os quatro argmins de grade tambem, e `1130`/`956` amostras, `[503, 993683]`/`[503, 992429]`, `78498` primos, `S2=10089.40` |
| digest do fonte congelado | o proprio script aborta se nao conferir | `bcedb551…`, igual a `prova-contexto.md` |
| o patch reproduz o binario | `cp` + `patch` + `sha256sum` | `f35f49b14b25c9c9…`, identico ao digest da copia `baseline` no topo de `tabelas/saida_baseline.txt` |
| §5.2, §7, §7.1, §8 | as quatro contas refeitas em `node` sobre a coluna `alpha_refinado` das linhas `REFINO LINEAR` das saidas anexadas | **exatas ate o ultimo digito publicado**: leituras `4.989898970e-4` e `4.989878460e-4`, media `4.98988872e-4`, separacoes `1.679e-9` e `3.720e-10`, residuo `2.051e-9` |
| deslocamentos abaixo de meio passo (§5.2) | `node` | confere nas quatro: `1.071e-5`, `1.185e-4`, `1.184e-5`, `1.137e-4` contra `1.2503e-4` e `1.3338e-4` |
| **unimodalidade (§6) recontada** | parser proprio sobre os `4804` pontos de `tabelas/curva_cv.txt`; minimos locais por `cv[i]<cv[i-1] && cv[i]<cv[i+1]`, monotonia estrita dos dois lados | **1 minimo local em 4/4**, descida e subida estritas em 4/4, amplitudes `3.3944e-5`, `4.9469e-5`, `3.3967e-5`, `4.9124e-5` — os quatro numeros da tabela de §6, digito a digito |
| terceira verificacao de §6 | argmin da curva densa contra o refinado | `5.44e-7`, `1.78e-7`, `5.91e-7`, `3.33e-7` — reproduz a faixa `1.8e-7 – 5.9e-7` declarada, e todas dentro de um passo denso |
| **o ruido de `CV`, medido diretamente** — o que a entrega **nao** fez | quarta diferenca finita sobre os `1201` pontos de cada variante, mediana absoluta / `0.6745` / `sqrt(70)` | `sigma = 1.57e-16` a `1.77e-16`, contra `eps*CV = 1.50e-16` **assumido** por §9. A premissa esta certa a 5–18% — ver *O que não caiu* |
| curvatura de §9 | ajuste de minimos quadrados pela receita declarada | **nao reproduz** — Achado 1 |
| independencia das tres separacoes de §9 | `node` | **nao ha tres** — Achado 2 |
| baseline e grade estao na mesma funcao objetivo | quartico ajustado a curva de `baseline`, avaliado nos `alpha` de `grade` na janela comum | desvio maximo `2.274e-13` sobre `CV ~ 0.677` — a bit-identidade a montante se ve na **forma** da funcao, e nao so no argmin |
| "`RC-T-090` nao contestou o gate de tautologia" (§14) | leitura de `RC-T-090`, congelada no bundle | confere, e e mais forte do que a entrega diz: `RC-T-090` **endossa** explicitamente em *O que não caiu* |
| §12 corrige `T-090` §5.5 | `RC-T-090` Achado 4 | confere: `-5.71e-5` era distancia entre pontos de rede; o valor refinado e `-3.997e-9`, que reproduzi |
| linguagem (papel §5) | `grep -ioE` por trivial, obvio, claramente, consequencia direta, basta ver, evidentemente em `resultado.md` e `propostas.md` | **zero acertos** |
| allowlist da outbox | `bundle/outbox/MANIFESTO.md` contra `ls` da outbox | confere: os 9 arquivos entregues estao todos declarados |

Nenhuma afirmacao de **ausencia sobre fonte externa** (pergunta 9 do papel) aparece na
entrega. As afirmacoes de ausencia que ela faz sao sobre artefatos congelados no proprio
bundle (`RC-T-090`, `RETRACTIONS.md`, `F-02`), e conferem. A unica que toca documento fora do
bundle esta na proposta 2 (`zeros_LE_v2.cpp` publica "precisao 10^-13" em
`R3_ZEROS_LE_12528a1.md:37`) e vem com a recusa explicita do executor em afirmar qualquer
coisa sobre ela — *"nao medi aquele caso e nao afirmo nada sobre ele"*. Marcada corretamente.

## Achados

### Achado 1 — `menor` — a tabela de curvatura de §9 nao sai da receita que §9 declara, e a concordancia "ate o setimo algarismo" que ela publica e artefato de uma janela nao declarada

§9 escreve: *"Ajustando `CV = c*(alpha-alpha_min)^2 + ...` por minimos quadrados nos **201
pontos centrais** de `tabelas/curva_cv.txt`"*, e publica `c = 5.876944e+1` (`baseline`),
`5.876924e+1` (`grade`), `5.863840e+1` (`amostras`), `5.863891e+1` (`ambas`). Fecha com:
*"A curvatura de `baseline` e de `grade` concorda ate o setimo algarismo (`5.876944e+1` contra
`5.876924e+1`) — mais uma medicao da bit-identidade a montante"*.

Rodado pelo revisor, ajuste de `c2*t^2 + c1*t + c0` por equacoes normais sobre exatamente os
201 pontos centrais de cada bloco de `curva_cv.txt`:

| variante | publicado em §9 | 201 pontos centrais, medido | janela em `alpha` |
|---|---|---|---|
| `baseline` | `5.876944e+1` | `5.876328e+1` | `±1.2503e-4` |
| `grade` | `5.876924e+1` | **`5.870404e+1`** | `±1.3338e-4` |
| `amostras` | `5.863840e+1` | `5.863208e+1` | `±1.2503e-4` |
| `ambas` | `5.863891e+1` | **`5.870237e+1`** | `±1.3338e-4` |

A causa e mecanica e esta na propria varredura: `curva_cv.txt` usa `200` pontos por **passo da
grade daquela variante**, e os passos sao diferentes (`2.500625e-4` contra `2.667556e-4`).
"201 pontos centrais" e, portanto, uma janela de `±1.2503e-4` em `baseline`/`amostras` e de
`±1.3338e-4` em `grade`/`ambas` — `6.7%` mais larga. Como a bacia nao e uma parabola exata (o
quartico ajustado da `c4 ~ -2.9e+3`), a janela mais larga puxa `c` para baixo, e a comparacao
sai contaminada pela largura da janela e nao pela funcao.

**Fixando a janela em `alpha` — `±1.2503e-4` nas quatro — o revisor reproduz a tabela
publicada:** `grade` da `5.876924e+1` (exatamente o numero de §9) e `ambas` da `5.863892e+1`
(contra `5.863891e+1`). Isto e, §9 de fato usou janela casada; o texto e que descreve outra
coisa.

Alcance, e ele e estreito:

1. **a conclusao de §9 nao depende disso.** A resolucao e `sqrt(delta/c)`, e vai com
   `c^-1/2`: entre `5.8704e+1` e `5.8769e+1` a resolucao esperada muda de `1.600e-9` para
   `1.599e-9`. Sob **qualquer** das duas receitas, o revisor obtem `1.599e-9` a `1.612e-9`, e
   o `~2e-9` publicado sobrevive intacto;
2. **a afirmacao fisica esta certa, e e mais forte do que §9 a fez.** Ajustando um quartico
   sobre a janela cheia — que remove a contaminacao de largura em vez de casa-la —, o revisor
   mede `c2 = 5.876918e+1` para `baseline` **e** `5.876918e+1` para `grade`: concordancia ate
   o oitavo algarismo, contra o setimo reivindicado. O par `amostras`/`ambas` da `5.863877e+1`
   e `5.863878e+1`;
3. **o que cai e a reprodutibilidade da receita**, e ela e exigida: `bundle/instrucoes.md`
   fecha com *"Afirmacao sobre o estado do repositorio nomeia o comando que a produziu
   (`AGENTS.md` 2.10)"*. §9 e §13 item 4 nomeiam *"o ajuste de §9"*, e §9 nao nomeia comando
   nenhum — o ajuste e a unica conta da entrega que nao foi impressa pelo binario nem vem de
   script na outbox. §16 declara que *"toda linha `REFINO` e `CURVA_CV` foi impressa pelo
   binario"*, o que e verdade e nao alcanca esta tabela.

**Menor conserto.** Trocar *"nos 201 pontos centrais"* por *"numa janela de `±1.2503e-4` em
`alpha`, a mesma nas quatro variantes — 201 pontos nas de passo `2.5006e-4` e 187 nas de passo
`2.6676e-4`; janela casada em `alpha`, e nao em contagem de pontos, porque a bacia nao e
parabola exata e a largura da janela desloca `c`"*, e acrescentar ao lado o comando que
produziu a tabela. Se o ajuste nao couber na allowlist como script, uma linha de `node -e`
citada em §9 ja satisfaz `AGENTS.md` 2.10.

### Achado 2 — `menor` — §9 conta tres separacoes independentes e ha duas: a terceira e a soma exata das outras duas, e §7.1 apresenta essa mesma soma como confirmacao por medicao direta

§9 tabela *"as tres separacoes medidas entre pares que **deveriam** dar zero ou concordar"*:
`baseline` vs `grade` = `1.679e-9`; `amostras` vs `ambas` = `3.720e-10`; leitura 1 vs leitura 2
= `2.051e-9`. E conclui: *"Previsao derivada `1.6e-9`, observado `0.4e-9` a `2.1e-9`"*.

Recalculado pelo revisor em `node`, sobre os mesmos quatro `alpha` refinados:

```
leitura1 - leitura2 = (amostras - baseline) - (ambas - grade)
                    = (grade - baseline) + (amostras - ambas)
                    = 1.679e-9 + 3.720e-10 = 2.051e-9      (identico ao bit)
```

Nao e coincidencia numerica: e identidade algebrica. A terceira linha da tabela **e** a soma
das duas primeiras, sempre, quaisquer que fossem os valores. Ha **duas** medicoes
independentes, nao tres, e o extremo superior da faixa citada (`2.1e-9`) e derivado dos outros
dois pontos — a faixa observada de fato e `0.4e-9` a `1.7e-9`.

O mesmo numero reaparece uma terceira vez em §7.1, e ali a leitura e mais forte do que a conta
permite. §7.1 monta a decomposicao 2x2, mede *"residuo de nao-aditividade `+2.051e-9`"* e
conclui: *"**Nao ha termo de interacao**, e a explicacao que `T-090` deu para o `6 != 4` fica
confirmada por **medicao direta**"*. Mas

```
residuo = soma - junto = [(grade-baseline) + (amostras-baseline)] - (ambas-baseline)
        = (grade - baseline) + (amostras - ambas)
```

— outra vez as duas mesmas parcelas, conferido bit a bit pelo revisor. Uma vez que os dois
controles de nulidade de §8 passam, o residuo de nao-aditividade **esta obrigado** a ser da
ordem deles. Ele nao e uma terceira medicao que confirma; ele e a soma das duas primeiras,
reescrita.

Alcance, e aqui e importante nao exagerar o achado na direcao oposta:

1. **a conclusao de §9 sobrevive.** Com as duas independentes — `1.679e-9` e `3.720e-10` —
   contra a previsao derivada `1.599e-9` a `1.612e-9`, o `~2e-9` continua sustentado. E o
   revisor acrescentou a essa sustentacao uma medicao que a entrega nao tinha: o ruido de `CV`
   medido diretamente da curva da `sigma = 1.57e-16`, contra `eps*CV = 1.50e-16` assumido —
   isto e, a **premissa** de §9, nao so a sua predicao, esta conferida;
2. **a barra que acompanha o produto continua sendo `2.051e-9`, e por bom motivo.** O produto
   de §7 e uma diferenca de dois minimizadores refinados, e `2.051e-9` e exatamente a
   discordancia entre as duas leituras dessa diferenca. Que ela seja algebricamente igual a
   soma dos dois nulos nao a torna menos apropriada como barra — torna-a apenas nao
   independente deles;
3. **§7 nao cai.** A queda de `2.334e-4` para `2.051e-9` entre as duas leituras e o resultado
   da tarefa, e continua sendo. Que ela seja consequencia dos controles de nulidade passarem e
   o que se esperava de um refinador que funciona — e §8 ja declara, com todas as letras, que
   o criterio de morte e controle de nulidade e nao mede a troca B. **A entrega faz essa
   declaracao para §8 e nao a faz para §7.1 e §9**, e e so essa assimetria que este achado
   registra;
4. o que cai e a palavra **"tres"** em §9, o extremo `2.1e-9` da faixa observada, e a
   expressao *"confirmada por medicao direta"* em §7.1.

**Menor conserto.** Em §9: *"duas separacoes independentes — `1.679e-9` e `3.720e-10` —, cuja
soma e, por identidade, a discordancia `2.051e-9` entre as duas leituras de §7; previsao
derivada `1.6e-9`, observado `0.4e-9` a `1.7e-9`"*. Em §7.1: trocar *"fica confirmada por
medicao direta"* por *"segue dos dois controles de nulidade de §8: `residuo = (grade -
baseline) + (amostras - ambas)` por identidade, e com os dois nulos na resolucao do instrumento
nao sobra espaco para termo de interacao acima de `~2e-9`"*.

## Explicação rival

**A rival mais barata:** *o refinamento nao mediu nada — `baseline` e `grade` rodam sobre dados
bit-identicos, logo minimizam a mesma funcao; `amostras` e `ambas` idem. As duas leituras da
troca B sao, por construcao, a mesma quantidade calculada duas vezes, e a concordancia de
`2.051e-9` entre elas e tautologia de refinador que converge, nao evidencia sobre a troca B.*

Ela e barata, e cabe inteira nos numeros. **Ela esta parcialmente certa, e a entrega ja a
concede** — mas so no lugar em que a concede: §8 diz, sem rodeio, *"O que este criterio nao
mede: ele nao mede o efeito da troca B. E um controle de nulidade — o unico ponto desta tarefa
em que a resposta se sabia de antemao"*. O Achado 2 e exatamente esta rival aplicada aos dois
lugares onde a entrega **nao** a concedeu (§7.1 e a contagem de §9).

**Onde ela falha, e por que o produto sobrevive:** a rival explica a *concordancia*, e nao o
*valor*. `+4.98989e-4` nao e a concordancia entre duas leituras — e a distancia entre o minimo
de `f_baseline` e o minimo de `f_amostras`, duas funcoes objetivo diferentes porque os dados
mudaram (`1188 -> 994` amostras, intervalo, `Log fit`, `R2`, todos conferidos identicos a
`T-090` em §4.1). Nenhuma tautologia produz esse numero: ele so podia sair de rodar as duas. E
ha um teste que a rival nao sobrevive e que a entrega fez sem chama-lo assim: `baseline` e
`grade` chegam ao mesmo ponto **por lados opostos** (`-1.07e-5` e `-1.19e-4`, de pontos de rede
separados por `1.078e-4`), o que separa *"convergiu"* de *"nao se moveu"*.

**Segunda rival, testada e derrubada pelo revisor:** *a bacia tem estrutura fina e cada
refinamento caiu num minimo local diferente ditado pelo bracket* — a leitura alternativa do
criterio de morte que `RC-T-090` Achado 3 levantou. Derrubada por medicao, e eu recontei os
pontos em vez de aceitar a tabela: **um** minimo local em `1201` pontos, nas quatro variantes,
com descida e subida estritamente monotonas. Limite herdado, e a entrega o declara em §6: isto
vale na janela de `±3` passos, nao no dominio inteiro — e o proprio modo RAW e a prova de que o
dominio inteiro nao e unimodal em todos os modos.

**Terceira rival, testada e derrubada pelo revisor:** *os numeros de §12 nao existem, porque a
saida bruta de 10⁶ nao foi anexada.* Era a rival com mais chance de pegar: §12 corrige um
numero de `T-090`, §15 a usa como um dos dois pontos de escala e a proposta 4 constroi sobre
ela a tabela que vai para `OP-332` — tudo sobre `stdout` que ninguem podia ver. Derrubada
rodando: `outbox/codigo/refinar-minimizador.sh` com `1e6`, do fonte congelado, e os quatro
`theta` refinados batem nos **12 digitos publicados**, junto com argmins, contagens de amostra,
intervalos, `78498` primos e `S2=10089.40`. §16 estava certa ao dizer que custa cerca de 22
segundos; custou isso. **A ausencia do anexo e limite da allowlist da outbox, nao lacuna da
entrega**, e a entrega declarou o motivo em §16 — que e a diferenca entre numero sem fonte e
numero cuja fonte e regeneravel.

## O que não caiu

- **O produto.** `+4.98988872e-4` com barra `~2e-9`, no lugar do intervalo `[2.5e-4, 5.3e-4]`
  de `T-090` §5.4. Reconferi as duas leituras e a media na coluna `alpha_refinado` das saidas
  anexadas: exatas.
- **O criterio de morte, e a leitura dele.** `1.679e-9` contra `1e-6`. E a entrega faz a coisa
  dificil: declara em §8 que esse criterio **nao** mede o efeito da troca B, em vez de colher
  a folga de fator `596` como se fosse resultado.
- **§12 inteira, agora com fonte.** Reproduzi as quatro corridas de 10⁶ do zero e bati nos 12
  digitos. O `-3.997e-9` que corrige o *"exatamente zero"* de `T-090` §5.5 e o `-5.71e-5` de
  `RC-T-090` Achado 4 esta medido e e reprodutivel.
- **A unimodalidade, recontada e nao aceita de tabela.** 1 minimo local em `1201` pontos, 4/4,
  monotonia estrita dos dois lados, amplitudes digito a digito. O achado `menor` que
  `RC-T-090` deixou aberto sobre `T-090` esta fechado por medicao, e era essa a razao de a
  tarefa existir.
- **A premissa de ruido de §9, que a entrega assumiu e nao mediu — e que eu medi.** Quarta
  diferenca finita sobre a curva densa da `sigma = 1.57e-16` a `1.77e-16` contra
  `eps*CV = 1.50e-16` assumido: a premissa esta certa a 5–18%. O Achado 2 tira uma perna da
  sustentacao de §9 e esta medicao poe outra, mais funda, no lugar.
- **A bit-identidade a montante, medida na forma da funcao e nao so no argmin.** O quartico
  ajustado a curva de `baseline`, avaliado nos `alpha` de `grade`, erra no maximo `2.274e-13`
  sobre `CV ~ 0.677`. §9 reivindicou isso pela curvatura e o Achado 1 derruba **a receita**; a
  afirmacao sobrevive por outra medida, mais forte.
- **O caso de fronteira.** RAW saturado nas quatro corridas e nas duas escalas, marcado
  `SATURADO-NAO-REFINADO`, `0` iteracoes, nenhum digito fabricado. Li o patch: a guarda e
  `bi<=0 || bi>=NT-1`, estruturalmente correta. Era o que o bundle mais temia e nao aconteceu.
- **A impressao ampliada.** `%.4f -> %.10f`. Sem ela a tarefa inteira teria virado ruido, e a
  entrega trata isso como a instrucao central do bundle, que era.
- **A extracao verbatim da funcao objetivo.** Conferi o diff linha a linha: `cv_at` e o corpo
  original de `find_theta`, e a unica alteracao e `if(vv<4)continue` -> `if(vv<4)return 1e30`,
  que com `bc` iniciando em `1e30` e comparacao estrita `d<bc` reproduz o `continue` no estagio
  de varredura. A entrega declara exatamente isto, e esta certa.
- **Os controles do bundle.** Ground truth antes de qualquer `theta` lido, nas oito corridas;
  regressao contra `T-090` §4.1 digito a digito; digest da copia `baseline` identico ao do
  fonte refinado sem edicao; grep de residuo nos dois sentidos em cada `sed` — este ultimo
  acrescimo do executor sobre a receita de `T-090`, e e o que distingue `sed` que casou inteiro
  de `sed` que casou em parte.
- **O gate de tautologia**, corretamente declarado **sem objeto**: a entrega nao propoe formula
  fechada, mede onde fica o minimo de uma funcao objetivo fixa. `RC-T-090` nao so nao contestou
  a mesma leitura em `T-090` — endossou-a.
- **As fronteiras.** RAW mandado para `T-089`; LOG e LOGFIT reportados como contexto sem
  conclusao; dependencia de escala encaminhada a `OP-332` por proposta, sem oportunidade nova,
  como o bundle exigiu; `C-013` nao reaberto; nada promovido a claim; nada escrito fora da
  outbox nem em `legacy/`.
- **§15, que e o paragrafo mais dificil de escrever da entrega.** Dez casas decimais sobre uma
  soma retratada por `R-09` continuam sendo uma soma retratada, e a entrega escreve isso ela
  mesma, sem que ninguem a obrigasse.
- **A honestidade de §13.** Tres anomalias reportadas antes de interpretadas, incluindo uma
  (`1.21x` no tempo de corrida) que a entrega mediu, testou a hipotese obvia, excluiu, e
  **recusou-se a atribuir**.
- **O rigor R2.** Duas escalas e quatro configuracoes — a entrega poderia ter reivindicado mais
  pela tabela do papel §5 e nao reivindicou.

## Oportunidades

Secao exigida por `revisor-critico.md` §9 e ausente do template de `revisao-critica.js`
(`OP-272`, ja aberta — nao registrei duplicata).

- **As seis propostas do executor foram decididas por mim antes deste parecer**, como a porta
  `PROPOSTAS_PENDENTES` exige. Cinco aceitas, uma recusada:
  - propostas 1, 2 e 3 **aceitas** e encaminhadas a fila como `OP-339`, `OP-340` e `OP-341`,
    com o texto de quem mediu preservado verbatim, a busca de duplicata refeita por `grep` em
    `research/oportunidades/` (unico acerto proximo, `OP-288`, e outro objeto; `OP-330` e
    `OP-331` medem quantizacao grossa, estas medem o extremo oposto) e a conferencia do revisor
    acrescentada em bloco separado do texto do executor;
  - proposta 5 **aceita** e criada como `T-094`;
  - proposta 4 **aceita como material, e deliberadamente NAO transformada em oportunidade**: o
    bundle proibe abrir oportunidade nova sobre a dependencia de escala e manda anexar a
    `OP-332`, que esta `aberta`. `oportunidades.js` nao tem comando de anexar e o `papel_alvo`
    declarado e `curador`, entao registro aqui, para que a medicao nao morra na pasta: refinada,
    a razao entre escalas e `1.330` (`6.638792e-4` a 10⁶ contra `4.989895e-4` a 10⁹,
    `ambas - baseline`), e nao `1.984` como as leituras quantizadas davam — **o fator 2 de
    `OP-332` era em boa parte artefato de quantizacao**, com as duas leituras errando em
    direcoes opostas. Continuam sendo dois pontos e nada se conclui sobre a tendencia. Confiri
    as quatro entradas da tabela da proposta contra as saidas anexadas e a §12 que reproduzi:
    conferem;
  - proposta 6 (refinar o eixo RAW) **recusada**. O proprio executor escreveu *"se `T-089` ja
    cobre isto, o revisor deve recusar esta proposta — nao li `T-089`, que nao esta no bundle"*.
    Li: `T-089` esta em `contexto_pendente` e se chama *"medir se `theta_EC` RAW tem minimo
    interior quando a grade de busca em `alpha` e alargada"*, com criterio de morte sobre os
    dois programas devolverem RAW igual com a grade alargada. E a mesma pergunta, pelo mesmo
    caminho. Recusada por duplicata, e a hedge do executor estava certa.
- **Achados 1 e 2 nao viram oportunidade.** Os dois se consertam com uma clausula cada, dentro
  da entrega, e nenhum pede experimento novo — pedi-lo seria bloqueio disfarcado (papel §10).
- **`OP-108` reproduzida hoje, sem duplicata nova.** Chamei `revisao-critica.js criar` **com**
  `--ator agente-2` e o front matter deste parecer saiu sem campo `ator`. Ja medido; nao abri
  duplicata.
- **`OP-150`/`OP-212` reproduzidas hoje, sem duplicata nova.** `propor.js confirmar` gravou
  **recusada** em `outbox/propostas.md` para as propostas 1, 2, 3 e 4 — as quatro que eu
  **aceitei** —, com o motivo *"encaminhar por oportunidades.js criar"*. O registro permanente
  diz o contrario da decisao. Ja medido nas duas oportunidades citadas; anoto aqui so para que
  o leitor deste parecer nao leia a outbox e conclua rejeicao.
- **Nada de novo aberto por este parecer** alem das tres oportunidades do executor e da tarefa
  `T-094`.

## Menor conserto

O parecer e `menor` e nao bloqueia integracao. Os dois consertos, juntos, sao tres clausulas:

1. §9, receita da curvatura: trocar *"nos 201 pontos centrais"* por *"numa janela de
   `±1.2503e-4` em `alpha`, a mesma nas quatro variantes"*, e nomear o comando que produziu a
   tabela (`AGENTS.md` 2.10);
2. §9, contagem: *"duas separacoes independentes, cuja soma e por identidade a discordancia
   entre as duas leituras de §7"*, e faixa observada `0.4e-9` a `1.7e-9`;
3. §7.1: trocar *"confirmada por medicao direta"* por *"segue por identidade dos dois controles
   de nulidade de §8"*.

Nenhum deles muda um numero da entrega.
