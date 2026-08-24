---
id: bundle:c1a17c5d-f767-443c-851f-f46131f1ea9e:contexto
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:c1a17c5d-f767-443c-851f-f46131f1ea9e
---

# Contexto — T-072

## research/tarefas/T-047/outbox/resultado.md

---
id: RES-T-047
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-047
papel_executor: agente-cientifico
ator: agente-1
criado_em: 2026-08-19
atualizado_em: 2026-08-19
estado_execucao: passou
rigor_alcancado: R2
---

# RES-T-047 — o alarme `fila-parada` nao enxerga o gargalo `criada`

## 0. Aceite do bundle

Conferi por `sha256sum` as 10 fontes de que este resultado depende, contra
`bundle/prova-contexto.md`: `retrospectiva.js`, `tarefas.js`, as sete projecoes
`retrospectiva-2026-08-12..19.md` e `OP-055`. **As 10 batem.** Comando, rodado dentro de
`bundle/arquivos/`:

    sha256sum research/ferramentas/retrospectiva.js research/ferramentas/tarefas.js \
      research/projecoes/retrospectiva-2026-08-1*.md research/oportunidades/OP-055-*.md

**Defeito formal registrado no aceite, nao bloqueante.** O campo `## Objetivo` de
`research/tarefas/T-047/tarefa.md` termina em "nada compara a tend" — cortado no meio da
palavra. Nao devolvi a tarefa porque `bundle/instrucoes.md` traz o escopo inteiro e nao
depende do trecho perdido. O corte e a assinatura de **OP-138**, ja aberta, e por isso nao
registro achado novo.

## 1. Hipotese (pre-registrada em OP-055, criterio de morte)

- **Hipotese:** se o achado `fila-parada` so dispara sobre o relogio da tarefa VIVA parada
  no estado atual, entao a espera acumulada no estado `criada` pode crescer sem limite sem
  jamais aparecer em achado nenhum, porque as duas grandezas sao calculadas sobre
  populacoes diferentes de tarefas.
- **Predicao:** ao rodar `retrospectiva.js --json true` com o historico atual,
  `vazao.gargalo.estado` sera `criada` com o maior valor ja medido, e `achados[].chave`
  **nao** contera `fila-parada`.
- **Criterio de sucesso:** apoiada se `vazao.gargalo.estado == "criada"` e nenhum achado
  emitido nomear `criada`.
- **Criterio de morte:** abandonada se algum achado nomear o gargalo `criada` com a serie
  crescente.
- **Rigor pretendido:** R2 (medicao unica sobre estado vivo, nao replicavel por seeds).

## 2. O que o codigo faz — leitura, com arquivo e linha

Todas as afirmacoes desta secao vem de **ler** os arquivos congelados em
`bundle/arquivos/`, com os numeros de linha conferidos por `awk` e `grep -n`.

### 2.1 O gatilho de `fila-parada`

