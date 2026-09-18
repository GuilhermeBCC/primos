---
id: DEC-011
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-09-09
atualizado_em: 2026-09-09
---

# DEC-011 — a publicação fica retida até um problema do milênio resolvido, e o que o caso Navier–Stokes ensina entra no fluxo por portadores

O dono decidiu, em 2026-09-09, por ordem direta, depois de pedir e receber o levantamento do
anúncio da OpenAI de 2026-09-08 sobre Navier–Stokes. **Esta é a fonte da decisão, e é a única.**
O que a medição faz neste documento está separado por etiqueta: `[medição]` é o que foi
conferido neste repositório por comando; `[fonte externa]` é o que foi lido na imprensa e nos
repositórios públicos em 2026-09-09, com o endereço ao lado; `[juízo]` é inferência deste papel,
reversível pelo dono a qualquer momento e sem justificar (`DEC-004` §5).

## 0. Por que este documento é `DEC-011`

Conferido em 2026-09-09, a partir da raiz do repositório:

```sh
find research -name "DEC-*.md" -not -name "*.log.md" | sort
```

Devolvia, antes deste documento, dez — `DEC-001` a `DEC-010` —, três deles fora de `research/governanca/`
(`DEC-001` em `research/governanca/decisoes/`, `DEC-002` em `research/migracao/`, `DEC-003` em
`research/oportunidades/`). **`DEC-011` é o primeiro livre**, tomado pelo caminho de `DEC-009` §0
e `DEC-010` §0: primeiro livre, sem renumerar nada.

## 1. As palavras do dono, verbatim

Extraídas do transcript desta sessão
(`~/.claude/projects/C--Users-guilh-projects-javascript-primos/b09454e3-4e58-43df-990e-25909ccd05d5.jsonl`)
com o script abaixo, salvo em arquivo e rodado com `node`, que lista toda entrada do dono (papel
`user`, não-meta, conteúdo em texto) com o carimbo UTC:

```js
const fs = require("fs");
const T = process.env.T;
for (const l of fs.readFileSync(T, "utf8").split("\n").filter(Boolean)) {
  let o; try { o = JSON.parse(l); } catch { continue; }
  if (!o.message || o.message.role !== "user" || o.isMeta) continue;
  if (typeof o.message.content !== "string") continue;
  console.log(o.timestamp, JSON.stringify(o.message.content));
}
```

Saída, verbatim — três entradas, e só a terceira é decisão:

| UTC | entrada do dono |
|---|---|
| `2026-09-09T12:51:18.650Z` | *"A OpenIA anuciou a resolução de um dos problemas do milenio, busque os detalhes"* |
| `2026-09-09T12:59:52.422Z` | *"quais descobertas podem afetar minha pesquisa direta e indiretamente"* |
| `2026-09-09T13:07:44.031Z` | *"não vamos submeter até ter resolvido um dos problemas do milenio..*<br>*vamos incorporar tudo que aprendemos para o projeto"* |

As duas primeiras são o contexto que a terceira chama de *"tudo que aprendemos"*: o levantamento
do caso (§3) e a leitura do que ele afeta neste projeto (§4). Toda frase deste documento que vá
além dessas palavras é inferência deste papel e está etiquetada `[juízo]` — inclusive na §2.a,
que lê o que "não submeter" alcança.

## 2. O que fica decidido

### 2.a A publicação fica retida — o que o dono disse, e a leitura `[juízo]`

O dono disse *"não vamos submeter até ter resolvido um dos problemas do milenio"*. `[juízo]` Este
papel lê "submeter" como **submeter ou publicar qualquer artefato do projeto** — preprint,
depósito, artigo —, porque a distinção entre submeter a periódico e publicar em repositório não
está nas palavras dele, e a leitura estreita deixaria um arXiv de fora do que ele quis reter.
`[juízo]` Isto é o dono exercendo o item 3 da lista fechada de
`research/governanca/protocolos/escalada-ao-dono.md` §1 — *originalidade final e publicação* —,
que `DEC-009` §6 deixou de pé por ser *"ato para fora do repositório, com o nome do dono"*.
`DEC-009` registrou a dúvida entre a leitura estrita e a leitura por natureza do ato e não a
resolveu; **esta decisão também não a resolve**. `[juízo]` Ela registra que, nesta data, o dono
exerceu a segunda: reteve o ato de publicar e lhe deu uma condição.

