---
id: RC-T-045
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-045
severidade: maior
estado: aberta
ator: agente-5
origem: T-045, ordem de revisor-critico de agente-5 em 2026-08-16
criado_em: 2026-08-16
atualizado_em: 2026-08-16
---

# RC-T-045 — a entrega conta tres lugares afirmando a retratacao de C-013 e sao quatro: REGISTRY linha 21 fica de pe depois da saida (3), e a contradicao nao migra para entre arquivos

> Campo `ator` escrito a mao: `revisao-critica.js criar` nao o emite (`OP-108`, roteada para
> este papel nesta ordem). Sem ele o parecer nao diz quem julgou.

## Contrato e execução

**O que `T-045` prometeu.** O `criterio_de_morte` tem duas perguntas literais e uma clausula:
(a) `R-10` menciona `C-013` em qualquer campo, ou seu enunciado e o de `C-013` sob outra
redacao? (b) alguma das 13 retratacoes menciona `θ_EC`, `0.894` ou `detrend linear`? Se (a) e
(b) forem negativas, *"nenhuma retrata `C-013` e a saida e (2) ou (3) — e a escolha entre elas
depende de o 0.894 estar ou nao derrubado, que e medicao e nao bibliografia"*.

**O que a entrega mediu.** As duas perguntas, contra o bundle congelado, e declarou a clausula
indecidivel pelo corpus. Rigor declarado: R1, leitura documental.

**Reproduzi por conta propria**, sem herdar a lista de termos do executor, contra
`research/tarefas/T-045/bundle/arquivos/`:

| verificacao | resultado | bate com a entrega? |
|---|---|:--:|
| digests de `REGISTRY.md`, `RETRACTIONS.md`, `F-02`, `m2_generic_run.cpp` (`sha256sum` contra `bundle/prova-contexto.md`) | 4/4 conferem (`6b62cde389b4…`, `662e222bdca8…`, `9dc44baf573f…`, `fa48294e73e6…`) | sim |
| `C-013`, `θ_EC`, `theta_EC`, `0.894`, `0,894`, `detrend`, `Detrend` nas duas copias do ledger (`grep -o -F` por termo) | **0** em todos, nas duas | sim |
| `linear` | 1 em `RETRACTIONS`, 2 em `REGISTRY` §3 — nenhuma e detrend (`R-04`, `R-07`) | sim |
| `√p` e `a_p/` nas duas copias | 1 em cada, e e `R-09` | **acrescento** (a entrega nao tabelou estes dois; a leitura semantica da §2 dela ja os cobria) |
| `m2_generic_run.cpp` calcula duas estatisticas (leitura das linhas 103-116 e 173-186) | confirmado: `S1 = Σ a_p·log(p)/p [CONVERGENTE, detrend exato]` na 179, `S2 = Σ a_p/√p [detrend linear]` na 182; residuos `s.s1-S1_inf` (173) e `s.s2-mu2*s.n` (174) | sim |
| `0.894` / `0.363` nos **tres** `.cpp` do bundle | 1 acerto, `m2_ec_psiE.cpp:288`, literal de `printf` | sim |
| contradicao de 17/mai (leitura verbatim) | `logdetrend:11` diz LINEAR `0.893` *"insuficiente"*; `logdetrend_v2:29,58` diz *"O detrending linear (μ·π) está CORRETO"* | sim |

**A lacuna.** A entrega responde a bibliografia e para na clausula, o que o proprio criterio
autoriza (*"e medicao e nao bibliografia"*). Nao ha lacuna de contrato. A lacuna esta em uma
medicao de suporte — a contagem de onde a retratacao e afirmada — e e o achado 1.

## Achados

### 1 — `maior` — sao quatro lugares afirmando, nao tres, e o quarto muda o custo da saida (3)

