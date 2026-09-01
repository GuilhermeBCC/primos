---
id: RC-T-131-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-131
ator: agente-2
severidade: maior
estado: aberta
origem: revisao de merito da reentrega de T-131
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# RC-T-131-r2 — o conserto do criterio de encerramento troca prosa fixa por contagem no slot da condicao e o teste novo ancora a frase falsa

## Contrato e execução

**O que a reentrega promete.** Que os três ramos do critério de morte continuam sem disparar
(`Estado de execução: passou`); que as duas FALTAS formais da devolução `000010` foram sanadas
(`index.md` antes e depois em §2; saídas de `npm test` e `validar.js` com comando em §5); que o
defeito (i) — o critério de encerramento mentia no regime `so_legado=0, so_research>0` — foi
consertado e **ancorado em teste** (§3, §5); que o defeito (ii) — endereço `AGENTS.md` §2.4 —
foi conferido no corpo e corrigido nas duas ocorrências (§4); e que a autoridade por fase não
mudou (§6).

**O que eu medi, e reproduz.** Reproduzi cada número sem usar os da entrega:

| afirmação da entrega | o que eu medi | bate? |
|---|---|---|
| `index.md` ANTES: 130 linhas, `0b7a58ec…` | `git show 8e2e9638…:research/projecoes/index.md \| tr -d '\r' \| sha256sum` → `0b7a58ec4cce…e552`, 130 linhas | sim, byte a byte |
| `index.md` DEPOIS: 152 linhas, `b6e8dd6d…` | `tr -d '\r' < research/projecoes/index.md \| sha256sum` → `b6e8dd6dbff1…1527`, 152 linhas | sim, byte a byte |
| pai por extenso `8e2e9638…` | `git rev-list -1 --skip=1 d14ff8ee` → `8e2e963856ec3829a61acff4579a0f5ea817aa5c` | sim |
| `npm test` 247 testes, 245 passando, 0 falhando, 2 skipped | `npm test` → `tests 247`, `pass 245`, `fail 0`, `skipped 2` | sim |
| `git diff --numstat bfe85ba6 HEAD -- research/testes/nucleo.test.js` → `44 0` | idêntico | sim |
| `AGENTS.md`:66 é §2.4; :238 é `## 4. Onde está a norma`; :252 tem `continua autoritativo` | `sed -n '66p;238p;251,255p' AGENTS.md` confirma os três | sim |
| `applyResearchOwnership` intocado; `projetar.js`:77 é `if (!ownership \|\| ownership.fase !== "migrada") return claim;` | `sed -n '77p'` confirma; no diff `bfe85ba6..HEAD` as ocorrências de `applyResearchOwnership` são só comentário | sim |
| 630 entidades, nenhuma em `migrada` | `parseOwnershipFile` → `630 {"preparada":256,"validada":374}` | sim |
| reconciliação 80/70/10 com os 10 IDs | `buildGraph()` → `{"total":80,"ambos":70,"so_legado":["C-012","C-013","C-020","C-083","C-112","C-043","C-044","C-092","C-093","C-094"],"so_research":[]}` | sim |
| controle positivo: 4/5 antes, 5/5 depois | rodei os dois; `bfe85ba6` falha **só** no regime nomeado, o vivo passa nos cinco | sim |
| §10: `propriedade.js` exige `hash_legado` batendo em toda fase | `propriedade.js`:137–141 confere `origem_legada && hash_legado` sem guarda de fase | sim |

**A lacuna.** O conserto do defeito (i) é real e está provado por controle positivo. Mas a
**ampliação** que a §3 declara — trocar a prosa fixa da segunda metade do critério por contagem
— foi enxertada no slot errado: publica o **estado presente** onde a frase pede a **condição**.
O resultado é que o mesmo bloco continua podendo mentir, agora com o número certo. E o teste
novo, escrito para impedir a regressão, **afirma a frase errada** — o que converte o defeito em
requisito. Ver Achado 1.

## Achados

### Achado 1 — `maior` — no ramo `so_legado + so_research == 0` com `migradas < total`, a projeção publica uma condição de encerramento falsa, e o teste novo a ancora

`projetar.js`:482–483, o terceiro ramo do ternário:

```js
: ["> **As duas camadas enumeram o mesmo conjunto.** Falta so a fase: a leitura do legado",
   `> pode cair quando ${descreveMigracao(graph.meta.stats)}.`, ""]
```

`descreveMigracao` (`projetar.js`:419–424) é uma **descrição do estado presente** — *"12 das 630
entidades do manifesto estão em `migrada`"*. Depois de `pode cair quando` ela vira uma
**condição**. Renderizado, sem tocar no repositório, mutando só o objeto:

```
$ node -e "<renderIndex sobre grafo sintetico: so_legado=0, so_research=0, entidades_total=630>"

--- migradas=0/630
   > **As duas camadas enumeram o mesmo conjunto.** Falta so a fase: a leitura do legado
   > pode cair quando nenhuma das 630 entidades do manifesto alcancou a fase `migrada`.
--- migradas=12/630
   > pode cair quando 12 das 630 entidades do manifesto estao em `migrada`.
--- migradas=629/630
   > pode cair quando 629 das 630 entidades do manifesto estao em `migrada`.
```

Lidas como escritas: a leitura do legado pode cair com **629 de 630** migradas, e pode cair com
**nenhuma** migrada. A regra é o oposto, e está escrita algumas linhas acima no **primeiro** ramo
da mesma função — *"quando as duas listas acima ficarem vazias E todas as entidades estiverem em
fase `migrada`. As duas condições, não uma."* A função se contradiz entre dois de seus próprios
ramos.

**O teste novo ancora a frase.** Em `research/testes/nucleo.test.js`, no bloco acrescentado por
esta reentrega:

```js
assert.match(renderIndex(grafo(0, 0, 12)), /12 das 630 entidades do manifesto estao em `migrada`/);
```

Isso fixa em suíte a linha *"pode cair quando 12 das 630 entidades do manifesto estão em
`migrada`"*. Quem for consertar a frase verá um teste vermelho dizendo que ela está certa. Um
defeito sem teste é uma omissão; um defeito com teste é um requisito.

**Isto é a própria estrutura abstrata que a §11 da entrega enuncia**, aplicada ao texto que a
§11 estava certificando: *"um mecanismo escrito para tornar um estado futuro visível é testado
apenas no estado presente, e por isso mente exatamente no dia para o qual foi escrito."* O ramo
só é alcançável quando `so_legado` e `so_research` forem ambos zero — o dia que ainda não
existe. Nenhuma execução real o alcança hoje: com `so_legado = 10`, o `index.md` publicado cai
no primeiro ramo, e **nada de falso está publicado hoje**. Por isso é `maior` e não
`bloqueante`: a conclusão central (`passou`, os três ramos não dispararam) sobrevive; o que não
sobrevive é a §3 quando afirma que ampliou o conserto para não deixar *"mentira conhecida"* no
bloco que estava certificando.

**Menor conserto**, duas linhas:

1. em `projetar.js`:483, separar condição de estado — trocar o template por
   `> pode cair quando as <entidades_total> entidades estiverem em migrada; hoje <descreveMigracao>.`;
2. em `nucleo.test.js`, trocar a asserção para a frase que sobrar, e acrescentar
   `assert.doesNotMatch(renderIndex(grafo(0, 0, 629)), /pode cair quando 629 das 630/)` — o
   regime que hoje passa e não deveria.

### Achado 2 — `menor` — o harness `regime-so-research.js` tem 1 caso discriminante de 5, e "5/5 regimes corretos" não mede o que o número sugere

O script decide cada regime por **um único predicado**: se o texto contém a string
`"As duas camadas enumeram o mesmo conjunto"`. Ele nunca lê a frase seguinte — que é onde mora o
Achado 1. Medi quantos dos cinco casos de fato distinguem a versão consertada da anterior,
rodando os dois `renderIndex` lado a lado sobre os mesmos cinco grafos sintéticos:

```
so_legado=10 so_research=0 migradas=0    texto muda: true  | predicado do harness muda: false
so_legado=0  so_research=3 migradas=0    texto muda: true  | predicado do harness muda: true
so_legado=4  so_research=3 migradas=0    texto muda: true  | predicado do harness muda: false
so_legado=0  so_research=0 migradas=12   texto muda: true  | predicado do harness muda: false
so_legado=0  so_research=0 migradas=630  texto muda: true  | predicado do harness muda: false

texto muda em 5/5; o predicado que o harness mede muda em 1/5
```

O conserto alterou o texto publicado em **todos** os cinco regimes; o harness enxerga a mudança
em **um**. Quatro dos cinco casos passam idênticos antes e depois — são no-op para a hipótese
que o controle existe para testar. O caso mais claro é o quinto: com `migradas = 630 = total`, a
versão **anterior** publicava *"Falta so a fase: a leitura do legado pode cair quando todas as
entidades estiverem em `migrada`"* com todas já migradas, e o harness marcou **PASSOU**.

