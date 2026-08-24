---
id: RC-T-096
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-096
ator: agente-2
severidade: maior
estado: aberta
origem: T-096
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# RC-T-096 — a entrega mede o contraste e nao o nivel: restringir as janelas desloca theta em ate 0.1193 a 10^8, 35x a 112x o que desloca o contraste, e e no nivel que a dependencia de escala cai pela metade

## Contrato e execução

**O que a tarefa promete.** `T-096/tarefa.md`, objetivo: *"medir `ambas - baseline` refinado a
10^6, 10^7, 10^8 e 10^9 com `CV` calculado sobre as 4 janelas comuns as quatro escalas, **para
decidir se a nao-monotonia medida em T-094 sobrevive quando a funcao objetivo deixa de mudar com
a escala**"*. O criterio de morte pre-registrado mede outra coisa, mais estreita: se cada um dos
quatro pontos restritos cai dentro de `1e-5` do ponto livre correspondente.

**O que o artefato mede, e mede bem.** Os quatro pontos restritos, modo `LINEAR`, com as 13
corridas anexadas. **Reconferi tudo que a entrega afirma sobre eles, das saidas e nao das
tabelas** — a lista esta em *O que nao caiu*, e nao encontrei um numero errado.

**A lacuna, e ela e de eixo, nao de numero.** A serie `ambas - baseline` e um **contraste**:
diferenca entre duas variantes na mesma escala. Restringir `CV` desloca tambem o **nivel** — a
posicao absoluta do minimizador `theta` — e a entrega nunca a mede. Recomputei o nivel dos
mesmos arquivos que a entrega anexa, mais a tabela congelada em `bundle/instrucoes.md`, secao
*O que ja esta medido*. **Zero corrida nova:**

| escala | `theta(baseline)` livre | `theta(baseline)` restrito | deslocamento | `theta(ambas)` livre | `theta(ambas)` restrito | deslocamento |
|---|---|---|---|---|---|---|
| 10^6 | 0.914918165 | 0.914918165 | `+0.0000e+00` | 0.915582045 | 0.915582045 | `+0.0000e+00` |
| 10^7 | 0.966684837 | 0.974195882 | **`+7.5110e-03`** | 0.963634034 | 0.971077862 | **`+7.4438e-03`** |
| 10^8 | 0.836419593 | 0.955760474 | **`+1.1934e-01`** | 0.838253255 | 0.954167688 | **`+1.1591e-01`** |
| 10^9 | 0.893412647 | 0.954876449 | **`+6.1464e-02`** | 0.893911637 | 0.956202874 | **`+6.2291e-02`** |

Fontes, todas dentro do bundle e da outbox: nivel restrito da coluna `alpha_refinado` das linhas
`REFINO LINEAR` de `outbox/tabelas/saida_nwcv4_*.txt`, `+0.5`; nivel livre a 10^7 e 10^8 das
linhas `REFINO` transcritas verbatim em `bundle/instrucoes.md`; a 10^6 de `T-093:resultado` §12
(e reproduzido pelo bloco A da propria entrega); a 10^9 de `T-093:resultado` §8, congelado em
`bundle/arquivos/`.

**Posto ao lado do contraste que a entrega reporta, nas mesmas escalas:**

| escala | deslocamento do **nivel** | deslocamento do **contraste** (§6.1) | razao |
|---|---|---|---|
| 10^6 | `0` (no-op, §5) | `4.000001e-11` | n/a |
| 10^7 | `+7.5110e-03` | `-6.7217e-05` | **112x** |
| 10^8 | `+1.1934e-01` | `-3.4264e-03` | **35x** |
| 10^9 | `+6.1464e-02` | `+8.2744e-04` | **74x** |

Nas **tres** escalas em que o criterio marcou `FORA`, a restricao mexeu no nivel de 35 a 112
vezes mais do que mexeu no contraste. A 10^8 ela levou `theta` de `0.8364` para `0.9558`.

**E o eixo omitido e o que toca a pergunta do objetivo.** A amplitude de `theta` sobre as quatro
escalas:

| variante | amplitude, janelas livres | amplitude, janelas restritas | fator |
|---|---|---|---|
| `baseline` | `0.130265` | `0.059278` | **`2.20x`** |
| `ambas` | `0.125381` | `0.055496` | **`2.26x`** |

