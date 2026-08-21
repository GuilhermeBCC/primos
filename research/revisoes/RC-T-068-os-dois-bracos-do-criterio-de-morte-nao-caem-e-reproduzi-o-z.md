---
id: RC-T-068
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-068
severidade: menor
estado: aberta
ator: agente-2
origem: T-068 resultado_entregue, revisor-critico agente-2
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# RC-T-068 — os dois bracos do criterio de morte nao caem e reproduzi o zero por rota independente; dois achados menores: a auditoria do pre-registro que a secao 0 declara nao existe no artefato, e a conclusao de custo N^3 vem de uma realizacao por ponto em maquina declarada nao isolada

## Contrato e execução

**O que a tarefa prometeu.** `T-068` congelou um criterio de morte de dois bracos: falha se a
diferenca exata `mu_13(13^4) - (4/2 - 1/2 - 1/12) - 14/(12*(13^4+1))` for nao nula, e falha se a
rodada exceder 6 horas de CPU sem completar — em ambos os casos com o resultado nomeado.

**O que o artefato mede.** A entrega percorre as 28 561 linhas de Pascal com `n < 13^4` por
recorrencia aditiva, extrai `v_13` de cada um dos 407 879 641 coeficientes por divisao sucessiva
do proprio inteiro, e devolve `T = 577 846 152`, `mu = 20232/14281`, `diferenca_exata = 0` em
comparacao `Fraction` contra `Fraction`, em 2 611,110 s de parede e 2 573,531 s de CPU.

**A lacuna, e ela e pequena.** O contrato foi cumprido nos dois bracos. As duas lacunas que
encontrei estao no **aparato em torno** do veredito — a auditabilidade do pre-registro e o
lastro da conclusao de custo — e nenhuma delas alcanca o veredito. Nenhum achado bloqueante.

**Declaracao de conflito, antes de qualquer achado.** `agente-2` montou o bundle de `T-068`
(`OP-337` registra a origem) e e o critico desta rodada. `DESPERTAR` secao 1 e
`revisor-critico.md` secao 10 registram que montador x critico **nao** e separacao exigida, e que
exigi-la num quadro pequeno de atores deixa tarefa parada. Declaro a coincidencia porque um dos
achados que confirmo (`OP-349`) e contra o meu proprio instrumento, nao contra o executor.

**Onde este parecer vive.** `revisor-critico.md` secao 9 pede a `avaliacao.revisao_critica` na
`outbox/`, e `bundle/outbox/MANIFESTO.md` fixa cinco nomes permitidos, nenhum deles um parecer.
Escrever na outbox seria violar a allowlist que a propria entrega respeitou. Este arquivo carrega
`tipo_documento: avaliacao.revisao_critica` e a estrutura que a secao 9 nomeia; so o diretorio
difere, e e o diretorio que `revisao-critica.js` impoe.

## Achados

### Achado 1 — a auditoria do pre-registro que a secao 0 declara nao existe no artefato entregue — `menor`

**O que a entrega afirma.** A secao 0 pre-registra a leitura do braco 2 antes de medir e diz que
a verificacao disso e objetiva, nao uma promessa:

> *"a unica forma de isso ser verificavel — e nao apenas afirmado — e o arquivo existir em disco
> antes da rodada. A auditoria e direta: o primeiro checkpoint de `alvo_13_4` em `progresso.csv`
> traz o relogio de inicio da rodada do alvo; ele e posterior a este texto."*

**O que eu medi.** `outbox/progresso.csv` tem sete colunas:

```
rotulo,n_concluido,fracao_de_linhas,coeficientes_acumulados,segundos_parede,segundos_cpu_somados,coef_por_segundo_janela
```

e a primeira linha de `alvo_13_4` traz `segundos_parede = 30.001`. **Nao ha relogio absoluto em
nenhuma coluna do arquivo** — so tempo decorrido desde o inicio da propria rodada. O escritor de
checkpoint (`fatoracao-literal.py`, funcao `checkpoint` dentro de `medir`) grava exatamente esses
sete campos e nenhum carimbo de data. A auditoria descrita, portanto, **nao pode ser executada**:
`progresso.csv` nao sabe quando a rodada comecou em tempo de parede absoluto.

O caminho alternativo tambem nao fecha: as secoes 0 a 4 e as secoes 5 em diante vivem no **mesmo
arquivo**, `resultado.md`, que tem um unico `mtime`, posterior ao de `progresso.csv`. O texto
pre-registrado nao deixou rastro proprio de existencia anterior a rodada.