### 2.b O que "resolvido" significa para o fluxo `[juízo]`

A diretriz 3 (`DEC-009` §1) exige que a condição seja verificável **pelo fluxo**, senão a
retenção vira espera pelo dono — que é a dependência que a diretriz proíbe. A operacionalização
é esta, e é inferência deste papel:

> um problema do milênio está **resolvido**, para efeito desta decisão, quando existe claim
> `C-NNN` em `research/evidencias/brain/` cujo `## Enunciado-alvo` é o **enunciado oficial** de
> um dos sete Millennium Prize Problems, tal como publicado pelo Clay Mathematics Institute —
> ou um dos casos que **o próprio enunciado oficial** nomeia como suficiente —, e esse claim
> passa as quatro condições de `AGENTS.md` §2.5 **com a condição 1 na modalidade de demonstração
> formal** (`revisor-critico.md` §4: *"demonstração formal — sustenta proposição/teorema"*;
> *"benchmark não prova teorema"*) **e rigor `R4`** — o degrau que hoje só `C-109` ocupa.

Dois esclarecimentos que a definição carrega. Primeiro, **"caso que o enunciado oficial nomeia"**
é pela letra, não pelo espírito: o precedente é o anúncio de 2026-09-08, cuja prova atinge as
alternativas (C) e (D) do enunciado de Navier–Stokes — que o enunciado nomeia e que admitem força
suave (§3, linha 8) —, e cuja manchete disse "resolveu Navier–Stokes" sem nomear a alternativa. A disputa
"problema errado" é o que acontece quando ninguém escreve qual caso foi atingido e o que ficou de
fora — `OP-693` existe por isso. Pela letra e por esta definição, (C)/(D) contam; (A)/(B), sem
força, seguem abertas, e é isso que a terceira linha do gate escreveria. Segundo, a definição diz
quando publicar **fica possível**; publicar continua sendo ato do dono (§2.a). O fluxo confere a
condição; não assina.

### 2.c Nada espera por isso

`DEC-009` §6 item 3, verbatim: *"nada que dependa do item 3 pode ficar parado por ele. Trabalho
que espere publicação continua sendo produzido, revisado e integrado; o que fica retido é o ato
de publicar, não o de pesquisar."* Esta decisão herda a frase inteira. Consequência concreta: os
artigos que `artigos/INDEX.md` marca como prontos **ficam prontos e não submetidos**, e nenhuma
tarefa ou oportunidade pode ter "aguardando publicação" como bloqueio — a §7 mede isso.

### 2.d "Incorporar tudo que aprendemos" — como

O que foi aprendido está na §3 (fatos, com fonte) e na §4 (lições, `[juízo]`). Cada lição que
deixa item aberto ganha **portador** na fila de oportunidades (§5), porque `DEC-009` §5 mediu que
item aberto sem portador é teste impossível: *"nenhum ator podia pegá-lo por construção"*. As
lições que não deixam item aberto dizem por quê, no lugar.

## 3. O caso, com fonte `[fonte externa, lido em 2026-09-09]`