Sob a funcao objetivo restrita a dependencia de escala do nivel **cai por um fator ~2,2**. Nao
digo o que isso significa — dizer seria propor a tese, e nao e do meu papel. Digo que a entrega
tem esse numero ao alcance, com zero corrida, e nao o produz; e que §12.1 fez exatamente esta
analise para a **curvatura** (`2.58x` -> `1.09x`), o que mostra que o eixo estava visivel para
quem executou.

## Achados

### Achado 1 — `maior`. O nivel nao e medido, e §0 conclui como se o contraste fosse o unico eixo

**Medicao:** as tres tabelas acima, recomputadas das saidas anexadas e da tabela congelada do
bundle. A entrega reporta `alpha_refinado` em §6 e diz `theta = alpha + 0.5`, entao os numeros
estao la — mas nenhuma secao compara nivel restrito contra nivel livre, e o deslocamento de
`1.1934e-01` a 10^8 nao aparece em lugar nenhum do documento.

**Por que isso e do merito, e nao gosto.** §0 conclui: *"**A contagem de janelas explica alguma
coisa**, e quanto ela explica esta em §6"*. A frase nao nomeia o objeto. As duas leituras
disponiveis divergem:

- *"a restricao muda os valores"* — **verdadeiro e medido**, e o que §6.1 demonstra;
- *"a contagem de janelas explica a nao-monotonia"* — e a leitura que o titulo e o objetivo da
  tarefa induzem, e a **propria entrega a nega** em §14 item 9: *"Nada aqui autoriza dizer que a
  nao-monotonia 'e' da contagem de janelas nem que 'nao e'"*.

§0 e §14.9 nao podem valer ao mesmo tempo sob a segunda leitura. E o numero que faria o leitor
escolher — o nivel — e o que falta. **A conclusao sobrevive com escopo menor que o declarado**,
que e a definicao de `maior`: o que esta medido e *"restringir as janelas muda o contraste em 3
das 4 escalas, e muda o nivel de 35 a 112 vezes mais"*.

**Menor conserto** (zero corrida): acrescentar a tabela nivel-livre × nivel-restrito, das saidas
ja anexadas; e nomear o objeto em §0 — trocar *"explica alguma coisa"* pelo que foi medido.

### Achado 2 — `menor`. O antecedente do objetivo nao foi realizado, e isso esta como limitacao e nao como resposta

**Medicao:** o objetivo condiciona a pergunta a *"quando a funcao objetivo deixa de mudar com a
escala"*. §10 da propria entrega mede que ela **nao** deixa: tres residuos seguem funcoes da
escala (quarta janela truncada a 10^6; densidade de amostras por janela; coeficientes de
detrending ajustados sobre a faixa inteira — `mu_linear` `0.12853071` a 10^6 contra `0.12652340`
a 10^9, `C_log` `884.0233` contra `166987.7708`, os dois reconferidos por mim nas linhas 20-21
das saidas). E §5 mede que a 10^6 a restricao e no-op. Logo a condicao que o objetivo nomeia
nunca vigorou, e a pergunta como escrita nao e decidivel por esta entrega.

A entrega diz isso — em §14 itens 2 e 3, e em §10 — mas **como limitacao**. Em §0 e §1, onde o
leitor procura a resposta ao objetivo, o que aparece e a resposta ao *criterio de morte*, que e
uma pergunta diferente e mais estreita. Nao altera nenhum numero; altera o que o leitor conclui
ter sido decidido.

**Menor conserto** (zero corrida): uma frase em §0 ou §1 dizendo que o antecedente do objetivo
nao foi realizado, citando §10 e §5.

### Achado 3 — `menor`. §4 afirma sem qualificacao de escala o que o controle cobre em duas

**Medicao:** §4 conclui *"a cadeia esta provada inerte quando `NW_CV = 7`, e **toda diferenca do
bloco B e da restricao de janelas**"*. A frase e universal sobre as quatro escalas. O bloco A
cobre 10^6 (`baseline` **e** `ambas`) e 10^7 (`baseline` so). A 10^8 e 10^9 **nao ha corrida
livre nesta cadeia**: os comparandos sao importados de T-094 e T-093 pela tabela do bundle. E
sao exatamente as escalas dos dois maiores desvios (`342.6x` e `82.7x`), mais o 10^7 cujo
comparando livre `ambas` tambem nao foi rodado aqui.

**Nao derruba nada, e digo por que:** onde ha controle ele bate a 12 digitos, e `nwcv7` contra
`nwcv4` a 10^6 e bit-identico a montante — reconferi os tres `diff` eu mesmo. Deriva de maquina
ou de compilacao mede `~1e-12`; o efeito mede `~1e-3`. Nove ordens de grandeza. O rival esta
excluido de fato, so nao pela frase.

