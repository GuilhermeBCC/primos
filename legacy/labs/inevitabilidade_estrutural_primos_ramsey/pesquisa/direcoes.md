# Backlog de direcoes — IPR

Mantido pelo diretor nos ciclos ociosos. **Nada aqui e briefing oficial nem
proposta** — e insumo de direcao: candidatos com justificativa e classe provavel
na regua de refutacao (D1/D2/D3). Rascunho aqui NAO conta no teto de exploracao.

> **Origem da primeira leva (2026-07-26):** revisao externa do lab feita a pedido
> do dono, a partir de `../LOG.md`, `hipoteses/INDEX.md`, `validacoes/INDEX.md` e
> `../LOG_PESQUISA.md`. A autoria das linhas de pesquisa e do dono (§0.2 do
> `AGENTS.md`).
>
> **Consolidado em 2026-08-05** (passe de consolidacao, `protocolo.md`): de **977
> para ~200 linhas**. O que saiu esta **integral e sem reescrita** em
> `direcoes-historico.md` — `D-001` historico, acompanhamento de 26–29/jul, as tres
> licoes de desenho que viraram `LT-*`, e os levantamentos `L-001`..`L-005`. Cada
> item movido deixou ponteiro de uma linha aqui.

## ⚠️ Estado do backlog em 2026-08-05 — ele esta VAZIO, e isso e a informacao

Com a linha `δ_k` **arquivada por medida** em 03/ago (`N-008`, desfecho C
pre-registrado), os quatro candidatos desta secao estao **todos encerrados**, e
tres deles por criterio que eles proprios pre-registraram:

| candidato | situacao em 05/ago | por que |
|---|---|---|
| `D-001` | ✅ **resolvido** (29/jul) | celula preenchida por construcao; desfecho = Explicacao B |
| `D-002` | 🗄️ **morto com a linha** | e sobre `δ_∞(3)`/`δ` preditivo — objeto da linha arquivada |
| `D-003` | 🟡 **R0 especulativo** | nao delegavel sem decisao do dono; nunca foi recomendacao |
| `D-004` | 🗄️ **morto pelo proprio criterio** | pre-registrou "se o `B-006` der o desfecho 1, este candidato morre com ele" |

**Consequencia de direcao, e ela e a razao de este passe existir:** o lab nao tem
candidato vivo de backlog. A proxima decisao **nao** e escolher entre itens desta
lista — e a do `estado.md`: **formalizar H1, H2 ou H4 com criterio de morte, ou
encerrar o lab.** Qualquer briefing que ressuscite `D-002`/`D-004` esta reabrindo
a linha arquivada por via oblíqua, o que exige decisao explicita do dono.

## Candidatos a briefing/proposta

### D-001. Exp04–Exp09 confundido em dois pontos — ✅ RESOLVIDO (29/jul, `N-004`)

**Desfecho: Explicacao B viavel, Explicacao A nao e necessaria.** A celula
"regular + exclusao" foi preenchida **por construcao** (Kneser `K(P,2)`,
vertice-transitivo, `cvGraus = 0` exato em 4/4 escalas, densidade casada com a do
`TCG_n`) e mediu `δ_k < 1` com **15,4–51,9 σ**; a celula "heterogeneo sem
exclusao" e o proprio null de swap, e deu `δ_k = 1` a ≤ 1,00 erro-padrao da media.
Exclusao dura **sozinha**, com heterogeneidade **zero**, produz deficit — e
`cvGraus` **nao ordena** o efeito nem em par casado em densidade.

- consequencia vinculante: `LOG_PESQUISA.md` item 10 (a frase do Exp09 esta
  **refutada** sem qualificador);
- licoes globais geradas: `LT-013` (celula de controle se **constroi**; recortar o
  dominio nao a produz) e `LT-015` (variavel-mecanismo tem de **ordenar** o efeito);
- **o que o `D-001` NAO resolveu:** quanto do deficit do `TCG_n` vem de exclusao e
  quanto de heterogeneidade — exigiria o dial do `D-004`, que morreu depois;
- texto historico integral: `direcoes-historico.md` §1.

### D-002. `δ` como funcional preditivo, nao como rotulo — 🗄️ MORTO com a linha (05/ago)

**Classe provavel: D2. Custo: baixo** (dados do Exp08 ja em JSON).

A tese: se `δ_∞(3)` e funcional so da distribuicao de `φ(n)/n` (colapso grafonico
do Exp08, CV intra-bin 0,04–0,05), entao da para **projetar** um grafo com `φ/n`
prescrita e **prever `δ` antes de medir** — convertendo `δ` de observavel em
predicao falsificavel. Morte declarada: previsoes fora da barra de erro em
qualquer familia rebaixam o colapso a aproximacao descritiva.

