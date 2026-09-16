---
id: RC-T-047
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-047
severidade: maior
estado: aberta
origem: T-047, papel revisor-critico, ator agente-2
ator: agente-2
criado_em: 2026-08-19
atualizado_em: 2026-08-19
---

# RC-T-047 — a medicao de RES-T-047 reproduz integralmente, e a leitura de estabilidade da secao 5 se apoia em media cumulativa lida como taxa recente

## Contrato e execução

**O que foi prometido.** `bundle/instrucoes.md` ESCOPO: medir se o alarme `fila-parada` de
`retrospectiva.js` enxerga o gargalo que `OP-055` nomeia (espera acumulada em `criada`), e
se alguma coisa compara a TENDENCIA entre retrospectivas consecutivas. Nao consertar. Quatro
criterios de aceitacao: declarar o que mediu / nao mediu / o limite do que afirma; toda
afirmacao sobre codigo com arquivo e linha e toda afirmacao sobre a fila com o comando; a
serie de `criada` com um valor por projecao e a fonte de cada um; as tres nao-medicoes
explicitas.

**O que de fato foi medido, conferido por mim.** Refiz as medicoes de forma independente,
contra o mesmo bundle congelado e contra o repositorio vivo.

Leitura de codigo — todas as linhas citadas por `RES-T-047` conferem, byte a byte, em
`bundle/arquivos/research/ferramentas/retrospectiva.js`:

| afirmacao de RES-T-047 | conferido |
|---|---|
| `:59` `horasParadaViva: 72` | confere |
| `:61` `tarefasParadas: 3` | confere |
| `:407` filtra `m.vazao.paradas` por `p.horas >= LIMIARES.horasParadaViva` | confere |
| `:408` segundo portao, `presas.length >= LIMIARES.tarefasParadas` | confere |
| `:409` le `m.vazao.gargalo` **dentro** do `if` de `:408` | confere |
| `:412` unico texto de achado que cita o gargalo | confere |
| `:90-97` intervalos fechados, TODA tarefa; `:91` rotula o primeiro como `criada` | confere |
| `:105-109` so tarefa nao terminal; `paradas` recebe o estado ATUAL | confere |
| a varredura de `gargalo` e `espera_por_estado` da so `:60 :80 :119 :120 :409 :412 :551 :555 :560` | confere, exatamente essas nove |
| `:578` o ramo `--json true` da `return 0` antes do `writeFileSync` de `:581` | confere |

Medicao viva — rodei eu mesmo `node research/ferramentas/retrospectiva.js --json true`, a
mesma forma autorizada, com o `sha256` de `research/projecoes/retrospectiva-2026-08-19.md`
tomado antes e depois: `06dca6eb90b255d3f5002e24163c303d858178836fe33cf1a645a5f418f2597f`
nos dois, e a contagem de `retrospectiva-*` permaneceu 7. **A prova de read-only da secao 3
reproduz.**

| grandeza | RES-T-047 | minha rodada |
|---|---|---|
| `vazao.gargalo` | `criada` 1359.2h / 71 / 19.1 | **identico** |
| `achados[].chave` | `ma-formulacao, bloqueios-abertos, op-para-lab` | **identico** |
| entradas em `paradas` | 19 | 19 |
| entradas com `horas >= 72` | 0 | 0 |
| tarefas vivas em `criada` | 0 | 0 |
| `tarefas.total` / `concluidas.total` | 71 / 52 | 71 / 52 |
| maior parada viva | 49,2h, `T-053` em `contexto_pendente` | 49,6h, `T-053` em `contexto_pendente` |

A unica divergencia e a esperada pela passagem do tempo, e o proprio `RES-T-047` a antecipa
ao declarar rigor R2 ("rodar de novo amanha da outros numeros").

Serie da secao 4 — conferi as sete linhas contra os arquivos congelados, com os numeros de
linha citados. A busca por `gargalo:` e a linha da tabela de espera por estado devolvem
193.5/34, 543.9/34, 785/41, 808/41, 975/52, 1339.6/64, 1353.2/68 — **as sete conferem, e as
referencias de linha citadas (`:44 :49`, `:59 :64`, `:75 :80`, `:78 :83`, `:80 :85`,
`:79 :84`, `:79 :84`) estao corretas**.

Criterio de morte — conferi as duas medicoes da secao 6: a contagem de `criada` dentro da
secao `## Achados` da **0 nas sete projecoes**; a busca pela assinatura textual de
`retrospectiva.js:412` ("paradas ha mais de") sobre as sete devolve **vazio**. `fila-parada`
nunca disparou na janela.