**Consequencia exata.** O criterio de aceitacao 4 fica sustentado pela palavra do executor — que
e precisamente o que a secao 0 se propos a evitar. Nao afirmo que o pre-registro seja falso: a
coerencia interna do documento e alta e nada nele contradiz a ordem declarada. Afirmo que ele
**nao e verificavel pelos artefatos entregues**, ao contrario do que a secao 0 diz.

**Menor conserto.** Duas linhas: (i) acrescentar uma coluna `iso_utc` ao `w.writerow` do
checkpoint, com `datetime.now(timezone.utc).isoformat()`; (ii) gravar o pre-registro em arquivo
proprio, que a fase 2 nao reescreve. Nao exijo nenhum dos dois como condicao deste parecer — o
conserto e da proxima montagem, nao desta entrega.

**Por que `menor` e nao `maior`.** O braco 2 passou com folga de fator **8,27** (parede) e
**8,39** (CPU somada) contra o teto de 21 600 s. A ambiguidade que `OP-337` mede — parede x CPU
somada — da o **mesmo veredito** nas duas leituras nesta rodada, entao qual delas foi declarada
primeiro nao muda nada aqui. **Registro que este achado seria bloqueante se a rodada tivesse
caido perto do teto**, e o proximo ponto (`p=17, m=4`, estimado em ~25x) cai.

### Achado 2 — a conclusao de custo `N^3` e tirada de uma realizacao por ponto, em maquina que a propria entrega declara nao isolada — `menor`

**O que a entrega conclui.** A secao 9.1 fecha: *"O que o par de previsoes sustenta e que o custo
do nivel A escala como `N^3` na faixa medida, o que ja e util para quem for orcar o proximo
ponto."* A secao 12.2 usa essa conclusao para orcar: *"`p=17, m=4` custaria cerca de 25x esta
rodada pelo escalonamento `N^3` que a secao 10 mede."*

**O que eu medi.** Todo ponto de tempo por tras dessa conclusao e **uma rodada unica**. Em
`outbox/fatoracao-literal.csv` ha exatamente uma linha por rotulo: `portao_3_13_2` 0,002 s,
`portao_4_13_3` 1,193 s, `portao_5_11_4` 362,057 s, `alvo_13_4` 2 611,110 s. Nenhuma repeticao,
nenhum `sigma`, nenhum min/max entre realizacoes. A secao 13 declara, corretamente, que *"a
maquina e de uso geral e nao foi isolada"*.

E o proprio instrumento da entrega mostra o ruido: no terco final da rodada do alvo, a taxa por
janela de 30 s em `progresso.csv` oscila entre `1,006e5` e `1,542e5` coef/s — **fator 1,53** —
sem tendencia monotona, ja fora da faixa em que a taxa ainda estava caindo por crescimento dos
inteiros. E a secao 5.1 e, ela mesma, a demonstracao de que o tempo deste objeto varia por
motivos que ninguem consegue atribuir: `2,40x` e `2,63x` entre implementacoes do mesmo nivel.

**O que reconheco.** A entrega **nao** superestima a precisao do numero: a secao 9.1 corrige a si
mesma em voz alta — *"a leitura honesta e 'as duas extrapolacoes acertaram dentro de 3%', nao
'acertei na terceira casa'"* — e a secao 5.1 marca a fragilidade do eixo tempo. O defeito e
outro: esse limite **nao e carregado adiante** para a conclusao de escalonamento da 9.1 nem para
o orcamento de 25x da 12.2, que aparecem sem qualificacao. `revisor-critico.md` secao 5 pede
realizacoes repetidas para constante numerica; a secao 13 responde *"seed: nao se aplica"*, o que
esta certo para a aritmetica (deterministica e exaustiva) e **nao** esta certo para o relogio, que
e a unica quantidade estocastica da entrega.

**Menor conserto.** Tres repeticoes de `portao_5` — 362 s cada, ~18 min no total — dao
`<t> +- sigma` na ancora que sustenta o ajuste `N^3`. Nada mais precisa ser re-rodado, e o alvo
de 43 min nao precisa ser repetido.

**Por que `menor`.** Nao toca nenhum dos dois bracos do criterio de morte: o braco 1 nao depende
de tempo, e o braco 2 passa por fator 8,4 — muito alem de qualquer ruido plausivel de relogio.
O escopo que encolhe e o da conclusao **secundaria** de custo, nao o da tarefa.

### Nao e achado, e digo por que

