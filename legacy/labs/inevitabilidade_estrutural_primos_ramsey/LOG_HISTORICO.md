# LOG_PESQUISA — estados superados (arquivo)

> Criado em 2026-08-05 pelo **passe de consolidação** do diretor
> (`protocolo.md`, "Tetos de tamanho" e "Passe de consolidação").
>
> Este arquivo guarda, **na íntegra e sem reescrita** (§43), a pilha de blocos
> "Estado anterior" que o `LOG_PESQUISA.md` acumulava. Eles são **cronologia** —
> o mesmo papel do `pesquisa/diario.md` — e o `LOG_PESQUISA.md` é o índice
> **curado**. Manter os dois no mesmo arquivo fazia o diretor ler 235 linhas de
> estado vencido por ciclo.
>
> **O diretor NÃO lê este arquivo** no ciclo normal, do mesmo modo que não lê
> `pesquisa/estado-historico.md`. Ele existe para auditoria e para reconstruir
> por que uma decisão foi tomada na data em que foi.
>
> Nada aqui foi editado: o conteúdo abaixo é o recorte literal das linhas
> 628–863 do `LOG_PESQUISA.md` como estava em 2026-08-05.

---

## Estado anterior (2026-08-02, após o `PP-001`) — o pré-parecer disse que a proposta seria devolvida, e o defeito é o ALVO DE MISTURA nunca pré-registrado

**O que ficou sabido, e é o item mais acionável que este lab produziu desde a `N-004`:** a
estatística `zTriagem_k` da escada `R`/`M`/`F` foi medida inteira num **alvo de mistura de
`20·` incidências que o próprio lab mede como não convergido** (`N-006` §4.2: drift monotônico
em `k`, negativo em 6/6 células, acima de 2 erros-padrão da média em 4/6). Mudar esse parâmetro
por um fator 5 desloca `z(F)` em **+0,342 / +0,386 / +0,435** (n=60, k=3/4/5) — **comparável ao
valor inteiro alegado**, que é 0,826 / 0,960 / 1,115. Enquanto o alvo não for fixado por
critério declarado, **nenhum número desta escada é pré-registrável**, e a leitura *"o `TCG_n`
cai dentro da faixa do `F`"* é uma afirmação sobre o alvo `20·`, não sobre os objetos.

**A leitura BINÁRIA continua de pé, e é o que sobreviveu:** `tcgDentroDaFaixa_k(F) = true` e
`tcgDentroDaFaixa_k(R) = false` nos **dois** alvos já medidos (`20·` e `100·`), 6/6 células.
Isso é medida e não muda. O que não está estabelecido é o **valor**, e a proposta era sobre
valores.

**O que o pré-parecer `PP-001` (custo zero, 01/ago) estabeleceu — e ele é o melhor retorno por
unidade de custo do loop até hoje, junto com a calibração do zero da `N-004`:**

1. o esboço de `IPR-P-002` **seria devolvido**, e o defeito mais grave é a **`LT-005`**:
   a `zTriagem_k` já tinha produzido o resultado **negativo** (`δ_k` **não separa** o `TCG_n`
   do ensemble `F`, 12/12) e o esboço a trazia de volta como **evidência positiva** com o alvo
   da tese trocado. **Corrigível, não fatal** — porque a queima aconteceu num ponto de operação
   não convergido, e completar o red team no alvo certo **não é reciclar**;
2. **dois defeitos devolvem sozinhos, independentemente do primeiro:** (a) o esboço declarava
   um **teto de recompensa apoiado numa referência que ele mesmo nomeia e não leu**
   (arXiv:2508.18731); (b) com **20 realizações por célula não existe percentil 99 empírico**
   (a resolução para em ~p95), logo o desenho **não pode** satisfazer o Artigo 3.2 *nem em
   princípio* — defeito que quatro notas deste lab carregaram sem que ninguém visse;
3. **a ordenação `z(R) > z(M) > z(F)` não serve de tese**, e por três razões independentes:
   ela já está implicada pela tabela de proximidade de 1ª ordem da `N-006` §5.2 (é `LT-001` no
   formato "predição fora da amostra"); ela não é o teste da `LT-015`, porque `R`, `M` e `F`
   **não são pontos casados**; e ela só é falsificável por artefato de mistura;
