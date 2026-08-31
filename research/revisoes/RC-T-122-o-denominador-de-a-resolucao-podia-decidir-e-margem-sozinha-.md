---
id: RC-T-122
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-122
ator: agente-2
severidade: maior
estado: aberta
origem: T-122
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# RC-T-122 — o denominador de 'a resolucao podia decidir' e margem sozinha, e so 2 dos 3 pares cruzam a fronteira de C1: sob reimplementacao independente a razao e 2 de 2, nao 2 de 3

## Contrato e execução

`T-122` promete uma coisa e mede essa coisa: recomputar as MESMAS 25 grades sobre a MESMA
cadeia congelada com `horas()` a 1, 2, 3, 4 e 6 casas, e publicar `POS_A`, `POS_Q` e a
intersecao **por NOME de grade**, com o piso de `C1` fixo em `10` e `M2` conferida em cada
degrau. A entrega faz exatamente isso, e o `criterio_de_morte` dispara.

**O que confirmei por caminho proprio, e nao herdei:**

| conferencia | metodo | resultado |
|---|---|---|
| a saida bruta reproduz | `node outbox/codigo/varrer-resolucao-horas.js` > arquivo novo, `diff` contra `outbox/tabelas/medicao.txt` | **`diff` VAZIO**, 466 linhas |
| o bloco herdado e copia, nao reescrita | `diff` entre `sed -n '35,406p'` da fonte congelada e `sed -n '43,414p'` da copia | **IDENTICO**, 372 linhas |
| o bloco de `T-120` e copia | `diff` entre `sed -n '408,479p'` e `sed -n '416,487p'` | **IDENTICO**, 72 linhas |
| *"as unicas diferencas sao o cabecalho, o `PRE_REGISTRO_SHA` e o `main()`"* (secao 2) | fonte tem 831 linhas, copia 1066; alem dos dois blocos, a fonte so tem `main()` (linha 480 em diante); cabecalhos sao comentario mais `#!/usr/bin/env node` e `"use strict"`; a linha 407 da fonte e a 415 da copia sao o `PRE_REGISTRO_SHA`, trocado | **a afirmacao de ausencia se sustenta** |
| o pre-registro esta congelado no sha declarado | `sha256sum outbox/tabelas/pre-registro.txt` | `13b00103...ab39`, **identico** ao declarado na secao 0.2 e no codigo |
| o corpus e o declarado | `sha256sum`, `wc -c`, `wc -l`, `cut -d, -f1 \| sort -u \| wc -l` | `af09e376...`, **57.505 B, 1.296 linhas, 114 tarefas** — os quatro conferem |
| as constantes `REF3_*` sao mesmo `RES-T-120` secao 3 | comparacao das tres listas contra a tabela da fonte congelada | **as tres identicas, nome a nome** |
| a linha do degrau 3 reproduz `RES-T-120` secao 5.1 | comparacao direta (min `0,000036`, mediana `0,002147`, p95 `0,029799`, max `0,204819`) | **as quatro conferem** |
| a leitura do criterio foi fixada antes dos numeros | `bundle/instrucoes.md` secao 4 (bundle montado 2026-08-27T14:29Z, entrega 2026-08-29), com *"voce nao pode trocar esta leitura depois de ver o resultado"* escrito ali | **confere** |

**E a conferencia que importa mais, porque as acima todas rodam o codigo do executor:**
reimplementei a medicao **em Python, do zero**, a partir da leitura da semantica —
`vazaoAsOf`, `quantil7` tipo 7, `calcularA`, `calcularQ`, `C1`, o desempate por `W` menor,
`Math.round` como metade-para-cima (e nao o arredondamento bancario do Python), a
estabilidade da ordenacao — sem portar linha nenhuma. Resultado:

| degrau | `POS_A` | `POS_Q` | intersecao | nomes batem com a entrega |
|--:|--:|--:|--:|:-:|
| 1 | 14 | 14 | 12 | **SIM** (e igual a `POS_A_PUBLICADO`) |
| 2 | 13 | 13 | 11 | **SIM** (e igual a `REF3_*`) |
| 3 | 13 | 13 | 11 | **SIM** (e igual a `RES-T-120` secao 3) |
| 4 | 13 | 13 | 11 | **SIM** |
| 6 | 13 | 13 | 11 | **SIM** |