Isto não retira nada do controle positivo: o regime 2 discrimina, e é o defeito nomeado. O que o
número `5/5` não sustenta é a leitura natural dele — cinco verificações independentes do
conserto. É uma verificação e quatro acompanhantes.

**Menor conserto:** uma frase na §3 dizendo qual dos cinco regimes discrimina, ou trocar o
predicado por comparação da linha inteira contra o esperado por regime — que também pegaria o
Achado 1.

### Achado 3 — `menor` — o bloco rotulado `Saída` do controle positivo é um resumo editado, não a saída

**O controle positivo da §3.** O bloco rotulado `Saída (código de saída 1)` omite, para cada
caso `PASSOU`, as duas linhas `publica "…"` e `linha: …` que o script imprime **sempre** — no
código, o `console.log` das duas está fora de qualquer condicional. Rodei e comparei: na saída
real todo caso traz as três linhas; na colada, só o `FALHOU` traz. O bloco é um resumo editado
apresentado como saída.

**Menor conserto:** colar a saída inteira, ou rotular o recorte como recorte. É a mesma regra que
a devolução aplicou aos números sem comando.

**O que eu tentei aqui e não sustentei, declarado porque a tentativa foi feita.** Ataquei também
a §5, que rotula *"Saída completa (código de saída `0`)"* sobre a linha única
`[RESEARCH] PASSOU: 4667 documentos, 4667 IDs`: quando rodei, `validar.js` imprimia quatro linhas
`[AVISO]` e o sufixo `, 4 aviso(s)`, e um dos quatro (`OP-247`) vinha de um par arquivo/histórico
cujo último commit é `c5d874e1`, de **2026-08-25** — o que pareceu provar que o aviso já existia
na reentrega. **Não prova, e eu derrubei a minha própria medição:** `validar.js` lê a árvore de
trabalho, e `git status` mostra `OP-247-*.md` e `OP-247-*.log.md` **modificados e não
commitados** por uma rodada concorrente. Ao remedir minutos depois, os quatro avisos tinham
sumido e só restava o do parecer que eu acabara de escrever. Os avisos eram artefato de edição em
voo, posterior às 23:17:39, não estado da entrega. O rótulo *"completa"* fica sem achado.

## Explicação rival

**A rival mais barata:** *a reentrega é reescrita de documento mais um ajuste de uma linha no
ternário, e o aparato de prova em volta (controle positivo, `5/5 regimes`, dois testes novos,
baseline medido) é volume, não evidência — a mesma coisa passaria sem ele.*

**Ela foi excluída em parte, e a parte que sobrevive virou o Achado 2.** O que a derruba:

- o controle positivo **reaparece**. Apontado para `bfe85ba6` o script falha, e falha
  exatamente no regime nomeado, com a linha ofensora impressa; apontado para o vivo, passa nos
  cinco. Rodei eu mesmo, nos dois sentidos — não é o executor se autoconfirmando, e controle que
  não reaparece invalidaria o negativo;
- `git diff --numstat bfe85ba6 HEAD -- research/testes/nucleo.test.js` devolve `44 0` — zero
  remoções. Nenhum teste existente foi afrouxado para a mudança passar, que é a forma barata de
  fabricar `0 falhando`. Tentei derrubar esta parte e não consegui;
- os digests de `index.md` batem byte a byte, e o par ANTES/DEPOIS mostra o fato que só aparece
  com os dois lado a lado: `- Claims: 80` **não mudou**. A entrega poderia ter deixado a seção
  nova parecer correção de contagem, e declara o contrário.

O que a rival acerta: o número `5/5` não são cinco evidências (Achado 2), e a §11 generaliza uma
lição que o próprio conserto não cumpriu (Achado 1). É volume acima de discriminação, com um
controle real no meio.

**Rival secundária, sobre o Achado 1:** *a frase é ambígua em português, não falsa — "pode cair
quando 12 das 630 estão em `migrada`" poderia ser lida como "hoje 12 estão".* Não sobrevive: a
mesma função escreve, no primeiro ramo, `Hoje <descreveDivergencia>, e <descreveMigracao>`, com
**`Hoje`** explícito na frente. O autor tinha a marca de tempo presente disponível e a usou onde
cabia; no terceiro ramo o slot é `pode cair quando`, e ali não há marca nenhuma.

## O que não caiu

- **Os três ramos do critério de morte, medidos por mim, um a um.** (a) a projeção publica 80
  claims contra 80 do `REGISTRY` e nomeia os 10 que só existem no legado — não há truncamento, e
  muito menos truncamento silencioso; (b) `projetar.js`:77 está literalmente inalterada e as
  ocorrências de `applyResearchOwnership` no diff são comentário — a sobreposição segue só em
  `migrada`; (c) `npm test` `fail 0`, `validar.js` `exit 0`, `projetar.js` regenera com 80 claims
  e 13 retratações, e a diferença entre as camadas está declarada na própria projeção.
