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
