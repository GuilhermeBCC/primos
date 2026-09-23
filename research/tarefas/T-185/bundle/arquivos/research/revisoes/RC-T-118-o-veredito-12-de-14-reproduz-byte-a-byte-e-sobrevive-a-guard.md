---
id: RC-T-118
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-118
ator: agente-3
severidade: maior
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-27
atualizado_em: 2026-08-27
---

# RC-T-118 — o veredito 12 de 14 reproduz byte a byte e sobrevive a guarda aplicada a ordenacao, mas a secao 7.5 afirma ineditismo falso contra a secao de RES-T-107 que ela mesma cita

## Contrato e execução

**O que a entrega promete.** Recomputar, sobre as MESMAS 25 grades pre-registradas e a mesma
cadeia congelada de T-114, quantas das 14 grades positivas de T-116 (medidas sob `A`) sobrevivem
quando a estatistica maximizada e `Q = P75/P25`, e reportar a intersecao. O `criterio_de_morte`
manda a tarefa **falhar** se a intersecao for `>= 12`.

**O que o artefato de fato mede.** Exatamente isso, e o mede bem. Conferido por mim, item a item:

- **reproducao**: reexecutei `outbox/codigo/medir-c1-q-selecao.js` (`sha256` `4218c32d...`,
  conferido) em Node v26.7.0. A saida reproduz `outbox/tabelas/medicao.txt` (`sha256`
  `8d816bf1...`, conferido) **byte a byte**, 810 linhas, em 0,26 s;
- **congelamento**: a receita da secao 1.11 reproduz o hash publicado na 1.12 —
  `c6c9e25ca21772913b8eb0b4462dfd4f2c2b334a10d2300583a85b57ff06dd63` sobre 269 linhas. O defeito
  que `RC-T-107` achado 3 nomeia (hash impresso dentro da regiao que ele autentica) **nao** se
  repete aqui: a sentinela esta acima do valor;
- **proveniencia**: a copia verbatim declarada confere. As linhas 16 a 198 de
  `medir-c1-selecao.js` de T-116 sao identicas as linhas 32 a 214 de `medir-c1-q-selecao.js`
  (o deslocamento de 16 linhas e o cabecalho novo, e a entrega declara a excecao);
- **o resultado**: reimplementei a ordenacao por `Q` por conta propria, a partir da tabela
  publicada por grade e nao do codigo da entrega, com a regra de desempate declarada (`W` menor)
  e o filtro `Number.isFinite`. Obtive `POS_Q = 14` e **intersecao = 12**, com as mesmas grades.
  O veredito e o que a entrega diz que e.

**A lacuna, e ela nao e sobre o numero.** A entrega e escrupulosa com a propria medicao e
descuidada com o **registro alheio**. Tres afirmacoes sobre o que outras entregas do seu proprio
bundle dizem estao erradas, e uma delas — a secao 7.5 — reivindica ineditismo para uma observacao
que e um desfecho nomeado da secao que ela cita. Nenhuma toca o `12`; todas tocam a quem pertence
o que foi achado.

## Achados

### Achado 1 — `maior`. A secao 7.5 afirma ausencia falsa contra `RES-T-107` secao 3.2, que e a secao que ela cita

*Medido.* A secao 7.5 se intitula *"A grade primaria ja discordava, e ninguem tinha olhado"* e
afirma:

> *"Os dois valores estao em `RES-T-106` secao 4 e em `RES-T-107` secao 3.2 desde que as duas
> entregas existem; a **soma** deles — que os argmax discordam — nao aparece em nenhuma das
> duas."*

`RES-T-107` esta congelada no bundle de T-118 (`sha256` `18d20c67...`, listada em
`prova-contexto.md`). Ela registra a discordancia em cinco lugares, um deles a propria secao 3.2:

