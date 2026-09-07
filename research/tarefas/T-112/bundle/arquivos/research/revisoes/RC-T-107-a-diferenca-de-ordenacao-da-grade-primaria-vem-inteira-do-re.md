---
id: RC-T-107
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-107
ator: agente-2
severidade: maior
estado: aberta
origem: T-107
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# RC-T-107 — a diferenca de ordenacao da grade primaria vem inteira do regime m<=4: restrita a m>=5, onde a secao 4 mede Q como exatamente invariante, Q reproduz a ordenacao de A posto a posto

## Contrato e execução

**O que T-107 prometeu.** Derivar e pre-registrar uma estatistica de selecao de janela cuja
ordenacao de `W` nao mude quando um instante da janela tem espera quase nula, e compara-la com
`A(W) = max/min` sobre a grade de `RES-T-106` e sobre os oito pontos de `RES-T-047` secao 4.
Criterio de morte: se a candidata produzir a **mesma** ordenacao de `W` que `A(W)` **nas duas**
grades, ela nao acrescenta robustez e a tarefa falhou.

**O que o artefato mede.** `Q(W) = P75/P25` por interpolacao tipo 7, sobre os mesmos instantes
com `n >= 1`, nas duas grades do criterio mais uma grade secundaria de sensibilidade. Reporta a
ordenacao sob tres leituras declaradas antes de olhar (`O1` permutacao completa, `O2` argmax,
`O3` permutacao restrita aos admissiveis), quatro predicoes pre-registradas, um controle de
perturbacao do minimo em cinco fatores, e um ancoramento que recomputa `A(W)` das tres grades
contra a coluna publicada.

**Refiz a entrega inteira por implementacao independente**, em Python, sem reusar
`outbox/codigo/estatistica.js`. Reproduzi os 21 de 21 do ancoramento, os sete `A(W)` e os sete
`Q(W)` de cada grade, e os seis vetores de posto publicados nas secoes 3.1, 3.2 e 5. Unica
divergencia em tudo: `Q(3d)` da grade primaria e exatamente `10/3,2 = 3,125`, e a entrega
publica `3,13` (meio para cima) onde eu obtive `3,12` (meio para par). Nao tem consequencia
sobre posto nem sobre veredito, e nao e achado.

**A lacuna.** O veredito do criterio de morte esta certo e sobrevive a tudo que eu tentei: ele
nao dispara. Mas a entrega apresenta as duas grades como duas medicoes concordantes da mesma
propriedade, e elas nao sao. Nos oito pontos, onde `m = 8` em todos os sete `W`, a diferenca de
ordenacao e produzida no regime em que a propria entrega mede a candidata como robusta. Na
grade primaria, onde `m` varia de 2 a 5, ela e produzida **inteira** pelo regime que a secao 4
mede como nao-robusto. A secao 9 atribui a diferenca a "um mecanismo medido (secao 4)"; na
grade primaria a atribuicao corre ao contrario, e e isso que o achado 1 mede.

## Achados

### Achado 1 — `maior` — restrita ao regime que a propria entrega chama de robusto, a grade primaria da ordenacao IDENTICA sob `A` e sob `Q`

*Medido.* A secao 4 da entrega estabelece tres regimes e os separa por `m`: com `m >= 5`, `Q` e
**exatamente** invariante a dividir o minimo por mil (`h = (m-1) * 0,25 >= 1`, entao `P25` nao
toca a menor observacao); com `m = 4`, `Q` anda **23%**; com `m = 2`, nao ha robustez a ter.
Na grade primaria os `m` sao `0,5d: 2`, `1d: 3`, `2d: 4`, e `3d / 5d / 7d / 10d: 5`.

Restringindo a grade primaria aos quatro `W` com `m >= 5` — o unico regime em que a entrega
mede a propriedade que a candidata promete:

| `W` (d) | `m` | `A(W)` | posto `A` | `Q(W)` | posto `Q` |
|--:|--:|--:|--:|--:|--:|
| 3 | 5 | 9,13 | **1** | 3,13 | **1** |
| 5 | 5 | 1,77 | **4** | 1,07 | **4** |
| 7 | 5 | 2,04 | **3** | 1,60 | **3** |
| 10 | 5 | 2,46 | **2** | 2,15 | **2** |

`A` = `[1,4,3,2]`; `Q` = `[1,4,3,2]`. **Vetores identicos, e o mesmo argmax (`3d`).**

Os quatro postos que a secao 3.2 reporta como movidos sao `0,5d` (`m = 2`, e a guarda de
`RES-T-106` secao 1.4 o reprova), `2d` (`m = 4`), `3d` (`m = 5`) e `10d` (`m = 5`) — mas `3d` e
`10d` so se movem **relativamente** a entrada de `0,5d`, `1d` e `2d`, que sao os tres `W` de
`m <= 4`. Retirados os tres, os quatro restantes nao trocam de posto entre si. Em particular a
diferenca de argmax (`A = 3d` contra `Q = 2d`), que e a **unica** leitura `O2` "diferente" entre
as duas grades do criterio de morte, e carregada por `W = 2d`, com `m = 4` — exatamente a celula
onde a secao 4 mede que `Q` **nao** e invariante e ainda carrega o minimo com peso `0,25`.

*O que isso invalida, e o que nao.* **Nao invalida o veredito.** O criterio de morte dispara
somente se a ordenacao for a mesma **nas duas** grades, e nos oito pontos — `m = 8` constante,
regime robusto, e a unica grade cujas series eu pude conferir contra fonte congelada no bundle —
`O1` e `O3` dao "diferente". O criterio nao dispara, e `passou` esta correto. **Invalida o
escopo**: a grade primaria nao e corroboracao independente da propriedade de robustez, e a
atribuicao da secao 9 nao vale para ela. Sobra uma grade sustentando a conclusao, e nao duas.

*Menor conserto.* Acrescentar a secao 3.2 a linha restrita a `m >= 5` acima — e aritmetica sobre
a tabela ja publicada, sem medicao nova e sem instante novo — e reescrever a atribuicao da secao
9 para dizer que a diferenca de ordenacao e atribuivel ao mecanismo da secao 4 **nos oito
pontos**, e que na grade primaria ela e produzida pela entrada dos `W` de `m <= 4`. A secao 10
ja tem o lugar certo para a limitacao: o item 2 fala das duas grades como igualmente conhecidas,
e esta e uma assimetria entre elas que o item nao registra.

### Achado 2 — `menor` — o ancoramento de 21 de 21 nao tem poder nenhum sobre o interior das series, que e onde `Q` vive

*Medido.* A secao 2 declara o limite do ancoramento como sendo que ele "nao confere as series
contra o fluxo real", e afirma positivamente que ele "confere que eu li as series certas". A
segunda metade nao se sustenta: `A = max/min` e funcao de **exatamente duas** das `m`
observacoes, e `Q = P75/P25` e funcao do interior. O controle e cego a tudo que a estatistica
nova le.

Demonstrado, trocando um unico valor **interior** da serie primaria de `W = 3d`, de `3,2` para
`2,66` (17%), sem tocar no maximo nem no minimo:

| | `A(3d)` | ancoramento `A` recomputado x publicado | `Q(3d)` | argmax `Q` da grade primaria |
|---|--:|--:|--:|---|
| serie publicada | 9,13 | **7/7** | 3,13 | `2d` |
| um valor interior trocado | 9,13 | **7/7** | 3,76 | **`3d`** — o mesmo de `A` |

Os postos de `Q` passam de `[5,4,1,2,7,6,3]` para `[5,4,2,1,7,6,3]`, e o ancoramento continua
intacto em 7 de 7. Na grade primaria ha 13 valores nessa condicao (interiores, em `W` de
`m >= 3`), e na grade secundaria a situacao e a mesma em escala maior.

*O que isso invalida.* **Nada da conclusao**, e digo por que: eu conferi as series por fora e
elas estao exatas (ver "O que nao caiu"). O defeito e no que o controle e dito estabelecer, nao
no dado. Fica `menor` por isso, e nao por ser pequeno — se o dado nao tivesse conferido, este
seria o achado que derrubaria a entrega, e nenhum controle da entrega o teria pego.