**Por que esta morto:** o objeto e `δ` no `TCG_n`, e essa linha foi arquivada em
03/ago. Reabrir exige decisao explicita do dono (`estado.md`), nao briefing novo.
**Ressalva que sobrevive a ele** e vale para qualquer sucessor: "preditivo" aqui
significaria **numericamente previsivel**, nunca forma fechada — a distribuicao de
`φ(n)/n` e singular e o β-grafon e transcendental (`LOG_PESQUISA.md` item 2).

### D-003. (R0 — especulacao) Pressao de exclusao e a "rigidez" do crux da RH

**Classe: R0 especulativa. NAO delegar sem decisao do dono.** Registrada por
transparencia, nao como recomendacao. **Unico item nao encerrado desta secao — e
ele nao e acionavel pelo diretor.**

O `brain` (`brain/proximos passos 16 07 2026.md`, §5 e O-06) sustenta que
`OFF_k = 0` — a decorrelacao exata do CRT — une as frentes, e que o crux da RH e
provar, **sem assumir RH**, que a inclusao-exclusao do CRT restringe a variancia de
`ψ(X)` a `o(X^σ)` para todo `σ > 1/2`. Este lab mediu **quanto a exclusao do CRT
suprime contagens abaixo do esperado dado os graus**, mostrou que a supressao tem
limite (`δ_∞(3) ≈ 0,929`) e a reduziu a uma integral 1D. A especulacao: "pressao de
exclusao" e "rigidez" seriam o mesmo objeto em escalas diferentes.

**Por que provavelmente esta errada:** ponte entre observavel combinatorio finito e
bound analitico assintotico costuma quebrar na traducao — la e variancia de `ψ(X)`
com `X → ∞`, aqui e contagem de cliques em `n` finito. Nao ha ponte demonstrada, so
analogia de forma. **Teste fraco e barato, se o dono quiser:** a pressao de exclusao
escala com `n` de forma compativel com o bound de variancia que o crux exige, ou
nao? Um "nao" mata a analogia por poucos reais.

### D-004. Dial de exclusao a densidade fixa via `G(n,m,p)` — 🗄️ MORTO pelo proprio criterio (05/ago)

**Registrado em 29/jul (ciclo 6) e adiado no mesmo ciclo**, com condicao de morte
escrita: *"se o `B-006` der o desfecho 1 (sem residuo), este candidato morre com
ele — nao ha o que decompor."*

**O criterio disparou, e por duas vezes:** o `B-006` achou residuo em `R` mas o
componente `F` o absorveu (`N-005`, 12/12), e a `N-008` fechou a linha no alvo de
mistura convergido (`tcgDentroDaFaixa_k(F) = true`, k=3,4,5). Nao sobrou efeito do
`TCG_n` para decompor entre exclusao e heterogeneidade. **Morto por
pre-registro, nao por juizo novo deste ciclo.**

