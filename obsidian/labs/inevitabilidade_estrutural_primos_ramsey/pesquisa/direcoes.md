# Backlog de direcoes — IPR

Mantido pelo diretor nos ciclos ociosos. **Nada aqui e briefing oficial nem
proposta** — e insumo de direcao: candidatos com justificativa e classe provavel
na regua de refutacao (D1/D2/D3). Rascunho aqui NAO conta no teto de exploracao.

> **Origem desta primeira leva (2026-07-26):** revisao externa do lab feita a
> pedido do dono, a partir da leitura de `../LOG.md`, `hipoteses/INDEX.md`,
> `validacoes/INDEX.md` e do `../LOG_PESQUISA.md`. Nenhum experimento foi
> rodado; sao propostas de teste, nao resultados. A autoria das linhas de
> pesquisa e do dono do projeto (§0.2 do AGENTS.md).

## Candidatos a briefing/proposta

### D-001. O desenho de Exp04–Exp09 esta CONFUNDIDO em dois pontos ✅ RESOLVIDO (29/jul, N-004)

> **✅ ENCERRADO em 2026-07-29 pela `N-004`. A tabela 2x2 esta preenchida, e a resposta e
> a Explicacao B.** A celula "regular + exclusao" foi preenchida **por construcao** (grafo
> de Kneser `K(P,2)`, vertice-transitivo, `cvGraus = 0` **exato** em 4/4 escalas,
> `nUniversais = 0`, densidade casada com a do `TCG_n`) e mediu **`δ_k < 1` com 15,4–51,9 σ**
> em k=3,4,5. A celula "heterogeneo sem exclusao" e ocupada pelo **proprio null de swap** e
> deu `δ_k = 1` a <= 1,00 erro-padrao da media (item 1 da `N-004` — e a calibracao do zero).
>
> | | heterogeneo | regular |
> |---|---|---|
> | **com exclusao dura** | `TCG_n` — `δ₄ ≈ 0,84` | **`K(P,2)` — `δ₄` = 0,442–0,715** ✅ |
> | **sem exclusao dura** | **realizacao do null — `δ_k` = 1,000** ✅ | `P_q` / circulante — `δ ≈ 1` |
>
> **Desfecho: Explicacao B viavel, Explicacao A nao e necessaria.** Exclusao dura
> **sozinha**, com heterogeneidade **zero**, produz deficit. E o item 4 da `N-004` mostrou
> que `cvGraus` **nao ordena** o efeito nem em par casado em densidade (o regular tem
> deficit **maior**). Consequencia registrada no `LOG_PESQUISA.md` item 12: a frase *"δ
> discrimina heterogeneidade aritmetica de graus"* **nao pode ser enunciada sem
> qualificador**.
>
> **O que este D-001 NAO resolveu, e nao se deve ler nele:** quanto do deficit do `TCG_n`
> vem de exclusao e quanto de heterogeneidade. A magnitude do Kneser **nao** e comparavel
> (a exclusao dele e muito mais dura, `ω = ⌊P/2⌋`), e a decomposicao exigiria um dial a
> densidade fixa — registrado agora como **D-004**. A pergunta que substituiu esta esta no
> `B-006`: *sobra alguma coisa de ARITMETICA no deficit do `TCG_n`?*
>
> Historico do candidato preservado abaixo (§43 — registro datado se clarifica com nota,
> nao se reescreve). Note que o "teste minimo" original propunha o **recorte** `[n,2n]`,
> que a `N-003` provou **esgotado** (8/8 celulas reprovando o portao de `cvGraus`) — foi a
> **construcao** que resolveu, e essa e a `LT-013`.

**Classe provavel: D3** (decide entre modelos rivais explicitos). **Custo: baixo**
— reusa integralmente o protocolo de swap dos Exp04–07.

O lab conclui que o deficit `δ` e "assinatura de heterogeneidade aritmetica de
graus" (Exp09). Mas o suporte empirico sao **dois pontos**, e eles nao separam
duas explicacoes rivais:

| | heterogeneo | regular |
|---|---|---|
| **com exclusao dura** | TCG — `δ = 0,929` | *(celula vazia)* |
| **sem exclusao dura** | *(celula vazia)* | Paley — `δ = 1,0000` |

- **Explicacao A (a do lab):** o que gera deficit e a **heterogeneidade da
  sequencia de graus**.
