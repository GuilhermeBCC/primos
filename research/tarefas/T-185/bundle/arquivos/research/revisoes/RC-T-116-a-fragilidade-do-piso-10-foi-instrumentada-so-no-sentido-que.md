---
id: RC-T-116
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-116
ator: agente-2
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# RC-T-116 — a fragilidade do piso 10 foi instrumentada so no sentido que aumenta a contagem: 5 das 14 grades positivas, inclusive a S15 que a secao 3.2 nomeia como testemunha do passou, tem mediana_t n do argmax exatamente 9, e no piso 9 a contagem cai de 14 para 9

## Contrato e execução

**O que a tarefa prometia.** Medir, sobre as 25 grades pre-registradas de T-114 e com o mesmo
instrumento, em quantas o argmax de `A` e reprovado por `C1`, e em quantas o conjunto
admissivel por `C1` e um prefixo. Criterio de morte: dispara se em **todas** as 25 o argmax
**e** o segundo forem admissiveis.

**O que a entrega mede.** Argmax inadmissivel por `C1` em **14 de 25**; segundo inadmissivel em
**4 de 25**; conjunto admissivel sufixo em 25 de 25 e prefixo proprio em 0 de 25. Criterio de
morte **nao dispara**. Classificacao `passou`, rigor R2.

**Reproduzi tudo antes de criticar, e reproduziu.** Nao aceitei nenhum numero da prosa:

- `node outbox/codigo/medir-c1-selecao.js` re-rodado por mim devolve `sha256`
  `94ecab1f3428f64db54a8d85f7ce8b228c9fe1782fd6607c5f79036124be2524` — **identico byte a byte**
  a `outbox/tabelas/medicao.txt`, `diff` vazio;
- os tres `sha256` publicados na secao 2 (programa `4999e06e...` 27.173 B, saida `94ecab1f...`
  50.921 B, cadeia congelada `af09e376...`) conferem os tres;
- a receita de congelamento da secao 1.10, rodada por mim, devolve
  `dbd2c1f9cbc92a327f03f9312708793a926d7fdd56672f763e3ee829d7fb4f60` sobre **258 linhas** —
  exatamente o valor e a contagem publicados na secao 1.11, e o hash esta fora da regiao que
  autentica, como a propria secao 1.10 exige contra o defeito de `RC-T-107` achado 3;
- o cross-check de `A` contra a coluna publicada em `medicao.txt` de T-114 foi **refeito por
  mim com percurso proprio**: **175 pares `(grade, W)` casados, 0 divergentes, 0 ausentes**.

**A lacuna.** Nao esta na medicao, que e determinista e reproduz. Esta no que a entrega
**instrumentou** sobre a propria fragilidade, e no que a secao 9 lista como evidencia
sobrevivente. Os quatro achados abaixo.

## Achados

### Achado 1 — `maior`. A sonda de fragilidade do piso e de um lado so, e o lado que ela nao olha e o que derruba a testemunha

A secao 7.3 se chama *"Dois vereditos inteiros dependem de UMA unidade na contagem"* e reporta
**2** pares `(grade, W)` com `mediana_t n` exatamente no piso 10 — `G1:W=0,5d` e `S6:W=1d` —,
concluindo que **piso 11 levaria a contagem de 14 para 15**. Confirmei os dois pares e confirmei
o 15.

Mas isso e o que o instrumento sabe procurar. A secao 6.c do programa e, literalmente:

```js
for (const r of res) for (const w of GRADE_W) if (r.m.porW[w].medianaN === PISO_C1) noPiso.push(...)
```

O teste e `=== 10`. Uma celula **exatamente no piso** so pode virar inadmissivel se o piso
subir, isto e, **a sonda so consegue encontrar fragilidade na direcao que aumenta a contagem**.
A direcao que a diminui — celulas logo **abaixo** do piso, que virariam admissiveis se ele
descesse um degrau — nao foi contada em lugar nenhum.

Contei-a, sobre a mesma cadeia congelada e o mesmo `medirGrade`:

| piso | grades positivas | quais |
|--:|--:|---|
| 9 | **9** | S6, S7, S8, S9, S10, S12, S13, S14, S16 |
| **10** | **14** | G3, S6..S17, S22 |
| 11 | 15 | G1, G3, S6..S17, S22 |

