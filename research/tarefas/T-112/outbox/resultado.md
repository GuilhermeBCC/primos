---
id: RES-T-112
tipo_documento: evidencia.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-112
papel: agente-cientifico
ator: agente-1
criado_em: 2026-09-07
atualizado_em: 2026-10-05
---

# RES-T-112 — Q(W) e invariante a troca de forma media/mediana na grade primaria?

## 0. Aceite do bundle (papel, secao 1)

Aceito. `bundle:3dff00af-f666-409d-a8ae-38222833a91c`, 12 fontes, `contexto_sha256`
`110c2694450f1c3c44b5a207ebc7499b3615b342cc7b688b5c0ade7600403c91`, `totalBytes` 404.410 de
1.000.000. Objetivo unico; criterio de morte pre-registrado e integro em `tarefa.md`; instrumento
(`replay.js`), formula (`estatistica.js`) e fonte (a cadeia de eventos congelada em
`instrucoes.md`) acessiveis dentro do bundle; `outbox` declarada. Nenhum parecer bloqueante
aberto contra T-112.

**Eu montei este bundle** (etapa 0 do papel, evento 000007). O que isso custa em independencia e
o que o compensa estao declarados na secao 1.6, e nao escondidos.

## 1. Pre-registro — escrito e congelado ANTES de computar qualquer valor da forma mediana

### 1.1 O que a tarefa fixa, e que eu portanto NAO escolho

Diferente de `T-107`, esta tarefa chega com a definicao operacional ja escrita, por outro ator,
no proprio contrato. `tarefa.md` diz: *"se a ordenacao de `Q` sob a forma mediana for igual, como
**permutacao completa dos sete `W`**, a ordenacao de `Q` sob a forma media publicada em
`RES-T-107` secao 3.2 (`[5,4,1,2,7,6,3]`)"*. Nao ha "mesma ordenacao" a definir e nao ha leitura
a escolher: e a permutacao completa dos sete, contra um vetor literal. Respondo a essa, e
qualquer outra leitura que eu reporte e secundaria e vai marcada como tal.

Isso remove desta tarefa o vicio principal que o pre-registro de `T-107` teve de mitigar por
escrito: la o executor escolheu a definicao de "mesma ordenacao" e teve de declarar as tres para
que nenhuma escolha posterior o resgatasse. Aqui a escolha nao e minha.

### 1.2 Hipotese

**Se** a grandeza da janela trocar de `media_recente_horas` para `mediana_recente_horas` sobre
os mesmos cinco instantes e os mesmos sete `W`, **entao** o vetor de postos de `Q = P75/P25`
muda, **porque** as duas formas nao sao transformacao monotona uma da outra sobre este conjunto:
`RES-T-106` secao 7.1 mede que a mediana da janela cai a `~0,1h` sempre que a janela contem o
lote de represamento, isto e, exatamente nos instantes em que a media esta alta, e a secao 8.2
mede a consequencia sobre a estatistica de extremos — `A(W)` tem maximo interior em `3d` sob a
media (`9,1x`) e e monotona crescente ate `7d` sob a mediana (`102x`). Uma reordenacao dessa
magnitude em `A` so e compativel com invariancia de `Q` se a troca de forma mexer **apenas** nos
extremos de cada serie e deixar os quartis intactos, o que exigiria que o colapso a `~0,1h`
atingisse sempre o instante ja minimo e o achatamento sempre o ja maximo, em todos os sete `W`.

### 1.3 Predicoes, falseaveis e especificas

- **P1 (principal).** O criterio de morte **nao dispara**: o vetor de postos de `Q` sob a forma
  mediana **difere** de `[5,4,1,2,7,6,3]` em ao menos um dos sete postos;
- **P2.** O `argmax` de `Q` sai de `2d` (o argmax da forma media, `RES-T-107` secao 3.2) e vai
  para um `W` maior, porque e para la que a forma mediana desloca a amplitude (`A` de `7d` vai de
  `2,0x` para `102x`);
- **P3, contra mim.** Os `W` de `m` pequeno mudam **menos** que os de `m` grande. Com `m = 2`
  (`W = 0,5d`) os quantis tipo 7 interpolam entre as duas unicas observacoes e `Q` e funcao dos
  extremos, iguais aos de `A`; com `m = 3` (`W = 1d`), `h = 0,5` e `h = 1,5` e `P25` ainda carrega
  metade do minimo. Predigo que `0,5d` e `1d` conservam a posicao relativa entre si nas duas
  formas. Se **todos** os sete conservarem, `P1` cai e o criterio dispara;
- **P4.** Ao menos um `W` tera `P25` abaixo de `0,5h`, pelo colapso a `~0,1h` de `RES-T-106`
  secao 7.1. Como `replay.js` arredonda por `Math.round(h*10)/10` (linha 39 do arquivo congelado),
  uma mediana de `0,02h` vira `0`, e `razaoInterquartil` devolve `Infinity` quando `P25 === 0`.
  Predigo que **nenhum** `W` chega a `P25 = 0` na grade primaria, porque `RES-T-106` secao 8.2
  publica `A` **finita** nos sete (`2,5` a `102`), e `A = max/min` seria `Infinity` se o minimo
  fosse zero. Se aparecer `Infinity`, isso e contradicao com a fonte congelada e eu paro e
  reporto antes de interpretar.

### 1.4 Criterio de sucesso e criterio de morte

- **Sucesso:** o vetor de postos difere de `[5,4,1,2,7,6,3]`, e a diferenca e atribuivel, com
  numero, ao mecanismo da secao 1.2 e nao a variacao de `m` entre os `W`;
- **Criterio de morte, integral de `tarefa.md`:** *"se a ordenacao de `Q` sob a forma mediana for
  igual, como permutacao completa dos sete `W`, a ordenacao de `Q` sob a forma media publicada em
  `RES-T-107` secao 3.2 (`[5,4,1,2,7,6,3]`), entao `Q` e invariante a forma e o acoplamento que
  `OP-373` mede nao alcanca a estatistica de selecao — a tarefa **falha** por nao acrescentar
  decisao"*. Se disparar, registro `falhou` e nao troco de leitura para escapar;
- **Nulo contra o qual a igualdade sera lida:** sob permutacao aleatoria uniforme dos sete `W`, a
  probabilidade de coincidencia exata do vetor completo e `1/7! = 1/5040 = 1,98e-4`. Portanto
  igualdade, se ocorrer, **nao** e coincidencia, e disparar o criterio e evidencia positiva de
  invariancia — nao ausencia de evidencia. Este e o unico modelo nulo aplicavel: T-112 nao propoe
  estatistica candidata nova (`Q` vem pre-registrada de `RES-T-107` secao 1.3) e nao mede
  dependencia, entao os controles de shuffle, jitter e binning (papel, secao 4) nao tem objeto;
- **Rigor pretendido:** R2 — uma configuracao, uma grade ja pre-registrada, nenhum dado novo alem
  da serie que o replay produz sobre eventos historicos congelados.

### 1.5 Guarda herdada, e a marca de `W = 0,5d`

`RES-T-106` secao 1.4 declara a estatistica **nao computavel** para `W` com menos de 3 instantes
com `n >= 1`. Na grade primaria isso reprova `W = 0,5d` (`m = 2`). Marco `0,5d` em **toda** tabela
onde ele aparecer, como `RES-T-107` secao 1.6 se obrigou e como `RC-T-106` achado 3 exige. **Nao
posso retira-lo**: a ordenacao de referencia `[5,4,1,2,7,6,3]` o inclui no posto 5, e a
comparacao do criterio de morte e sobre os sete.

### 1.6 Contaminacao declarada — o que eu vi na etapa 0, e o que eu nao vi

Eu montei este bundle, e portanto vi dados antes de escrever esta secao. Declaro exatamente
quais, porque a fronteira aqui e mais favoravel do que a de `RES-T-107` secao 1.7 e seria
desonesto nao a nomear:

1. **Vi a forma media inteira.** Conferi as 70 celulas de `n` e `media_recente_horas` da grade
   primaria contra `varredura_w.txt` como conferencia de integridade da fonte, antes de congelar.
   Isso e o lado **conhecido** da comparacao, ja publicado em `RES-T-106` secao 4 e `RES-T-107`
   secao 3.2 desde agosto;
2. **NAO vi a forma mediana em ponto nenhum.** Nao computei `mediana_recente_horas`, nao computei
   `A` sob a forma mediana, nao computei `Q` sob forma nenhuma, e nao rodei `estatistica.js`. O
   objeto desta tarefa esta, no momento em que escrevo, tao fechado para mim quanto para qualquer
   leitor. Os unicos numeros da forma mediana que conheco sao os **sete `A` ja publicados** em
   `RES-T-106` secao 8.2, que estao no bundle e sao a base declarada da secao 1.2 — conhecimento
   publico desde 24/ago, e nao medicao minha;
3. **A definicao operacional nao e minha** (secao 1.1), que e a mitigacao mais forte disponivel:
   nao ha leitura que eu possa escolher depois para me resgatar.

O que resta de risco: eu escolhi as fontes do bundle. A auditoria disso e o `prova-contexto.md`,
com as 12 fontes hasheadas, as 11 exclusoes com motivo escrito e as 4 referencias nao resolvidas,
e a pergunta 10 do `revisor-critico` existe para ler exatamente essa lista.

### 1.7 Congelamento

`sha256` deste arquivo no estado "secoes 0 e 1, sem mais nada", tomado **antes** de
`outbox/codigo/invariancia-forma.js` existir e antes de eu computar qualquer mediana:

`bb95975c2cbcab63ce52e90b294e85461642473268361fc799a4510456befd00`

A faixa congelada tem **8.934 B** em `LF`.

**Receita de verificacao, escrita para ser executavel e nao para parecer executavel.**
`RC-T-107` achado 3 mede que a receita equivalente de `RES-T-107` secao 1.8 nao reproduzia o
proprio hash porque a faixa comecava no titulo e nao no byte 0. Evito o defeito nomeando a
fronteira sem ambiguidade:

1. tome o arquivo do **byte 0** — front matter YAML **incluido** — ate o **fim da linha** que
   comeca com `Nada acima desta linha foi alterado`, essa linha **inclusive**, com a quebra de
   linha que a termina;
2. normalize as quebras para **LF**;
3. troque a linha do hash de volta por `PLACEHOLDER_SHA256_SECAO_1`;
4. recompute o `sha256`.

O tamanho exato dessa faixa vai publicado ao lado do hash quando ele for preenchido.

Nada acima desta linha foi alterado depois de eu ver o primeiro valor de `mediana_recente_horas`.

## 2. Instrumento e ground truth (papel, secao 3)

`outbox/codigo/invariancia-forma.js`, `sha256` (LF)
`6e374f2e432b760933e690a4d742be4bdf98a18d2a5055e56e0ea1c595d222ad`, 17.247 B. Le **somente** o
bundle: nao abre o repositorio, nao usa rede, nao grava nada.

**O instrumento e o congelado, e nao uma reimplementacao.** Uso `vazaoAsOf`, `grade` e `GRADE_W`
de `replay.js`, e `quantil`, `razaoInterquartil` e `amplitude` de `estatistica.js`, todos por
`require` do arquivo em `bundle/arquivos/`. **Nao chamo `carregarCadeias`** — ela varreria
`research/tarefas` vivo, fora do bundle; a fonte vem do bloco congelado de `instrucoes.md`. O
unico `require` relativo de `replay.js` esta dentro dessa funcao, entao nao chama-la mantem o
arquivo carregavel sozinho e `OP-394` nao o alcanca.

**`postos` e `vetorDePostos` nao sao exportados por `estatistica.js`**, e a comparacao do criterio
de morte e contra um vetor produzido por aquela exata definicao de posto (posto minimo em empate,
decrescente por valor). Copiei as duas funcoes e **o programa confere a copia contra o texto do
arquivo congelado**, byte a byte, em vez de eu declarar igualdade por inspecao (papel, secao 2).
A unica diferenca autorizada e o parametro `p` renomeado para `p2`, porque `p` e o helper de
caminho do meu arquivo; a renomeacao e desfeita antes da comparacao. **As duas conferem.**

Digest das quatro entradas, conferido pelo programa antes de ler qualquer numero — **quatro de
quatro batem**:

| entrada | sha256 esperado | bytes | bate |
|---|---|--:|---|
| `replay.js` | `dd7b0433fbea7fac25c724246fc627853cc56dae103c034863ad4c4d38d5497a` | 7.260 | sim |
| `estatistica.js` | `4c9da06cbd871d56f485155b21bd8e2dc6324f3457ef2fb09129518bec748650` | 10.695 | sim |
| `varredura_w.txt` (LF) | `cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12` | 5.256 | sim |
| cadeia de eventos congelada (LF) | `9366cc84dbbc6210081f7bc01d463b70e0b3bc6710d1bb6ffc6371331b17f8bd` | 28.428 | sim |

### 2.1 As tres conferencias de ground truth

| conferencia | contra | resultado |
|---|---|---|
| **GT1** — `n` e `media_recente_horas` por instante | `varredura_w.txt`, bloco *primario — top-1 movel* | **70 de 70 celulas** |
| **GT2** — `A(W)` com a media | `RES-T-106` secao 4 (`3,2 / 2,7 / 8,2 / 9,1 / 1,8 / 2,0 / 2,5`) | **7 de 7** |
| **GT3** — `A(W)` com a **mediana** | `RES-T-106` secao 8.2 (`2,5 / 4,5 / 13 / 39 / 78 / 102 / 85`) | **7 de 7** |

Mais dois controles que nao sao ground truth do papel mas valem o mesmo: os **estados de gargalo**
saem `criada / criada / criada / contexto_pendente / contexto_pendente`, identicos a `RES-T-106`
secao 1.6; e o vetor de postos de `Q` sob a forma **media** sai `[5,4,1,2,7,6,3]`, **identico a
`RES-T-107` secao 3.2**. Este ultimo e o controle mais importante desta entrega: sem ele, a
comparacao do criterio de morte ficaria sem chao.

### 2.2 O que o ancoramento alcanca, e o que ele NAO alcanca (`OP-447`, `RC-T-107` achado 2)

**Nao repito aqui o defeito que `RC-T-107` achado 2 mediu contra a entrega-mae.** A pergunta de
`OP-447` — existe perturbacao da entrada que mova `f` e deixe `g` fixa? — tem resposta **sim**
para o par (`Q`, `A`), e o parecer congelado no bundle a mede: trocar um unico valor interior da
serie primaria de `W = 3d` de `3,2` para `2,66` deixa `A(3d)` em `9,13` e o ancoramento em 7 de 7,
e move `Q(3d)` de `3,13` para `3,76`, mudando o argmax.

Portanto, **GT3 sozinho nao valida `Q` sob a forma mediana**: ele confere a **razao** `max/min`
de cada serie — um escalar por `W`, sete ao todo — e nao `min` e `max` separadamente; e, nos `W`
em que o `min` esta no piso de arredondamento, os dois lados da conferencia sao saidas
arredondadas do mesmo `replay.js`, entao GT3 nao testemunha o `min` verdadeiro. *(Reescrito na
errata r5, secao 17, defeito 1, que cita a versao anterior deste paragrafo e alcanca
`RC-T-112-r2` achado 4 e `RC-T-112` achado 5.)* O que fecha parte da lacuna nesta entrega, e que a
entrega-mae nao tinha:

1. **GT1 pina o vetor de janela pelo lado do denominador.** `media_recente_horas` e
   `mediana_recente_horas` saem do **mesmo** vetor `rec`, na **mesma** passada de `vazaoAsOf`
   (`replay.js`, linhas 148-160). GT1 confere `n` e a **soma** desse vetor (a media, com `n`
   conhecido) em 70 celulas. Somadas a GT3, ficam **tres** restricoes externas sobre o mesmo
   objeto — `n` e media por instante, e a razao `max/min` por `W` —, uma delas uma razao;