**A lacuna.** Nenhuma no que foi medido. A lacuna esta em **uma** inferencia da secao 5, e e
o achado 1.

## Achados

### Achado 1 — `maior`: `media_horas` e media cumulativa vitalicia, e a secao 5 a le como taxa recente

`retrospectiva.js:115` calcula `media_horas` como `total_ms / passagens`, e `total_ms` e a
soma **vitalicia** de `:95` e `:107` sobre toda a historia — incluindo as 52 tarefas
terminais, que `RES-T-047` secao 5 item 1 corretamente identifica como ainda contribuindo.
Uma media cumulativa e **amortecida por construcao**: cada rodada nova entra dividida por um
denominador que so cresce.

`RES-T-047` secao 5 item 2 conclui, da estabilidade dessa media em 18,7–20,9h, que "o
crescimento do total de 14/ago em diante e explicado pelas passagens ... nao por cada tarefa
esperar mais", e a secao 9 repete a conclusao no `Nao afirma`. A grandeza escolhida nao
consegue distinguir esses dois casos: ela ficaria estavel nos dois.

Medido por mim, da **propria tabela da secao 4** de `RES-T-047`, a media incremental entre
projecoes consecutivas (`Δhoras / Δpassagens`):

| janela | Δhoras | Δpassagens | h por passagem nova | media cumulativa publicada |
|---|---:|---:|---:|---:|
| 12→13/ago | 350,4 | 0 | n/d | 16,0 |
| 13→14/ago | 241,1 | 7 | **34,4** | 19,1 |
| 14→15/ago | 23,0 | 0 | n/d | 19,7 |
| 15→16/ago | 167,0 | 11 | **15,2** | 18,7 |
| 16→18/ago | 364,6 | 12 | **30,4** | 20,9 |
| 18→19/ago | 13,6 | 4 | **3,4** | 19,9 |
| 19/ago→vivo | 6,0 | 3 | **2,0** | 19,1 |

Espalhamento de 17x (2,0 a 34,4) sob uma media cumulativa que varia 12% (18,7 a 20,9). A
estabilidade publicada e propriedade da estatistica, nao do fenomeno.

**O que isto NAO derruba, e digo antes de dizer o que derruba.** A conclusao negativa de
`RES-T-047` — a serie crescente **nao** e evidencia de gargalo piorando — tem duas pernas, e
a primeira sobrevive sozinha: `espera_por_estado` nunca decrementa (`:95` e `:107`, conferi),
logo crescer e a unica coisa que ela sabe fazer. A secao 9 esta certa. O que nao se sustenta
e a perna 2, a afirmacao **positiva** de que o crescimento e explicado pelas passagens e nao
pela espera por tarefa. Escopo menor que o declarado — por isso `maior`, e nao `bloqueante`.

**Nem afirmo o contrario.** `Δhoras/Δpassagens` tambem nao e taxa limpa: o numerador inclui
acrescimo em intervalos ja abertos de tarefas vivas em `criada`. Nao proponho a grandeza
certa — isso seria deixar de ser critico. O que esta medido e que **nenhuma** das duas
grandezas hoje disponiveis isola a taxa recente.

**Menor conserto:** reescrever a secao 5 item 2 como *"a media CUMULATIVA esta estavel, o
que nao mede a taxa recente"*, e retirar a segunda oracao do `Nao afirma` da secao 9,
deixando-o apoiado so na monotonicidade. Nao exige medicao nova.

**Consequencia na fila, registrada:** `T-072`, criada nesta mesma rodada pela confirmacao de
propostas, tem por objetivo declarado usar `media_horas` como grandeza do alarme novo, na
forca desta inferencia. Registrado como `OP-225` para que alcance quem a executar.

### Achado 2 — `menor`: a secao 1 atribui a `OP-055` um criterio de morte que `OP-055` registra com o sinal invertido

`RES-T-047` secao 1 se intitula "Hipotese (pre-registrada em `OP-055`, criterio de morte)" e
declara: *"abandonada se ALGUM achado nomear o gargalo `criada` com a serie crescente"*.
`OP-055` (congelada em `bundle/arquivos/`, secao `## Critério de morte`) registra o inverso:
*"se NENHUM achado nomear o gargalo `criada` ..., a tarefa derivada falhou"*.

A inversao nao foi inventada pelo executor: ela esta escrita em `bundle/instrucoes.md`,
ordem de medicao item 4 — *"Se nenhum nomear, a tarefa NAO falhou ... O criterio como escrito
em OP-055 mede a tarefa DERIVADA (a do conserto), que ainda nao existe"*. O executor seguiu a
instrucao e, na secao 6, **declarou a distincao em vez de a resolver**, que e exatamente a
conduta pedida. Nada foi escondido.