| # | fato | fonte |
|---|---|---|
| 1 | Em 2026-09-08 a OpenAI anunciou que um modelo interno, não lançado, provou blow-up em tempo finito para Navier–Stokes 3D **com força externa suave**, energia cinética limitada, no espaço inteiro e no toro — as alternativas (C) e (D) do enunciado oficial. A formalização em Lean 4 está pública | [github.com/openai/NavierStokesAndEuler](https://github.com/openai/NavierStokesAndEuler) (README lido); [kingy.ai](https://kingy.ai/blog/navier-stokes-ai-proof-claims-dispute/) (lido) |
| 2 | Escala declarada pela OpenAI: cerca de 10.000 agentes concorrentes, cerca de 88 h, 2,7 milhões de mensagens, cerca de 130 bilhões de tokens de saída; formalização e verificação em Lean em mais 17 h, pelo GPT-6 Astra | [OfficeChai](https://officechai.com/ai/openai-shares-solution-to-navier-stokes-problem-created-by-a-model-significantly-more-capable-than-astra/) (lido), relatando o post da OpenAI — fonte única desta linha |
| 3 | A prova **não** foi examinada por matemáticos de fora da empresa; a OpenAI diz que não reivindica o prêmio; o Clay Mathematics Institute não se manifestou, e a regra dele exige publicação em periódico e dois anos de aceitação | [OfficeChai](https://officechai.com/ai/openai-shares-solution-to-navier-stokes-problem-created-by-a-model-significantly-more-capable-than-astra/) (lido); [kingy.ai](https://kingy.ai/blog/navier-stokes-ai-proof-claims-dispute/) (lido) |
| 4 | Levent Alpöge (Anthropic) e Tristan Buckmaster (NYU) provaram blow-up com força suave para o meio poroso incompressível, Boussinesq 2D e Euler 3D, com Lean; primeira solução em 2026-08-15, Lean em 2026-08-22; postaram os preprints com as formalizações e anunciaram cerca de 12 h antes da OpenAI. Buckmaster diz ter acelerado o anúncio depois que a OpenAI soube do avanço. Terence Tao chamou de *"remarkable achievement"* | [Blog de Tao](https://terrytao.wordpress.com/2026/09/07/finite-time-blowup-with-smooth-forcing-term-for-the-incompressible-porous-medium-boussinesq-and-incompressible-euler-equations/) (lido); [Unite.AI](https://www.unite.ai/buckmaster-and-alpoge-post-ai-fluid-blowup-proofs-dispute-openai-contact/) (só trecho de busca); [Quanta](https://www.quantamagazine.org/ai-has-solved-one-of-maths-1-million-millennium-prize-problems-20260908/) (lido) |
| 5 | Buckmaster relata pressão de Sébastien Bubeck e pergunta se sessões dele no Codex alimentaram o modelo; a OpenAI nega acesso ao trabalho não publicado, diz não poder descartar dados de uso desidentificados, e reconhece a prioridade do par em Euler forçado; Bubeck nega as ameaças | [Fortune](https://fortune.com/2026/09/08/openai-says-it-cracked-navier-stokes-math-grand-challenge-buckmaster-accusation-cheating-intimidation-tao-lament/) (lido); [kingy.ai](https://kingy.ai/blog/navier-stokes-ai-proof-claims-dispute/) (lido) |
| 6 | Charles Fefferman, autor do enunciado oficial, disse-se *"thrilled"* e nomeou Diego Córdoba e Luis Martínez-Zoroa como *"the heroes of the story"* — os que abriram o caminho que os agentes percorreram | [Quanta](https://www.quantamagazine.org/ai-has-solved-one-of-maths-1-million-millennium-prize-problems-20260908/) (lido) |
| 7 | Tao lamentou o uso de problemas abertos como prova de marketing e falou em *"strip-mining of open problems"* | [Fortune](https://fortune.com/2026/09/08/openai-says-it-cracked-navier-stokes-math-grand-challenge-buckmaster-accusation-cheating-intimidation-tao-lament/) (lido) |
| 8 | O enunciado oficial (Fefferman, Clay Mathematics Institute, p. 2) pede prova de **uma** de quatro afirmações. Em (A) e (B) a força externa é tomada identicamente zero. Em (C), *breakdown* em ℝ³: *"there exist a smooth, divergence-free vector field u°(x) on ℝ³ and a smooth f(x,t)"* satisfazendo as condições de decaimento (4) e (5), para os quais não existe solução suave de energia limitada — condições (6) e (7); (D) é o análogo periódico, com (8)–(11). A força externa suave está **dentro** de (C) e (D), como parte do que se pede exibir | [PDF oficial](https://www.claymath.org/wp-content/uploads/2022/06/navierstokes.pdf) (lido, páginas 1–3) |

**Limites desta leitura, ditos sem eufemismo.** "(lido)" marca fonte lida na íntegra pelo fetch
desta sessão; "(só trecho de busca)" marca fonte de que só o resumo do buscador chegou. O post da
OpenAI ([openai.com/index/navier-stokes-solution](https://openai.com/index/navier-stokes-solution/))
devolveu 403, a CNN 451, XenoSpectrum e Yahoo Tech 403, e a Nature redirecionou para login — por
isso nenhum deles é fonte de linha nenhuma; os fatos do post chegam pelo README do GitHub, que foi
lido, e pela OfficeChai, que o relata. Ninguém deste projeto rodou o `lake build` da OpenAI. **Nada da tabela é verificado por este projeto**, e
esta decisão não afirma que a prova esteja certa (§6).

## 4. O que o caso ensina a este projeto `[juízo]`

Seis lições. Quatro deixam item aberto e ganham portador; duas não deixam, e dizem por quê.

### L1 — prova formal é a régua, e a barra já a admite sem ninguém usar

`AGENTS.md` §2.5, condição 1, verbatim: *"artefato regenerável — script + comando + saída, prova
formal completa, ou fonte publicada"*. A modalidade *prova formal completa* existe na norma desde
que a barra existe, e o texto não diz quem verifica. `[medição]`:

```sh
grep -rhn "^rigor:" research/evidencias/brain/C-*/evidencia.md | sed 's/^[0-9]*://' | sort | uniq -c
#   3 R0   6 R1   34 R2   32 R3   1 R4
grep -rli "prova completa\|prova formal\|demonstra[çc][aã]o formal\|theorem1_proof" research/evidencias/brain/C-*/evidencia.md
# C-109 (R4: "Prova completa: artigos/10_rh_primorial_obstructions/theorem1_proof.md")   C-111
grep -rli "lean 4\|lean4\|mathlib" research/labs research/governanca research/evidencias research/MANIFESTO.md AGENTS.md | grep -v DEC-011
# research/evidencias/externas/ZETA23-anthropic-dois-tercos-linha-critica.md — nota em externas/ sobre trabalho de terceiros, não claim
which lean lake elan
# nenhum
```

Dois claims satisfazem a condição 1 por prova, e a prova é **escrita e auditada por humano**;
nenhum dos 76 é verificado por máquina, e a ferramenta não está na máquina. `[juízo]` Prova
verificada por máquina é a forma mais forte da modalidade, e é a que os dois lados do caso
entregaram. **Portador: `OP-691`**, piloto em `c3`/`c4` da escada de Paley — a base do
carro-chefe, *"R3 interno"* segundo `research/labs/sato-tate-vertical-cliques/lab.md:25`.

### L2 — o teorema provado tem de ser o teorema mirado

A prova do caso atinge (C) e (D), alternativas que o enunciado oficial nomeia e que admitem força
suave (§3, linha 8); a manchete disse "resolveu Navier–Stokes" sem nomear a alternativa, e a disputa "problema
errado" nasceu de comparar a prova com o espírito sem força de (A)/(B) em vez de com a letra.
Faltaram três linhas: o enunciado verbatim, a alternativa atingida, e o que ficou de fora. Este
projeto já morreu de erro do mesmo gênero em outra escala: o lab `c7` caiu porque a "fórmula exata" valia em `p` não-primo — identidade formal, não
aritmética (`R-13`; `revisor-critico.md` §3 conta o custo). O gate de tautologia pega **isso**;
não pega o passo anterior — conferir se o enunciado provado é o enunciado do problema nomeado.
`[medição]`: `grep -n -i "enunciado oficial\|enunciado exato\|teorema errado"` sobre
`research/governanca/papeis/revisor-critico.md` e
`research/governanca/protocolos/revisao-critica.md` devolve **zero** linhas. **Portador:
`OP-693`.** E a §2.b depende dele: "resolvido" só é conferível se alguém compara o
`## Enunciado-alvo` com o enunciado oficial.

### L3 — prioridade sem publicar precisa de carimbo

Alpöge–Buckmaster anunciaram primeiro, com preprints e Lean públicos; a OpenAI chegou cerca de
12 h depois e reconhece a prioridade deles em Euler forçado (§3, linhas 4 e 5); e Buckmaster diz
ter acelerado o anúncio sob pressão, depois que a OpenAI soube do avanço. `[juízo]` O que
sustentou a prioridade foi o artefato público e datado — e eles o tiveram publicando. Esta
decisão retém a publicação; a lição é que **retido não pode significar sem prova de
existência**. `[medição]`, 2026-09-09:

```sh
git remote -v
# (vazio)
git tag | wc -l
# 4  — todas locais; sem remote, nenhuma está fora deste disco
grep -rhoi "arxiv:[0-9]\{4\}\.[0-9]\{4,5\}" artigos | sort -u
# três identificadores, todos citações a terceiros; nenhum é do projeto
grep -rl "^originalidade: originalidade_aprovada" research/evidencias | wc -l
# 0
```

O acervo inteiro existe em um disco, sem âncora externa de data. **Portador: `OP-694`.**
A outra metade da lição — sessões de agente alimentarem modelos de terceiros — está fora do
alcance de qualquer ato neste repositório, e fica registrada aqui **sem portador** por isso: não
há oportunidade que a resolva, e fingir que há seria portador vazio.

### L4 — o programa vem antes do enxame

Fefferman deu o crédito a quem escreveu o programa; a OpenAI pôs o enxame sobre ele. Este
projeto não compete em computação (§3, linha 2); o que pode ter é o programa. `[medição]`:

```sh
grep -rli "mil[eê]nio\|millennium\|clay mathematics\|clay institute" research/labs research/governanca research/MANIFESTO.md AGENTS.md | grep -v DEC-011 | wc -l
# 0   (este documento e o log dele excluídos: citam o milênio porque nasceram da decisão)
```

Nenhum documento vivo declara qual problema do milênio o projeto mira, nem a rota. A condição da
§2.a não tem objeto escrito. **Portador: `OP-692`**, ao `curador`: escolher o alvo com escopo
negativo, escrever a rota a partir dos nove labs abertos, e registrar o enunciado oficial
verbatim. **Esta decisão não escolhe o alvo** (§6).

### L5 — resposta sem insight — sem portador, e por quê

A crítica de Tao (§3, linha 7) é contra produzir resposta sem cadeia de evidência. A cadeia deste
projeto — `pergunta → contexto congelado → tarefa → execução → evidência → revisão → integração →
projeções` (`research/MANIFESTO.md`) — **é** a norma contra isso, e está em vigor. Não há item
aberto: se alguém medir a cadeia sendo pulada, isso é oportunidade de `defeito` própria, com a
medição, e não esta decisão.

### L6 — verificar antes de anunciar — sem portador, e por quê

Os dois lados do caso verificaram em Lean antes de anunciar; a disputa é sobre prioridade, não
sobre correção. Neste projeto, a §2.b amarra "resolvido" à barra de `AGENTS.md` §2.5, e a barra
já exige refutador que tentou e falhou (condição 3). **Esta decisão é o ato**; não há segundo.

## 5. Portadores — exatamente quatro `[medição]`

Criados em 2026-09-09 por `node research/ferramentas/oportunidades.js criar`, com histórico e
projeção da fila regenerados no mesmo ato:

| portador | tipo | papel_alvo | lição | o que mede |
|---|---|---|---|---|
| `OP-691` | `pesquisa` | `planejador` | L1 | se "prova formal completa" é atingível por este fluxo, a que custo, e o que ela pega que o gate de tautologia não pega |
| `OP-692` | `pesquisa`, destino `lab` | `curador` | L4 | qual problema do milênio o acervo mira e qual é a rota — ou que não há rota, dito por escrito |
| `OP-693` | `defeito`, `divergencia-nao-comparada` | `planejador` | L2 | se o rito de revisão obriga a comparar teorema provado com enunciado mirado; criada com `--forcar-op` porque muda norma e norma passa por tarefa com parecer, não por zeladoria |
| `OP-694` | `defeito`, `passivo-cientifico` | `planejador` | L3 | se algum artefato do acervo tem prova de existência fora deste disco |

Nenhum dos quatro muda de estado por este documento. Triar é do `planejador` (`DEC-004`).

## 6. O que esta decisão NÃO faz

- **não altera norma nenhuma.** `AGENTS.md`, `escalada-ao-dono.md`, `PAPEIS.md`, os papéis e os
  protocolos ficam **sem uma linha mudada**. `[medição]`:
  `node research/ferramentas/catraca-normativa.js conferir` devolve *"PASSOU"* antes e depois
  deste documento — 26 âncoras na primeira conferência, 28 na última, e as duas novas vieram de
  edição de **outra sessão** em `research/ferramentas/catraca-normativa.js` na mesma manhã
  (`git status --porcelain` mostra o arquivo modificado fora desta rodada); este documento não o
  toca;
- **não escolhe o problema do milênio.** Escolher por dedução aqui — *"o projeto é de primos,
  logo Riemann"* — seria o alvo sem rota que `OP-692` existe para impedir;
- **não torna Lean obrigatório.** `OP-691` é piloto; a norma que o tornaria condição é decisão
  de outra rodada, com parecer;
- **não cria tarefa, não move estado de nada, não toca `artigos/INDEX.md`, não retrata nada;**
- **não afirma que a prova da OpenAI está correta**, nem que a de Alpöge–Buckmaster está. A §3 é
  leitura de fonte, e os limites dela estão escritos lá;
- **não resolve a dúvida de `DEC-009` §6 item 3.** Registra o exercício do dono nesta data
  (§2.a), e a definição da §2.b é `[juízo]` reversível;
- **não conserta o que já estava vermelho.** `[medição]`: `node research/ferramentas/validar.js`
  devolvia, antes deste documento, um erro (`research/evidencias/brain/C-020/evidencia.md`,
  *"hipotese confirmada no escopo exige R3 ou R4"*) e dois avisos de digest fora do protocolo
  (`research/migracao/propriedade.md` e `RC-T-159-r3`). Nenhum é desta rodada; esta rodada não
  pode acrescentar nenhum.

## 7. Como saber se falhou

- **falha se algo for submetido antes da condição.** Medida:
  `grep -rl "^originalidade: originalidade_aprovada" research/evidencias | wc -l` — **0** hoje, e
  tem de continuar 0 até existir o claim da §2.b; e `grep -c -i "submetido" artigos/INDEX.md` —
  **0** hoje;
- **falha se a retenção virar gate.** Medida:
  `grep -rli "aguardando publica\|aguardando submiss" research/tarefas research/oportunidades | wc -l`
  — **0** hoje. Qualquer item não terminal que apareça aí é `DEC-009` §6 item 3 violado;
- **falha se os portadores ficarem parados com a fila andando.** É o teste de `DEC-009` §10
  aplicado aqui. Medida:
  `node research/ferramentas/oportunidades.js listar --estado aberta | grep -E "OP-69[1-4]"` —
  se as quatro seguirem `aberta` enquanto a fila anda, a autonomia não pegou o que a própria
  decisão criou;
- **falha se um claim contra o alvo subir sem comparar enunciados.** Enquanto `OP-693` não
  fechar, qualquer parecer `RC-*` sobre claim que nomeie problema externo tem de trazer, em
  prosa, o que o enunciado oficial pede e a prova não dá. Se não trouxer e o claim subir, a §2.b
  foi lida e não usada;
- **falha se a §2.b for usada como paráfrase.** Se "resolvido" for declarado sobre claim cujo
  `## Enunciado-alvo` não seja o texto oficial nem um caso que o texto oficial nomeia, o erro do
  caso Navier–Stokes se repetiu aqui, com a agravante de estar escrito para não se repetir.

Nenhum desses desfechos é esta decisão errando. Todos são o que ela existe para tornar visível.