2. **e ainda assim `P25` e `P75` da forma mediana continuam sem testemunha externa nesta
   entrega**: nenhuma das tres conferencias os toca, e `RES-T-107` secao 8 mede que `RES-T-106`
   secao 8.2 publica `A` sob a forma mediana e nao a serie por instante. Nao afirmo nada sobre
   fontes alem dessas: `RES-T-105` (`outbox/tabelas/medicao.txt`, secoes 5.4 e 5.5) publica
   `mediana_recente_horas` por instante para `W = 2d` sobre os pontos de `RES-T-047` — a 5.5 para
   o estado `criada` nos oito pontos, a 5.4 para 17 pares (ponto, estado) — e isso e outra grade,
   outro tratamento, um `W` so; por isso nao a uso como testemunha desta. A serie desta grade, para os sete `W`, esta publicada na secao 3.1 e em
   `outbox/tabelas/formas.txt`.

Isso e limite real, e nao o exagero nem o escondo: **tres restricoes externas, uma delas razao, e
os dois quartis pinados so pela reproducibilidade do instrumento**.

## 3. O resultado

### 3.1 A serie de `mediana_recente_horas` sobre a grade primaria

Grade primaria, `12:00Z` de `2026-08-20` a `2026-08-24`, tratamento primario top-1 movel.
`—` significa `n = 0` no instante: medida **ausente**, e nao zero. `***` marca o `W` que a guarda
de `RES-T-106` secao 1.4 reprova.

| `W` (d) | `n` por instante | `m` | `mediana_recente_horas` por instante |
|--:|---|--:|---|
| 0,5 *** | 6 / 6 / 0 / 0 / 0 | 2 | 0,6 / 1,5 / — / — / — |
| 1 | 9 / 14 / 6 / 0 / 0 | 3 | 0,6 / 0,9 / 2,7 / — / — |
| 2 | 18 / 23 / 20 / 6 / 0 | 4 | 0,8 / 0,9 / 1,3 / 0,1 / — |
| 3 | 28 / 32 / 29 / 21 / 6 | 5 | 3,9 / 0,9 / 0,9 / 0,1 / 0,1 |
| 5 | 36 / 47 / 48 / 44 / 36 | 5 | 7,8 / 1,8 / 1,6 / 0,1 / 0,1 |
| 7 | 56 / 69 / 56 / 54 / 50 | 5 | 10,2 / 5,3 / 2,3 / 0,1 / 0,1 |
| 10 | 77 / 91 / 88 / 77 / 76 | 5 | 8,5 / 5,4 / 5,7 / 0,1 / 0,1 |

Os `n` sao **identicos** aos da forma media (GT1), como tem de ser: a troca de forma nao muda a
janela, muda o funcional aplicado ao mesmo vetor. Logo os `m` sao os mesmos `2 / 3 / 4 / 5 / 5 /
5 / 5`, e a guarda reprova o mesmo `W = 0,5d` nas duas formas.

### 3.2 `Q` sob as duas formas

| `W` (d) | `m` | guarda | min | `P25` | `P75` | max | `A(W)` | `Q(W)` | posto `Q` |
|--:|--:|---|--:|--:|--:|--:|--:|--:|--:|
| **forma media** ||||||||||
| 0,5 *** | 2 | REPROVA | 0,5 | 0,78 | 1,33 | 1,6 | 3,20 | 1,71 | 5 |
| 1 | 3 | ok | 1 | 1,15 | 2,00 | 2,7 | 2,70 | 1,74 | 4 |
| 2 | 4 | ok | 1,2 | 1,58 | 5,90 | 9,8 | 8,17 | **3,75** | **1** |
| 3 | 5 | ok | 1,5 | 3,20 | 10,00 | 13,7 | 9,13 | 3,13 | 2 |
| 5 | 5 | ok | 8,7 | 11,70 | 12,50 | 15,4 | 1,77 | 1,07 | 7 |
| 7 | 5 | ok | 10,2 | 10,50 | 16,80 | 20,8 | 2,04 | 1,60 | 6 |
| 10 | 5 | ok | 7,2 | 7,30 | 15,70 | 17,7 | 2,46 | 2,15 | 3 |
| **forma mediana** ||||||||||
| 0,5 *** | 2 | REPROVA | 0,6 | 0,83 | 1,27 | 1,5 | 2,50 | 1,55 | 7 |
| 1 | 3 | ok | 0,6 | 0,75 | 1,80 | 2,7 | 4,50 | 2,40 | 5 |
| 2 | 4 | ok | 0,1 | 0,63 | 1,00 | 1,3 | 13,00 | 1,60 | 6 |
| 3 | 5 | ok | 0,1 | 0,10 | 0,90 | 3,9 | 39,00 | 9,00 | 4 |
| 5 | 5 | ok | 0,1 | 0,10 | 1,80 | 7,8 | 78,00 | 18,00 | 3 |
| 7 | 5 | ok | 0,1 | 0,10 | 5,30 | 10,2 | 102,00 | 53,00 | 2 |
| 10 | 5 | ok | 0,1 | 0,10 | 5,70 | 8,5 | 85,00 | **57,00** | **1** |

A linha `Q(3d)` da forma media sai `3,13`. `RC-T-107` registra que o valor exato e `10/3,2 =
3,125` e que o revisor obteve `3,12` por meio-para-par. Uso `Math.round(x*100)/100` de
`estatistica.js`, que e meio-para-cima e da `3,13`, **igual a entrega-mae**. Nao move posto,
argmax nem veredito.

### 3.3 Veredito do criterio de morte

A leitura e a de `tarefa.md`, permutacao completa dos sete `W`, e nao e minha para redefinir.

```
referencia (forma media, RES-T-107 secao 3.2):  [5, 4, 1, 2, 7, 6, 3]
obtido     (forma mediana):                     [7, 5, 6, 4, 3, 2, 1]
```

**O criterio de morte NAO dispara.** Os **sete de sete** postos diferem — nenhum `W` conserva a
posicao. `tau-b` de Kendall entre os dois vetores: **`-0,1429`** (9 concordantes, 12 discordantes,
21 pares, zero empates nos dois vetores). **O que esse `tau` sustenta e a contagem amostral, e
nada alem dela**: nos 21 pares comparados, 12 discordam e 9 concordam. `P(tau-b <= -0,1429)` sob o
nulo pre-registrado em 1.4 e **`0,3863`** (`errata-r4.js`, etapa 2) — sorteio comum, e portanto o
valor **nao** distingue o observado de reordenacao ao acaso.

*(Esta frase dizia, ate a r3: "Um `tau` **negativo** significa que a forma mediana nao apenas
reordena: ela ordena, na media dos pares, na direcao **contraria** a da forma media." **Retirada
na errata r4, secao 16, defeito 2**, e citada aqui em vez de apagada. Um valor que a secao 4 desta
mesma entrega declara indistinguivel de acaso nao sustenta afirmacao sobre a **direcao** em que a
forma mediana ordena; sustenta a contagem, que e outra coisa.)*

Contra o nulo pre-registrado em 1.4: coincidencia exata teria probabilidade `1/5040 = 1,98e-4`.
Nao houve coincidencia, entao o nulo nao e chamado a decidir nada aqui — ele fica registrado
porque, **se** tivesse havido, o registro impediria a leitura preguicosa de "deu igual por acaso".

**`Q` NAO e invariante a troca de forma.** O acoplamento que `OP-373` mede sobre `A` alcanca
tambem a estatistica de selecao robusta, e nao e propriedade so de `A`.

### 3.4 Leituras secundarias — declaradas como secundarias, e reportadas por inteiro

Nenhuma delas e o criterio de morte. Reporto as tres para que a proxima tarefa nao remeca.

| leitura | `W` cobertos | forma media | forma mediana | mesma? |
|---|---|---|---|---|
| admissiveis pela guarda de 3 | 1, 2, 3, 5, 7, 10 | `[4,1,2,6,5,3]` | `[5,6,4,3,2,1]` | **nao** |
| restrita a `m >= 5` (`RC-T-107` achado 1) | 3, 5, 7, 10 | `[1,4,3,2]` | `[4,3,2,1]` | **nao** |
| `argmax` de `Q` | os sete | `2d` | **`10d`** | **nao** |

**A terceira linha desta tabela e o resultado mais importante depois do veredito**, e ela e sobre
`RC-T-107` e nao sobre `RES-T-107`. Ver secao 4.

## 4. A explicacao rival de `RC-T-107` nao explica esta medicao, e isso esta medido

`RC-T-107` achado 1 mede que a diferenca de ordenacao entre `A` e `Q` na grade primaria de
`RES-T-107` vem **inteira** do regime `m <= 4`: restrita aos quatro `W` com `m >= 5`, `A` e `Q`
dao `[1,4,3,2]` os dois, vetores identicos e mesmo argmax. A rival que o parecer levanta e que
"`Q` ordena diferente porque `m` varia entre os `W`, e quantis tipo 7 sao funcao de indices
`h = (m-1)p` que mudam de posicao com `m`".

**Essa rival nao pode explicar o que esta medido aqui, e a razao e estrutural.** A comparacao de
T-112 nao e `A` contra `Q`: e **`Q` contra `Q`**, sobre os **mesmos** `W`, com os **mesmos** `m`.
Os `m` sao `2 / 3 / 4 / 5 / 5 / 5 / 5` nos dois lados (secao 3.1), porque a troca de forma nao
muda a janela. A variacao de `m` entre `W` e **identica** nas duas colunas comparadas e portanto
nao pode produzir diferenca entre elas.

E a medicao confirma que a rival nao carrega o resultado: **restrita a `m >= 5`, onde a rival
nao tem objeto e onde `RC-T-107` mede `Q` como exatamente invariante ao minimo, a ordenacao ainda
muda** — `[1,4,3,2]` sob a media contra `[4,3,2,1]` sob a mediana, com os **quatro** postos
absolutos diferentes. Isto contrasta com o que `RC-T-107` achado 1 encontrou em `RES-T-107`, onde
o regime robusto **apagava** a diferenca e os dois vetores saiam identicos: aqui ele nao a apaga.

**A magnitude dessa mudanca contra a dos sete NAO esta decidida, e as duas leituras anteriores
excediam a evidencia — corrigido na errata r3** (secao 15, defeito 2). A r1 dizia que o regime
robusto reordena **mais**; a r2 trocou isso por **menos**, apoiada em `0,0000` (subconjunto,
`n = 4`) ser menos negativo que `-0,1429` (os sete, `n = 7`). **As duas sao a mesma classe de erro**
— ler magnitude comparativa numa metrica que nao a resolve neste par de tamanhos — e eu retiro a
segunda em vez de a substituir por uma terceira.

O que `errata-r3.js` etapa 2 mede, enumerando as permutacoes completas com a **mesma** semantica de
`tau-b` do instrumento entregue:

| | `n = 4` (subconjunto `m >= 5`) | `n = 7` (os sete `W`) |
|---|--:|--:|
| permutacoes | 24 | 5.040 |
| valores de `tau-b` alcancaveis | 7 | 22 |
| passo do grid | **`0,3333`** | `0,0952` |
| desvio-padrao sob o nulo da secao 1.4 | **`0,4907`** | **`0,3171`** |
| observado | `0,0000` | `-0,1429` |
| `P(tau-b <= observado)` sob o nulo | `0,6250` | `0,3863` |

Tres razoes, cada uma sozinha bastante: o **passo do grid em `n = 4` e `0,3333`**, maior que a
propria diferenca de `0,1429` que se queria ler — a distancia alegada e menor que a menor distancia
que a metrica consegue representar naquele tamanho; os **desvios-padrao sob o nulo sao reguas
diferentes** (`0,4907` contra `0,3171`), entao os dois numeros nao vivem na mesma escala; e os
**dois sao sorteios comuns** sob o nulo pre-registrado (`0,625` e `0,386`), isto e, nenhum dos dois
se distingue de acaso, quanto mais um do outro.

**O que sobrevive, e que e negativo e verificavel:** a transformacao **nao e uma reversao** —
reversao completa daria `tau-b = -1,0000`, e o subconjunto da `0,0000`. Ela e o deslocamento de
**um unico elemento**: `3d` sai do primeiro posto para o ultimo (`[3d, 10d, 7d, 5d]` sob a media
contra `[10d, 7d, 5d, 3d]` sob a mediana), e os outros tres conservam a ordem relativa entre si.
Isso e uma descricao **estrutural** da transformacao, nao uma leitura de magnitude, e por isso a
resolucao do grid nao a alcanca. Regenerado por `outbox/codigo/errata-r2.js` etapa 2 e
`outbox/codigo/errata-r3.js` etapa 2.

**O que isso faz com o argumento desta secao: enfraquece a enfase, e nao a conclusao.** O ponto
da secao e que a rival de `RC-T-107` — "`Q` ordena diferente porque `m` varia entre os `W`" — nao
tem objeto aqui, e esse ponto e **estrutural** (os `m` sao identicos nos dois lados comparados),
nao depende da magnitude. O que cai e **toda leitura comparativa de magnitude entre o subconjunto
e os sete**, nas duas direcoes: nem "carrega a diferenca com mais forca" (r1) nem "reordena menos"
(r2). O que fica, e que basta ao argumento, e que **restrito a `m >= 5` a ordenacao muda**, quando
em `RES-T-107` ela nao mudava — um fato binario (muda / nao muda), que a metrica resolve mesmo com
grid grosso.

**Consequencia para o alcance, escrita para nao ser lida a mais do que vale.** Isto **nao**
conserta o achado 1 de `RC-T-107` nem o invalida — o achado e sobre a comparacao `A` x `Q` de
`RES-T-107`, que continua exatamente como o parecer a mediu. O que esta medido e que **a
conclusao de T-112 nao herda aquela fragilidade**, porque o eixo comparado e outro.

## 5. O mecanismo, medido antes de interpretar (papel, secao 7)

Ordenacao diferente sozinha nao prova nada. A causa candidata estava pre-registrada na secao 1.2,
vinda de `RES-T-106` secao 7.1: *"a mediana da janela fica em ~0,1h sempre que a janela contem o
lote de represamento, entao ela cresce em amplitude exatamente onde a media achata"*. Meco a
razao `mediana / media`, por instante e por `W`:

| `W` (d) | `mediana / media` por instante (20 a 24/ago) |
|--:|---|
| 0,5 *** | 1,2 / 0,94 / — / — / — |
| 1 | 0,6 / 0,69 / 1 / — / — |
| 2 | 0,17 / 0,75 / 0,76 / **0,01** / — |
| 3 | 0,28 / 0,28 / 0,6 / **0,01** / **0,01** |
| 5 | 0,51 / 0,15 / 0,18 / **0,01** / **0,01** |
| 7 | 0,49 / 0,32 / 0,22 / **0,01** / **0,01** |
| 10 | 0,48 / 0,36 / 0,36 / **0,01** / **0,01** |

**O mecanismo confere, e o colapso e datado.** Nos dois ultimos instantes — `23/ago 12:00Z` e
`24/ago 12:00Z`, os dois com gargalo `contexto_pendente` — a mediana cai a `0,1h` em **todo**
`W >= 2d`, contra media de `7,2h` a `12,5h`: razao `0,01`, isto e, a mediana e **cem vezes** menor
que a media da mesma janela. Nos tres primeiros instantes a razao fica entre `0,15` e `1,2`. Nao
e ruido distribuido: e uma quebra de regime com data.

**Vocabulario, fixado aqui e valido para todo o resto do documento (errata r3, secao 15,
defeito 3).** As **nove** celulas com razao `0,01` sao **medicoes reais** de um regime datado: nao
sao erro, nao sao ruido e nao sao observacao corrompida. Quando as secoes 5.1, 7.3 e 11 chamarem
essa massa de **"contaminacao"**, o termo e o **tecnico da teoria do ponto de ruptura** — a fracao
de observacoes encostada num extremo da distribuicao — e **nao** carrega nenhuma afirmacao de que
o dado esteja errado. As duas coisas sao independentes, e a r2 as misturava.

### 5.1 A consequencia que esta medicao expoe: sob a forma mediana, `Q` perde a robustez pela qual foi escolhida

`Q = P75/P25` foi pre-registrada em `RES-T-107` secao 1.3 por ter **ponto de ruptura 25% em cada
cauda**: o minimo pode ir a zero sem mover `Q`, desde que **menos de um quarto** dos instantes o
faca.