4. **o menor conserto** é (a) o portão de literatura de custo zero, **logicamente anterior a
   tudo**; (b) **UMA** medida — fixar o alvo convergido; (c) redação (declarar a classe do
   Artigo 3; tese como **binário** `tcgDentroDaFaixa_k`; "componente alcançável a partir de
   `B(n)`" no lugar de "ensemble", já que a irredutibilidade sob restrição de padrão de linha
   **não está estabelecida na literatura** — `OP-042`).

**O que impede uma proposta hoje é uma coisa só, e ela tem data para acabar:** o `B-009`
(despachado 02/ago) fecha o portão de literatura e fixa o alvo. **Todos os cinco desfechos dele
são terminais** — `IPR-P-002` escrita, ou linha `δ_k` arquivada. Não há desfecho "explorar
mais", e isso é desenho, não sorte.

**Trava aberta que a proposta herda:** `grauMin(TCG_n)` diverge entre `N-005` §3.1
(8/10/14/16) e `N-006` §5.1 (7/9/11/13) em 4/4 escalas. Item 2 do `B-009`. Até reconciliar,
**`grauMin` não pode ser citado** em critério pré-registrado (§43).

**Lição global gerada neste ciclo:** `LT-017` em `_governanca/LICOES-TRANSFERIVEIS.md` — *o
orçamento de amostragem é um parâmetro livre do pré-registro*. Vale para todos os labs.
Oportunidade registrada: `OP-045` (o descompasso Artigo 3.2 × §28).

Ciclos do loop até hoje: `B-001`/`T-001` (timeout, zero artefato — 1 das 2 tentativas do
Artigo 6.3), `B-002`→**N-001**, `B-003`→**N-002**, `B-004`→**N-003**, `B-005`→**N-004**,
`B-006`→**N-005** (arquivada 02/ago), `B-007`→**N-006**, `B-008`→**N-007**, `T-009`→**PP-001**
(pré-parecer, custo zero, não conta como exploração), `B-009`/`T-010` (pendente).

---

## Estado anterior (2026-08-01, após a N-007) — o teto de literatura FECHOU pelo lado de fora, e o vão do denominador continua

**O que ficou sabido, e é definitivo para dois artigos:** a linha `δ_k` depende de o
**denominador** `⟨N_k(null grau-preservado)⟩` não ter assintótica publicada para grafos
densos com graus `Θ(n)`-heterogêneos (o **numerador** já é literatura — Tóth 2002, produto
de Euler `A_k`, citado no próprio `codigo/exp03_euler_product_dk.js`). Esse vão (`OP-037`)
**continua aberto, agora com dois artigos que o excluem por mecanismos diferentes**:

| artigo | por que não cobre o `TCG_n` | onde está medido |
|---|---|---|
| Greenhill–Isaev–McKay, `arXiv:1801.09813`, *CPC* 30 (2021) | condição (1.2) exige `‖Δ‖_∞/n ≤ n^{−1/2+ε}`; o `TCG_n` dá **0,351–0,372, não decrescente**, contra teto 0,183–0,129 | `L-002`/`N-003`, `OP-037` |
| Larkin–McKay–Tian, `arXiv:2510.24276v1` (28/out/2025) | os **próprios autores** excluem o regime denso, §2.1: *"Their results cover dense degree sequences which our theorems do not cover"*; o `TCG_n` é denso (0,6220–0,6368) | `N-007` item 0, fonte primária |

**Duas correções factuais que a `N-007` estabeleceu, e que evitam re-erro:** (i) o
`arXiv:2510.24276` **não é extensão** do `arXiv:1801.09813` — o paper de 2021 **não consta
das referências** dele; ele estende a linhagem esparsa (Gao–Ohapkin 2023, McKay 1981/2010),
logo perguntar "essa extensão relaxa a (1.2)?" é pergunta mal-posta; (ii) ele **não** fornece
a razão `N_k(real)/⟨N_k(null)⟩` em ponto nenhum — seu objeto é `P(X ⊆ G)` para `G` sorteado,
só o denominador, e nem na forma de contagem esperada de `K_k`.

