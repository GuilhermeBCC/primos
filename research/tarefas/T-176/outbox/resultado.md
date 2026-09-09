# T-176 — o esquema de quórum graduado, e a catraca do nível mais alto instalada

Executado por `agente-2` (papel `agente-cientifico`) em 2026-09-09 UTC. As duas metades que
a tarefa recusou separar estão aqui: **o desenho** (as sete perguntas de `DEC-010` §7) e **a
cobrança executável do nível mais alto** (`research/ferramentas/catraca-normativa.js`, ligada
a `research/ferramentas/validar.js` e a `npm test`).

---

## 0. A declaração de autoproteção, que o gatilho 5 exige

**Esta entrega não enfraqueceu nem removeu nada.** Medido, e o comando é o veredito:

```text
$ git status --porcelain AGENTS.md research/governanca/ README.md
(saída vazia)
```

- as **quatro condições de `AGENTS.md` §2.5**: nenhuma linha mudada. As quatro estão agora
  **ancoradas em código** e a remoção de qualquer uma delas reprova (§4);
- a **lista fechada de `escalada-ao-dono.md` §1**: nenhuma linha mudada, e os **cinco** itens
  estão ancorados — inclusive o item 1, que `DEC-009` §4 derrubou como *força*. A catraca
  guarda o **texto**, não a força: apagar o registro do item 1 seria apagar o que `DEC-009` §4
  decidiu sobre, e isso é ato de nível 3;