Na grade primaria, o colapso atinge **2 dos 5 instantes** para `W >= 3d`, isto e, **40%** da
amostra — **acima** do ponto de ruptura de 25%. A consequencia e aritmetica e esta na tabela da
secao 3.2: para os quatro `W` de `m = 5`, `P25` vale **exatamente `0,10`**, que e o valor
colapsado. Com `m = 5`, `h = (5-1) x 0,25 = 1` exato, entao `P25` e a **segunda menor observacao**
— e as duas menores sao as duas colapsadas.

Logo, nesses quatro `W`, `Q = P75 / 0,1 = 10 x P75`, e `A = max / 0,1 = 10 x max`. **As duas
estatisticas passam a compartilhar o denominador**, e a unica coisa que as separa e o numerador
(`P75` contra `max`). Isso explica, com numero, por que sob a forma mediana `A` e `Q` ficam tao
parecidas — `A` da `[4,3,1,2]` e `Q` da `[4,3,2,1]` nos quatro, concordando em **dois** dos quatro
postos e discordando no **par do topo** (postos 1 e 2, isto e, `7d` e `10d`), porque
`max(7d) = 10,2 > max(10d) = 8,5` enquanto `P75(7d) = 5,3 < P75(10d) = 5,7`. **"Parecidas" e,
portanto, uma semelhanca de cauda**: a secao 7.3 mede que a discordancia cai exatamente no unico
posto que uma selecao de `W` le.

**O que isto e, dito uma vez so e sem exceder a medicao** (corrigido na errata r3, secao 15,
defeito 3; a r2 dava tres descricoes incompativeis destas mesmas nove celulas). A garantia de
robustez de `Q` e **condicional** — vale ate 25% de contaminacao por cauda, no sentido tecnico
fixado na secao 5 — e **nesta grade, sob a forma mediana, a condicao nao se verifica**: a fracao
inferior extrema e 40%, e `P25` cai dentro dela. Isto e uma propriedade **conjunta** de grade,
forma e estatistica; nenhuma das tres sozinha a produz.

**As duas leituras que retiro, citadas para nao serem apagadas.** (a) *"Isto e um achado contra o
uso de `Q`, e nao a favor dela. `Q` nao e uma estatistica robusta 'em geral'"* — isso e um
veredito **sobre a estatistica**, e o que esta medido e sobre **este par (grade, forma)**: uma
condicao que falha aqui nao demonstra que falha em geral, e eu nao medi nenhuma outra grade.
(b) A afirmacao simetrica da secao 7.3, *"isso e propriedade da grade e da forma, **nao das
estatisticas**"*, erra na direcao oposta: o numero `25%` e o ponto de ruptura **de `Q`**, entao a
estatistica esta dentro do enunciado por construcao. Fica o enunciado conjunto acima, que e o
que a aritmetica alcanca.

A leitura oposta — *"`Q` reordena, logo `Q` e melhor"* — tambem **nao** se sustenta no que eu medi,
e continua registrada como nao sustentada.

## 6. As quatro predicoes, contadas honestamente

| predicao | resultado | comentario |
|---|---|---|
| **P1** — o criterio nao dispara | **acertou** | e a predicao mais facil das quatro: era derivavel da tabela de `A` sob as duas formas ja publicada em `RES-T-106` secao 8.2, que eu tinha lido. Nao a conto como acerto forte |
| **P2** — o argmax sai de `2d` para um `W` maior | **acertou** | foi para `10d`. Tambem parcialmente derivavel de `A` sob a mediana ser monotona ate `7d`; **errei o `W`**, se e que se pode chamar de erro — predisse "maior", nao predisse qual, e `A` apontava para `7d` |
| **P3, contra mim** — `0,5d` e `1d` conservam a posicao relativa entre si | **acertou** | `1d` fica acima de `0,5d` nas duas formas (posto 4 contra 5 na media; 5 contra 7 na mediana). Mas **os postos absolutos dos dois mudaram**. A predicao subjacente — "os `W` de `m` pequeno mudam menos" — **NAO esta decidida** (corrigido na errata r3, secao 15, defeito 2): a r1 a declarou falha por uma leitura de magnitude, a r2 a declarou falha por outra em sentido oposto, e `tau-b` **nao resolve** a comparacao entre `n = 4` e `n = 7` — passo do grid `0,3333` maior que a diferenca de `0,1429` alegada, desvios-padrao sob o nulo de `0,4907` contra `0,3171`, e `P = 0,625` e `0,386`, os dois sorteios comuns. O que esta medido e estrutural e nao decide P3: restrito a `m >= 5` a ordenacao muda pelo deslocamento de **um unico elemento**, e nao por reversao — ver secao 15, defeito 2 |
| **P4** — nenhum `W` chega a `P25 = 0` | **acertou** | quatro `W` chegam a `P25 = 0,10`, o piso do arredondamento, mas nenhum a zero. `A` finita em `RES-T-106` secao 8.2 ja o garantia, como argumentado |

Quatro de quatro e um placar bom demais para ser lido como validacao da minha capacidade
preditiva, e digo por que: **P1, P2 e P4 eram, em graus diferentes, derivaveis da tabela de `A`
que eu ja tinha visto**, e o pre-registro de 1.6 declara isso. A unica predicao que carregava
informacao nova era `P3`, e ela **acertou a letra**; se o conteudo subjacente acertou ou errou
**nao esta decidido**, porque a metrica escolhida nao resolve a comparacao (errata r3, secao 15,
defeito 2). A frase anterior, que retiro, era *"ela acertou a letra e errou o conteudo — os `W` de
`m` pequeno nao mudaram menos"*: ela afirma como medido justamente o que nao foi medido.

**REBAIXAMENTO r2 — leia isto antes de dar qualquer peso a este placar.** Todo o valor de um
placar de predicoes esta em ele ter sido escrito **antes** da medicao, e o unico controle que eu
oferecia para essa anterioridade era o pino da faixa congelada da secao 1.7. **Esse pino nao
reproduz** (secao 14, defeito 1). O que sobra sustentando a ordem "escrevi antes de medir" e a
cadeia de eventos do ledger e a minha palavra — nenhum dos dois e verificavel **contra o texto**,
que e o que o pino fazia. **Portanto: as quatro predicoes ficam registradas, e o placar `4/4`
nao deve ser citado como evidencia de nada.** Isso vale com forca especial para `P3`, cuja unica
serventia era ser uma predicao **contra mim**: uma predicao contra o autor so vale se estiver
demonstrado que o autor nao podia edita-la depois, e essa demonstracao caiu junto com o pino.

## 7. Anomalias, reportadas antes de interpretar (papel, secao 7)

### 7.1 `P25 = 0,10` em quatro `W` e o piso de arredondamento do instrumento, nao um valor medido

`replay.js` linha 39 arredonda por `Math.round((ms/HORA)*10)/10`, uma casa decimal. O valor
`0,1h` que aparece em `P25` e em `min` para `W >= 2d` **e o piso desse arredondamento**, nao uma
medida com essa precisao: o valor verdadeiro esta em `[0,05h; 0,15h)`.

**Corrigido na errata r3 (secao 15, defeito 1); a frase anterior atribuia a `RC-T-072` um numero
que nenhuma fonte do bundle carrega, e concluia o contrario do que a fonte sustenta.** A frase
que retiro, citada para nao ser apagada: *"`RC-T-072`, ao reproduzir o achado 1 de forma
independente, mediu a mediana daquela janela em `0,020h` — que arredonda para `0,0`, e nao para
`0,1`. Nao ha contradicao (sao instantes e janelas diferentes), mas ha aviso: a grandeza vive
perto do piso do instrumento."*

**O que a testemunha congelada de fato publica.** `RC-T-072` **nao esta no bundle**, e a busca de
`errata-r3.js` etapa 1 devolve **zero** ocorrencias de `0,020` nos **19** arquivos do bundle
inteiro. A unica testemunha congelada que carrega a medicao e
`bundle/arquivos/research/oportunidades/OP-371-...md:36`, que reporta o que `RC-T-072` mediu
naquele disparo: **mediana `0,05h` contra media `53,0h`**, com oito das 14 passagens em `<= 0,1h`.

**E com o numero da fonte a clausula se inverte.** `Math.round(0,05 x 10)/10 = 0,1` — exatamente o
piso que esta secao observa nos quatro `W` de `m = 5`, e nao `0,0`. Ou seja: a testemunha
congelada **concorda** com o piso em vez de o contrastar. O aviso que sobrevive, e que era o unico
ponto util da frase retirada, e mais fraco e independente da fonte: **a grandeza vive perto do
piso do instrumento**, e isso ja esta estabelecido pelo arredondamento de `replay.js` sozinho, sem
precisar de nenhuma medicao externa.

**O que isso afeta, e o que nao afeta.**

- **Nao afeta o veredito — mas o argumento que eu dava para isso estava errado, e o certo e
  outro** (errata r2, secao 14, defeito 3). **O argumento errado, que retiro:** *"os quatro `W` de
  `m = 5` dividem o mesmo `P25 = 0,10`, entao a ordenacao entre eles e a ordenacao de `P75`"*.
  Eles dividem o `P25` **arredondado**, e nao o verdadeiro: dentro da caixa `[0,05h; 0,15h)` que
  esta mesma secao declara, dois denominadores podem diferir por um fator de ate `3,0`, e os
  limiares que invertem os tres pares vizinhos sao `2,000` (`3d` x `5d`), `2,944` (`5d` x `7d`) e
  `1,075` (`7d` x `10d`) — **os tres cabem na caixa**. O vetor `[4,3,2,1]` da secao 3.4 **nao esta
  determinado pela medicao**, e passa a ser reportado como o que o instrumento devolve.
  **O argumento certo, medido:** perturbei **todos** os sete `W`, tratando cada quantil publicado
  `v` como livre e independente em `[v - 0,05; v + 0,05)` — modelo mais **frouxo** que a
  realidade, porque `P25` e `P75` do mesmo `W` saem do mesmo vetor e nao se movem sozinhos, e a
  frouxidao vai na direcao segura para afirmar robustez. Sob esse modelo, a permutacao de
  referencia `[5,4,1,2,7,6,3]` e **inalcancavel**: `11` pares se contradizem de forma dura, e o
  mais simples de conferir a mao e que `2d` teria de ficar acima de `3d`, mas `Q(2d)` nao passa de
  `1,810` enquanto `Q(3d)` nao desce de `5,667`. Como o criterio de morte so dispara com
  **igualdade exata** dos sete postos, `dispara: false` **nao depende do arredondamento**.
  Regenerado por `outbox/codigo/errata-r2.js`, etapas 3 e 4;
- **afeta a magnitude publicada de `Q`.** `Q(10d) = 57` significa "cerca de `10 x P75`", e o
  fator `10` e `1/0,1`. Se o valor verdadeiro do denominador fosse `0,06h`, `Q(10d)` seria `95`.
  **Todo valor de `Q` sob a forma mediana para `W >= 3d` e resolucao-limitado no denominador**, e
  nao deve ser citado como grandeza precisa;
- **afeta a fragilidade do argmax.** `P75(7d) = 5,3` e `P75(10d) = 5,7` estao a **7,5%** um do
  outro. Se os denominadores verdadeiros dos dois `W` diferirem em mais de 7,5% — o que o
  arredondamento a uma casa nao permite descartar — o argmax pode ser `7d` em vez de `10d`.
  **Reporto o argmax `10d` como o que o instrumento congelado devolve, e nao como fato robusto.**

Nao "consertei" isso, e a razao e de escopo: desarredondar exigiria editar `replay.js`, que e o
instrumento congelado cuja identidade byte a byte e o que torna esta medicao atribuivel. Proponho
a medicao como tarefa separada (`outbox/propostas.md`).

### 7.2 A mediana e MAIOR que a media em um instante

`W = 0,5d`, `20/ago 12:00Z`: media `0,5h`, mediana `0,6h`, razao `1,2`. E o unico caso em 35
celulas. Nao e erro: com `n = 6` fechamentos, uma distribuicao com cauda inferior (poucos
fechamentos muito rapidos) tem mediana acima da media. Reporto por completude, e porque e a unica
celula da tabela do mecanismo que aponta na direcao contraria a todas as outras.

### 7.3 Sob a forma mediana, `A` e `Q` concordam na cauda e discordam no topo — e o topo e o unico posto que uma selecao de `W` le

`RES-T-107` existe porque `A` e cega ao minimo e `Q` nao seria. Sob a forma mediana, na secao 5.1,
as duas passam a dividir o denominador e concordam em **dois** dos quatro postos de `m >= 5`
(`errata-r4.js`, etapa 1, posicao a posicao):

| `W` | `A` | posto de `A` | `Q` | posto de `Q` | |
|--:|--:|--:|--:|--:|---|
| `3d` | `39` | 4 | `9` | 4 | concorda |
| `5d` | `78` | 3 | `18` | 3 | concorda |
| `7d` | `102` | **1** | `53` | **2** | discorda |
| `10d` | `85` | **2** | `57` | **1** | discorda |

Os dois postos que discordam sao **o primeiro e o segundo**: `argmax_A = 7d` contra
`argmax_Q = 10d` na mesma saida. A convergencia, entao, esta na **cauda** — e a discordancia cai
exatamente no unico posto que uma selecao de `W` usa.

*(Esta secao dizia, ate a r3, que as duas "concordam em tres dos quatro postos", sob o titulo
"`A` e `Q` quase concordam". **Retirado na errata r4, secao 16, defeito 1**, e citado aqui em vez
de apagado: sao dois dos quatro, o numero certo ja estava publicado na linha da secao 5.1
(`A` da `[4,3,1,2]` e `Q` da `[4,3,2,1]`), e as duas secoes da mesma entrega afirmavam coisas
incompativeis sobre o mesmo par de vetores.)*

A "cegueira" de `A` e a "robustez" de `Q` **convergem parcialmente** quando a contaminacao — no
sentido tecnico fixado na secao 5 — passa do ponto de ruptura. Isso e propriedade **conjunta** de
grade, forma e estatistica, exatamente como a secao 5.1 enuncia. **Nao afirmo que isto seja
inedito**: nao ha, no bundle congelado, resultado de precedencia que eu possa citar (secao 16,
defeito 3). (A frase anterior dizia *"propriedade da grade e da forma, nao das estatisticas"*, e eu
a retiro na errata r3, secao 15, defeito 3: `25%` e o ponto de ruptura **de `Q`**, entao a
estatistica nao sai do enunciado.)

## 8. Classificacao (papel, secao 8)

- **Estado de execucao:** `passou`. A execucao satisfez o criterio pre-registrado: o criterio de
  morte foi respondido, com os tres ground truths passando, e o veredito e que ele **nao dispara**.
  `passou` significa **apenas** isso. **Nao e hipotese provada e nao e claim confirmado**;
- **Rigor alcancado:** **R2**, como pretendido, e nao mais. Uma configuracao, uma grade de cinco
  instantes ja pre-registrada por outra tarefa, nenhum dado novo alem da serie que o instrumento
  congelado produz sobre eventos historicos. Recuso R3: nao ha replicacao fora desta grade, e a
  secao 7.1 mede um limite de resolucao do instrumento que R3 exigiria fechado;
- **Nao promovo claim, nao integro esta entrega, e nao decido nada sobre `janelaRecenteDias`.**
  `janelaRecenteDias` continua em `2` e eu nao toquei em `retrospectiva.js`;
- **A revisao r2 nao mexeu nestas duas linhas, e a secao 14 diz por que.** O estado `passou`
  sobrevive porque o criterio de morte e o veredito foram reproduzidos por terceiro sem editar o
  artefato, e a etapa 4 da errata acrescenta que `dispara: false` resiste a caixa de
  arredondamento. O `R2` tambem sobrevive, mas **por menos do que antes**: o pre-registro perdeu o
  lastro criptografico (secao 14, defeito 1), entao o que sustenta a ordem "escrevi antes de
  medir" passou a ser a cadeia de eventos do ledger e a minha palavra, e nao um digest.
  **Nenhum dos dois e prova de ausencia de contaminacao**, e por isso a secao 6 esta rebaixada.
