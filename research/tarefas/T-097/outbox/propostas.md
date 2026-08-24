---
id: PROP-T-097
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-21
atualizado_em: 2026-08-24
decidido_por: saneamento-a
decididas: 2
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

**Nota de rota, para nao repetir `OP-291`.** As propostas de oportunidade abaixo trazem o campo
`classe` explicito. `propor.js confirmar` manda encaminhar por `oportunidades.js criar`, e
`oportunidades.js` recusa `--tipo defeito` sem `--classe`; sem o campo aqui, a classe acabaria
escolhida por quem admite e nao por quem mediu. **Nao registro `OP-291` de novo** — ela ja esta
aberta; so cumpro o que ela pede.

---

## Material para oportunidades ja abertas — nao sao oportunidades novas

O bundle (fronteiras 4 e 5) determina que todo numero desta entrega sobre **escala** vai para
`OP-332` e todo numero sobre **modo de detrending** vai para `OP-345`, **sem abrir oportunidade
nova sobre nenhum dos dois eixos**. Os tres blocos seguintes sao material, e nao pedem criacao.

### Material para `OP-332` (dependencia de escala; `aberta`, `papel_alvo: curador`)

1. **A serie de `ambas - baseline` sob `LINEAR` ganhou quatro pontos novos entre 10^6 e 10^7**,
   todos do mesmo binario-base, mesma maquina e mesmo bloco, com as duas pontas reproduzindo o
   acervo a 12 digitos (`RES-T-097` §5, §6):

   | escala | `MAX_P` | `ambas - baseline` | `vv` |
   |---|---|---|---|
   | 10^6 | `1000000` | `+6.638791600e-4` | 4 |
   | `2e6` | `2000000` | `-5.600897423e-3` | 4 |
   | `3.16e6` | `3160000` | `-2.662923947e-3` | 4 |
   | `10^6.5` | `3162278` | `-3.202672390e-3` | 4 |
   | `6e6` | `6000000` | `-1.055725483e-3` | 5 |
   | 10^7 | `10000000` | `-3.050802954e-3` | 5 |

2. **A leitura de `OP-332` como "a separacao decai com a escala" nao sobrevive a estes pontos.**
   `OP-332` registra `8e-4` a 10^6 e `4e-4` a 10^9 e pergunta se decai. Entre `2e6` e 10^7 a
   magnitude e de `1.06e-3` a `5.60e-3`, **acima** dos dois pontos que `OP-332` cita, e nao e
   monotona: cai de `2e6` a `6e6` e volta a subir a 10^7 (`RES-T-097` §14.2). **Nao afirmo
   tendencia** — ver o item 3, que e o motivo.

3. **A dispersao ponto a ponto pode ser da ordem do proprio sinal, e nunca foi medida nesta
   linhagem.** `MAX_P = 3160000` e `MAX_P = 3162278` diferem `0.072%`, tem **censo de janelas
   identico** (`268/315/316/252` em `baseline`) e **contagem de amostras identica** (`1151` e
   `971`), e mesmo assim dao `-2.662923947e-3` contra `-3.202672390e-3` — diferenca de
   `5.397484e-4`, que e `0.813x` a ancora inteira de 10^6 e `2.23e5` vezes a resolucao do
   minimizador (`~2.42e-9`, `RES-T-097` §8, §14.1). **Enquanto essa dispersao nao for
   caracterizada, nenhuma afirmacao de tendencia sobre a serie tem barra.** A tarefa proposta 1
   abaixo mede exatamente isso.

4. **O cruzamento de sinal acontece dentro de um unico regime de `vv`.** A troca esta em
   `(10^6, 2e6)`, e os dois pontos tem `vv = 4` (`RES-T-097` §7, §15). Para *esta* pergunta o
   confundidor de funcao objetivo **nao se aplica** — o que nao dispensa `T-096`, cujo alvo sao
   as comparacoes que atravessam a fronteira `5e6` (`3.16e6 -> 6e6`, `6e6 -> 10^7`), essas sim
   contaminadas.

### Material para `OP-345` (o sinal depende do modo de detrending; `aberta`, `papel_alvo: diretor`)

1. **As duas celulas que a tabela de `OP-345` marcava "nao medido no acervo" estao fechadas.**
   `LOG` e `LOGFIT` a 10^6 nunca existiram porque a allowlist da outbox de `T-094` recusava o
   `stdout` do controle de reproducao (`OP-344`). Custaram `6.6s`:

   | escala | `LINEAR` | `LOG` | `LOGFIT` |
   |---|---|---|---|
   | 10^6 | `+6.638791600e-4` | **`+7.628987410e-4`** (novo) | **`+5.134358942e-3`** (novo) |

2. **A tabela por modo esta completa nas seis escalas** (`RES-T-097` §11), e ela mede o que
   `OP-345` afirma, agora com quatro escalas a mais: **sob `LOG` e sob `LOGFIT` nao ha troca de
   sinal em nenhuma das seis escalas** — as doze celulas sao positivas. **A troca que o titulo de
   `T-097` manda localizar existe so sob `LINEAR`.** `OP-345` nomeia `T-097` como uma das duas
   tarefas que nasceram sem controlar esse eixo; esta entrega confirma a medicao dela em quatro
   escalas novas, **sem concluir qual modo e o certo**.

### Material para `OP-341` (custo de corrida sem causa atribuida; `aberta`)

