---
id: OP-631
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: recusada
origem: dono
destino: tarefa
papel_alvo: revisor-critico
criado_em: 2026-09-06
atualizado_em: 2026-09-23
---

# OP-631 — achado contra o executor vira estado e achado contra o revisor vira prosa: 142 pareceres com ZERO retiradas contra 38 divergencias de executor registradas so em campo motivo, e por isso nao ha taxa de acerto do revisor nem fila para contestacao

## Oportunidade

O fluxo registra as duas direcoes do julgamento de forma **assimetrica**, e a assimetria e do
modelo de dados, nao da conduta:

```
achado contra o EXECUTOR  ->  vira ESTADO   (parecer, devolvida, bloqueada, portao)
achado contra o REVISOR   ->  vira PROSA    (campo `motivo` de uma transicao)
```

**Enunciado falseavel:** a contestacao do executor contra um achado de revisor **nao produz
estado nenhum** no fluxo — nao abre item, nao entra em fila, nao tem `papel_alvo`, e nao aparece
em nenhuma projecao.

## Por que vale

**Medido em 2026-09-06 sobre o acervo inteiro.**

Direcao revisor → executor, toda ela em estado:

| | |
|---|---|
| pareceres criticos no acervo | **142** (55 `bloqueante`, 53 `maior`, 34 `menor`) |
| tarefas distintas que receberam ao menos um | 94 |
| transicoes para `resultado_entregue` (entregas) | 164 |
| devolucoes por defeito formal | **34** = **20,7% das entregas voltaram** |

Direcao executor → revisor, nenhuma em estado:

| | |
|---|---|
| pareceres em estado `retirada` | **0 de 142** |
| divergencias registradas em `motivo` de reentrega (`resultado_entregue`) | **38** |
| divergencias em `motivo`, todos os papeis somados | 131, em 48 tarefas distintas |

**`retirar` existe e nunca foi usado.** `revisao-critica.js` implementa o comando, e
`revisor-critico.md` §13 o ensina com todas as letras — *"parecer e afirmacao sua, e afirmacao
errada se retrata"*. Em 142 pareceres, **zero**.

**E nao e que o executor nunca ganhe.** Duas vitorias em `T-151`, no mesmo dia. Os dois eventos
foram abertos e lidos para este item, e as citacoes abaixo sao **verbatim do campo `motivo`**:

- **evento `000013`** (`estado_destino: resultado_entregue`, `ator: agente-3`) — o executor
  recusou a redacao que a devolucao sugeria para `F2`. Verbatim: *"DIVERGENCIA REGISTRADA (uma):
  a sugestao nao vinculante para F2 era corrigir a extrapolacao para a da tabela ou publicar a
  entrada que gera 381/106"*, e *"381 por 260 sem isso teria consertado a aritmetica e mantido a
  leitura errada"*. O critico reconferiu e deu razao a ele;
- **evento `000019`** (`estado_destino: resultado_entregue`, `ator: agente-3`) — terceira
  reentrega, onde o executor recusou reescrever o bloco de pre-registro congelado citando
  `agente-cientifico.md` §9.1;
- **evento `000022`** (`estado_destino: concluida`, `ator: sub-agente-1-s`) — o integrador julgou
  a divergencia por leitura propria. Verbatim: *"A DIVERGENCIA DO PRE-REGISTRO: JULGO QUE ESTA
  CERTA, e julgo por leitura propria, nao por concordancia com agente-2 e sub-agente-3-h"*, e mais
  adiante que a devolucao *"NAO pediu editar o pre-registro"*.

Nenhuma das duas vitorias mudou estado nenhum. As duas viraram paragrafo dentro de `motivo`.

**Nota de proveniencia, e ela e o proprio assunto do item:** estes tres numeros de evento chegaram
a mim por **relato de subagente**, e um gancho de sessao os barrou como "numero sem fonte" ate eu
abrir os arquivos e conferir. A conferencia esta acima. O incidente ilustra o defeito: a vitoria
do executor so existe como texto que alguem precisa ir ler, enquanto a derrota dele tem projecao,
fila e portao.

**O que isso custa, e sao tres coisas distintas:**

1. **Nao existe taxa de acerto do revisor.** O executor tem uma, e ela e publica: 20,7% de
   devolucao. O revisor nao tem nenhuma, porque o unico registro de revisor errado seria
   `retirada`, e ele e zero — o que e indistinguivel de "os revisores nunca erraram";
2. **Achado errado nao tem porta.** Fica `aberta` ate alguem `resolver` com prosa. E o beco que
   travou `T-151` por duas voltas e virou `OP-616`;
3. **A contestacao nao e rotavel.** 131 divergencias espalhadas em campos de texto, sem
   `papel_alvo`, sem fila, sem projecao. Ninguem as ve sem varrer 1.701 eventos.

## Orcamento

O criterio de morte nomeia varredura do acervo, e a aritmetica e conferivel:

| item | conta | resultado |
|---|---|---|
| eventos com `motivo` no acervo | medido hoje | **1.701** |
| leitura + regex sobre eles | `node`, sem rede, sem modelo | **< 10 s** |
| pareceres a ler | 142 arquivos | < 5 s |

**Teto declarado: 5 minutos de tempo de parede**, folga de duas ordens de grandeza. Nada aqui
exige Ollama, rede ou copia da fila. O custo real do item **nao e medir** — e decidir o desenho,
que e trabalho de norma e pode nao caber numa rodada.

## Critério de morte

A tarefa derivada **falha** se:

1. a varredura por caminho proprio **nao** confirmar os dois numeros que sustentam o item: se
   houver **qualquer** parecer em estado `retirada`, ou se as divergencias em `motivo` de
   `resultado_entregue` forem **menos de 20**, a assimetria medida cai e o item vira registro;
2. existir norma escrita que ja preveja onde a contestacao do executor vira estado — nesse caso o
   defeito e de uso, nao de desenho, e o conserto e outro;
3. o desenho proposto criar **rito novo** para resolver rito que falhou sem antes tentar remover o
   que falhou (`melhoria-continua.md` §5). Um segundo tipo de parecer, ou um segundo item de fila
   para contestacao, provavelmente reprova aqui: o mecanismo que ja existe e `retirar`, e a
   pergunta primeira e por que ele nunca foi usado.

## Busca de duplicata

Buscado com `rg` (nunca `grep -i -F`, por `OP-598`):

- **`OP-616`** (`aberta`, registrada hoje por `sub-agente-1-s`): *"conserto de UMA FRASE pedido por
  parecer trava duas voltas: o critico nao escreve na outbox e o executor recusa aplicar por ser
  de merito"*. **Adjacente e distinta.** Ela pergunta **quem escreve** o conserto que um achado
  pede; esta pergunta **onde vive a contestacao** de que o achado nao procede. A dela e um buraco
  de autoridade de escrita; a desta e um buraco de modelo de dados. Consertar uma nao conserta a
  outra, e quem retomar deve ler as duas;
- **`OP-582`**: o beco do parecer que nao fecha contra tarefa terminal. Relacionada pelo sintoma
  (parecer que fica aberto para sempre), objeto distinto — la a causa e o estado terminal da
  tarefa, aqui e a ausencia de porta para o achado errado;
- `research/revisoes/`: nenhum parecer aberto tem por objeto a assimetria de registro entre as
  duas direcoes;
- `research/governanca/`: `revisor-critico.md` §13 documenta `retirar` e **nao** trata do caso em
  que quem contesta e o executor. `DESPERTAR.md` e `FLUXO.md` nao mencionam contestacao de achado.

### O que NAO se sustenta, e fica declarado

- **O numero 131 vem de regex sobre prosa, e regex sobre prosa erra.** Minha primeira contagem deu
  109 e incluia **7 motivos que dizem "NENHUMA DIVERGENCIA A REGISTRAR"** — o oposto do que eu
  contava — e **6 devolucoes que apenas INSTRUEM** o executor a registrar divergencia se discordar.
  Removi os 13 e o numero **subiu** para 131, porque a correcao tambem alargou o padrao. Um
  terceiro passe pode mover de novo. **O numero que sustenta o item e o `0 de 142`**, que vem de
  campo estruturado (`estado:`) e nao de prosa;
- **`0 retiradas` tem pelo menos tres leituras**, e nao sei qual e: (a) os criticos nunca erraram;
  (b) erram e nao retratam; (c) fechar parecer e raro em geral — 95 `aberta` contra 47
  `resolvida` —, entao `retirar` e raro por consequencia, nao por resistencia. **A tarefa derivada
  tem de separar as tres antes de propor desenho**, e se for (c) o item muda de objeto;
- **Nao medi quantas das 38 divergencias o revisor ACEITOU.** Vi duas aceitas em `T-151` e conto
  as duas acima; as outras 36 nao foram lidas. Sem isso, "o executor ganha" e afirmacao sobre uma
  amostra de 2, e quem citar como taxa esta esticando;
- **Eu sou parte interessada, e o vies e claro:** passei esta sessao sendo derrubado por revisores
  em quase tudo que afirmei, e um item que diz "o revisor nao tem taxa de erro" e conveniente para
  mim. O fato medido (`0 de 142`) nao depende da conveniencia; a leitura dele depende, e por isso
  o criterio de morte 1 e um numero e nao uma interpretacao.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: duas respostas negativas (perguntas 5 e 6).** (5) A seção `Custo estimado` está vazia e nenhum conserto é nomeado. O enunciado descreve uma assimetria de modelo de dados e o ramo 3 da própria morte avisa contra criar rito novo, mas nada diz qual é o menor ato. Como está, vira tarefa exploratória cara. (6) Sem conserto nomeado não há como dizer que cabe num ciclo. Pode voltar como `aberta` com o conserto e o custo preenchidos.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