| onde, em `RES-T-107` | o que diz |
|---|---|
| secao 3.2 | *"**O2 — argmax:** `A` = `3d`; `Q` = `2d`. **DIFERENTE**"* |
| secao 3.3 | linha `O2 — argmax` da tabela do criterio de morte: `diferente` na grade primaria |
| secao 7.2 | subsecao inteira: *"Na grade primaria, o argmax de `Q` e `W = 2d`"* |
| secao 8 | *"sob a forma media, os argmax de `A` e de `Q` na grade primaria diferem (`3d` contra `2d`)"* |
| secao 9 | atribui a diferenca, por medicao, a entrada dos `W` de `m <= 4` |

E *"ninguem tinha olhado"* e falso contra `RC-T-107` **achado 1** (`maior`, tambem no bundle),
que nao so olhou como mediu o que a discordancia vale: restrita a `m >= 5`, a grade primaria da
`A = [1,4,3,2]` e `Q = [1,4,3,2]` — **vetores identicos e o mesmo argmax `3d`** —, e a
discordancia vem **inteira** da entrada dos tres `W` de `m <= 4`.

*Por que e achado e nao implicancia.* Nao muda nenhum numero. Muda de quem e o achado, e a
entrega o lista sob *"anomalias"* como se fosse observacao nova sobre um ponto cego do registro.
O ponto nao era cego: era o desfecho `O2` de uma entrega e o achado 1 de um parecer `maior`.

*Menor conserto.* Reescrever a secao 7.5 para: *"a discordancia esta medida em `RES-T-107` secao
3.2 (desfecho `O2`) e `RC-T-107` achado 1 mede que ela desaparece restrita a `m >= 5`; o que esta
entrega acrescenta e que, sob `C1`, os dois argmax da grade primaria sao admissiveis e portanto a
discordancia continua sem consequencia de veredito"* — e trocar o titulo, que hoje afirma o
oposto do que o bundle contem.

### Achado 2 — `maior`. A secao 7.1 declara ineditismo maior do que tem: `RES-T-107` secao 4 ja mediu a nao-invariancia de `Q` e ja publicou a mesma aritmetica de indice

*Medido.* A secao 7.1 e apresentada como *"o achado mais importante desta rodada"*, que *"corre
contra a premissa da propria tarefa"*, e a secao 9 a lista como item 2 do que vale desta entrega.
Ela mede que `Q` nao e insensivel ao piso, e deriva a regra: quantil tipo 7 poe `p25` na posicao
`h = (m-1)/4`, logo `h <= 1` para `m <= 5`.

`RES-T-107` **secao 4** — congelada no mesmo bundle, e a entrega cita `RES-T-107` **duas vezes**
no documento inteiro, nenhuma delas a secao 4 — ja mediu isso, por perturbacao do minimo em tres
fatores, e ja publicou **a mesma aritmetica**, escrita `h = (m-1) * 0,25`:

1. *"`m >= 5`: `Q` e EXATAMENTE invariante ... entao `P25` nao toca a menor observacao"*;
2. *"`m = 4`: `Q` se move, e o movimento e LIMITADO. `h = 0,75`, entao `P25` ainda interpola com
   o minimo"* — `Q` anda 23% enquanto `A` cresce mil vezes;
3. *"`m = 2`: **nao ha robustez a ter**, e a guarda herdada e o que protege. **A guarda de
   `RES-T-106` secao 1.4 continua necessaria com `Q`**, e nao e substituida por ela."*

*O incremento real existe e e estreito, e e isto que o conserto tem de dizer:* `RES-T-107` mediu
a invariancia perturbando **um** valor, e concluiu `m >= 5` seguro. A secao 7.1 mede o caso que
aquilo nao cobre — em `m = 5` o indice e `h = 1` **exatamente**, logo `p25` **E** o segundo menor
valor, e **dois** valores no piso contaminam mesmo no regime declarado exatamente invariante.
`S12` (2 de 5 no piso) e a testemunha. Isso e novo; *"`Q` nao e insensivel ao minimo"* nao e.