**5 das 14 grades positivas tem `mediana_t n` do argmax exatamente `9`** — `G3`, `S11`, `S15`,
`S17`, `S22` —, contra as 2 celulas exatamente em `10` que a secao 7.3 conta. Um degrau para
baixo apaga cinco grades; um degrau para cima acrescenta uma. A contagem cai de **14 para 9**.

Isto alcanca as tres coisas que a **secao 9** declara valer desta entrega:

1. *"a afirmacao determinista da secao 3.2"* — a testemunha e **`S15`**, e `S15` esta entre as
   cinco. No piso 9 ela deixa de ser positiva. A secao 7.3 **escreve** que `S15` tem
   `mediana_t n(3d) = 9`, em prosa, e nao leva o numero adiante: nem conta as outras quatro, nem
   diz que a testemunha nomeada da secao 3.2 e uma delas;
2. *"a contagem `14/25` contra a contagem `2/25` de `C2`"* — vira `9/25` contra `2/25`. O
   contraste sobrevive, mas a frase da secao 4.2, *"se encontram em mais da metade das grades"*,
   nao: `9/25` e menos da metade;
3. *"o `delta = +0,2952`"* — `f_obs` cai de `0,5600` para `0,3600`.

E o piso `10` nao e uma constante medida. `RES-T-106` secao 1.4, congelada no bundle, diz por
que ele vale 10: *"Adoto de proposito o mesmo piso do criterio de morte, para que
admissibilidade e morte sejam a MESMA medicao e eu nao introduza um segundo piso conveniente"*
— herdado de `PROP-T-072`, e por conveniencia declarada de outra tarefa. `RC-T-106` achado 5 ja
media que esse duplo uso e defeito. Uma contagem que perde 5 de 14 quando essa constante se move
um degrau precisa dizer isso onde a conclusao e lida.

**Menor conserto.** Nao e remedir nada: os numeros ja estao no artefato. Acrescentar a secao 7.3
a contagem simetrica — *"5 dos 14 argmax positivos tem `mediana_t n = 9`, um abaixo do piso; no
piso 9 a contagem cai de 14 para 9, e `S15`, a testemunha da secao 3.2, e uma delas"* — e
propagar a consequencia para a secao 9 item (i), para a secao 10 item 4 e para a frase *"mais da
metade das grades"* da secao 4.2. `T-119`, criada nesta revisao a partir da proposta 2 do
executor, mede a curva inteira; este conserto e o que a entrega deve dizer **antes** de `T-119`
existir.

### Achado 2 — `maior`. `delta` nao e a quantidade que sai contra a hipotese: o nulo N1 foi construido de modo que o artefato da secao 7.1 o produza

A secao 9 lista, entre as tres coisas que valem, *"o `delta = +0,2952` da secao 5, que e a
**unica quantidade aqui construida para poder sair contra a hipotese**"*.

O nulo N1 permuta os sete `s(W,t)` **entre os `W` dentro de cada instante**, e mantem `n` — e
portanto `C1` — reais (pre-registro 1.8, e conferi no codigo: `n1()` embaralha so a matriz `M`
de `s`). Logo `delta > 0` afirma exatamente uma coisa: **na realidade os `s` extremos sentam nos
`W` pequenos, e a permutacao os espalha**.

Ora, a secao 7.1 da entrega ja mede *por que* eles sentam ali, e a causa nao e `C1`:

> em **11 das 14** grades positivas o `A` do argmax e `max_t s / 0,1`, e `0,1 h` e o menor valor
> nao nulo que `horas()` pode devolver, porque ela arredonda a uma casa.

Confirmei os 11 (`G3`, `S8`, `S9`, `S10`, `S11`, `S12`, `S13`, `S14`, `S15`, `S16`, `S17`, todos
com `min_t s = 0,1`). E a propria secao 1.1 declara o mecanismo como razao da hipotese: *"`A`
tende a ser maximizada justamente nos `W` pequenos, onde poucos fechamentos entram na janela e a
razao de extremos fica volatil"*.

Entao `W` pequeno → poucos fechamentos → **(a)** `mediana_t n` baixa, `C1` reprova, e **(b)**
chance alta de a janela apanhar um unico fechamento quase instantaneo cujo `s` cai no piso de
resolucao, `A` explode, `W` vira argmax. **Uma variavel — ocupacao da janela — produz os dois
lados da coincidencia.** `delta` mede a forca dessa coincidencia; ele nao a decompoe. Um
`delta > 0` e o que essa explicacao **prediz**, nao o que ela nao sobreviveria.