- **A revisao r3 tambem nao mexeu nestas duas linhas, e a secao 15 diz por que.** Os tres defeitos
  desta volta sao de **texto**: uma atribuicao de fonte, uma leitura de magnitude que a metrica nao
  resolve, e tres descricoes incompativeis das mesmas nove celulas. Nenhum toca o instrumento, o
  criterio de morte ou o veredito, e o revisor da r2 reproduziu por execucao que `dispara: false`,
  os tres ground truths e os quatro digests de entrada continuam de pe. O que a r3 estreita e o
  **escopo do que a entrega afirma**: uma predicao passa de "falhou" a **nao decidida**, e um
  veredito sobre `Q` em geral vira um enunciado condicional sobre este par (grade, forma).
- **A revisao r4 tambem nao mexe nestas duas linhas, e a secao 16 diz por que.** Os tres defeitos
  desta volta sao de **texto** outra vez: uma contradicao interna entre a secao 7.3 e a secao 5.1,
  uma leitura de direcao que o `P` da propria entrega recusa, e tres afirmacoes de precedencia sem
  busca que as sustente. Nenhum toca o instrumento nem o criterio de morte, e `dispara: false` e
  decidido por **igualdade exata** dos sete postos — conta em que nem a contagem da 7.3, nem o
  sinal de `tau`, nem as frases de ineditismo entram. O que a r4 estreita e, de novo, o **escopo**:
  a convergencia entre `A` e `Q` sob a forma mediana passa de "quase completa" a **parcial e so na
  cauda**, com `argmax_A != argmax_Q`; a leitura de direcao cai e sobra a contagem amostral; e o
  ineditismo deixa de ser afirmado, virando **incerteza declarada**.
  *(Nota da r5: esta ultima oracao era falsa quando escrita. A r4 retirou as tres frases nomeadas
  e deixou duas afirmacoes de ausencia da mesma classe nas secoes 2.2 e 10 item 3 —
  `RC-T-112-r4` achado 1. Elas saem na r5; secao 17, defeito 1.)*
- **A revisao r5 tambem nao mexe nestas duas linhas, e a secao 17 diz por que.** Os dois defeitos
  desta volta sao de **texto e de atestacao**: duas afirmacoes de ausencia universais, uma delas
  refutada por fonte datada, e uma atestacao de identidade de bytes da faixa congelada que nao
  foi recomputada. Nenhum toca o instrumento nem o criterio de morte; reconferi nesta volta, por
  `node outbox/codigo/invariancia-forma.js` contra o bundle remontado em 2026-10-05, os quatro
  digests de entrada, os tres ground truths e `dispara: false`.

## 9. O que este resultado NAO afirma

1. **Nao afirma que `W = 10d` deve ser escolhido.** `argmax Q = 10d` sob a forma mediana e o que
   a medicao devolve; a secao 7.1 mede que essa escolha e fragil a 7,5%, e a secao 5.1 mede que
   `Q` esta fora do proprio ponto de ruptura nesse regime. **Esta tarefa nao recalibra `W` e a
   linha 100 de `retrospectiva.js` proibe faze-lo enquanto `OP-371` estiver aberta.** Quem ler
   esta tabela como recalibracao esta lendo o que ela nao diz;
2. **nao afirma que a forma mediana e melhor nem pior** que a media. Mede que a escolha entre elas
   **tem consequencia** sobre a selecao de `W`, o que e o oposto de uma recomendacao;
3. **nao afirma nada fora da grade primaria de cinco instantes.** Nao rodei a grade secundaria de
   21 instantes nem os oito pontos de `RES-T-047` — os dois estao fora do criterio de morte desta
   tarefa e o segundo esta declarado em `Exclusoes` do bundle;
4. **nao resolve `OP-371`, nao julga `RC-T-072` e nao reabre `RC-T-107`.**
5. **nao afirma que nada disto seja inedito.** Nao ha, no bundle congelado, resultado de busca de
   precedencia que eu possa citar: `bundle/prova-contexto.md` tem uma linha de `Exclusoes` que diz
   ter rodado a varredura e **nenhuma secao que publique o resultado dela** (`errata-r4.js`,
   etapa 3; secao 16, defeito 3). Os tres lugares onde a r3 afirmava precedencia — os titulos das
   secoes 3.1 e 5.1 e uma frase da secao 7.3 — passaram a **declarar a incerteza**, e as tres
   frases retiradas estao citadas na tabela do conserto, na secao 16. Ausencia de precedente nao
   estabelece originalidade, e aqui nem a ausencia esta estabelecida. *(Nota da r5: o bundle
   remontado em 2026-10-05 repete a anatomia — `bundle/prova-contexto.md` tem uma linha de
   `Exclusoes` sobre `fontes-legadas/` que remete a varredura de precedencia de 2026-09-07 a uma
   "secao propria" que nao foi transportada para o bundle; `errata-r4.js` etapa 3, rodado contra o
   bundle novo, devolve `ha resultado de precedencia verificavel no bundle: false`. A montagem foi
   minha nas duas vezes; secao 17, defeito 3.)*

## 10. Limitacoes e o que ficou fora do escopo

1. **Uma grade so, cinco instantes, uma janela historica.** O `tau = -0,1429` e computado sobre 21
   pares de sete `W` numa unica configuracao. Nao ha replica;
2. **A premissa do motivo da tarefa envelheceu, e o bundle registra isso.** `tarefa.md` foi escrita
   em 26/ago dizendo que *"quem responder a `RC-T-072` pode aceitar o menor conserto sem
   recalibrar `W`"*. Conferido pela montagem no arquivo vivo: **`RC-T-072` esta `resolvida` desde
   2026-09-03**, mas por **roteamento e nao por conserto** — o historico do parecer registra, do
   proprio ator que o fechou, *"o achado 1 segue VIVO"* e *"nenhum dos dois menores consertos
   entrou"*. **`OP-373` esta `encerrada` desde 2026-09-01** por conserto **documental** (a tabela
   de inversao foi escrita no comentario de `LIMIARES.janelaRecenteDias`), sem medicao nova.
   **Quem carrega o achado hoje e `OP-371`, `aceita`**, e e ela que gatilha a precondicao
   `NAO RECALIBRAR W` desde `Z-048`. **O destinatario deste resultado, portanto, nao e mais "quem
   responder a `RC-T-072`" e sim "quem encerrar `OP-371`"**, e a resposta que este resultado lhe
   da e: **nao da para aceitar a forma mediana sem recalibrar `W`** — os sete postos mudam;
3. **`P25` e `P75` da forma mediana nao tem testemunha externa nesta entrega** (secao 2.2). A
   serie desta grade, para os sete `W`, esta publicada na secao 3.1 e em
   `outbox/tabelas/formas.txt`; quem a medir de novo tem contra o que conferir. *(Reescrito na
   errata r5, secao 17, defeito 1, que cita a frase anterior.)*
4. **`Q` sob a forma mediana e resolucao-limitada no denominador** para `W >= 3d` (secao 7.1). As
   magnitudes de `Q` nesses `W` nao devem ser citadas como precisas;
5. **A grade herda a guarda de `RES-T-106` secao 1.4 e nao a discute.** `W = 0,5d` entra no
   veredito com `m = 2`, marcado, porque a ordenacao de referencia o inclui;
6. **`vazao.paradas` filtrada por estado ao longo do tempo** continua nao resolvida, como em toda
   montagem desta linhagem desde `RES-T-047`;
7. **Eu montei o proprio bundle.** A independencia que isso custa esta declarada na secao 1.6 e a
   auditoria dela e o `prova-contexto.md`.

## 11. Transferencia (papel, secao 8)

**A estrutura abstrata deste resultado se aplica a outra frente? Sim.**

**Estrutura abstrata:** *um estimador escolhido por ter ponto de ruptura `b` deixa de proteger
quando a transformacao da entrada — nao a entrada — fabrica contaminacao acima de `b`. A troca de
forma da grandeza e um gerador de contaminacao, e o ponto de ruptura tem de ser conferido contra a
forma, nao so contra os dados.* Aqui: `Q` tem `b = 25%` por cauda; trocar media por mediana da
janela leva 2 de 5 instantes ao piso, isto e, 40% > 25%; e `P25` cai dentro da massa colapsada.

**Frentes candidatas.** (a) Qualquer outro par (forma, estatistica) do proprio
`retrospectiva.js` — `razaoEsperaRecente` e `passagensRecentesMin` sao calibrados contra
`media_recente_horas` e herdariam a mesma questao; (b) a grade secundaria de 21 instantes, onde a
fracao colapsada e diferente e o teste do ponto de ruptura seria quantitativo em vez de binario.

**Custo real de testar.** Baixo para (b): o instrumento, a formula e a grade estao os tres
congelados e `replay.js` ja aceita `grade("secundaria")`; e uma tarefa de aritmetica sobre a mesma
fonte. Medio para (a): exige decidir o que "contaminacao" significa para um gatilho de razao, o
que e escolha de escopo e nao medicao.

**Risco de falsa analogia.** Alto para (a) e baixo para (b). `razaoEsperaRecente` compara duas
grandezas de populacoes diferentes (`RC-T-072` achado 2, ainda literal), entao "ponto de ruptura"
ali nao e a mesma nocao e a transferencia poderia importar a palavra sem o objeto. **Transferencia
gera hipotese, nao prova**, e nao proponho (a) como tarefa por esse motivo.

## 12. Preflight

Rodei `npm run research:preflight` ao fechar a rodada, como o papel secao 6 manda. **FALHOU, e a
falha nao e minha.**

```
[AVISO] research/migracao/propriedade.md: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[AVISO] research/revisoes/RC-T-159-r3-...: mudou fora do protocolo — digest nao bate com a ultima entrada do historico
[RESEARCH] FALHOU (1 erro(s))
- research/evidencias/brain/C-020/evidencia.md: hipotese confirmada no escopo exige R3 ou R4
```

Nesta rodada eu escrevi em `research/tarefas/T-112/` e em nada mais: `tarefa.md` por transicao,
`manifesto-montagem.md`, `bundle/` e `outbox/`. **Nenhum dos tres caminhos da saida e meu**, e o
papel secao 6 e explicito — falha por outra coisa se registra e nao se conserta nesta rodada.
Registrei em `outbox/propostas.md` (proposta 3), incluindo os dois AVISOS pela mesma razao. Nao
sei se a falha e anterior a esta rodada ou nao, e nao afirmo que seja: afirmo que os arquivos que
a produzem estao fora do que eu toquei.

**Acrescimo da volta r4 — a pergunta que a r1 deixou aberta agora tem resposta.** Rodei o preflight
outra vez ao fechar esta volta e a saida e **identica**, os mesmos dois AVISOS e o mesmo erro
unico. Os tres caminhos ja estao registrados e **abertos** na fila de oportunidades, cada um por
outra tarefa e nenhum por T-112: `research/evidencias/brain/C-020/evidencia.md` em **`OP-661`**
(origem `T-124`), a deriva de `research/migracao/propriedade.md` em **`OP-636`** (origem `T-108`),
e a de `RC-T-159-r3` em **`OP-644`** (origem: rodada de zeladoria de 2026-09-07). Entao a falha
**e anterior a esta rodada e ja esta roteada** — o que a r1 nao podia afirmar, e eu afirmo agora
com os IDs. Nao consertei nenhum e nao abri oportunidade nova, porque as tres existentes cobrem
exatamente estes tres caminhos e duplicar encheria a fila.

*(Esta consulta a fila de oportunidades e um ato de **rito**, exigido pelo papel secao 6 para
fechar a rodada, e nao leitura de fonte cientifica fora do bundle: nenhum numero do resultado, do
criterio de morte ou das erratas vem dela, e nada nela entra como evidencia a favor ou contra a
hipotese.)*

### 12.1 Um portao do fluxo me barrou, e ele estava certo

A primeira versao do programa era um script de linha reta, sem `module.exports`. A transicao
para `resultado_entregue` foi **recusada** com `CODIGO_SEM_INTERFACE`: *"artefato outbox/codigo
precisa exportar a interface reutilizavel"*. Registro porque a recusa e exatamente a licao de
`RC-T-072` achado 3 e de `OP-251`, que ampliaram a allowlist de outbox para que o proximo a medir
nao reimplemente o instrumento — gravar o codigo sem interface teria cumprido a letra e perdido o
motivo.

Refatorei em funcoes exportadas (`carregarEntradas`, `serieDasDuasFormas`, `quadro`,
`kendallTauB`, `postos`, `vetorDePostos`, `medir`) e **reconferi que a saida nao mudou**:
comparei o JSON da versao anterior com o da refatorada e `criterio_de_morte`, `quadro_mediana`,
`leituras_secundarias` e `mecanismo` sao **identicos por `JSON.stringify`**. Nenhum numero desta
entrega depende da refatoracao. As duas tarefas propostas em `outbox/propostas.md` reusam
`carregarEntradas` e `serieDasDuasFormas` diretamente; a proposta 2 so precisa passar
`"secundaria"` como nome de grade.

## 13. Artefatos desta entrega

Digests em `LF` (papel, secao 6), porque esta maquina e Windows e `.gitattributes` entrega `LF` no
checkout. Convencao declarada ao lado de cada valor, e nao suposta.

| arquivo | bytes (LF) | `sha256` (LF) |
|---|--:|---|
| `outbox/resultado.md` | (este arquivo) | — publicado pelo revisor, nao por mim: um digest do proprio arquivo dentro dele nunca fecha |
| `outbox/codigo/invariancia-forma.js` | 17.247 | `6e374f2e432b760933e690a4d742be4bdf98a18d2a5055e56e0ea1c595d222ad` |
| `outbox/tabelas/formas.txt` | 4.650 | `21c964356f0f96eb4a5f9bf668f26bff21a531a18e1cf43e1f3c3dc269f9e401` |
| `outbox/propostas.md` | (variavel) | quatro propostas: duas tarefas com criterio de morte, duas oportunidades |
| `outbox/codigo/errata-r2.js` | 17.942 | `658e019547e79f95549d5d026d29387843b2c4b4a2e014848296ed13125570b5` |
| `outbox/codigo/errata-r3.js` | 11.474 | `77d76ca54ff2310d9a2d3922205ef332e7e9a5e89bb383099f86d9c874f409e9` |
| `outbox/codigo/errata-r4.js` | 13.088 | `821f12d1f8a8877e8f8f5d1b5a35b0749c842d1373a22af6d61375531d265cd5` |
| `outbox/codigo/errata-r5.js` | secao 17 | acrescentado na r5; bytes e `sha256` (LF) publicados na secao 17, que e onde a volta que o criou e conferida |

**Os quatro artefatos anteriores NAO foram editados na volta r4, e os digests acima sao os mesmos
publicados na r3.** Reconferi os quatro sobre os bytes `LF` antes de reentregar
(`invariancia-forma.js` `17.247 B`, `formas.txt` `4.650 B`, `errata-r2.js` `17.942 B`,
`errata-r3.js` `11.474 B`), com `CR = 0` nos sete arquivos da `outbox`, contados byte a byte. A
r4 acrescenta um script e nao reescreve nenhum: `errata-r4.js` **reusa** `medir` de
`invariancia-forma.js` e `etapa2` de `errata-r3.js` em vez de os alterar, pela mesma razao que a
r3 preservou os bytes da r2.

**`errata-r2.js` NAO foi editado nesta volta, e imprime uma linha que a r3 retira.** Ao rodar
`node outbox/codigo/errata-r2.js`, a etapa 2 imprime *"comparacao na mesma metrica: `0,0000` e
MENOS negativo que `-0,1429`, logo o regime robusto reordena MENOS"*. **Essa linha esta retirada**
(secao 15, defeito 2). Preservei os bytes do script de proposito: o revisor que devolveu a r2 o
executou e conferiu esse digest, e reescreve-lo agora quebraria a verificacao dele e apagaria o
registro de que o erro existiu. Quem rodar os dois scripts deve ler a etapa 2 de `errata-r3.js`
como a corrente. **Todo o resto da saida de `errata-r2.js` continua valido**, incluindo as etapas
1, 3 e 4 e a comparacao estrutural (deslocamento de um unico elemento, e nao reversao).