**O que fica utilizavel de graca, se algum lab precisar do dial:** o `p` do modelo
`G(n,m,p)` de random intersection graphs (Karonski–Scheinerman–Singer-Cohen, CPC 8
(1999) 131–159, **ficha conferida, HTTP 429, nao aberto**; Rybarczyk–Stark
`arXiv:1609.01699`; Bloznelis–Kurauskas, EJC 24(2) (2017) #P2.5) **e literalmente um
dial de forca de exclusao**, com assintotica publicada — logo teto de "validacao
numerica da literatura" (Artigo 5.3). **Ressalva de desenho, obrigatoria antes de
qualquer medida:** `G(n,m,p)` tem aresta por intersecao **NAO vazia** e o objeto
deste lab e o **complemento** (aresta por intersecao **vazia**); traduzir sem
escrever isso e a classe de erro da `LT-003`.

## Observacoes de acompanhamento

(ciclos ociosos e passes registram aqui sinais de progresso ou travamento, sem
intervir em tarefa em andamento. Entradas de 26/jul a 29/jul: `direcoes-historico.md` §2)

- **2026-08-05 (passe de consolidacao)** — nenhuma tarefa delegada, por desenho.
  `LOG_PESQUISA.md`: 863 → ~570 linhas, "O que NAO fazer" de **17 para 13** itens
  (teto 15), pilha de "Estado anterior" movida integral para `LOG_HISTORICO.md`.
  `direcoes.md`: 977 → ~200 linhas, resto integral em `direcoes-historico.md`.
  **Achado do passe:** `D-002` e `D-004` estavam mortos desde 03/ago pelos proprios
  criterios e continuavam listados como candidatos — o backlog aparentava ter fila e
  nao tinha. Nenhum dado bruto lido; nenhum script executado.

## Licoes de desenho

O que os resultados ensinam sobre **como desenhar o proximo experimento** — nao
sobre a hipotese. Ver tambem `_governanca/LICOES-TRANSFERIVEIS.md`.

- **LD-001 (de `N-001`, 28/jul) — faixa limpa e recurso escasso; gaste-a por ultimo,
  nunca em exploracao.** A `N-001` respondeu tudo em faixa **ja contaminada** (TCG
  n≤60, Paley q≤389) porque a pergunta era comparativa, nao preditiva; o `B-003`
  repetiu o principio e **proibiu** `q ≥ 461` ao executor para preservar o holdout.
  *Regra pratica:* antes de autorizar escala nova, pergunte se a exploracao **precisa**
  dela ou se so ficou mais confortavel — contaminar e irreversivel. O holdout
  `n ∈ {80,100,120}` chegou **intacto** ao arquivamento da linha; foi esta regra.
- **LD-002 (fusao de `LD-002`+`LD-003`, de `N-001`, 28/jul; fundidas em 05/ago) —
  meça o confundidor na EXPLORACAO, e nao aceite argumento de direcao no lugar da
  medida.** Sao a mesma armadilha vista de dois lados. (i) Confundidor que pode matar
  a proposta inteira — a sensibilidade a mistura da cadeia de swaps — deve ser medido
  onde a morte e barata, nao dentro da confirmacao, onde custa a tentativa do Artigo
  6.3; *custo evitado: uma tentativa de duas*. (ii) A propria nota argumentou, e
  provavelmente com razao, que sub-mistura empurraria `δ` para 1 e que os deficits
  seriam limites inferiores conservadores — **e o argumento nao substituiu** as tres
  linhas de codigo que rodam a mesma escala com `100·m` e `400·m` swaps. *Por que a
  fusao:* o `PP-001` mostrou o preco de nao ter medido cedo — a escada inteira
  `R`/`M`/`F` foi medida num alvo de mistura que o proprio lab classificava como nao
  convergido, e mudar o alvo por fator 5 deslocava `z(F)` em `+0,342/+0,386/+0,435`,
  **comparavel ao valor alegado**.
- **LD-004 (de `N-002`, 28/jul) — a premissa de um candidato de backlog nao e dado;
  vire-a portao medido antes de o executor lê-la como verdade.** O `D-001` afirmava
  que restringir a coprimalidade a `[n,2n]` "achataria" os graus; aritmetica elementar
  sugeriu o **contrario** (todo primo `p ∈ (n,2n]` e **universal**, `≈ n/ln n` deles
  por PNT), e a medida confirmou: `nUniversais(INT) = π(2n) − π(n)` **exato**. *Custo
  evitado:* um item inteiro lido como "preencheu a celula regular" sem ter preenchido —
  classe de erro da `LT-003`, que nenhum controle estatistico pega. *Correcao, e custa
  uma frase:* `cvGraus` e `nUniversais` viraram **portao** medido antes de qualquer `δ`.
  **Regra pratica: todo candidato de backlog carrega uma premissa nao medida; ache-a e
  meça-a no mesmo briefing.**
- **LD-005 (de `N-002`, 28/jul) — nomeie qual objeto e o REAL e qual e o NULO, com
  essas palavras.** O item 4 do `B-003` foi executado ao pe da letra e mediu a coisa
  errada: `P_q` **contra** o circulante, quando a pergunta pedia o circulante **contra**
  o null de swap. O briefing e que era ambiguo. *Custo real:* meio item de exploracao,
  mais o vies de assimetria que tornou os numeros inutilizaveis (`LT-011`). *Correcao no
  `B-004`:* **"tome o circulante como o grafo REAL (nao como null)"**, explicito.
- **LD-006 (de `N-003`, 29/jul) — declare a degenerescencia ANTES de rodar, quando a
  aritmetica ja a preve.** `δ₅(COMP[n,2n]) = 0` nas quatro escalas porque todo composto
  de `[n,2n]` tem fator `≤ √(2n)`, logo `ω ≤ π(√(2n)) = 4` para `n ≤ 60`: **nao existe
  `K₅` para contar**. A nota teve de excluir metade do item e registrar *"precisei de
  `n = 61` e nao fui"*. *Custo real:* meio item, mais um ciclo de atraso por um numero
  que custa segundos. *Correcao no `B-005`:* toda familia nova chega com `omegaTeorico`
  calculado **no briefing** e a degenerescencia nomeada **por escala**. *Regra pratica:*
  se voce consegue calcular `ω` com aritmetica de guardanapo, calcule — e diga ao
  executor qual `k` e legivel em qual escala. Vale para qualquer observavel indexado por
  ordem, nao so cliques.
- **LD-009 (de `N-004`, 29/jul) — quando voce ja sabe qual numero vai sair, escreva no
  briefing QUAL FRASE e permitida a partir dele.** O diretor previu na secao "Fraqueza"
  do `B-005` que o item 3 daria deficit grande e **quase definicional**
  (`ω(Kneser) = ⌊P/2⌋ ∈ {4,5,6}`), com estimativa de guardanapo `δ₅ ≈ 0,1`; medido,
  `δ₅(K(10,2)) = 0,1117`. Porque a restricao — *"o entregavel e a resposta BINARIA mais
  o sinal; a magnitude NAO e comparavel a do `TCG_n`; PROIBIDO decompor em X %/Y %"* —
  estava escrita **antes**, a nota entregou exatamente isso, sem tentacao de ler
  magnitude. *Custo evitado:* tratar `δ₅ = 0,11` como "o mesmo fenomeno" de `δ₄ ≈ 0,84`.

**Retiradas em 05/ago por absorcao (texto integral em `direcoes-historico.md` §3):**

- `LD-003` — fundida na `LD-002` acima (mesma armadilha, dois lados).
- `LD-007` (calibre o zero da estatistica antes de interpretar desvio de 1) →
  generalizada como apendice da **`LT-012`**; medida e confirmada na `N-004` item 1.
- `LD-008` (variavel-mecanismo precisa de dois testes: zere-a, e veja se ordena) →
  generalizada como **`LT-015`**.
- `LD-010` (nulo que ganha uma restricao ganha varias) → generalizada como **`LT-016`**;
  o custo local esta no `LOG_PESQUISA.md` item 13(b).

## Levantamentos bibliograficos

> **Fonte primaria verificada** em todos. Texto integral, com citacoes e trechos
> transcritos, em `direcoes-historico.md` §4 — o indice abaixo existe para o diretor
> saber **se precisa abrir**, sem ler 600 linhas por ciclo.
>
> ⚠️ *Cuidado permanente:* verificar a fonte primaria, nunca resumo automatico de
> busca. Um levantamento anterior deste projeto atribuiu a dois artigos um mecanismo
> que nenhum continha e custou **dois ciclos** para retratar.

| id | pergunta | veredito | onde foi usado |
|---|---|---|---|
| `L-001` | quasialeatoriedade implica `δ_k(P_q) → 1` para todo `k` fixo? | **Sim, e corolario conhecido** — Chung–Graham–Wilson 1989 `P1(l)`; Teorema 2.6 do survey Krivelevich–Sudakov `arXiv:math/0503745`; Teorema 4.10 (Alon) da o limiar `q ≫ 4^{k−2}`. Denominador: Greenhill–Isaev–McKay, CPC 30 (2021) 460–497 | fechou o ramo Paley (`N-002`); retirou `IPR-P-001` |
| `L-002` | o grafo de coprimalidade em `[n,2n]` tem literatura? ha assintotica de `E[N_k]` com graus a `Θ(n)` de `λn`? | `TCG_n` **tem nome publicado** (Banerjee, `arXiv:2506.10583v2`; familia atribuida a Erdős, *Mat. Lapok* 12 (1961)); o **recorte `[n,2n]` nao existe**; a condicao (1.2) de Greenhill–Isaev–McKay **exclui** o `TCG_n` (`‖Δ‖_∞/n` = 0,351–0,372, nao decrescente) | `N-003`; origem do vao da `OP-037` |
| `L-003` | contagem de cliques em Kneser `K(P,r)` e literatura? random intersection graphs antecipam a celula? | `ω(K(P,r)) = ⌊P/r⌋` publicado (Merino–Mütze–Namrata, STOC 2023); `N_k(K(P,r))` e **identidade combinatoria**; RIG medem **outro objeto** (aresta por intersecao **nao vazia**, regime esparso) | `N-004`; teto de recompensa do Kneser |
| `L-004` | o swap bipartido de margens fixas e metodo novo? o acordo `TCG_n` × `R` de 1a ordem e achado? | **Nao e novo** — Ryser (1957), teorema do intercambio. **Nao e achado** — a 1a ordem e **Erdős–Kac (1940)**; so o residuo de 2a ordem podia ser conteudo | `N-005`; baixou o teto por fonte primaria |
| `L-005` | ha irredutibilidade publicada para cadeia de swap sob restricao? | **Nao para esta classe.** O publicado cobre **zeros estruturais** (Rapallo–Yoshida; Godard); a restricao do `F`/`M` e de **padrao de linha**, nao coberta | `N-006`; `LOG_PESQUISA.md` item 13(c); `OP-042` |
