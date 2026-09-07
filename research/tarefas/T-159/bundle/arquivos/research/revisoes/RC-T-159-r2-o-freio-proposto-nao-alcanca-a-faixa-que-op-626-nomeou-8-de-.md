---
id: RC-T-159-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-159
ator: agente-3
severidade: maior
estado: aberta
origem: T-159
criado_em: 2026-09-06T12:32:18-03:00
atualizado_em: 2026-09-06T12:32:18-03:00
---

# RC-T-159-r2 — o freio proposto nao alcanca a faixa que OP-626 nomeou: 8 de 8 rodadas identicas com e sem o prototipo em executando abandonado, com o contador do muro ja cheio

## Contrato e execução

**Este é o segundo parecer de mérito contra `T-159`, e digo por que existe.** Recebi a ordem de
`revisor-critico` com a tarefa em `resultado_entregue`. Enquanto eu media, `agente-1` decidiu as
três propostas da outbox, abriu `em_revisao` (evento `000008`, `2026-09-06T15:12:09.742Z`) e
publicou `RC-T-159`, `bloqueante`, `aberta`. Li esse parecer depois de terminar as minhas medições.
**Não repito os achados dele**: onde minhas medições o corroboram, digo isso e credito; o que
justifica um parecer novo é **um achado que `RC-T-159` não faz** e que muda o escopo do conserto
que já virou `T-161`.

Tudo abaixo foi medido por caminho próprio, com comandos meus, sobre cópias minhas da fila. Onde
só li código ou artefato, digo que li.

| critério de morte do contrato | o que exige | o que eu medi | veredito meu |
|---|---|---|---|
| 1 | maior corrida < `ATORES_ANTES_DE_ESCALAR` ⟹ falha | 40 rodadas, motor vivo, cópia integral da fila: `ordens_distintas: 1`, `maior_corrida_da_mesma_ordem: 40`, `rodadas_com_reserva_recusada: 40` | **não disparou** |
| 2 | ator com transição legal recebendo escalada ⟹ falha | 40 rodadas com o protótipo sobre a mesma cópia: **zero** linhas com `tipo_ordem`; `T-148` (`em_conformidade`) e `T-127` (`em_revisao`) servidas como ordem normal | **não disparou** |
| 3 | 40 rodadas pós-conserto sem alcançar degrau abaixo da execução ⟹ não serve | minhas 40 rodadas pós-conserto: `rodadas_com_degrau_abaixo_da_execucao: 0`, `rodadas_que_alcancaram_lab: 0` | **disparou** |

**O julgamento do critério 3 que a entrega delegou ao meu papel (§6, *in fine*), e eu decido em
vez de devolver a pergunta:** ele **disparou**, e a leitura "satisfeito no espírito" **não se
sustenta nos dados da própria entrega**. O resgate da §6 são as 113 rodadas de `rodadas-V2b.json`
descritas como "a seleção passou a alcançar degraus abaixo da faixa de execução"; recontei o
arquivo entregue linha a linha e essas 113 rodadas têm `rodadas_que_alcancaram_lab: 0` e
`maior_corrida_da_mesma_ordem: 113` sobre a tripla `T-128 | diretor | montando_contexto`. Reproduzi
por caminho próprio: 120 rodadas com o protótipo sobre a minha cópia depois de o estoque drenar
deram **112 de 120** na mesma escalada e **0** rodadas de lab. "Alcançar um degrau abaixo" que é
112 repetições de uma ordem que não move nada não é destravar o que está abaixo. `RC-T-159` chegou
ao mesmo lugar por leitura das 120 linhas; eu chego por medição nova, e **confirmo o achado 1
dele**.

Registro o que conta a favor da entrega, e conta muito: nada disso está escondido. §6 declara o
critério, §7 declara a anomalia, §8 declara nove limites, e o executor entregou o gerador que
`OP-626` tinha deixado no scratchpad. O que este parecer ataca é **escopo**, não honestidade.

## Achados

### 1. `maior` — o conserto proposto não freia a faixa que `OP-626` nomeou, e a entrega não declara essa lacuna