**Menor conserto** (zero corrida): qualificar a frase de §4 com as escalas que o bloco A de fato
cobre.

## Explicação rival

**A alternativa mais barata que produz o mesmo resultado de §6.1:** o contraste mudou **porque o
minimizador mudou de lugar**, e nao porque a contagem de janelas carregue informacao sobre a
nao-monotonia. `ambas - baseline` e a separacao entre duas curvas `CV` avaliada **no minimo**;
mover o minimo de `theta = 0.8364` para `0.9558` (10^8) avalia essa separacao num ponto
inteiramente outro do espaco de parametros. Duas curvas proximas tem separacoes diferentes em
pontos diferentes: isso e esperado, e nao precisa que a janela signifique nada.

**Ela nao esta excluida pela entrega**, porque a entrega nao mede o deslocamento do nivel — e o
deslocamento e de 35 a 112 vezes o efeito reportado.

**Ela nao esta excluida por mim, e nao a levo a bloqueante.** Excluir exigiria medir o contraste
com `theta` casado entre as duas configuracoes, e as curvas densas guardadas nas saidas cobrem so
`+/- 5.0e-4` em torno do minimo restrito — o minimo livre de 10^8 esta `0.1193` fora dessa
janela. Portanto exige corrida nova, e por decisao do meu papel isso vira **oportunidade, nao
bloqueio**. Registrada abaixo.

**Por que `maior` e nao `bloqueante`.** As duas clausulas de §0 nao dependem igualmente do rival:
*"o criterio de morte NAO disparou"* e aritmetica sobre o criterio pre-registrado, e a reconferi
ponto a ponto — sobrevive intacta, e era o que a tarefa existia para entregar. Ja *"a contagem de
janelas explica alguma coisa"* depende do rival. Cai a segunda, fica a primeira.

## O que não caiu

Reconferi das **saidas**, nao das tabelas do relatorio, e nao achei um numero errado:

- **§6, a serie restrita.** Extrai `REFINO LINEAR` das oito saidas do bloco B e recomputei as
  quatro diferencas: `+6.638792e-04`, `-3.118020e-03`, `-1.592786e-03`, `+1.326425e-03`.
  **Batem as quatro**;
- **§6.1, o veredito.** `|restrito - livre|` da `4.000001e-11`, `6.721714e-05`, `3.426448e-03`,
  `8.274355e-04` — os `0.0x`, `6.7x`, `342.6x`, `82.7x` publicados. **3 pontos fora, e um
  bastava. O criterio de morte de fato nao disparou**;
- **os comparandos livres.** Recomputei-os das linhas `REFINO` transcritas no bundle:
  `-3.050803e-3` a 10^7 e `+1.833662e-3` a 10^8. **Batem**. A transcricao do bundle esta correta;
- **§7, a tabela por modo.** Extrai `LINEAR`/`LOG`/`LOGFIT` das dez saidas e recomputei as **12**
  celulas restritas e as **3** celulas livres novas de 10^6. **15 de 15 batem**, incluindo as
  duas celulas que nenhum documento do corpus trazia (`+7.628987e-4`, `+5.134359e-3`);
- **§8, os nulos e a bit-identidade.** Rodei eu mesmo os `sed`/`diff` de `T-094:resultado` §6:
  `baseline` vs `grade` **IDENTICO**, `amostras` vs `ambas` **IDENTICO**, `baseline` vs
  `amostras` **DIFERE** — os tres como declarados;
- **§5 e §9, o no-op de 10^6.** Rodei o `diff` a montante entre `nwcv7` e `nwcv4`: **IDENTICO**
  em `baseline` 10^6, `ambas` 10^6 e `baseline` 10^7, e as linhas `REFINO LINEAR` de `nwcv7` e
  `nwcv4` a 10^6 sao a mesma linha. O no-op e real, e a entrega o reportou **antes** de
  interpretar, sem que ninguem o cobrasse;
- **§9, o censo.** Conferi as sete colunas em `baseline` 10^6 (`295/363/363/109/0/0/0`),
  `baseline` 10^8 e `baseline`/`ambas` 10^9. **Batem celula a celula**, `NW` imprime 7 linhas, e
  as quatro janelas comuns tem `n > 0` em toda escala;