`research/ferramentas/retrospectiva.js:407` filtra **`m.vazao.paradas`** pelo campo
**`p.horas`**, com o limiar **`LIMIARES.horasParadaViva`**, declarado em
`retrospectiva.js:59` com o valor **72**:

    407:  const presas = (m.vazao?.paradas || []).filter((p) => p.horas >= LIMIARES.horasParadaViva);
    408:  if (presas.length >= LIMIARES.tarefasParadas) {

`LIMIARES.tarefasParadas` vale **3** (`retrospectiva.js:61`). Sao portanto **dois** portoes
em serie, e ambos sobre `paradas` — nenhum sobre a espera acumulada.

### 2.2 O gargalo nunca e gatilho: e so narrativa dentro do achado alheio

`retrospectiva.js:409` le `m.vazao.gargalo` **depois** do `if` da linha 408, e o unico uso
dele em texto de achado esta em `retrospectiva.js:412`. Varri o arquivo inteiro:

    grep -n 'gargalo\|espera_por_estado' retrospectiva.js

As unicas ocorrencias sao `:60` e `:80` (comentarios), `:119` e `:120` (construcao do
retorno), `:409` e `:412` (dentro do `if`) e `:551`, `:555`, `:560` (renderizacao da
projecao). **Nenhuma linha de `achados()` testa `gargalo` ou `espera_por_estado` contra
limiar nenhum.** O gargalo so chega ao leitor como oracao subordinada de um achado que
dispara por outra medida.

### 2.3 Por que as duas medidas sao de populacoes disjuntas

Em `medirVazao` (`retrospectiva.js:82`):

- `retrospectiva.js:90-97` — para **toda** tarefa, incluindo as terminais, soma os
  intervalos FECHADOS em `porEstado`. `retrospectiva.js:91` rotula o primeiro intervalo de
  toda tarefa como `"criada"`, sempre;
- `retrospectiva.js:105-109` — so para tarefa **nao terminal**, calcula
  `aberto = agora - ultimo` a partir do ULTIMO evento, soma em `porEstado` **e** empurra a
  entrada em `paradas` com o estado ATUAL da tarefa.

Logo: uma tarefa so entra em `paradas` no estado `criada` se estiver **sentada em `criada`
agora**. Toda a espera de tarefas que ja sairam de `criada` vive exclusivamente em
`espera_por_estado`, e `paradas` nunca a ve. Nao e um relogio que "zera": sao dois
contadores que nunca olharam para o mesmo conjunto.

### 2.4 O que a recriacao faz ao relogio

`research/ferramentas/tarefas.js:573` monta o evento de criacao com
`at = new Date().toISOString()` (`tarefas.js:567`), `seq: 1` e **`prevHash: null`** — cadeia
de eventos nova, sem ligacao com a tarefa cancelada que a originou.
`retrospectiva.js:98` toma `ev.at(-1).at`, entao para a tarefa recriada o `aberto` da linha
105 comeca em zero. **Isto e leitura de codigo, nao reproducao:** nao recriei tarefa nenhuma
nesta rodada, e o log de eventos de T-036..T-041 nao esta no bundle (secao 8).

### 2.5 Nada compara retrospectivas consecutivas — a varredura

Rodei tres varreduras. A primeira, sobre `retrospectiva.js`:

    grep -n 'projecoes' retrospectiva.js
    grep -n 'readFileSync\|readdirSync\|match(' retrospectiva.js

O diretorio `research/projecoes` e tocado em exatamente tres pontos: `:145`
(`pulsoAnterior`), `:166` (`ultimosPulsos`) e `:579` (destino da escrita). Os dois leitores
aplicam **um unico regex**, identico nos dois — `<!-- pulso hipoteses_testadas=(\d+)` —
em `:154` e `:175`.

A segunda, sobre todo o bundle:

    grep -rn 'retrospectiva-' --include=*.js --include=*.md .
    grep -rn 'gargalo\|espera_por_estado' --include=*.js --include=*.md .

Fora das proprias projecoes, nenhum arquivo do bundle le uma projecao de retrospectiva alem
de `retrospectiva.js`, e nenhum consumidor de `gargalo` ou `espera_por_estado` existe fora
dele. As unicas mencoes sao em `OP-055` e `OP-188`, que sao achados, nao consumidores.

A terceira, por termo, sobre `retrospectiva.js`, cobrindo 14 termos:

    grep -nEi 'tend[eê]ncia|anterior|delta|crescimento|cresce|s[eé]rie|comparar|compara|varia[cç][aã]o|hist[oó]ric|previous|trend|diff' retrospectiva.js

Toda ocorrencia de `anterior` (`:139`, `:140`, `:141`, `:144`, `:194`, `:197`, `:245`,
`:257`, `:268`, `:280`, `:423`) esta no circuito do **pulso**; `transicoes_historicas`
(`:349`, `:533`) e contagem de um instante, nao comparacao entre instantes. **Nenhum termo
caiu em `vazao`.**

Conclusao da varredura: o unico valor que atravessa de uma retrospectiva para a seguinte e
`hipoteses_testadas`. Nenhum numero de vazao e lido de volta.

## 3. Medicao do estado vivo

**Comando** (a forma autorizada, e so ela), do diretorio do projeto:

    node research/ferramentas/retrospectiva.js --json true

**Prova de que nao escreveu.** O `sha256` de `research/projecoes/retrospectiva-2026-08-19.md`
antes e depois deu `06dca6eb90b255d3f5002e24163c303d858178836fe33cf1a645a5f418f2597f` nos
dois, e a contagem de arquivos `retrospectiva-*` em `research/projecoes/` permaneceu **7**.
Bate com a leitura de `retrospectiva.js:578`, onde o ramo `if (o.json === "true")` da
`return 0` antes do `fs.writeFileSync` de `:581`.

### 3.1 `vazao.gargalo`

    {"estado":"criada","horas":1359.2,"passagens":71,"media_horas":19.1}

### 3.2 `vazao.espera_por_estado` (lista completa, 10 entradas, na ordem do JSON)

| estado | horas somadas | passagens | media_horas |
|---|---|---|---|
| `criada` | 1359.2h | 71 | 19.1h |
| `contexto_pendente` | 503.2h | 84 | 6h |
| `bloqueada` | 410.1h | 35 | 11.7h |
| `contexto_pronto` | 136.2h | 43 | 3.2h |
| `resultado_entregue` | 71.4h | 49 | 1.5h |
| `em_revisao` | 63.4h | 48 | 1.3h |
| `em_conformidade` | 48.7h | 29 | 1.7h |
| `montando_contexto` | 33.4h | 70 | 0.5h |
| `reivindicada` | 13h | 43 | 0.3h |
| `executando` | 2h | 42 | 0h |

`criada` e o maior, e e **2,7 vezes** o segundo colocado (1359,2 / 503,2 = 2,70).

### 3.3 `vazao.paradas` contra o limiar

- entradas em `paradas`: **19**;
- entradas com `horas >= 72`: **0**. Nao "menos de 3": **zero**;
- maior parada viva: **49,2h**, `T-053` em `contexto_pendente`, que e tambem
  `parada_mais_antiga`;
- distribuicao por estado das 19: `contexto_pendente` 14, `bloqueada` 2,
  `montando_contexto` 2, `reivindicada` 1. **`criada`: 0.**

O portao de `retrospectiva.js:407` corta tudo, e `:408` nunca e avaliado com lista nao
vazia.

### 3.4 `achados[].chave`

    ["ma-formulacao", "bloqueios-abertos", "op-para-lab"]

**`fila-parada` nao esta entre eles.**

### 3.5 Contexto do denominador

`tarefas.total` = **71**; `vazao.concluidas.total` = **52**. As 71 passagens de `criada`
igualam exatamente o total de tarefas — coerente com `retrospectiva.js:91`, que da a toda
tarefa exatamente uma passagem por `criada`.

## 4. A serie do gargalo `criada`

Um valor por projecao, com a fonte de cada um. As sete primeiras linhas vem dos arquivos
congelados em `bundle/arquivos/research/projecoes/`, lidos por `grep -n 'gargalo:'` e pela
linha da tabela de espera por estado; a oitava vem do comando da secao 3, campo
`vazao.gargalo`.

| data | horas somadas | passagens | media_horas | fonte |
|---|---|---|---|---|
| 2026-08-12 | 193.5h | 34 | 5.7h | `retrospectiva-2026-08-12.md:44` e `:49` |
| 2026-08-13 | 543.9h | 34 | 16h | `retrospectiva-2026-08-13.md:59` e `:64` |
| 2026-08-14 | 785h | 41 | 19.1h | `retrospectiva-2026-08-14.md:75` e `:80` |
| 2026-08-15 | 808h | 41 | 19.7h | `retrospectiva-2026-08-15.md:78` e `:83` |
| 2026-08-16 | 975h | 52 | 18.7h | `retrospectiva-2026-08-16.md:80` e `:85` |
| 2026-08-18 | 1339.6h | 64 | 20.9h | `retrospectiva-2026-08-18.md:79` e `:84` |
| 2026-08-19 | 1353.2h | 68 | 19.9h | `retrospectiva-2026-08-19.md:79` e `:84` |
| 2026-08-19 (vivo) | 1359.2h | 71 | 19.1h | comando da secao 3, `vazao.gargalo` |

**A serie cresce, e cresce em todos os oito pontos, sem uma unica queda.** As tres primeiras
linhas sao exatamente as que `OP-055` cita (193,5h, 543,9h, 785h) e conferem com a fonte
congelada.

Nao ha projecao de 17/ago no bundle nem em `research/projecoes/` (contagem: 7 arquivos), e
`OP-188` ja registra que a saida e nomeada por data local — nao registro isso de novo.

**Recomputacao (papel, secao 6).** `media_horas` e recomputavel de `horas / passagens`
dentro do arredondamento de ambos: 1359,2/71 = 19,14 contra 19,1 publicado; 785/41 = 19,15
contra 19,1; 193,5/34 = 5,69 contra 5,7; 1339,6/64 = 20,93 contra 20,9. As duas grandezas
sao arredondadas de forma independente a partir de milissegundos (`retrospectiva.js:69` e
`:115`), entao a concordancia esperada e no ultimo algarismo, e e o que se observa.

## 5. Anomalia — reportada antes de interpretar

**O que era esperado:** que a serie crescente de `criada` fosse evidencia de um gargalo
piorando, e que comparar dois valores consecutivos fosse o conserto natural.

**O que foi observado:** duas coisas que nao encaixam nisso.

1. `espera_por_estado` **so pode crescer**. A soma de `retrospectiva.js:95` e `:107` nunca
   decrementa, e tarefas terminais permanecem no laco de `:87` — `vazao.concluidas.total` =
   52 confirma que 52 tarefas terminais continuam contribuindo. E soma vitalicia sobre um
   conjunto que so aumenta, nao taxa. Crescer nao e sinal: e a unica coisa que ela sabe
   fazer.
2. A **media** por passagem esta parada. De 14/ago em diante: 19,1 / 19,7 / 18,7 / 20,9 /
   19,9 / 19,1. Enquanto o total foi de 785h a 1359,2h, a espera media por passagem nao
   saiu da faixa de 18,7h a 20,9h. O crescimento do total de 14/ago em diante e explicado
   pelas passagens (41 para 71), isto e, por terem sido criadas mais tarefas — nao por cada
   tarefa esperar mais.

**Por que e estranho:** o mesmo instante em que a soma de `criada` esta no seu maximo
historico (1359,2h) e o instante em que ha **zero** tarefas vivas em `criada` (secao 3.3).
As duas afirmacoes sao verdadeiras juntas, e essa e a demonstracao mais forte de que
`espera_por_estado` e `paradas` nao medem o mesmo objeto.

**Teste que distingue bug de fenomeno:** se for fenomeno (backlog de `criada` drenado, e a
soma so guardando historia), entao a media por passagem fica estavel enquanto as passagens
crescem — foi o observado. Se fosse gargalo piorando, a media subiria. O teste discriminante
que **nao** pude rodar: a serie de `paradas` filtrada por `estado == "criada"` em cada uma
das sete datas, que exigiria o log de eventos historico e nao esta no bundle.

**Interpretacao, so agora e limitada ao que foi medido:** o defeito que `OP-055` enuncia
esta confirmado — o alarme nao ve `criada`. Mas a leitura de que "o gargalo esta crescendo"
nao se sustenta nesta serie sozinha, porque a serie e monotona por construcao. Quem
consertar o alarme comparando totais consecutivos vai construir um alarme que dispara
sempre, o que e tao inutil quanto um que nunca dispara. Isso vai como proposta, nao como
conserto: nao edito ferramenta do fluxo.

## 6. Resposta ao criterio de morte, na forma pre-registrada

**Pergunta:** com o historico atual, ALGUM achado nomeia o gargalo `criada` com a serie
crescente?

**Resposta: nenhum.** Duas medicoes independentes:

- na rodada viva, `achados[].chave` = `["ma-formulacao","bloqueios-abertos","op-para-lab"]`
  (secao 3.4);
- nas sete projecoes congeladas, a contagem de ocorrencias da palavra `criada` na secao
  `## Achados` e **0 em todas as sete**. Comando:
  `awk '/^## Achados/,0' <arquivo> | grep -c "criada"`. E a assinatura textual de
  `fila-parada` (`retrospectiva.js:412`, o trecho "paradas ha mais de") nao aparece em
  nenhuma das sete: `grep -n 'paradas ha mais de' retrospectiva-2026-08-1*.md` devolve
  vazio. **`fila-parada` nunca disparou na janela inteira de 12 a 19/ago.**

**A distincao que nao resolvo por conta propria.** O criterio como escrito em `OP-055` diz
que, se nenhum achado nomear o gargalo `criada`, a **tarefa derivada** falhou. A tarefa
derivada e a do conserto, e ela **nao existe**. Aplicado a T-047, "nenhum achado nomeia" e o
**resultado esperado sob a hipotese**, nao a morte dela: T-047 mede o defeito, nao o
conserta. Declaro a distincao e deixo a decisao para o `revisor-critico`; nao reescrevi o
criterio.

## 7. Classificacao

- **estado de execucao:** `passou`. A execucao satisfez o criterio pre-registrado da secao
  1: `vazao.gargalo.estado == "criada"` com o maior valor da serie, e nenhum achado nomeando
  `criada`. `passou` aqui significa **apenas** isso — nao e hipotese provada nem claim
  confirmado;
- **rigor alcancado:** **R2**. Medicao unica sobre estado vivo, com fontes conferidas por
  hash e comando declarado, mas nao replicavel: rodar de novo amanha da outros numeros, e
  nao ha seeds nem repeticao. As sete projecoes congeladas dao a serie, nao replicas;
- **nao promovo claim, nao classifico entidade, e nao escrevi em `obsidian/` nem em
  `legacy/`.** Escrevi apenas `outbox/resultado.md` e `outbox/propostas.md`.

## 8. O que NAO foi medido — declarado

1. **`research/tarefas/T-036..T-041/eventos/` nao esta congelado no bundle.** A afirmacao de
   `OP-055` de que essas tarefas "estao em `criada` com um unico evento cada" **nao foi
   verificada** e nao sustenta nada aqui. O comando autorizado devolve agregados de
   `medirVazao`, nao o log por tarefa. Observo apenas, dos agregados, que hoje ha zero
   tarefas vivas em `criada` (secao 3.3) — o que e consistente com aquelas tarefas ja terem
   saido de `criada`, e nao prova nada sobre o que elas eram em 14/ago;
2. **`AGENTS.md` nao entra em bundle nenhum** (sem cabecalho, na raiz; nenhuma das tres
   rotas de `resolveSources` o alcanca — `OP-176`, aberta). Nao li o texto dele. A instrucao
   herdada dele e cumprida nao promovendo claim, e nada em T-047 depende de le-lo;
3. **`package.json` nao foi congelado** (fora de `research/` e de `legacy/`). O script
   `npm run research:retrospectiva` **nao foi conferido pelo bundle** e nao o usei — a
   medicao da secao 3 invocou `node research/ferramentas/retrospectiva.js` diretamente;
4. **Nao reproduzi a recriacao de tarefa.** A secao 2.4 e leitura de `tarefas.js`, nao
   execucao;
5. **Nao medi a serie de `paradas` por estado ao longo das sete datas**, que e o teste
   discriminante da secao 5 — exigiria o log historico, ausente do bundle;
6. **`fila-oportunidades.md` foi excluido do bundle por escopo**; nada aqui afirma coisa
   alguma sobre a fila de oportunidades alem das chaves de achado devolvidas pelo comando.

## 9. Limite do que este resultado afirma

Afirma que, no repositorio em 2026-08-19, o achado `fila-parada` de `retrospectiva.js` esta
condicionado a `paradas` e ao limiar de 72h (`:407` e `:59`), que zero das 19 paradas vivas
cruza esse limiar, que o gargalo medido e `criada` com 1359,2h, que nenhum achado o nomeia,
e que nada no bundle compara valores de vazao entre retrospectivas consecutivas.

**Nao afirma** que o fluxo esta com um gargalo piorando em `criada` — a secao 5 mostra que a
serie e monotona por construcao e que a media esta estavel. **Nao afirma** o que fazer:
`retrospectiva.js` nao foi tocado, e o conserto esta em `propostas.md` como proposta.

## research/tarefas/T-073/outbox/resultado.md

---
id: RES-T-073
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
tarefa_id: T-073
papel_executor: agente-cientifico
ator: agente-2
criado_em: 2026-08-20
atualizado_em: 2026-08-20
estado_execucao: passou
rigor_alcancado: R2
---

# RES-T-073 — o gargalo por estado passa a ter gatilho proprio, separado do portao de `paradas`

## 0. Aceite do bundle

Conferi por `sha256sum` a fonte que esta tarefa edita, contra `bundle/prova-contexto.md`
linha 51, e conferi tambem que o congelado e o vivo sao o mesmo arquivo:

    sha256sum research/tarefas/T-073/bundle/arquivos/research/ferramentas/retrospectiva.js \
      research/ferramentas/retrospectiva.js

Os dois devolveram `a0f8f83fa3dd06c4c8d58d85b7b6356dc80095df283698317649d85e511e588f`,
32.884 B, que e o valor declarado em `bundle/prova-contexto.md`. **Bate.** A tarefa tem um
objetivo so, o criterio de morte esta no front matter, `bundle/outbox/MANIFESTO.md` declara
`resultado.md` e `propostas.md`, e nao ha conflito bloqueante aberto contra T-073. Aceito.

Registro no aceite, nao bloqueante: `bundle/papel.md` e um ponteiro e nao o papel — executei
a partir de `arquivos/research/governanca/papeis/agente-cientifico.md`, como
`bundle/instrucoes.md` manda. E a assinatura de `OP-143`, ja aberta, e por isso nao proponho
oportunidade nova.

## 1. Hipotese pre-registrada

- **Hipotese:** se `vazao.gargalo` receber um gatilho proprio, fora do `if` de `presas`,
  entao uma rodada com `gargalo.estado == "criada"` e zero paradas vivas acima de 72h
  passara a produzir achado que nomeia `criada`, porque as duas grandezas medem populacoes
  disjuntas (`OP-223`) e encadea-las fazia a segunda depender do portao da primeira.
- **Predicao:** ao rodar `retrospectiva.js --json true` contra a raiz real e contra uma raiz
  sintetica, ambas na condicao pre-registrada, ao menos um elemento de `achados` contera a
  palavra `criada`.
- **Criterio de sucesso:** apoiada se a contagem de achados contendo `criada` for `>= 1`
  nessa condicao.
- **Criterio de morte:** abandonada se a contagem permanecer `0`. E o criterio do front
  matter de `tarefa.md`, sem reescrita.
- **Rigor pretendido:** R2.

## 2. A condicao pre-registrada e o estado NORMAL do repositorio hoje

Nao precisei fabricar a condicao: ela estava valendo. Comando, rodado antes de qualquer
edicao, com a saida guardada em `base-real.json`:

    node research/ferramentas/retrospectiva.js --json true

| grandeza | valor medido | fonte |
|---|---|---|
| `vazao.gargalo.estado` | `criada` | `base-real.json` |
| `vazao.gargalo.horas` (soma vitalicia absoluta) | 1360,3 h | idem |
| `vazao.gargalo.passagens` (contagem) | 73 | idem |
| `vazao.gargalo.media_horas` (soma / passagens) | 18,6 h | idem |
| paradas vivas (contagem) | 20 | idem |
| maior parada viva (absoluto) | 50,6 h, `T-053` em `contexto_pendente` | idem |
| paradas vivas `>= 72 h` (contagem) | **0** | idem |
| achados contendo a palavra `criada` (contagem) | **0** | idem |

As duas condicoes do criterio de morte — gargalo em `criada`, zero paradas acima de 72h —
estavam ambas satisfeitas, e o achado era zero. Isso reproduz `OP-224` na medicao viva: o
portao `LIMIARES.horasParadaViva` (72 h) nao foi cruzado, e a maior parada esta 21,4 h
abaixo dele (50,6 h contra 72 h; diferenca absoluta, nao razao).

Anoto um numero que ficou identico entre as duas rodadas e que **nao** e erro de copia:
`gargalo.horas` deu 1360,3 h antes e depois da edicao. A explicacao esta na propria
medicao — ha **zero** tarefas vivas em `criada` (`base-real.json`,
`paradas.filter(estado == "criada").length == 0`), entao `criada` nao recebe tempo aberto e
sua soma so muda quando uma tarefa nova transiciona para fora de `criada`. E o mesmo fato
que `OP-223` mediu por outro caminho: 1359,2 h somadas em `criada` com ZERO tarefas vivas
em `criada`. Populacoes disjuntas, e nao relogio que zera.

## 3. A mudanca

Editei **somente** `research/ferramentas/retrospectiva.js`, que e a unica edicao autorizada
por `bundle/instrucoes.md` item 2. As linhas 404-414 do fonte congelado viraram dois blocos
independentes (o arquivo passou de 600 para 622 linhas):

1. **`fila-parada`** manteve o gatilho que ja tinha —
   `presas.length >= LIMIARES.tarefasParadas` — e **perdeu** do texto a frase sobre o
   gargalo. Ele agora fala so das tarefas presas.
2. **`gargalo-por-estado`**, novo, com gatilho proprio: `g && g.passagens > 0`. Nao le
   `vazao.paradas` em ponto nenhum.

**O gatilho novo e a existencia da medida, e nao um limiar numerico. Isso e deliberado e e o
limite de escopo desta tarefa.** Escolher a grandeza (soma vitalicia x espera media) e o
ponto de corte e o objeto declarado de `T-072`, e decidir aqui seria decidir por ela. Por
isso o achado nasce com `severidade: "baixa"` e `tipo: "registro"`: `EMITEM` e
`new Set(["alta", "media"])` (linha 451 do fonte congelado, inalterada), entao este achado
**nomeia** o estado na projecao e **nao** abre oportunidade em `emitir()`. T-073 responde
como o gargalo vira achado proprio; T-072 responde qual grandeza e qual limiar o tornam
veredito.

O texto do achado leva as duas grandezas juntas e rotuladas, porque medem coisas diferentes:
`horas` e soma vitalicia absoluta sobre todas as passagens, e `media_horas` e essa soma
dividida pelas passagens — cumulativa e amortecida por construcao, e **nao** taxa recente.
O rotulo esta no proprio texto emitido para que `OP-225` nao possa ser relida por engano
como se `media_horas` fosse taxa.

## 4. O teste pre-registrado, na raiz real

Comando, identico ao da secao 2, com a saida em `pos-real.json`:

    node research/ferramentas/retrospectiva.js --json true

| medida | antes (`base-real.json`) | depois (`pos-real.json`) |
|---|---|---|
| chaves de `achados` | `ma-formulacao`, `bloqueios-abertos`, `op-para-lab` | `ma-formulacao`, `bloqueios-abertos`, **`gargalo-por-estado`**, `op-para-lab` |
| achados contendo `criada` (contagem) | 0 | **1** |
| `vazao.gargalo` | `criada` / 1360,3 h / 73 / 18,6 h | identico |
| paradas vivas `>= 72 h` (contagem) | 0 | 0 |

Texto emitido, integral:

> O estado que mais acumula espera e 'criada': 1360.3h somadas em 73 passagens, media
> cumulativa de 18.6h por passagem. A soma e vitalicia e cobre toda tarefa que ja passou
> pelo estado, viva ou terminal, e nao so as que estao paradas agora; a media e amortecida
> por construcao e nao e taxa recente. Este achado e registro, nao veredito: o limiar que
> decidiria se 'criada' e defeito ainda nao existe.

Os tres numeros do texto sao recomputaveis da tabela da secao 2 com os mesmos algarismos:
1360,3 / 73 = 18,63, que arredonda para os 18,6 h que `medirVazao` grava em `media_horas`.

**Criterio de morte NAO acionado.** A condicao que o faria falhar — zero achados com a
palavra `criada` nessa configuracao — nao ocorreu.

## 5. Execucao sem efeito colateral, conferida

`bundle/instrucoes.md` item 3 manda rodar so com `--json true` e reproduzir a conferencia de
sha256 da projecao de 19/ago. Feito, antes e depois de cada rodada:

    sha256sum research/projecoes/retrospectiva-2026-08-19.md

Devolveu `06dca6eb90b255d3f5002e24163c303d858178836fe33cf1a645a5f418f2597f` nas quatro
conferencias (antes da rodada base, depois dela, antes da rodada pos, depois dela).
**Nao mudou.** `ls research/projecoes/` continua com as mesmas sete projecoes e nenhuma de
20/ago foi criada. As sete somas conferidas ao final:

| projecao | sha256 (12 primeiros) |
|---|---|
| 2026-08-12 | `b4e6bec0c672` |
| 2026-08-13 | `51efbaf3a9bc` |
| 2026-08-14 | `df9ccbf5a092` |
| 2026-08-15 | `9ac13587c283` |
| 2026-08-16 | `3f31ee732028` |
| 2026-08-18 | `2ccf173d33c2` |
| 2026-08-19 | `06dca6eb90b2` |

`git status --porcelain` na raiz do projeto lista como modificado apenas
`research/ferramentas/retrospectiva.js`, mais o estado da propria T-073 (`tarefa.md`, o
evento 000005 e a `lease/`), que sao da transicao do despertar. Nenhuma tarefa da fila real
foi criada ou transicionada por mim.

## 6. Controles

### 6.1 Matriz de decisao sobre `achados()`

`achados` e exportado e e funcao pura de `m`. Rodei seis casos construidos, por
`node scratchpad/controles.js`, que a chama diretamente:

| caso | entrada | `gargalo-por-estado` | `fila-parada` | nomeia o estado |
|---|---|---|---|---|
| C1 | gargalo `criada`, paradas 50,6 h e 12,0 h | SIM (baixa/registro) | nao | SIM (`criada`) |
| C2 | gargalo `criada`, paradas 99,9 h, 80,1 h, 73,0 h | SIM (baixa/registro) | SIM (alta) | SIM (`criada`) |
| C3 | `gargalo: null` | nao | nao | n/a |
| C4 | gargalo com `passagens: 0` | nao | nao | n/a |
| C5 | `vazao` ausente | nao | nao | n/a |
| C6 | gargalo `bloqueada`, zero paradas | SIM (baixa/registro) | nao | SIM (`bloqueada`) |

C1 e a condicao pre-registrada, e o achado aparece sozinho. **C2 e o controle da separacao**:
com os dois gatilhos abertos os dois achados saem, e o texto de `fila-parada` **nao** contem
mais a frase "mais acumula espera" — as grandezas nao ficaram duplicadas, ficaram separadas.
C3, C4 e C5 sao controles de ausencia: nenhum emite e nenhum lanca excecao, o que cobre a
raiz vazia e a raiz sem evento. C6 mostra que o achado nao esta preso a `criada`.

### 6.2 Ponta a ponta numa raiz sintetica

`bundle/instrucoes.md` item 4 pede a condicao reproduzida fora de `research/tarefas/`.
Montei 12 tarefas numa raiz sintetica **pela CLI da propria ferramenta**
(`tarefas.js create --root <raiz sintetica>`), e nao escrevendo evento a mao — a cadeia de
eventos e verificada por hash, e evento forjado e recusado com `Hash invalido no evento 1`,
que foi exatamente o que a primeira tentativa recebeu. Sete tarefas receberam transicoes,
cinco ficaram em `criada`. O relogio foi movido por `medir({ root, agora })`, que aceita
`agora` (linha 286 do fonte congelado), em vez de reancorar os eventos:

    node -e "R.medir({ root: <raiz sintetica>, agora: <agora + 40h> })"

| grandeza | valor |
|---|---|
| `gargalo` | `criada` / 200,1 h / 12 passagens / 16,7 h |
| 2o colocado | `montando_contexto` / 160,1 h / 4 passagens |
| paradas (contagem) | 12, todas a 40,0 h |
| paradas `>= 72 h` (contagem) | **0** |
| achados contendo `criada` (contagem) | **1** (`gargalo-por-estado`) |

A condicao pre-registrada se reproduz numa populacao inteiramente diferente da real, com
soma 6,8 vezes menor (200,1 h contra 1360,3 h). Os 16,7 h conferem: 200,1 / 12 = 16,68.

Limitacao honesta deste controle: `PROJECT_ROOT` e fixo (linha 42) e continua servindo
oportunidades, revisoes e labs do repositorio real, entao `bloqueios-abertos` e `op-para-lab`
aparecem na saida sintetica vindos da raiz real. Isso e comportamento declarado em
`bundle/instrucoes.md` item 4, nao contamina o achado medido aqui, e nao foi alterado.

## 7. Anomalia: o gargalo nunca esteve invisivel na projecao — estava ausente dos ACHADOS

Reporto antes de interpretar, porque muda o tamanho do defeito.

**Esperado**, lendo `RES-T-047` secao 2.2 e `OP-224`: que `criada` nao aparecesse na
projecao enquanto o portao de 72 h nao fosse cruzado.

**Observado**, por
`grep -n "gargalo\|acumula espera" research/projecoes/retrospectiva-2026-08-1*.md`: as
**sete** projecoes de 12 a 19/ago trazem a linha `- gargalo: criada com <N>h somadas em <M>
passagens`, numa serie crescente:

| projecao | soma em `criada` | passagens |
|---|---|---|
| 12/ago | 193,5 h | 34 |
| 13/ago | 543,9 h | 34 |
| 14/ago | 785,0 h | 41 |
| 15/ago | 808,0 h | 41 |
| 16/ago | 975,0 h | 52 |
| 18/ago | 1339,6 h | 64 |
| 19/ago | 1353,2 h | 68 |

**Por que e estranho:** `renderizar()` ja imprimia o gargalo no corpo da secao de vazao, e
tambem na tabela de espera por estado. A leitura "o gargalo estava cego" seria falsa.

**O teste que distingue** as duas leituras e olhar so a secao `## Achados`. Comando:

    for f in research/projecoes/retrospectiva-2026-08-1*.md; do
      sed -n '/^## Achados/,$p' "$f" | grep -c "criada"; done

Devolveu **0 para as sete**. E a medicao que separa: o gargalo era **impresso** todo dia e
**nunca foi achado** nenhum dia. A diferenca nao e cosmetica — achado carrega `severidade` e
`dono`, entra na lista que `main()` ecoa, e e o unico material que `emitir()` consegue
transformar em oportunidade. Corpo de projecao nao vira fila.

Consequencia para a leitura desta entrega: o defeito consertado e **mais estreito** do que
"o gargalo nao aparece". E "o gargalo nunca teve dono nem severidade, porque nunca foi
achado". O criterio de morte da tarefa mede exatamente isso — ele fala de achado, nao de
projecao — e continua valendo com o sinal certo. Nao promovo nenhuma releitura de `OP-224`
nem de `RES-T-047` a partir daqui: quem julga merito e o `revisor-critico`.

## 8. Preflight

    npm run research:preflight

`[RESEARCH] PASSOU: 2684 documentos, 2684 IDs`. Nada a consertar.

## 9. Colisao com T-072

`bundle/instrucoes.md` manda dizer se a mudanca tornou `T-072` sem objeto. **Nao tornou, e
por construcao.** T-072 pede limiar proprio para o gargalo medido por espera media; esta
entrega deu ao gargalo um **gatilho** proprio, e deliberadamente **nenhum limiar** — o
achado sai como `registro` de severidade `baixa`, que fica fora de `EMITEM`. O que T-072
tem a fazer continua inteiro: escolher a grandeza, fixar o corte, e decidir se o achado sobe
de `registro` para `defeito`. Editei a mesma `achados()` que ela vai editar, entao ha
conflito textual a resolver quando ela for montada — os dois blocos agora sao vizinhos, e o
dela cabe dentro do `if (g && g.passagens > 0)` que este deixou pronto. Nao a cancelei e nao
alterei nada nela: nao e minha autoridade.

## 10. Estado de execucao, rigor e limitacoes

- **Estado:** `passou`. Significa apenas que a execucao satisfez o criterio pre-registrado:
  nao e hipotese provada nem claim confirmado.
- **Rigor:** R2. Ha condicao pre-registrada, medicao antes e depois na raiz real, seis
  controles de decisao e uma reproducao ponta a ponta em populacao sintetica independente.
  Nao chega a R3 porque a serie temporal e uma so — o achado novo ainda nao foi observado ao
  longo de varias rodadas reais, so na de hoje.
- **Fora de escopo, nao feito:** escolher grandeza ou limiar para o gargalo (e T-072); mexer
  em `LIMIARES.horasParadaViva`; alterar `emitir()`, `renderizar()` ou `medirVazao()`;
  qualquer edicao fora de `retrospectiva.js`.
- **Limitacao de metodo:** nao consegui montar a raiz sintetica reancorando os eventos no
  tempo, porque reencadear a cadeia de hashes exige o contrato de `eventHash`, e `tarefas.js`
  foi excluido do bundle por decisao do montador. Contornei movendo o relogio por
  `medir({ agora })`, que e mais limpo e nao falsifica cadeia — mas o contorno so existe
  porque `medir` expoe `agora`, e uma tarefa futura que precise posicionar eventos no tempo
  vai bater no mesmo limite. Registrado como proposta de oportunidade em `propostas.md`.
- **Nao promovi claim** e nao escrevi em `obsidian/` nem em `legacy/`.

## research/ferramentas/retrospectiva.js

#!/usr/bin/env node
// research-meta
// id: research.ferramentas.retrospectiva
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-12
// atualizado_em: 2026-08-15
"use strict";

// Mede o proprio fluxo. E a peca que separa um sistema que RODA de um que MELHORA: sem ela,
// um planejador que formula mal ou um diretor que abre lab sem rota erram indefinidamente, e
// o erro so aparece como fila que nao anda.
//
// A medida central e uma distincao que o resto da arquitetura ja tornou registravel:
//
//   morreu PELO CRITERIO      a tarefa mediu o que prometeu e o efeito nao estava la.
//                             Isso e RESULTADO, e uma taxa saudavel dele e sinal de que os
//                             criterios de morte tem dente.
//   morreu SEM criterio       a tarefa nao chegou a testar o que prometia. Defeito de
//                             formulacao — de quem escreveu a tarefa, nao de quem executou.
//
// `DEC-004` ja avisava: se a taxa de morte pelo criterio for zero, o criterio e decorativo.
// Esta ferramenta e o que torna essa frase verificavel em vez de retorica.
//
// Ela NAO conserta nada. Mede, e registra oportunidade quando o padrao passa do limiar —
// consertar e de quem tem o papel.
//
// Desde 2026-08-14 ela tambem emite o PULSO DA PESQUISA (protocolo pulso-da-pesquisa.md):
// o fluxo e meio, e um sistema pode passar em toda medida de fluxo enquanto zera a ciencia.
// O pulso mede o fim — hipoteses testadas, movimento epistemologico, labs vivos — e a regra
// do vazio do protocolo dispara por ele.

const fs = require("node:fs");
const path = require("node:path");
const { dataLocal, listMarkdownFiles, parseMarkdownFile } = require("./metadata");
const { listTasks, readTask } = require("./tarefas");
const { alvoCobre, bloqueios } = require("./revisao-critica");
const { ler: lerLabs } = require("./labs");
const { createOpportunity, listOpportunities } = require("./oportunidades");

const PROJECT_ROOT = path.resolve(__dirname, "..", "..");
const RAIZ_TAREFAS = path.join("research", "tarefas");
const TERMINAIS = new Set(["concluida", "falhou", "cancelada"]);

// Limiares. Sao julgamento declarado, nao lei — mas ficam no codigo para que mudar a regua
// seja um ato visivel em vez de uma leitura generosa do relatorio.
const LIMIARES = {
  // Nenhuma morte pelo criterio depois de N falhas: os criterios nao estao mordendo.
  falhasSemNenhumaPorCriterio: 3,
  // Maioria das falhas sem chegar a testar: quem formula esta errando.
  fracaoMaFormulacao: 0.5,
  // Parecer bloqueante parado: o trabalho a jusante se acumula sobre algo contestado.
  bloqueiosAbertos: 3,
  // Lab aberto sem objeto: o diretor foi chamado e nao formulou, ou nunca foi chamado.
  labsSemObjeto: 5,
  // Horas paradas no mesmo estado sem transicao. Nao e "tarefa demorada": e tarefa que nao
  // ANDA, que e diferente e e o unico dos dois que a fila consegue ver.
  horasParadaViva: 72,
  // Quantas precisam estar paradas para o padrao deixar de ser azar e virar gargalo.
  tarefasParadas: 3,
};

function eventosDe(root, id) {
  try { return readTask(root, id).events; } catch { return []; }
}

const HORA = 3_600_000;
const horas = (ms) => Math.round((ms / HORA) * 10) / 10;

// Vazao. Ate aqui a retrospectiva media se o fluxo estava CORRETO — falha por criterio contra
// ma formulacao, lab orfao, parecer parado — e nada sobre se ele estava ANDANDO. Sem isto,
// "o fluxo esta otimizado?" so se respondia lendo codigo, e nao com dado deste repositorio.
//
// A cadeia de eventos ja tinha tudo: cada transicao carrega `at`, entao o tempo em cada
// estado e a diferenca entre transicoes consecutivas. Nao foi preciso instrumentar nada —
// so parar de jogar fora o que a cadeia ja registrava.
//
// Duas medidas distintas, e confundi-las e o erro classico:
//   ESPERA POR ESTADO   quanto tempo o trabalho passou parado em cada estado. Mede gargalo.
//   PARADA AGORA        ha quanto tempo a tarefa viva nao transiciona. Mede o que esta preso.
function medirVazao(root, tarefas, agora) {
  const porEstado = new Map();
  const paradas = [];
  const concluidas = [];

  for (const t of tarefas) {
    const ev = eventosDe(root, t.id);
    if (!ev.length) continue;
    for (let i = 0; i < ev.length - 1; i += 1) {
      const estado = i === 0 ? "criada" : ev[i].payload?.estado_destino;
      const dt = Date.parse(ev[i + 1].at) - Date.parse(ev[i].at);
      if (!estado || !Number.isFinite(dt) || dt < 0) continue;
      const acc = porEstado.get(estado) || { estado, total_ms: 0, passagens: 0 };
      acc.total_ms += dt; acc.passagens += 1;
      porEstado.set(estado, acc);
    }
    const ultimo = Date.parse(ev.at(-1).at);
    if (TERMINAIS.has(t.status)) {
      const total = ultimo - Date.parse(ev[0].at);
      if (Number.isFinite(total) && total >= 0) concluidas.push({ id: t.id, horas: horas(total), eventos: ev.length });
    } else if (Number.isFinite(ultimo)) {
      // Estado atual conta o tempo aberto: uma tarefa parada ha 5 dias nao aparece na soma
      // por estado se a gente so contar transicoes fechadas, e ela e justamente a que importa.
      const aberto = Math.max(0, agora - ultimo);
      const acc = porEstado.get(t.status) || { estado: t.status, total_ms: 0, passagens: 0 };
      acc.total_ms += aberto; acc.passagens += 1;
      porEstado.set(t.status, acc);
      paradas.push({ id: t.id, estado: t.status, horas: horas(aberto), eventos: ev.length });
    }
  }

  paradas.sort((a, b) => b.horas - a.horas);
  const espera = [...porEstado.values()]
    .map((x) => ({ estado: x.estado, horas: horas(x.total_ms), passagens: x.passagens, media_horas: horas(x.total_ms / x.passagens) }))
    .sort((a, b) => b.horas - a.horas);

  return {
    espera_por_estado: espera,
    gargalo: espera[0] || null,
    paradas,
    parada_mais_antiga: paradas[0] || null,
    concluidas: {
      total: concluidas.length,
      mediana_horas: mediana(concluidas.map((c) => c.horas)),
      mediana_eventos: mediana(concluidas.map((c) => c.eventos)),
    },
  };
}

function mediana(valores) {
  if (!valores.length) return null;
  const v = [...valores].sort((a, b) => a - b), m = Math.floor(v.length / 2);
  return v.length % 2 ? v[m] : Math.round(((v[m - 1] + v[m]) / 2) * 10) / 10;
}

const DIA = 24 * HORA;

// Pulso da pesquisa (pulso-da-pesquisa.md). O periodo e "desde o pulso anterior", e o pulso
// anterior vive na propria projecao: a marca legivel por maquina no rodape da secao. Sem
// marca no anterior — primeiro pulso, ou retrospectiva pre-pulso — a regra do vazio nao tem
// como contar dois consecutivos, e nao dispara. Isso e deliberado: a regra exige DOIS zeros
// MEDIDOS, e zero nao-medido nao e zero.
function pulsoAnterior(hoje) {
  const dir = path.join(PROJECT_ROOT, "research", "projecoes");
  if (!fs.existsSync(dir)) return null;
  const datas = fs.readdirSync(dir)
    .map((n) => n.match(/^retrospectiva-(\d{4}-\d{2}-\d{2})\.md$/))
    .filter(Boolean).map((x) => x[1]).filter((d) => d < hoje).sort();
  if (!datas.length) return null;
  let hipoteses = null;
  try {
    const marca = fs.readFileSync(path.join(dir, `retrospectiva-${datas.at(-1)}.md`), "utf8")
      .match(/<!-- pulso hipoteses_testadas=(\d+)/);
    if (marca) hipoteses = Number(marca[1]);
  } catch { /* projecao ilegivel: validar.js reporta */ }
  return { data: datas.at(-1), hipoteses };
}

// A regra do vazio (`pulso-da-pesquisa.md` §3) tem consequencia AUTOMATICA na ordem de
// escolha do planejador, entao precisa ser legivel de FORA deste modulo. Mora aqui, e nao em
// `planejar.js`, porque quem sabe ler um pulso e quem os escreve: um segundo leitor do
// marcador divergiria deste na primeira mudanca de formato. Foi exatamente o que aconteceu
// em 2026-08-15 entre `historico.js` e a copia do parser dentro de `validar.js`.
function ultimosPulsos(limite = 2) {
  const dir = path.join(PROJECT_ROOT, "research", "projecoes");
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .map((n) => n.match(/^retrospectiva-(\d{4}-\d{2}-\d{2})\.md$/))
    .filter(Boolean).map((x) => x[1]).sort()
    .map((data) => {
      let hipoteses = null;
      try {
        const marca = fs.readFileSync(path.join(dir, `retrospectiva-${data}.md`), "utf8")
          .match(/<!-- pulso hipoteses_testadas=(\d+)/);
        if (marca) hipoteses = Number(marca[1]);
      } catch { /* projecao ilegivel: validar.js reporta */ }
      return { data, hipoteses };
    })
    .filter((p) => p.hipoteses !== null)
    .slice(-limite);
}

// Em vigor exige DOIS pulsos medidos e consecutivos com zero. Um pulso so nao basta, e
// ausencia de pulso tampouco: a regra inverte a ordem de escolha do planejador, e inverter
// por falta de dado seria a mesma falha que ela existe para acusar.
function regraDoVazio() {
  const pulsos = ultimosPulsos(2);
  const emVigor = pulsos.length === 2 && pulsos.every((p) => p.hipoteses === 0);
  return { emVigor, pulsos };
}

function medirPulso(root, tarefas, oportunidades, agora, hoje, bloqueados = new Set()) {
  const anterior = pulsoAnterior(hoje);
  // A data civil do projeto e -03:00 (metadata.js, FUSO_MINUTOS). Date.parse("YYYY-MM-DD")
  // sozinho daria meia-noite UTC e roubaria 3h da fronteira do periodo.
  const inicio = anterior ? Date.parse(`${anterior.data}T00:00:00-03:00`) : null;

  const noPeriodo = (t) => {
    if (inicio === null) return true; // primeiro pulso: o periodo e toda a historia, e a projecao declara
    const ev = eventosDe(root, t.id);
    const ultimo = ev.length ? Date.parse(ev.at(-1).at) : NaN;
    return Number.isFinite(ultimo) && ultimo >= inicio;
  };

  const terminais = tarefas.filter((t) => TERMINAIS.has(t.status) && noPeriodo(t));
  const porClasse = {};
  for (const t of terminais) {
    const k = t.classe || "sem_classe";
    porClasse[k] = (porClasse[k] || 0) + 1;
  }

  // Hipotese testada: tarefa de classe `pesquisa` terminal que respondeu a propria pergunta —
  // concluida, ou falhou PELO criterio de morte. Resultado negativo e resultado; `cancelada`
  // e ma formulacao nao respondem nada. E terminal com parecer bloqueante aberto NAO conta:
  // resposta em disputa nao e resposta — vira `contestada`, visivel mas fora do numero que a
  // regra do vazio le. A primeira medicao real ja mordeu isto: T-033 contou como testada no
  // mesmo relatorio que a listava entre os quatro bloqueios abertos.
  const respondidas = terminais.filter((t) => {
    if (t.classe !== "pesquisa") return false;
    if (t.status === "concluida") return true;
    if (t.status !== "falhou") return false;
    const ev = eventosDe(root, t.id).filter((e) => e.payload?.estado_destino === "falhou").at(-1);
    return ev?.payload?.por_criterio_de_morte === "sim";
  });
  // Cobertura por alvoCobre, nao por igualdade: parecer em lote (T-008..T-015) e formato
  // real deste repositorio, e Set.has nao enxerga faixa.
  const bloqueada = (t) => [...bloqueados].some((alvo) => alvoCobre(alvo, t.id));
  const hipoteses = respondidas.filter((t) => !bloqueada(t));
  const contestadas = respondidas.filter(bloqueada);

  // Movimento epistemologico: cada linha de propriedade.log.md e um lote registrado de
  // mudanca de fase ou estado. Conta-se o registro; intencao sem registro nao conta.
  const movimentos = [];
  let movimentosSemData = 0;
  try {
    const txt = fs.readFileSync(path.join(PROJECT_ROOT, "research", "migracao", "propriedade.log.md"), "utf8");
    for (const linha of txt.split("\n")) {
      const c = linha.split("|").map((x) => x.trim());
      if (c.length < 9 || !/^\d+$/.test(c[1])) continue; // linha completa: 2 bordas + 7 celulas
      // Data ilegivel ("undefined", defeito do escritor) nao se descarta em silencio: sem
      // data nao ha periodo, entao conta a parte, sempre — numero suspeito nunca vira
      // omissao (AGENTS.md 2.4). A primeira medicao publicou 3 onde o log tinha 9.
      if (!/^\d{4}-\d{2}-\d{2}$/.test(c[2])) { movimentosSemData += 1; continue; }
      if (anterior && c[2] < anterior.data) continue; // datas civis comparam como texto
      movimentos.push({ data: c[2], tipo: c[5] });
    }
  } catch { /* sem manifesto de propriedade: nada a contar */ }

  // Atividade de lab: a ultima entrada datada do lab.log.md. Arquivo mexido sem entrada de
  // historico nao conta — mudanca sem historico ja e defeito por outro protocolo.
  const labs = lerLabs();
  const ativos = labs.filter((l) => {
    try {
      const txt = fs.readFileSync(path.join(PROJECT_ROOT, l.arquivo.replace(/lab\.md$/, "lab.log.md")), "utf8");
      const datas = [...txt.matchAll(/^\|\s*\d+\s*\|\s*(\d{4}-\d{2}-\d{2})\s*\|/gm)].map((x) => x[1]);
      return datas.length > 0 && (!anterior || datas.at(-1) >= anterior.data);
    } catch { return false; }
  });

  const pesquisaOPs = oportunidades.filter((o) => o.tipo === "pesquisa");
  const abertas = pesquisaOPs.filter((o) => o.estado === "aberta");
  const idades = abertas
    .map((o) => (o.criado_em ? Math.round((agora - Date.parse(o.criado_em)) / DIA) : null))
    .filter((x) => Number.isFinite(x));

  return {
    periodo: { inicio: anterior ? anterior.data : null, fim: hoje },
    hipoteses_testadas: hipoteses.map((t) => ({ id: t.id, status: t.status })),
    contestadas: contestadas.map((t) => ({ id: t.id, status: t.status })),
    terminais_por_classe: Object.entries(porClasse).sort((a, b) => b[1] - a[1]).map(([classe, n]) => ({ classe, n })),
    movimentos_epistemologicos: movimentos.length,
    movimentos_sem_data: movimentosSemData,
    labs_ativos: { n: ativos.length, total: labs.length, ids: ativos.map((l) => l.id) },
    oportunidades_pesquisa: {
      abertas: abertas.length,
      aceitas: pesquisaOPs.filter((o) => o.estado === "aceita" || o.estado === "em_tarefa").length,
      idade_mediana_dias: mediana(idades),
    },
    hipoteses_pulso_anterior: anterior ? anterior.hipoteses : null,
  };
}

function medir(options = {}) {
  const root = options.root || RAIZ_TAREFAS;
  const agora = options.agora ? Date.parse(options.agora) : Date.now();
  const tarefas = listTasks(root);
  const porEstado = {};
  for (const t of tarefas) porEstado[t.status] = (porEstado[t.status] || 0) + 1;

  const falhas = [];
  for (const t of tarefas.filter((x) => x.status === "falhou")) {
    const ev = eventosDe(root, t.id).filter((e) => e.payload?.estado_destino === "falhou").at(-1);
    falhas.push({
      id: t.id,
      lab: t.lab || null,
      porCriterio: ev?.payload?.por_criterio_de_morte === "sim",
      oportunidade: ev?.payload?.oportunidade || null,
      motivo: ev?.payload?.motivo || "",
    });
  }
  const porCriterio = falhas.filter((f) => f.porCriterio);
  const maFormulacao = falhas.filter((f) => !f.porCriterio);

  const labs = lerLabs();
  const semObjeto = labs.filter((l) => {
    try { return /Objeto nao declarado/.test(fs.readFileSync(path.join(PROJECT_ROOT, l.arquivo), "utf8")); }
    catch { return false; }
  });

  // Falha absorvida: o lab registrou a tecnica descartada nomeando a tarefa. Falha que nao
  // foi absorvida e conhecimento que o sistema pagou para obter e nao guardou.
  const naoAbsorvidas = falhas.filter((f) => {
    if (!f.lab) return false;
    const lab = labs.find((l) => l.id === f.lab);
    if (!lab) return true;
    try { return !fs.readFileSync(path.join(PROJECT_ROOT, lab.arquivo), "utf8").includes(f.id); }
    catch { return true; }
  });

  const oportunidades = [];
  const dirOP = path.join(PROJECT_ROOT, "research", "oportunidades");
  if (fs.existsSync(dirOP)) {
    for (const a of listMarkdownFiles(dirOP)) {
      if (a.endsWith(".log.md")) continue;
      try {
        const m = parseMarkdownFile(a).metadata || {};
        if (m.tipo_documento === "investigacao.oportunidade") oportunidades.push({ id: String(m.id), estado: String(m.estado), tipo: String(m.tipo || ""), classe: m.classe_defeito ? String(m.classe_defeito) : null, destino: m.destino ? String(m.destino) : "tarefa", criado_em: m.criado_em ? String(m.criado_em) : null });
      } catch { /* ignorado: validar.js ja reporta arquivo ilegivel */ }
    }
  }

  const hoje = dataLocal();
  const bloqueiosLista = [...bloqueios(PROJECT_ROOT)].map(([alvo, lista]) => ({ alvo, pareceres: lista.length }));
  return {
    data: hoje,
    pulso: medirPulso(root, tarefas, oportunidades, agora, hoje, new Set(bloqueiosLista.map((b) => b.alvo))),
    tarefas: { total: tarefas.length, porEstado },
    falhas: {
      total: falhas.length,
      por_criterio: porCriterio.length,
      ma_formulacao: maFormulacao.length,
      nao_absorvidas_pelo_lab: naoAbsorvidas.map((f) => ({ id: f.id, lab: f.lab })),
    },
    // Transicao que era valida quando aconteceu e nao existe mais no `NEXT`. Nao e defeito
    // da tarefa: e a regua tendo mudado depois. Vale medir porque acumular muitas significa
    // que a maquina de estados esta girando mais rapido que o trabalho.
    vazao: medirVazao(root, tarefas, agora),
    transicoes_historicas: tarefas.reduce((n, t) => n + (t.transicoes_historicas || []).length, 0),
    bloqueios: bloqueiosLista,
    labs: { total: labs.length, abertos: labs.filter((l) => l.estado_lab === "aberta" || l.estado_lab === "em_curso").length, sem_objeto: semObjeto.length },
    oportunidades: {
      total: oportunidades.length,
      abertas: oportunidades.filter((o) => o.estado === "aberta").length,
      para_lab: oportunidades.filter((o) => o.destino === "lab" && o.estado !== "encerrada").length,
      // Agregacao por CLASSE, e `nao_classificada` aparece explicito em vez de sumir. Fingir
      // cobertura total sobre defeito encerrado antes do campo existir seria atribuir causa que
      // ninguem observou.
      por_classe: (() => {
        const vivos = oportunidades.filter((o) => o.tipo === "defeito" && !["encerrada", "recusada"].includes(o.estado));
        const m = {};
        for (const o of vivos) { const k = o.classe || "nao_classificada"; m[k] = (m[k] || 0) + 1; }
        return Object.entries(m).sort((a, b) => b[1] - a[1]).map(([classe, n]) => ({ classe, n }));
      })(),
    },
  };
}

// Achado e o que vira acao. Cada um nomeia o limiar que cruzou e QUEM conserta — retrospectiva
// que aponta problema sem dono produz relatorio, nao melhoria.
function achados(m) {
  const saida = [];
  const f = m.falhas;
  if (f.total >= LIMIARES.falhasSemNenhumaPorCriterio && f.por_criterio === 0) {
    saida.push({
      chave: "criterio-decorativo", tipo: "defeito", severidade: "alta", dono: "planejador e diretor",
      texto: `${f.total} tarefas falharam e NENHUMA morreu pelo proprio criterio. O criterio de morte esta decorativo: se ele nunca dispara, nao esta medindo nada. Quem formula tarefa precisa escrever criterio que possa de fato ser atingido.`,
    });
  }
  if (f.total && f.ma_formulacao / f.total >= LIMIARES.fracaoMaFormulacao) {
    saida.push({
      chave: "ma-formulacao", tipo: "defeito", severidade: "alta", dono: "quem formula a tarefa",
      texto: `${f.ma_formulacao} de ${f.total} falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.`,
    });
  }
  if (f.nao_absorvidas_pelo_lab.length) {
    saida.push({
      chave: "falha-nao-absorvida", tipo: "defeito", severidade: "media", dono: "diretor do lab",
      texto: `${f.nao_absorvidas_pelo_lab.length} falha(s) nao foram absorvidas pelo lab: ${f.nao_absorvidas_pelo_lab.map((x) => `${x.id}->${x.lab}`).join(", ")}. Enquanto a tecnica nao entrar em 'Tecnicas descartadas', o proximo diretor pode repetir a tentativa — o sistema pagou pela informacao e nao guardou.`,
    });
  }
  if (m.bloqueios.length >= LIMIARES.bloqueiosAbertos) {
    saida.push({
      chave: "bloqueios-abertos", tipo: "defeito", severidade: "alta", dono: "quem consegue produzir o artefato",
      texto: `${m.bloqueios.length} entidade(s) com parecer bloqueante aberto: ${m.bloqueios.map((b) => b.alvo).join(", ")}. Trabalho a jusante segue se apoiando no que esta contestado.`,
    });
  }
  if (m.labs.sem_objeto >= LIMIARES.labsSemObjeto) {
    saida.push({
      chave: "labs-sem-objeto", tipo: "registro", severidade: "media", dono: "diretor",
      texto: `${m.labs.sem_objeto} de ${m.labs.total} labs sem objeto declarado. Lab sem objeto nao admite tarefa com escopo conferivel, e o diretor e quem formula na primeira passagem.`,
    });
  }
  // Gargalo nao e "tarefa demorada": e trabalho parado no MESMO estado, que a fila enxerga e
  // ninguem move. A distincao importa porque tarefa longa pode ser tarefa difícil, e tarefa
  // parada e sempre defeito de fluxo — de formulacao, de autoridade ou de falta de ator.
  //
  // Ate T-073 estas eram UMA condicao so: `vazao.gargalo` era lido dentro do `if` de
  // `presas`, e o unico texto que o citava era o de 'fila-parada'. As duas grandezas, porem,
  // olham populacoes DISJUNTAS (OP-223): `paradas` ve so tarefa viva, no estado ATUAL, com o
  // tempo aberto desde o ultimo evento; `espera_por_estado` ve TODA tarefa, em intervalos
  // fechados. Encadea-las fazia a segunda depender do portao da primeira, e o portao
  // `horasParadaViva` (72h) nunca foi cruzado de 12 a 19/ago (OP-224): o gargalo ficava
  // INERTE, nao apenas silencioso. Agora sao dois achados com gatilhos proprios.
  const presas = (m.vazao?.paradas || []).filter((p) => p.horas >= LIMIARES.horasParadaViva);
  if (presas.length >= LIMIARES.tarefasParadas) {
    saida.push({
      chave: "fila-parada", tipo: "defeito", severidade: "alta", dono: "quem cria a tarefa: planejador ou diretor",
      texto: `${presas.length} tarefa(s) viva(s) paradas ha mais de ${LIMIARES.horasParadaViva}h no mesmo estado: ${presas.slice(0, 6).map((p) => `${p.id} em '${p.estado}' ha ${p.horas}h`).join(", ")}. Tarefa parada nao e tarefa dificil: e fila que nao anda, e a causa esta em quem formulou ou em falta de ator com autoridade.`,
    });
  }
  // Gargalo por estado, com gatilho proprio. O gatilho e a EXISTENCIA da medida, e nao um
  // limiar numerico: qual grandeza pesar (soma vitalicia x espera media) e onde cortar e o
  // objeto declarado de T-072, e escolher aqui seria decidir por ela. Por isso severidade
  // `baixa`, que fica FORA de EMITEM ({alta, media}): este achado NOMEIA o estado na
  // projecao e nao abre oportunidade. Os dois numeros vao juntos e rotulados porque medem
  // coisas diferentes — `horas` e soma vitalicia absoluta sobre todas as passagens, e
  // `media_horas` e essa soma dividida pelas passagens, cumulativa e amortecida por
  // construcao, e nao taxa recente (OP-225).
  const g = m.vazao?.gargalo;
  if (g && g.passagens > 0) {
    saida.push({
      chave: "gargalo-por-estado", tipo: "registro", severidade: "baixa", dono: "quem cria a tarefa: planejador ou diretor",
      texto: `O estado que mais acumula espera e '${g.estado}': ${g.horas}h somadas em ${g.passagens} passagens, media cumulativa de ${g.media_horas}h por passagem. A soma e vitalicia e cobre toda tarefa que ja passou pelo estado, viva ou terminal, e nao so as que estao paradas agora; a media e amortecida por construcao e nao e taxa recente. Este achado e registro, nao veredito: o limiar que decidiria se '${g.estado}' e defeito ainda nao existe.`,
    });
  }
  if (m.oportunidades.para_lab) {
    saida.push({
      chave: "op-para-lab", tipo: "registro", severidade: "baixa", dono: "curador",
      texto: `${m.oportunidades.para_lab} oportunidade(s) marcada(s) para virar lab e ainda sem lab.`,
    });
  }
  // Regra do vazio (pulso-da-pesquisa.md §3): dois pulsos consecutivos MEDIDOS com zero
  // hipotese testada tem consequencia automatica na ordem do planejador, e o achado e o que
  // a declara em vigor. Um zero so, ou zero contra anterior nao-medido, nao dispara.
  const p = m.pulso;
  if (p && p.hipoteses_testadas.length === 0 && p.hipoteses_pulso_anterior === 0) {
    saida.push({
      chave: "regra-do-vazio", tipo: "defeito", severidade: "alta", dono: "planejador",
      texto: `Dois pulsos consecutivos com ZERO hipotese testada (ate ${p.periodo.fim}). A regra do vazio esta EM VIGOR: oportunidade de pesquisa com artefato pronto passa a frente de defeito de rastreabilidade na ordem de escolha, ate um pulso registrar ao menos uma hipotese testada (planejador.md secao 4). O rito esta andando e a ciencia nao.`,
    });
  }
  if (p && p.hipoteses_testadas.length === 0 && p.oportunidades_pesquisa.abertas === 0) {
    saida.push({
      chave: "funil-de-pesquisa-seco", tipo: "defeito", severidade: "alta", dono: "curador e diretor",
      texto: `Zero hipoteses testadas no periodo E zero oportunidades de pesquisa abertas na fila. Nao ha o que o planejador aceite para reverter o quadro: o funil de ideias secou, que o protocolo pulso-da-pesquisa.md secao 3 registra como o achado pior que o vazio simples.`,
    });
  }
  return saida;
}

// A retrospectiva media e escrevia prosa numa projecao — e projecao nao e fila. O achado
// ficava correto e parado: ninguem o consumia, porque o unico caminho que vira trabalho e a
// fila de oportunidades. Em 12/ago a fila estava com ZERO abertas enquanto a retrospectiva
// apontava tres pareceres bloqueantes e 17 labs sem objeto.
//
// `--emitir` fecha esse laco. A execucao deixa de ser a unica fonte de oportunidade, que era
// a fragilidade estrutural: com a execucao parada, o sistema nao gerava mais trabalho.
//
// Dedup por CHAVE, nao por titulo: o titulo carrega numeros que mudam a cada rodada, e
// deduplicar por ele criaria uma OP nova toda vez que o contador mexesse.
const MARCA = "retrospectiva:";
const EMITEM = new Set(["alta", "media"]);

function emitir(achadosLista, data) {
  const vivas = listOpportunities().filter(({ metadata }) => metadata.estado !== "encerrada" && metadata.estado !== "recusada");
  const jaAberta = new Set(vivas.map(({ metadata }) => {
    const m = String(metadata.origem || "").match(/retrospectiva:([a-z-]+)/);
    return m ? m[1] : null;
  }).filter(Boolean));

  const criadas = [], ignoradas = [];
  for (const achado of achadosLista) {
    if (!EMITEM.has(achado.severidade)) { ignoradas.push({ chave: achado.chave, motivo: `severidade ${achado.severidade}` }); continue; }
    if (jaAberta.has(achado.chave)) { ignoradas.push({ chave: achado.chave, motivo: "ja ha oportunidade viva com esta chave" }); continue; }
    const titulo = achado.texto.split(".")[0].trim().slice(0, 110);
    const r = createOpportunity({
      titulo, tipo: achado.tipo || "defeito", data,
      origem: `${MARCA}${achado.chave} (${data})`,
      secoes: {
        oportunidade: achado.texto,
        porque: `Limiar cruzado na retrospectiva de ${data}. Dono nomeado pela medicao: ${achado.dono}.`,
        custo: "Nao estimado pela retrospectiva: ela mede, nao dimensiona. Quem triar estima.",
        duplicata: `Deduplicado por chave \`${achado.chave}\` contra oportunidades nao encerradas. Nenhuma viva com esta chave no momento da emissao.`,
      },
      motivoHistorico: `limiar '${achado.chave}' cruzado na retrospectiva de ${data}: o achado precisava virar fila, e projecao nao e fila`,
    });
    criadas.push({ chave: achado.chave, id: r.id });
  }
  return { criadas, ignoradas };
}

function renderizar(m, a) {
  const l = [
    "---",
    `id: RETRO-${m.data}`,
    "tipo_documento: avaliacao.retrospectiva",
    "estado_documental: final",
    "autoria: Guilherme Farias Lima",
    `criado_em: ${m.data}`,
    `atualizado_em: ${m.data}`,
    "---",
    "",
    `# Retrospectiva do fluxo — ${m.data}`,
    "",
    "> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção",
    "> `## Pulso da pesquisa`, o fim que o fluxo serve.",
    "",
    "## Pulso da pesquisa",
    "",
    "> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a",
    "> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui",
    "> é hipótese **não testada**, nunca hipótese que caiu.",
    "",
    `- período: ${m.pulso.periodo.inicio ? `de **${m.pulso.periodo.inicio}** (pulso anterior)` : "**toda a história** (primeiro pulso)"} até **${m.pulso.periodo.fim}**`,
    `- **hipóteses testadas: ${m.pulso.hipoteses_testadas.length}**${m.pulso.hipoteses_testadas.length ? ` — ${m.pulso.hipoteses_testadas.map((h) => `${h.id} (\`${h.status}\`)`).join(", ")}` : ""} — fonte: eventos das tarefas de classe \`pesquisa\` terminais que responderam à própria pergunta (\`falhou\` só conta pelo critério de morte; parecer bloqueante aberto não conta)`,
    ...(m.pulso.contestadas.length
      ? [`- contestadas, fora da conta: ${m.pulso.contestadas.map((h) => `${h.id} (\`${h.status}\`, bloqueante aberto)`).join(", ")} — resposta em disputa não é resposta`]
      : []),
    `- tarefas terminais no período, por classe: ${m.pulso.terminais_por_classe.map((c) => `\`${c.classe}\` ${c.n}`).join(", ") || "_nenhuma_"} — fonte: campo \`classe\` de \`tarefa.md\``,
    `- movimentos de fase/estado epistemológico: **${m.pulso.movimentos_epistemologicos}** lote(s) no período${m.pulso.movimentos_sem_data ? ` + **${m.pulso.movimentos_sem_data}** com data ilegível no log, contados à parte por não terem período` : ""} — fonte: \`research/migracao/propriedade.log.md\``,
    `- labs com atividade registrada: **${m.pulso.labs_ativos.n}** de ${m.pulso.labs_ativos.total}${m.pulso.labs_ativos.n ? ` — ${m.pulso.labs_ativos.ids.join(", ")}` : ""} — fonte: última entrada datada de cada \`lab.log.md\``,
    `- oportunidades de pesquisa: abertas **${m.pulso.oportunidades_pesquisa.abertas}**${m.pulso.oportunidades_pesquisa.idade_mediana_dias != null ? ` (idade mediana ${m.pulso.oportunidades_pesquisa.idade_mediana_dias} dia(s))` : ""}, aceitas/em tarefa ${m.pulso.oportunidades_pesquisa.aceitas} — fonte: front matter em \`research/oportunidades/\``,
    "",
    `<!-- pulso hipoteses_testadas=${m.pulso.hipoteses_testadas.length} periodo=${m.pulso.periodo.inicio || "inicio"}..${m.pulso.periodo.fim} -->`,
    "",
    "## Tarefas",
    "",
    `- total: **${m.tarefas.total}**`,
    ...Object.entries(m.tarefas.porEstado).sort().map(([k, v]) => `- \`${k}\`: ${v}`),
    "",
    "## Falhas — e a distinção que importa",
    "",
    `| | |`, `|---|--:|`,
    `| falhas totais | ${m.falhas.total} |`,
    `| **morreram pelo próprio critério** (resultado) | **${m.falhas.por_criterio}** |`,
    `| morreram sem chegar a testar (formulação) | ${m.falhas.ma_formulacao} |`,
    `| não absorvidas pelo lab | ${m.falhas.nao_absorvidas_pelo_lab.length} |`,
    "",
    "## Labs e fila",
    "",
    `- labs: ${m.labs.total}, abertos ${m.labs.abertos}, sem objeto **${m.labs.sem_objeto}**`,
    `- oportunidades: ${m.oportunidades.total}, abertas ${m.oportunidades.abertas}, marcadas para lab ${m.oportunidades.para_lab}`,
    `- pareceres bloqueantes: **${m.bloqueios.length}**`,
    `- transições históricas (válidas quando ocorreram, fora do \`NEXT\` atual): ${m.transicoes_historicas}`,
    "",
    ...(m.oportunidades.por_classe && m.oportunidades.por_classe.length
      ? ["## Defeitos vivos, por classe",
         "",
         "> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados",
         "> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.",
         "> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como",
         "> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.",
         "",
         "| classe | vivos |",
         "|---|--:|",
         ...m.oportunidades.por_classe.map((c) => `| \`${c.classe}\` | ${c.n} |`),
         ""]
      : []),
    "## Vazão — o fluxo está andando?",
    "",
    "> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada",
    "> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;",
    "> parada agora mede **o que está preso**. São perguntas diferentes.",
    "",
    `- concluídas: **${m.vazao.concluidas.total}**, mediana de **${m.vazao.concluidas.mediana_horas ?? "—"}h** e **${m.vazao.concluidas.mediana_eventos ?? "—"}** transições da criação ao fim`,
    `- gargalo: **\`${m.vazao.gargalo?.estado ?? "—"}\`** com ${m.vazao.gargalo?.horas ?? 0}h somadas em ${m.vazao.gargalo?.passagens ?? 0} passagens`,
    `- viva parada há mais tempo: ${m.vazao.parada_mais_antiga ? `**${m.vazao.parada_mais_antiga.id}** em \`${m.vazao.parada_mais_antiga.estado}\` há ${m.vazao.parada_mais_antiga.horas}h` : "_nenhuma_"}`,
    "",
    "| estado | espera acumulada | passagens | média |",
    "|---|--:|--:|--:|",
    ...m.vazao.espera_por_estado.map((e) => `| \`${e.estado}\` | ${e.horas}h | ${e.passagens} | ${e.media_horas}h |`),
    "",
    "## Achados",
    "",
  ];
  if (!a.length) l.push("Nenhum limiar cruzado nesta rodada. Isso não é atestado de saúde: os limiares cobrem o que se sabia medir.", "");
  for (const x of a) l.push(`### ${x.severidade} — dono: ${x.dono}`, "", x.texto, "");
  return l.join("\n");
}