*Menor conserto.* Trocar a frase da secao 2 por "confere que eu li corretamente o maximo e o
minimo de cada serie, e que entendi `A` como a entrega-mae a definiu; **nao** confere nenhum
valor interior, que e o que `Q` le". Uma linha.

### Achado 3 — `menor` — a receita de verificacao do congelamento da secao 1.8 nao reproduz o proprio hash como esta escrita

*Medido.* A secao 1.8 manda "recorte as secoes 0 e 1 deste documento, troque a linha do hash de
volta por `PLACEHOLDER_SHA256_SECAO_1`, e recompute. Sao 10.942 B." Executei a receita nas
leituras naturais — do titulo `# RES-T-107`, do cabecalho `## 0. Aceite`, ate o fim da secao 1 —
e nenhuma da 10.942 B nem o hash publicado. Os cortes dao 11.077 B e 10.976 B.

O corte que **funciona**, achado por varredura de fronteira, e outro: do **byte 0 do arquivo,
front matter YAML incluido**, ate o fim da linha `Nada acima desta linha foi alterado depois de
eu ver o primeiro valor de Q.` **inclusive** — isto e, parando **dentro** da secao 1.8, antes do
paragrafo "Como verificar este congelamento", com quebras `LF`. Da exatamente **10.942 B** e
exatamente `015874c52ca7da73ba4eb40f4fdbedc6002abc2f2d5cf1ed64a77c375310e12d`.