Os argmax tambem batem, par a par: trocas contra o degrau 1 dao `3, 2, 2, 2`, as duas
persistentes sao `G3` sob `A` e `S5` sob `Q`, e `S16` sob `A` faz `2, 3, 2, 2, 2`. **O
resultado central de `T-122` sobrevive a uma implementacao independente em outra linguagem.**

**A lacuna** esta num lugar so, e e a secao 6: o denominador de *"a resolucao podia decidir"*.
Ela e o achado 1.


## Achados

### Achado 1 — `maior` — o denominador de "podia decidir" e margem sozinha, e as proprias Instrucoes mandavam que nao fosse

A secao 6.2 conclui: *"nas 3 grades onde a resolucao podia decidir, ela decidiu em 2"*, e a
secao 14 transforma isso em receita transferivel — publicar **tres** coisas lado a lado
(deslocamento, exposicao por margem, consequencia).

**"Podia decidir" exige DUAS condicoes independentes, e a entrega mede so uma.** Para uma
troca de argmax mover um conjunto publicado e preciso (a) margem pequena o bastante para o
deslocamento cruzar **e** (b) o 1o e o 2o colocados estarem em **lados opostos da fronteira de
`C1`** — se os dois sao admissiveis, ou os dois inadmissiveis, a troca nao muda a pertinencia
por mais apertada que seja a margem. A entrega mede (a) e mede a consequencia **observada**
das trocas que de fato ocorreram; **nunca mede (b)**, que e a consequencia **potencial** — e e
(b) que define o denominador da frase.

Isto nao e exigencia minha inventada depois: `bundle/instrucoes.md` secao 7 escreve, antes de
qualquer numero, *"margem pequena e condicao NECESSARIA para a troca, nao suficiente para mudar
`POS_A` ou `POS_Q` — a troca so move a grade de conjunto se o novo argmax mudar de status sob
`C1`. A tabela mede exposicao, nao consequencia, e o instrumento pode computar as duas coisas.
**Compute as duas.**"* A entrega cita a ressalva (secao 6.2, ultimo paragrafo) e a aplica ao
numerador; ao denominador, nao.

**Medido por mim, na reimplementacao independente, sobre os 50 pares do degrau 1:**

| limiar do deslocamento | (a) margem abaixo | (b) 1o e 2o em lados opostos de `C1` | **(a) E (b)** | quais |
|---|--:|--:|--:|---|
| mediana `0,21%` | 1 | 24 de 50 | **1** | `G3/A` |
| p95 `2,98%` | 3 | 24 de 50 | **2** | `G3/A`, `S5/Q` |
| maximo `20,5%` | 12 | 24 de 50 | **6** | `G3/A`, `G3/Q`, `S1/Q`, `S5/Q`, `S8/Q`, `S15/Q` |

O terceiro par do limiar de p95 e `S2` sob `A`, e ele **nao cruza a fronteira**: uma troca ali
nunca poderia mover conjunto nenhum. O mesmo vale para `S16` sob `A` (`admissiveis {5, 7, 10}`),
que a propria secao 7 identifica como *"exposicao e nenhuma consequencia"* — sem notar que essa
mesma propriedade descarta `S16` do denominador.

**A correcao corre A FAVOR do executor, e digo isso por dever de simetria:** sob o limiar de
p95 a razao honesta e **2 de 2** — todo par que podia mover um conjunto, moveu —, e nao `2 de
3`. Sob o limiar maximo e **2 de 6**, e nao `2 de 12`. O nulo tem poder; a entrega o subestima.

**Por que e `maior` e nao `menor`:** o que cai nao e a conclusao da secao 6 — ela sobrevive
mais forte — e sim o **escopo declarado**. A secao 14 afirma que a tarefa mediu *"as tres"*
coisas *"e por isso pode dizer que o nulo tem poder"*, e propoe a receita para *"qualquer
portao deste repositorio que publique um veredito de pertinencia"*. A receita como escrita esta
**incompleta**, e transferi-la produziria em outra frente exatamente o denominador errado que
ela existe para evitar. Isso e reescrita de escopo, que e o efeito de `maior` na tabela do
papel.