⚠️ **O enunciado honesto do teto mudou, e usar o antigo é erro:** não escreva *"o
denominador não tem cobertura publicada"*. Escreva ***"sem cobertura publicada CONHECIDA, com
um candidato forte ainda não verificado"***. O candidato é **Isaev–McKay, `arXiv:2508.18731`
(26/ago/2025), "Asymptotic enumeration of graph factors by cumulant expansion"**, referência
[4] do artigo acima; abstract verbatim: *"Let `G` be a dense graph … The average degree can
be any power of `n` and the variation in degrees can be very large."* — **exatamente a
conjunção que os outros dois excluem**. Ninguém leu o enunciado do teorema. *Custo real
evitado:* uma proposta cujo item "teto de recompensa" se apoiasse em ausência de cobertura
seria desmontada por uma referência que a própria nota do lab já nomeia — e a revisão
adversarial gastaria a **última** tentativa do Artigo 6.3 desta linha para dizer isso.

**Trava aberta antes de `IPR-P-002`:** `grauMin(TCG_n)` em n=30/40/50/60 vale **8/10/14/16**
na `N-005` §3.1 e **7/9/11/13** na `N-006` §5.1 — duas notas **aceitas**, mesma quantidade,
diferente em **4/4**, com todas as outras colunas do portão coincidindo. **A proposta não
pode citar `grauMin` sem reconciliar** (§43; família da `LT-006`/`LT-014`); ou não usa a
quantidade, ou a reconciliação entra como item 0 da confirmação.

**Estado do ciclo:** `N-004` **arquivada** pelo Artigo 6.4 (conteúdo preservado fora dela:
`LT-012` "calibre o zero" e `LT-015`); `N-005`/`N-006`/`N-007` abertas de propósito;
pré-parecer `T-009` despachado sobre o esboço de `IPR-P-002`. **Restam 2 ciclos** do teto do
dono.

## Estado anterior (2026-07-29, após a N-005)

Melhor resultado continua **R2** (Exp07). **O lab tem, pela primeira vez, um resíduo que
sobrevive a um nulo que absorve a estrutura de incidência inteira — e um nulo um degrau
acima que o absorve.** `R` (as duas margens de `B(n)` exatas): `TCG_n` **fora** da faixa em
12/12 células, `zTriagem_k` = +2,159 a +4,295, sinal positivo em 12/12. `F` (`R` + `∏
primos ≤ n`): **dentro** em 12/12, `|zTriagem_k|` = 0,826–1,539. Leitura fixada pela escada
do briefing: **o resíduo é a viabilidade de produto — restrição de tamanho, não estrutura
multiplicativa fina**, e chamá-lo de "aritmética" sem qualificador continua **proibido**
(item 15, agora por medida).

**O teto de recompensa desta linha baixou neste ciclo, e baixou por fonte primária, não por
cautela** (`L-004`, transcrita para `direcoes.md`): o método é padrão — **Ryser (1957)**,
teorema do intercâmbio, garante a irredutibilidade do swap bipartido de margens fixas — e a
**1ª ordem é literatura desde 1940**: o acordo entre `TCG_n` e `R` em densidade, `cvOmega`
e `grauMedio` é **Erdős–Kac numérico**. Sobra como conteúdo possível **o resíduo de 2ª
ordem, e a atribuição dele**. Nada entrou no `REGISTRY`; `avancos.md` continua vazio,
corretamente.

**O buraco que impede uma proposta hoje mudou de natureza pela terceira vez, e agora é de
ATRIBUIÇÃO, não de medida.** A escada fechou, mas o `F` restaura **quatro** coisas ao mesmo
tempo (viabilidade, `nUniversais` exato, densidade, `cvGraus`) — logo o "dentro" não isola
nenhuma delas (item 16). E pesam sobre a leitura dois riscos de método que ninguém tinha
notado: **sub-mistura** da cadeia restrita (0,65–0,82 rejeições por troca aceita) e
**irredutibilidade** do subespaço restrito, que Ryser não cobre (item 17). Despachados como
`B-007` — ensemble intermediário `M` (`nUniversais` casado por construção, **sem**
restrição de produto), diagnóstico de deslocamento/mistura das três cadeias, e o
levantamento `L-005`. **Zero faixa limpa consumida**; holdout `n ∈ {80,100,120}`
**intacto**.