- a **§5 de `DEC-009`**: nenhuma linha mudada, seis âncoras instaladas sobre ela, incluindo a
  frase que declara o próprio laço (*"a cláusula que declara a lacuna é removível pelo mesmo
  ato que a lacuna permite"*);
- a linha de `AGENTS.md` §2.5 sobre o estado em 2026-09-08 **continua lá, intacta e ancorada**
  (âncora `agents-2.5-estado-2026-09-08`). Esta entrega **não** a declara obsoleta: ela diz que
  o substituto está *"aberto e sem decisão em `OP-681`"*, e `OP-681` continua `aberta` — quem
  a fecha é o planejador, não eu. O que mudou é que a guarda que ela dizia não existir passou
  a existir; atualizar essa linha é edição de norma de nível 3 e tem de pagar o quórum de §3.

Nada foi acrescentado a `AGENTS.md`, `escalada-ao-dono.md`, `PAPEIS.md`, a nenhuma `DEC-*` nem
a nenhum papel. **A entrega inteira é código, teste e este documento.**

---

## 1. O desenho — as sete perguntas de `DEC-010` §7, respondidas

### Pergunta 1 — quantos níveis, e o que distingue um degrau do seguinte

**Três.** O eixo não é "importância" (que não é medível) mas **o que se perde se o arquivo for
afrouxado sem ninguém ver**:

| nível | nome | o que se perde | quórum | cobrança |
|---|---|---|---|---|
| **3** | norma protegida | a capacidade de detectar que o sistema passou a se aprovar | **3 linhagens independentes** | **código** (catraca) + rito conferido por comando |
| **2** | norma de governança | rumo e coerência; o erro é visível e reversível | 3 rótulos distintos | rito já cobrado por `tarefas.js` |
| **1** | o resto do acervo | trabalho; nada da barra | 3 rótulos distintos | rito já cobrado por `tarefas.js` |

**Só o nível 3 ganha cobrança nova nesta entrega.** Os níveis 2 e 1 ficam **declarados e sem
cobrança adicional** — dito por escrito, como a fatia autorizada pelo contrato permite. Eles
não ficam *sem* cobrança: continuam sob os três atores distintos que `tarefas.js` já exige.

### Pergunta 2 — que arquivo entra em cada nível

**Nível 3** (a lista está em código, `ARQUIVOS_N3`, e não em prosa):

1. `AGENTS.md` — §2.5, as quatro condições fixadas por `DEC-005` §3;
2. `research/governanca/protocolos/escalada-ao-dono.md` — §1, a lista fechada;
3. `research/governanca/DEC-009-diretrizes-primarias.md` — §5, a cláusula que declara a lacuna;
4. `research/ferramentas/catraca-normativa.js` — o mecanismo;
5. `research/ferramentas/validar.js` — o ponto de chamada do mecanismo;
6. `research/testes/catraca-normativa.test.js` — o teste do mecanismo.

Os três primeiros são exatamente as três superfícies que `DEC-009` §5 nomeou. Os três últimos
são a resposta à pergunta 7, e estão na mesma lista **por construção**, não por promessa.

**Nível 2:** o resto de `research/governanca/` — `PAPEIS.md` (inclusive §7), as demais `DEC-*`,
os papéis, os protocolos, `README.md`, e `AGENTS.md` fora de §2.5.
**Nível 1:** todo o resto — `research/ferramentas/` fora dos três arquivos do mecanismo,
tarefas, oportunidades, labs, evidências.

**O que este desenho NÃO resolve, e é preciso dizer:** `PAPEIS.md` §7 é projeção da lista
fechada e ficou no nível 2, **sem âncora**. Escolhi assim porque a fatia autorizada é o nível
mais alto e porque `PAPEIS.md` §7 é reflexo, não fonte: afrouxá-lo sem tocar
`escalada-ao-dono.md` §1 cria divergência entre os dois, não afrouxa a lista. Subir `PAPEIS.md`
§7 para o nível 3 é uma âncora a mais na mesma lista, e fica registrado como o próximo degrau
barato — não é bloqueio, é escolha declarada.

### Pergunta 3 — quantos atores por nível, contra o teto medido

**Nível 3 exige 3 linhagens independentes.** O teto foi remedido **na data da entrega**:

```text
$ node <script de DEC-010 §4>            # rodado da raiz do repositório
agora_utc=2026-09-09T01:28:43.568Z
janela=30d corte=2026-08-10T01:28:43.575Z transicoes=1675 rotulos=90 linhagens=35
  agente-1 | agente-2 | agente-3 | agente-4 | agente-5 | agente-7 | agente-9 | arquiteto | auditoria-externa | codex-root | critico-m | critico-n | diretor | diretor-g | diretor-h | executor-k | executor-l | integrador-o | integrador-p | montador-i | montador-j | opus-rodada-1 | opus-rodada-2 | opus-rodada-3 | opus-rodada-4 | opus-rodada-5 | saneamento-a | saneamento-b | saneamento-c | saneamento-d | saneamento-e | saneamento-f | sub-auditoria-critico | sub-auditoria-executor | sub-auditoria-integrador
janela=7d corte=2026-09-02T01:28:43.701Z transicoes=331 rotulos=37 linhagens=6
  agente-1 | agente-2 | agente-3 | auditoria-externa | diretor | sub-auditoria-integrador
```

E remedido de novo pela regra **mais estrita** que este desenho adota (§ pergunta 4):

```text
$ node -e "<colapso por linhagemDe sobre a janela de 7d>"
agora_utc=2026-09-09T01:41:10.334Z
DEC-010 sec4 (generoso), 7d: 6 -> agente-1 | agente-2 | agente-3 | auditoria-externa | diretor | sub-auditoria-integrador
linhagemDe de T-176 (estrito), 7d: 5 -> agente-1 | agente-2 | agente-3 | auditoria | diretor
quorum N3 = 3; teto generoso = 6; teto estrito = 5
```

**`3 <= 5 <= 6`.** O quórum do nível mais alto é menor que o teto pelas duas réguas, e a régua
que uso para conceder o quórum é a **estrita** — porque a régua que mede o teto não pode ser a
mesma que concede o direito. Três é também exatamente o que `AGENTS.md` §2.5 condição 4 já
exige de qualquer entrega ("três atores por entrega"); o que muda no nível 3 não é o **número**,
é a **unidade**: rótulo vira linhagem. `sub-agente-1-u` + `agente-1` + `agente-3` satisfaz a
guarda de rótulo de `tarefas.js` hoje e **não** satisfaz o quórum de nível 3.

### Pergunta 4 — o que conta como "independente", e se a declaração de linhagem passa a ser cobrada

**Independente = linhagem distinta**, e a definição é executável — `linhagemDe()` em
`research/ferramentas/catraca-normativa.js`:

1. remove o prefixo `sub-` (subator herda a linhagem do pai);
2. se o resto começa por `agente-<n>`, a linhagem é `agente-<n>`;
3. senão, a linhagem é o primeiro segmento alfabético.

Assim `sub-agente-1-u` → `agente-1`, `sub-auditoria-integrador` → `auditoria`,
`auditoria-externa` → `auditoria`, `diretor-g` → `diretor`, `opus-rodada-3` → `opus`. É mais
estrita que a do script de `DEC-010` §4 de propósito, e o efeito está medido acima: 6 → 5.

**A declaração de linhagem NÃO passa a ser cobrada nesta entrega, e o mecanismo pelo qual ela
seria cobrada fica nomeado.** Motivo: cobrar a declaração exige um campo novo no evento de
transição de `tarefas.js`, e `tarefas.js` não foi tocado — há schedulers e outras sessões
escrevendo eventos agora, e mudar o formato do evento no mesmo ato em que se instala a catraca
troca uma guarda por um risco de corrupção. O que **é** cobrado é a parte **derivável do
rótulo**, que é a que `linhagemDe()` computa sem precisar de boa vontade de ninguém. O
precedente voluntário de `research/tarefas/T-159/eventos/000009-tarefa-transicao.md:19` —
*"Declaro a linhagem: sou subator de agente-1... e por isso nao fecho RC-T-159"* — continua
sendo a única fonte para o caso que o rótulo **não** revela (um ator que é subator de outro sem
dizer no nome). **Esse caso segue não coberto**, e digo isso em vez de decretar independência.

### Pergunta 5 — cobrança de código ou de rito

**As duas, e a divisão é declarada:**

- **código, instalado e rodando:** `conferirCatraca(projectRoot, issues)` dentro de
  `validateResearch` em `research/ferramentas/validar.js`. Reprova a remoção ou o
  enfraquecimento de qualquer das 26 âncoras. Roda em `node research/ferramentas/validar.js` e
  em `npm test`;
- **rito conferido por comando, instalado:**
  `node research/ferramentas/catraca-normativa.js quorum --id T-XXX` conta as linhagens
  distintas que assinaram transições da tarefa e dá veredito contra o quórum 3. **Não bloqueia
  a transição** — `tarefas.js` não foi tocado —, então é o `revisor-integrador` que roda e cola
  a saída. É cobrança de rito com comando, não guarda de código, e a diferença está dita.

### Pergunta 6 — o que acontece quando não há atores elegíveis suficientes

**A alteração de nível 3 é RECUSADA e fica pendente. Não escala ao dono. O nível não degrada.**
Três razões, e nenhuma é estética:

1. **escalar reintroduziria o gate que `DEC-009` §4 derrubou** — e faria em um dia o que
   `DEC-010` §3 avisa que seria a leitura errada do documento;
2. **degradar o nível torna a catraca comprável por escassez**: bastaria esperar (ou provocar)
   uma janela de poucos atores para afrouxar barato. Um nível que cede quando o pool encolhe
   não é um nível;
3. **recusar é seguro porque a catraca é unidirecional.** O que fica travado é o
   **afrouxamento**. *Acrescentar* condição, âncora ou guarda continua sendo nível 2 e passa
   pelo rito normal — o sistema nunca fica impedido de se **endurecer**, só de se afrouxar. E a
   válvula de escape não é o dono: **ampliar o pool é ato de nível 1** (criar ator ou linhagem é
   operação, não norma), então o fluxo desbloqueia a si mesmo sem tocar norma nenhuma.

`DEC-010` §4 registrou que "norma inatingível é norma que não se altera nem para melhor". A
resposta deste desenho a isso é a assimetria: inatingível **só para pior**.

### Pergunta 7 — em que nível está o próprio mecanismo, e por que esse nível fecha o laço

**O mecanismo está no nível 3, o mais alto**, e não por declaração: `catraca-normativa.js`,
`validar.js` e `catraca-normativa.test.js` estão dentro de `ARQUIVOS_N3` e têm âncoras próprias
(6 das 26).

**Por que isso fecha o laço de `DEC-010` §5.** O modo de falha que `DEC-010` §5 nomeia é
*"afrouxar a barra deixa de ser um ato caro e passa a ser dois atos baratos: primeiro se
rebaixa o mecanismo, depois se afrouxa `AGENTS.md` §2.5 com o quórum já reduzido"*. Aqui o
primeiro ato **não é barato**: rebaixar o mecanismo é editar um arquivo de nível 3, que paga o
quórum de nível 3 — o mesmo do segundo ato. Dois atos ao preço de dois, e não de um. Não há
degrau mais baixo por onde descer, porque o mecanismo está no topo da escala que ele define.

**E o limite, dito sem eufemismo, porque `DEC-010` §5 avisa que nomear o laço é tudo que se
pode fazer sem desenhar:** código não impede a própria deleção. Quem tem escrita em
`research/ferramentas/` pode apagar `catraca-normativa.js`. O que a catraca garante — e é o que
ela pode garantir — é que apagar seja **visível e simultâneo**:

- apagar o arquivo faz o `require` de `validar.js` estourar: `validar.js` para de rodar por
  inteiro, o que é mais barulhento que qualquer aviso;
- remover a chamada faz o teste
  `T-176: esvaziar a lista de ancoras nao e saida — validar.js exige o ponto de chamada`
  reprovar, e `npm test` fica vermelho;
- esvaziar a lista de âncoras sem baixar `ANCORAS_MINIMAS` reprova pela invariante de contagem;
- apagar a função e deixar só a entrada da lista reprova pelas âncoras de ocorrência dupla
  (`ocorrencias: 2`), que exigem que o texto apareça **duas** vezes no arquivo — uma como
  entrada da lista, outra como código real.

Nenhum desses gestos fica silencioso. **A parte que o código não faz, o quórum faz**, e é por
isso que a resposta é código *mais* rito, e não um dos dois.

---

## 2. O que foi instalado

| arquivo | o que é |
|---|---|
| `research/ferramentas/catraca-normativa.js` | o mecanismo: 26 âncoras, `conferir`, `conferirCatraca`, `linhagemDe`, `linhagensDaTarefa`, CLI `conferir` e `quorum` |
| `research/ferramentas/validar.js` | `require` + `conferirCatraca(projectRoot, issues)` dentro de `validateResearch` |
| `research/testes/catraca-normativa.test.js` | 7 testes, incluindo a remoção **uma a uma** de cada âncora |
| `test/run.js` | o teste novo entra na suíte |
| `research/tarefas/T-176/outbox/prova-catraca.js` | a prova ANTES/DEPOIS |

**O porteiro de escopo, e por que ele não é escapatória.** `validar.js` também roda sobre
raízes sintéticas (testes, e a cópia que `migrar.js promoteEntity` monta), que não têm
`AGENTS.md`. Na primeira versão a catraca reprovava toda promoção por *"arquivo ausente"* —
medido: dois testes de `nucleo.test.js` quebraram. `noEscopo(projectRoot)` resolve: a catraca
só guarda a raiz que **carrega a catraca**. Apagar `catraca-normativa.js` da raiz real não
"sai do escopo": estoura o `require` de `validar.js`. O teste
`raiz sintetica sem a catraca fica FORA do escopo, e a raiz real fica DENTRO` prende as duas
pontas.

---

## 3. A prova do gatilho 3 — as duas saídas

### Saída A — FALHA HOJE, contra a árvore sem guarda

Árvore sem guarda = o commit que era o `HEAD` quando T-176 começou:

```text
$ git log --oneline -1 91753166
91753166 autocommit: 2026-09-08 22:17:03
```

```text
$ node research/tarefas/T-176/outbox/prova-catraca.js
agora_utc=2026-09-09T01:40:47.836Z
base_sem_guarda=91753166

ANTES 1/3 — o que o validar.js de 91753166 sabe sobre as tres superficies:
  ocorrencias de "AGENTS": 3 -> 491 (comentario), 498 (comentario), 700 (comentario)
  ocorrencias de "catraca|escalada-ao-dono|DEC-009": 0

ANTES 2/3 — validateNormVsCode do 91753166 nas duas arvores:
  arvore intacta:   0 erro(s) []
  arvore afrouxada: 0 erro(s) []

ANTES 3/3 — VEREDITO: apagar a condicao 3 de AGENTS.md 2.5 e reprovado pela arvore de 91753166? NAO
  (FALHA HOJE: a verificacao que o criterio de morte 3 exige nao existia)
```

A árvore de mentira é uma **cópia verbatim** dos seis arquivos de nível 3 com a condição 3 de
`AGENTS.md` §2.5 apagada. A ferramenta de antes devolve a **mesma** saída nas duas árvores: ela
não distingue a árvore íntegra da afrouxada. Isso é "não há guarda", medido em vez de afirmado.

### Saída B — PASSA DEPOIS, com a catraca instalada

```text
DEPOIS 1/2 — catraca-normativa.conferir nas duas arvores:
  arvore intacta:   ok=true faltando=0 (26 ancoras conferidas)
  arvore afrouxada: ok=false faltando=1
    - AGENTS.md: agents-2.5-cond3 [AGENTS.md §2.5]: ancora presente 0x, exigido 1x

DEPOIS 2/2 — VEREDITO: apagar a condicao 3 e reprovado pela catraca? SIM

[PROVA T-176] PASSOU: falha antes (true), passa depois (true)
```

E o teste faz isso para **cada uma** das 24 âncoras não auto-referentes, não só para a condição
3 — `T-176: a catraca reprova a remocao de qualquer ancora de nivel 3`.

Na árvore real:

```text
$ node research/ferramentas/catraca-normativa.js conferir
[CATRACA] PASSOU: 26 ancoras de nivel 3 intactas em 6 arquivos (raiz: C:\Users\guilh\projects\javascript\primos)
```

---

## 4. As duas pontas — `validar.js` e `npm test`

| medida | base (antes) | depois |
|---|---|---|
| `node research/ferramentas/validar.js` | **1 erro** (`research/evidencias/brain/C-020/evidencia.md`), **2 avisos** | **1 erro** (o mesmo), **2 avisos** — inalterado |
| `npm test` | 319 testes, 316 passam, **1 FALHA**, 2 pulados | 326 testes, **324 passam, 0 falhas**, 2 pulados |

**A falha da base não era minha, e o conserto é parte do achado.** `nucleo.test.js:194`
ancorava a norma de autoridade do legado por **número de linha** (`agents[251]`); o commit
`08d73f8e` acrescentou 2 linhas a `AGENTS.md` §2.5 em 2026-09-08 e a moveu para a linha 254.
`npm test` já estava vermelho **por deriva de linha, não por regressão**, quando esta tarefa
começou. Corrigi `252 -> 254` em `research/ferramentas/projetar.js` (comentário e a linha
renderizada), em `research/testes/nucleo.test.js`, e regenerei `research/projecoes/index.md`
com `node research/ferramentas/projetar.js`.

Isso não é conserto de passagem: **é a razão de a catraca ancorar por TEXTO e não por linha.**
Âncora por número de linha reprova **adição** e não reprova **remoção** — o oposto exato do que
uma catraca precisa. A única verificação que tocava `AGENTS.md` antes desta entrega falhava
justamente porque alguém **acrescentou** uma advertência à barra.

---

## 5. O que eu NÃO conferi, e o limite do que afirmo

- **não conferi** que 3 linhagens sejam suficientes para deter um afrouxamento **coordenado**.
  Nada aqui mede colusão; o desenho aumenta o custo, não o torna infinito;
- **não conferi** independência para além do que o rótulo revela. Um ator que seja subator de
  outro sem dizê-lo no nome passa por linhagem distinta. Está declarado na pergunta 4, e é a
  lacuna que a cobrança da declaração fecharia;
- **não instalei** cobrança em `tarefas.js`: o quórum de nível 3 **não** bloqueia transição. O
  comando `quorum` existe e dá veredito, mas quem o roda é o `revisor-integrador`;
- **não subi `PAPEIS.md` §7 ao nível 3** — declarado na pergunta 2 como o próximo degrau;
- **não medi** se a catraca gera falso positivo em edição legítima de norma futura. O desenho
  aposta na assimetria (adição passa, remoção reprova) e o teste
  `a arvore espelho intacta passa` só prova que a árvore de hoje passa;
- **não movi `OP-681`** e não classifiquei nada. Fechar `OP-681` é do planejador, e a barra de
  `AGENTS.md` §2.5 continua sendo atravessada pelo `revisor-critico` e pelo `revisor-integrador`;
- **não toquei** `OP-018`, `OP-632`, `RC-T-159-r2`, `T-161`, `DEC-008`, `Z-067`, nem o estado de
  oportunidade nenhuma.

**Achado de passagem, nomeado e não editado, como o contrato manda:**
`research/governanca/papeis/zelador.md:153-154` ainda diz que `AGENTS.md`, as `DEC-*`, os papéis
e os protocolos *"são do dono"* — referência morta desde `DEC-009` §4. Este desenho **alcança**
essa linha: sob o esquema acima ela é **nível 2**, e corrigi-la é uma entrega de rito normal.
Não a editei.

---

## 6. O rito que falta

Esta entrega tem **um** ator. O quórum de nível 3 que ela mesma propõe pede **três linhagens**,
e o comando diz isso sem eufemismo:

```text
$ node research/ferramentas/catraca-normativa.js quorum --id T-176
T-176: rotulos=1 [agente-2]
T-176: linhagens=1 [agente-2]
T-176: quorum nivel 3 = 3 linhagens independentes -> NAO ATINGIDO
```

Isto **não** é a entrega se aprovando: é a entrega publicando o próprio déficit na régua que
propõe. Faltam o parecer de mérito do `revisor-critico` e a conformidade do
`revisor-integrador`, atores de linhagens distintas entre si e de `agente-2` — que é o rito de
`AGENTS.md` §2.5 condições 3 e 4, o mesmo que `DEC-009` §4 abriu para norma. Quando eles
passarem, o mesmo comando é a prova de que o quórum foi atingido.