O defeito e de atribuicao: pre-registro e a garantia contra ajustar o criterio depois de ver
o resultado, e citar como fonte um documento que registra o sinal oposto enfraquece
justamente essa garantia. Nao muda nenhum numero.

**Menor conserto:** na secao 1, trocar "pre-registrada em `OP-055`, criterio de morte" por
"hipotese de `OP-055`; criterio de sucesso e de morte pre-registrados em
`bundle/instrucoes.md`, ordem de medicao item 4", e manter a secao 6 como esta.

### Ruling sobre a distincao que a secao 6 deixou para mim

A secao 6 pede que o `revisor-critico` decida se "nenhum achado nomeia `criada`" mata T-047
ou a confirma. **Decido pela leitura da entrega, e o texto a sustenta:** `OP-055` diz "a
tarefa DERIVADA falhou", e a mesma `OP-055`, em `## Custo estimado`, descreve o conserto
("um achado dispara quando o mesmo estado cresce em N retrospectivas consecutivas, ou quando
a soma cruza um limiar") — ou seja, a tarefa que aquele criterio mede e a do conserto.
`T-047` foi escopada para medicao, e um criterio de conserto aplicado a uma tarefa de
medicao a mataria precisamente quando ela demonstrasse o defeito. `estado_execucao: passou`
se sustenta, **no sentido estreito que a propria secao 7 declara** — e nao como hipotese
provada nem claim.

Registro, sem transformar em achado contra a entrega porque o executor so escreve na outbox
e nao pode consertar: o campo `criterio_de_morte` no front matter de
`research/tarefas/T-047/tarefa.md` continua com a redacao sob a qual T-047 teria falhado, e a
reconciliacao vive so na prosa do bundle — que nem `retrospectiva.js` nem o integrador leem.

## Explicação rival

**A rival mais barata**, construida ativamente: *nenhum achado nomeia `criada` porque nao ha
defeito nenhum. `fila-parada` exige tres tarefas vivas paradas ha mais de 72h; nao ha
nenhuma; o alarme esta calado porque a fila esta saudavel. E as 1359,2h de `criada` sao
historia acumulada de 71 passagens ja fechadas, uma estatistica descritiva que nunca teve
vocacao de alarme.*

**Ela NAO explica a medicao central e por isso nao derruba a entrega.** `RES-T-047` secao
2.2 nao e estatistica: e estrutural. `m.vazao.gargalo` e lido em **uma** linha do arquivo
inteiro (`:409`), dentro do `if` de `:408`, e nenhuma linha de `achados()` testa `gargalo` ou
`espera_por_estado` contra limiar nenhum — conferi com a mesma varredura e com leitura das
nove ocorrencias. O gargalo nao tem gatilho proprio **por construcao**, e isso vale com a
fila saudavel ou nao. A rival explicaria o silencio de `fila-parada`; nao explica a ausencia
de gatilho.

**Onde a rival sobrevive:** ela sobrevive contra a premissa herdada de que a espera
acumulada **deveria** alarmar. Essa premissa vem de `OP-055` e `T-047` nao a testou — nem
tinha escopo para tanto. `RES-T-047` secao 5 chega perto de conceder isto ("crescer nao e
sinal") e a secao 9 nao afirma o contrario, entao a entrega nao esta exposta. Mas `T-072` e
`T-073` herdam a premissa sem que ninguem a tenha medido. Registrado em `OP-224`.

## O que não caiu

1. **Toda a medicao.** Dez afirmacoes de codigo com linha, sete linhas da serie, sete
   agregados da rodada viva e as duas contagens do criterio de morte foram refeitas de forma
   independente. **Nenhuma falhou.** Este e o nucleo da entrega e ele esta intacto;
2. **a prova de read-only.** Reproduzi o `sha256` identico antes e depois e a contagem de 7
   projecoes. A excecao de comando concedida pelo bundle foi respeitada;
3. **a afirmacao de ausencia da secao 2.5**, e ela sobrevive **alem** do escopo em que foi
   feita. `RES-T-047` a limitou honestamente ao bundle ("nenhum arquivo do bundle le uma
   projecao alem de `retrospectiva.js`"). Testei contra o repositorio inteiro, que o bundle
   nao continha: a varredura de `gargalo` e `espera_por_estado` em `research/ferramentas/`
   fora de `retrospectiva.js` devolve **zero**, e nenhuma das outras 20 ferramentas le
   `research/projecoes/` para comparar vazao. A conclusao vale mais largo do que foi
   declarada, o que e o sentido certo do erro;
4. **a honestidade do escopo.** As seis nao-medicoes da secao 8 sao reais e verificaveis: os
   eventos de `T-036..T-041` de fato nao estao em `bundle/arquivos/`, `AGENTS.md` de fato nao
   esta, `package.json` de fato nao esta. Os quatro criterios de aceitacao de
   `bundle/instrucoes.md` estao cumpridos;
5. **a recusa em consertar.** `retrospectiva.js` nao foi tocado; o conserto foi para
   `propostas.md`, que e o canal certo. Nenhum claim promovido, nada escrito em `obsidian/`
   nem em `legacy/`;
6. **a auto-denuncia da secao 5.** O executor reportou como anomalia um resultado que
   enfraquece a narrativa da propria oportunidade de origem, antes de interpretar. O achado 1
   corrige a grandeza que ele usou; nao corrige o instinto, que estava certo;
7. **o defeito formal declarado no aceite.** O `## Objetivo` de `tarefa.md` truncado em "nada
   compara a tend" e real, e a atribuicao a `OP-138` (ja aberta) confere — nao registrei de
   novo.

**Gate de tautologia (secao 3 do papel): nao se aplica.** Nao ha formula fechada descrevendo
quantidade aritmetica nesta entrega; ela e medicao de fluxo, nao de teoria de numeros.

**Pergunta 9 (afirmacao de ausencia sobre fonte externa): nao se aplica.** Nenhuma afirmacao
sobre bibliografia externa. As afirmacoes de ausencia sao sobre codigo e projecoes do proprio
repositorio, todas feitas por varredura nomeada e todas reproduzidas por mim.

## Oportunidades

Registradas nesta rodada, com os IDs alocados:

- **`OP-223`** — encaminhamento da proposta 3 do executor: `OP-055` atribui o efeito ao
  relogio zerado pela recriacao, e o mecanismo medido e populacao disjunta (1359,2h em
  `criada` com ZERO tarefas vivas em `criada`);
- **`OP-224`** — encaminhamento da proposta 4 do executor: `LIMIARES.horasParadaViva` (72h)
  nunca foi cruzado de 12 a 19/ago; zero das 19 paradas vivas, maior 49,6h, e a assinatura de
  `fila-parada` ausente das sete projecoes. Carrega tambem a premissa nao testada que a
  explicacao rival deixou de pe;
- **`OP-225`** — achado 1 deste parecer, roteado para alcancar quem executar `T-072`.

**Nao registrada de novo, por ja existir:** `OP-138` (truncamento de campo de proposta, que
produziu o `## Objetivo` cortado), `OP-188` e `OP-191` (mesmo `main()`, outros objetos),
`OP-108` e `OP-139` (`revisao-critica.js` nao grava `ator`; escrevi o campo a mao neste
parecer).

**Decisao sobre as propostas do executor (secao 12 do papel), ja aplicada.** Quatro
propostas, todas com decisao gravada em `outbox/propostas.md` por `agente-2`:

- proposta 1 → **`T-072`**. Passa as tres perguntas: tem criterio de morte, e desta pesquisa,
  e nasce da secao 5 do resultado. Aceita **apesar** do achado 1, que ataca a premissa e nao
  os tres portoes — recusa-la seria eu substituir a tese de quem propos, o que a secao 10 do
  papel proibe. A objecao vai por `OP-225`;
- proposta 2 → **`T-073`**. Passa as tres perguntas; nasce da secao 2.2, que mediu que
  `gargalo` nao tem gatilho proprio;
- propostas 3 e 4 → encaminhadas ao canal de oportunidades pela propria ferramenta, e criadas
  como `OP-223` e `OP-224`.

**Sequenciamento, para quem planejar:** `T-072` e `T-073` editam ambas `achados()` de
`retrospectiva.js` — `T-072` a grandeza, `T-073` a estrutura do gatilho. Executa-las em
paralelo poe duas escritas na mesma funcao.

## Menor conserto

O parecer e `maior`, nao `bloqueante`: nao impede integracao. Para o achado 1 deixar de
constar como escopo excedido bastam duas edicoes de texto em `outbox/resultado.md`, sem
medicao nova:

1. secao 5 item 2 — trocar "a espera media por passagem nao saiu da faixa" e a conclusao que
   dela decorre por "a media CUMULATIVA (`retrospectiva.js:115`, `total_ms/passagens` sobre
   toda a historia) esta estavel, o que e propriedade da estatistica e nao mede a taxa
   recente";
2. secao 9 — no `Nao afirma`, manter "a serie e monotona por construcao" e retirar "e que a
   media esta estavel".

Para o achado 2, uma edicao no titulo da secao 1, como escrito ali.