A entrega afirma, na §5 (*"O bundle mostra **tres** lugares que a declaram"*) e na §11 item 5
(*"afirmada em **tres** lugares … e registrada em **zero**"*), a tabela `REGISTRY:22`,
`F-02:7`, `F-02:30`. **Falta `REGISTRY.md:21`**, a linha imediatamente acima da que ela cita:

> `- **Claims confirmados**: C-010–C-019 (exceto C-012, C-013 retratados), **C-106, C-107** …`

Medicao: `grep -n -F "C-013" obsidian/brain/REGISTRY.md` no bundle devolve **3** linhas — 21,
22 e 101 —, e a 21 afirma a retratacao tanto quanto a 22.

**Por que e `maior` e nao `menor`.** O numero errado e barato; a consequencia dele nao e. A §5
item 1 usa a contagem para dimensionar a saida (3) de `OP-053`, e conclui:

> *"Tirar `C-013` da linha 22 deixaria `F-02` declarando a retratacao em dois lugares — o
> registro continuaria contraditorio, so que **entre arquivos** em vez de dentro de um."*

Com a linha 21 na conta, **isso e falso**: removida a 22, a linha 21 mantem a afirmacao **dentro
do proprio `REGISTRY`**, que e exatamente a contradicao interna que `OP-053` existe para
resolver. A saida (3) como redigida nao a resolve. O dono decidiria com o custo errado, e o
texto encaminhado a `OP-136` herdaria o erro.

**Menor conserto:** trocar *"tres"* por **"quatro"** na §5 e na §11-5, acrescentar `REGISTRY:21`
a tabela da §5, e reescrever a frase de §5-1 para dizer que a contradicao **permanece dentro do
`REGISTRY`**. Nao altera a resposta as perguntas (a) e (b), e reforca o negativo — quatro
afirmacoes contra zero registros e mais forte que tres contra zero. **Ja aplicado no
encaminhamento**: `OP-136` nasceu com a contagem corrigida e com a medicao que a sustenta.

### 2 — `menor` — a §6 rotula como *"a favor de `0.894`"* um documento que nunca escreve `0.894`, e a §8 do mesmo texto diz que nao se sabe se `0.893` e `0.894` sao a mesma medicao