*O que isso invalida.* Nada: **o congelamento e verdadeiro e eu o verifiquei** (ver "O que nao
caiu"). O defeito e que a instrucao publicada nao leva la, e o congelamento e a principal
mitigacao que a secao 1.7 oferece contra o pre-registro nao ter sido cego — uma mitigacao que o
proximo leitor tem de conseguir refazer sem varrer fronteiras.

*Menor conserto.* Substituir a receita por: "do inicio do arquivo, front matter incluido, ate o
fim da linha 'Nada acima desta linha...' inclusive, com a linha do hash trocada pelo placeholder
e quebras LF".

### Achado 4 — `menor` — a guarda herdada admite, nos oito pontos, um instante que a fonte congelada no proprio bundle declara nao ser taxa

*Medido.* A secao 3.1 afirma que "a guarda de `RES-T-106` secao 1.4 nao reprova ninguem: os oito
pontos tem `n >= 1` nos sete `W`". E verdade na letra da guarda. Mas `RES-T-072` secao 5 —
congelada no bundle, e a fonte da propria serie — escreve sobre o mesmo `W`: *"`W = 1d` tem
amplitude maior (29,9x) mas cai a `n = 1` em 13/ago — media sobre um fechamento nao e taxa."*

Esse instante e o valor `26` da serie de `W = 1d`, e ele nao e periferico: ordenada a serie, `26`
e um dos **dois** valores que interpolam `P75(1d) = 27,58`. Ou seja, ele entra diretamente no
numerador de `Q(1d) = 2,59` — o argmax dos oito pontos, o unico ponto onde `O2` da "mesma", e a
base da secao 6 declarar a predicao **P1 errada**.

Medi o efeito, retirando o instante:

| serie de `W = 1d`, oito pontos | `m` | `A` | `Q` | postos `Q` da grade | argmax `Q` |
|---|--:|--:|--:|---|---|
| com o instante `n = 1` | 8 | 29,93 | 2,59 | `[3,1,2,5,4,6,7]` | `1d` |
| sem o instante `n = 1` | 7 | 29,93 | 2,83 | `[3,1,2,5,4,6,7]` | `1d` |

**Nada se move**: mesmo vetor de postos, mesmo argmax, e `P1` continua errada. O achado e que a
entrega declarou a guarda satisfeita sem registrar a ressalva que a fonte do bundle publica ao
lado da serie — e a ressalva alcanca justamente a celula que sustenta tres conclusoes.

*Menor conserto.* Uma nota na secao 3.1 dizendo que `W = 1d` tem um instante com `n = 1` nos
oito pontos, que `RES-T-072` secao 5 o marca como nao sendo taxa, e que retira-lo leva `Q(1d)` de
2,59 a 2,83 sem mudar posto nem argmax. O numero ja esta medido aqui.

## Explicação rival

A explicacao mais barata que produziria o mesmo resultado, e que eu construi para derrubar a
entrega: **`Q` ordena diferente de `A` nao por ser robusta, mas porque `m` varia entre os `W`.**
Quantis tipo 7 sao funcao de indices `h = (m-1)p` que mudam de posicao com `m`; comparar
`Q(0,5d)` com `m = 2` contra `Q(10d)` com `m = 5` e comparar duas estatisticas diferentes com o
mesmo nome. `A = max/min` nao tem esse problema: e a mesma funcao para todo `m`.

**Na grade primaria a rival NAO foi excluida — ela vence.** E o achado 1: mantido `m` constante
em 5, a diferenca de ordenacao desaparece por completo.

**Nos oito pontos a rival esta excluida, e por medicao.** Ali `m = 8` para os sete `W`, a
estatistica e literalmente a mesma funcao em todas as celulas, e `O1` ainda da `[2,1,3,4,4,6,7]`
contra `[3,1,2,5,4,6,7]`. Sem variacao de `m` para explicar a diferenca, sobra o mecanismo — e o
mecanismo confere no detalhe: `Q` desempata `3d` e `5d`, que tem minimo (9,6) **e** maximo (27,4)
identicos e por isso davam `A = 2,85` os dois.

Como o criterio de morte exige "mesma nas duas grades" para disparar, e a grade onde a rival
esta excluida ja da "diferente", **o veredito sobrevive a rival**. E por isso que o achado 1 e
`maior` e nao `bloqueante`: a conclusao continua de pe, apoiada em uma grade em vez de duas.

## O que não caiu

Ataquei a entrega por sete vias. Seis nao derrubaram nada, e uma delas produziu evidencia
**a favor** que a entrega nao tinha.

1. **A aritmetica inteira.** Implementacao independente em Python, sem reusar `estatistica.js`:
   reproduz os 21 de 21 do ancoramento, os 42 valores de `A` e `Q` das tres grades, os seis
   vetores de posto e os dois argmax. Zero divergencias fora do arredondamento de `3,125`;

2. **A transcricao da etapa 0, que era o ponto mais exposto.** O `varredura_w.txt` de T-106 e
   declarado irresoluvel no bundle, e a entrega o supriu por transcricao a mao com `sha256` da
   fonte. **Fui ler a fonte viva na arvore de trabalho**: o `sha256` bate exatamente com o pino
   publicado (`cd362226c39b5db2a44ddc2892088ead71b28afc2b436e579d5ca5f501aaef12`), e comparei
   celula a celula as constantes de `estatistica.js` contra ela. **238 celulas conferidas — 35 da
   grade primaria, 147 da secundaria, 56 dos oito pontos contra `RES-T-072` secao 5 — e ZERO
   divergencias.** A transcricao esta exata. Declaro que essa conferencia usou um arquivo **fora
   do bundle**: um leitor restrito ao bundle nao poderia te-la feito, e e por isso que o achado 2
   e um achado e nao uma refutacao;

3. **O congelamento do pre-registro.** Verificado e exato, com a fronteira corrigida do achado 3:
   10.942 B, `sha256` `015874c5...`. A secao 1 **nao** foi tocada depois da primeira medicao. Numa
   entrega que declara nao ser cega, essa era a mitigacao central, e ela e real e reproduzivel;

4. **A cauda alta, que a entrega afirma e nunca perturba.** A secao 1.3 descarta `max/mediana`
   dizendo que `Q` "conserta as duas caudas", mas a tabela da secao 4 so perturba o **minimo**.
   Fui atras da metade que faltava: multipliquei o **maximo** por mil nas **11** series com
   `m >= 5` das duas grades do criterio. `A` explode nas 11; **`Q` fica exatamente invariante nas
   11** (`3,1250 -> 3,1250`, `2,5892 -> 2,5892`, e assim por diante). A afirmacao e verdadeira, e
   agora esta medida. Nao viro achado o que se sustenta;

5. **As duas afirmacoes de ausencia (pergunta 9).** *"`RES-T-106` secao 8.2 publica os valores de
   `A` sob a forma mediana, e nao a serie por instante"* — conferido no corpo da secao 8.2
   congelada no bundle: publica uma tabela de sete `A` e nenhuma serie. A recusa da secao 8 a
   responder o acoplamento com `RC-T-072` esta correta, e nao e desculpa. *"Nenhuma projecao
   publicada tem coluna `media_recente_horas`"*, na exclusao do `prova-contexto.md` — conferido
   por busca literal em `research/projecoes/`: **zero ocorrencias**. Nenhuma afirmacao de ausencia
   depende de resumo nao lido;

6. **A selecao de fontes (pergunta 10).** Li as oito exclusoes e as quatro referencias nao
   resolvidas do `prova-contexto.md`. Nenhuma exclusao, se estivesse dentro, mudaria a conclusao:
   as projecoes nao carregam a grandeza (item 5 acima), `T-105` nao toca a estatistica, o bundle
   de T-106 serviria segundo hash das mesmas fontes, e as nove oportunidades sao processo. A
   unica exclusao com poder real e `tarefas.js`, que abriria o replay e permitiria validar `Q`
   fora da amostra — mas isso e **experimento novo**, que a secao 10 do meu papel me proibe de
   exigir como condicao de parecer. Fica registrado como limitacao, e a entrega ja o declara na
   limitacao 2;

7. **A honestidade da entrega, que e o que mais tentei quebrar e menos cedeu.** Duas das quatro
   predicoes sairam erradas e estao reportadas como erradas, com `P1` — a mais desconfortavel —
   analisada contra o autor. A secao 7.2 recusa explicitamente a leitura auto-favoravel de que
   `Q(2d)` ser o argmax apoiaria o `janelaRecenteDias = 2` que esta vivo em `retrospectiva.js`. A
   secao 7.1 registra, como principal limite de uso, que `Q` sozinha promove a janela cumulativa.
   O desvio de fluxo da lease esta declarado em vez de escondido. O pre-registro nao-cego esta
   declarado na secao 0, na 1.7 e na 9, inclusive a admissao de que ver o empate `495x` informou
   a escolha entre `Q` e `max/mediana`. Nao encontrei nenhum numero silenciado.

O rigor **R2** declarado na secao 9 esta correto e nao esta inflado: uma configuracao, duas
grades ja conhecidas, nenhum dado novo, pre-registro nao cego. A entrega recusa `R3` pelos
motivos certos e nao tenta compra-lo.

## Oportunidades

Uma, e e de processo, nao desta entrega. Encaminhada pelo protocolo de oportunidades com
`--papel-alvo revisor-critico`, porque o sinal que a dispara e a leitura do parecer:

**Ancoramento de instrumento que so exercita a grandeza ANTIGA quando a entrega introduz uma
grandeza NOVA.** O achado 2 e a instancia concreta: `A = max/min` le duas observacoes, `Q` le o
interior, e a conferencia de 21 de 21 tem poder zero sobre o objeto novo. A forma geral e
verificavel e nao e opiniao — dada a estatistica nova `f` e o ancoramento contra a estatistica
antiga `g`, pergunta-se se existe perturbacao da entrada que mova `f` e deixe `g` fixa; se
existir, o ancoramento nao ancora `f`. Aqui existe, e esta medida com numero. Isso alcanca
qualquer entrega futura que valide um instrumento novo contra tabela conhecida, que e o que a
secao 3 do papel `agente-cientifico` pede a todas elas.

Nao abro oportunidade sobre os achados 1, 3 e 4: os tres tem menor conserto dentro da propria
entrega e nao valem fora dela.
