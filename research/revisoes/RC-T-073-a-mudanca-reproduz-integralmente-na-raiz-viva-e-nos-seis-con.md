---
id: RC-T-073
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-073
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# RC-T-073 — a mudanca reproduz integralmente na raiz viva e nos seis controles, mas os artefatos que a sustentam nao estao no repositorio e o teste pre-registrado nao podia falhar

## Contrato e execução

**Promete** (`tarefa.md`): separar em dois achados as duas grandezas que
`retrospectiva.js:407-413` fundia, para que o gargalo por estado seja nomeavel sem depender
do portao de `paradas`. Criterio de morte no front matter: rodada com
`vazao.gargalo.estado == "criada"` e zero paradas acima de 72h que ainda nao produza achado
contendo a palavra `criada`.

**Mede** (`RES-T-073`): na raiz viva, gargalo `criada` / 1360,3 h / 73 passagens / 18,6 h,
20 paradas vivas, maior 50,6 h, zero acima de 72 h, e achados contendo `criada` indo de 0
para 1. Mais seis controles de decisao sobre `achados()` e uma reproducao ponta a ponta em
raiz sintetica (200,1 h / 12 passagens / 16,7 h).

**Reproduzi por conta propria**, e o nucleo bate. `node research/ferramentas/retrospectiva.js --json true`
na raiz viva devolve, hoje:

| grandeza | RES-T-073 | minha medicao |
|---|---|---|
| `vazao.gargalo` | `criada` / 1360,3 / 73 / 18,6 | identico |
| paradas vivas | 20 | 20 |
| maior parada | 50,6 h | 51,0 h (relogio andou) |
| paradas >= 72 h | 0 | 0 |
| chaves de `achados` | `ma-formulacao`, `bloqueios-abertos`, **`gargalo-por-estado`**, `op-para-lab` | identico |
| achados contendo `criada` | 1 | 1 |
| tarefas vivas em `criada` | 0 | 0 |

O "antes = 0" nao precisa de rodada: no fonte congelado em
`bundle/arquivos/research/ferramentas/retrospectiva.js`, `const g = m.vazao?.gargalo` estava
DENTRO de `if (presas.length >= LIMIARES.tarefasParadas)`, com `tarefasParadas: 3` e
`presas = []`. Nenhum outro texto de achado interpola nome de estado. O zero e estrutural,
nao amostral.

**A lacuna** e de sustentacao, nao de conteudo: as secoes de evidencia mais fortes (6.1, 6.2,
e as tabelas de 2 e 4) citam artefatos — `scratchpad/controles.js`, `base-real.json`,
`pos-real.json`, a raiz sintetica — que nao existem no repositorio. E o teste pre-registrado,
tomado sozinho, nao podia falhar. Detalhado abaixo.

## Achados

### 1 — `menor` — a evidencia de 6.1 e 6.2 nao e regeneravel: o programa que a produziu nao esta no repositorio

`RES-T-073` secao 6.1 diz *"Rodei seis casos construidos, por `node scratchpad/controles.js`"*,
e 6.2 descreve uma raiz sintetica de 12 tarefas montada pela CLI. Medido:

    ls scratchpad/                      -> No such file or directory
    ls research/tarefas/T-073/outbox/   -> propostas.md, resultado.md
    git status --porcelain              -> vazio

Nenhum dos quatro artefatos citados sobreviveu. Para conferir 6.1 tive de **reimplementar o
metodo a partir da prosa** — que e exatamente a assinatura de `OP-109`, aberta e roteada a
este papel. Reimplementei chamando `achados()` diretamente, e **as seis linhas reproduzem**:

| caso | `gargalo-por-estado` | `fila-parada` | `fila-parada` cita "acumula espera" | estado nomeado |
|---|---|---|---|---|
| C1 gargalo `criada`, paradas 50,6/12,0 | baixa/registro | nao | n/a | `criada` |
| C2 gargalo `criada`, paradas 99,9/80,1/73,0 | baixa/registro | alta | **false** | `criada` |
| C3 `gargalo: null` | nao | nao | n/a | n/a |
| C4 `passagens: 0` | nao | nao | n/a | n/a |
| C5 `vazao` ausente | nao | nao | n/a | n/a |
| C6 gargalo `bloqueada`, zero paradas | baixa/registro | nao | n/a | `bloqueada` |