- **Explicacao B (rival):** o que gera deficit e o **tipo de restricao** —
  coprimalidade impoe exclusao local dura ("no maximo 1 multiplo de `p` por
  clique"); residuosidade quadratica nao impoe exclusao nenhuma.

As duas celulas vazias da diagonal separam A de B. Enquanto elas nao forem
preenchidas, a conclusao do Exp09 esta subdeterminada pelos dados.

**Teste minimo:** preencher pelo menos a celula "regular + exclusao" — candidato
natural: grafo de coprimalidade restrito a um intervalo `[n, 2n]`, que remove o
vertice 1 e os hubs de primos pequenos (achatando a distribuicao de graus) **sem
remover a regra de exclusao**. Medir `δ(3)` com o mesmo protocolo de swap, 20
seeds (§28).

**Sucesso / criterio de decisao:**
- `δ ≈ 1` no regular-com-exclusao -> **Explicacao A confirmada**, a conclusao do
  Exp09 se mantem e ganha o controle que faltava;
- `δ < 1` -> **Explicacao B**, e a formulacao publicada precisa mudar de
  "heterogeneidade aritmetica" para "restricao de exclusao". Os numeros
  continuam validos; a *interpretacao* muda.

**Por que vale o ciclo:** os dois desfechos sao informativos. E o resultado mais
forte do lab (contraste 436x) hoje depende de uma leitura que os dados nao
forcam.

**Pre-requisito:** ler "O que NAO fazer" em `../LOG_PESQUISA.md` — em especial
que excesso vs `G(n,p)` nao e evidencia (o null tem de ser grau-preservado).

---

### D-002. `δ` como funcional preditivo, nao como rotulo

**Classe provavel: D2** (aperta um parametro de hipotese ativa). **Custo: baixo**
— os dados do Exp08 ja estao em JSON.

O Exp08 estabeleceu que `δ_∞(3)` e funcional **so da distribuicao de `φ(n)/n`**
(colapso grafonico, CV intra-bin 0,04–0,05). O lab usa isso descritivamente. Mas
a afirmacao e mais forte do que esta sendo explorada: se `δ` e funcional dessa
distribuicao, entao e possivel **projetar** um grafo com distribuicao de `φ/n`
prescrita e **prever `δ` antes de medir**.

Isso converte `δ` de observavel em **predicao falsificavel** — a diferenca entre
descrever e predizer, e exatamente o tipo de afirmacao que o pre-registro do
loop foi feito para arbitrar.

**Teste minimo:** escolher 3 familias de grafos com distribuicoes de `φ/n`
deliberadamente diferentes (ex.: restrito a livres de quadrados; restrito a
`[n,2n]`; TCG completo), prever `δ_∞(3)` para cada uma **antes** de medir, via a
integral 1D do beta-grafon, e so entao medir.

**Morte:** se as previsoes erram fora da barra de erro em qualquer das familias,
o colapso grafonico e aproximacao descritiva, nao lei preditiva — rebaixar a
leitura do Exp08.

**Ressalva ja registrada no Exp08:** `δ_∞(3)` reduz a integral 1D mas
**provavelmente nao e elementar** (distribuicao de `φ(n)/n` singular, beta-grafon
transcendental). "Preditivo" aqui significa numericamente previsivel, nao forma
fechada.

---

### D-003. (R0 — especulacao) Pressao de exclusao e a "rigidez" do crux da RH

**Classe: R0 especulativa. NAO delegar sem decisao do dono.** Registrada por
transparencia, nao como recomendacao.

O `brain` (ver `brain/proximos passos 16 07 2026.md`, §5 e O-06) sustenta que
`OFF_k = 0` — a decorrelacao exata do CRT — e o objeto que une as frentes, e que
o crux da RH e provar, **sem assumir RH**, que a inclusao-exclusao do CRT
restringe a variancia de `ψ(X)` a `o(X^σ)` para todo `σ > 1/2`.

Este lab mede, com ~1% de precisao, **quanto a exclusao do CRT suprime contagens
abaixo do esperado dado os graus**, mostrou que essa supressao tem limite
(`δ_∞(3) ≈ 0,929`) e a reduziu a uma integral 1D.

A especulacao: "pressao de exclusao" e "rigidez" podem ser o mesmo objeto em
escalas diferentes.

**Por que provavelmente esta errada:** conexoes entre um observavel combinatorio
finito e um bound analitico assintotico costumam quebrar na traducao — o objeto
aqui e contagem de cliques em `n` finito, o objeto la e variancia de `ψ(X)` em
`X -> ∞`. Nao ha ponte demonstrada, so analogia de forma.

**Teste fraco e barato, se alguem quiser:** a pressao de exclusao escala com `n`
de forma compativel com o bound de variancia que o crux exige, ou nao? Um "nao"
mata a analogia por poucos reais.

### D-004. Dial de forca de exclusao a densidade fixa, via `G(n,m,p)` — ADIADO com motivo, nao esquecido

**Classe provavel: D2** (apertaria a decomposicao de um efeito de hipotese ativa).
**Custo: medio.** **Registrado em 2026-07-29 (ciclo 6); adiado no mesmo ciclo.**

A `N-004` §13 nomeou a lacuna: decompor o deficit do `TCG_n` entre **exclusao** e
**heterogeneidade** exigiria um **dial de forca de exclusao a densidade fixa** — uma
familia em que a dureza da exclusao varia continuamente enquanto a densidade fica presa.
A porta de entrada bibliografica **ja esta achada** (`L-003` pergunta b): o `p` do modelo
`G(n,m,p)` de **random intersection graphs** (Karonski–Scheinerman–Singer-Cohen, CPC 8
(1999) 131–159 — ficha conferida, HTTP 429, **nao aberto**; Rybarczyk–Stark
`arXiv:1609.01699`; Bloznelis–Kurauskas, EJC 24(2) (2017) #P2.5) **e literalmente esse
dial**, e o modelo tem teoria assintotica pronta.

**Por que foi adiado no ciclo 6, e as tres razoes estao escritas para nao serem
reabertas por julgamento novo:**

1. o dial serve para **decompor**; decompor so tem sentido se **houver** algo do `TCG_n` a
   decompor alem da combinatoria de incidencia — e isso e mais barato de testar antes
   (`B-006`);
2. `G(n,m,p)` e modelo aleatorio com assintotica publicada, logo medir `δ_k` nele tem teto
   declarado de **validacao numerica da literatura** (Artigo 5.3), enquanto a triagem do
   `B-006` e pergunta **interna** que nenhuma literatura responde;
3. a tentativa restante do Artigo 6.3 e **uma**. Gastar ciclo num dial que pode ficar sem
   objeto e o padrao que ja custou dois briefings ao ramo Paley.

**Quando reabrir:** se o `B-006` der o desfecho 2 ou 3 (residuo detectado — ver
`estado.md`, "Primeiro passo sugerido"), aí existe algo definido para decompor e este
candidato passa a ser o proximo natural. **Se der o desfecho 1 (sem residuo), este
candidato morre com ele** — nao ha o que decompor.

**Ressalva de desenho, ja identificada:** o modelo `G(n,m,p)` tem aresta por intersecao
**NAO VAZIA**, e o objeto do lab e o **complemento** (aresta por intersecao **vazia**).
A traducao nao e imediata e tem de ser escrita antes de qualquer medida, senao e a classe
de erro da `LT-003` (objeto medido nao e o objeto que se pensa medir).

## Observacoes de acompanhamento

(ciclos ociosos do diretor registram aqui sinais de progresso ou travamento do
lab, sem intervir em tarefa em andamento)

- **2026-07-29 (ciclo 6)** — `T-005` **concluida**: nota `N-004` entregue (5/5 itens,
  ground truth 4/4, 52,8 s contra teto de 90 min, **zero escalas puladas e zero cortes**).
  Nota **aceita integralmente**; recomendacao "explorar mais" **acatada** com o conteudo
  **redirecionado**. **`D-001` ENCERRADO** — a celula foi preenchida por construcao e o
  desfecho e a **Explicacao B**; `D-004` registrado (o dial de `G(n,m,p)`, adiado com
  motivo escrito). Bifurcacoes 2, 5 e 6 dispararam; a **3 (a unica que destravaria a
  `IPR-P-002`) NAO**, logo nenhuma proposta escrita e a tentativa restante do Artigo 6.3
  segue nao gasta. `T-006`/`B-006` despachada com a triagem `LT-012` do lado TCG, que o lab
  nunca fez — **e sem consumir faixa limpa nenhuma**. Arquivos novos em
  `pesquisa/lab/scratch/`: `B005-celula-por-construcao.js`, `B005-parcial.json`,
  `B005-run.log` (29/jul) — nomes e datas apenas, conteudo de dado bruto nao lido.
  Registradas `LD-008` e `LD-009`; criada `LT-015` e apendice na `LT-012` em
  `_governanca/`; `OP-040` registrada no `ROADMAP.md`.
- **2026-07-26** — lab inscrito no loop (`IPR`). Esqueleto `pesquisa/` criado;
  contadores comecam em zero por decisao registrada em
  `_governanca/LABS-INSCRITOS.md` (o historico Exp01–Exp09 e anterior ao
  protocolo). Nenhuma tarefa delegada ainda.

- **2026-07-27** — `T-001`/`B-001` encerrada `falhou (timeout)`, zero artefato.
  Redespachada como `T-002`/`B-002` com orcamento de custo, bitset obrigatorio e
  checkpoint por escala.
- **2026-07-28 (ciclo 4)** — `T-003` **concluida**: nota `N-002` entregue (4/4
  itens, ground truth 3/3, 283,7 s contra teto de 90 min, 1 escala pulada por teto
  de custo declarado). Nota **aceita**; recomendacao "explorar mais com o alvo
  mudado" **acatada**. `IPR-P-001` **retirada** (fila.md) — o item 2 fechou o ramo
  Paley como pesquisa. `T-004`/`B-004` despachada, atacando so o ramo TCG.
  Arquivos novos em `pesquisa/lab/scratch/`: `B003-k5-e-controle-mistura.js`,
  `B003-parcial.json`, `B003-run.log` (28/jul) — nomes e datas apenas, conteudo de
  dado bruto nao lido. **`D-001` finalmente despachado**, dois ciclos depois de
  registrado, como item 3 do `B-004`, com o portao de `cvGraus` que ele nao tinha.
- **2026-07-28** — `T-002` **concluida**: nota `N-001` entregue (14 escalas,
  ground truth 3/3, 39,6 s contra teto de 90 min). Recomendacao "explorar mais"
  acatada; conteudo redirecionado pelo diretor. `T-003`/`B-003` despachada.
  Arquivos novos em `pesquisa/lab/scratch/`: `B002-k4-tcg-paley.js`,
  `B002-parcial.json`, `B002-run.log` (27/jul) — nomes e datas apenas, conteudo
  de dado bruto nao lido.

- **2026-07-29 (ciclo 5)** — `T-004` **concluida**: nota `N-003` entregue (4/4 itens,
  ground truth 4/4, 32,8 s contra teto de 90 min, **zero escalas puladas**). Nota
  **aceita**; recomendacao "explorar mais, no TCG, com a celula atacada por construcao
  sintetica" **acatada integralmente**. Ramo Paley **encerrado por medida propria**
  (nao so pela literatura). `T-005`/`B-005` despachada. Arquivos novos em
  `pesquisa/lab/scratch/`: `B004-heterogeneidade-vs-exclusao.js`, `B004-parcial.json`,
  `B004-run.log` (28/jul) — nomes e datas apenas, conteudo de dado bruto nao lido.
  **`D-001` continua sem resposta apos duas tentativas por recorte**; o caminho mudou
  de recorte para construcao (`LT-013`).

## Licoes de desenho

O que os resultados ensinam sobre **como desenhar o proximo experimento** — nao
sobre a hipotese. Ver tambem `_governanca/LICOES-TRANSFERIVEIS.md`.

- **LD-001 (de N-001, 28/jul) — faixa limpa e recurso escasso; gaste-a por
  ultimo, nunca em exploracao.** A N-001 conseguiu responder tudo em faixa **ja
  contaminada** (TCG n≤60, Paley q≤389) porque a pergunta era comparativa, nao
  preditiva. O `B-003` explora o mesmo principio: controle de mistura, k=5 e o
  segundo null cabem inteiros em faixa contaminada, e `q ≥ 461` fica **proibido**
  ao executor para preservar o holdout da futura `IPR-P-001`. *Regra pratica:*
  antes de autorizar uma escala nova, pergunte se a exploracao realmente precisa
  dela ou se so ficou mais confortavel — contaminar e irreversivel.
- **LD-002 (de N-001, 28/jul) — meça o confundidor antes de pre-registrar contra
  ele.** A N-001 identificou a sensibilidade a mistura da cadeia de swaps e a
  colocou como alinea (c) do pre-registro da proposta futura, com poder de matar
  a pergunta. Confundidor que pode matar a proposta inteira deve ser medido em
  **exploracao**, onde a morte e barata, e nao dentro da confirmacao, onde ela
  custa a tentativa do Artigo 6.3. *Custo evitado:* uma tentativa (de duas).
- **LD-003 (de N-001, 28/jul) — o argumento de direcao e bom, e ainda assim nao
  e medida.** A nota argumentou corretamente que sub-mistura empurraria `δ` em
  direcao a 1, logo os deficits medidos seriam limites inferiores conservadores.
  O argumento provavelmente esta certo. Ele **nao substitui** as tres linhas de
  codigo que rodam a mesma escala com `100·m` e `400·m` swaps.

- **LD-004 (de N-002, 28/jul) — a premissa de um candidato de backlog nao e dado;
  transforme-a em portao medido antes de deixar o executor lê-la como verdade.**
  O `D-001` (registrado 26/jul, por revisao externa) afirma que restringir a
  coprimalidade a `[n,2n]` "acha a distribuicao de graus" ao remover o vertice 1 e
  os hubs de primos pequenos. Ao redigir o `B-004`, aritmetica elementar sugeriu o
  **contrario**: um primo `p ∈ (n,2n]` nao tem outro multiplo no intervalo, logo e
  **universal**, e por PNT sao `≈ n/ln n` deles — fracao **maior** que a do
  `TCG_n`. A familia pode ser *mais* heterogenea, nao menos. *Custo evitado:* um
  item inteiro de exploracao lido como "preencheu a celula regular" quando nao
  preencheu — que e exatamente a classe de erro da `LT-003` (objeto medido nao e o
  objeto que se pensa medir), e nenhum controle estatistico a pega. *Correcao, e
  ela custa uma frase:* `cvGraus` e `nUniversais` viraram **portao** medido antes
  de qualquer `δ`, e uma segunda familia (`COMP[n,2n]`, so compostos) entrou como
  candidata alternativa. Regra pratica: **todo candidato de backlog carrega uma
  premissa nao medida; ache-a e meça-a no mesmo briefing.**
- **LD-005 (de N-002, 28/jul) — item opcional que o executor nao chega a rodar
  direito e desenho ruim, nao falta de orcamento.** O item 4 do `B-003` (segundo
  null) foi marcado opcional, sobrou orcamento, foi executado — e mediu a coisa
  errada: `P_q` **contra** o circulante, quando a pergunta pedia o circulante
  **contra** o null de swap. O executor cumpriu o briefing ao pe da letra; o
  briefing e que estava ambiguo sobre quem era o grafo real e quem era o null.
  *Custo real:* meio item de exploracao, mais o viés de assimetria nao corrigido
  que tornou os numeros inutilizaveis (LT-011). *Correcao no `B-004`:* o item 1
  diz explicitamente **"tome o circulante como o grafo REAL (nao como null)"**.
  Regra pratica: em toda comparacao real-vs-nulo, **nomeie qual objeto ocupa qual
  papel**, com essas palavras.

- **LD-006 (de N-003, 29/jul) — declare a degenerescencia ANTES de rodar, quando a
  aritmetica ja a preve.** O item 3 do `B-004` mediu `delta5(COMP[n,2n]) = 0` nas
  quatro escalas e so entao se descobriu por que: todo composto de `[n,2n]` tem fator
  primo `≤ √(2n)`, logo `ω(COMP) ≤ π(√(2n))` = 4 para `n ≤ 60`, e **nao existe `K₅`
  para contar**. A nota teve de excluir a metade k=5 do item e registrar *"precisei de
  `n = 61` e nao fui"* — a faixa nao estava autorizada porque o diretor nao previu a
  necessidade. *Custo real:* metade de um item de exploracao (k=5 em `COMP`, 4
  escalas) e um ciclo de atraso para obter um numero que custa segundos. *Correcao,
  aplicada no `B-005`:* toda familia nova chega ao executor com `omegaTeorico`
  **calculado no proprio briefing** e a degenerescencia **nomeada por escala** — em
  `K(P,2)`, `ω = ⌊P/2⌋`, logo `P=9` tem `N₅ = 0` e esta declarado; em `K(P,3)`,
  `ω = ⌊P/3⌋`, logo `N₅ = 0` nas tres escalas e `N₄ = 0` em duas, tambem declarado. E
  `n = 61` foi autorizado explicitamente, com a predicao pre-registrada. *Regra
  pratica:* **se voce consegue calcular `ω` da familia com aritmetica de guardanapo,
  calcule — e diga ao executor qual `k` e legivel em qual escala.** Vale para
  qualquer observavel indexado por ordem, nao so cliques.
- **LD-007 (de N-003, 29/jul) — o zero da estatistica e uma suposicao, e ninguem a
  tinha medido.** Toda leitura do lab desde o Exp04 supoe que `δ_k = 1` quando nao ha
  sinal. A suposicao nunca foi testada, e testa-la custa um item barato: pegar uma
  realizacao do proprio null (grafo com a sequencia de graus do `TCG_n` e **nenhuma**
  aritmetica) e medi-la **como se fosse o grafo real** contra um null fresco de seeds
  disjuntos. *Custo real ate agora: zero* — pego antes de qualquer proposta, e por
  isso registrado como custo **evitado**, nao pago. O que estaria em risco: se o zero
  estiver deslocado, **todo** `δ_k` do lab (Exp04–Exp09, N-001, N-002, N-003) esta
  deslocado junto, e a descoberta disso dentro de uma confirmacao custaria a
  tentativa restante do Artigo 6.3. *Regra pratica:* **antes de interpretar o desvio
  de uma razao em relacao a 1, meça quanto ela da quando construida para nao ter
  sinal.** Despachado como item 1 do `B-005`.
  **[+29/jul, ciclo 6 — MEDIDO, e o custo evitado virou custo comprovadamente evitado.]**
  A `N-004` item 1 rodou e o zero **estava no lugar**: `⟨δ_k⟩` a **≤ 1,00 erro-padrao da
  media** de 1 em **12/12 celulas**, viés maximo `+6,4·10⁻³`. Custou **49,6 s dos 52,8 s**
  de parede e **validou** quatro ciclos de numeros em vez de corrigi-los. A licao fica
  **mais forte, nao mais fraca**: o desfecho barato tambem e o desfecho que compra
  tranquilidade sobre todo o historico. Generalizada para os outros labs como apendice da
  `LT-012` em `_governanca/LICOES-TRANSFERIVEIS.md`. *Detalhe de desenho que importou e
  quase passou:* os seeds do grafo real tem de ser **familia disjunta** da do null
  (`3001+7919·j` contra `1009+7919·i`) — com seeds compartilhados o objeto pode coincidir
  com uma amostra do proprio denominador e o teste vira tautologia.

- **LD-008 (de N-004, 29/jul) — a variavel que voce nomeia como mecanismo precisa de
  DOIS testes, e os dois sao baratos: zere-a, e veja se ela ordena.** O lab nomeou
  `cvGraus` (heterogeneidade de graus) como o mecanismo do deficit desde o Exp09, com um
  contraste de 436× apoiando, e desenhou **tres ciclos** em torno disso. Os dois testes
  reprovaram: (i) **necessidade** — `K(P,2)` tem `cvGraus = 0` **exato** e ainda assim
  `δ_k < 1` com 15,4–51,9 σ, logo a variavel **nao e necessaria**; (ii) **ordenacao** — no
  par casado em densidade, `δ₃(K(11,3)) = 0,5455` (`cvGraus = 0`) contra
  `δ₃(COMP[40,80]) = 0,6133` (`cvGraus = 0,632`), logo a variavel **nao ordena** o efeito.
  *Custo real:* a `N-003` ja havia dado o aviso e ele nao foi lido como tal — no par
  `TCG`×`INT`, sinal de `ΔcvGraus` constante em **4/4** e sinal de `Δdeficit` concordando
  em **1/4**. Foram tres ciclos e dois briefings desenhados em torno de uma variavel que
  nunca passou por nenhum dos dois testes; o custo **evitado** foi a proposta escrita sobre
  a frase, que a revisao adversarial mataria com esta mesma tabela. *Regra pratica, e ela e
  de desenho de briefing:* quando um briefing for medir "o efeito de `X`", ele tem de
  encomendar **na mesma tarefa** a celula `X = 0` **construida** (nao recortada — `LT-013`)
  e **>= 3 pontos casados** nas outras variaveis obvias. Duas pontas nao elegem mecanismo.
  Generalizada como `LT-015`.

- **LD-009 (de N-004, 29/jul) — restricao de leitura pre-declarada no briefing e o que
  permite ler um item que "vai dar o resultado esperado".** O diretor previu, na secao
  "Fraqueza" do `B-005`, que o item 3 daria deficit grande e que isso seria **quase
  definicional** (`ω(Kneser) = ⌊P/2⌋ ∈ {4,5,6}` contra o `ω` muito maior de um regular
  aleatorio de mesma densidade), com estimativa de guardanapo `δ₅ ≈ 0,1`. Medido:
  `δ₅(K(10,2)) = 0,1117`. Porque a restricao — *"o entregavel e a resposta BINARIA mais o
  sinal; a magnitude NAO e comparavel a do `TCG_n`; PROIBIDO decompor em X %/Y %"* —
  estava escrita **antes**, a nota entregou exatamente isso e nao houve tentacao de ler
  magnitude. *Custo evitado:* tratar `δ₅ = 0,11` como "o mesmo fenomeno" de `δ₄ ≈ 0,84`,
  que e a classe de erro que a `COMP` ja custou uma vez ao lab (confundimento com
  densidade, `N-003` §7). *Regra pratica:* quando voce sabe qual numero vai sair, escreva
  no briefing **qual frase e permitida a partir dele** — nao so o que medir. Aplicado no
  `B-006` como tabela de escada `R`/`F` com a leitura fixada por celula, inclusive a
  combinacao incoerente que sinaliza bug de construtor.
- **LD-010 (de N-005, 29/jul) — nulo que restaura VARIAS coisas ao mesmo tempo entrega a
  leitura da escada e nao entrega a atribuicao causal dentro dela.** O ensemble `F` do
  `B-006` foi desenhado para acrescentar **uma** restricao a `R` (viabilidade de produto,
  `∏ primos <= n`). Medido: ao impor essa restricao ele **tambem** devolveu `nUniversais`
  ao valor **exato** do `TCG_n` (5/5/7/8, min = max em 80/80 realizacoes), a densidade a
  <= 0,72 % (contra 1,05-2,86 % em `R`) e `cvGraus` a 1,78-2,60 % relativos (contra
  8,21-10,30 %). A escada `R fora + F dentro` foi lida como o briefing mandava, mas a
  frase que ela fixa ("o residuo e a viabilidade de produto") **contem uma atribuicao
  causal que a nota nao mediu** — e a propria `N-005` §7.3 declarou isso, corretamente,
  em vez de deixar para a §12. *Custo real, e ele e o ciclo inteiro:* 396,4 s de
  computacao correta que respondem "a escada fecha" e **nao** respondem "por que ela
  fecha"; o `B-007` precisa de um ensemble intermediario so para desconfundir. *Regra
  pratica, e ela e barata:* ao acrescentar uma restricao a um ensemble, **liste antes de
  rodar todas as quantidades de 1a ordem que a restricao pode arrastar junto** e exija
  que o portao as emita; se mais de uma se mover, o briefing ja nasce sabendo que
  precisara de um degrau intermediario — e e melhor encomendar os dois de uma vez do que
  descobrir depois. Ligada a `LT-016`.

## Levantamentos bibliograficos

> **Pendente e despachado:** o item 2 do `B-003` encomenda tres levantamentos com
> **fontes primarias verificadas** — (a) Chung–Graham–Wilson 1989 e se
> quasialeatoriedade implica `δ_k(P_q) → 1` para todo k fixo; (b) taxa conhecida
> do erro de tamanho finito em funcao de k e q; (c) assintotica de `E[N_k]` em
> d-regular aleatorio uniforme (Bollobas/McKay/Wormald). Resultado esperado em
> `N-002`. **Cuidado explicito:** verificar a fonte primaria, nao resumo
> automatico de busca — um levantamento anterior do projeto atribuiu a dois
> artigos um mecanismo que nenhum continha e custou dois ciclos para retratar.

### L-001 (item 2 do B-003, executado em 2026-07-28, entregue na `N-002`)

Metodo: texto **extraido do PDF primario** (`pdftotext -layout`) e lido diretamente,
nao resumo de motor de busca. Onde o original e pago (Combinatorica, JGT) e o texto
so foi lido **citado** dentro de uma fonte primaria acessivel, isso esta dito.

**Fonte A (lida no PDF, integral).** M. Krivelevich, B. Sudakov, *Pseudo-random
graphs*, em *More Sets, Graphs and Numbers*, Bolyai Society Mathematical Studies 15,
Springer, 2006, pp. 199–262; preprint `arXiv:math/0503745`.

- **Teorema 2.6** do survey, atribuido a `[26]` = **F. R. K. Chung, R. L. Graham,
  R. M. Wilson, *Quasi-random graphs*, Combinatorica 9 (1989), 345–362** (referencia
  bibliografica conferida na lista de referencias do survey). Lista de propriedades
  equivalentes para uma sequencia `(G_n)` com `p ∈ (0,1)` fixo. A relevante:
  > `P1(l)`: For a fixed `l ≥ 4`, for all graphs `L` on `l` vertices,
  > `N*_G(L) = (1+o(1)) n^l p^{|E(L)|} (1-p)^{C(l,2)-|E(L)|}`.
  E o comentario do survey: `P4` (distribuicao de arestas) e identica a
  quasialeatoriedade fraca, "thus according to the theorem all conditions P1–P3,
  P5–P7 are in fact equivalent to weak pseudo-randomness".
- **Secao 3, exemplo 3** do survey: `P_q` e `(q-1)/2`-regular, fortemente regular com
  parametros `(q, (q-1)/2, (q-5)/4, (q-1)/4)`, e **segundo maior autovalor
  `(√q + 1)/2`**. Ou seja `P_q` e um `(n,d,λ)`-grafo com `n=q`, `d=(q-1)/2`,
  `λ=(√q+1)/2`, e `λ/d → 0`.
- **Teorema 4.10** do survey, atribuido a `[6]` = "N. Alon, private communication":
  > Let `H` be a fixed graph with `r` edges, `s` vertices and maximum degree `Δ`, and
  > let `G=(V,E)` be an `(n,d,λ)`-graph, `d ≤ 0.9n`. Let `m < n` satisfy
  > `m ≫ λ(n/d)^Δ`. Then, for every subset `V' ⊂ V` of cardinality `m`, the number of
  > (not necessarily induced) copies of `H` in `V'` is `(1+o(1)) m^s/|Aut(H)| (d/n)^r`.

**Fonte B (abstract e ficha bibliografica conferidos no arXiv).** C. Greenhill,
M. Isaev, B. D. McKay, *Subgraph counts for dense random graphs with specified
degrees*, **Combinatorics, Probability and Computing 30 (2021), 460–497**
(`arXiv:1801.09813`): "we find asymptotic expressions for the expected number of
copies and induced copies of a given graph in a uniformly random graph with degree
sequence `(d_1,...,d_n)` as `n → ∞` ... The range of degrees covered includes
`d_j = λn + O(n^{1/2+ε})` for some `λ` bounded away from 0 and 1." Antecessor:
B. D. McKay, *Subgraphs of dense random graphs with specified degrees*
(`arXiv:1002.3018`, CPC 2011).

**Respostas as tres perguntas do B-003:**

1. **(a) Quasialeatoriedade implica `δ_k(P_q) → 1` para todo k fixo? — SIM no
   numerador, por teorema.** `P_q` satisfaz a condicao espectral (`λ/d → 0`), logo
   satisfaz `P1(l)` de CGW para todo `l` fixo; e o Teorema 4.10 da a mesma coisa
   quantitativamente, com hipotese `q ≫ λ(n/d)^Δ`, que para `H = K_k` vira
   `q ≫ 4^{k-2}` — satisfeita para todo k fixo quando `q → ∞`. **Consequencia para o
   lab: a pergunta da `IPR-P-001` ("`|δ₄(P_q)−1|` decai ou satura?") tem resposta
   "decai" na literatura, e uma confirmacao seria validacao numerica (Artigo 5.3),
   nao descoberta.** Ressalva registrada: o **denominador** (`E[N_k]` no null
   grau-preservado) fecha o argumento so via Fonte B, cujo **constante explicito nao
   foi extraido** neste levantamento — ver (c).
2. **(b) Taxa de convergencia do erro de tamanho finito em k e q? — NAO ENCONTRADA.**
   O que existe e um **limiar**, nao uma taxa: a hipotese do Teorema 4.10,
   `q ≫ λ(n/d)^Δ`, que para `P_q` e `K_k` da `q ≫ 4^{k-2}` (=4, 16, 64 para
   k=3,4,5) — cresce **exponencialmente em k**, o que e consistente com o dado da
   `N-001`/`N-002` (o erro piora fortemente com a ordem do observavel), mas nao e uma
   expansao assintotica do erro. Formas fechadas exatas existem so para k pequeno
   (as do proprio projeto, `C-074`/`C-075`), e dessas o erro relativo a `q^{-1/2}`
   sai por inspecao, nao por teorema geral. **O lab ainda teria o que medir aqui, se
   a taxa importasse.**
3. **(c) Assintotica de `E[N_k]` em d-regular aleatorio uniforme? — SIM para o lado
   Paley, NAO para o lado TCG.** A Fonte B cobre exatamente `d_j = λn + O(n^{1/2+ε})`,
   e `P_q` tem `d_j = (q-1)/2` com `λ = 1/2` — dentro da faixa. Logo `δ_k(P_q)` e
   razao de duas quantidades com assintotica conhecida e a pergunta e **analitica**,
   nao numerica. **Mas o TCG esta fora**: os graus do grafo de coprimalidade se
   afastam de `λn` por `Θ(n)` (`φ(n)/n` varia ~0,3–1), muito alem de `O(n^{1/2+ε})`.
   **A literatura derruba o teto de recompensa do ramo Paley e nao toca o ramo TCG.**

**Limite deste levantamento (§17):** o original de Combinatorica 9 (1989) e o de
JGT 5 (1981) sao pagos e **nao foram abertos**; `P1(l)` foi lida **citada** dentro do
survey de Krivelevich–Sudakov, que e fonte primaria acessivel dos proprios autores.
Nao achar taxa de convergencia (item b) **nao prova que ela nao exista**.

- Referencias do beta-model ja **verificadas** no Exp09: Chatterjee–Diaconis–Sly
  (Ann. Appl. Probab. 21(4), 2011, DOI 10.1214/10-AAP728); Rinaldo–Petrovic–Fienberg
  (Ann. Statist. 41(3), 2013, DOI 10.1214/12-AOS1078); Toth (Fibonacci Quarterly
  40(1), 2002).
- Precedencia de `δ_∞(k)` em grafos de coprimalidade: busca nao encontrou
  trabalho anterior. **Nao achar nao prova originalidade** (§17).

### L-002 (item 2 do B-004, executado em 2026-07-28, entregue na `N-003`)

Metodo: **texto extraido do PDF primario** (`pdftotext -layout`) e lido diretamente, nos
quatro casos abaixo. Nenhuma afirmacao desta entrada vem de resumo automatico de motor de
busca — os motores foram usados **so** para localizar os PDFs. Onde a fonte e escaneamento
com camada de texto imperfeita, isso esta dito. Onde o original nao foi aberto e so foi
lido **citado** dentro de fonte primaria acessivel, isso esta dito.

---

#### Pergunta (a): o grafo de coprimalidade restrito a `[n, 2n]` tem literatura? Se ja e familia estudada, qual o nome dela?

**Resposta em duas partes: o grafo em `{1..n}` SIM, e tem nome — e ate a MESMA notacao que
este lab usa. A restricao a `[n,2n]` como grafo INDUZIDO, NAO foi encontrada.**

**Fonte A (PDF do arXiv, lido).** Subarsha Banerjee, *On Structural Properties and
Adjacency Spectrum of Coprime Graph of Integers*, `arXiv:2506.10583v2` [math.CO],
21 jul 2025 (Department of Mathematics, JIS University, West Bengal).

Primeira frase do artigo, verbatim:

> "Let `T CG_n` be the coprime graph having vertex set `{1, 2, . . . , n}`, where any two
> vertices `i, j` are adjacent if and only if `gcd(i, j) = 1`. Coprime graphs, presented by
> Erdos [35] in 1962, have sparked attention and research into various critical subjects."

**Consequencias diretas, e uma delas e desconfortavel:**

1. **A familia tem nome consagrado — "coprime graph of integers" — e a notacao publicada e
   `TCG_n`, exatamente a que este lab usa.** O lab nao esta batizando nada: esta usando a
   notacao corrente. Isso precisa constar de qualquer proposta ou preprint futuro — o
   **objeto** e conhecido e estudado; o que nao tem precedente localizado e o **observavel**
   (`δ_k` contra null grau-preservado).
2. **A atribuicao "Erdos 1962" e inconsistente DENTRO da propria fonte primaria.** O corpo
   do artigo diz "presented by Erdos [35] in 1962", mas a entrada `[35]` da bibliografia e
   *P. Erdos, "Remarks on number theory. I", Mat. Lapok, vol. 12, pp. 10–17, **1961***.
   **Nao abri o Mat. Lapok** (§17): a data fica em aberto e o lab deve citar como
   "Erdos, Mat. Lapok 12 (1961), 10–17 (frequentemente citado como 1962)".

Linhas ja existentes sobre `TCG_n`, fichas verbatim da bibliografia da Fonte A (todas
**lidas citadas**, nenhuma aberta nesta sessao):

| tema | referencia (verbatim da bibliografia da Fonte A) |
|---|---|
| ciclos | P. Erdos, G. N. Sarkozy, "On cycles in the coprime graph of integers", *Electronic Journal of Combinatorics*, Article R8, 1997 |
| nucleo (kernel) | J. W. Sander, T. Sander, "On the kernel of the coprime graph of integers", *Integers*, vol. 9, no. 5, pp. 569–579, 2009 |
| automorfismos / conj. determinantes e resolventes | J. Pan, X. Guo, "The full automorphism groups, determining sets and resolving sets of coprime graphs", *Graphs and Combinatorics*, vol. 35, no. 2, pp. 485–501, 2019 |
| conjuntos extremais sem coprimos | R. Ahlswede, L. H. Khachatrian, *Acta Arithmetica* 66 (1994) 89–99; 72 (1995) 77–100; 74 (1996) 141–153 |
| emparelhamento perfeito (conjectura de Newman) | C. Pomerance, J. L. Selfridge, "Proof of D. J. Newman's coprime mapping conjecture", *Mathematika*, vol. 27, no. 1, pp. 69–83, 1980 |
| survey | S. N. Rao, "A creative review on coprime (prime) graphs", Lecture Notes, DST Workshop, WGTA, BHU, Varanasi, pp. 1–24, 2011 |

**O que existe sobre o intervalo `[n, 2n]`, e por que NAO e a mesma coisa.**

**Fonte B (PDF escaneado do periodico, com camada de texto; lido).** C. Pomerance,
J. L. Selfridge, *Proof of D. J. Newman's coprime mapping conjecture*, **Mathematika 27
(1980), 69–83**. Teorema 1, verbatim (OCR do escaneamento; corrupcao de caracteres marcada
com `[sic]`):

> "THEOREM 1. If `N` is a natural number and `I` is an interval of `N` consecutive
> integers, then there is a 1-1 correspondence `f: {1, 2,..., N} -> I` such that
> `(i, f(i)) = 1` for `1 <= i <= N`."

E, na frase seguinte, verbatim:

> "The special case when `/ = {JV + l. JV + 2, ...,2Af}` `[sic: I = {N+1, N+2, ..., 2N}]`
> was proved by D. E. Daykin and M. J. Baines [2]. V. Chvatal [1] established Newman's
> conjecture for each `JV <= 1002` `[sic: N]`."

Fichas verbatim da bibliografia da Fonte B:

- `[1]` V. Chvatal, "A remark on Newman's conjecture", *Proc. Washington State Univ. Conf.
  on Number Theory*, 1971, 113–129.
- `[2]` D. E. Daykin, M. J. Baines, "Coprime mappings between sets of consecutive
  integers", **Mathematika, 10 (1963), 132–136**.

**A distincao que importa, e ela e o resultado desta pergunta:** o intervalo
`{N+1, ..., 2N}` **e** objeto estudado desde 1963 — mas na literatura de **coprime
mappings**, onde a pergunta e de **emparelhamento perfeito no grafo BIPARTIDO** entre
`{1..N}` e o intervalo. O objeto do item 3 do `B-004` e outro: o **grafo INDUZIDO** de
coprimalidade **sobre** os inteiros de `[n, 2n]`, com perguntas de contagem de clique,
numero de independencia e sequencia de graus. **Busquei "graph", "clique" e "independen" no
texto integral da Fonte B: ZERO ocorrencias.** A literatura de coprime mappings toca o
**dominio** e nao o **observavel**.

**Ausencia registrada (§17):** **nao encontrei nome nem literatura** para o grafo de
coprimalidade induzido em `[n,2n]` (nem para a variante sobre os compostos do intervalo),
sob contagem de clique, numero de independencia ou estrutura de graus. **Nao achar nao
prova que nao exista.** Se um ciclo futuro escrever proposta sobre `INT[n,2n]` /
`COMP[n,2n]`, tem de citar a linha de coprime mappings (Daykin–Baines 1963;
Pomerance–Selfridge 1980) como vizinho mais proximo e dizer que o observavel e diferente.

**Bonus verbatim da Fonte B, diretamente relevante ao Exp08 do lab.** Ainda em
Pomerance–Selfridge (§1), sobre a distribuicao limite de `phi(l)/l`:

> "In fact, if we let `D(u) = lim_{n->inf} D(u,n)/n`, then it can be seen that, like
> `D_0(u)`, `D(u)` exists for all `u`, `D(u)` is strictly monotone on `[0, 1]`, `D(u)` is
> continuous, and **`D(u)` is singular on `[0,1]`**."

Isto e **apoio de fonte primaria** para a ressalva ja registrada no Exp08 / `D-002` ("a
distribuicao de `phi(n)/n` e singular"), que ate agora estava no lab como afirmacao de
memoria. Nao e achado deste lab; e a referencia que faltava.

---

#### Pergunta (b): existe assintotica de `E[N_k]` em grafo aleatorio uniforme cuja sequencia de graus se afasta de `lambda*n` por `Theta(n)`?

**Resposta: NAO ENCONTRADA. A ausencia fica registrada — e ela e mais forte do que a
`L-001` supunha: nao e so "ainda nao provado", e "a ferramenta disponivel e do ensemble
errado, e os dois ensembles sao PROVADAMENTE nao-equivalentes sob exatamente esta
restricao".**

**Fonte C (PDF do arXiv, lido).** C. Greenhill, M. Isaev, B. D. McKay, *Subgraph counts for
dense random graphs with specified degrees*, **Combinatorics, Probability and Computing 30
(2021), 460–497**; `arXiv:1801.09813`.

A condicao (1.2), que delimita **toda** a validade dos teoremas do artigo, verbatim
(notacao do artigo: `Delta = (d_1 - d_medio, ..., d_n - d_medio)`):

> "We consider the range of `d` which satisfy the following assumptions for some constant
> `lambda in (0, 1/2)` and some constant `eps > 0` which is sufficiently small depending on
> `lambda`: `||Delta||_inf <= n^{1/2+eps}` and `min{lambda, 1-lambda} >= ...`"  **(eq. 1.2)**

E o abstract, verbatim:

> "The range of degrees covered includes `d_j = lambda*n + O(n^{1/2+eps})` for some
> `lambda` bounded away from 0 and 1."

**A condicao e sobre o MAXIMO afastamento do grau medio, `||Delta||_inf <= n^{1/2+eps}`** —
e e por isso que o `TCG_n` cai fora. **Medido neste lab** (script
`pesquisa/lab/scratch/B004-heterogeneidade-vs-exclusao.js`, item 3, campos `grauMax` e
`grauMedio`):

| n | `grauMax` | `grauMedio` | `(grauMax-grauMedio)/n` | `n^{-1/2}` |
|---:|---:|---:|---:|---:|
| 30 | 29 | 18,4667 | **0,351111** | 0,182574 |
| 40 | 39 | 24,4500 | **0,363750** | 0,158114 |
| 50 | 49 | 30,9200 | **0,361600** | 0,141421 |
| 60 | 59 | 36,7000 | **0,371667** | 0,129099 |

`||Delta||_inf / n` fica em **0,35–0,37 e nao decresce**, enquanto (1.2) exige
`||Delta||_inf / n <= n^{-1/2+eps} -> 0`. **O `TCG_n` viola (1.2) por um fator de ordem
`n^{1/2}`, e isso agora e medida, nao argumento.** A causa e estrutural e nao de tamanho
finito: o vertice 1 e os primos em `(n/2, n]` tem grau `n-1` enquanto o grau medio tende a
`(6/pi^2)*n ~ 0,6079n`, logo `||Delta||_inf >= (1 - 6/pi^2)*n ~ 0,392n = Theta(n)` para
sempre. Busquei na Fonte C enunciado de extensao, problema em aberto ou ressalva sobre
sequencias fora da faixa: **nao ha** — o artigo simplesmente nao trata o caso.

**Fonte D (PDF do arXiv, lido) — e aqui esta a parte que muda a leitura do vao.**
T. Squartini, J. de Mol, F. den Hollander, D. Garlaschelli, *Breaking of ensemble
equivalence in networks*, **Phys. Rev. Lett. 115, 268701 (2015)**; `arXiv:1501.00388v4`.
Abstract, verbatim:

> "Here we show that ensemble nonequivalence can manifest itself also in random graphs with
> topological constraints. **We find that, while graphs with a given number of links are
> ensemble-equivalent, graphs with a given degree sequence are not.** This result holds
> irrespective of whether the energy is nonadditive (as in unipartite graphs) or additive
> (as in bipartite graphs)."

**Por que isso importa e nao e digressao.** Do lado **canonico** (graus corretos em
esperanca) existe teoria para heterogeneidade de graus **arbitraria** — e o beta-model,
referencias ja verificadas pelo lab (Chatterjee–Diaconis–Sly 2011; Rinaldo–Petrovic–Fienberg
2013). Do lado **microcanonico** (graus exatos em toda realizacao — que e o null
pre-registrado deste lab, o double-edge swap), a assintotica de `E[N_k]` so existe na faixa
estreita da Fonte C. **E a Fonte D diz que os dois lados nao coincidem justamente quando a
restricao e a sequencia de graus.** Portanto:

> **Mesmo que alguem produza a assintotica canonica de `E[N_k]` para graus arbitrariamente
> heterogeneos, ela NAO fecha a pergunta do TCG — porque o `δ_k` que este lab mede e contra
> o ensemble microcanonico, e a nao-equivalencia dos dois ensembles sob restricao de grau e
> resultado publicado.** O vao da literatura e mais estreito e mais bem definido do que a
> `L-001` registrou: nao e "falta assintotica para graus heterogeneos", e "falta assintotica
> **microcanonica** para graus heterogeneos, e o atalho canonico esta provado nao servir".

O item 4 do `B-004` mediu empiricamente o tamanho dessa nao-equivalencia no `TCG_n`: o
deficit `1-δ₄` fica **16,9 a 18,8 % maior** no ensemble canonico (beta) que no microcanonico
(swap) em `n ∈ {40,50,60}` — ver `N-003`, §5.

**Limites deste levantamento (§17):**

- **Nao abri** Erdos, *Remarks on number theory. I*, Mat. Lapok 12 (1961) 10–17 (lido so
  **citado** dentro da Fonte A), nem Daykin–Baines (Mathematika 10 (1963), lido so
  **citado** dentro da Fonte B), nem Erdos–Sarkozy (EJC 1997), nem Ahlswede–Khachatrian
  (Acta Arith.).
- A Fonte B e **escaneamento** com camada de texto imperfeita: os trechos citados foram
  conferidos por leitura, mas ha corrupcao de caracteres (`JV` por `N`, `Af` por `N`),
  marcada com `[sic]`.
- **Nao achar (a) a restricao a `[n,2n]` como grafo induzido e (b) assintotica microcanonica
  para graus `Theta(n)`-heterogeneos NAO prova que nao existam.** Ambas as ausencias ficam
  registradas como ausencias, nao como originalidade (LT-008 / §17).

---

### L-003 (item 2 do B-005, executado em 2026-07-29, entregue na `N-004`)

Metodo: paginas de artigo primario (abstract do arXiv, HTML do arXiv, pagina do periodico)
lidas diretamente. Motores de busca usados **so** para localizar as fontes. Onde o PDF nao
pode ser aberto em texto legivel, ou onde a pagina exigiu autenticacao, isso esta dito e o
item fica registrado como **nao aberto** (§17). Nenhuma afirmacao desta entrada vem de
resumo automatico de motor de busca.

---

#### Pergunta (a): ha literatura de contagem de cliques em grafos de Kneser `K(P,r)`? A identificacao "clique de `K(P,2)` = emparelhamento parcial de `K_P`" e padrao?

**Resposta em duas partes. A DEFINICAO e o NUMERO DE CLIQUE sao padrao e publicados; a
CONTAGEM `N_k` como resultado proprio de um artigo sobre Kneser NAO foi encontrada.**

**Fonte A (HTML do arXiv, lida).** Arturo Merino, Torsten Mutze, Namrata, *Kneser graphs are
Hamiltonian*, `arXiv:2212.03918`, publicado em **Proceedings of the 55th Annual ACM
Symposium on the Theory of Computing (STOC 2023)**.

Definicao, verbatim:

> "For integers k>=1 and n>=2k+1, the Kneser graph K(n,k) has as vertices all k-element
> subsets of [n]:={1,2,...,n}, and an edge between any two sets A and B that are disjoint,
> i.e., A n B = 0."

E, sobre cliques, verbatim:

> "when n<ck, the Kneser graph K(n,k) does not contain cliques of size c, whereas it does
> contain such cliques when n>=ck."

**Consequencias diretas:**

1. **A identificacao "clique de `K(P,r)` = familia de `r`-conjuntos dois a dois disjuntos"
   e imediata da definicao e usada como tal na literatura corrente** — a Fonte A a usa sem
   demonstracao, como fato. Para `r = 2`, "familia de 2-conjuntos dois a dois disjuntos"
   **e** um emparelhamento parcial de `K_P`; a identificacao e padrao, mas nao foi localizada
   com nome proprio nem com citacao dedicada.
2. **O numero de clique esta publicado e e exatamente o `omegaTeorico` que a `N-004`
   pre-declarou:** a frase da Fonte A e equivalente a `omega(K(P,r)) = floor(P/r)`. Os avisos
   de degenerescencia do B-005 (`N5 = 0` em `K(9,2)`; `N5 = 0` em `K(P,3)` nas tres escalas;
   `N4 = 0` em `K(10,3)` e `K(11,3)`) sao **consequencia de resultado publicado**, nao
   descoberta deste lab.
3. **A contagem `N_k(K(P,2))` e o numero de `k`-emparelhamentos de `K_P`**, quantidade
   classica: e o coeficiente do polinomio de emparelhamentos de `K_P`, que e um **polinomio
   de Hermite**. Fonte C (apontador, ver limites abaixo): C. D. Godsil, *Hermite polynomials
   and a duality relation for matchings polynomials*, **Combinatorica 1 (1981), 257-262**
   (`doi:10.1007/BF02579331`) — **a pagina do periodico exigiu autenticacao; NAO ABERTA**.
   Registrada como referencia da identidade, nao como fonte lida.

**Ausencia registrada (§17): nao encontrei artigo cujo objeto seja a CONTAGEM `N_k` em
grafos de Kneser** — a literatura de Kneser que localizei trata de hamiltonicidade, numero
cromatico, conjuntos determinantes e fatores de clique, nao de contagem. **Nao achar nao
prova que nao exista.** O que fica estabelecido: o `N_k(K(P,r))` usado pelo B-005 e
**identidade combinatoria elementar** (usada como ground truth GT3-iii e conferida
exatamente contra o contador por bitset), nao resultado deste lab.

---

#### Pergunta (b): random intersection graphs tem resultado de contagem de subgrafos que ANTECIPE o item 3?

**Resposta: ha literatura abundante, e ela e o analogo ALEATORIO da construcao — mas ela NAO
antecipa o item 3, porque mede outro objeto (grafo aleatorio de intersecao, regime
esparso/assintotico), e nao `N_k` de um grafo de Kneser FIXO contra null grau-preservado.**

**Fonte D (abstract do arXiv, lida).** Katarzyna Rybarczyk, Dudley Stark, *Poisson
approximation of counts of subgraphs in random intersection graphs*, `arXiv:1609.01699`
(6 set 2016). Abstract verbatim:

> "Random intersection graphs are characterized by three parameters: n, m and p, where n is
> the number of vertices, m is the number of objects, and p is the probability that a given
> object is associated with a given vertex. Two vertices in a random intersection graph are
> adjacent if and only if they have an associated object in common. When m = floor(n^alpha)
> for constant alpha, we provide a condition, called strictly alpha-balanced, for the
> Poisson convergence of the number of induced copies of a fixed subgraph."

**Fonte E (pagina do periodico, lida).** Mindaugas Bloznelis, Valentas Kurauskas, *Large
Cliques in Sparse Random Intersection Graphs*, **The Electronic Journal of Combinatorics
24(2) (2017), #P2.5**, `doi:10.37236/6233`. Primeira frase do abstract, verbatim:

> "An intersection graph defines an adjacency relation between subsets S_1,..., S_n of a
> finite set W={w_1,...,w_m}: the subsets S_i and S_j are adjacent if they intersect."

O artigo estabelece o **tamanho** assintotico da clique maxima em regime esparso (lei de
potencia com expoente `alpha in (1,2)`; e `~ ln n / ln ln n` para variancia limitada,
`alpha > 2`), nao a contagem `N_k`.

**Fonte F (ficha bibliografica; conteudo NAO lido).** M. Karonski, E. R. Scheinerman,
K. B. Singer-Cohen, *On random intersection graphs: the subgraph problem*, **Combinatorics,
Probability and Computing 8 (1999), 131-159** — a pagina da Cambridge Core devolveu
**HTTP 429** nas duas tentativas; **abstract NAO LIDO**. A ficha esta conferida na pagina de
indice do periodico; o conteudo, nao.

**A distincao que importa, e ela e o resultado desta pergunta.** O modelo de Karonski et al.
e `G(n,m,p)`: cada vertice sorteia um subconjunto ALEATORIO de `m` rotulos, e a aresta e
**intersecao NAO VAZIA**. O `K(P,r)` do item 3 e o oposto em tres eixos simultaneos:
(i) os subconjuntos sao **todos** os `r`-subconjuntos, **deterministicos**, nao sorteados;
(ii) a aresta e **intersecao VAZIA** (regra complementar); (iii) o observavel do lab e `N_k`
do grafo **fixo** dividido pela media de `N_k` de um **null grau-preservado** — razao que
nao aparece em nenhuma das fontes D/E/F. **Nao antecipa o item 3.** Registro, porem, que um
ciclo futuro que queira **dial de forca de exclusao a densidade fixa** (a construcao que o
B-005 declarou fora de escopo) deve entrar por esta literatura: o `p` de `G(n,m,p)` e
literalmente esse dial, e o modelo ja tem teoria assintotica pronta.

---

#### Pergunta (c): a familia "coprimalidade sobre livres de quadrados com exatamente `r` fatores primos" (= `K(P,r)` com primos como rotulos) tem nome publicado?

**Resposta: NAO ENCONTRADO. Ausencia registrada (§17).**

Busquei combinacoes de `coprime graph` + `squarefree` + `exactly k prime factors` +
`Kneser` + `isomorphic`, e as paginas de referencia de `Coprime Graph` e de `Kneser graph`.
**Zero fontes** que nomeiem essa familia ou registrem o isomorfismo. O que existe e o
generico: `coprime graph` (grafo de coprimalidade sobre inteiros) e `Kneser graph`
(grafo de Kneser), separadamente, sem ponte publicada localizada.

A observacao em si e elementar — se `v` e livre de quadrados com exatamente `r` fatores
primos, `v` fica identificado com o `r`-subconjunto dos seus primos, e `gcd(u,v)=1` <=> os
subconjuntos sao disjuntos; logo o subgrafo induzido do grafo de coprimalidade sobre
`{livres de quadrados com exatamente r fatores primos, todos dentre P primos fixos}` **e**
`K(P,r)`. Mas **elementar nao e o mesmo que publicado**, e **nao achar nome nao prova
originalidade** (LT-008 / §17). Se um ciclo futuro usar esta ponte em proposta, tem de
apresenta-la como observacao elementar e nao como achado, e tem de repetir a busca.

---

#### Pergunta (d): grafo exatamente regular satisfaz a condicao (1.2) de Greenhill-Isaev-McKay com `||Delta||_inf = 0`?

**Resposta: SIM na metade da condicao que fala de `||Delta||_inf` — e a condicao (1.2) tem
DUAS metades, o que a `L-002` nao havia registrado.**

**Fonte G (HTML do arXiv, lida — mesma fonte primaria da `L-002`).** Catherine Greenhill,
Mikhail Isaev, Brendan D. McKay, *Subgraph counts for dense random graphs with specified
degrees*, `arXiv:1801.09813`, **Combinatorics, Probability and Computing 30 (2021),
460-497**.

Enunciado da hipotese, verbatim:

> "We consider the range of d which satisfy the following assumptions for some constant
> eta in (0,1/2) and some constant epsilon>0 which is sufficiently small depending on eta"

Condicao (1.2), verbatim:

> "delta <= n^{1/2+eps} and min{lambda, 1-lambda} >= 1/(6 eta^2 log n)"

com `delta` definido em (1.1), verbatim:

> "delta = ||(d_1 - dbar, ..., d_n - dbar)||"

e a norma, verbatim:

> "||v|| = max_{j=1...t} |v_j|"

**Leitura, dita com todas as letras:**

1. **Grafo exatamente regular tem `d_j = dbar` para todo `j`, logo `delta = ||0||_inf = 0`,
   e `0 <= n^{1/2+eps}` vale para todo `n` e todo `eps > 0`. A primeira metade de (1.2) esta
   satisfeita com folga maxima.** Confirmado na fonte primaria, como o B-005 pediu.
2. **A segunda metade de (1.2) e sobre DENSIDADE, nao sobre graus:** exige
   `min{lambda, 1-lambda} >= 1/(6 eta^2 log n)`. Para `K(P,2)` com `P in {9,...,12}`,
   `lambda` = 0,600 / 0,636 / 0,667 / 0,692 e `1-lambda` = 0,400 / 0,364 / 0,333 / 0,308;
   para `K(P,3)` com `P in {10,11,12}`, `lambda` = 0,294 / 0,342 / 0,384. Sao constantes
   longe de 0 e de 1 — o regime e o **denso**, que e o do teorema.
3. **Portanto o denominador do item 3 do B-005 esta DENTRO da faixa coberta pela
   literatura** — a mesma faixa que cobre `P_q` e que **exclui** o `TCG_n` (que viola a
   primeira metade por `Theta(n)`: `||Delta||_inf/n` = 0,351-0,372 e nao decrescente,
   medido na `N-003` §9). **Isto fixa o teto de recompensa declarado pelo B-005: nenhum
   numero da familia Kneser e candidato a descoberta deste lab; ela entra como objeto de
   CONTROLE.**
4. **Ressalva de escala, registrada:** o teorema e assintotico (`n -> infinito`) e as escalas
   medidas tem `|V| = 36` a `220`. "Dentro da faixa" e afirmacao sobre o **regime**, nao
   garantia de que a assintotica ja valha nesses tamanhos.

**Limites deste levantamento (§17):**

- **Nao abri:** Godsil, Combinatorica 1 (1981) 257-262 (a pagina do periodico pediu
  autenticacao); Karonski-Scheinerman-Singer-Cohen, CPC 8 (1999) 131-159 (HTTP 429 na
  Cambridge Core, duas tentativas). As duas entram como **ficha bibliografica conferida,
  conteudo nao lido**.
- **PDFs que nao abriram em texto legivel** (streams comprimidos): `tmuetze.de/papers/kneser.pdf`
  e o PDF do EJC de Bloznelis-Kurauskas. Nos dois casos usei a versao HTML / a pagina do
  periodico do **mesmo** artigo, e isso esta dito acima.
- O artigo `arXiv:1911.10190` ("Clique factors in Kneser graphs", Bellmann-Schulke) **esta
  RETIRADO pelos autores** e por isso NAO e citado como fonte de nada.
- **As ausencias (a: contagem `N_k` em Kneser; c: nome da familia) sao ausencias, nao
  originalidade** (LT-008 / §17).

### L-004 (item 2 do B-006, executado em 2026-07-29, entregue na `N-005` §8)

> **Transcrito pelo diretor** no ciclo 7 (29/jul): o executor de exploracao nao escreve
> neste arquivo, e a `N-005` §8 pediu a transcricao com todas as letras. Fonte integral:
> `pesquisa/lab/notas/N-005-triagem-tcg-randomizar-aritmetica.md` §8.

Metodo: consulta por **termos tecnicos exatos**; fontes primarias abertas quando abriram.
**Limitacao tecnica registrada pelo executor:** neste ambiente o extrator de PDF falhou em
**4 de 4** tentativas (fluxo binario/comprimido); tudo marcado como "lido" foi lido em
**HTML de fonte primaria**. O resto entra como **ficha conferida, conteudo nao lido** —
mesma disciplina que a `L-003` usou com Godsil e Karonski.

**(a) O `TCG_n` e estudado como grafo de disjuncao de um sistema de conjuntos? NAO
(no que foi lido).** Banerjee, S., *"On Structural Properties and Adjacency Spectrum of
Coprime Graph of Integers"*, `arXiv:2506.10583v2` — **LIDO: pagina de resumo primaria
(arXiv abs), abstract verbatim; NAO LIDO: corpo do artigo.** O abstract confirma a
**notacao identica** a do lab (`TCG_n` sobre `{1..n}`, `i~j <=> gcd(i,j)=1`), mas o objeto
estudado e **espectro de adjacencia, conectividade de vertices e numero de cruzamento** —
zero mencao a disjuncao, sistema de conjuntos, matriz de incidencia ou conjuntos de
divisores primos. A atribuicao a Erdos / *Mat. Lapok* 12 (1961) que a `L-002` registrou
**nao** aparece no abstract (chave `Erdos1961remarks` localizada na lista de referencias,
sem contexto legivel): **ficha conferida, conteudo nao lido**. **Nome publicado para a
leitura "disjuncao de sistema de conjuntos":** o caso **uniforme** com multiplicidade fixa
`r` e exatamente o **grafo de Kneser `K(P,r)`** — que este lab ja construiu no `B-005`.
O `TCG_n` e, nessa linguagem, um Kneser **nao uniforme e com multiplicidades por rotulo
fixadas em `⌊n/p⌋`**; **nao ha nome publicado localizado para essa variante** (ausencia,
§17). Precedente interno mais proximo: `C-100`/`C-101`/`C-105` (espectro do mesmo grafo,
observavel diferente). `C-091` ("fatoracao **bipartida**" de `C(2n,n)`) e `C-078`/`C-080`
("**swap**" em Paley) **nao sao precedente** — colisao de vocabulario, ja desambiguada no
portao do brain do ciclo 6.

**(b) O swap bipartido de margens fixas e tecnica padrao — SIM, e a citacao canonica
existe. Este e o teto de recompensa do metodo, confirmado: nenhum numero do `B-006` e
candidato a "metodo novo".** Fonte canonica: **Ryser, H. J., "Combinatorial properties of
matrices of zeros and ones", Canad. J. Math. 9 (1957) 371-377** — o **teorema do
intercambio**: duas matrizes 0-1 com o **mesmo vetor de somas de linha e o mesmo vetor de
somas de coluna** estao conectadas por uma sequencia finita de intercambios 2x2.
**Artigo original NAO LIDO** (HTTP 403): ficha conferida. Enunciado e definicao **lidos
verbatim em fonte primaria HTML que o cita** (`arXiv:2607.13165`, *"Interchange graphs of
(0,1)-matrices are maximally Hamiltonian"*), inclusive a frase que fecha a identificacao
com este briefing: *"they are the state graphs of the standard swap Markov chains on
contingency tables."* E o teorema de Ryser que garante a **irredutibilidade** da cadeia
`swapBipartido` sobre `B(n)`. Cadeia de switches para tabelas 0-1 com margens fixas
atribuida a **Rao-Jana-Bandyopadhyay** — ficha conferida, conteudo nao lido. Rotulo
moderno do metodo unipartido: **Fosdick-Larremore-Nishimura-Ugander**, *"Configuring
Random Graph Models with Fixed Degree Sequences"*, SIAM Review (2018), `arXiv:1608.00607`
— **LIDO: arXiv abs**, com a **ressalva registrada** de que o escopo declarado e
*"undirected static networks"* e o abstract **nao menciona bipartido**: cobre o
`swapNull` do lab, **nao** o swap bipartido. **Bipartite Configuration Model (BiCM)** e o
nome corrente em redes, mas a formulacao canonica e **canonica/entropica** (graus em
media), enquanto este briefing fixa as margens **exatamente** (microcanonico, via Ryser):
ficha conferida, conteudo nao lido. **Ausencia registrada:** nao ha tratamento publicado
localizado do swap bipartido de margens fixas **como nulo para grafos de disjuncao** — a
literatura o aplica a projecao / `Λ`-motifs de redes de afiliacao.

**(c) Ha resultado que ANTECIPE a triagem? NAO encontrado — ausencia registrada (§17).**
Termos buscados nesta forma: *random set system with given margins*, *divisor graph*,
*coprime graph random model*, *bipartite configuration model subgraph counts*,
*divisibility indistinguishable random set system same margins*, *coprime graph clique
count random model*, *fixed margins null model subgraph counts*. Nada retorna afirmacao
publicada de que a divisibilidade em `{1..n}` seja, ou nao seja, indistinguivel de um
sistema de conjuntos aleatorio de mesmas margens **em contagem de subgrafos**. Adjacente e
diferente: **random intersection graphs** `G(n,m,p)` (ja em `L-003` b) — aleatorio, aresta
por intersecao **nao vazia**, regime esparso. **Nenhum antecipa a triagem, e nenhum a
refuta.**

**(d) A heuristica CRT tem enunciado publicado? SIM — e o teorema de Erdos-Kac, e e ele
que fixa o teto de recompensa do item 1.** `Erdos, P.; Kac, M., "The Gaussian Law of
Errors in the Theory of Additive Number Theoretic Functions", Amer. J. Math. 62 (1940)
738-742` — **artigo original NAO LIDO** (JSTOR sem acesso): ficha conferida. Fonte
primaria adjacente **LIDA (abstract verbatim, arXiv abs)**: `Granville, A.;
Soundararajan, K., "Sieving and the Erdos-Kac theorem", arXiv:math/0606039`. **O
enunciado, e por que ele e o teto:** a heuristica de Kac e literalmente que os eventos
"`p | N`" para primos distintos sao assintoticamente **independentes**, com desvio
quantificado pelo TCL (`ω(N)` assintoticamente normal de media e variancia `log log n`).
Isso e **exatamente** a primeira ordem que o ensemble `R` reproduz por construcao
(`|A_p ∩ A_q| = ⌊n/pq⌋ ≈ (n/p)(n/q)/n` e a intersecao esperada sob sorteio com margens
fixas). **Tres consequencias, declaradas por extenso na nota:** (1) o acordo de 1a ordem
entre `TCG_n` e `R` — densidade a 1,05-2,86 %, `cvOmega` coincidente em todas as casas,
`grauMedio` a <= 2,9 % — **e literatura, nao achado deste lab**: e Erdos-Kac numerico;
(2) o teto de recompensa do item 1 e, portanto, **o residuo de 2a ordem e so ele** — o
`zTriagem_k` de +2,159 a +4,295 vive **acima** do que Erdos-Kac cobre; (3) o briefing
declarou, **antes de rodar**, que o desfecho mais provavel do item 1 era "dentro da faixa"
por causa dessa heuristica, e **isso nao aconteceu**.

**Limites deste levantamento (§17):** 4/4 PDFs nao extraiveis; Ryser (1957), Erdos-Kac
(1940), Rao-Jana-Bandyopadhyay, Saracco et al./BiCM e o **corpo** de Banerjee
(`arXiv:2506.10583v2`) sao **ficha conferida, conteudo nao lido**. As ausencias de (a) —
nome da variante nao uniforme — e (c) — resultado que anteciparia a triagem — **sao
ausencias, nao originalidade** (LT-008 / §17).

### L-005 (transcrita da `N-006` §7, item 3 do `B-007` — diretor, ciclo 8, 30/jul)

**(a) A restricao quebra a irredutibilidade da cadeia? Resposta: PODE quebrar, e NAO ha
garantia publicada para o caso do `F`/`M` — limitacao de metodo, nao defeito de execucao.**
Irredutibilidade do switch/swap chain com as duas margens fixas **sem** restricao adicional
e o teorema do intercambio de **Ryser (1957)** (padrao, citado em Besag-Clifford e
Diaconis-Sturmfels). Sob restricao: **Godard, "Non-Uniform Sampling of Fixed Margin Binary
Matrices", arXiv:2007.15043** (abstract lido) mostra que zeros estruturais **em geral
quebram** a cadeia, salvo estrutura monotonica; **Rapallo-Yoshida, "Markov bases and
subbases for bounded contingency tables", Ann. Inst. Stat. Math. (arXiv:0905.4841)**
(abstract e enunciado lidos) cobre **limites de celula positivos** (conecta); o proprio
artigo **encerra em aberto** a caracterizacao geral para zeros estruturais (Aoki-Takemura
2005, Rapallo 2006, ficha conferida). **A restricao do `F` (`∏ primos ≤ n`) e do `M`
(`nUniversais` fixo) restringem PADROES DE LINHA** (quais conjuntos de primos um vertice
pode carregar) — classe **nao coberta** por nenhum dos resultados acima. **Ausencia
registrada (§17):** nao encontrado tratamento publicado de conectividade do swap bipartido
sob restricao de padrao de linha. Registrado como oportunidade `OP-042` do ROADMAP.
**Consequencia direta:** a palavra "ensemble" em `N-005`/`N-006` e maior que o medido — as
cadeias amostram uma componente alcancavel a partir de `B(n)`, nao o conjunto restrito.

**(b) Existe modelo publicado de sistema de conjuntos aleatorio com margens fixas MAIS
restricao multiplicativa/de tamanho (o que o `F` e)? Resposta: NAO encontrado.** O que
existe e nao e o `F`: modelos de configuracao para hipergrafos (Ghoshal et al. 2009;
Chodrow 2020) fixam grau **e** tamanho de hiperaresta simultaneamente — no `B(n)` o
"tamanho da linha" (`ω(i)`) ja e fixo pela margem, entao correspondem ao ensemble `R`, nao
ao `F`; β-model bipartido/modelo de Rasch (Stasi et al. 2014) e canonico, sem restricao
multiplicativa; contagem de subgrafos em grafos densos com graus especificados
(Isaev-McKay, CPC 2021, arXiv:1801.09813, e extensao arXiv:2510.24276) e candidato ao
**denominador**, nao ao `F` em si. Ausencia registrada (§17): nenhum ensemble publicado e
o `F`.

**(c) O residuo de 2a ordem ja e literatura? Resposta: o NUMERADOR SIM (Toth 2002, ja no
codigo do lab); o DENOMINADOR tem um candidato (Isaev-McKay, arXiv:1801.09813) e ESSE JA FOI
CONFERIDO e ja fechou negativo em 28-29/jul (`L-002`/`OP-037`) — nao precisa reler. Falta so
a extensao arXiv:2510.24276, nao examinada ainda.** `N_k(TCG_n)` = produto de Euler `A_k` de
**L. Toth, "The probability that k positive integers are pairwise relatively prime",
Fibonacci Quarterly 40(1), 2002** — ja citado em `codigo/exp03_euler_product_dk.js` desde
antes deste ciclo. Correlacoes de ordem superior de `ω`/modelo de Kubilius: existe
literatura (Elliott; Kubilius 1964; arXiv:1612.09544 para Erdos-Kac bivariado), mas nenhuma
da contagem de clique do grafo de disjuncao. Grafo de coprimalidade especificamente: Erdos
(1962), Erdos-Sarkozy-Szemeredi (Discrete Math 1998), Berkove-Brilleslyper (INTEGERS 22
(2022) #A47) sao **extremais** (existencia de subgrafo acima de limiar), nao de contagem
esperada contra null.