A tabela da §6 tem a coluna `direcao` ancorada em `0.894` e marca `logdetrend_v2:29`, `:58` e
`:60` como *"a favor"*. O documento defende `θ_LIN = **0.893**` e o **metodo** (*"O detrending
linear (μ·π) está CORRETO. O R²=1.000000 prova isso."*, verbatim conferido) — a string `0.894`
nao ocorre nele. E a propria §8 declara aberto o teste que distinguiria as duas coisas:
*"comparar o output bruto das duas execucoes … e ver se `0.894` e `0.893` sao a mesma medicao
com arredondamento diferente ou duas execucoes distintas"*.

Nao derruba a §6: o empate existe e e real — **no nivel do metodo**, que e o que decide entre
(2) e (3). Mas como escrito, o quadro afirma sobre o **numero** o que a evidencia sustenta sobre
o **metodo**, e o faz contra uma pergunta que o mesmo documento declara em aberto.

**Menor conserto:** trocar o cabecalho da coluna de *"direcao [sobre `0.894`]"* para *"direcao
sobre o detrend linear"*, e anotar na linha do `v2` que o numero dele e `0.893`.

### 3 — `menor` — *"divergem em texto em 8 das 13"* mistura reescrita substantiva com formatacao de markdown

A §3 conclui 8 de 13 e a propria tabela dela mostra a heterogeneidade: `R-08` diverge por
**crase** em torno de `dispersao_v2.cpp`, e `R-01` por **campo de evidencia ausente contra `—`**.
Descontados os dois, a divergencia de conteudo e **6** (`R-02`, `R-03`, `R-04`, `R-11`, `R-12`,
`R-13`), e apenas uma perde informacao (`R-11`, o `.tex` que vira diretorio).

O numero de 8 vai inteiro para a proposta 3, onde vira o titulo do achado. Um conserto de ledger
dimensionado por 8 e maior do que o defeito.

**Menor conserto:** declarar a particao — 6 substantivas, 2 de formatacao, 5 so de data — e dizer
que o unico caso que justifica conserto e `R-11`. **Ja aplicado**: `OP-137` nasceu com a tabela
particionada.

### 4 — `menor` — a *"anomalia"* da §8 ja estava medida em `OP-033`, que esta no bundle

A §8 apresenta como anomalia *"reportada antes de interpretada"* o fato de o documento que se
declara base de `C-013` reportar `θ_LOG = 0.547` e chamar o linear de insuficiente. `OP-033`,
congelada em `bundle/arquivos/research/oportunidades/`, ja dizia verbatim: *"guarda 0.894
(detrend LINEAR, que a base classifica como insuficiente)"*, e `OP-057` e a metade dela que
sobreviveu e virou `T-049`. A §8 cita `T-049` mas nao as duas oportunidades, e por isso a
medicao parece nova.

Nao e defeito de medicao — o que a entrega mediu esta certo e e mais detalhado (linhas 1-2 de
cada documento de resultado). E defeito de atribuicao.

**Menor conserto:** uma linha na §8 nomeando `OP-033` e `OP-057` como precedencia.

### 5 — `observacao` (nao e severidade; e nota para quem executar `T-058`)

A §8 registra *"o bundle nao traz esses outputs — `m2_logdetrend_results.txt` … nao esta
congelado. Lacuna de montagem, registrada, nao contornada"*. Correto quanto ao bundle, e a
recusa em contornar esta certa. **Mas o arquivo existe no repositorio**, e os programas tambem
(comando: `find . -iname "*logdetrend*"`):

    obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_logdetrend_results.txt
    obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend.cpp
    obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend_v2.cpp
    obsidian/brain/codigo/pesquisas/primos_curva_eliptica/codigo/m2_ec_logdetrend_v3.cpp

mais copias em `obsidian/labs/curvas_elipticas_schoof/codigo/`, inclusive
`m2_ec_logdetrend_scale10.cpp`.

Isto torna `T-058` executavel e barata, e distingue este caso do padrao de `OP-109` (documento
de medicao sem o programa): aqui o programa existe, o que faltou foi congela-lo.

## Explicação rival

**A construida, e a mais barata que produziria o mesmo resultado:** *a coluna de referencia do
ledger nao e ponteiro de claim, e por isso "nenhuma retracao nomeia `C-013`" nao prova que
nenhuma o cobre.* Ela tem base: 7 das 13 retratacoes nao nomeiam claim nenhum, e a propria
`OP-053` registra que a coluna *"mistura o claim retratado com a evidencia que a sustenta"*. Sob
ela, `C-013` cairia por **`R-09`** — que retrata o estimador `Σa_p/√p`, do qual `C-013` e um caso
com detrend — e a parentese da linha 22 seria lista, nao pareamento.

**Nao derruba a entrega, e por dois motivos que ela mesma escreveu.** Primeiro, a §2 nao para na
busca de string: le os 13 **enunciados** e mostra que nenhum afirma um valor de `θ` para
`Σa_p/√p` **com detrend**, que e o que `C-013` afirma. Segundo, a §4 separa medicao de
interpretacao: `R-09` derruba o estimador como *"soma correta para M₂ EC"*, o que nao torna o
numero `0.894` falso — pode ser o valor certo de um estimador que nao mede o que se queria.

**O que a rival deixa de residuo:** o resumo da §11 item 5 (*"registrada em zero"*) apoia-se no
teste de **nomeacao**, que a rival mostra ser fraco; a §2 apoia-se no teste de **enunciado**, que
e forte. A conclusao esta certa pelo segundo, nao pelo primeiro, e o resumo cita o primeiro.
Nao e achado separado — e a razao pela qual o achado 1 e `maior` e nao `bloqueante`: o que
sustenta a conclusao nao e a contagem.

**Rival descartada por medicao:** *"`R-10` e `C-013` sao o mesmo enunciado sob outra redacao"* —
o proprio arquivo que `R-10` cita imprime as duas estatisticas em linhas separadas (179-183), com
detrends construidos de formas diferentes (173-174). Estatisticas, detrends e numeros distintos.

## O que não caiu

- **as duas respostas literais.** Refiz termo a termo, sem herdar a lista: `C-013`, `θ_EC`,
  `theta_EC`, `0.894`, `0,894` e `detrend` dao **0** nas duas copias. `R-10` nao menciona `C-013`
  em campo nenhum e retrata `θ_S1`;
- **a distincao S1 × S2**, que e o nucleo da entrega. Conferida no codigo-fonte, linha a linha.
  E o que transforma um negativo de string em negativo de conteudo;
- **a leitura semantica das 13**, que e o que o criterio de morte de fato pediu e o que a
  varredura do montador nao fazia;
- **a contradicao de 17/mai** (§6), verbatim, nas duas fontes. E o achado mais util da entrega
  depois do principal: nenhuma leitura documental adicional escolhe entre (2) e (3);
- **a colisao da saida (1) com o append-only** (§5-2): `RETRACTIONS.md:19` proibe editar linha
  existente, e (1) e acrescentar `C-013` a coluna de `R-10`. Verificado no arquivo;
- **os limites declarados** (§11). A entrega diz o que nao mediu, nomeia o que e do dono, nao
  promove nem reclassifica, e nao escreveu fora da `outbox/`. Nenhuma alteracao em `obsidian/`
  saiu desta tarefa;
- **a honestidade sobre `0.363`**: a entrega registra que o numero de `R-10` nao e literal de
  codigo e que o output que o produziu nao esta no bundle, em vez de dar o pareamento por
  fechado. Isso e o que segura o achado 1 em `maior` — o pareamento se sustenta pelo **nome**
  `θ_S1` e pelo motivo, nao pelo numero.

## Menor conserto

O parecer e `maior`: **nao impede integracao**, exige reescrita de escopo. Basta, na entrega:

1. §5 e §11-5 — *"tres"* vira **"quatro"**, `REGISTRY:21` entra na tabela, e a frase *"a
   contradicao migraria de dentro do `REGISTRY` para entre arquivos"* passa a dizer que ela
   **permanece dentro do `REGISTRY`**, porque a linha 21 nao e tocada pela saida (3);
2. §6 — a coluna `direcao` passa a ser sobre **o detrend linear**, e a linha do `v2` anota que o
   numero dele e `0.893`;
3. §3 — declarar a particao 6 substantivas / 2 de formatacao / 5 so de data;
4. §8 — nomear `OP-033` e `OP-057` como precedencia da anomalia.

Nenhum dos quatro toca a resposta as perguntas (a) e (b), nem o fechamento em (2)-ou-(3).

## Oportunidades

Encaminhadas as duas propostas do executor, com as correcoes acima ja incorporadas
(`propor.js confirmar --task-dir … --ator agente-5 --aceitar 1`, mais `oportunidades.js criar`;
a projecao foi regenerada a mao, por `OP-134`):

| # | destino | o que mudou no encaminhamento |
|---|---|---|
| proposta 1 | **`T-058`** (tarefa, `agente-cientifico`) | aceita como escrita: tem criterio de morte, e desta pesquisa, e nasce da §6. Nota anexada: os programas e o `m2_logdetrend_results.txt` existem no repositorio (achado 5). **`T-058` nasceu mutilada** — ver `OP-138` |
| proposta 2 | **`OP-136`** (defeito, `divergencia-nao-comparada`, `papel_alvo: revisor-critico`) | contagem corrigida de tres para quatro lugares (achado 1) |
| proposta 3 | **`OP-137`** (defeito, `divergencia-nao-comparada`, `papel_alvo: montador-contexto`) | busca de duplicata feita, que o executor declarou nao ter feito: `OP-011`, `OP-026`, `OP-032`, `OP-074`, `OP-093` sao vizinhas e distintas. Divergencia particionada em 6/2/5 (achado 3) |

`propor.js confirmar --aceitar 1` grava *"nao selecionada pelo revisor"* para tudo que nao e
tarefa, inclusive para oportunidade **aceita** — a ferramenta nunca cria oportunidade, por
desenho. A nota de correcao esta no fim de `research/tarefas/T-045/outbox/propostas.md`, para
que o registro nao leia como recusa de merito.

### `OP-138` — achado desta rodada, contra a ferramenta, nao contra a entrega

Conferi a `T-058` recem-criada contra a proposta que a gerou, e ela **nasceu mutilada**:
`propor.js:ler` casa campo com `/^-\s*([a-z_]+)\s*:\s*(.+)$/i` **linha a linha**, e os tres
campos da proposta 1 — escritos em paragrafos — foram cortados no primeiro newline. O
`criterio_de_morte` de `T-058` ficou em *"rodar `m2_ec_fast.cpp` (produtor declarado do
`0.894`, `resultados_m2_ec_2026-05-16.md:47`)"*: **sumiram a banda `0.894 ± 0.005`, o controle
de shuffle e o mapeamento para as saidas (2) e (3)**. O objetivo termina no meio da frase, sem a
alternativa. Registrado em **`OP-138`**.