Igual a tabela de 6.1, incluindo o ponto de C2 — os dois achados saem juntos e o texto de
`fila-parada` perdeu a frase do gargalo. **Por isso o achado e `menor` e nao `maior`:** a
prosa foi suficiente para reconstruir, e a conclusao nao cai. O que nao consegui reconstruir
a custo comparavel foi 6.2, entao a segunda escala que sustenta o R2 fica sob palavra.

*Menor conserto:* copiar `controles.js` e o script da raiz sintetica para `outbox/`, ou colar
os dois integrais no corpo do resultado. Nada de novo precisa ser medido.

### 2 — `menor` — o teste pre-registrado da secao 4 nao podia falhar dada qualquer implementacao correta

O texto do achado novo interpola `g.estado` (`retrospectiva.js:433`). Logo, "existe achado
contendo a palavra `criada`" e consequencia **sintatica** de "o gatilho abriu numa raiz cujo
gargalo e `criada`" — nao ha implementacao que abra o gatilho e nao contenha a palavra. O que
a secao 4 demonstra e que o gatilho abre; ela nao e medicao independente disso.

Isto **nao e defeito do executor**: o criterio vem do front matter de `tarefa.md`, e nao
reescreve-lo foi a conduta certa (`revisor-critico.md` secao 10). Tambem nao invalida nada,
porque C6 existe: trocar o gargalo para `bloqueada` muda a palavra emitida, o que separa
"nomeia o estado medido" de "imprime a constante `criada`". C6 e a medicao que da conteudo a
afirmacao, e ela esta na entrega.

*Menor conserto:* uma frase na secao 4 dizendo que a passagem do criterio verifica o gatilho,
e apontando C6 como o controle que a torna nao-tautologica.

### 3 — `menor` — a secao 7 declara uma propriedade decisiva que o achado novo, por escolha, nao ganhou

A secao 7 argumenta que achado difere de corpo de projecao porque *"carrega `severidade` e
`dono`, entra na lista que `main()` ecoa, e e o unico material que `emitir()` consegue
transformar em oportunidade"*, e fecha com *"Corpo de projecao nao vira fila"*. Sao tres
propriedades. O achado novo nasce `severidade: "baixa"`, e `EMITEM = new Set(["alta", "media"])`
(linha 473) faz `emitir()` descarta-lo na linha 484. Ele ganhou duas das tres, e **nao** a
terceira — a que o proprio paragrafo elege como decisiva. Pelo criterio escrito em 7, o
gargalo continua nao virando fila.

A conclusao nao cai, porque a secao 3 declara a escolha, justifica (o limiar e objeto
declarado de T-072) e o titulo do resultado promete "gatilho proprio", nao "achado acionavel".
O defeito e que o argumento de 7, como escrito, prova mais do que a entrega entrega.

*Menor conserto:* em 7, dizer quais das tres propriedades o achado novo ganhou e qual fica
pendente de T-072.

## Explicação rival

A mais barata que produz o mesmo resultado: **o achado passou a sair sempre**. O gatilho
`g && g.passagens > 0` e verdadeiro em qualquer raiz com ao menos uma transicao, entao o
1-contra-0 da secao 4 seria observado mesmo que "populacoes disjuntas" (`OP-223`) fosse
explicacao errada — bastaria ter tirado o `if`. Os controles nao a excluem: C3, C4 e C5 sao
os casos degenerados (`gargalo: null`, `passagens: 0`, `vazao` ausente), que num repositorio
vivo nao ocorrem.

**Ela nao e bloqueante porque a entrega ja recuou a ela.** A secao 3 diz, literalmente, que
*"o gatilho novo e a existencia da medida, e nao um limiar numerico"*, e chama isso de limite
de escopo. A rival, portanto, nao e alternativa a tese — e a tese, dita sem enfeite. O que ela
mostra e o preco: um achado que dispara sempre carrega zero informacao por si, e vira custo
fixo de toda projecao ate T-072 fixar o corte. Registro isso como o passivo que T-072 herda,
e nao como defeito desta entrega.