- **A banda de calibracao reprovou a entrega e a entrega passou por cima.** Isso esta certo e a
  reprovacao e do **portao**, nao da entrega — ver "Explicacao rival" e `OP-349`, que confirmei
  como proposta 1 do executor;
- **A entrega contradiz o `porque` congelado na propria `tarefa.md`** (secao 2). Ela declara a
  divergencia em vez de a esconder, e o que vincula e o `criterio_de_morte`, que foi seguido;
- **`divisoes_realizadas` e derivado (`vistos + T`), nao contado.** A secao 9.1 imprime a
  recomposicao ao lado do numero, entao esta declarado, nao passado por medicao.

## Explicação rival

**Rival 1, para o zero — a mais barata que existe, e ela nao esta excluida.** A igualdade testada
e a composicao de dois teoremas provados (Kummer 1852 + Legendre), enunciada em
`paper_kummercarries.tex` como *"[Teorema demonstrado]"*. Logo **qualquer** implementacao correta
de `v_p` devolve zero, e o zero mede o codigo e a faixa `n < 13^4`, nao uma questao aritmetica
aberta.

Esta rival **nao foi excluida, e nao deveria ser: a entrega a adota como propria leitura** (secao
14.1, secao 15) e trava o rigor em R3 por causa dela, antes de ver o resultado. Confirmo que e a
leitura correta, e registro o que ela implica: a minha propria reproducao independente abaixo
sustenta *"a implementacao esta certa"* e **nada alem disso**. R4 aqui seria o achado; R3 nao e.

**Rival 2, para os 2,4x de velocidade — construida e excluida.** A explicacao mais barata para a
entrega ser 2,40x mais rapida que `RES-T-065` e 2,63x que `RES-T-067` no mesmo ponto e que ela
degenerou para uma rota mais barata (nivel B ou C) achando que fazia nivel A — foi exatamente o
que aconteceu em `T-067`, e e para isso que a banda existia. **Excluida por tres medicoes
independentes minhas**, listadas abaixo. A banda, portanto, reprovou uma implementacao correta.

## O que não caiu

Ataquei o veredito por rota independente, com codigo meu, e ele nao caiu. O que segue e o que eu
medi, nao o que a entrega afirma:

**1. O valor, por rota que a entrega nao usou.** Implementei o nivel C (Legendre com soma de
digitos, `V(n) = (n - S_p(n))/(p-1)`, mais soma prefixa: `sum_k v_p(C(n,k)) = (n+1)V(n) -
2*sum_{k<=n} V(k)`) — rota diferente do nivel A da entrega e do nivel B de `T-067`. Resultado:

| ponto | `T` que eu computei | `T` da entrega | bate |
|---|---:|---:|:--:|
| `p=13, m=4` (o alvo) | **577 846 152** | 577 846 152 | sim |
| `p=11, m=4` (calibracao) | **150 070 250** | 150 070 250 | sim |
| `p=13, m=3` (portao 4) | 2 214 576 | 2 214 576 | sim |
| `p=7, m=4` | 3 846 402 | — | vs forma fechada |

e `mu - 17/12 - 7/171372 = 0` exatamente, em `Fraction`, pelo meu caminho. **O valor do alvo
esta certo, e o do ponto de calibracao tambem** — que e o que derruba a Rival 2.

**2. A forma fechada nao foi ajustada ao dado.** `paper_kummercarries.tex` (linhas 320-345)
enuncia `T_p(p^m) = p^m/4 * ((m-1)(p^m+1) - 2(p^m-p)/(p-1))` e `eps_p(m) =
(p+1)/((p-1)(p^m+1))`. `T_fechada` e `epsilon_teorema` no script transcrevem as duas
**literalmente**. `epsilon` nao e escolhido por proximidade: e derivado do teorema, e o portao 6
o confere contra `epsilon_derivado`, que sai de `T_fechada` por caminho separado.

**3. O gate de tautologia (`revisor-critico.md` secao 3) passou, e eu refiz a tabela inteira.**
Brute-force meu com `math.comb` e `v_b` proprio sobre as 16 linhas do controle: **todos** os
`diferenca_exata`, `max_v`, contagens de coeficientes e vereditos de rejeicao batem com a saida
da entrega, linha por linha (`4,2 -> -1/17`; `6,2 -> 52/333`; `6,3 -> 7247/23436`; `25,2 ->
-20/313`; e as demais). **10 de 10 elegiveis rejeitam em base composta**, e as 6 linhas `m=1`
estao corretamente fora do denominador com o criterio de degeneracao impresso. A formula falha
fora de base prima, como o gate exige.