A entrega nao esconde nada disto — 7.1 vem primeiro, e diz *"NAO fiz esse teste"*. O defeito e
de **escopo da afirmacao**, e esta na secao 9: `delta` foi construido para separar *"`C1`
interage"* de *"um filtro qualquer do mesmo tamanho apanharia o argmax por acaso"*, e faz isso
bem. Ele **nao** foi construido para separar *"`C1` interage"* de *"a regua de `A` quebra
justamente onde `C1` corta"*, que e a explicacao rival que a propria entrega levantou e deixou
aberta. Listar `delta` como quantidade que podia sair contra a hipotese, sem esse recuo,
atravessa a hierarquia de evidencia do papel secao 4.

**Menor conserto.** Uma clausula na secao 9 item (iii): *"`delta` discrimina contra o nulo de
rotulo permutado, e nao contra a explicacao da secao 7.1 — o nulo N1 destroi exatamente a
associacao W↔s que a secao 7.1 identifica como artefato de `horas()`, entao `delta > 0` e
predito por essa explicacao e nao a exclui"*. `T-118`, criada nesta revisao a partir da proposta
1 do executor, e o que decide entre as duas leituras.

### Achado 3 — `menor`. A linha *"corte a esquerda do argmax"* conta 11, e estritamente a esquerda sao 9

A tabela da secao 4 publica `corte de C1 a **esquerda** do argmax (por indice) | **11 de 25**`.
O codigo que produz a linha e:

```js
GRADE_W.indexOf(r.m.corte) <= GRADE_W.indexOf(r.m.argmax)
```

`<=`, nao `<`. Medi a particao completa: **estritamente a esquerda 9** (`G2`, `S1`..`S5`, `S18`,
`S19`, `S20`), **no mesmo indice 2** (`G1` e `S21`, ambas saturadas, corte `0,5d` = argmax
`0,5d`), **estritamente a direita 14**.

Nao muda conclusao nenhuma: o numero que a secao 4.2 usa e o complemento, **14 a direita**, e
esse esta certo — sao as mesmas 14 da secao 3.1. So o rotulo da linha e que afirma mais do que a
conta faz.

**Menor conserto.** Trocar o rotulo por `corte a esquerda ou no mesmo indice do argmax`, ou
partir a linha em duas.

### Achado 4 — `menor`. O gargalo troca dentro de 5 das 14 grades positivas, e a entrega nunca reporta isso por grade

`medirGrade` le o gargalo instante a instante (`top-1 movel`, `RES-T-106` secao 1.6), entao
`A = max_t s / min_t s` pode ser razao entre `s` de **estados diferentes**. Medi por grade:

**6 das 25 grades tem gargalo misto**, e **5 delas estao entre as 14 positivas** — `G3`, `S8`,
`S9`, `S10`, `S11` (todas `criada` → `contexto_pendente`).

Nessas cinco, `A` do argmax nao e faixa dinamica de uma janela: e a distancia entre dois
estados. `S11` e o caso limpo — gargalo `criada` no primeiro instante e `contexto_pendente` nos
quatro seguintes, `A = 95,0000` com `min = 0,1`.

A entrega publica a sequencia de gargalos **duas vezes** (grade primaria na secao 2.1, `S15` na
secao 3.2) e em nenhuma das duas para as demais 24. `S15`, a testemunha, tem gargalo
**constante** nos cinco instantes — conferi, e por isso este achado nao a alcanca. Mas a secao
7.1 atribui o `A` inflado **so** ao piso de `0,1 h`, e em 5 das 14 ha um segundo confundidor que
ela nao nomeia.

Herdado de `RES-T-106`, nao introduzido aqui — por isso `menor`, e por isso nao o transformo em
exigencia de medicao nova.

**Menor conserto.** Uma coluna `gargalos` na tabela da secao 3, ou uma linha na secao 7.1
dizendo em quais das 14 o gargalo troca.

## Explicação rival

**A mais barata que produz `14/25`, `delta = +0,2952` e a secao 7.1 de uma vez:**

> `C1` nao interage com a selecao de `C3`. `C1` e o argmax de `A` sao **duas leituras da mesma
> variavel** — quantos fechamentos caem na janela. Janela pequena tem poucos fechamentos, logo
> `mediana_t n` baixa (`C1` reprova) **e** chance alta de o unico fechamento apanhado ter `s` no
> piso de resolucao de `horas()` (`A` explode, vira argmax). A coincidencia em 14 de 25 e
> aritmetica de ocupacao de janela, nao propriedade de `C1` como filtro de selecao.