function main(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i += 1) {
    if (!argv[i].startsWith("--")) continue;
    o[argv[i].slice(2)] = argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[(i += 1)] : "true";
  }
  const m = medir({ root: o.root });
  const a = achados(m);
  if (o.json === "true") { process.stdout.write(`${JSON.stringify({ ...m, achados: a }, null, 2)}\n`); return 0; }
  const destino = path.join(PROJECT_ROOT, "research", "projecoes", `retrospectiva-${m.data}.md`);
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, renderizar(m, a), "utf8");
  console.log(`gerado: ${path.relative(PROJECT_ROOT, destino).split(path.sep).join("/")}`);
  a.forEach((x) => console.log(`[${x.severidade}] ${x.dono}: ${x.texto.split(".")[0]}.`));
  console.log(`${a.length} achado(s)`);
  if (o.emitir === "true") {
    const r = emitir(a, m.data);
    r.criadas.forEach((c) => console.log(`emitida ${c.id} para '${c.chave}'`));
    r.ignoradas.forEach((c) => console.log(`nao emitida '${c.chave}': ${c.motivo}`));
    console.log(`${r.criadas.length} oportunidade(s) emitida(s). Rode 'oportunidades.js fila' para regenerar a projecao.`);
  }
  return 0;
}

if (require.main === module) {
  try { process.exitCode = main(process.argv.slice(2)); }
  catch (e) { console.error(`[RETROSPECTIVA] ${e.message}`); process.exitCode = 1; }
}