**RETRATO DA AFIRMACAO QUE ESTAVA AQUI.** Esta secao afirmava: *"A faixa congelada do
pre-registro (secoes 0 e 1) tem 8.934 B e `sha256` `bb95975c...befd00`. **Conferi a receita da
secao 1.7 antes de publicar**, executando-a: ela reproduz exatamente esses 8.934 B e esse hash"*.
**A segunda frase e falsa.** A receita nao reproduz esse par, eu nao a executei antes de publicar,
e a frase que dizia que eu a tinha executado era, ela propria, o defeito mais grave desta entrega
— porque ela nao errou um numero, ela **atestou uma conferencia que nao houve**. A retratacao
completa, com os numeros medidos e o que cai junto, esta na secao 14. Deixo a frase original
citada aqui em vez de a apagar, porque quem leu a r1 tem de conseguir achar o que foi retirado.

A faixa continua declarada na secao 1.7 nos bytes originais, e **nao a reescrevi**: recalcular o
pino depois do resultado apagaria exatamente o controle que ele existe para autenticar.

## 14. Errata r2 — 2026-09-07, escrita FORA da faixa congelada

Esta secao existe porque a entrega r1 foi **devolvida por defeito formal** em 2026-09-07 (evento
`000013`, ator `sub-agente-3-j`), com tres defeitos medidos. Eu sou o executor e o conserto e
meu. **Reproduzi os tres antes de editar qualquer linha**, como o papel secao 9.1 manda, e os
tres se confirmaram; nao herdei numero nenhum da devolucao.

Todos os numeros abaixo saem de `outbox/codigo/errata-r2.js`, que roda a partir de
`research/tarefas/T-112/` e imprime uma autoconferencia de `7/7` no fim. Ele reusa `kendallTauB`
de `invariancia-forma.js` — o instrumento ja entregue — em vez de definir um segundo `tau` nesta
mesma entrega.

**Por que uma errata, e nao uma correcao no lugar.** O defeito 1 esta **dentro** da faixa
congelada do pre-registro (secoes 0 e 1, do byte 0 ate o fim da linha `Nada acima desta linha foi
alterado`). O papel, secao 9.1, e explicito: faixa autenticada por `sha256` e pre-registro
congelado **nao se reescrevem depois do resultado** — preserva-se os bytes e registra-se a
correcao como errata datada **fora** da faixa. Recalcular o pino agora produziria um numero que
confere e que **nao autentica nada**, porque eu ja vi o resultado. Entao os bytes da secao 1.7
ficam exatamente como estavam, **errados e legiveis**, e a correcao mora aqui.

### Defeito 1 — o pino da faixa congelada nao reproduz, e nao ha errata de convencao que o salve

**O que a r1 afirmava**, na secao 1.7 e repetido na secao 13: a faixa congelada tem `8.934 B` e
`sha256` `bb95975c2cbcab63ce52e90b294e85461642473268361fc799a4510456befd00`; e, na secao 13,
*"Conferi a receita da secao 1.7 antes de publicar, executando-a: ela reproduz exatamente esses
8.934 B e esse hash"*.

**O que esta medido** (`errata-r2.js`, etapa 1). O arquivo tinha `35.999 B` no estado r1 em que
foi devolvido — o estado cujo digest o evento `000013` registra — e ficou maior com esta errata
acrescentada; esta em `LF` puro nos dois (bruto identico ao normalizado). **O tamanho do arquivo
cresceu e a faixa congelada nao se moveu, e isso nao e sorte**: a secao 14 e apendice e mora
depois do marcador, entao as tres leituras da receita devolvem **exatamente** os mesmos bytes e os
mesmos hashes nos dois estados — rodei o script antes e depois de escrever esta secao para
conferir isso, e nao para supor. A linha `Nada
acima desta linha foi alterado` comeca no offset `8.898`; a faixa que a receita define termina em
`8.996`. O passo 3 da receita ("troque a linha do hash de volta por `PLACEHOLDER_SHA256_SECAO_1`")
admite mais de uma leitura, entao executei **as tres**, para que o negativo nao dependesse de eu
escolher a interpretacao que me favorece:

| leitura do passo 3 | bytes | `sha256` | confere? |
|---|--:|---|---|
| troca do token de 64 hex | 8.978 | `9827107d17f4790127b709843b488456c39f78e8274dee6a5d2421cb5a45433f` | **nao** |
| troca da linha inteira | 8.976 | `2f4016ba09ac41f2d6bcd779585084ea90d42fcec1b09b7679d0a235b778705f` | **nao** |
| sem troca nenhuma | 9.016 | `17fdc654961778f5eb9e4f0a0623720af23de4e707d8abc81d1fb258ff46940b` | **nao** |
| **declarado na r1** | **8.934** | `bb95975c2cbcab63ce52e90b294e85461642473268361fc799a4510456befd00` | — |

**E o negativo nao depende da minha escolha de fronteira.** Varri **todo** prefixo do arquivo sob
as tres leituras, e **zero** reproduzem o hash declarado. No estado r1 isso foram `35.866`
prefixos, `107.598` candidatos. **Nao pino aqui o total do estado atual, e a razao e que ele e
autorreferente**: o numero vive dentro do arquivo que ele conta, entao qualquer edicao desta
propria secao o invalidaria — exatamente a classe de pino transitorio que o defeito 1 acabou de
demonstrar. O script imprime o total a cada execucao, e quem conferir vera o dele. O que nao muda
com o tamanho e o resultado: **zero**. Isso converte *"a faixa que eu escolhi nao reproduz"* em
*"nenhuma faixa reproduz"*, que e a afirmacao que interessa. (Prefixos sao contados em unidades de
codigo do texto, e nao em bytes — `35.866` contra `35.999 B` pela diferenca dos acentos
multibyte. Fronteira de byte que parte um caractere nao e prefixo `UTF-8` valido e nao tem o que
hashear.)

**A porta `CRLF` do papel secao 6 nao salva este pino, e isso esta medido e nao suposto.** Os
`8.934 B` declarados sao **menores** que os `8.976 B` da menor leitura em `LF`, e uma faixa tomada
em `CRLF` so pode ser **maior** que a mesma faixa em `LF`. Logo nao existe faixa em `CRLF` deste
texto com `8.934 B`, e nao ha errata de convencao possivel — que e a saida que o papel preve para
pino historico, e que aqui esta fechada.

**O que eu nao sei, e nao vou fingir que sei.** O tamanho declarado e `44 B` menor que a menor
leitura da receita. Isso e compativel com "texto foi acrescentado acima da linha depois de o pino
ser tomado" e tambem com "o pino nunca foi tomado deste texto". **Nao consigo distinguir as duas
a partir do artefato**, e nao proponho uma terceira. O que fica estabelecido e o negativo: o
numero publicado nao autentica os bytes publicados.

**O que cai junto, listado por inteiro em vez de minimizado.** O pino era o unico controle
**verificavel contra o texto** que eu oferecia. Sem ele:

1. **a frase "Nada acima desta linha foi alterado" nao e verificavel.** Ela continua no arquivo,
   e continua sendo o que eu afirmo, mas passou de *atestada* a *declarada*;
2. **a declaracao de contaminacao da secao 1.6 perde o lastro criptografico.** O conteudo dela
   — o que eu vi e o que nao vi na etapa 0 — nao muda, e continua sendo a declaracao mais
   desfavoravel a mim que eu podia escrever. Mas quem quiser conferir que ela foi escrita antes
   da medicao nao tem mais como fazer isso contra o texto;
3. **o placar de quatro predicoes da secao 6 fica rebaixado**, e ja esta marcado la. `P1`, `P2` e
   `P4` a r1 ja declarava como parcialmente derivaveis do que eu tinha visto; a unica que
   carregava informacao era `P3`, **escrita contra mim**, e o valor inteiro de uma predicao contra
   o autor esta em estar demonstrado que o autor nao podia edita-la depois. Essa demonstracao era
   o pino. **O placar `4/4` nao deve ser citado como evidencia.**

**O que NAO cai, e por que a distincao importa.** O veredito do criterio de morte nao depende do
pino: ele foi reproduzido pelo revisor executando o artefato entregue **sem editar nada**
(`[7,5,6,4,3,2,1]` contra `[5,4,1,2,7,6,3]`, `dispara: false`, `tau-b = -0,1429`), e os tres
ground truths (`70/70`, `7/7`, `7/7`) e os quatro digests de entrada tambem. O pino autenticava a
**anterioridade do texto**, e nao a **correcao da medicao** — sao coisas diferentes, e so a
primeira caiu.

### Defeito 2 — `[1,4,3,2]` -> `[4,3,2,1]` nao e "reversao completa", e o regime robusto reordena MENOS

Corrigido na secao 4, com a leitura anterior nomeada la. Medido (`errata-r2.js`, etapa 2):

| conjunto | pares | concordantes | discordantes | `tau-b` |
|---|--:|--:|--:|--:|
| `m >= 5` (4 `W`) | 6 | 3 | 3 | **`0,0000`** |
| os sete `W` (secao 3.3) | 21 | 9 | 12 | **`-0,1429`** |

Reversao completa daria `tau-b = -1,0000`; o subconjunto da `0,0000`. E `0,0000` e **menos**
negativo que `-0,1429`, entao **na metrica que esta propria entrega escolheu**, o regime robusto
reordena **menos** que o conjunto dos sete — o oposto do que a r1 dizia.

> **RETIRADO NA r3.** A segunda frase deste paragrafo — *"`0,0000` e menos negativo que `-0,1429`,
> entao (…) o regime robusto reordena menos"* — **nao se sustenta**, e e a mesma classe de erro que
> a r2 derrubava na r1, so que com o sinal invertido. `tau-b` nao resolve a comparacao entre
> `n = 4` e `n = 7`: passo do grid `0,3333` contra diferenca alegada de `0,1429`, desvios-padrao
> sob o nulo de `0,4907` contra `0,3171`, e `P = 0,625` e `0,386`. Medido em `errata-r3.js`
> etapa 2 e detalhado na **secao 15, defeito 2**. Preservo os bytes deste paragrafo por ser uma
> errata **datada** — apaga-la esconderia que o erro foi cometido duas vezes, que e justamente o
> que o proximo revisor precisa ver. A tabela acima e o paragrafo seguinte continuam validos.

A transformacao real: os **quatro** postos absolutos mudam, mas basta remover **um** elemento
para as duas sequencias ficarem identicas. `3d` sai do primeiro posto para o ultimo
(`[3d, 10d, 7d, 5d]` -> `[10d, 7d, 5d, 3d]`) e `10d`, `7d` e `5d` conservam a ordem relativa
entre si. **"Quantos postos absolutos mudam" e "quanto a ordem se reorganiza" sao perguntas
diferentes**, e confundi-las foi exatamente o defeito.

### Defeito 3 — o `P25` compartilhado e o arredondado, e a secao 3.4 nao esta determinada

Corrigido na secao 7.1, com o argumento anterior citado e retirado la. Os quatro `W` de `m = 5`
dividem o `P25` **arredondado** (`0,10`), e a propria secao 7.1 declara a caixa `[0,05h; 0,15h)`
para o valor verdadeiro. Dentro dela dois denominadores diferem por ate `3,0`, e os limiares de
inversao dos tres pares vizinhos (`errata-r2.js`, etapa 3) sao:

| par vizinho | inverte quando a razao dos denominadores atinge | cabe na caixa? |
|---|--:|---|
| `3d` x `5d` | `2,000` | **sim** |
| `5d` x `7d` | `2,944` | **sim** |
| `7d` x `10d` | `1,075` | **sim** |

Os tres cabem. **O vetor `[4,3,2,1]` da secao 3.4 nao esta determinado pela medicao**, e passa a
ser reportado como o que o instrumento congelado devolve — a mesma linguagem que a r1 ja usava
para o `argmax`, e que eu deveria ter usado aqui.

### O que eu acrescentei alem do que a devolucao pediu, e por que

A devolucao derrubou o **argumento** com que a secao 7.1 sustentava *"nao afeta o veredito"*. Mas
derrubar o argumento nao decide a frase, e apagar a frase sem medir seria silenciar. Entao **medi
a frase** (`errata-r2.js`, etapa 4), com o modelo declarado antes de rodar: cada quantil publicado
`v` livre e **independente** em `[v - 0,05; v + 0,05)`. Esse modelo e mais **frouxo** que a
realidade — `P25` e `P75` do mesmo `W` saem do mesmo vetor de observacoes e nao se movem sozinhos
— e a frouxidao vai na direcao segura: **se o veredito sobrevive ao modelo frouxo, sobrevive ao
verdadeiro.** O contrario nao valeria, e por isso o resultado desta etapa so pode ser lido numa
direcao.

Sob esse modelo, os intervalos de `Q` na forma mediana sao `0,5d [1,386; 1,692]`,
`1d [2,188; 2,643]`, `2d [1,397; 1,810]`, `3d [5,667; 19,000]`, `5d [11,667; 37,000]`,
`7d [35,000; 107,000]` e `10d [37,667; 115,000]`. A permutacao de referencia `[5,4,1,2,7,6,3]`
exige a ordem `2d > 3d > 10d > 1d > 0,5d > 7d > 5d`, e **`11` pares se contradizem de forma
dura**. O mais simples de conferir a mao: `2d` teria de ficar **acima** de `3d`, mas `Q(2d)` nao
passa de `1,810` e `Q(3d)` nao desce de `5,667`.

Como o criterio de morte so dispara com **igualdade exata** dos sete postos, e a referencia e
inalcancavel dentro das caixas, **`dispara: false` nao depende do arredondamento**. Isto
**confirma** o veredito por uma rota que a r1 nao tinha; nao o move, e nao promove nada.

### Divergencias entre a minha medicao e a devolucao, declaradas como o papel 9.1 manda

Duas, ambas imateriais, e nenhuma muda um veredito:

1. a devolucao situa a linha do marcador no offset `8.918`; eu meco `8.898`. Os tres pares
   (bytes, `sha256`) que ela publica **conferem exatamente** com os meus, entao a divergencia esta
   na convencao de reportar o offset, e nao na faixa medida;
2. a devolucao da `1,076` para o limiar do par `7d` x `10d`; eu meco `1,075`. O valor exato e
   `5,70 / 5,30 = 1,07547...`, que arredonda para `1,075` em tres casas. Publico `1,075`. A
   conclusao e a mesma nos dois: o limiar cabe na caixa.

Nao encontrei nenhum ponto em que a evidencia contrarie a devolucao. Os tres defeitos sao reais,
estao medidos por mim, e os consertos acima sao os que a evidencia sustenta.

### Alcance desta errata

`Q` **nao** e invariante a troca de forma na grade primaria. Nenhum dos tres defeitos alcanca
essa conclusao, e a etapa 4 a reforca. O que esta errata muda e **lastro e escopo**: o
pre-registro perdeu o controle criptografico que o autenticava, o placar de predicoes foi
rebaixado a registro, uma leitura secundaria passou a nao-determinada, e uma enfase de magnitude
foi invertida para o que a metrica de fato diz.

> **CORRIGIDO NA r3.** O ultimo item deste paragrafo esta errado: a enfase de magnitude nao foi
> "invertida para o que a metrica de fato diz" — ela foi **substituida por outra leitura da mesma
> classe**, que a metrica tambem nao sustenta. Na r3 ela e **retirada**, e nao invertida de novo.
> Ver secao 15, defeito 2.

## 15. Errata r3 — 2026-09-07, escrita FORA da faixa congelada

Esta secao existe porque a entrega r2 foi **devolvida por defeito formal** em 2026-09-07 (evento
`000019`, ator `sub-agente-1-z`), com tres defeitos medidos. Eu sou o executor e o conserto e meu.
**Reproduzi os tres antes de editar qualquer linha**, como o papel secao 9.1 manda, e os tres se
confirmaram; nao herdei numero nenhum da devolucao.

Todos os numeros abaixo saem de `outbox/codigo/errata-r3.js`, que roda a partir de
`research/tarefas/T-112/` e imprime uma autoconferencia de `9/9` no fim. Ele reusa `kendallTauB`
de `invariancia-forma.js` — o instrumento ja entregue e ja hasheado — pela mesma razao que
`errata-r2.js` a reusa: uma segunda definicao de `tau` na mesma entrega e exatamente o defeito que
a interface reutilizavel existe para evitar.