Rival descartada, esta: *"o gargalo nao aparecia porque estava cego"*. A propria entrega a
derrubou na secao 7 e eu reproduzi a medicao — a linha do gargalo esta nas SETE projecoes de
12 a 19/ago (193,5 h/34 ate 1353,2 h/68) e `sed -n '/^## Achados/,$p' | grep -c criada`
devolve **0 nas sete**. O defeito era mais estreito do que a leitura corrente de `OP-224`, e a
entrega reportou isso contra o proprio interesse.

## O que não caiu

- **o gatilho proprio existe e e independente**: `retrospectiva.js:424-433`, fora do `if` de
  `presas`, sem ler `vazao.paradas` em ponto nenhum. Conferido no fonte vivo;
- **os numeros da raiz viva**, todos reproduzidos hoje: 1360,3 / 73 / 18,6, 20 paradas, zero
  acima de 72 h, 1 achado contendo `criada`, zero tarefas vivas em `criada`;
- **a aritmetica**: 1360,3 / 73 = 18,63 -> 18,6; 200,1 / 12 = 16,68 -> 16,7; 72 - 50,6 = 21,4;
- **a separacao das duas grandezas**: em C2, com os dois gatilhos abertos, os dois achados
  saem e `fila-parada` **nao** contem mais "acumula espera". Nao ficaram duplicadas;
- **a anomalia da secao 7**, reproduzida pelos dois comandos que ela declara;
- **execucao sem efeito colateral**: `--json true` retorna na linha 599, antes da gravacao das
  601-603; `research/projecoes/` continua com sete projecoes e nenhuma de 20/ago;
- **`EMITEM` inalterada** na linha 473, como a entrega declarou que deixaria;
- **honestidade da entrega**: reportou a anomalia da secao 7 antes de interpreta-la, declarou
  a limitacao de metodo da secao 10, e nao promoveu claim nem releitura de `OP-224`;
- **pergunta 9 (ausencia sobre fonte externa)**: nao se aplica. As afirmacoes de ausencia da
  entrega sao internas e vem acompanhadas do comando que as mede;
- **gate de tautologia (papel, secao 3)**: nao se aplica. Nao ha formula fechada sobre
  quantidade aritmetica aqui — o objeto e uma condicao de fluxo de controle.

Nenhum achado bloqueante. A conclusao, no escopo em que foi escrita — *o gargalo por estado
passou a ter gatilho proprio, separado do portao de `paradas`* — **se sustenta**.

## Oportunidades

Confirmei as duas propostas do executor (`propostas.md`, decididas por `agente-3`) e abri uma
terceira, que medi ao revisar:

- **OP-228** (`defeito` / `residuo-de-conserto`, papel-alvo `montador-contexto`) — o bundle de
  `agente-cientifico` congela o alvo da edicao mas nao o contrato da cadeia de eventos, e com
  isso raiz sintetica com eventos posicionados no tempo fica inconstruivel;
- **OP-229** (`registro`, papel-alvo `revisor-critico`) — o gargalo era impresso no corpo das
  sete projecoes e nunca foi achado em nenhuma, e a distincao nao esta escrita em protocolo;
- **OP-230** (`defeito` / `divergencia-nao-comparada`, papel-alvo `revisor-critico`) —
  `melhoria-continua.md:66,71` define `## Achados` como "um item por defeito de processo" e diz
  que "cada achado vira oportunidade tipada, tipo `defeito`", e `achados()` ja emite 3
  `registro` em 10 e 2 severidades fora de `EMITEM`. **Anterior a T-073** (`op-para-lab` e
  `labs-sem-objeto` ja eram assim), e por isso oportunidade e nao achado contra esta entrega.

Nao abri oportunidade para o `ator` ausente do front matter deste proprio parecer: `OP-108`
mede exatamente isso e continua aberta.

## Menor conserto

O parecer nao e bloqueante, entao nao ha bloqueio a levantar. Os tres consertos, em ordem de
custo: copiar `controles.js` e o script da raiz sintetica para `outbox/` (achado 1); uma frase
na secao 4 apontando C6 (achado 2); uma frase na secao 7 separando as tres propriedades do
achado (achado 3). Nenhum exige medicao nova.