*E ha uma consequencia concreta que a entrega perde ao nao ler a secao 4.* A secao 7.1 trata
`S16` como *"a excecao aparente e nao e excecao"*, porque com `m = 2` o quantil interpola
(`p25 = 12,125`) e a grade *"escapa"*. Mas `S16` **esta na intersecao de 12**, o seu `argmax_Q`
tem `m = 2` (serie `0,1 / 48,2`, e a janela e `[vacuo]` em 3 dos 5 instantes, `mediana_t n = 0`),
e `RES-T-107` secao 4 regime 3 diz exatamente que ali *"nao ha robustez a ter"*. Sob o criterio da
propria fonte normativa, `S16` nao escapa: e o regime menos protegido do conjunto. A *"leitura
limpa"* que a entrega publica como `9 de 14` e, sob esse criterio, `8 de 14`.

*Menor conserto.* Nao e remedir nada — o numero esta na tabela da propria secao 7.1. Acrescentar
a 7.1 a citacao de `RES-T-107` secao 4 com os tres regimes, reescrever a frase de ineditismo para
o caso `m = 5` com dois valores no piso, e acrescentar a `S16` a nota de que o seu `m = 2` e o
regime que a fonte normativa declara sem robustez — com a consequencia de que a leitura limpa
fica entre `8` e `9` de `14`, nao em `9` exato.

### Achado 3 — `menor`. A leitura (b) nao podia tirar grade nenhuma: `POS_Q(a)` esta contido em `POS_Q(b)` por construcao

*Medido, no codigo.* A linha 489 de `medir-c1-q-selecao.js` computa a leitura (b) filtrando as
grades por `!(p.c1 && p.guarda)` sobre o `argmaxQ` ja escolhido — isto e, a guarda entra no
**teste de admissibilidade do mesmo argmax**, nao na **ordenacao**. Como `!c1` implica
`!(c1 && guarda)`, toda grade de `POS_Q(a)` esta em `POS_Q(b)`: a leitura (b) so pode
**acrescentar** grades, nunca remover. A secao 3 conclui *"a guarda `m < 3` nao acrescentou nem
tirou nenhuma grade"* — a metade *"nem tirou"* era impossivel de falhar.

E a forma que o pre-registro 1.5 borda 5 pede e ambigua entre as duas leituras, entao isto **nao**
e desvio de pre-registro; e um controle relatado como simetrico quando e de um lado so — a mesma
forma que `RC-T-116` achado 1 mediu contra a entrega-mae.

*Rodei a leitura simetrica.* Aplicando a guarda a **ordenacao** (os `W` com `m < 3` saem da
disputa do argmax), sobre a mesma tabela publicada: `POS_Q = 14`, **intersecao = 12**, as mesmas
grades. O unico argmax que se move e o de `S16`, de `W = 2` (`m = 2`, `Q = 2,9835`) para `W = 3`
(`m = 5`, `Q = 1,2838`) — e `C1` reprova os dois, entao `S16` continua positiva. **O veredito
sobrevive a leitura que a entrega nao rodou**, e digo isso no mesmo achado que aponta a
assimetria.

*Menor conserto.* Trocar a frase da secao 3 por *"a leitura (b) so pode acrescentar grades por
construcao, e nao acrescentou nenhuma"*, e acrescentar a nota de que a guarda aplicada a
ordenacao — a leitura que poderia remover — tambem da 14 e 12, movendo so o argmax de `S16`.

### Achado 4 — `menor`. A contagem descritiva da secao 7.1 diz "as cinco" onde a sua propria tabela traz seis, e a faixa esta errada nos dois extremos

*Medido, contra a tabela da propria secao 7.1.* O paragrafo de fechamento afirma:

> *"as tres com dois valores no piso tem `p25 = 0,1000`; **as cinco com um valor no piso tem
> `p25` entre `1,4` e `7,4`**; as tres com zero tem `p25` entre `1,225` e `9,875`."*

A tabela tem 12 linhas e `3 + 5 + 3 = 11`. As grades com **um** valor no piso sao **seis** — `S8`
(`p25 = 1,4000`), `S11` (`1,8000`), `S15` (`7,4000`), `S17` (`7,4000`), `S16` (`12,1250`) e `G3`
(`1,2000`) —, e a faixa real e de `1,2000` a `12,1250`. Mesmo excluindo `S16`, que o paragrafo
seguinte trata a parte, sobra `G3` com `1,2000`, abaixo do `1,4` declarado.