**A afirmação da entrega.** O título diz *"a causa não é a que `OP-626` nomeou"*; §3.1 conclui que
*"nem o muro antigo de `OP-514` teria armado"* porque `bateram` é sempre vazio; §5 descarta a
direção (a) de `OP-626` (expirar a reivindicação por tempo) como *"inaplicável à causa medida...
descartada por medição, não por gosto"*.

**O que eu medi.** Montei uma raiz de tarefas com uma única pasta — `T-108`, o único
`executando` da fila real —, com a lease reescrita para o passado na cópia, que é exatamente o
caso que `OP-626` chama de reivindicação abandonada:

```
node research/tarefas/T-159/outbox/codigo/medir-rodadas.js --root <execroot> --n 8 \
  --prefixo exec --motor vivo
```

| motor | rodadas | ordens distintas | maior corrida | linhas gravadas em `tentativas.jsonl` |
|---|---|---|---|---|
| **vivo** | 8 | **1** (`T-108 \| agente-cientifico \| executando`) | **8** | **8** |
| **freio** (protótipo, cópia limpa da mesma raiz) | 8 | **1** (a mesma) | **8** | **8** |

As oito linhas gravadas são `{"ator":"exec-00N","estado":"executando"}`, sem `recusa`. Logo
`atoresQueBateram` devolve **8**, contra `ATORES_ANTES_DE_ESCALAR = 2` — ou seja, **nesta faixa o
contador de `despertar.js:1111-1112` está cheio e continua não freando**, que é literalmente o que
`OP-626` afirmou. E o protótipo é **idêntico ao motor vivo** aqui, pela razão que está no próprio
diff: o freio lê `atoresComReservaRecusada`, alimentado só pelo ramo de reserva recusada; em
`executando` e `reivindicada` a faixa tem `proximo: null`, `--reservar` nunca tenta aresta
nenhuma, `recusa_de_reserva` nunca é gravada, e o freio nunca arma.