1. **As duas linhas de custo que o bundle marcava como MEDIDAS erraram na mesma maquina e mesma
   compilacao**: 10^6 custou `3.31s` por corrida contra `2.6s` medidos por `T-094` (`+27%`), e
   10^7 custou `32.00s` contra `~21s` (`+52%`) — `RES-T-097` §16. **`OP-341` registra a mesma
   classe a 10^9** (`3322.6s` contra `2754.2s`, fator `1.21`). Esta medicao **estende o achado
   tres ordens de magnitude para baixo**: a variacao nao e efeito de corrida longa;
2. **Uma corrida de `6e6` fugiu do padrao** (`ambas`: `24.949s` contra `17.718`–`19.148s` das
   outras tres da mesma escala; compilacao `4.830s` contra `~2.1s`) sem que nenhum controle da
   corrida falhasse. **Nao atribuo causa** — nao instrumentei carga de maquina.

---

## Tarefas propostas

### tarefa: medir a dispersao de `ambas - baseline` por variacao fina de `MAX_P` a `vv` constante

- **objetivo:** medir o desvio-padrao de `ambas - baseline` sob `LINEAR` sobre 20 valores de
  `MAX_P` log-espacados em `[3.10e6, 3.22e6]` — todos com `vv = 4` e contagem de amostras
  constante — para decidir se a diferenca de `5.397484e-4` entre `3160000` e `3162278`
  (`RES-T-097` §14.1) e ruido tipico de amostragem do estimador ou um par atipico
- **morte:** morre se o desvio-padrao das 20 medicoes ficar **abaixo de `5.0e-5`**, uma ordem de
  magnitude abaixo da diferenca observada — porque entao o par `3160000`/`3162278` e atipico e
  nao ha barra de dispersao a publicar sobre a serie de seis pontos
- **porque:** `RES-T-097` §14.1 mede que `0.072%` de variacao em `MAX_P`, com censo de janelas e
  contagem de amostras **identicos**, moveu o produto em `0.813x` o valor da ancora de 10^6. Se
  isso for tipico, **toda** afirmacao de tendencia da serie de `OP-332` — inclusive a leitura de
  decaimento que `OP-332` registra — esta sem barra de erro, e a barra publicada hoje
  (`~2.4e-9`, da curvatura) mede so a resolucao do minimizador, nao a dispersao do estimador.
  Custo estimado: 40 corridas a `~9.2s` = `~6,2 min` de execucao mais `~1,5 min` de compilacao,
  pela tabela medida em `RES-T-097` §16 (estimativa, nao medicao)

### tarefa: localizar a troca de sinal dentro de `(10^6, 2e6)` com `vv` constante em 4

- **objetivo:** medir `ambas - baseline` sob `LINEAR` em `1.2e6`, `1.4e6`, `1.6e6` e `1.8e6`,
  todas com `vv = 4`, para estreitar o intervalo do cruzamento que `RES-T-097` §7 localiza em
  `(10^6, 2e6)` a um par de pontos consecutivos mais justo, sem atravessar a fronteira `5e6`
- **morte:** morre se as quatro escalas derem separacao de mesmo sinal entre si e o cruzamento
  continuar confinado a um unico par de pontos adjacentes ja medidos — isto e, se nenhum dos
  quatro pontos novos cair entre os sinais opostos —, porque entao o refino nao estreitou nada e
  a resolucao em `MAX_P` nao e o que limita a localizacao
- **porque:** `RES-T-097` §7 entrega o cruzamento como o par `(10^6, 2e6)`, que e um fator 2 em
  `MAX_P` — largo. A tarefa proposta acima decide se estreitar faz sentido: **se a dispersao de
  §14.1 for tipica, esta tarefa nao deve ser confirmada**, porque quatro pontos com dispersao de
  ordem `5e-4` nao localizam um cruzamento melhor do que o par atual. **Proponho as duas na ordem
  em que estao, e declaro a dependencia:** esta e util so se a primeira matar a hipotese de
  dispersao alta. Custo estimado: 8 corridas a `~5s` = `~40s` (estimativa)

---

## O que NAO proponho, e por que

- **nenhuma oportunidade sobre dependencia de escala** — fronteira 5 do bundle; e material de
  `OP-332`, acima;
- **nenhuma oportunidade sobre modo de detrending** — fronteira 4; e material de `OP-345`, acima;
- **nenhuma oportunidade sobre custo de corrida** — e material de `OP-341`, acima;
- **nenhuma oportunidade sobre a duplicata `T-099`** — `OP-348` ja esta aberta e o bundle manda
  nao registrar de novo; quem decide qual par cancelar e o `diretor`;
- **nenhuma oportunidade sobre a ambiguidade de `3.16e6`** — o bundle declarou o conflito, mediu
  as duas leituras por `~19s` e registrou que e classe de `OP-342`, ja aberta. A ambiguidade **nao
  decidiu o veredito** (`RES-T-097` §14.1). Se o `revisor-critico` discordar dessa neutralizacao,
  o registro esta no bundle e nesta entrega para ele reverter;
- **nenhuma tarefa sobre o eixo RAW** — `T-089` ja esta na fila (`OP-318`, `OP-198`);
- **nao julgo nada do que propus** (`agente-cientifico.md` §9.5): quem cria e o revisor.

## Decisão de saneamento-a em 2026-08-24

- **recusada** 1 (medir a dispersao de `ambas - baseline` por variacao fina de `MAX_P` a `vv` constante): sem criterio de morte
- **recusada** 2 (localizar a troca de sinal dentro de `(10^6, 2e6)` com `vv` constante em 4): sem criterio de morte