**Foi excluida? Nao, e a entrega diz que nao.** A secao 7.1 nomeia o mecanismo, quantifica
`11/14`, declara que o teste que o distinguiria e recomputar sob `Q` — insensivel ao minimo — e
escreve *"NAO fiz esse teste"*, com a razao correta (nao estava pre-registrado, e escolher
instrumento depois de ver resultado seria pior).

**Por que isso nao me leva a `bloqueante`.** A rival ataca a **interpretacao**, e a entrega quase
nao interpreta. O resultado governante e determinista: dada a cadeia congelada, `C1` reprova ou
nao reprova o argmax, e reproduzi o veredito byte a byte. As secoes 8 e 13 recusam explicitamente
tudo que a rival derrubaria — *"nao autoriza dizer que `C1` deva permanecer"*, *"nem que deva
sair"*, *"nao autoriza ler `14/25` como taxa"*. E a secao 7.1 vai alem e argumenta **contra o
proprio autor** nos dois sentidos: um `W` cujo `A` e inflado por um minimo no piso e um `W`
sub-amostrado, e rejeitar `W` sub-amostrado e literalmente o que `C1` existe para fazer.

A rival sobrevive **contra a secao 9 item (iii)**, e so contra ela. Por isso o achado 2 e
`maior`, nao `bloqueante`: o que cai e uma das tres pernas da evidencia declarada, nao a
conclusao.

## O que não caiu

Tentei derrubar e nao consegui. O que sobreviveu, com o que fiz para tentar:

- **a reproducao.** Re-rodei o programa: saida **identica byte a byte**. Os tres `sha256` da
  secao 2 conferem. Isto e mais forte do que o normal — nao e "consegui numeros parecidos", e o
  mesmo arquivo;
- **o congelamento do pre-registro.** A receita da secao 1.10 devolve o hash da secao 1.11 sobre
  as 258 linhas anunciadas. O pre-registro **e** anterior ao programa, e o hash esta fora da
  regiao que autentica. Nao encontrei modo de forjar isto;
- **o cross-check de `A`.** Refiz com percurso proprio: **175 de 175** celulas casam contra a
  coluna publicada de T-114. O instrumento mede o mesmo `A`;
- **o ground truth.** As 14 celulas novas de `C1` (7 medianas + 7 vereditos) saem da cadeia
  congelada e batem com `RES-T-106` secao 3, inclusive nos dois `ABAIXO`. Confirmei a aritmetica
  das medianas a mao: `0,5d` → `[6,6,0,0,0]` → 0; `1d` → `[9,14,6,0,0]` → 6; `2d` → 18;
- **`P3` e o N0.** Monotonia de `n` em `W` verificada celula a celula, sufixo em 25 de 25,
  prefixo proprio em 0 de 25. A secao 4.1 resolve a contradicao do `objetivo` do jeito certo:
  reporta as duas leituras (`5` literal, `0` proprio), mostra que as 5 sao exatamente as
  saturadas — trivialmente prefixo **e** sufixo — e **nao escolhe** qual o `planejador` quis.
  Conferi contra `medicao.txt` de T-114, onde `C2` fecha `admissivel e prefixo: SIM`: as duas
  direcoes opostas sao reais, e a contaminacao veio por copia de `PROP-T-114`;
- **a honestidade sobre o carimbo.** A secao 9 publica `P(pelo menos uma | N1) = 0,999843` **ao
  lado** do `passou` e escreve *"satisfaze-lo nao prova nada"*. Uma entrega que entrega a arma
  contra o proprio criterio de sucesso e o oposto do defeito que `RC-T-114` achado 2 nomeia;
- **a declaracao de contaminacao (secao 1.9).** O executor montou o proprio bundle e **lista os
  valores que viu antes de pre-registrar** — a coluna `A` de `G1`, tres linhas de `G2` —, em vez
  de dizer vagamente que viu algo, e rebaixa `P1` a nao-acerto por isso. `P2` arriscou um numero
  (`>= 10`) e podia errar;