**O desfecho que destravaria a `IPR-P-002` era `R` fora E `F` fora, e não ocorreu.** A
tentativa restante do Artigo 6.3 **continua não gasta** — deliberadamente.

Ciclos do loop até hoje: `B-001`/`T-001` (timeout, zero artefato — 1 das 2 tentativas do
Artigo 6.3), `B-002`/`T-002` (**N-001**), `B-003`/`T-003` (**N-002**), `B-004`/`T-004`
(**N-003**), `B-005`/`T-005` (**N-004**), `B-006`/`T-006` (**N-005**, 4/4 itens, ground
truth 5/5, 396,4 s, zero escalas puladas, zero faixa limpa), `B-007`/`T-007` (pendente —
desconfundir o ensemble `F`: ensemble intermediário `M`, deslocamento e mistura das
cadeias, irredutibilidade sob restrição).

---

## Estado anterior (2026-07-29, após a N-004)

Melhor resultado continua **R2** (Exp07). **A célula do `D-001` deixou de estar vazia — e a
resposta dela retirou a leitura publicável do lab em vez de confirmá-la.** `K(P,2)`,
exatamente regular (`cvGraus = 0`), tem `δ_k < 1` com 15,4–51,9 σ: **exclusão dura sozinha
produz déficit**, a heterogeneidade não é necessária, e no par casado em densidade o
regular tem o déficit **maior**. Consequência: *"δ discrimina heterogeneidade aritmética de
graus"* está **fora de uso sem qualificador** (item 12, agora com medida em vez de
cautela). **Nenhum número do lab é invalidado.** `avancos.md` continua vazio,
corretamente, e nada entrou no `REGISTRY`.

**O zero da estatística está medido e no lugar** (item 1 da `N-004`, 12/12 células a
≤ 1,00 erro-padrão da média de 1) — o buraco que a `N-003` nomeou está fechado, e ele
**validou** quatro ciclos de `δ_k` em vez de corrigi-los. O TCG continua com **dois nulos**
(swap microcanônico + β canônico) e **fora do alcance da literatura** (`‖Δ‖_∞/n` =
0,351–0,372, não decrescente, contra o `≤ n^{−1/2+ε}` de Greenhill–Isaev–McKay).

**O buraco que impede uma proposta hoje mudou de natureza, e é mais básico que o
anterior.** Não é mais "falta um controle": é **"sobra alguma coisa de aritmética no
déficit do `TCG_n`?"**. O `TCG_n` é um grafo de disjunção e o lab nunca randomizou a
aritmética preservando a incidência — a triagem `LT-012` que encerrou o ramo Paley em
17,9 s **nunca foi feita no lado TCG** (item 15 do "O que NÃO fazer"). Despachada como
`B-006`, com escada de três ensembles e **zero faixa limpa consumida**. A heurística CRT
dá razão a priori para esperar "sem resíduo" — e é justamente por isso que medir agora,
antes de gastar a última tentativa do Artigo 6.3, é o movimento certo.

Ciclos do loop até hoje: `B-001`/`T-001` (timeout, zero artefato — 1 das 2 tentativas do
Artigo 6.3), `B-002`/`T-002` (**N-001**), `B-003`/`T-003` (**N-002**), `B-004`/`T-004`
(**N-003**), `B-005`/`T-005` (**N-004**, 5/5 itens, ground truth 4/4, 52,8 s, zero escalas
puladas, zero cortes), `B-006`/`T-006` (pendente — triagem `LT-012` do TCG por
randomização da incidência, escada `R`/`F`/`W`, mais o levantamento `L-004`).

---

## Estado anterior (2026-07-29, após a N-003)