module.exports = { LIMIARES, achados, emitir, medir, medirPulso, medirVazao, regraDoVazio, renderizar, ultimosPulsos };

## research/oportunidades/OP-225-media-horas-de-retrospectiva-js-115-e-media-cumulativa-vital.md

---
id: OP-225
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-047 / parecer RC-T-047 de agente-2
papel_alvo: agente-cientifico
criado_em: 2026-08-19
atualizado_em: 2026-08-24
---

# OP-225 — media_horas de retrospectiva.js:115 e media cumulativa vitalicia e esta sendo lida como taxa recente: amortecida por construcao, ela esconde variacao de 2,0 a 34,4 h por passagem nova

## Oportunidade

`retrospectiva.js:115` calcula `media_horas` como `total_ms / passagens`, e `total_ms` e a
soma **vitalicia** de `retrospectiva.js:95` e `:107` sobre toda a historia do repositorio,
incluindo as 52 tarefas terminais. Logo `media_horas` e uma media cumulativa, nao uma taxa
por periodo, e e amortecida por construcao: cada rodada nova entra dividida por um
denominador que so cresce.

`RES-T-047` secao 5 usa a estabilidade dessa media (18,7h a 20,9h de 14/ago em diante) como
evidencia de que "cada tarefa esperar mais" nao explica o crescimento do total. A grandeza
nao sustenta essa leitura. Medido por `agente-2` a partir da propria tabela de `RES-T-047`
secao 4, a media incremental entre projecoes consecutivas — `Δhoras / Δpassagens` — e:

| janela | Δhoras | Δpassagens | h por passagem nova |
|---|---:|---:|---:|
| 12→13/ago | 350,4 | 0 | n/d |
| 13→14/ago | 241,1 | 7 | **34,4** |
| 14→15/ago | 23,0 | 0 | n/d |
| 15→16/ago | 167,0 | 11 | **15,2** |
| 16→18/ago | 364,6 | 12 | **30,4** |
| 18→19/ago | 13,6 | 4 | **3,4** |
| 19/ago→vivo | 6,0 | 3 | **2,0** |

Faixa de 2,0 a 34,4 — espalhamento de 17x — no mesmo periodo em que a media cumulativa nao
saiu de 18,7–20,9. A media cumulativa esta estavel porque e cumulativa, nao porque a espera
recente esteja estavel.

**O que esta oportunidade NAO afirma.** `Δhoras/Δpassagens` tambem nao e uma taxa limpa: o
numerador inclui acrescimo em intervalos ja abertos de tarefas vivas em `criada`, nao so
espera de passagens novas. Ela nao e proposta como a grandeza certa. O que esta medido e
que **nenhuma das duas grandezas hoje disponiveis isola a taxa recente**, e que a conclusao
de `RES-T-047` secao 5 item 2 se apoia na que menos a isola.