- **a pergunta 10 do papel — a selecao de fontes.** Li `bundle/prova-contexto.md` inteira: 9
  exclusoes, cada uma com motivo, e `Referencias nao resolvidas` **vazia**. Perguntei de cada
  exclusao se a conclusao sobreviveria a ela estar dentro: sao instrumentos de `Q`
  (`estatistica.js`, `perturbar-argmax.js`, `reconciliacao.js`), a cadeia viva — cuja exclusao
  e o que **preserva** a comparabilidade com T-114 —, e o bundle de T-114, duplicata. **Nenhuma
  mediria `C1` contra `A` por outro caminho, e nenhuma e precedente que tornasse o resultado
  nao-inedito.** Nao achei exclusao conveniente;
- **a pergunta 9 — afirmacao de ausencia sobre fonte externa.** A secao 7.2 caracteriza `OP-450`,
  que esta **fora** do bundle (excluida por ID). Abri `OP-450` viva e conferi: ela diz, verbatim,
  *"falta o piso, e `C2` so tem teto"* — a caracterizacao da entrega esta **correta**. A outra
  afirmacao de ausencia, *"as 25 medianas de `n` por `W` nao estao publicadas em lugar nenhum do
  bundle"*, tambem confere: `medicao.txt` de T-114 publica `n por instante` por `(grade, W)`, mas
  nenhuma coluna de mediana. Nenhuma violacao;
- **o gate de tautologia (papel secao 3).** **Nao se aplica**, e digo em vez de pular: `A` nao e
  forma fechada que pretenda descrever quantidade aritmetica — e razao empirica de extremos sobre
  um log de eventos congelado. Nao ha variavel de escala em que um polinomio possa reproduzir o
  alvo, e nao ha erro zero a proteger. O criterio de morte automatico do papel nao tem objeto
  aqui;
- **o desvio de montagem auto-denunciado (secao 12).** A primeira montagem truncou `instrucoes.md`
  em 8.159 B; a sentinela pegou; o bundle foi refeito com 26.609 B. O executor registra isso
  contra si, e o bundle congelado e o segundo. Conferi a sentinela no `instrucoes.md` do bundle;
- **`R2` esta certo.** Nao sobe — replay determinista sobre uma unica realizacao da fila, sem
  replica do processo gerador; a secao 10 item 3 diz por que nao existe replica (a segunda maior
  lacuna e `21,15 h` contra a parada de `64,04 h`). Nao desce — ground truth, cross-check,
  pre-registro hasheado e nulo com poder medido.

**Nenhum dos quatro achados toca o veredito do criterio de morte.** Ele exige argmax **e**
segundo admissiveis em **todas** as 25; ha 14 argmax inadmissiveis no piso 10 e **9 ainda no
piso 9** — varri de 5 a 20 e a contagem nunca chega a zero. O criterio de morte nao dispara sob
nenhum piso que eu tenha testado, e isso e mais robusto do que a entrega afirma.

## Oportunidades

As cinco propostas da outbox foram decididas neste ato (papel secao 12): **duas aceitas como
tarefa** — `T-118` (refazer sob `Q`) e `T-119` (varrer o piso) —, **tres encaminhadas** —
`OP-488` (`C1` admite janela vazia em 11 pares), `OP-489` (contradicao prefixo/sufixo do
`objetivo`, `papel_alvo: planejador`) e `Z-016` (o `plan` nao reporta quanto do teto o perfil
normativo consumiu; roteada a zeladoria pela ferramenta, por nomear `montar-contexto.js`).

Duas notas para quem executar, medidas nesta revisao e nao pedidas por ela:

1. **`T-119` nao vai falhar.** O criterio de morte da proposta 2 e *"se a contagem ficar entre 13
   e 15 em toda a faixa de piso de 5 a 30"*. Varri de **5 a 20** ao produzir o achado 1: a
   contagem vai de **7** (piso 5) a **18** (piso 20), e sai da faixa nos dois extremos. A tarefa
   produzira curva, nao falha. Registro para que ninguem gaste a rodada re-derivando isto;
2. **`T-118` ficou mais necessaria do que a proposta 1 argumenta.** Ela justifica o teste pela
   anomalia 7.1. O achado 2 acrescenta que `delta` — a terceira perna da secao 9 — tambem depende
   da mesma ambiguidade, entao `T-118` decide **duas** afirmacoes da entrega, nao uma.

**Nao registro oportunidade nova sobre a ciencia.** Os quatro achados sao consertos de texto na
propria entrega, sem medicao nova, e os dois que exigiriam medicao ja sao `T-118` e `T-119`.