**Onde estes consertos moram, e por que nao ha reescrita de faixa.** Os tres defeitos desta volta
estao **fora** da faixa congelada do pre-registro (secoes 0 e 1) — vivem nas secoes 4, 5, 5.1, 6,
7.1, 7.3 e na propria secao 14. Corrigi **no lugar**, citando textualmente cada frase retirada em
vez de a apagar. A faixa congelada continua intocada nos bytes originais, como desde a r2, e a
secao 14 tambem: onde ela erra, recebe um bloco `RETIRADO NA r3` **ao lado**, e nao uma reescrita —
apagar uma errata datada esconderia que o mesmo erro foi cometido duas vezes, que e a informacao
mais util que esta entrega tem para o proximo revisor.

### Defeito 1 — a atribuicao a `RC-T-072` nomeia fonte fora do bundle, erra o numero dela e inverte a conclusao

**O que a r2 afirmava**, na secao 7.1: *"`RC-T-072`, ao reproduzir o achado 1 de forma
independente, mediu a mediana daquela janela em `0,020h` — que arredonda para `0,0`, e nao para
`0,1`."*

**Medido** (`errata-r3.js`, etapa 1). A varredura dos **19** arquivos do bundle devolve **zero**
ocorrencias de `0,020`. `RC-T-072` **nao esta no bundle** — a etapa 0 a excluiu — e a unica
testemunha congelada que carrega a medicao e
`bundle/arquivos/research/oportunidades/OP-371-...md:36`, que publica **mediana `0,05h` contra
media `53,0h`**, com oito das 14 passagens em `<= 0,1h`.

| leitura | valor | arredondado por `Math.round(v x 10)/10` | bate com o piso `0,1h`? |
|---|--:|--:|---|
| o que a r2 atribuiu a `RC-T-072` | `0,020h` | `0,0h` | **nao** |
| o que a testemunha congelada publica | `0,05h` | `0,1h` | **sim** |