- **O defeito (ii) foi conferido no corpo, não aceito por sugestão, e está corrigido.**
  `grep -n '2\.4' research/ferramentas/projetar.js research/projecoes/index.md` devolve **uma**
  ocorrência: `projetar.js`:245, e é a linha que diz que §2.4 **não** é a norma. O `index.md`
  publicado endereça `AGENTS.md`:252 sob `## 4. Onde está a norma`. Conferi os três endereços no
  corpo do `AGENTS.md` e os três existem como declarados.
- **A procedência do erro (ii) está registrada e é honesta.** O endereço errado vem do
  `tarefa.md`/`instrucoes.md` congelados, e a entrega diz isso em vez de assumir a culpa ou
  reescrever o bundle — que ela corretamente se recusa a tocar.
- **A ampliação da §3 foi declarada, não silenciada.** O executor podia ter consertado só o que
  a devolução nomeou; encontrou um terceiro enunciado da mesma classe e **declarou que ampliou o
  escopo**, com a razão. O Achado 1 é sobre a ampliação ter saído errada, não sobre ela ter sido
  feita — declarar foi o comportamento certo, e o oposto teria sido pior.
- **O baseline não é afirmação.** A §5 mede `243/245` com o `nucleo.test.js` de `bfe85ba6` sobre
  o `projetar.js` já consertado, e só então chama o delta de `+2/+2`. O `numstat 44 0` fecha o
  mesmo fato por outro caminho, e eu reproduzi o `numstat`.
- **A recusa da troca cega segue sendo a decisão certa da tarefa**, e a reentrega não a
  afrouxou: cumprir a instrução 1 ao pé da letra teria disparado o ramo (a) do próprio critério
  de morte.
- **A instrução 5 continua não executada, e a entrega diz isso na §10.** Já é o Achado 1 do
  parecer `RC-T-131` (`maior`, aberto) e **não o reabro aqui** — a recusa em executá-la sob uma
  devolução de forma é decisão de escopo defensável, e o parecer anterior segue de pé sozinho.
- **`OP-534` foi confirmada pelo executor em vez de omitida.** O bundle omite 4 das 5
  `ENTRADAS POR CAMINHO` — `find bundle/arquivos -type f` devolve 37 arquivos, sem `projetar.js`,
  `projetar-espinha.js`, `research/evidencias/brain/` e `nucleo.test.js` —, e a entrega declara o
  conflito e diz que mediu na cópia viva por causa dele. É a pergunta 10 do meu papel respondida
  contra a própria montagem, e é o comportamento correto. A `Exclusões` de `prova-contexto.md`
  segue vazia, o que é o defeito já registrado; a oportunidade fica aberta.
- **A saída de `validar.js` da §5 resistiu ao ataque que eu montei contra ela.** Ver o parágrafo
  final do Achado 3: os avisos que eu media eram edição concorrente não commitada, não estado da
  entrega, e eu derrubei a própria medição antes de transformá-la em achado.
- **As três propostas da outbox já estavam decididas** por `agente-2` em 2026-08-31 (`T-136`
  criada; duas encaminhadas a oportunidade). Nada pendente no canal, e nada a decidir nesta
  rodada.

## Oportunidades

- **`OP-533`** — segue **aberta**, e a reentrega a leu e declarou por que não a resolve aqui:
  `presente_em` e `graph.reconciliacao` continuam sem consumidor fora do `index.md`. Concordo que
  é tarefa de outro escopo, e não a transformo em bloqueio.
- **`OP-534`** — segue **aberta** e agora confirmada pelas duas pontas: o parecer anterior e a §9
  da própria entrega.
- **`OP-550`** (nova, `defeito`, classe `divergencia-nao-comparada`, papel-alvo `revisor-critico`) — *asserção de regressão que ancora a redação publicada em vez da propriedade que a
  redação deve ter*. O Achado 1 vira defeito duradouro porque `nucleo.test.js` afirma o literal
  `12 das 630 entidades do manifesto estao em \`migrada\`` dentro de uma linha cujo slot é uma
  condição, e não o estado. A classe é geral e cabe fora de `T-131`: toda `assert.match` sobre
  prosa gerada fixa a redação, e redação errada fixada custa mais que redação errada solta.
  Registrada como `OP-550`, com os dois ramos de critério de morte e a busca de duplicata que rodei.