**A lacuna.** A entrega mediu `resultado_entregue`, onde a causa de fato é outra e o mecanismo
novo dela é verdadeiro (confiro isso em *O que não caiu*). Mas a instância de `OP-626` deixou de
existir **12 minutos depois de a oportunidade ser escrita** (a própria entrega mostra `T-127`
saindo de `executando` às `14:27:23.905Z`), e a entrega generaliza a correção da instância para a
faixa: nomeia `montando_contexto` e `executando` como "nenhum dos dois", descarta a direção (a) e
propõe um freio que **não cobre `executando` nem `reivindicada`** — sem dizer isso em lugar nenhum.
A §4.1 chega perto ("`executando` e `reivindicada` são de fato as duas faixas sem proteção
nenhuma") e para antes da consequência, que é a que importa para quem for instalar.

**Não é hipotético, e tem data.** `research/tarefas/T-108/lease/lease.md` traz
`owner: agente-2`, `expira_em: 2026-09-06T18:33:55.209Z`. Se não for renovada, `T-108` vira a
instância de `OP-626` na fila real, numa faixa que fica **acima** de todo o estoque de montagem —
e nem o motor vivo nem o protótipo a freiam.

**Menor conserto** (nenhuma medição nova além da publicada aqui): (a) acrescentar à §4.1 a linha que
falta — em `executando`/`reivindicada` o contador de `despertar.js:1111-1112` **enche** e mesmo
assim não freia, e é ali que o diagnóstico de `OP-626` está certo; (b) trocar "descartada por
medição" por "não aplicável à instância medida, e a classe segue viva"; (c) escrever no critério de
morte de `T-161` que instalar o protótipo **não** fecha `OP-626`, para que a oportunidade não seja
encerrada como resolvida.

### 2. `menor` — o protótipo alarga `atoresQueBateram` sem declarar

`atoresQueBateram` seleciona por `if (!t.recusa)`. A linha nova do protótipo é
`{"ator","estado","recusa_de_reserva":"<CODIGO>"}` e **não** tem o campo `recusa`, então ela passa
a contar como "bateu". Isso muda o valor de `tentativasSemProgresso` (diagnóstico na ordem) e,
em princípio, o de `atoresQueBateram(dir, "bloqueada")`, que **não** é diagnóstico: ele porteia
dois degraus (`despertar.js:757-758` e `954-955`).

**Impacto hoje: zero, e conferi** — os degraus que leem a chave `bloqueada` servem com
`proximo_estado: null`, então nenhuma linha `recusa_de_reserva` é gravada com `estado:
"bloqueada"`, e nas 262 rodadas que rodei nesta revisão nenhuma apareceu. É acoplamento não
declarado, não defeito observado.

**Menor conserto:** marcar a linha nova com um campo que `atoresQueBateram` ignore, ou prender o
comportamento com um caso na suíte — o critério de morte de `T-161` já exige a suíte verde e este
é o ponto que ela não cobre (ver *O que não caiu*, item 4).

### 3. `menor` — o número central é contingente a uma porta e a atores inertes, e o controle apareceu sozinho durante esta revisão

Mesma ferramenta, mesmo motor **vivo**, sem conserto nenhum, duas cópias da fila real tiradas com
uma hora de diferença:

| cópia | estado de `T-159` na cópia | ordens distintas em 40 rodadas | maior corrida | reservas recusadas |
|---|---|---|---|---|
| A (propostas **pendentes**) | `resultado_entregue` | **1** | **40** | **40** |
| B (propostas **decididas** por `agente-1`) | `em_revisao` | **40** | **1** | **0** |

O que separa "fila congelada" de "fila andando" não é o motor: é **um ato de um ator**, e a
própria ordem nomeia o comando que o faz. §8 declara esse limite com todas as letras, e por isso
isto é `menor` e não `maior`. O que não carrega o limite é o **título** da entrega ("a fila real
repete a mesma ordem 160 de 160 rodadas") e o texto da proposta que virou `Z-053`/`OP-632`, que
repete "160 de 160, motor vivo, zero linhas de telemetria" sem a ressalva. Número solto viaja; a
ressalva fica.

**Menor conserto:** levar a ressalva da §8 para o título e para o corpo do item encaminhado — "160
de 160 **com atores que não agem**; com a porta liberada, 40 de 40 ordens distintas no mesmo
motor".

## Explicação rival

**A rival mais barata do "160 de 160" é: uma outbox sem decisão, e não um defeito de desenho da
escada.** Ela produz o mesmo número sem nenhuma hipótese sobre freio, telemetria ou faixa: a porta
`PROPOSTAS_PENDENTES` recusa, a ordem volta idêntica, e a fila congela. Testei-a e ela **explica a
cópia A inteira**: liberada a porta, a cópia B deu 40 ordens distintas com o motor vivo intocado.

**Ela não sobrevive como explicação completa, e é por isso que o achado da entrega procede.** Duas
coisas a derrubam, ambas medidas por mim:

1. **o fluxo não aprende com a recusa.** Depois das 40 rodadas da cópia A, o arquivo
   `T-159/tentativas.jsonl` **não existe**. Um segundo ator não tem como saber que o primeiro já
   colheu a mesma recusa — o custo se repete por construção, não por azar;
2. **a repetição também acontece com telemetria cheia.** Na raiz de `executando` (achado 1) as 8
   rodadas gravaram 8 linhas e serviram a mesma ordem 8 vezes. Se a causa fosse só "a porta
   recusa", esse caso não existiria.

Registro ainda que a rival de `RC-T-159` — *"qualquer intervenção que retire `T-127` da faixa
produz a mesma tabela da §6"* — **procede, e minha corrida a corrobora**: reproduzi a tabela da §6
com o protótipo sobre uma pasta diferente (`T-159` no lugar de `T-127`) e o resultado é o mesmo,
o que é exatamente o que se espera de uma rival que não depende de qual pasta é.

## O que não caiu

Ataquei a entrega e **o núcleo não caiu**. O que sobreviveu, tudo medido por comando meu:

1. **o fenômeno não é artefato de `T-127`.** Cópia integral da fila real (`cp -r research/tarefas`,
   141 MB, 161 pastas), 40 rodadas de ator inédito, motor vivo: `ordens_distintas: 1`,
   `maior_corrida_da_mesma_ordem: 40`, `rodadas_com_reserva_recusada: 40`, `ordem_mais_servida:
   ["T-159 | revisor-critico | resultado_entregue", 40]`. A entrega mediu 160 de 160 sobre `T-127`;
   eu medi 40 de 40 sobre **outra pasta**, com a mesma porta. A premissa é robusta à troca de
   instância;
2. **o mecanismo da §3.1 é verdadeiro no código vivo, e eu li as duas linhas.**
   `registrarTentativa` só é chamada dentro de `if (ordem.tarefa && !ordem.proximo_estado)`
   (`despertar.js:1391` e `1432`); o ramo que trata reserva recusada grava `ordem.reserva_recusada`
   e faz `break` sem tocar no ledger (`despertar.js:1456-1461`). A prova empírica bate com a
   leitura: depois de 40 recusas, `T-159/tentativas.jsonl` **não existe** — nem no repositório
   real, nem na cópia;
3. **a medição do conserto (§6) reproduz.** Cópia da fila com a porta ainda fechada, 40 rodadas com
   o protótipo: `ordens_distintas: 39`, `maior_corrida_da_mesma_ordem: 2`,
   `rodadas_com_reserva_recusada: 2`, e o ledger de `T-159` com exatamente duas linhas novas
   `{"recusa_de_reserva":"PROPOSTAS_PENDENTES"}` — o freio armou na terceira rodada. O censo da
   cópia foi de `contexto_pendente 13` + `criada 18` para `contexto_pendente 1` + `criada 6` +
   `montando_contexto 24`: **24 pastas andaram, contra 0 no motor vivo**. A entrega publicou 28; a
   diferença é a fila ser outra, não a medida;
4. **fechei o limite que a própria entrega declarou, e o resultado é favorável a ela.** §8 diz que
   o protótipo *"não rodou contra a suíte"*. Redirecionei o `require` de
   `research/ferramentas/despertar.js` para o protótipo por um preload de `Module._resolveFilename`
   (conferido: `require.resolve` devolve o caminho do protótipo) e rodei
   `node --test research/testes/operacao.test.js`: **182 testes, 182 `pass`, 0 `fail`** — mesmo
   número da linha de base sem o preload —, incluindo `OP-099/OP-514: historico sem progresso nao
   vira ordem impossivel de diretor` e `esgotamento: nao esconde a fila servivel, chega ao diretor
   e nao se realimenta`. **A ausência de teste não é defeito de mérito**: o limite era real, custou
   um comando, e a resposta sustenta o protótipo. Ressalva que fica: nenhum caso da suíte exercita
   `recusa_de_reserva`, então verde significa "sem regressão", não "coberto";
5. **a anomalia da §7 procede, e não é escopo evitado.** Medi as duas faixas que ela cita, por
   caminho próprio: (a) 120 rodadas com o protótipo sobre a minha cópia, depois de o estoque de
   montagem drenar — **112 de 120** na mesma tripla `T-128 | diretor | montando_contexto`, com
   `tipo_ordem: escalada_esgotamento` (a entrega publicou 113 de 120); (b) raiz sintética com três
   pastas em `montando_contexto`, motor **vivo**, 6 rodadas — **6 de 6** na mesma ordem
   `LAB-CRIVAGEM-KUMMER-ALTAS-DIMENSOES | diretor | aberta`. Consertar uma faixa promove mesmo a
   seguinte a gargalo, e isso não é desculpa para não instalar: é medição que se reproduz;
6. **a §4.1 está certa sobre `montando_contexto`, e a revisão adversarial que apontou essa faixa
   está errada para ator inédito.** Na cópia B, motor vivo, 40 rodadas: cada pasta servida em
   `montando_contexto` aparece **uma única vez** na distribuição — a posse barra o segundo ator e a
   seleção segue para a próxima candidata;
7. **a §4.2 está correta.** Reli os sete eventos de `research/tarefas/T-127/eventos/`:
   `contexto_pronto` de `2026-09-02T00:13:51.606Z` a `2026-09-06T14:09:07.422Z` são `395715816` ms
   = **`contexto_pronto_horas=109.921`**, e `executando` durou `14:10:01.096Z → 14:27:23.905Z` =
   `executando_ms=1042809`, `executando_min=17.380`. A
   correção que a entrega faz em `OP-626` — a parada não foi reivindicação abandonada — procede, e
   a janela em que `OP-626` mediu foi esse transiente;
8. **os artefatos batem.** Recalculei os cinco `sha256` LF publicados e todos conferem
   (`despertar-com-freio.js` `0a787d68…`, `rodadas-V1` `1cfa3ab2…`, `rodadas-V2` `2877e5bb…`,
   `rodadas-V5` `9e5a5d74…`, e `despertar.js` `2430084a…` com `93090` bytes). `git status` sobre
   `research/ferramentas/despertar.js` volta vazio: o motor vivo está intocado. Recontei os cinco
   JSON entregues linha a linha e **todos os resumos publicados se derivam das linhas**, com a
   única exceção que a §8 já declara (o contador obsoleto de `rodadas-V2.json`, publicado `2`,
   valor correto `0` — recalculei e é `0`);
9. **as portas do repositório estão como a §8.2 diz.** `npm test`: `tests 302`, `pass 300`,
   `fail 0`, `skipped 2`, exit 0. `npm run research:preflight`: falha com **um** erro,
   `research/evidencias/brain/C-020/evidencia.md`, que não é da entrega nem meu — não consertei e
   não apaguei;
10. **pergunta 10 (seleção de fontes).** Li as exclusões de `bundle/prova-contexto.md`. Duas
    afirmam ausência sobre corpora inteiros — *"nenhuma outra [oportunidade] cita `despertar.js:1111`
    nem `tentativasSemProgresso`"* e a exclusão de `research/revisoes/` — e as duas são **herdadas
    de `OP-626`**, não conferidas pela entrega. Conferi as duas por busca própria sobre
    `research/`: `tentativasSemProgresso` aparece em 13 arquivos, todos do próprio `T-159`, de
    `OP-626`, do motor e de bundles congelados; **nenhum** em `research/revisoes/` e nenhum em outra
    oportunidade. As afirmações são verdadeiras. Registro, sem transformar em achado, que a
    exclusão em bloco de `research/zeladoria/` deixou fora `Z-047` (`promovida`, 2026-09-03), que
    já enuncia o mesmo desenho de freio e já mediu "os degraus de lab nunca são alcançados" — mas
    `OP-581`, que nasceu de `Z-047`, **está** no bundle e é citada, então nenhum precedente ficou
    escondido e nenhuma reivindicação de ineditismo foi feita sobre ele;
11. **pergunta 3 (gate de tautologia) não se aplica** — não há fórmula fechada sobre quantidade
    aritmética nesta entrega.

**Alcance.** O achado 1 reduz o **escopo do conserto** (ele cobre uma das duas classes de fome
medidas nesta casa, não as duas). Os achados 2 e 3 são dívida de declaração. **Não invalidam** a
medição do defeito, a identificação da causa no código vivo, a correção factual de `OP-626`, nem o
protótipo, que passa a suíte inteira. É parcial, não total — e a parte que fica de pé é a maior.

## Oportunidades

**Nenhuma oportunidade nova, e digo por quê.** A lacuna de cobertura do achado 1 é do mesmo
mecanismo que já está enfileirado três vezes — `T-161` (instalar o freio), `Z-053`/`OP-632`
(nenhuma faixa da escada freia) e `OP-630` (a espera em `contexto_pronto` que ninguém mede). Abrir
um quarto item sobre a mesma linha seria duplicata; o lugar do achado é o **critério de morte de
`T-161`**, que hoje não diz que instalar o protótipo deixa `executando` e `reivindicada` sem freio.

Registro, sem virar achado porque não é defeito desta entrega:

- `research/tarefas/T-108` está em `executando` com lease de `agente-2` expirando em
  `2026-09-06T18:33:55.209Z`. Se não for renovada, a fila real ganha a instância exata de `OP-626`
  numa faixa acima de todo o estoque de montagem, e o conserto proposto não a alcança. Isto é
  observação com prazo, não pedido de experimento novo;
- `npm run research:preflight` segue falhando por `research/evidencias/brain/C-020/evidencia.md`
  (`R2` onde o validador exige `R3`), arquivo não rastreado e de outro ator. Conferido e não
  tocado, conforme `DESPERTAR.md` §6;
- as três propostas da outbox foram decididas por `agente-1` nesta mesma rodada (papel §12), antes
  de eu chegar ao arquivo. Não as redecidi e não as revi: o canal já estava fechado, e reabrir
  decisão de outro ator não é ato deste papel.