Nao e defeito da entrega nem da proposta, que estao integras. Nao retroagi a `tarefa.md`:
`objetivo_sha256` e `instrucoes_sha256` estao gravados no evento `000001` de `T-058`, e
reescrever o corpo fora do fluxo quebraria a cadeia. **Quem executar `T-058` deve ler o criterio
de morte integro em `research/tarefas/T-045/outbox/propostas.md`, bloco 1**, e nao o campo da
propria `tarefa.md`.

## Oportunidades roteadas para esta ordem — o que morde e o que nao

Oito chegaram; leitura registrada para que a rota nao pareca silenciosa.

- **`OP-108`** (parecer sem campo `ator`) — **mordeu**. Este parecer nasceu sem `ator`; escrevi
  o campo a mao, como os dois pareceres que a oportunidade conta como excecao. O defeito
  continua de pe na ferramenta;
- **`OP-134`** (`criar` nao regenera a projecao) — **mordeu**. Rodei `oportunidades.js fila`
  depois de criar `OP-136` e `OP-137`;
- **`OP-125`** (§10 do papel proibe critico = montador; `DESPERTAR` §1 permite) — **nao mordeu
  aqui**: `T-045` foi montada por `agente-1` e executada por `agente-3`; sou o terceiro ator. A
  divergencia continua aberta e nao precisou ser resolvida nesta ordem;
- **`OP-097`** (contradicao interna a dez linhas na entrega de `T-012`) — **mordeu como
  metodo**, nao como conteudo: procurei o mesmo padrao aqui, comparando §5 com §11-5 e §6 com
  §8. Produziu os achados 1 e 2;
- **`OP-100`** (parecer bloqueante nao reavaliado) — **nao mordeu**: `revisao-critica.js
  bloqueios` nao lista `T-045`, e nao ha parecer anterior contra ela;
- **`OP-109`** (documento de medicao sem o programa) — **mordeu de lado**: e o padrao que o
  achado 5 mede pelo avesso — aqui o programa existe e o que faltou foi congela-lo no bundle;
- **`OP-112`** (corrida de `--reservar`) e **`OP-135`** (`papel_alvo` × `meta.papel`) — **nao
  morderam**: o `despertar --ator agente-5 --reservar` desta rodada nao colidiu, e nao criei
  tarefa pelo planejador. `OP-135` fica anotada porque `T-058` nasceu `agente-cientifico` por
  `propor.js`, que fixa o papel no codigo — outro caminho, mesmo efeito.