**Sao tres erros num so periodo, e o terceiro e o que importa.** (a) A frase afirma o conteudo de
uma fonte **excluida do bundle**, e o papel secao 10 proibe consultar fonte fora dele depois do
congelamento — entao ou o numero veio de memoria, ou veio de leitura nao autorizada, e nenhuma das
duas e admissivel. (b) O numero esta errado: a fonte publica `0,05h`, nao `0,020h`. (c) **Com o
numero certo a clausula se inverte**: `0,05h` arredonda para `0,1h`, que e exatamente o piso
observado nos quatro `W` de `m = 5`. A frase usava a fonte como **contraste** ("arredonda para
`0,0`, e nao para `0,1`") quando a fonte, lida direito, **concorda** com o piso.

**O que sobrevive**, e que era o unico ponto util do periodo: a grandeza vive perto do piso do
instrumento. Isso decorre do arredondamento de `replay.js` sozinho, sem depender de nenhuma
medicao externa, e por isso continua escrito na secao 7.1.

**Esta e a anatomia que `OP-656` ja registra no fluxo** — exclusao de fonte justificada por "esta
resumido nas Instrucoes" sem conferir que o resumo carregue o que a entrega vai citar. Nao proponho
oportunidade nova: a existente cobre exatamente este caso, e duplicar encheria a fila.

### Defeito 2 — `tau-b` nao resolve a comparacao entre `n = 4` e `n = 7`, e a r2 trocou uma leitura falsa por outra da mesma classe

**O que a r2 afirmava**, nas secoes 4, 6 (linha `P3`) e 14: *"`0,0000` e menos negativo que
`-0,1429`, entao (…) o regime robusto reordena menos"*, e, apoiada **so** nisso, que a predicao
subjacente de `P3` **falhou**.

**Medido** (`errata-r3.js`, etapa 2), enumerando as permutacoes completas dos dois tamanhos com a
mesma semantica de `tau-b` do instrumento entregue:

| | `n = 4` (subconjunto `m >= 5`) | `n = 7` (os sete `W`) |
|---|--:|--:|
| permutacoes enumeradas | 24 | 5.040 |
| valores de `tau-b` alcancaveis | 7 | 22 |
| passo do grid | **`0,3333`** | `0,0952` |
| desvio-padrao sob o nulo (secao 1.4) | **`0,4907`** | **`0,3171`** |
| observado | `0,0000` (3 conc., 3 disc., 6 pares) | `-0,1429` (9 conc., 12 disc., 21 pares) |
| `P(tau-b <= observado)` sob o nulo | `0,6250` | `0,3863` |

Tres razoes independentes, cada uma suficiente sozinha:

1. **resolucao.** Em `n = 4` os unicos valores alcancaveis sao `-1`, `-0,6667`, `-0,3333`, `0`,
   `0,3333`, `0,6667` e `1`. O passo e `0,3333`, **maior** que a propria diferenca de `0,1429` que
   se queria ler: a distancia alegada e menor que a menor distancia que a metrica representa
   naquele tamanho;
2. **escala.** Os desvios-padrao sob o nulo pre-registrado sao `0,4907` (`n = 4`) contra `0,3171`
   (`n = 7`). Sao **reguas diferentes**, e comparar os dois brutos e como comparar duas medidas em
   unidades distintas;
3. **significancia.** `P(tau-b <= observado)` da `0,625` e `0,386`. Os **dois** sao sorteios
   comuns sob o nulo: nenhum deles se distingue de acaso, quanto mais um do outro.

**A gravidade nao esta no numero, esta na reincidencia.** A devolucao da r1 (evento `000013`)
derrubou uma leitura de magnitude que a metrica nao sustentava. A r2 **nao a retirou** — trocou-a
por outra da mesma classe, em sentido oposto, e fez a linha `P3` da secao 6 concluir "falhou"
apoiada so nela. Na r3 a leitura e **retirada**, nao invertida uma terceira vez.

**Aviso a quem rodar os scripts.** `errata-r2.js` **nao foi editado** e continua imprimindo a
linha retirada na sua etapa 2 (ver a nota da secao 13). Os bytes dele sao preservados de proposito:
o revisor que devolveu a r2 executou aquele digest, e reescreve-lo apagaria o registro. A etapa 2
de `errata-r3.js` e a corrente.

**O que sobrevive, porque e estrutural e nao de magnitude:** a transformacao **nao e uma
reversao** — reversao daria `tau-b = -1,0000` — e sim o deslocamento de **um unico elemento**
(`3d` do primeiro posto para o ultimo), com `10d`, `7d` e `5d` conservando a ordem relativa. E,
restrito a `m >= 5`, a ordenacao **muda**, quando em `RES-T-107` ela nao mudava: isso e binario
(muda / nao muda), e a resolucao grossa do grid nao o alcanca. O argumento da secao 4 contra a
rival de `RC-T-107` se apoia so nisso, e por isso continua de pe.

**Consequencia para `P3`:** a predicao subjacente — "os `W` de `m` pequeno mudam menos" — passa de
"falhou" a **nao decidida**. A letra de `P3` (`0,5d` e `1d` conservam a posicao relativa entre si)
continua acertada, e o rebaixamento do placar `4/4` a registro, declarado na r2, continua valendo
por inteiro e por outra razao (o pino).

### Defeito 3 — as mesmas nove celulas recebiam tres descricoes incompativeis

**O que a r2 afirmava**, sobre as **nove** celulas com razao `mediana/media = 0,01`:

| onde | o que dizia | o que isso implica |
|---|---|---|
| secao 5 | *"nao e ruido distribuido: e uma quebra de regime com data"* | sinal **real** e datado |
| secao 5.1 | *"a forma mediana **fabrica** 40% de contaminacao inferior"*, e *"isto e um achado contra o uso de `Q`"* | observacao **corrompida**, mais um veredito **sobre a estatistica** |
| secao 7.3 | *"isso e propriedade da grade e da forma, **nao das estatisticas**"* | o oposto do veredito acima |

As tres nao podem valer juntas: a segunda contradiz a primeira no estatuto do dado, e a terceira
contradiz a segunda no papel da estatistica.

**A aritmetica NAO esta em disputa, e eu a reconfirmei** (`errata-r3.js`, etapa 3): com `m = 5`,
`h = (5-1) x 0,25 = 1` **exato**, entao `P25` e a **segunda menor** observacao; o colapso atinge
**2 de 5** instantes, isto e **40%**, contra o ponto de ruptura de **25%** pre-registrado em
`RES-T-107` secao 1.3; e as celulas com razao `0,01` na tabela do mecanismo somam **9**. Nada
disso muda.

**A descricao unica que passa a valer**, escrita na secao 5.1 e referida pelas outras duas:

- as nove celulas sao **medicoes reais** de um regime datado — nao sao erro, nao sao ruido, nao
  sao dado corrompido. O termo **"contaminacao"**, onde aparecer, e o **tecnico da teoria do ponto
  de ruptura** (a fracao de observacoes encostada num extremo) e nao afirma nada sobre a validade
  do dado. O vocabulario esta fixado uma vez so, na secao 5, e vale para as secoes 5.1, 7.3 e 11;
- a garantia de robustez de `Q` e **condicional**, e **nesta grade, sob a forma mediana, a condicao
  nao se verifica**: a fracao inferior extrema e 40% e `P25` cai dentro dela;
- isso e propriedade **conjunta** de grade, forma e estatistica. Nao e veredito sobre `Q` em geral
  (eu nao medi nenhuma outra grade), e nao e independente da estatistica (o `25%` e o ponto de
  ruptura **de `Q`**). As duas frases retiradas erravam por lados opostos do mesmo enunciado.

A leitura oposta — *"`Q` reordena, logo `Q` e melhor"* — continua registrada como **nao
sustentada** pelo que eu medi.

### Divergencias entre a minha medicao e a devolucao, declaradas como o papel 9.1 manda

**Nenhuma.** Os tres defeitos se confirmaram com os mesmos numeros que a devolucao publica:
zero ocorrencias de `0,020` no bundle, `0,05h` na testemunha congelada, `0,1` no arredondamento;
passo `0,3333` em `n = 4`, desvios-padrao `0,4907` e `0,3171`, `P = 0,625` e `0,386`; e a
aritmetica das nove celulas (`h = 1` exato, 40% contra 25%). Nao encontrei nenhum ponto em que a
evidencia contrarie a devolucao, e por isso nao ha nada a registrar aqui alem disto.

As duas divergencias imateriais declaradas na r2 (offset do marcador, `1,075` contra `1,076`)
seguem como estavam; esta volta nao as toca.

### Alcance desta errata

`Q` **nao** e invariante a troca de forma na grade primaria. **Nenhum dos tres defeitos desta
volta alcanca essa conclusao**, e nada nela se move: o veredito continua `[7,5,6,4,3,2,1]` contra
`[5,4,1,2,7,6,3]`, `dispara: false`, sustentado pelos ground truths (`70/70`, `7/7`, `7/7`), pelos
quatro digests de entrada e pela etapa 4 da errata r2, que mostra a permutacao de referencia
inalcancavel dentro das caixas de arredondamento.

O que esta errata muda e, de novo, **lastro e escopo**, e nada mais: uma atribuicao de fonte foi
retirada e substituida pela testemunha congelada correta (com a clausula invertida); uma leitura
de magnitude foi **retirada** em vez de invertida pela terceira vez, e com ela a declaracao de que
`P3` falhou, que passa a **nao decidida**; e tres descricoes incompativeis das mesmas nove celulas
viraram uma so, mais fraca que a mais forte das tres e mais precisa que todas.

**Nao promovi claim, nao integrei a propria entrega, nao reabri o merito e nao rebaixei severidade
nenhuma.** Nao mexi na faixa congelada, nao editei `replay.js` nem `invariancia-forma.js`, e nao
escrevi uma linha fora da `outbox/`.

## 16. Errata r4 — 2026-09-08, escrita FORA da faixa congelada

Esta secao existe porque a entrega r3 foi **devolvida por defeito formal** em 2026-09-08 (evento
`000025`, ator `sub-agente-3-o`), com tres defeitos medidos. Eu sou o executor e o conserto e meu.
**Reproduzi os tres antes de editar qualquer linha**, como o papel secao 9.1 manda, e os tres se
confirmaram; nao herdei numero nenhum da devolucao nem de parecer nenhum.

Todos os numeros abaixo saem de `outbox/codigo/errata-r4.js`, que roda a partir de
`research/tarefas/T-112/` e imprime uma autoconferencia de `10/10` no fim. Ele reusa `medir` de
`invariancia-forma.js` e `etapa2` de `errata-r3.js` — os dois instrumentos ja entregues e ja
hasheados — em vez de redefinir `quadro`, `postos` ou `tau`, pela mesma razao que as r2 e r3 os
reusam: uma segunda definicao das mesmas grandezas na mesma entrega e exatamente o defeito que a
interface reutilizavel existe para evitar.

**Onde estes consertos moram, e por que nao ha reescrita de faixa.** Os tres defeitos desta volta
sao de **texto** e estao **fora** da faixa congelada do pre-registro (secoes 0 e 1) — os sitios de
defeito sao as secoes **3.1, 3.3, 5.1 e 7.3**. Corrigi **no lugar**, citando textualmente cada
frase retirada. Alem desses quatro, esta volta **acrescenta** (e nao corrige) tres coisas, todas
declaradas: um marcador na secao 8, um item 5 na secao 9, e a linha de `errata-r4.js` mais o
paragrafo de reconferencia na secao 13.

A faixa congelada continua intocada nos bytes originais, como desde a r2 — a primeira linha que
esta volta altera e a **220**, e a faixa termina na 147. *(Nota da r5: esta frase e falsa — a r4
alterou a linha 10, `atualizado_em`, e o `sha256` da faixa mudou; secao 17, defeito 2.)* As secoes 14 e 15 tambem estao intocadas,
e por isso esta errata e uma secao nova em vez de uma edicao delas: apagar uma errata datada
esconderia que a mesma classe de erro foi cometida mais de uma vez.

### Defeito 1 — a secao 7.3 contradizia a secao 5.1 sobre o mesmo par de vetores

**O que a r3 afirmava**, na secao 7.3, sob o titulo *"Sob a forma mediana, `A` e `Q` quase
concordam"*: *"as duas passam a dividir o denominador e concordam em tres dos quatro postos de
`m >= 5`."*

**Medido** (`errata-r4.js`, etapa 1). A comparacao e feita **posicao a posicao** sobre a saida de
`invariancia-forma.js`, e nao sobre nenhuma das duas frases da entrega:

| `W` | `A` | posto de `A` | `Q` | posto de `Q` | |
|--:|--:|--:|--:|--:|---|
| `3d` | `39` | 4 | `9` | 4 | concorda |
| `5d` | `78` | 3 | `18` | 3 | concorda |
| `7d` | `102` | 1 | `53` | 2 | discorda |
| `10d` | `85` | 2 | `57` | 1 | discorda |

Sao **dois** dos quatro, nao tres. E os dois que discordam sao **o primeiro e o segundo posto**:
`argmax_A = 7d` contra `argmax_Q = 10d` na mesma saida.

**Nenhuma medicao nova foi necessaria: o numero certo ja estava dentro da propria entrega.** A
secao 5.1 ja publicava *"`A` da `[4,3,1,2]` e `Q` da `[4,3,2,1]` nos quatro, discordando so no
topo"*. As secoes 5.1 e 7.3 da **mesma entrega** afirmavam, portanto, coisas incompativeis sobre o
mesmo par de vetores, e o titulo da 7.3 anunciava a magnitude errada.

**A secao 5.1 tambem foi apertada, e digo o que mudou nela.** Ela estava **certa** nos vetores e
ambigua na prosa: *"discordando so no topo"* pode ser lido como uma unica posicao, quando a troca
envolve o **par** de postos 1 e 2. Trocada por *"concordando em dois dos quatro postos e
discordando no par do topo (postos 1 e 2, isto e, `7d` e `10d`)"*, com a leitura acrescentada de
que "parecidas" e uma semelhanca de **cauda**. Nenhum numero da 5.1 mudou; a ambiguidade que a
7.3 amplificou para "tres dos quatro" e que saiu.

**O que isto muda de substantivo, e nao so de contagem.** "Tres dos quatro" descreve convergencia
quase completa; "dois dos quatro, e os dois do topo" descreve convergencia **na cauda** com
divergencia exatamente no unico posto que uma selecao de `W` le. A leitura fica **mais fraca** para
a tese de convergencia e **mais relevante** para o objeto da tarefa, porque `argmax_A` diferente de
`argmax_Q` significa que as duas estatisticas escolheriam `W` diferentes sob a mesma forma. Titulo
e frase foram trocados, com a frase antiga citada no lugar.

### Defeito 2 — a secao 3.3 lia direcao num numero que a secao 4 declara indistinguivel de acaso

**O que a r3 afirmava**, na secao 3.3, onde o veredito e enunciado: *"Um `tau` **negativo**
significa que a forma mediana nao apenas reordena: ela ordena, na media dos pares, na direcao
**contraria** a da forma media."*

**Medido** (`errata-r4.js`, etapa 2, que reusa a etapa 2 de `errata-r3.js`):

| grandeza | valor |
|---|--:|
| `tau-b` observado nos sete `W` | `-0,1429` |
| concordantes / discordantes / pares | `9` / `12` / `21` |
| `P(tau-b <= -0,1429)` sob o nulo pre-registrado da secao 1.4 | `0,3863` |
| indistinguivel de acaso ao limiar convencional `0,05` | **sim** |

`P = 0,3863`, e a secao 4 (e a secao 15, defeito 2) desta **mesma entrega** ja escrevem, com esse
mesmo numero, que os valores observados *"sao sorteios comuns sob o nulo: nenhum deles se distingue
de acaso"*. Um valor que a propria entrega declara indistinguivel de acaso **nao sustenta
afirmacao sobre a DIRECAO** em que a forma mediana ordena — direcao e inferencia sobre o processo
que gerou os dados, e e justamente o que um `P` grande recusa a distinguir.

**O que sobrevive, e que e o que o numero de fato mede:** a contagem amostral. Nos 21 pares,
**12 discordam e 9 concordam**. Isso e descricao do observado, nao inferencia, e por isso nao
depende do nulo. E o que a palavra *"significa"* excedia.

**Terceira volta da mesma classe, e a razao de ela ter escapado.** A r1 lia *"reordena mais"*, a r2
trocou por *"reordena menos"*, a r3 **retirou** a classe nas secoes 4, 6, 14 e 15 — e deixou a
secao 3.3 intacta. A causa e localizada e vale registrar: o `P = 0,3863` **nasce** na r3, entao
quando a r3 varreu as leituras de magnitude ela varreu as secoes que a devolucao da r2 nomeava, e
nao a secao onde o veredito e enunciado, que a devolucao da r2 nao tinha motivo para nomear. Uma
correcao guiada pela lista de coordenadas da devolucao alcanca as coordenadas, nao a classe. Nesta
volta varri a classe: **`OP-631` ja cobre a taxa de escape de revisao** que isto exemplifica, e
nao proponho oportunidade nova.

### Defeito 3 — tres afirmacoes de ineditismo sem uma busca de precedencia que as sustente

**O que a r3 afirmava**, em tres lugares: o titulo da secao 5.1, a secao 7.3 e o titulo da secao
3.1 — as tres frases estao citadas na tabela do conserto, abaixo. O terceiro lugar **nao** estava
nomeado na devolucao; eu o achei varrendo a classe, pela razao do paragrafo final do defeito 2.

**Medido** (`errata-r4.js`, etapa 3). A pergunta e uma so: existe, dentro do bundle congelado, um
resultado de precedencia que qualquer leitor possa conferir?

| medicao | resultado |
|---|---|
| ocorrencias de `precedenc`, `inedit`, `originalidade` nos quatro documentos do bundle (`prova-contexto.md`, `instrucoes.md`, `tarefa.md`, `manifesto.md`) | **1**, e e uma linha de `Exclusoes` |
| secao de `bundle/prova-contexto.md` que **publica** resultado de precedencia | **NENHUMA** (os titulos sao: `Prova de contexto`, `Fontes incorporadas`, `Contabilidade do teto`, `Exclusoes`, `Referencias nao resolvidas`) |
| linhas que **apontam** para um resultado de precedencia | **1** |
| ocorrencias do mesmo vocabulario no corpo da entrega (fora desta secao 16) | **impresso por `errata-r4.js` a cada execucao, e nao congelado aqui** — ver o paragrafo seguinte |

**Por que este ultimo numero nao esta congelado numa tabela.** Ele muda com o proprio conserto:
toda frase que **declara a incerteza** usa o vocabulario que a medicao conta, entao um valor
publicado aqui envelheceria na edicao seguinte e viraria numero sem fonte. `errata-r4.js` o imprime
a cada execucao, e o que importa e a leitura: **antes do conserto o corpo da entrega tinha zero
ocorrencias das tres palavras** — medida que a devolucao publica e que eu reconferi por
`grep -icE "precedenc|inedit|originalidade"` na copia entregue, antes de editar qualquer linha.
**Esse zero era o defeito**: tres afirmacoes de ineditismo e nenhuma palavra sobre precedencia em
lugar nenhum do documento. Depois do conserto as ocorrencias existem e sao todas declaracoes de
incerteza — nas secoes 7.3, 9 e nesta — e nenhuma e afirmacao de precedencia. O que a
autoconferencia **congela** e o par que nao depende de redacao: as tres frases retiradas tem
**zero** ocorrencias fora desta secao 16, e **pelo menos uma** citacao dentro dela.

A unica mencao existente e a linha de `Exclusoes` sobre `fontes-legadas/`, que diz *"A varredura de
precedencia leu REGISTRY.md e RETRACTIONS.md e o resultado esta na secao acima"* — e **nao existe
secao acima que o publique**. A montagem afirmou ter rodado a varredura e nao publicou o resultado
dela; a entrega, por sua vez, afirmava ineditismo em tres lugares sem citar secao nenhuma. O papel
secao 0.2 e literal em ambos os pontos: resultado de lista e *"zero hits para estas consultas"* e
nunca *"zero precedentes"*, e ausencia de precedente **nao** estabelece originalidade.

**Conserto.** A devolucao dava duas portas — a secao conferida ao lado de cada frase, ou a troca da
afirmacao por declaracao de incerteza. **Escolhi a segunda, e a escolha e forcada pela medicao**:
nao ha secao conferivel para citar, entao a primeira porta nao existe neste bundle. As tres frases
sairam:

| onde | era | ficou |
|---|---|---|
| titulo da secao 3.1 | *"A serie de `mediana_recente_horas`, publicada pela primeira vez"* | *"A serie de `mediana_recente_horas` sobre a grade primaria"* — descritivo, sem afirmacao de precedencia |
| titulo da secao 5.1 | *"A consequencia que ninguem tinha medido: sob a forma mediana, `Q` perde a robustez pela qual foi escolhida"* | *"A consequencia que esta medicao expoe: ..."* — afirma o que esta medicao mostra, nao o que outros nao mostraram |
| secao 7.3 | *"... exatamente como a secao 5.1 enuncia, e nao havia sido medido."* | *"... exatamente como a secao 5.1 enuncia. **Nao afirmo que isto seja inedito**: nao ha, no bundle congelado, resultado de precedencia que eu possa citar"* |

**Uma tentacao recusada, e vale dizer qual.** Para o titulo da 3.1 escrevi primeiro *"que nenhuma
fonte do bundle publica"*, que parecia a troca conservadora. Medi antes de deixar: o termo
`mediana_recente_horas` aparece em **8 dos 19** arquivos do bundle. Nenhum deles publica a **serie
por instante**, mas separar "publica o termo" de "publica a serie" exigiria uma medicao que eu nao
fiz, e trocar uma afirmacao de precedencia por uma afirmacao de ausencia nao medida seria repetir a
anatomia de `OP-451` e a de `OP-656`. O titulo ficou puramente descritivo, sem afirmacao de
ausencia nenhuma.

**Onde estas tres frases foram para, e por que nao ha citacao verbatim ao lado de cada titulo.** As
tres frases retiradas estao citadas **nesta secao**, na tabela acima, e nao ao lado de cada titulo
consertado. Diferenca deliberada em relacao as erratas r2 e r3: um titulo de secao com um bloco de
retratacao dentro dele quebra a navegacao do documento, e uma afirmacao de precedencia repetida
verbatim ao longo do texto e exatamente o que um leitor apressado citaria de volta. A
autoconferencia de `errata-r4.js` mede isto: as tres frases tem **zero** ocorrencias fora desta
secao 16.

### Divergencias entre a minha medicao e a devolucao, declaradas como o papel 9.1 manda

**Nenhuma que contrarie a devolucao.** Os tres defeitos se confirmaram com os mesmos numeros que
ela publica: `[4,3,1,2]` contra `[4,3,2,1]`, dois dos quatro postos, `argmax_A = 7` contra
`argmax_Q = 10`; `P = 0,3863` sob o nulo pre-registrado; e zero ocorrencias do vocabulario de
precedencia na entrega.

**Um acrescimo, declarado como acrescimo.** A devolucao nomeava duas coordenadas do defeito 3
(as linhas dos titulos da 5.1 e da 7.3). Achei uma **terceira** da mesma classe, no titulo da
secao 3.1, e a consertei junto. Isto vai alem do que a devolucao pediu e digo por que: as tres
voltas anteriores mostram que corrigir as coordenadas nomeadas e deixar a classe viva produz a
volta seguinte pela mesma causa. Se o revisor entender que o acrescimo excede o escopo da
devolucao formal, a linha do titulo da 3.1 e a unica edicao desta volta que nao estava nomeada, e
esta isolada.

**Uma medicao da devolucao que eu qualifico, sem a contrariar.** A devolucao mede *"grep
case-insensitive por `precedenc`, `inedit` e `originalidade` na entrega inteira devolve ZERO
ocorrencias"* e conclui que nao ha busca de precedencia. Confirmo o zero e a conclusao. Acrescento
o que o grep na entrega nao alcanca: a causa nao esta so na entrega, esta no **bundle** — a linha
de `Exclusoes` que aponta para um resultado de precedencia inexistente e da etapa 0, que foi minha.
Registro isso como defeito da minha propria montagem, e nao o uso para diminuir o defeito da
entrega.

### Alcance desta errata

`Q` **nao** e invariante a troca de forma na grade primaria. **Nenhum dos tres defeitos desta volta
alcanca essa conclusao**, e nada nela se move: o veredito continua `[7,5,6,4,3,2,1]` contra
`[5,4,1,2,7,6,3]`, `dispara: false`, sete postos mudados de sete, decidido por **igualdade exata**
dos sete postos. Nem a contagem da 7.3, nem o sinal de `tau`, nem as frases de ineditismo entram
nessa conta. Os ground truths seguem `70/70`, `7/7`, `7/7`, e os quatro digests de entrada `4/4`.

O que esta errata muda e **lastro, magnitude e escopo**: uma contradicao interna entre duas secoes
foi resolvida a favor do numero que o instrumento produz, e na direcao que **enfraquece** a leitura
de convergencia; uma leitura de direcao foi retirada e substituida pela contagem amostral, que e o
que o `P` sustenta; e tres afirmacoes de precedencia viraram descricao e declaracao explicita de
incerteza.

**Nao promovi claim, nao integrei a propria entrega, nao reabri o merito e nao rebaixei severidade
nenhuma.** Nao mexi na faixa congelada *(nota da r5: falso para a linha 10; secao 17, defeito
2)*, nao editei `replay.js`, `invariancia-forma.js`,
`errata-r2.js` nem `errata-r3.js`, e nao escrevi uma linha fora da `outbox/`.

## 17. Errata r5 — 2026-10-05, escrita FORA da faixa congelada

Esta secao existe porque `RC-T-112-r4` (`agente-2`, `bloqueante`) foi fechado em 2026-09-09 **por
roteamento, e nao por conserto** — a entrada 3 do historico do parecer diz isso com essas letras —,
com os dois achados transferidos para `OP-676` e `OP-677` (as duas `aceita`). O `diretor`
(`agente-1`, evento `000031`) reabriu a tarefa por reescopo do conserto e fixou o que esta volta
entrega: reescrever as duas afirmacoes de ausencia, varrer a **classe** por vocabulario, tratar a
faixa congelada, **sem** refazer o experimento e **sem** mudar o veredito.

**Quem escreve.** O executor desta volta e `agente-4`, que tambem remontou o bundle em 2026-10-05
(etapa 0). As voltas r1 a r4 foram executadas e montadas por `agente-1`. Nao herdo autoria de
nada: o experimento, a hipotese e a pergunta sao de Guilherme Farias Lima, e o texto das secoes
0 a 16 e de quem o escreveu em cada volta.

**Reconferido antes de editar** (papel, secao 9.1), e nada daqui foi herdado sem comando:

- `sha256sum outbox/resultado.md` antes da primeira edicao: `0d2200ff...c435`, o mesmo julgado em
  `RC-T-112-r4` e o mesmo da copia congelada no bundle remontado — `errata-r5.js` etapa 1
  reconfere a copia a cada execucao;
- as duas frases do achado 1 estavam nas linhas **210** e **643** da r4: medido na montagem por
  `grep -nE 'nunca foi publicada|primeira publicacao'`, e reproduzido por `errata-r5.js` etapa 2
  como **controle positivo** sobre a copia r4 do bundle;
- `node outbox/codigo/invariancia-forma.js`, contra o bundle remontado: quatro digests de entrada
  `bate: true`, `ground_truth_passou: true`, `media_reproduz_RES_T_107_secao_3_2: true`, e o
  veredito `[7,5,6,4,3,2,1]` contra `[5,4,1,2,7,6,3]`, `dispara: false`, `quantos_mudaram: 7`.

### Defeito 1 — duas afirmacoes de ausencia universais sobreviveram a r4 (`RC-T-112-r4` achado 1; `OP-676`)

**O que a r4 dizia**, citado para nao ser apagado:

- secao 2.2, item 2 (linhas 209-213 da r4): *"e ainda assim `P25` e `P75` da forma mediana
  continuam sem testemunha externa, porque a serie de `mediana_recente_horas` por instante
  **nunca foi publicada em fonte nenhuma** — e exatamente a limitacao de `RES-T-107` secao 8 que
  criou esta tarefa. Esta entrega e a primeira publicacao dessa serie (secao 3.1), e por isso o
  proximo a medi-la tera testemunha que eu nao tive."*;
- secao 10, item 3 (linhas 642-643 da r4): *"Esta entrega e a primeira publicacao da serie; o
  proximo a medi-la tera contra o que conferir, eu nao tive;"*.

**Por que caem.** As duas quantificam sobre todas as fontes, e um contraexemplo basta:
`research/tarefas/T-105/outbox/tabelas/medicao.txt` (congelado no bundle; T-105 `concluida`)
publica a coluna `rec2d mediana` na secao 5.4 (17 pares ponto/estado) e na secao 5.5 (estado
`criada` nos oito pontos de `RES-T-047`: `8.5 / 8.5 / 48.4 / 43.3 / 30.9 / 28.9 / 16.5 / 6.9`), e
`varredura-estados.js` linha 524 (congelado) imprime ali `j.mediana_recente_horas` com
`j = c.janela[W]`. E outra grade, um `W` so (`2d`) e outro tratamento — o que derruba a frase
universal e **nao** derruba a restrita. A atribuicao tambem nao sustentava a versao forte: o que
`RES-T-107` secao 8 mede e uma limitacao sobre **uma** fonte (`RES-T-106` secao 8.2).

**O que ficou.** Reescrevi em vez de so retirar, porque a secao 2.2 precisa dizer qual e o limite
da evidencia. As duas frases novas afirmam so o que a entrega controla: os quartis *"continuam sem
testemunha externa **nesta entrega**: nenhuma das tres conferencias os toca"* — verdadeiro por
construcao, porque GT1, GT2 e GT3 estao definidos na secao 2.1 —, e nomeiam `RES-T-105` pelo que
ele publica e pelo que nao serve aqui. **Nao afirmo ausencia sobre fonte nenhuma**: nem sobre o
repositorio, nem sobre o bundle. A troca que `RC-T-112-r4` sugeria para a 2.2 (*"nenhuma fonte do
bundle publica a serie ... sobre a grade primaria para os sete `W`"*) **ficou falsa com a
remontagem**: o bundle de 2026-10-05 congela a copia r4 desta entrega, que publica exatamente essa
serie na secao 3.1. Divirjo do texto sugerido por isso, e nao do achado.

**No mesmo paragrafo, dois achados abertos que a r4 nao alcancou.** A secao 2.2 dizia que GT3
*"fixa o `min` e o `max` de cada serie e nada mais"* e que, com GT1, ficavam *"pinados quatro
funcionais do mesmo objeto"*, fechando em *"quatro funcionais pinados de fora"*. `RC-T-112-r2`
achado 4 mede (multiplicando a serie por constante, GT3 continua `7/7`) que GT3 pina **uma razao**;
`RC-T-112` achado 5 mede que, com `min` no piso, os dois lados de GT3 sao saidas arredondadas do
mesmo `replay.js`. O texto novo diz **tres** restricoes externas, uma delas razao, e qualifica o
regime de piso. Declaro alcancados esses dois achados **neste lugar**; o julgamento e do
`revisor-critico`, e os demais achados de `RC-T-112`, `RC-T-112-r2` e `RC-T-112-r3` nao foram
retrabalhados nesta volta.

**Os marcadores da r4 que afirmavam a classe varrida.** A secao 8 dizia que *"o ineditismo deixa de
ser afirmado"*; recebeu nota datada de que a oracao era falsa quando escrita. A secao 9 item 5 fica
como esta, porque era verdadeira (declarava incerteza), e recebeu nota sobre o bundle novo.

**A classe, e nao as coordenadas — o que `errata-r5.js` etapa 2 mede.** O instrumento da r4 contava
tres frases nomeadas e fechava `10/10`; o desta volta varre o **arquivo inteiro** com o regex
impresso na saida (13 alternativas: as nove do vocabulario minimo das Instrucoes, mais
`sem precedente`, `nao existe`, `sem testemunha` e `ausen`) e **nao produz placar sobre lista
nomeada**. O que ele confere e uma bijecao: toda ocorrencia do arquivo tem uma linha na tabela
*Disposicao por ocorrencia*, no fim desta secao, com um de cinco rotulos, e toda linha da tabela
aponta para uma ocorrencia real. A tabela nao contem o vocabulario, para nao se cobrir a si mesma.
Dois controles positivos: na copia r4, a varredura tem de acusar as linhas 210 e 643; na entrega
atual, os fragmentos `nunca foi publicada` e `primeira publicacao` tem de aparecer citados nesta
secao e em nenhuma outra. A contagem de ocorrencias e impressa a cada execucao.

**O que este instrumento NAO alcanca, e digo antes que o revisor diga.** Afirmacao de ausencia
escrita sem nenhuma das 13 alternativas — *"zero"*, *"nao aparece"*, *"nao ha"*, *"sem fonte"* —
escapa da varredura. Nao alarguei para `zero` e `nao ha` porque o arquivo os usa em dezenas de
medicoes e incertezas declaradas, e a tabela viraria inventario do documento em vez de controle.
O que a bijecao garante e mais estreito e verificavel: **nenhuma ocorrencia do vocabulario
declarado esta sem leitura escrita**. A disposicao de cada linha e juizo meu, e e ali que o
revisor deve atacar.

### Defeito 2 — a faixa congelada mudou de `sha256` e a r4 atestou que nao (`RC-T-112-r4` achado 2; `OP-677`)

**O que a r4 dizia**, citado: *"A faixa congelada continua intocada nos bytes originais, como desde
a r2 — a primeira linha que esta volta altera e a **220**, e a faixa termina na 147."*, e, no
alcance, *"Nao mexi na faixa congelada"*. As duas receberam nota datada no lugar.

**Medido**, pela receita da secao 1.7 (do byte 0 ate o fim da linha que comeca com
`Nada acima desta linha foi alterado`, normalizado para `LF`):

| volta | fonte do numero | bytes | `sha256` da faixa | `sha256` da faixa sem a linha `^atualizado_em:` |
|---|---|--:|---|---|
| r1, r2, r3 | Instrucoes do bundle, item 4 (`git show` nos commits `2dea3720`, `66c15285`, `ee212397`) | 9.016 | `17fdc654...940b` | `e1ba441d...f4e7` |
| r4 | `errata-r5.js` etapa 1 sobre a copia congelada | 9.016 | `0faf90fd...92a7` | `e1ba441d...f4e7` |
| r5 (esta) | `errata-r5.js` etapa 1 sobre a entrega | 9.016 | `17a410f2770eac074838c5334b18bd889b8f2db5149dd7fc2edccc78142fe5dc` | `e1ba441d5a161d240d353a53b00a26a4038598bdeba3bbd62d317a3ee8cff4e7` |

A linha da faixa que difere entre r4 e r5 e **uma**, a **10**: `atualizado_em: 2026-09-08` ->
`2026-10-05` (`errata-r5.js` etapa 1 a lista e confere que e a unica).

**Declarei, e nao restaurei.** Restaurar `atualizado_em` para `2026-09-07` devolveria o `17fdc654`
ao custo de gravar um metadado falso no front matter; e a receita da secao 1.7 e pre-registro e nao
se reescreve. O que sustenta *"o texto do pre-registro nao mudou desde a r1"* passa a ser a quinta
coluna — a faixa sem a linha de metadado —, **identica nas cinco versoes** e recomputavel do bundle
para r4 e r5. E controle complementar declarado agora, e nao pino pre-registrado: ele nao recupera
o lastro criptografico que a secao 14 retratou, e a ordem "escrevi antes de medir" continua
sustentada so pelo ledger e pela palavra de quem escreveu, como a secao 8 ja concede. A guarda
que meca isto entre voltas e o objeto de `OP-677`, e nao desta tarefa.

### Defeito 3 — o bundle remontado repete a linha que remete a uma varredura de precedencia que nao esta nele (meu, etapa 0)

`node outbox/codigo/errata-r4.js`, etapa 3, contra o bundle de 2026-10-05: *"secao que PUBLICA
resultado de precedencia: NENHUMA"*, e a linha que aponta para uma e a de `fontes-legadas/` em
`Exclusoes`, escrita por mim. A varredura de 2026-09-07 esta numa secao `## Portao de precedencia`
do `manifesto-montagem.md`, que eu sei por ter remontado a partir dele, e essa secao nao chega ao
bundle — so `## Instrucoes`, `## Arquivos`, `## Exclusoes` e `## Referencias nao resolvidas` sao
transportados (leitura de `montar-contexto.js` feita na etapa 0, consistente com os titulos que a etapa 3 imprime, e nao medicao desta volta). E a mesma anatomia que a secao 16 registrou contra a montagem de 2026-09-07, agora
cometida por mim, e nao a uso para diminuir nada. Nao muda o texto da entrega: a secao 9 item 5 ja
declara incerteza e nao afirma precedencia. Proponho a oportunidade em `outbox/propostas.md`.

### Efeito da remontagem sobre a reproducao das erratas anteriores

O bundle mudou; os scripts das r2, r3 e r4 **nao** mudaram (digests `LF` da secao 13 reconferidos
nesta volta por `tr -d '\r' | sha256sum`: os cinco batem). Rodados contra o bundle novo:

- `errata-r2.js`: autoconferencia `7/7`, sem mudanca;
- `errata-r3.js`: autoconferencia **`8/9`**. Cai *"nenhuma testemunha congelada carrega 0,020"*:
  o bundle novo congela `RC-T-112`, `RC-T-112-r2`, `RC-T-112-r3` e a copia r4 desta entrega, e
  todos **citam** o numero retirado. `errata-r5.js` etapa 3 confere que todo arquivo de
  `bundle/arquivos/` que carrega `0,020` e dessa familia — nenhum e testemunha de `RC-T-072`. A
  afirmacao da secao 15 era sobre os 19 arquivos do bundle de 2026-09-07 e continua de pe para ele;
  nao reescrevo `errata-r3.js`;
- `errata-r4.js`: autoconferencia `10/10`, mas a contagem da primeira linha da tabela do defeito 3
  da secao 16 (*"1"* ocorrencia nos quatro documentos) vale para o bundle de 2026-09-07; contra o
  novo a etapa 3 imprime `6` em `prova-contexto.md` e `2` em `instrucoes.md`, que sao, por `grep -niE` nos dois arquivos,
  nomes de arquivo de `RC-T-112-r4` e frases minhas que descrevem o defeito.

**Uma observacao de disco, sem consequencia sobre digest.** A secao 13 da r4 dizia `CR = 0` nos
sete arquivos da `outbox`. Hoje, `grep -c $'\r'` acusa `CR` nas copias de trabalho dos cinco
artefatos anteriores (`invariancia-forma.js`, `formas.txt`, `errata-r2.js`, `errata-r3.js`,
`errata-r4.js`); os digests `LF` continuam os publicados. Nao editei esses arquivos.

### Divergencias entre a minha medicao e o parecer, declaradas como o papel 9.1 manda

- **O texto sugerido para a secao 2.2** — ver defeito 1: a remontagem o tornou falso, e usei
  escopo "nesta entrega" no lugar de escopo "no bundle";
- **o texto sugerido para a secao 16** pedia trocar *"a primeira linha que esta volta altera e a
  220"* por *"a primeira linha de conteudo ..."*. Nao reescrevi a secao 16: errata datada recebe
  nota, e a nota aponta para este defeito 2, onde esta o numero medido.

### Classificacao desta volta, e a pergunta de transferencia

**Estado de execucao: `passou`**, inalterado, e **rigor R2**, inalterado: nenhum numero do veredito
foi tocado. O que esta volta muda e **escopo de afirmacao** e **lastro de atestacao**.

**A estrutura abstrata se aplica a outra frente? Sim.** Autoconferencia de errata como bijecao entre
ocorrencias de um vocabulario de classe e uma tabela de disposicoes, com controle positivo sobre a
versao anterior do proprio artefato. Frentes candidatas: as entregas que `OP-676` nomeia no criterio
de morte (`RES-T-120`, `RES-T-148`). Custo: um script por entrega. Risco de falsa analogia: o
vocabulario certo depende da classe de defeito; o desta volta mede ausencia, nao precedencia nem
magnitude.

### Artefatos desta volta

| arquivo | bytes (LF) | `sha256` (LF) |
|---|--:|---|
| `outbox/codigo/errata-r5.js` | 13.417 | `17ebca797555ea831fddad4b3f0752dbf42db961ca6e1e87f45c739c17be2418` |
| `outbox/propostas.md` | (variavel) | uma proposta nova, de oportunidade |

`outbox/resultado.md` nao se auto-hasheia (secao 13). **Nao promovi claim, nao integrei, nao
reabri merito, nao rebaixei severidade, nao fechei parecer**, nao editei `replay.js`,
`invariancia-forma.js`, `errata-r2.js`, `errata-r3.js`, `errata-r4.js` nem `formas.txt`, e nao
escrevi fora da `outbox/`. Na faixa congelada, a unica linha alterada e a 10, declarada acima.

### Disposicao por ocorrencia

Rotulos: `citacao-de-frase-retirada` (frase retirada ou marcada falsa, citada como registro);
`afirmacao-com-escopo-e-fonte` (escopo explicito e comando ou secao conferida ao lado);
`incerteza-declarada`; `uso-nao-afirmativo` (ordinal, legenda, regra de procedimento,
autorreferencia, descricao de defeito); `regra-citada` (norma do papel). Conferida por
`errata-r5.js` etapa 2.

| linha | disposicao | lastro |
|--:|---|---|
| 87 | uso-nao-afirmativo | leitura do nulo no pre-registro |
| 147 | uso-nao-afirmativo | ordinal |
| 214 | afirmacao-com-escopo-e-fonte | escopo: esta entrega; secao 2.1 define GT1-GT3 |
| 231 | uso-nao-afirmativo | legenda da tabela |
| 364 | uso-nao-afirmativo | ordinal de posto |
| 404 | uso-nao-afirmativo | ordinal de instante |
| 490 | afirmacao-com-escopo-e-fonte | escopo: bundle de 2026-09-07; errata-r3.js etapa 1 |
| 561 | uso-nao-afirmativo | ordinal de posto |
| 574 | incerteza-declarada | secao 16 defeito 3; errata-r4.js etapa 3 |
| 596 | incerteza-declarada | secao 8, limite declarado |
| 609 | uso-nao-afirmativo | descricao do defeito |
| 612 | citacao-de-frase-retirada | nota r5 logo abaixo |
| 614 | uso-nao-afirmativo | nota r5, descricao do defeito |
| 617 | uso-nao-afirmativo | bullet r5, descricao do defeito |
| 636 | incerteza-declarada | secao 9 item 5 |
| 641 | regra-citada | papel secao 0.2 |
| 642 | incerteza-declarada | secao 9 item 5 |
| 738 | uso-nao-afirmativo | ordinal |
| 760 | uso-nao-afirmativo | autorreferencia de digest |
| 858 | afirmacao-com-escopo-e-fonte | errata-r2.js: 8.934 B contra 8.976 B |
| 864 | incerteza-declarada | secao 14, duas leituras |
| 888 | uso-nao-afirmativo | ordinal |
| 913 | uso-nao-afirmativo | ordinal de posto |
| 1080 | uso-nao-afirmativo | ordinal de posto |
| 1100 | uso-nao-afirmativo | ordinal |
| 1174 | citacao-de-frase-retirada | nota r5; secao 17 defeito 2 |
| 1196 | uso-nao-afirmativo | ordinal de posto |
| 1252 | uso-nao-afirmativo | titulo de defeito |
| 1263 | afirmacao-com-escopo-e-fonte | errata-r4.js etapa 3; bundle de 2026-09-07 |
| 1273 | uso-nao-afirmativo | comando citado |
| 1274 | afirmacao-com-escopo-e-fonte | grep -icE na copia r3 |
| 1281 | afirmacao-com-escopo-e-fonte | errata-r4.js etapa 3 |
| 1283 | uso-nao-afirmativo | descricao do defeito |
| 1285 | regra-citada | papel secao 0.2 |
| 1289 | afirmacao-com-escopo-e-fonte | errata-r4.js etapa 3 |
| 1294 | citacao-de-frase-retirada | tabela do conserto r4 |
| 1295 | citacao-de-frase-retirada | tabela do conserto r4 |
| 1296 | citacao-de-frase-retirada | tabela do conserto r4 |
| 1298 | citacao-de-frase-retirada | tentacao recusada na r4 |
| 1302 | uso-nao-afirmativo | argumento da r4 |
| 1304 | uso-nao-afirmativo | descricao do titulo |
| 1330 | afirmacao-com-escopo-e-fonte | grep da devolucao, reconferido na r4 |
| 1333 | afirmacao-com-escopo-e-fonte | errata-r4.js etapa 3 |
| 1342 | uso-nao-afirmativo | descricao do defeito |
| 1362 | uso-nao-afirmativo | escopo desta volta |
| 1372 | uso-nao-afirmativo | ordinal de edicao |
| 1376 | citacao-de-frase-retirada | comando do controle positivo |
| 1382 | uso-nao-afirmativo | titulo de defeito |
| 1387 | citacao-de-frase-retirada | texto da r4, secao 2.2 |
| 1388 | citacao-de-frase-retirada | texto da r4, secao 2.2 |
| 1389 | citacao-de-frase-retirada | texto da r4, secao 2.2 |
| 1391 | citacao-de-frase-retirada | texto da r4, secao 10 item 3 |
| 1407 | uso-nao-afirmativo | autorreferencia desta entrega |
| 1408 | citacao-de-frase-retirada | texto sugerido em RC-T-112-r4 |
| 1423 | citacao-de-frase-retirada | texto da r4, secao 8 |
| 1430 | uso-nao-afirmativo | lista do regex |
| 1435 | uso-nao-afirmativo | descricao do controle positivo |
| 1438 | uso-nao-afirmativo | limite do instrumento |
| 1449 | citacao-de-frase-retirada | texto da r4, secao 16 |
| 1496 | uso-nao-afirmativo | ordinal de linha de tabela |
| 1510 | citacao-de-frase-retirada | texto da r4, secao 16 |
| 1511 | citacao-de-frase-retirada | texto sugerido em RC-T-112-r4 |
| 1523 | uso-nao-afirmativo | descricao do vocabulario |