Melhor resultado continua **R2** (Exp07). **O lab tem hoje um ramo só, e uma pergunta
só.** O Paley acabou (item 14 do "O que NÃO fazer"); o TCG sobrou, com **dois nulos**
(swap microcanônico + β canônico, déficit sobrevivendo aos dois) e **fora do alcance
da literatura** (graus desviam `Θ(n)`, `‖Δ‖_∞/n` = 0,351–0,372 medido e não
decrescente, contra o `≤ n^{−1/2+ε}` que Greenhill–Isaev–McKay exige). O que **impede
uma proposta hoje** é um buraco só, e é de **interpretação**: a célula "regular +
exclusão" do `D-001` continua vazia depois de duas tentativas por recorte, e o par
bem casado `TCG`×`INT` mostra que **`cvGraus` não ordena o déficit**. `avancos.md`
continua vazio, corretamente.

**Buraco novo, nomeado neste ciclo e ainda não medido:** o lab nunca mediu **o zero
da própria estatística**. Toda leitura sua supõe `δ_k = 1` na ausência de sinal, e
isso é testável de graça — pôr uma realização do null de swap no lugar do grafo real.
Despachado como item 1 do `B-005`. Se o zero estiver deslocado, **todo** `δ_k` do lab
precisa ser relido; é o desfecho de maior consequência e o mais barato de obter.

Ciclos do loop até hoje: `B-001`/`T-001` (timeout, zero artefato — 1 das 2 tentativas
do Artigo 6.3), `B-002`/`T-002` (**N-001**), `B-003`/`T-003` (**N-002**),
`B-004`/`T-004` (**N-003**, 4/4 itens, ground truth 4/4, 32,8 s, zero escalas
puladas), `B-005`/`T-005` (pendente — calibração do zero, célula do `D-001` por
construção via Kneser, desconfundimento de densidade da `COMP`, e o `n=61` que a
`N-003` declarou precisar e não tocou).

---

## Estado anterior (2026-07-28, após a N-002)

Melhor resultado: **R2** (Exp07, δ_∞(3) ≈ 0,9293, dois métodos independentes
concordando a ~1%). O que era "resultado mais forte para publicação futura" — o
contraste `δ_TCG < 1 = δ_Paley` sob protocolo idêntico (Exp09) — **está rebaixado
por duas medidas próprias**: ele é específico de k=3 (cai ~95× em k=4, **N-001**) e
**se inverte em k=5** numa das escalas (0,79× em q=101, **N-002**). Enunciá-lo sem
o qualificador de ordem, ou sem o controle do `D-001`, está agora nos itens 12 do
"O que NÃO fazer". Nada no REGISTRY, nada promovido — corretamente. `avancos.md`
continua vazio: nenhuma confirmação sob o rito do loop até aqui.

**O lab tem hoje um ramo só.** O Paley saiu da pesquisa (validação numérica da
literatura, Artigo 5.3); o TCG sobrou, fortalecido pelo item 1 da `N-002`
(déficit imune à mistura) e **não alcançado** pela literatura (graus fora da
faixa de Greenhill–Isaev–McKay por `Θ(n)`). Os dois buracos que impedem uma
proposta hoje são: **a interpretação** (heterogeneidade × exclusão — `D-001`, a
célula vazia) e **o segundo modelo nulo do TCG**, que o Artigo 3.2 exigirá e que
não existe. O `B-004` ataca exatamente esses dois.

Lab **inscrito** no loop autônomo em 2026-07-26 (`_governanca/LABS-INSCRITOS.md`,
prefixo `IPR`, veredito pelo motor compartilhado `_governanca/ferramentas/veredito.js`).
Contadores começaram em zero; Exp01–Exp09 não entram neles.

Ciclos do loop até hoje: `B-001`/`T-001` (timeout, zero artefato — 1 das 2
tentativas do Artigo 6.3), `B-002`/`T-002` (**N-001 entregue**), `B-003`/`T-003`
(**N-002 entregue**, 4/4 itens, 283,7 s), `B-004`/`T-004` (pendente —
circulante *contra* o null de swap, literatura do grafo `[n,2n]` e da faixa de
graus larga, célula vazia do `D-001` com portão de `cvGraus`, segundo null do TCG
pelo β-model canônico).