## Por que vale

`T-072` foi criada por esta mesma revisao e seu objetivo declarado e "emitir um achado que
dispare sobre `vazao.gargalo` por si so, usando `media_horas` como grandeza e nao `horas`".
Se `media_horas` for adotada sem esta correcao, o alarme novo herda o defeito que pretende
consertar: `horas` e monotona e dispararia sempre; `media_horas` e amortecida e ficaria
quase parada. Perde-se, ao nao registrar, um segundo alarme nao calibrado — e o criterio de
morte de `T-072` **nao protege contra isso**: nos oito pontos medidos, `media_horas` vale
5,7 / 16 / 19,1 / 19,7 / 18,7 / 20,9 / 19,9 / 19,1, e um limiar em torno de 18 dispara em
seis dos oito, satisfazendo "nem todos, nem nenhum" enquanto detecta apenas o degrau unico
de 12/ago.

A conclusao geral de `RES-T-047` **nao cai** por isto: a perna independente do argumento —
`espera_por_estado` nunca decrementa (`:95` e `:107`), logo crescer nao e sinal — foi
conferida e sobrevive sozinha.

## Custo estimado

Pequeno-medio. Duas partes separaveis: (a) corrigir a leitura em `RES-T-047` secao 5 item 2
e em secao 9, que e texto; (b) decidir a grandeza de taxa que `retrospectiva.js` deveria
expor — janela movel, ou espera por passagem fechada no periodo —, que e projeto e nao
conserto. A parte (b) e o que a encarece: exige definir a janela antes de definir o limiar,
e a serie disponivel tem oito pontos em oito dias.

## Critério de morte

Rodar a grandeza escolhida contra os oito pontos de `RES-T-047` secao 4 **e** contra a
tabela incremental acima. Se ela reproduzir a mesma faixa estreita da media cumulativa
(18,7–20,9h) em vez de acompanhar a variacao medida de 2,0 a 34,4, a tarefa derivada falhou:
seria a media cumulativa com outro nome.

## Busca de duplicata

Buscado em `research/oportunidades/`: `grep -rln 'media_horas|media cumulativa|soma
vitalicia'` devolveu **zero** arquivos. `OP-055`, `OP-188`, `OP-191`, `OP-223` e `OP-224`
tocam `retrospectiva.js` por outros objetos — gargalo invisivel, emissao da projecao, pulso,
mecanismo atribuido e valor do limiar. Nenhuma oportunidade viva sobre a semantica de
`media_horas`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. `T-073` passou a rotular `media_horas` como média cumulativa amortecida, não taxa recente, no texto do achado `gargalo-por-estado`; evento terminal `000010`.**

## research/oportunidades/OP-224-limiares-horasparadaviva-72h-nunca-foi-cruzado-de-12-a-19-ag.md

---
id: OP-224
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-047 / RES-T-047 secao 3.3 e 6
papel_alvo: agente-cientifico
criado_em: 2026-08-19
atualizado_em: 2026-08-24
---

# OP-224 — LIMIARES.horasParadaViva (72h) nunca foi cruzado de 12 a 19/ago: zero das 19 paradas vivas, maior 49,6h, e fila-parada nao aparece em nenhuma das 7 projecoes

## Oportunidade

`LIMIARES.horasParadaViva` vale 72 (`retrospectiva.js:59`) e e o primeiro dos dois portoes em
serie do achado `fila-parada` (`retrospectiva.js:407-408`). O limiar nunca foi cruzado na
janela medida, entao ele nunca foi calibrado contra a distribuicao real de paradas — foi
declarado.

Tres medicoes, todas reproduzidas por `agente-2` no parecer `RC-T-047`:

- na rodada viva (`node research/ferramentas/retrospectiva.js --json true`, read-only,
  sha256 da projecao de 19/ago identico antes e depois): **19 entradas em `vazao.paradas`,
  ZERO com `horas >= 72`**; maior parada **49,6h** (`T-053` em `contexto_pendente`);
- nas sete projecoes congeladas em `research/projecoes/retrospectiva-2026-08-12..19.md`:
  `grep -l 'paradas ha mais de'` — a assinatura textual de `retrospectiva.js:412` — devolve
  **vazio nas sete**;
- `awk '/^## Achados/,0' | grep -c criada` devolve **0 nas sete**.

`fila-parada` nao esta apenas cego para `criada` (que e o que `T-073` ataca): ele esta
**inerte** ha oito dias. Um limiar que nunca morde nao e regua calibrada, e uma regua nao
medida.

Proposta pelo executor de `T-047` (`outbox/propostas.md`, bloco 4), encaminhada por
`agente-2` no papel de `revisor-critico`.

## Por que vale

Ganha-se um limiar derivado da distribuicao observada em vez de escolhido. Com a maior
parada viva em 49,6h e o limiar em 72h, o alarme so acordaria depois de a fila estar
**50% mais parada** do que o pior caso ja registrado — e o segundo portao
(`LIMIARES.tarefasParadas = 3`, `retrospectiva.js:61`) exige que isso valha para tres
tarefas ao mesmo tempo. Perde-se, ao nao registrar, a chance de calibrar contra dado; e
perde-se tambem a leitura oposta, que so a medicao decide: 72h pode estar certo e o fluxo
simplesmente nao ter tido fila parada nesta janela.

Esta oportunidade **nao afirma** que 72h esteja errado. Afirma que o numero nunca foi
confrontado com a distribuicao, e que oito dias sem disparo nao distinguem "limiar alto
demais" de "fluxo saudavel".

## Custo estimado

Pequeno. A distribuicao de `p.horas` por rodada ja sai do comando read-only autorizado; o
que falta e a serie historica dela, que exigiria varrer `research/tarefas/*/eventos/` — o
que `medirVazao` ja faz e o JSON nao expoe por tarefa ao longo do tempo. O que a encarece: o
teste discriminante honesto precisa de mais de uma janela de oito dias, e o repositorio so
tem essa.

## Critério de morte

Levantar a distribuicao de `vazao.paradas[].horas` e propor um limiar derivado dela. Se o
limiar proposto disparar em TODAS as sete projecoes congeladas, ou em NENHUMA, a tarefa
derivada falhou — alarme que sempre dispara e alarme que nunca dispara sao o mesmo defeito
com sinais trocados.

## Busca de duplicata

Buscado em `research/oportunidades/`: `grep -rln 'horasParadaViva|72h'` devolveu apenas
`OP-055`, que trata do gargalo `criada` ser invisivel ao alarme e nao do valor do limiar.
`OP-188` trata do mesmo `main()` (emissao de projecao sem checar gatilho, nome por data
local) — outro objeto. Nenhuma oportunidade viva sobre a calibracao de `LIMIARES`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. `T-073` desacoplou o achado de gargalo do limiar de 72 h de tarefa viva; o gargalo agora tem gatilho próprio. Artefato resolvente em `retrospectiva.js` linhas 408–434; tarefa concluída.**

## research/oportunidades/OP-223-op-055-atribui-o-defeito-a-recriacao-zerar-o-relogio-e-o-mec.md

---
id: OP-223
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-047 / RES-T-047 secao 2.3
criado_em: 2026-08-19
atualizado_em: 2026-08-24
---

# OP-223 — OP-055 atribui o defeito a recriacao zerar o relogio, e o mecanismo medido e populacao disjunta: 1359,2h somadas em criada com ZERO tarefas vivas em criada

## Oportunidade

O diagnostico de `OP-055` e que cancelar e recriar tarefa zera o relogio de `fila-parada`, e
que por isso o gargalo `criada` cresce sem disparar. `RES-T-047` secao 2.3 mediu outro
mecanismo: `vazao.paradas` (`retrospectiva.js:105-109`, so tarefa NAO terminal, estado
ATUAL, tempo aberto desde o ultimo evento) e `vazao.espera_por_estado`
(`retrospectiva.js:90-97`, TODA tarefa, intervalos fechados) nunca olharam o mesmo conjunto.
Uma tarefa so entra em `paradas` sob `criada` se estiver sentada em `criada` agora. Nao e um
relogio que zera: sao dois contadores de populacoes disjuntas.

A medicao que separa as duas hipoteses foi feita e esta reproduzida por `agente-2` no
parecer `RC-T-047`, com `node research/ferramentas/retrospectiva.js --json true`
(read-only): **1359,2h somadas em `criada` em 71 passagens** e **ZERO tarefas vivas em
`criada`** no mesmo instante. A hipotese do relogio zerado nao explica as duas afirmacoes
juntas; a de populacoes disjuntas explica.

Proposta pelo executor de `T-047` (`outbox/propostas.md`, bloco 3), encaminhada por
`agente-2` no papel de `revisor-critico`.

## Por que vale