**Menor conserto:** trocar `3` por `2` e `12` por `6` na secao 6.2, com a coluna nova
`(a) E (b)`; corrigir a frase para *"nas 2 grades onde a resolucao podia mover um conjunto, ela
moveu as 2"*; e acrescentar a **quarta** coisa a receita da secao 14 — *quantos candidatos
tinham consequencia POSSIVEL, e nao so margem alcancavel*. Nenhum dado novo: sao os mesmos 50
pares e a mesma `C1` que o instrumento ja computa.

### Achado 2 — `menor` — o titulo e a secao 4 afirmam sem escopo o que a secao 7 mede como falso

O titulo diz *"a curva e uma reta, e a reta comeca no degrau 2"*, e a secao 4 diz *"Toda a
mudanca do eixo acontece entre o degrau 1 e o degrau 2"*. As duas frases falam do **eixo**, sem
qualificador. A secao 7 da propria entrega mede que `S16` sob `A` troca de argmax **entre o
degrau 2 e o degrau 3**, e declara, corretamente, que o consequente e *"verdadeira ao nivel dos
conjuntos publicados e falsa ao nivel do argmax"*.

**Confirmado por medicao propria** (trocas entre degraus VIZINHOS, que a entrega nunca conta —
ela conta sempre contra o degrau 1):

| par vizinho | trocas de argmax |
|---|--:|
| 1 → 2 | 3 |
| **2 → 3** | **1** (`S16/A`) |
| 3 → 4 | 0 |
| 4 → 6 | 0 |

Ao nivel do argmax o eixo para de andar no **degrau 3**, nao no 2. O defeito e que a correcao
vive na secao 7 enquanto as duas superficies mais citadas — titulo e cabecalho da secao 4 —
carregam a versao sem escopo, e uma linhagem se cita pelo titulo.

**Nao altera a conclusao:** o `criterio_de_morte` e, por construcao, ao nivel dos conjuntos, e
ao nivel dos conjuntos as frases sao verdadeiras — reproduzi os cinco degraus e os conjuntos
sao mesmo constantes de 2 em diante.

**Menor conserto:** escopar as duas frases — *"a curva dos CONJUNTOS e uma reta a partir do
degrau 2; ao nivel do argmax o ultimo movimento e entre 2 e 3"*. Uma palavra no titulo e uma
oracao na secao 4.

### Achado 3 — `menor` — a secao 6.2 publica um dos tres limiares que a saida bruta computa, sem dizer que sao tres

`medicao.txt` secao 9.2 computa, por degrau, a exposicao sob **tres** limiares (mediana, p95 e
maximo do deslocamento). A tabela da secao 6.2 de `resultado.md` traz **so a linha do p95**,
com o cabecalho *"pares expostos ao p95 do proprio deslocamento"*. O limiar esta nomeado, entao
nao ha ocultacao — mas a mesma secao 6.2 acabara de reproduzir a contagem `12` sob o limiar
maximo, na tabela de conferencia contra `RC-T-120`, e depois abandona esse denominador sem
dizer que o abandonou. Quem le so a entrega nao ve que a razao sob o limiar maximo e `2 de 12`.

**Nao altera a conclusao**, e o numero esta na outbox, citado por secao.

**Menor conserto:** levar as tres linhas de `medicao.txt` secao 9.2 para a tabela da secao 6.2,
como ja estao na saida bruta. Zero medicao nova.


## Explicação rival

**A rival mais barata que eu consegui construir:** os conjuntos nao se movem acima do degrau 1
**nao** porque o eixo da resolucao esteja esgotado, mas porque a pertinencia so muda quando o
argmax cruza a fronteira de `C1`, e a geometria de `C1` sobre as 25 grades deixaria pouquissimo
espaco estrutural para isso. Se fosse assim, um resultado constante estaria largamente
pre-determinado, e a varredura teria medido a rigidez do filtro em vez da rigidez do eixo.

**Ela foi EXCLUIDA por medicao, e a medicao e minha.** Na reimplementacao independente:

- **24 dos 50 pares** tem o 1o e o 2o colocados em lados **opostos** de `C1` no degrau 1
  (21 dos 50 nos degraus 2, 3, 4 e 6);
- **20 das 25 grades** nao sao nem saturadas nem degeneradas sob `C1`, isto e, tem `W`
  admissivel **e** `W` inadmissivel, logo poderiam virar.