- **§4, o ground truth.** `Total:` das 13 saidas: `78498`, `664579`, `5761455`, `50847534`.
  **Confere nas 13**, e o bloco A reproduz os tres alvos congelados a 12 digitos;
- **§11, a curvatura.** Rodei `curvatura.js` em tres corridas: `baseline` 10^6 (`n=800`,
  `c=27.608452`, `res=2.456384e-9`), `baseline` 10^9 e `ambas` 10^9. **Os tres reproduzem a
  tabela a todos os digitos publicados**, e o `c` de 10^6 restrito de fato reproduz o `c` livre —
  o teste que a entrega propos para distinguir bug de fenomeno passa;
- **§10, os coeficientes.** `mu_linear` e o `Log fit` batem as linhas 20-21 das saidas;
- **§12.1, as razoes.** `2.58x` livre e `1.09x` restrito recomputam dos `c` publicados;
- **gate de tautologia:** sem objeto, e corretamente declarado assim — nenhuma formula fechada
  foi proposta (§14 item 5);
- **pergunta 9 (afirmacao de ausencia):** a entrega nao cita fonte externa. As afirmacoes de
  ausencia sao sobre o corpus congelado (*"nenhum documento do corpus traz"*) e sao corroboradas
  pela propria tabela *O que ja esta medido* do bundle, que nao traz essas celulas. **Nao ha
  violacao**;
- **a honestidade de §12.2 e §16.1.** A entrega mediu que a previsao de custo do bundle estava
  errada, mediu que o proprio instrumento nao resolve `OP-341`, recusou-se a atribuir causa, e
  registrou que a allowlist da montagem — que declarara ter corrigido `OP-344` — recusou um
  artefato exigido pelos criterios 7 e 8, **sem renomear para caber**. Nada disso a favorecia.

## Menor conserto

Este parecer e `maior`, nao `bloqueante` — nao impede integracao por si. Para deixar de valer, os
tres consertos, **todos sem corrida nova**:

1. acrescentar a §6 a tabela nivel-livre × nivel-restrito (Achado 1), das saidas ja anexadas;
2. reescrever a frase de §0 nomeando o objeto do verbo *"explica"*, e acrescentar a §0 ou §1 que
   o antecedente do objetivo nao foi realizado (Achados 1 e 2);
3. qualificar a frase de §4 com as escalas que o bloco A cobre (Achado 3).

## Oportunidades

- **`OP-365`** (aberta por este parecer): medir o contraste `ambas - baseline` com `theta` casado
  entre a configuracao livre e a restrita, para excluir a explicacao rival acima. Exige corrida
  nova, e por isso e oportunidade e nao bloqueio;
- **`OP-364`** (aberta ao confirmar as propostas da entrega): o ponto de 10^6 do criterio de
  morte nao pode falhar. **Reconferi e sustento o achado do executor** — o `diff` a montante
  entre `nwcv7` e `nwcv4` a 10^6 e IDENTICO, e `|restrito - livre| = 4.0e-11`. O criterio tem 3
  pontos com poder de falseamento, nao 4, e `T-098` herda o defeito;
- **`T-104`** (criada ao confirmar a proposta 2 do executor): separar o residuo 3, ajustando os
  coeficientes de detrending so nas 4 janelas comuns;
- **`OP-347`**, ja aberta, mede que o parentese do criterio da o sinal errado a 10^8. §6.2 da
  entrega mostra que a divergencia e mais aguda do que `OP-347` registra: a serie **restrita** tem
  padrao `+ - - +`, que e caractere a caractere o padrao **escrito** no parentese, enquanto a
  livre tem `+ - + +`. A entrega apresentou as duas leituras lado a lado sem escolher, que era
  exatamente o que o criterio 3 do bundle pedia. **Decido, e e o que o meu papel me manda
  decidir:** governa a clausula 2, a numerica — as duas clausulas sao conjuntas (`com`), a segunda
  falha em 3 dos 4 pontos, e sob qualquer leitura do parentese o criterio nao dispara. O acordo de
  sinal da serie restrita com o parentese e **coincidencia de glosa de um enunciado que `OP-347`
  ja mediu como errado**, e nao evidencia. Nao reinterpretei o criterio depois de ver o resultado:
  a clausula 2 e numerica e vale como escrita;
- **`OP-272`**, ja aberta, mede que o template de `revisao-critica.js` nao tem a secao
  `## Oportunidades` que a secao 9 do papel exige. **Reaparece aqui:** escrevi esta secao a mao.