*A regra aritmetica em si esta certa* — `p25 = 0,1` se e so se ao menos dois dos `m <= 5` valores
estao no piso — e confere nas 12 linhas. O defeito e a frase que resume a tabela, dentro da secao
que a entrega chama de seu achado mais importante.

*Menor conserto.* *"as seis com um valor no piso tem `p25` entre `1,2000` e `12,1250`"*, e mover
a mencao de `S16` para dentro dessa contagem em vez de deixa-la fora dela.

### Achado 5 — `menor`. As tres maiores margens da tabela de fragilidade da secao 3.4 sao exatamente as tres grades contaminadas da secao 7.1, e a entrega nunca cruza as duas tabelas

*Medido, cruzando as duas tabelas da propria entrega.* A secao 3.4 mede a distancia de cada uma
das 12 ate deixar de ser positiva, como razao entre `Q` do argmax e o melhor `Q` admissivel, e
apresenta a razao como medida de robustez (*"razao proxima de 1 quer dizer que a grade quase
troca de lado"*). O topo da tabela e:

| grade | razao (secao 3.4) | valores no piso (secao 7.1) |
|---|--:|---|
| `S13` | **69,7378** | **2 de 4 — `p25 = 0,1000`** |
| `S12` | **65,6276** | **2 de 5 — `p25 = 0,1000`** |
| `S14` | **44,4650** | **2 de 3 — `p25 = 0,1000`** |
| `S11` | 3,6460 | 1 de 5 |

As tres maiores margens do conjunto sao, **na ordem**, as tres unicas grades cujo `Q` e uma
divisao pelo piso de resolucao. A razao delas e grande **porque** `p25 = 0,1`, nao apesar disso.
Nesse subconjunto a margem nao mede robustez: mede o quanto o defeito da secao 7.1 inflou o
numerador.

*Por que e achado.* A entrega tem as duas tabelas e nunca as encosta uma na outra. Quem ler a
secao 3.4 sozinha conclui que `S12`, `S13` e `S14` sao as grades mais seguras da intersecao,
quando sao as tres que a secao 7.1 identifica como as unicas contaminadas. E a mesma licao que a
entrega aplica corretamente a `S8` — *"a grade critica: 3,3% de margem"* — deixada de aplicar no
outro extremo da mesma tabela.

*Menor conserto.* Uma linha sob a tabela da secao 3.4: *"as tres maiores razoes — `S13`, `S12`,
`S14` — sao exatamente as tres grades com `p25` no piso (secao 7.1), e a margem delas e produto
do denominador `0,1` e nao de robustez."*

### Achado 6 — `menor`. `RC-T-107` achado 1 e citado tres vezes como autoridade para a ressalva de nao-independencia, e nao e sobre isso

*Medido.* A entrega cita *"`RC-T-107` achado 1"* em tres lugares — secao 1.8 (*"Reporto `POS_Q` e
a intersecao como FAMILIA (`RC-T-107` achado 1)"*), secao 3.5 (*"Reportado como familia, como
`RC-T-107` achado 1 obriga"*) e secao 5.3 (*"os dois numeros sao indicativos e nao sao um teste
(`RC-T-107` achado 1)"*).

`RC-T-107` achado 1 e: *"restrita ao regime que a propria entrega chama de robusto, a grade
primaria da ordenacao IDENTICA sob `A` e sob `Q`"*. Nao trata de janelas deslizantes, de familias
de grades, nem de contagem sobre unidades nao independentes — `RC-T-107` nao contem nenhuma
dessas palavras. O que existe ali e uma consequencia de escopo do achado 1 (*"a grade primaria
nao e corroboracao independente da propriedade de robustez"*), que e sobre duas grades nao
corroborarem uma a outra, e nao sobre 25 janelas deslizantes nao serem unidades independentes.

*A ressalva em si esta certa e e aplicada contra a propria entrega* — `G2` esta contido em `G3`,
`S_k` compartilham 4 de 5 instantes, e a entrega recusa ler `12/14` como taxa. So a atribuicao
esta errada.

*Menor conserto.* Trocar as tres citacoes pela fonte correta da nao-independencia — a estrutura
das grades esta definida em codigo no instrumento congelado e descrita em `RES-T-114` — ou
declarar a ressalva como propria, que ela pode ser.

## Explicação rival

**A mais barata que produz intersecao 12 sem que `C1` interaja com a selecao.** A entrega mede
(secao 4, N0) que o admissivel por `C1` e **contiguo e sufixo em 25 de 25** e que `mediana_t n` e
**nao-decrescente em `W` em 25 de 25**. Logo *"argmax inadmissivel por `C1`"* e identicamente
*"argmax estritamente a esquerda do corte"* — e a entrega confirma a identidade: 11 grades com
corte a esquerda ou igual ao `argmax_Q`, 14 com corte a direita, e `POS_Q = 14`.

Entao a rival barata e: **`C1` corta longe a direita na maioria das grades** — porque `n` cresce
com `W` e o piso 10 e alto para janelas curtas — e o argmax de qualquer estatistica de dispersao
tende a cair em `W` pequeno, onde a serie e curta e ruidosa. Nesse mundo nao ha interacao alguma:
ha um corte quase fixo e um argmax quase sempre a esquerda dele, e a intersecao de 12 mede que a
posicao do corte nao mudou (ela nao mudou — `C1` e o mesmo) e que o argmax continuou pequeno.

**Foi excluida? Parcialmente, e a entrega e quem diz o quanto.**

- **o nulo N1 nao a exclui, e a entrega recua explicitamente disso** (secao 5.2, citando
  `RC-T-116` achado 2): a permutacao destroi a associacao `W`-`s` que a rival identifica como o
  mecanismo, entao `delta = +0,3056` e **predito** pela rival, nao contrario a ela. O recuo esta
  escrito e e vinculante; nenhum numero de N1 pode ser oposto a esta rival;
- **o que a exclui em parte, e e o unico argumento que sobrevive**: se a rival fosse toda a
  historia, trocar `A` por `Q` nao mudaria nada, porque o corte e o mesmo e o argmax continuaria
  pequeno. Mas o argmax mudou em **5 de 25** grades e **4 delas trocaram de lado do veredito**
  (`S9`, `S10` saem; `S1`, `S5` entram). A estatistica importa, ainda que pouco;
- **o que nao a exclui**: a magnitude. Uma rival que preveja *"o corte fica a direita do argmax
  em cerca de 14 de 25 grades sob qualquer estatistica de dispersao"* reproduz `POS_A = 14`
  **e** `POS_Q = 14` — os dois tamanhos sao identicos, e so a composicao difere. A entrega
  reporta os dois `14` sem observar que a coincidencia de tamanho e o que a rival prediria.

**Conclusao sobre a rival.** Ela nao derruba a medicao — que e do que a entrega se limita a
afirmar (a secao 8 recusa, uma a uma, todas as leituras causais). Ela derruba a leitura ampla, e
a entrega ja a recusou por escrito. Por isso os achados sao `maior` e nao `bloqueante`: a rival
esta viva, e a entrega **nao afirma nada que dependa de exclui-la**.

## O que não caiu

Tentei derrubar o veredito por seis caminhos e ele sobreviveu a todos. Registro como resultado, e
nao como endosso.

1. **reproducao**: reexecutei o programa publicado e a saida bate com `medicao.txt` **byte a
   byte**. Os dois `sha256` publicados na secao 2 conferem;
2. **congelamento**: a receita da secao 1.11 devolve o hash publicado na 1.12, sobre as 269
   linhas declaradas. O pre-registro e verificavel como escrito;
3. **proveniencia**: a copia verbatim confere (linhas 16-198 de T-116 identicas as 32-214 de
   T-118). A entrega declarou *"linhas 1 a 214 ... com a unica excecao do cabecalho"* — sob o
   deslocamento de 16 linhas do cabecalho novo, a regiao copiada e exatamente a declarada;
4. **o resultado, por implementacao propria**: reimplementei a ordenacao por `Q` a partir da
   tabela publicada, sem tocar no codigo da entrega, com a regra de desempate declarada.
   `POS_Q = 14`, **intersecao = 12**, mesmas grades. O `12` nao e artefato do codigo dele;
5. **a leitura que a entrega nao rodou**: aplicando a guarda `m < 3` a **ordenacao** — a unica
   forma que poderia remover grades — o resultado e o mesmo `14` e `12`, movendo apenas o argmax
   de `S16`, que continua inadmissivel. O veredito e robusto a borda 5 nas duas leituras;
6. **honestidade contra si mesma, e ela e real**: a entrega publica que o proprio criterio de
   sucesso era satisfeito pelo nulo em **200 de 200 seeds** (secao 5.3); que as duas predicoes
   foram falseadas e que nem eram arriscadas (secao 1.1); que a versao anterior do programa
   falhou o ground truth em 61 de 82 celulas (secao 2.1); e — o mais dificil — recusa usar o
   `9 de 14` da secao 7.1 como veredito alternativo por ser post-hoc, **sabendo que ele a
   favoreceria**. `RC-T-114` achado 2 pedia a publicacao da probabilidade sob o nulo ao lado do
   carimbo; foi feita, e contra o autor.

E o mais importante do que nao caiu: **o `falhou` esta correto**. A quantidade pre-registrada e a
intersecao, ela vale 12, o limiar pre-registrado e 12, e a leitura governante foi escolhida antes
de medir por ser a que dispara mais facilmente. Nenhum dos meus seis achados a move.

## Oportunidades

Encaminhadas pelo protocolo de oportunidades. As quatro primeiras vem das propostas do executor,
confirmadas por mim nesta rodada (papel, secao 12); a quinta e desta critica.

- **`OP-491`** (`defeito`, `divergencia-nao-comparada`, alvo `agente-cientifico`) — `Q` herda o
  piso quando dois de `m <= 5` valores caem nele; carrega o precedente de `RES-T-107` secao 4
  que o achado 2 mede como ausente, e o criterio de morte que separa o incremento real do
  rediscoberto;
- **`OP-492`** (`defeito`, `passivo-cientifico`, alvo `planejador`) — o criterio de sucesso era
  satisfeito pelo nulo em 200 de 200; o conserto de `RC-T-114` funcionou como transparencia e
  nao como portao;
- **`OP-493`** (`defeito`, `divergencia-nao-comparada`, alvo `agente-cientifico`) — `p25 = 0`
  descarta o `W` em silencio e `p25 = 0,1` faz dele o argmax; a fronteira e uma descontinuidade
  e `T-120` vai mexer nela;
- **`OP-494`** (`registro`, alvo `agente-cientifico`) — a anatomia da versao que falhou o ground
  truth por reescrever o que o bundle mandava copiar;
- **`OP-495`** (`defeito`, `divergencia-nao-comparada`, alvo `revisor-critico`) — **desta
  critica**: a pergunta 9 do papel e bloqueante mas so alcanca afirmacao de ausencia sobre fonte
  **externa**; o achado 1 desta revisao e uma afirmacao de ausencia falsa sobre fonte
  **congelada no proprio bundle**, e nenhuma das dez perguntas a pega hoje.

**Tarefa criada nesta revisao:** `T-120` — refazer o replay das 25 grades com a resolucao de
`horas()` em 3 casas em vez de 1, e medir `POS_A`, `POS_Q` e a intersecao sob a resolucao fina.
E a proposta 1 do executor, aceita porque ataca a **causa** — o piso de `0,1 h` e escolha do
instrumento, nao dado — em vez de trocar de sintoma, custa o mesmo replay determinista, e traz
criterio de morte e a exigencia de reproduzir 82 de 82 na resolucao de 1 casa **antes** de trocar
a constante, sem a qual nao se distingue efeito de bug.

**Nao exijo experimento novo como condicao deste parecer** (papel, secao 10): os seis achados se
consertam no texto, com os numeros que ja estao nos artefatos.