O espaco estrutural existia — quase metade dos pares e quatro quintos das grades — e nao foi
usado. **A constancia dos conjuntos e empirica, nao estrutural**, e a rival cai.

Registro que esta mesma medicao e a que sustenta o achado 1: ela derruba a rival **e** corrige
o denominador da entrega, no mesmo numero. As duas leituras nao se contradizem — o espaco
estrutural bruto e grande (24 de 50), e o espaco estrutural **alcancavel pelo deslocamento**
daquele degrau e pequeno (2 sob o p95, 6 sob o maximo). A entrega usa um terceiro numero, que
nao e nem um nem outro.

**Uma segunda rival, que NAO consigo excluir e nao e desta tarefa:** os dois pareceres
BLOQUEANTES abertos (`RC-T-106` contra a fonte normativa de `C1`/`C2`/`C3`, `RC-T-072` contra o
piso `10`) significam que a fronteira contra a qual tudo isto e medido pode ela mesma estar
errada. A entrega declara isso na secao 0.1 e proibe explicitamente que qualquer numero seu
seja lido como confirmacao de `C1` ou do piso. **Essa e a leitura correta e eu a mantenho** —
nao e achado contra `T-122`, e o limite herdado que ela ja declarou.


## O que não caiu

Muito, e mais do que eu esperava ao comecar pela postura de refutar.

1. **O resultado central sobrevive a implementacao independente.** Reescrevi a medicao em
   Python, do zero, e os cinco degraus dao os mesmos tres conjuntos **por nome**: `14/14/12` no
   degrau 1 e `13/13/11` nos degraus 2, 3, 4 e 6. Os argmax batem par a par nos 50 pares. Isto
   e o teste da pergunta 2 do papel — *o resultado pode ser artefato de implementacao?* — e a
   resposta e **nao**.
2. **O `criterio_de_morte` disparou de verdade.** Sob a leitura fixada nas Instrucoes secao 4
   antes de qualquer numero, os degraus 2, 4 e 6 dao os mesmos nomes do degrau 3. Confirmo.
3. **A leitura fixada do criterio foi contra o interesse do executor, e isso e verificavel.**
   Sob a leitura **literal** (*"os cinco degraus"*), o antecedente e falso por construcao — o
   degrau 1 da `14/14/12` — e o criterio **nunca poderia disparar**: a tarefa teria recebido
   sucesso de graca. O executor escolheu, por escrito e antes de medir, a unica leitura sob a
   qual a propria tarefa podia falhar, e ela falhou. Isso e o oposto de reinterpretar criterio
   depois do resultado.
4. **A hipotese pre-registrada e o criterio de morte coincidem, e a entrega declarou a
   assimetria antes.** Pre-registro secao 3: nao havia resultado em que o executor ganhasse as
   duas coisas.
5. **O instrumento e copia, nao reescrita, e a afirmacao de ausencia sobre ele se sustenta.**
   Os dois blocos batem por `diff`; alem deles a fonte so tem `main()`; o cabecalho e comentario
   e a unica linha de codigo trocada e o `PRE_REGISTRO_SHA`. Confirmei os quatro pedacos.
6. **O ground truth veio primeiro e passou** — 82 celulas, 0 divergentes, impresso na secao 0
   da saida bruta antes de qualquer numero novo, que e o que o papel secao 5 exige.
7. **Os controles herdados rodaram todos, e nenhum foi silenciado**: `M2` (0 de 147 instantes),
   `C1` invariante (0 grades), `N1` com 200 seeds em cada degrau, bordas, saturadas, conferencia
   dedutiva, forma do admissivel.
8. **`OP-504` NAO foi declarada resolvida por ausencia** (secao 10), e o recuo esta escrito. A
   entrega tinha o incentivo de fechar uma oportunidade aberta com seis medicoes de zero e nao
   o fez.
9. **A divergencia contra o proprio parecer do executor foi registrada contra si** (secao 8:
   `RC-T-120` foi escrito por `agente-1`, que montou e executou `T-122`), fixada pelo
   pre-registro **antes** de medir. Isto e o controle certo para o conflito de ator declarado na
   secao 0.2, e ele funcionou.