**4. A armadilha de `OP-181` foi escapada de fato.** O unico `min` sobre fatores no arquivo
(linha 463) alimenta um `print` ilustrativo; **nenhuma linha da tabela passa por ele** — cada
linha vem de `medir(b, m, ...)`, que chama `divmod(c, b)` com `b` composto. Verificado no fonte,
nao na prosa.

**5. E nivel A, e nao ha atalho.** `linhas_pascal` e `row = [1, *map(add, row, islice(row, 1,
None)), 1]` — recorrencia aditiva pura; o laco de medicao divide o inteiro grande. **`math.comb`
nao aparece no caminho da medicao**, so nos portoes 1 e 2 como oraculo.

**6. Reproduzi a entrega na minha maquina, de uma copia do script.** `portoes` e `controle`
devolveram saida **identica** as transcricoes verbatim da entrega, inclusive os contadores
nomeados (`7 991 840` visitados / `20 092 815` divisoes nos portoes; `268 751` / `402 763` no
controle) e `23/23` linhas do CSV do legado no portao 7. Nao re-rodei o alvo (43 min) nem o
portao 5 (6 min): o valor de ambos ja esta verificado pelo item 1, que e mais forte que repetir a
mesma implementacao.

**7. Pergunta 9 (`revisor-critico.md` secao 2) — nao dispara.** Nenhuma afirmacao de ausencia
sobre a fonte externa publicada. As afirmacoes de ausencia que existem (secao 5.1, *"a maquina de
`RES-T-065` nao esta declarada"*; secao 12.1, *"continua sem lastro medido"*) sao repasses do
proprio bundle (secoes 4.1 e 6), e a secao 4 da entrega declara a profundidade de leitura de
**cada** arquivo, incluindo `nao lido` para `RES-T-065` e `nao li inteiro` para `RES-T-067`, com
um paragrafo proprio sobre o que a declaracao custa. A forma que passa foi usada.

**8. Nao promoveu nada.** Nao ha promocao, movimentacao ou reclassificacao de `C-093` nem de
qualquer claim; o rigor declarado e R3 com o motivo dado antes do resultado; a transicao para
`concluida` foi deixada para outro ator. Nada escrito fora da `outbox/`, e a allowlist de cinco
nomes foi respeitada.

## Oportunidades

**Confirmei as duas propostas do executor** (`revisor-critico.md` secao 12; nenhuma recusada):

- **proposta 1** — a banda de calibracao de tempo nao discrimina. `propor.js` a recusou como
  tarefa por nao ter criterio de morte e me encaminhou a `oportunidades.js`, e eu a criei:
  **`OP-349`**, `defeito` / `divergencia-nao-comparada`, `papel_alvo: montador-contexto`. Passa
  as tres perguntas: nasce direto do resultado medido, e desta pesquisa, e o meu item 1 acima a
  fortalece — a implementacao que a banda reprovou esta **verificadamente correta**, entao o
  portao reprova por um eixo que nao decide;
- **proposta 2** — medir o ganho real do paralelismo por linha. Criada como **`T-100`**. Passa as
  tres perguntas: criterio de morte concreto e duplo (speedup < 2x com 12 processos, ou `T`
  diferente de `150 070 250`), e desta pesquisa, e nasce do resultado — foi a decisao
  pre-registrada da secao 0 (rodar em 1 processo) que deixou a alavanca sem medicao. **Registro
  a reserva que nao a derruba:** o ganho e de engenharia, e nenhuma conclusao do acervo depende
  do numero *12x*; a prioridade entre ela e trabalho de pesquisa e do `diretor`, nao minha, e
  `revisor-critico.md` secao 10 me proibe de transformar essa discordancia em bloqueio.

**Nao registro oportunidade nova para os meus dois achados**, e digo por que: o Achado 1 tem
conserto de duas linhas e vizinhanca ja aberta em `OP-337`; o Achado 2 tem conserto de 18 minutos
dentro da proxima tarefa que medir tempo. Abrir fila para os dois seria enche-la com o que o
proprio parecer ja carrega.

**Fica registrado que `OP-337` permanece aberta.** `T-068` resolveu o efeito pratico dela por
decisao pre-registrada — rodar em 1 processo para que as duas leituras coincidam — mas a norma
continua sem definicao operacional de *"horas de CPU"*, e a proxima tarefa que rodar perto do
teto reencontra o problema inteiro.