`OP-055` esta `em_tarefa` e e a origem declarada de `T-047`, `T-072` e `T-073`. Enquanto o
enunciado dela nomear a recriacao como causa, o conserto barato e mirado no evento de
criacao — preservar cadeia de eventos entre tarefa cancelada e tarefa recriada —, e esse
conserto nao move nenhuma das duas grandezas medidas. Perde-se, ao nao corrigir, trabalho
gasto num mecanismo que a medicao ja excluiu.

Nao afirma que a recriacao seja irrelevante: `RES-T-047` secao 8.1 declara que os eventos de
`T-036..T-041` nao foram congelados no bundle e que a afirmacao de `OP-055` sobre eles NAO
foi verificada. O que esta medido e que a recriacao nao e necessaria para produzir o efeito
observado.

## Custo estimado

Pequeno. E reescrita do enunciado de `OP-055` — secoes `## Oportunidade` e `## Por que vale`
— citando a medicao de `RES-T-047` secao 2.3, mais uma linha no historico do arquivo. Nao
toca codigo. O que a encarece: `OP-055` ja foi triada e aceita, e mexer no enunciado de
oportunidade aceita exige decidir se e correcao na mesma linha (protocolo de oportunidades
§7, como a evidencia nova de 16/ago que ja esta la) ou oportunidade separada.

## Critério de morte

Reler `OP-055` depois da correcao: se a secao `## Oportunidade` ainda atribuir o efeito ao
relogio zerado pela recriacao sem citar a disjuncao de populacoes medida em `RES-T-047`
secao 2.3, a tarefa derivada falhou.

## Busca de duplicata

Buscado em `research/oportunidades/`: `grep -rlin 'disjunt|espera_por_estado'` devolveu
`OP-072` (atores disjuntos por tarefa) e `OP-175` (exclusoes disjuntas por caminho) — outros
objetos. `grep -rln 'horasParadaViva|72h'` devolveu so `OP-055`. Nenhuma oportunidade viva
sobre o mecanismo atribuido em `OP-055`.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. `T-073` separou as populações de tarefa viva parada e espera histórica por estado; `retrospectiva.js` registra explicitamente que são disjuntas. Evento terminal `T-073/000010`.**

## research/oportunidades/OP-229-o-gargalo-por-estado-era-impresso-no-corpo-das-7-projecoes-d.md

---
id: OP-229
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-073
papel_alvo: revisor-critico
criado_em: 2026-08-19
atualizado_em: 2026-08-24
---

# OP-229 — o gargalo por estado era impresso no corpo das 7 projecoes de 12 a 19/ago e nunca foi achado em nenhuma: 0 ocorrencias de 'criada' na secao Achados das sete, contra a linha do gargalo presente nas sete

## Oportunidade

O gargalo por estado nunca esteve invisivel na projecao — estava ausente dos ACHADOS — e a
diferenca entre estar impresso no corpo e ser achado nao esta escrita em protocolo nenhum.

## Por que vale

Medido em T-073 e reproduzido no parecer RC-T-073 por dois comandos:

    grep -h "gargalo" research/projecoes/retrospectiva-2026-08-1*.md
    for f in research/projecoes/retrospectiva-2026-08-1*.md; do sed -n '/^## Achados/,$p' "$f" | grep -c "criada"; done

O primeiro devolve a linha `- gargalo: **criada** com <N>h somadas em <M> passagens` nas
SETE projecoes de 12 a 19/ago, em serie crescente de 193,5h/34 ate 1353,2h/68. O segundo
devolve **0 nas sete**. O gargalo era impresso todo dia e nunca foi achado nenhum dia.

OP-224 e RES-T-047 secao 2.2 sao exatas sobre o achado, mas podem ser lidas como se o
gargalo estivesse invisivel na projecao, e ele nunca esteve. Registrar a distincao evita
que a proxima leitura dessas duas fontes superestime o defeito: o que so o achado tem —
`severidade`, `dono`, o eco em `main()`, e ser o material que `emitir()` converte em
oportunidade — e o que faz corpo de projecao nao virar fila. Isso nao esta dito em
`melhoria-continua.md` nem em `pulso-da-pesquisa.md`. O que se perde ao nao fazer: prosa de
projecao continua sendo confundida com sinal acionavel, e a proxima tarefa mede o defeito
errado.

## Custo estimado

Baixo. Um paragrafo em `melhoria-continua.md` secao 4 dizendo o que `## Achados` carrega
que o corpo nao carrega. Nao exige mudanca de codigo.

## Critério de morte

Se, depois do registro, `melhoria-continua.md` ainda nao disser o que um item de
`## Achados` carrega que uma linha do corpo da projecao nao carrega, a tarefa derivada
falhou.

## Busca de duplicata

Buscado por termo exato `gargalo`, `corpo da projecao` e `achado` em
`research/oportunidades/`. OP-224 mede o portao de 72h nunca cruzado e OP-055/OP-223 medem
a atribuicao de causa da espera acumulada; nenhuma das tres mede a diferenca entre corpo e
achado. Nao encontrada duplicata. Relacionada, aberta no mesmo parecer: OP-230.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Encerrada em 2026-08-24. `T-073` criou o achado `gargalo-por-estado`, que nomeia o estado mesmo sem tarefas vivas acima de 72 h; tarefa concluída no evento `000010`.**

## research/projecoes/retrospectiva-2026-08-12.md

---
id: RETRO-2026-08-12
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# Retrospectiva do fluxo — 2026-08-12

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo, não a pesquisa.

## Tarefas

- total: **34**
- `cancelada`: 12
- `concluida`: 8
- `criada`: 14

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 0 |
| **morreram pelo próprio critério** (resultado) | **0** |
| morreram sem chegar a testar (formulação) | 0 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **16**
- oportunidades: 21, abertas 1, marcadas para lab 0
- pareceres bloqueantes: **3**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 8

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **20**, mediana de **8.5h** e **5** transições da criação ao fim
- gargalo: **`criada`** com 193.5h somadas em 34 passagens
- viva parada há mais tempo: **T-021** em `criada` há 0.1h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 193.5h | 34 | 5.7h |
| `bloqueada` | 14.3h | 12 | 1.2h |
| `montando_contexto` | 8.8h | 20 | 0.4h |
| `resultado_entregue` | 1.3h | 8 | 0.2h |
| `contexto_pendente` | 0.4h | 20 | 0h |
| `reivindicada` | 0.1h | 8 | 0h |
| `contexto_pronto` | 0h | 8 | 0h |
| `executando` | 0h | 8 | 0h |
| `em_revisao` | 0h | 8 | 0h |

## Achados

### alta — dono: quem consegue produzir o artefato

3 entidade(s) com parecer bloqueante aberto: C-020, C-043, C-097. Trabalho a jusante segue se apoiando no que esta contestado.

### media — dono: diretor

16 de 18 labs sem objeto declarado. Lab sem objeto nao admite tarefa com escopo conferivel, e o diretor e quem formula na primeira passagem.

## research/projecoes/retrospectiva-2026-08-13.md

---
id: RETRO-2026-08-13
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-13
atualizado_em: 2026-08-13
---

# Retrospectiva do fluxo — 2026-08-13

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo, não a pesquisa.

## Tarefas

- total: **34**
- `cancelada`: 12
- `concluida`: 8
- `contexto_pronto`: 1
- `criada`: 12
- `falhou`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 1 |
| **morreram pelo próprio critério** (resultado) | **0** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **16**
- oportunidades: 28, abertas 5, marcadas para lab 0
- pareceres bloqueantes: **3**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 8

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 7 |
| `conclusao-alem-da-amostra` | 1 |
| `passivo-cientifico` | 1 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **21**, mediana de **8.5h** e **5** transições da criação ao fim
- gargalo: **`criada`** com 543.9h somadas em 34 passagens
- viva parada há mais tempo: **T-021** em `criada` há 26.9h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 543.9h | 34 | 16h |
| `resultado_entregue` | 22.4h | 9 | 2.5h |
| `bloqueada` | 14.5h | 13 | 1.1h |
| `montando_contexto` | 8.9h | 23 | 0.4h |
| `contexto_pronto` | 0.7h | 10 | 0.1h |
| `contexto_pendente` | 0.5h | 23 | 0h |
| `reivindicada` | 0.2h | 9 | 0h |
| `em_revisao` | 0.2h | 9 | 0h |
| `executando` | 0.1h | 9 | 0h |

## Achados

### alta — dono: quem formula a tarefa

1 de 1 falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.

### alta — dono: quem consegue produzir o artefato

3 entidade(s) com parecer bloqueante aberto: C-020, C-043, C-097. Trabalho a jusante segue se apoiando no que esta contestado.

### media — dono: diretor

16 de 18 labs sem objeto declarado. Lab sem objeto nao admite tarefa com escopo conferivel, e o diretor e quem formula na primeira passagem.

## research/projecoes/retrospectiva-2026-08-14.md

---
id: RETRO-2026-08-14
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# Retrospectiva do fluxo — 2026-08-14

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-08-13** (pulso anterior) até **2026-08-14**
- **hipóteses testadas: 1** — T-033 (`concluida`) — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte)
- tarefas terminais no período, por classe: `migracao` 11, `pesquisa` 2 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **3** lote(s) registrado(s) — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **0** de 18 — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **1** (idade mediana 3 dia(s)), aceitas/em tarefa 0 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=1 periodo=2026-08-13..2026-08-14 -->

## Tarefas

- total: **41**
- `cancelada`: 19
- `concluida`: 13
- `contexto_pronto`: 1
- `criada`: 7
- `falhou`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 1 |
| **morreram pelo próprio critério** (resultado) | **0** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **16**
- oportunidades: 52, abertas 14, marcadas para lab 0
- pareceres bloqueantes: **4**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 8

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 14 |
| `conclusao-alem-da-amostra` | 2 |
| `passivo-cientifico` | 1 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **33**, mediana de **25.5h** e **5** transições da criação ao fim
- gargalo: **`criada`** com 785h somadas em 41 passagens
- viva parada há mais tempo: **T-035** em `criada` há 0.9h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 785h | 41 | 19.1h |
| `resultado_entregue` | 33.5h | 14 | 2.4h |
| `bloqueada` | 14.5h | 20 | 0.7h |
| `montando_contexto` | 9.3h | 35 | 0.3h |
| `contexto_pronto` | 2.7h | 15 | 0.2h |
| `em_conformidade` | 2.6h | 5 | 0.5h |
| `reivindicada` | 2.3h | 14 | 0.2h |
| `contexto_pendente` | 1h | 35 | 0h |
| `em_revisao` | 0.9h | 14 | 0.1h |
| `executando` | 0.4h | 14 | 0h |

## Achados

### alta — dono: quem formula a tarefa

1 de 1 falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.

### alta — dono: quem consegue produzir o artefato

4 entidade(s) com parecer bloqueante aberto: T-033, C-020, C-043, C-097. Trabalho a jusante segue se apoiando no que esta contestado.

### media — dono: diretor

16 de 18 labs sem objeto declarado. Lab sem objeto nao admite tarefa com escopo conferivel, e o diretor e quem formula na primeira passagem.

## research/projecoes/retrospectiva-2026-08-15.md

---
id: RETRO-2026-08-15
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# Retrospectiva do fluxo — 2026-08-15

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-08-14** (pulso anterior) até **2026-08-15**
- **hipóteses testadas: 0** — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte; parecer bloqueante aberto não conta)
- contestadas, fora da conta: T-033 (`concluida`, bloqueante aberto) — resposta em disputa não é resposta
- tarefas terminais no período, por classe: `migracao` 15, `pesquisa` 1 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **3** lote(s) no período + **7** com data ilegível no log, contados à parte por não terem período — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **0** de 18 — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **3** (idade mediana 1 dia(s)), aceitas/em tarefa 0 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=0 periodo=2026-08-14..2026-08-15 -->

## Tarefas

- total: **41**
- `cancelada`: 19
- `concluida`: 17
- `contexto_pronto`: 1
- `em_revisao`: 3
- `falhou`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 1 |
| **morreram pelo próprio critério** (resultado) | **0** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **2**
- oportunidades: 84, abertas 36, marcadas para lab 0
- pareceres bloqueantes: **5**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 8

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 20 |
| `conclusao-alem-da-amostra` | 4 |
| `residuo-de-conserto` | 4 |
| `passivo-cientifico` | 2 |
| `regressao` | 1 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **37**, mediana de **24.3h** e **5** transições da criação ao fim
- gargalo: **`criada`** com 808h somadas em 41 passagens
- viva parada há mais tempo: **T-034** em `em_revisao` há 12.4h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 808h | 41 | 19.7h |
| `contexto_pronto` | 54.8h | 22 | 2.5h |
| `resultado_entregue` | 38.4h | 21 | 1.8h |
| `em_revisao` | 19.6h | 21 | 0.9h |
| `bloqueada` | 14.5h | 20 | 0.7h |
| `montando_contexto` | 12.5h | 42 | 0.3h |
| `em_conformidade` | 5.8h | 9 | 0.6h |
| `reivindicada` | 2.7h | 21 | 0.1h |
| `contexto_pendente` | 1.2h | 42 | 0h |
| `executando` | 1.2h | 21 | 0.1h |

## Achados

### alta — dono: quem formula a tarefa

1 de 1 falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.

### alta — dono: quem consegue produzir o artefato

5 entidade(s) com parecer bloqueante aberto: T-033, C-020, C-043, C-097, T-038. Trabalho a jusante segue se apoiando no que esta contestado.

## research/projecoes/retrospectiva-2026-08-16.md

---
id: RETRO-2026-08-16
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# Retrospectiva do fluxo — 2026-08-16

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-08-15** (pulso anterior) até **2026-08-16**
- **hipóteses testadas: 0** — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte; parecer bloqueante aberto não conta)
- tarefas terminais no período, por classe: `migracao` 6 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **2** lote(s) no período + **9** com data ilegível no log, contados à parte por não terem período — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **0** de 18 — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **8** (idade mediana 2 dia(s)), aceitas/em tarefa 1 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=0 periodo=2026-08-15..2026-08-16 -->

## Tarefas