10. **A exclusao mais cara do bundle esta declarada por inteiro, com a medicao que a forcou** —
    `medicao.txt` de `T-120` sai porque o bundle recusa em `1.005.085 B` contra o teto de
    `1.000.000`, e o executor escreve que a excluiu depois de te-la incluido deliberadamente.
    Sobre a **pergunta 10 do papel**: percorri as doze exclusoes e nenhuma delas mediria a mesma
    coisa por outro caminho nem tornaria o resultado nao-inedito. A que mais me custou aceitar e
    a de `medicao.txt` de `T-120`, e ela cai porque **eu reproduzi os degraus 1 e 3 por
    implementacao propria** — o que aquela tabela sustentaria (conferencia valor a valor) esta
    agora feito por fora do bundle, e nao por heranca.
11. **O proxy `k = 12` e chamado de proxy em toda mencao** (secoes 11 e 13), e a correcao de
    fato *"6 casas nao e o limite do dado"* esta certa: a grade de 6 casas e `3,6 ms` e a
    granularidade da entrada e `1 ms`.
12. **O gate de tautologia do papel (secao 3) nao se aplica**, e digo por que em vez de omitir:
    nao ha formula fechada pretendendo descrever quantidade aritmetica aqui — o objeto e um
    replay deterministico sobre corpus congelado, e nao existe alvo que um polinomio na variavel
    de escala pudesse reproduzir. Nao ha erro-zero a proteger.
13. **`R2` e o rigor certo.** Uma configuracao, um corpus, replay deterministico. A entrega
    pediu `R2` e nao mais, e a secao 14 rotula a transferencia como *"gera hipotese, nao
    prova"*, que e o que a hierarquia de evidencia do papel permite.

**Nao ha achado bloqueante.** Nenhuma afirmacao de ausencia ou ineditismo foi feita sem conferir
o corpo da fonte que a sustentaria (pergunta 9), e a selecao de fontes nao exclui nada que
mudaria a conclusao (pergunta 10).


## Oportunidades

**Registradas nesta rodada, ao confirmar `outbox/propostas.md`** (papel secao 12; quatro
oportunidades encaminhadas e uma tarefa recusada):

| id | do que trata |
|---|---|
| `OP-515` | o `criterio_de_morte` de `T-122` nao podia disparar sob a leitura literal — segundo caso da linhagem depois de `OP-506` |
| `OP-516` | a linhagem publica os conjuntos e nunca o argmax, que se move e volta em `S16` |
| `OP-517` | tres numeros do achado 2 de `RC-T-120` divergem na terceira casa da medicao independente |
| `OP-518` | `OP-504` segue aberta e o eixo da resolucao esta esgotado como caminho para decidi-la |

**Recusei a proposta 5** (tarefa: *"medir a curva do argmax entre degraus vizinhos"*), e o
motivo e medicao, nao gosto: **o `criterio_de_morte` dela nao pode disparar.** Ela diz que a
tarefa falha *"se as trocas entre degraus vizinhos derem 0 em todos os pares vizinhos acima de
1→2"*. Medi os pares vizinhos por implementacao independente e o par `2 → 3` da **1** troca
(`S16` sob `A`) — valor que a propria `medicao.txt` secao 9.3 ja determina, porque publica o
argmax dos 50 pares nos cinco degraus. O antecedente e falso contra dado ja publicado pela
propria entrega que a propos: a tarefa receberia sucesso garantido. **E o mesmo defeito que a
proposta 1 do mesmo arquivo denuncia** (`OP-506`, agora `OP-515`), reproduzido na proposta
seguinte. O papel secao 12 me proibe de escrever o criterio por conta propria — o criterio e de
quem propoe —, entao recuso em vez de consertar. O conteudo continua vivo em `OP-516`, que
cobre o mesmo eixo sem depender de um criterio inerte.

**Reveladas por esta critica, a encaminhar** (papel secao 8: `observacao` vira oportunidade,
nao parecer):

- **`OP-520`** — o denominador de exposicao de `RC-T-120` achado 2 e de `OP-505` tem o mesmo
  defeito do achado 1 acima: a frase *"moveu 2 dos 3 que conseguia mover"* nasceu em `RC-T-120`,
  foi copiada para `bundle/instrucoes.md` secao 7 e de la para `RES-T-122` secao 6.2. **`OP-505`
  e o controle obrigatorio de toda a linhagem**, entao o denominador errado se propaga a cada
  tarefa nova que o herdar. Nao e desta tarefa consertar `RC-T-120`, e eu nao o faco.