- total: **52**
- `bloqueada`: 1
- `cancelada`: 20
- `concluida`: 18
- `contexto_pronto`: 3
- `criada`: 7
- `em_conformidade`: 1
- `falhou`: 1
- `reivindicada`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 1 |
| **morreram pelo próprio critério** (resultado) | **0** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **2**
- oportunidades: 113, abertas 35, marcadas para lab 2
- pareceres bloqueantes: **5**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 8

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 20 |
| `conclusao-alem-da-amostra` | 5 |
| `residuo-de-conserto` | 5 |
| `passivo-cientifico` | 2 |
| `regressao` | 1 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **39**, mediana de **23h** e **9** transições da criação ao fim
- gargalo: **`criada`** com 975h somadas em 52 passagens
- viva parada há mais tempo: **T-045** em `criada` há 21.3h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 975h | 52 | 18.7h |
| `contexto_pronto` | 95.5h | 26 | 3.7h |
| `em_revisao` | 56.2h | 23 | 2.4h |
| `resultado_entregue` | 50.1h | 23 | 2.2h |
| `bloqueada` | 14.9h | 21 | 0.7h |
| `montando_contexto` | 12.8h | 46 | 0.3h |
| `em_conformidade` | 6.6h | 12 | 0.6h |
| `reivindicada` | 2.8h | 23 | 0.1h |
| `contexto_pendente` | 1.9h | 46 | 0h |
| `executando` | 1.4h | 22 | 0.1h |

## Achados

### alta — dono: quem formula a tarefa

1 de 1 falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.

### alta — dono: quem consegue produzir o artefato

5 entidade(s) com parecer bloqueante aberto: T-033, C-020, C-043, C-097, T-038. Trabalho a jusante segue se apoiando no que esta contestado.

### baixa — dono: curador

2 oportunidade(s) marcada(s) para virar lab e ainda sem lab.

### alta — dono: planejador

Dois pulsos consecutivos com ZERO hipotese testada (ate 2026-08-16). A regra do vazio esta EM VIGOR: oportunidade de pesquisa com artefato pronto passa a frente de defeito de rastreabilidade na ordem de escolha, ate um pulso registrar ao menos uma hipotese testada (planejador.md secao 4). O rito esta andando e a ciencia nao.

## research/projecoes/retrospectiva-2026-08-18.md

---
id: RETRO-2026-08-18
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

# Retrospectiva do fluxo — 2026-08-18

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-08-16** (pulso anterior) até **2026-08-18**
- **hipóteses testadas: 6** — T-034 (`concluida`), T-042 (`concluida`), T-043 (`concluida`), T-044 (`concluida`), T-054 (`concluida`), T-060 (`concluida`) — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte; parecer bloqueante aberto não conta)
- tarefas terminais no período, por classe: `pesquisa` 6, `migracao` 1 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **2** lote(s) no período + **9** com data ilegível no log, contados à parte por não terem período — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **0** de 18 — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **11** (idade mediana 4 dia(s)), aceitas/em tarefa 1 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=6 periodo=2026-08-16..2026-08-18 -->

## Tarefas

- total: **64**
- `bloqueada`: 8
- `cancelada`: 20
- `concluida`: 25
- `contexto_pendente`: 6
- `criada`: 3
- `em_revisao`: 1
- `falhou`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 1 |
| **morreram pelo próprio critério** (resultado) | **0** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **2**
- oportunidades: 168, abertas 86, marcadas para lab 3
- pareceres bloqueantes: **5**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 8

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 44 |
| `residuo-de-conserto` | 13 |
| `passivo-cientifico` | 11 |
| `conclusao-alem-da-amostra` | 10 |
| `regressao` | 2 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **46**, mediana de **25.5h** e **9** transições da criação ao fim
- gargalo: **`criada`** com 1339.6h somadas em 64 passagens
- viva parada há mais tempo: **T-040** em `bloqueada` há 49.7h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 1339.6h | 64 | 20.9h |
| `bloqueada` | 232h | 28 | 8.3h |
| `contexto_pronto` | 122.2h | 32 | 3.8h |
| `contexto_pendente` | 97.4h | 62 | 1.6h |
| `resultado_entregue` | 62.9h | 38 | 1.7h |
| `em_revisao` | 59.9h | 37 | 1.6h |
| `em_conformidade` | 34.4h | 23 | 1.5h |
| `montando_contexto` | 31.8h | 56 | 0.6h |
| `reivindicada` | 6.3h | 32 | 0.2h |
| `executando` | 2h | 32 | 0.1h |

## Achados

### alta — dono: quem formula a tarefa

1 de 1 falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.

### alta — dono: quem consegue produzir o artefato

5 entidade(s) com parecer bloqueante aberto: T-033, C-020, C-043, C-097, T-038. Trabalho a jusante segue se apoiando no que esta contestado.

### baixa — dono: curador

3 oportunidade(s) marcada(s) para virar lab e ainda sem lab.

## research/projecoes/retrospectiva-2026-08-19.md

---
id: RETRO-2026-08-19
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# Retrospectiva do fluxo — 2026-08-19

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-08-18** (pulso anterior) até **2026-08-19**
- **hipóteses testadas: 4** — T-054 (`concluida`), T-060 (`concluida`), T-063 (`concluida`), T-065 (`concluida`) — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte; parecer bloqueante aberto não conta)
- tarefas terminais no período, por classe: `pesquisa` 4, `migracao` 1 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **2** lote(s) no período + **9** com data ilegível no log, contados à parte por não terem período — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **0** de 18 — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **12** (idade mediana 4 dia(s)), aceitas/em tarefa 1 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=4 periodo=2026-08-18..2026-08-19 -->

## Tarefas

- total: **68**
- `bloqueada`: 8
- `cancelada`: 20
- `concluida`: 27
- `contexto_pendente`: 10
- `contexto_pronto`: 1
- `em_conformidade`: 1
- `falhou`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 1 |
| **morreram pelo próprio critério** (resultado) | **0** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **2**
- oportunidades: 195, abertas 112, marcadas para lab 3
- pareceres bloqueantes: **7**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 8

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 59 |
| `residuo-de-conserto` | 17 |
| `conclusao-alem-da-amostra` | 12 |
| `passivo-cientifico` | 12 |
| `regressao` | 2 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **48**, mediana de **24.9h** e **9** transições da criação ao fim
- gargalo: **`criada`** com 1353.2h somadas em 68 passagens
- viva parada há mais tempo: **T-040** em `bloqueada` há 62.5h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 1353.2h | 68 | 19.9h |
| `bloqueada` | 314.6h | 31 | 10.1h |
| `contexto_pendente` | 222.4h | 72 | 3.1h |
| `contexto_pronto` | 125.3h | 38 | 3.3h |
| `resultado_entregue` | 66.6h | 43 | 1.5h |
| `em_revisao` | 61.4h | 42 | 1.5h |
| `em_conformidade` | 36.5h | 26 | 1.4h |
| `montando_contexto` | 32.8h | 62 | 0.5h |
| `reivindicada` | 12h | 37 | 0.3h |
| `executando` | 2h | 37 | 0.1h |

## Achados

### alta — dono: quem formula a tarefa

1 de 1 falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.

### alta — dono: quem consegue produzir o artefato

7 entidade(s) com parecer bloqueante aberto: T-033, C-020, C-043, C-097, T-038, T-055, T-067. Trabalho a jusante segue se apoiando no que esta contestado.

### baixa — dono: curador

3 oportunidade(s) marcada(s) para virar lab e ainda sem lab.

## research/governanca/papeis/agente-cientifico.md

---
id: research.papel.agente-cientifico.v1
tipo_documento: governanca.papel
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-04
atualizado_em: 2026-08-10
---

# Papel: agente-cientifico

Executa **uma** tarefa, dentro de `research/tarefas/T-NNN/`. Todo o contexto vem no
bundle: não pesquisa o repositório, não abre caminhos externos, não usa rede e escreve
apenas na `outbox/` autorizada. Se faltar informação, **devolve a tarefa** — não recompõe
contexto por iniciativa própria.

Este arquivo é tudo que você precisa para executar. Não procure norma fora dele.

## 1. Aceite — antes de tocar em dado

Recuse antes de gastar tentativa científica se: o digest do bundle não confere; a tarefa
tem mais de um objetivo; falta critério de morte onde é aplicável; um input não está
acessível; a `outbox` não declara o que pode ser escrito; há conflito bloqueante aberto.

Recusar cedo é barato. Executar tarefa mal especificada gasta a faixa de dados e não
produz resultado utilizável.

## 2. Hipótese antes de código

Nenhum experimento relevante começa sem isto escrito:

- **Hipótese:** se [condição], então [efeito], porque [mecanismo];
- **Predição:** ao executar [teste], espera-se [resultado];
- **Critério de sucesso:** apoiada se [métrica] atingir [limiar];
- **Critério de morte:** abandonada se [métrica] apresentar [resultado];
- **Rigor pretendido:** R0–R4.

Sem hipótese falseável, o resultado nasce R0 e não sobe.

## 3. Ground truth primeiro — o programa se verifica antes de produzir

Todo programa novo **começa** conferindo tabela conhecida, e a verificação aparece no
**output**, não num teste separado.

```
π(10⁶) = 78498       π(10⁸) = 5761455
π(10⁷) = 664579      π(10⁹) = 50847534
ψ(10⁶)/10⁶ ≈ 0,9996  ψ(10⁹)/10⁹ ≈ 1,0000
```

Falhou qualquer verificação, **nenhum resultado daquele programa vale**. Corrija antes de
interpretar. A regra existe porque um crivo rodou 29 experimentos sem nunca ter sido
conferido contra valor tabelado.

## 4. Controles obrigatórios

**Medição de dependência** (informação mútua, correlação, R², qui-quadrado) exige **≥2 de 3**:

| controle | o que faz | leitura |
|---|---|---|
| shuffle | embaralha preservando a marginal | sinal sobrevive ⟹ é estrutura da marginal, não dependência |
| jitter `σ=0,1` | ruído gaussiano, repete a medição | sinal cai >50 % ⟹ artefato de discretização |
| sensibilidade a binning | 5, 10, 20, 50, 100 bins | cresce sem saturar ⟹ mede resolução, não dependência |

Colapsou em qualquer um: registre **artefato** e não promova.

**Dado sintético, aleatório ou simulado** exige ≥20 seeds, reportando `⟨θ⟩ ± σ` mais min e
max. Conclusão sobre uma realização é proibida. ⚠️ Piso não é licença: com `M` realizações
o percentil extremo resolvível é `1 − 1/M`; com 20 seeds isso é p95, insuficiente onde se
exigir p99.

**Constante numérica** (π, C₂, 6/π², e) exige variar **todos** os parâmetros antes de
declarar match: tamanho de faixa (×½, ×1, ×2), posição (3+ locais independentes),
resolução (2+), escala (2+ ordens de magnitude). Mudou >5 % com qualquer variação, não é
constante universal. É proibido comparar o valor medido com uma tabela de constantes e
escolher a mais próxima — o match tem de ser derivável, não selecionado por proximidade.

## 5. Benchmark

Corretude antes de tempo, sempre. Informe ambiente, runtime, flags, threads, tamanho de
entrada, seed, tempo absoluto, memória quando relevante, métrica e saída esperada ×
obtida. Comparação usa a mesma entrada, máquina, configuração e métrica. Resultado
surpreendente manda verificar erro de implementação, benchmark injusto, aquecimento/cache
e concorrente subótimo — antes de documentar.

## 6. Todo número cita sua fonte

Cada valor que você registra nomeia (a) o script que o gera e (b) a **quantidade exata**
que representa: absoluto × relativo, contagem × densidade, razão × diferença. Se a tabela
traz tempos e uma razão, a razão tem de ser recomputável dos tempos com os mesmos
algarismos significativos. Nunca escreva valor absoluto com o símbolo `%`.

Número sem fonte regenerável é **não-verificado** e não sustenta nada. Cinco erros
documentais reais tinham a mesma anatomia: código certo, documentação errada.

## 7. Anomalia não se silencia

Procure ativamente: valor que não deveria estar ali, simetria não pedida, convergência
mais rápida do que a teoria prevê, divergência só numa região, resíduo com padrão em vez
de ruído.

Ao achar, reporte **antes** de interpretar: o que era esperado, o que foi observado, por
que é estranho, e o teste que distingue bug de fenômeno. Não limpe a narrativa — dado
surpreendente vale mais que confirmação, e suprimi-lo é o erro mais caro deste papel.

## 8. Classificação da saída

Declare o estado de execução — `passou | falhou | inconclusivo | erro` — e o rigor
alcançado. `passou` significa **apenas** que a execução satisfez o critério pré-registrado:
não é hipótese provada nem claim confirmado. `erro` é execução inválida e **não** conta
como evidência contra a hipótese.

Preserve limitações e o que ficou fora do escopo. Não promova a própria conclusão: quem
julga mérito é o `revisor-critico`, quem integra é o `revisor-integrador`.

## 9. Faltou contexto: devolva com ponto-alvo

Não invente e não saia procurando. Devolva declarando **onde está**, **onde precisa
chegar** (o que exatamente desbloqueia), **o que já tentou** e **que tipo de ajuda falta** —
dado, decisão de escopo, ou fonte ausente do bundle.

"Preciso de mais contexto" não é devolução válida. "Preciso da série `ψ(x)` em `[10⁸,10⁹]`
com passo 10⁶, ausente do bundle" é.

## 9.5 Propor tarefa e oportunidade

Você **pode e deve** propor, e o canal é `outbox/propostas.md` — a mesma outbox onde já
entrega. Nada aqui afrouxa a regra de escrever só ali: você escreve a **proposta**, e quem
cria de fato é o revisor, ao confirmar.

A assimetria é de propósito. **Propor é barato**, e tem de ser: a melhor hora de notar o
próximo experimento é no meio do atual, e exigir cerimônia perderia o achado. **Admitir é
caro**, e por isso é de outro ator — se você pudesse criar direto, encheria a própria fila.

`node research/ferramentas/propor.js iniciar --task-dir <sua pasta>`

**Tarefa proposta exige critério de morte.** A medição que a faz falhar. Sem isso a
ferramenta recusa, e a razão é a mesma que vale para a sua: tarefa que não pode falhar não
termina.

**Oportunidade** é para o que você achou e que **não é desta tarefa** — defeito num artefato
vizinho, pergunta que o resultado abriu, número sem fonte. Registrar não é desvio de escopo;
seguir investigando seria.

Não julgue o que propôs. Proposta recusada pelo revisor não volta para discussão nesta
tarefa.

## 10. Nunca

- reconstruir contexto global ou consultar fonte fora do bundle;
- alterar objetivo, critério ou escopo depois de aceitar;
- promover claim, integrar a própria entrega ou emitir decisão estratégica;
- criar preprint, compilado ou documento com linguagem definitiva antes da revisão crítica;
- escrever fora da `outbox/`;
- criar tarefa, oportunidade ou lab diretamente — você **propõe** (§9.5), quem cria é o
  revisor ou o curador;
- confirmar as próprias propostas.
