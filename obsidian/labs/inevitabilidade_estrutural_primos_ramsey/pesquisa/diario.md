# Diario de ciclos — inevitabilidade_estrutural_primos_ramsey

> Cronologico: UMA entrada por ciclo do diretor, inclusive ociosos.
> Curadoria (o que ja sabemos / o que nao repetir) fica em `../LOG_PESQUISA.md`.
> Escrito SO pelo diretor; o executor nunca escreve aqui.

(sem ciclos ainda — lab inscrito em 2026-07-26)

## Ciclo 2026-07-26 — primeiro despertar do diretor sob o loop

Escolha do lab: entre os 3 inscritos (IPR, STV, MER), `MER` esta pausado por
orcamento esgotado (Artigo 6.2, 10/10 ciclos, tarefa delegada deve permanecer
vazia). `IPR` e `STV` empatam em 0 ciclos gastos, fila vazia e nenhuma
proposta/revisao pendente; desempate alfabetico do prefixo escolheu `IPR`.

Dois verificadores rodados da raiz: `node obsidian/scripts/audit.js` (10 OK,
0 avisos, 0 erros — PASSOU) e
`node obsidian/labs/_governanca/ferramentas/verificar-loop.js` (6 OK, 4 avisos
so sobre numeracao historica do MER sem prefixo, 0 erros — PASSOU). Ambos
permitiam delegar.

Portao do brain consultado (STATE.md, RETRACTIONS.md, REGISTRY.md) para o
tema "deficit δ_k = N_k/⟨null grau-preservado⟩ em TCG e Paley, k=4": achado
F-09 trata de FORMULA FECHADA c_k(p) para Paley isolado (C-078/C-080/C-083),
pergunta diferente da razao empirica contra null grau-preservado deste lab.
Nenhuma retratacao aplicavel. Tema nao aparece sob os termos buscados —
registrado (§17: ausencia nao prova originalidade).

Acao: emitido o primeiro briefing do lab, B-001 (k=4 nas duas familias TCG e
Paley), continuacao do item 1 ranqueado em `LOG_PESQUISA.md`. Cautelas do
"O que NAO fazer" do LOG citadas explicitamente no briefing (nao repetir
configuration model para k=4; nao assumir que a decomposicao exata de
universais de k=3 vale sem rederivar para k=4; gate de tautologia nao se
aplica, deficit e quantidade combinatoria). Tarefa delegada preenchida em
`estado.md` (T-001, status pendente) para o executor.

Transferencia entre labs (AGENTS.md §15): a estrutura abstrata deste ciclo
(despachar exploracao de continuidade de uma linha ja madura, k=3->k=4) e
especifica da agenda cientifica do IPR, sem estrutura abstrata de METODO nova
a extrair (nao e uma licao de desenho, e so a proxima escala da mesma
tecnica). Nao criada entrada em LICOES-TRANSFERIVEIS.md.

Nenhuma oportunidade nova para o ROADMAP detectada neste ciclo.

Orcamento: 1o ciclo nao-ocioso da semana ISO corrente para o IPR (teto 10).

## Ciclo 2026-07-27 — T-001 (timeout) processada; B-002 despachado

Preflight (`npm run research:preflight`) rodado como primeira acao: reindex +
audit (10 OK / 0 erros) + verificar-loop (6 OK, 4 avisos so sobre numeracao
historica do MER, 0 erros) + detectar-contradicoes (6 OK, 0 contradicoes).
Exit 0 — autorizado a delegar.

Escolha do lab: `IPR` e `STV` empataram na prioridade 1 (tarefa nao processada:
IPR `falhou (timeout)`, STV `concluida`); desempate alfabetico do prefixo
escolheu `IPR`. `MER` continua pausado por orcamento (10/10).

Decisao sobre T-001: **falhou (timeout), sem nenhum artefato** — nem nota nem
parcial em `scratch/`. Conta como **1 das 2 tentativas do Artigo 6.3**
(protocolo, regra de coordenacao 2). Nao arquivei a linha k=4: e a primeira
falha, e a causa e de **execucao**, nao da pergunta.

Diagnostico (por leitura de fonte, sem rodar nada): o B-001 mandava trocar "K3
por K4" reaproveitando `exp09.countTriangles`, que e tripla aninhada sobre
`Uint8Array` — em k=4 isso vira `O(q^4)`, ~9,5e8 quadruplas por realizacao,
x21 realizacoes x7 escalas ≈ 1e11 operacoes. Nao terminava; e como nada era
gravado antes do fim, o timeout produziu zero informacao.

Acao: emitido **B-002**, que supersede o B-001 com a MESMA pergunta e tres
exigencias novas — (1) bitset ancorado em triangulo (a infra ja existe em
`exp07`: `popcount32`, `rows` Uint32Array, `countTrianglesBitset`), ~60x mais
barato; (2) checkpoint por escala em `scratch/B002-parcial.json` + teto de 90
min com obrigacao de entregar nota parcial; (3) ground truth em 3 camadas antes
de qualquer numero novo. Escalas caras de Paley (q=293,389) rebaixadas a
opcionais. Tarefa T-002 preenchida em `estado.md` (status pendente).

Portao do brain (obrigatorio antes de emitir briefing): STATE.md,
RETRACTIONS.md (R-01..R-13) e REGISTRY.md, este por termos tecnicos exatos
(LT-008). **Achado que o portao do B-001 perdeu: `C-074` (✅ 23/mai) ja da
formula fechada para `c₄(P_p)` — a contagem `N_4(Paley)` e claim CONFIRMADO do
projeto.** Incorporado ao B-002 como oraculo de ground truth e como restricao de
linguagem (Artigo 5.3: validacao numerica, nunca descoberta). `C-100`/`C-101`
(espectro do grafo de coprimalidade) registrados como adjacentes. `δ_4` como
razao contra null nao aparece — ausencia registrada (§17). Nenhuma retratacao
aplicavel.

O que NAO fiz e por que: (a) nao arquivei a linha k=4 — primeira falha, causa de
execucao; (b) nao reduzi o modelo nulo para economizar tempo — cortar escalas e
barato, cortar o null destroi o poder discriminante (LT-002); (c) nao autorizei
o regime analitico (n ate 1600 do `NS_ANALYTIC`) — `E[K4]` sob beta-model e soma
sobre quadruplas, sem orcamento aqui; (d) nao toquei `hipoteses.md` nem
`avancos.md` — exploracao nao promove; (e) nao rodei nenhum script de
experimento (regra de ouro do diretor), so li fonte.

Transferencia entre frentes (AGENTS.md §15): **SIM, transfere.** Criada
**LT-009** em `_governanca/LICOES-TRANSFERIVEIS.md` — exploracao sem checkpoint
incremental converte timeout em zero informacao, e o custo de estimar operacoes
antes de rodar e uma linha de aritmetica. Vale para todo lab inscrito.

Oportunidade para o ROADMAP: registrada **OP-035** (catalogo de oraculos de
ground truth ja confirmados no REGISTRY, para os labs pararem de contar sem
oraculo independente), e acrescentada evidencia nova as Notas da **OP-034**
(segundo caso do mesmo padrao: lab que nao consulta o REGISTRY interno).

Orcamento: 2o ciclo nao-ocioso contado na semana corrente sob leitura
conservadora (o de 26/jul cai na semana ISO anterior — 27/jul e segunda). Teto
10, longe.

## Ciclo 2026-07-28 — N-001 aceita; B-003 despachado (mistura + literatura + k=5)

Preflight `npm run research:preflight`: **PASSOU** (exit 0) — reindex, audit do
brain (10 ok / 0 erros), verificar-loop (6 ok / 4 avisos / 0 erros; os 4 avisos
sao propostas historicas `P-00N` do lab `MER`, nao deste lab) e detector de
contradicoes (6 ok / 0 contradicoes).

Lab escolhido: **IPR**, pela prioridade 1 (tarefa `concluida` nao processada).
`STV` tambem tinha tarefa concluida; empate resolvido por ordem alfabetica do
prefixo. `MER` esta pausado (10/10 da semana). Um lab por despertar.

Processada a **T-002**: nota `N-001` entregue, 14 escalas, ground truth 3/3,
39,6 s de parede contra teto de 90 min, nenhuma escala pulada, checkpoint
funcionando. **Nota aceita** — e o primeiro resultado do lab sob o loop. O
contador "ciclos sem ganho consecutivos" volta a 0.

Decisao: **explorar mais** (a recomendacao da propria nota), mas com o **conteudo
redirecionado**. A N-001 propunha ir direto a `IPR-P-001` sobre
`|δ₄(P_q)−1| → 0` ou `→ c>0`, com holdout em `q ∈ {461..1069}`. Adiei por tres
razoes de alocacao, nenhuma cientifica: (1) o teto de recompensa pode ser baixo —
se quasialeatoriedade (Chung–Graham–Wilson) ja implicar `δ_k(P_q) → 1` para todo
k fixo, a resposta e "decai" por teorema e a confirmacao seria validacao numerica
da literatura (Artigo 5.3); descobrir isso custa uma busca bibliografica, e
descobrir depois custa a proposta inteira (Passo 5: literatura antes de gastar o
slot); (2) o confundidor de mistura da cadeia de swaps esta aberto, e a propria
nota o poe como alinea (c) do pre-registro, com poder de matar a pergunta —
medi-lo agora custa minutos, mede-lo la custa revisao adversarial + uma
confirmacao; (3) a linha tem **1 de 2 tentativas do Artigo 6.3** gastas.

Emitido **B-003**, quatro itens do mais barato para o mais caro (LT-009):
(1) controle de mistura `swapMultiplier ∈ {20,100,400}` em Paley q ∈ {197,293} e
TCG n=60, com a leitura de morte declarada **antes** de rodar; (2) levantamento
bibliografico de quasialeatoriedade, taxa de convergencia em k, e assintotica de
`E[N_k]` em d-regular aleatorio, com fontes primarias; (3) k=5 nas duas familias,
com ground truth em tres camadas; (4) opcional, segundo null independente
(circulante regular aleatorio) — o Artigo 3.2 vai exigir 2 nulls distintos de
qualquer proposta futura e hoje existe **um** so. Faixas `q ≥ 461` e `n > 60`
**proibidas ao executor**, para preservar o holdout limpo da `IPR-P-001`.

Portao do brain (pre-condicao): STATE.md, RETRACTIONS.md (R-01..R-13) e
REGISTRY.md por termos tecnicos exatos (LT-008). **Achado do ciclo: `C-075`
(✅ 24/mai) da formula fechada de `c₅(P_p)` via Frobenius de curvas de Legendre,
147/147 primos p≤1997** — ou seja, `N₅(P_q)` tambem ja e claim confirmado do
projeto, exatamente como `N₄` (`C-074`) descoberto no ciclo passado. Incorporado
ao B-003 como oraculo de ground truth (GT2, `formulaOK_c5`) e como restricao de
linguagem. Registrada tambem a armadilha vizinha: **`C-075` (`c₅(P_p)`,
confirmado) nao e o objeto da retratacao R-13** (`c₅(Γ)`/`c₇` do lab `STV`,
retratado por erro semantico) — nomes quase iguais, objetos diferentes.
`C-076`..`C-083` revistos: tratam de cliques em Paley, nenhum da razao contra
null. `δ_k` como razao continua ausente do REGISTRY (§17, ausencia registrada).

O que NAO fiz e por que: (a) **nao formalizei a `IPR-P-001`** — as tres razoes
acima; a proposta esta **adiada, nao retirada**, e o `estado.md` deixa as tres
bifurcacoes decididas de antemao para o proximo diretor; (b) nao rodei o script
de veredito — nao ha proposta nem confirmacao, e veredito de exploracao nao
existe; (c) nao toquei `hipoteses.md` nem `avancos.md` — faixa contaminada nao
promove, e `avancos.md` segue corretamente vazio; (d) nao inseri nada no
`brain/` alem de uma OP no ROADMAP (registro, nao claim — §41 intacto); (e) nao
zerei o contador de tentativas do Artigo 6.3 apesar do sucesso da T-002, e
declarei k=5 como **a mesma linha** `δ_k` — leitura conservadora, a que leva mais
cedo a supervisao do dono; (f) nao rodei nenhum script de experimento (regra de
ouro do diretor) — so o preflight, que e ato de diretor, e leitura de fonte para
conferir os nomes exatos das metricas emitidas por `B002-k4-tcg-paley.js`.

Transferencia entre frentes (AGENTS.md §15): **SIM, transfere.** Criada
**LT-010** — contraste real-vs-nulo medido numa ordem do observavel nao se
estende a ordem seguinte; declare em que k voce mediu. O caso: `|δ(Paley)−1|` em
q=389 e 180× maior em k=4 que em k=3, e o contraste TCG-vs-Paley cai de 436× para
4,6×. Frente candidata mais obvia: o `STV`, cujo objeto **e** a escada `c_k`.
Custo real: zero ainda — pego antes de virar proposta ou preprint, mas o numero
436× ja estava no `LOG_PESQUISA.md` como "resultado mais forte para publicacao
futura", sem qualificador de ordem.

Oportunidade para o ROADMAP: registrada **OP-036** — quanto de um contraste
"real vs aleatorio" com Paley no denominador e taxa de convergencia
quasialeatoria e nao estrutura do objeto. Verificado antes que nao duplica
OP-032 (torre de Galois da escada `c_k`: estrutura do numerador, nao a razao).
Nao movi nenhuma OP de secao nem julguei se vale — isso e do curador.

Orcamento: 3o ciclo nao-ocioso na semana corrente sob leitura conservadora
(teto 10, `_governanca/orcamento.md`). Nenhuma condicao do Artigo 7 disparada:
sem promocao, sem contradicao com `avancos.md` (vazio), sem tentativa de anular
veredito, ciclos sem ganho consecutivos zerados, constituicao intocada.

---

## Ciclo 2026-07-28 (2o do dia) — N-002 aceita; `IPR-P-001` RETIRADA; B-004 despachado

Preflight `npm run research:preflight`: **passou** (4/4). Registro de honestidade:
a primeira execucao abortou no passo `research:reindex` com
`ERRO — rollback aplicado: database is locked` e o rollback do `rebuild_db.js`
funcionou (backup `brain.db.bak.2026-07-28T21-01-22-754Z` criado). A segunda
execucao regenerou o indice e os quatro passos passaram (exit 0) — lock
transitorio, nao corrupcao. Nenhuma decisao foi tomada antes do exit 0.

Lab escolhido: **IPR** (prioridade 1 — tarefa `concluida` nao processada; empate
com o `STV`, tambem `concluida`, resolvido por ordem alfabetica do prefixo, como
manda o `LABS-INSCRITOS.md`). O `MER` segue pausado (10/10 na semana).

Acao unica: **processar a `N-002`** (T-003, exploracao) e redirecionar o lab.

**Decisao 1 — nota aceita, integralmente.** A `N-002` rodou os 4 itens do `B-003`,
ground truth 3/3, 283,7 s contra teto de 90 min, e pulou **uma** escala (`P_293`
em k=5) pelo criterio de custo declarado — sem negociar o teto depois de ver o
numero (1,056e9 > 1e9), que e o comportamento certo e merece ser dito.

**Decisao 2 — `IPR-P-001` RETIRADA (Artigo 1.3/1.4).** A bifurcacao 2, decidida
de antemao no ciclo anterior justamente para nao ser reaberta agora, disparou: o
item 2 achou o corolario. `δ_k(P_q) → 1` para todo `k` fixo e consequencia
conhecida de quasialeatoriedade (Chung–Graham–Wilson `P1(l)`, via Teorema 2.6 do
survey Krivelevich–Sudakov; Teorema 4.10 de Alon dando o limiar `q ≫ 4^{k−2}`), e
o denominador tem assintotica conhecida na faixa de `P_q` (Greenhill–Isaev–McKay,
CPC 30 (2021) 460–497). Confirmar isso seria **validacao numerica da literatura**
(Artigo 5.3) e gastaria a **unica tentativa restante** do Artigo 6.3. Motivo
completo em `propostas/fila.md`. O numero `001` fica queimado de proposito; a
proxima proposta e a `IPR-P-002`.

**Decisao 3 — `B-004` despachado, atacando so o ramo TCG**, que e o unico que a
literatura nao alcanca (graus do grafo de coprimalidade desviam `Θ(n)`, fora da
faixa `O(n^{1/2+ε})` de Greenhill–Isaev–McKay). Quatro itens, do barato ao caro:
(1) o controle que a propria `N-002` §5.4 declarou nao ter feito — **circulante
como grafo REAL contra o null de swap** (o item 4 do B-003 mediu o inverso; ver
LD-005); (2) literatura do grafo `[n,2n]` e da faixa de graus larga; (3) a celula
vazia do **`D-001`**, com portao de `cvGraus` medido **antes** de qualquer `δ`;
(4) **segundo null do TCG** pelo β-model canonico, pre-requisito do Artigo 3.2 que
nao existia.

Portao do brain (pre-condicao): STATE.md, RETRACTIONS.md (R-01..R-13) e
REGISTRY.md por termos tecnicos exatos (LT-008), agora com os termos **novos** que
os objetos do B-004 exigem: `[n,2n]`, `intervalo`, `Bertrand`, `d-regular`,
`grafo aleatorio`, `circulante`, `configuration model`, `squarefree`, `graphon`,
`Greenhill`. **Zero ocorrencias** de coprimalidade restrita a intervalo, de
ensemble circulante, e da razao `δ_k` — ausencias registradas (§17). Adjacencias
que NAO sao precedente e que registrei para nao serem confundidas num ciclo
futuro: `C-073`/`C-090`/`C-092`/`C-094` sao **densidade squarefree**, densidades
aritmeticas e nao grafos — nao cobrem "coprimalidade restrita a livres de
quadrados" (candidato do `D-002`). `C-100`/`C-101`/`C-105` continuam o precedente
mais proximo (espectro do mesmo grafo, observavel diferente).

O que NAO fiz e por que: (a) **nao formalizei proposta** — faltam os dois
pre-requisitos que o proprio Artigo 3 exige e que o lab nao tem: a interpretacao
decidida (heterogeneidade × exclusao, `D-001`) e o **segundo modelo nulo do TCG**
(Artigo 3.2). Despachar proposta hoje seria entregar ao revisor adversarial uma
devolucao garantida; (b) **nao declarei vitoria parcial** com o item 1 (deficit do
TCG imune a mistura) — e resultado de exploracao em faixa contaminada, nao promove
(Artigo 2.3 por analogia, e o limite duro do proprio prompt); (c) **nao alterei
`hipoteses.md` nem `avancos.md`** — `avancos.md` segue corretamente vazio; (d)
**nao rodei o script de veredito** — nao ha proposta nem confirmacao; (e) **nao
zerei o contador do Artigo 6.3** apesar de dois sucessos seguidos, e tratei o
B-004 como **a mesma linha** `δ_k` (leitura conservadora, a que leva mais cedo a
supervisao do dono); (f) **nao rodei nenhum script de experimento** (regra de
ouro) — so o preflight, e leitura de fonte (`B003-k5-e-controle-mistura.js`,
`exp07_beta_model_core.js`) para conferir os nomes exatos das metricas e as
funcoes que o B-004 manda reusar (LT-006); (g) **nao movi nenhuma OP de secao nem
julguei se vale** — isso e do curador.

Transferencia entre frentes (AGENTS.md §15): **SIM, transfere, e em duas frentes.**
(i) Criada **LT-011** — razao contra a **media** de um nulo assimetrico esta
enviesada por construcao; e defeito do *estimador do centro*, nao do nulo, e
nenhum controle do §27 o pega. Custo real: metade do item 4 da `N-002` ficou
inutilizavel (`σ/media ≈ 0,40`, assimetria nao medida). Frentes: todas as que
dividem por media de ensemble — `IPR`, `STV` (red teams contra shuffle), `MER`
(onde a defesa certa, percentil, ja esta em uso e deve ser mantida). (ii)
**LT-010 atualizada** com a evidencia de k=5: o contraste nao so colapsa, ele
**inverte** (0,79× em q=101), e a razao consecutiva `(1−δ_{k+1})/(1−δ_k)` vale 2,8
e depois 1,8 — nao e constante em k.

Licoes de desenho registradas em `direcoes.md`: **LD-004** (a premissa de um
candidato de backlog nao e dado — vire-a portao medido; o `D-001` supunha
achatamento de graus que a aritmetica sugere ser o contrario) e **LD-005** (item
opcional que mede a coisa errada e desenho ambiguo, nao falta de orcamento —
nomeie qual objeto e o real e qual e o nulo, com essas palavras).

Oportunidade para o ROADMAP: registrada **OP-037** — o vao declarado da
literatura: nao ha assintotica de contagem de subgrafos para grafos aleatorios
uniformes com sequencia de graus desviando `Θ(n)` de `λn`, que e exatamente onde
vivem os grafos aritmeticos do projeto. Conferido antes que nao duplica a OP-036
(descartada em 28/jul: taxa quasialeatoria no lado **Paley**, ja respondida) — esta
e sobre o **denominador no lado heterogeneo**, que a propria `L-001` deixou em
aberto. Registrei; **nao julguei se vale** — e do curador.

Orcamento: 4o ciclo nao-ocioso na semana corrente sob leitura conservadora (teto
10). Nenhuma condicao do Artigo 7 disparada: sem promocao a descoberta, sem
contradicao com `avancos.md` (vazio), sem tentativa de anular veredito, ciclos sem
ganho consecutivos = 0, constituicao intocada, nada inserido no `brain/` alem de
uma OP no ROADMAP (registro, nao claim — §41 intacto).

## Ciclo 2026-07-29 â€” N-003 aceita; ramo Paley ENCERRADO por medida; B-005 despachado

Preflight `npm run research:preflight` rodado como primeira acao: **PASSOU** (exit 0).
`research:reindex` regenerou o indice; `research:audit` 10 OK / 0 erros;
`research:verificar` 6 ok / 4 avisos (todos sobre propostas historicas `P-00N` do
`MER`, sem prefixo â€” nao afetam o `IPR`); `research:contradicoes` 6 ok / 0
contradicoes.

Lab escolhido: **IPR**. Criterio: `IPR` e `STV` tinham ambos tarefa `concluida` nao
processada; empate resolvido por **ordem alfabetica do prefixo** (`LABS-INSCRITOS.md`,
"Ordem de atendimento"). `MER` esta pausado (orcamento 10/10). **Um lab por
despertar** â€” o `STV` fica para o proximo, com a `N-001` dele ainda por processar.

Acao de direcao: **T-004 concluida, tipo exploracao** â€” nota `N-003` lida, **aceita**,
recomendacao ("explorar mais, no TCG, com a celula atacada por construcao sintetica")
**acatada integralmente**. Novo briefing `B-005` emitido, `T-005` delegada.

O que a N-003 mudou, e o que eu fiz com cada coisa:

1. **Ramo Paley: encerrado por medida propria, nao so rebaixado pela literatura.** O
   item 1 mediu o circulante regular aleatorio **como grafo REAL** contra o null de
   swap â€” o ensemble **nao tem deficit** (delta3=1,002, delta4=1,043, delta5=1,213 em
   q=101, todos >=1, o que **refuta o desfecho (a)** que o B-004 pre-declarara) e
   `P_101`/`P_149` caem **dentro** da faixa dele em 6/6 celulas (0,05â€“1,17 sigma).
   Consequencia aplicada: **item 14 novo** no "O que NAO fazer" do `LOG_PESQUISA.md`,
   com o custo real (dois briefings gastos no ramo, uma proposta rascunhada e
   retirada, contra um controle de 17,9 s que existia desde o comeco); linha do ramo
   Paley em "Linhas abandonadas" reescrita de "rebaixada" para **ENCERRADA por duas
   vias independentes**; e nenhum item do `B-005` toca Paley.
2. **Recorte aritmetico esgotado para o `D-001`.** `INT` e `COMP` reprovaram o portao
   de `cvGraus` em **8/8** celulas, por mecanismos **opostos**. A previsao que escrevi
   no ciclo anterior sobre a `INT` (primos de `(n,2n]` sao universais) veio
   **confirmada por medida**: `nUniversais = pi(2n)-pi(n)` **exato** em 4/4. Nova linha
   em "Linhas abandonadas"; item 12 do "O que NAO fazer" atualizado com a evidencia
   nova, em especial que no unico par bem casado em densidade (`TCG`x`INT`) o
   **`cvGraus` nao ordena o deficit** (sinal de Dcv constante em 4/4, sinal de
   Ddeficit concorda em 1/4).
3. **Segundo null do TCG existe, e nao foi contado como o que nao e.** O beta canonico
   da deficit 16,9â€“18,8 % maior que o swap. O Artigo 3.2 esta satisfeito **na letra** â€”
   e mantive integralmente a ressalva da propria nota de que canonico-vs-microcanonico
   **nao** e aritmetica-vs-acaso, logo isto **nao** e segunda evidencia independente.

Buraco novo que **eu** nomeei neste ciclo, e que a nota nao pediu: o lab **nunca
mediu o zero da propria estatistica**. Toda leitura desde o Exp04 supoe `delta_k = 1`
na ausencia de sinal, e isso e testavel de graca â€” item 1 do `B-005`, medindo uma
realizacao do null de swap **como grafo real** contra um null fresco de seeds
disjuntos (`3001+7919*j` contra `1009+7919*i`, que nunca colidem). Se o zero estiver
deslocado, **todo** `delta_k` do lab precisa ser relido; e o desfecho de maior
consequencia e o mais barato de obter. Registrado como `LD-007` em `direcoes.md`.

Portao do brain (pre-condicao, `AGENTS.md` Â§1): consultados `STATE.md`,
`RETRACTIONS.md` (R-01..R-13) e `REGISTRY.md` por **termos tecnicos exatos**
(LT-008), com os termos que os objetos novos exigem â€” `Kneser`, `intersec`,
`hipergrafo`, `sintetic`, `block design`, `Steiner`, `Latin`, `regular`, `exclus`,
`sequencia de graus`, `circulante`, `cvGraus`: **zero ocorrencias de todos**.
`coprimalidade` aparece 4x (todas espectro, `C-100`/`C-101`) e `clique` 12x (todas
F-09, Paley). Nada retratado reutilizado; nada confirmado re-pesquisado. **Teto de
recompensa declarado ANTES de gastar o slot** (Artigo 5.3, e isto e o principal
cuidado deste briefing): o grafo de Kneser e objeto classico, `N_k(K(P,2))` tem forma
fechada elementar (emparelhamentos parciais de `K_P`, usada como ground truth) e o
**denominador** esta dentro da faixa de Greenhill-Isaev-McKay porque `K(P,r)` e
**exatamente regular** (desvio de grau zero) â€” a mesma faixa que cobre `P_q` e exclui
o TCG. Logo **nenhum numero da familia Kneser e candidato a descoberta deste lab**;
ela entra como **objeto de controle** do `D-001`, com valor decisional e nao numerico.
Escrito no briefing para o executor nao descobrir isso depois.

Conferi os **nomes exatos das metricas no codigo-fonte** antes de escrever o briefing
(LT-006): `medirContraSwap` (linha 329), `grausDe` (linha 309) e `estimaWordOps`
(linha 372) de `B004-heterogeneidade-vs-exclusao.js`. As metricas **novas** estao
listadas com nome exato e a declaracao de que o script tera de emiti-las.

O que **NAO** fiz, e por que: (a) **nao formalizei proposta** â€” o unico desfecho que
destrava a `IPR-P-002` e a celula do `D-001` preenchida, e ela continua vazia depois
de duas tentativas; despachar hoje seria devolucao garantida na revisao adversarial;
(b) **nao declarei vitoria parcial** com o item 4 (dois nulls) â€” a propria nota diz
que nao e evidencia independente, e o Artigo 2.3 proibe recortar resultado;
(c) **nao alterei `hipoteses.md` nem `avancos.md`** â€” `avancos.md` segue corretamente
vazio, e faixa contaminada nao promove; (d) **nao rodei script de veredito** â€” nao ha
proposta nem confirmacao; (e) **nao zerei o contador do Artigo 6.3** apesar de **tres**
sucessos seguidos, e tratei o `B-005` como **a mesma linha** `delta_k` (leitura
conservadora, a que leva mais cedo a supervisao do dono); (f) **nao rodei nenhum
script de experimento** (regra de ouro) â€” so o preflight, mais leitura de fonte para
conferir metricas; (g) **nao autorizei `n` entre 62 e 79** nem o holdout
`{80,100,120}` â€” so `n = 61`, que a nota declarou precisar e nao tocou; (h) **nao movi
OP de secao nem julguei se vale** â€” isso e do curador; (i) **nao toquei o `STV`**,
apesar de ele ter tarefa concluida â€” um lab por despertar.

Transferencia entre frentes (`AGENTS.md` Â§15): **SIM, transfere, e em duas frentes.**
(i) Criada **LT-012** â€” *triagem: ponha o ENSEMBLE no lugar do objeto real*. Estrutura
abstrata: `objeto vs nulo` nao responde "o objeto difere mais do que um generico da
mesma 1a ordem difere"; a troca de papeis custa uma linha. Custo real: dois briefings
e uma proposta rascunhada no `IPR`, contra um item de 17,9 s. Ordem correta
explicitada: LT-002 (escolha o nulo) -> LT-012 (a estatistica separa?) -> so entao
meÃ§a o objeto. Frentes: todas as que reportam estatistica de um objeto **unico**; o
`MER` ja usa a forma certa (replicas pseudo-primas) e isso confirma a estrutura pelo
lado positivo.
(ii) Criada **LT-013** â€” *celula de controle se constroi, nao se recorta*. Estrutura
abstrata: num objeto estruturado, a propriedade a remover e a propriedade a manter sao
produzidas pelo mesmo mecanismo, logo o recorte mexe nas duas e costuma **piorar** a
que se queria remover. Custo real: um item de exploracao, duas familias, 8/8 celulas
reprovadas por mecanismos opostos. O que salvou o item de virar erro caro foi o
**portao** medido antes do observavel â€” sem ele, seria a classe de erro da LT-003.

Licoes de desenho registradas em `direcoes.md`: **LD-006** (declare a degenerescencia
ANTES de rodar quando a aritmetica ja a preve â€” `omega(COMP) <= pi(sqrt(2n))` era
calculavel de guardanapo e custou meio item; o `B-005` chega com `omegaTeorico`
calculado por escala para as duas familias novas) e **LD-007** (o zero da estatistica
e uma suposicao e ninguem a tinha medido â€” custo ate agora **zero**, e e por isso que
se registra agora).

Oportunidade para o ROADMAP: registrada **OP-038** â€” `omega(COMP[n,2n]) =
pi(sqrt(2n))`? Achado lateral do item 3 da `N-003` (ninguem pediu), com cota superior
por argumento elementar, `omega = 4` medido em 4 escalas, criterio de morte barato
(varredura ate ~10^3) e teto de recompensa declarado como *provavelmente conhecido ou
folclorico*. Conferido antes que nao duplica nenhuma OP existente (`Bertrand`,
`clique number`, `omega(` deram zero no `ROADMAP.md`). O primeiro ponto ja esta
despachado como item 5 do `B-005`, com predicao pre-registrada e **proibicao explicita
de extrapolar**. Registrei; **nao julguei se vale** â€” e do curador.

Orcamento: **5o ciclo nao-ocioso na semana ISO corrente** (teto 10 por lab). Nenhuma
condicao do Artigo 7 disparada: sem promocao a descoberta, sem contradicao com
`avancos.md` (vazio), sem tentativa de anular veredito, ciclos sem ganho consecutivos
= 0, constituicao intocada, nada inserido no `brain/` alem de uma OP no ROADMAP
(registro, nao claim â€” Â§41 intacto).


## Ciclo 2026-07-29 (2o do dia, ciclo 6) — N-004 aceita; `D-001` ENCERRADO; B-006 despachado

Preflight `npm run research:preflight` rodado como primeira acao: **exit 0**, quatro passos
passaram (reindex; audit 10 OK / 0 erros; verificar-loop 6 ok / 4 avisos historicos de
prefixo no `MER`, 0 erros; contradicoes 6 ok / 0 contradicoes).

Lab escolhido pela **prioridade 1** do Passo 1 (tarefa `concluida` nao processada). O `STV`
tambem tinha decisao pendente e **nao foi tocado** — um lab por despertar. O `MER` segue
pausado (10/10 na semana).

**Tarefa T-005 processada. Nota `N-004` ACEITA integralmente.** 5/5 itens, ground truth
**4/4** (GT1 `K_10`/`K_12` exatos 6/6; GT2 `delta3/4/5` **bit-exatos** contra
`B004-parcial.json` em `TCG n=60` e `COMP n=60`, com o criterio de PASS declarado por
extenso — cinco variaveis por `k`, cumprindo a `LT-014`; GT3 construtor de Kneser por
**tres** caminhos independentes, 21/21 contagens exatas; GT4 `grausIdenticosAoTCG` em 4/4
escalas x 20 realizacoes). 52,8 s contra teto de 90 min (**1,0 %**), `wordOpsEstimadas`
maximo 6,972e7 contra teto 1e9, **zero escalas puladas, zero cortes**. Nenhum arquivo
protegido tocado, faixa proibida intacta, holdout `n em {80,100,120}` **intacto**.

**Recomendacao da nota ("explorar mais") ACATADA; conteudo REDIRECIONADO.** Bifurcacoes,
todas decididas de antemao no ciclo anterior:

- **bifurcacao 1 NAO disparou** — o **zero de `δ_k` esta no lugar** (12/12 celulas a
  <= 1,00 erro-padrao da media de 1; maximo 0,998). Nenhum `δ_k` do lab precisa de
  correcao. Custou 49,6 s dos 52,8 s e **validou** quatro ciclos de numeros;
- **bifurcacao 2 DISPAROU** — `K(P,2)`, exatamente regular (`cvGraus = 0` **exato** 4/4,
  `nUniversais = 0`, densidade casada), tem `δ_k < 1` com **15,4–51,9 σ**: **exclusao dura
  sozinha, com heterogeneidade zero, produz deficit**. Explicacao A **nao e necessaria**;
- **bifurcacao 5 DISPAROU** — no par casado em densidade, `δ₃(K(11,3)) = 0,5455`
  (`cvGraus = 0`) contra `δ₃(COMP[40,80]) = 0,6133` (`cvGraus = 0,632`): o **regular** tem
  deficit **MAIOR**, logo `cvGraus` **nao ordena** o efeito;
- **bifurcacao 6 DISPAROU** — `N₅(COMP[61,122]) = 336 > 0`, predicao pre-registrada bateu
  no ponto de transicao aritmetico. **Um** ponto, nao extrapolado;
- **bifurcacao 3 NAO OCORREU** — era a **unica** que destravaria a `IPR-P-002`.

**Consequencia principal, e ela e desconfortavel para o lab:** a leitura publicavel
(*"δ discrimina heterogeneidade aritmetica de graus"*, Exp09, contraste de 436x) **deixa de
poder ser enunciada sem qualificador**. O item 12 do "O que NAO fazer" passou de **cautela
a medida**, e a linha `H5g` do inventario de hipoteses ficou marcada com aviso (numeros
validos, enunciado nao). **Nenhum numero do lab foi invalidado** e nada foi promovido.

**`D-001` ENCERRADO** em `direcoes.md`, com a tabela 2x2 completa e o historico do candidato
preservado (§43 — registro datado se clarifica com nota, nao se reescreve). Note que o
"teste minimo" original dele propunha **recorte** (`[n,2n]`), que a `N-003` provou esgotado
em 8/8 celulas; foi a **construcao** que resolveu — a `LT-013` pagou por si.

**`B-006` despachado: a triagem `LT-012` do lado TCG.** O `TCG_n` **e** um grafo de
disjuncao (vertice `i` corresponde ao conjunto dos primos que dividem `i`), e toda a
aritmetica dele esta em **qual primo cai em qual inteiro**. A triagem troca exatamente isso
por sorteio, preservando as duas margens da matriz de incidencia (`ω(i)` por linha,
`⌊n/p⌋` por coluna). E o controle que **encerrou o ramo Paley em 17,9 s** e que o lab
**nunca fez no seu unico ramo vivo**. Escada de tres ensembles com leitura pre-declarada
**por celula**: `W` (nulo fraco declarado, instancia a `LT-004`), `R` (o correto pela
`LT-002`), `F` (`R` + viabilidade de produto). A escada tem **consistencia interna
verificavel** — a combinacao (R dentro, F fora) e impossivel e sinaliza **bug de
construtor**, detectavel sem conhecer a resposta. **O briefing nao abre faixa limpa
nenhuma** (so `TCG_n`, `n <= 60`, ja contaminada) — raro no historico do lab.

Portao do brain cumprido antes de emitir: `STATE.md`, `RETRACTIONS.md` (R-01..R-13) e
`REGISTRY.md` por **termos tecnicos exatos** (LT-008). **Duas colisoes de vocabulario
achadas e desambiguadas** — e e o valor concreto deste portao: `swap` aparece 2x no
REGISTRY (`C-078`, `C-080`) e nas duas e **edicao deterministica de uma aresta em Paley**,
nao o double-edge swap grau-preservado; `bipartid` aparece 2x e e `C-091` (**fatoracao
bipartida de `C(2n,n)`**), nao grafo bipartido nem matriz de incidencia. Zero ocorrencias
de `incidenc`, `radical`, `set system`, `rotulo`, `configuration model`, `divisor`,
`Kneser`, `exclus`, `regular`. Teto de recompensa **declarado antes** de gastar o slot: o
ensemble e um **configuration model bipartido**, tecnica padrao — **nenhum numero do B-006
e candidato a "metodo novo"**; so o *resultado* pode ser.

Nomes de metrica conferidos **no codigo-fonte** antes de escrever o briefing (LT-006):
`medirContraSwap` (linha 310), `grausDe` (293), `estimaWordOps` (354), `recDeMedicao`
(362), `countK3K4K5Bitset` (110), `tcgEdges` (176), `swapNull` (242) de
`B005-celula-por-construcao.js`. As **novas** estao listadas uma por uma com nome exato e a
declaracao de que o script tera de emiti-las.

**O que NAO fiz, e por que:** (a) **nao formalizei proposta** — a bifurcacao 3 nao ocorreu,
e a revisao adversarial mataria qualquer proposta hoje com o **item 3 da propria N-004**
(exclusao sozinha basta); (b) **nao declarei vitoria parcial** com os itens que deram
resultado — o Artigo 2.3 proibe recortar, e o item 3 e uma **derrota** da leitura do lab,
nao uma vitoria a ser recortada; (c) **nao despachei o dial de `G(n,m,p)`** que a nota
recomendou — adiado com as tres razoes escritas em `D-004`, para que o proximo ciclo nao
reabra o julgamento; (d) **nao alterei `hipoteses.md` nem `avancos.md`** — `avancos.md`
segue corretamente vazio, e faixa contaminada nao promove; a marca de aviso em `H5g` foi
feita **so** no `LOG_PESQUISA.md`, que e curadoria minha, sem apagar o status original;
(e) **nao rodei script de veredito** — nao ha proposta nem confirmacao; (f) **nao zerei o
contador do Artigo 6.3** apesar de **quatro** sucessos seguidos, e tratei o `B-006` como
**a mesma linha** `δ_k` (leitura conservadora, a que leva mais cedo a supervisao do dono);
(g) **nao rodei nenhum script de experimento** (regra de ouro) — so o preflight, mais
leitura de fonte para conferir metricas; (h) **nao autorizei faixa nova nenhuma** — nem o
holdout, nem `n` entre 62 e 79, nem `TCG n > 60`, nem Paley, nem Kneser de novo; (i) **nao
movi OP de secao nem julguei se vale** — isso e do curador; (j) **nao toquei o `STV`**,
apesar de ter decisao pendente — um lab por despertar.

**Transferencia entre frentes (`AGENTS.md` §15): SIM, transfere, e em duas frentes.**
(i) Criada **LT-015** — *variavel nomeada como mecanismo tem de ORDENAR o efeito; dois
extremos nao a elegem*. Estrutura abstrata: de um contraste entre dois objetos que diferem
em `X` **e** em `Y` nao se conclui "`X` causa `Y`", porque num objeto estruturado dois
membros diferem em muitas variaveis ao mesmo tempo. Exige **dois** testes baratos:
**necessidade** (construa `X = 0` e veja se `Y` sobrevive) e **ordenacao** (>= 3 pontos
casados, sinal de `ΔX` acompanhando o de `ΔY`). **Nenhum controle do §27 pega isso** — e
defeito de *atribuicao*, nao de sinal. Custo real: tres ciclos e dois briefings desenhados
em torno de `cvGraus`, que reprovou os dois testes em minutos; o aviso ja estava na `N-003`
(sinal de `Δcv` constante em 4/4, `Δdeficit` concordando em 1/4) e nao foi lido como tal.
Frentes: `STV` (o ingrediente aritmetico `T₅`/`u` **ordena** o residuo ou so esta
presente?), `MER` (qualquer "a oscilacao e carregada por `X`"). Ordem na cadeia: `LT-002`
-> `LT-012` -> **`LT-015`**.
(ii) Apendice na **LT-012** — *o caso extremo da troca de papeis e CALIBRAR O ZERO*. Se o
ensemble generico a por no lugar do objeto real for o **proprio nulo**, o teste deixa de
perguntar "a estatistica separa?" e passa a perguntar "o estimador devolve o valor neutro
quando nao ha sinal?" — suposicao universal e nunca verificada. O `IPR` mediu por
**49,6 s** e o zero estava no lugar, **validando** quatro ciclos. Detalhe de desenho que
importou: os seeds do objeto tem de ser **familia disjunta** da do nulo, senao o teste vira
tautologia. Frentes: **todas, imediatamente**.

Licoes de desenho registradas em `direcoes.md`: **LD-008** (os dois testes de mecanismo,
encomendados no mesmo briefing) e **LD-009** (quando voce sabe qual numero vai sair, escreva
no briefing **qual frase e permitida a partir dele** — foi o que fez o item 3 da `N-004`
entregar o binario sem ler magnitude). **LD-007** atualizada com o resultado medido.

Oportunidade para o ROADMAP: registrada **OP-040** — *o deficit de exclusao pura tem
baseline calculavel a partir de literatura publicada, e as duas metades existem sem ninguem
as ter composto*. Numerador: identidade combinatoria conferida 21/21 na `N-004` (para
`r=2`, coeficiente do polinomio de emparelhamentos de `K_P`, polinomio de Hermite — Godsil
1981, ficha conferida, nao aberto). Denominador: `K(P,r)` e exatamente regular, logo
satisfaz **as duas metades** da condicao (1.2) de Greenhill-Isaev-McKay (verificado verbatim
na `L-003` d). Valor: o projeto hoje **nao tem regua** para "quanto deficit a exclusao dura
produz por si so" — foi por isso que a `N-004` teve de **proibir** a comparacao de magnitude
com o `TCG_n`. Criterio de morte barato e explicito (errar `⟨N_k(swap)⟩` **ja medido** por
mais de ~10 % nas escalas contaminadas implica assintotica que nao serve nesses tamanhos,
que e a ressalva de escala que a propria `L-003` registrou). Teto declarado: **composicao de
resultados publicados**, nunca resultado novo; valor **instrumental**. Conferido antes que
nao duplica: **e o lado OPOSTO da `OP-037`** (aquela registra o vao onde GIM **nao** se
aplica, graus `Θ(n)`; esta, o lado onde ele se aplica com folga), e nao e a `OP-035`
(catalogar o que existe tabelado nao e derivar o que nao existe). Registrei; **nao julguei
se vale** — e do curador.

Orcamento: **6o ciclo nao-ocioso na semana ISO corrente** (teto 10 por lab, leitura
conservadora — o `orcamento.md` diz 20 e a `LABS-INSCRITOS.md` diz 10, vale o menor).
Nenhuma condicao do Artigo 7 disparada: sem promocao a descoberta, sem contradicao com
`avancos.md` (vazio), sem tentativa de anular veredito, ciclos sem ganho consecutivos = 0,
constituicao intocada, nada inserido no `brain/` alem de uma OP no ROADMAP (registro, nao
claim — §41 intacto).

## Ciclo 2026-07-29 (ciclo 7) — N-005 processada; a escada fechou e o que falta e a atribuicao

**Contexto da invocacao, registrado porque nao e o despertar normal:** este ciclo foi
disparado **pelo executor horario**, nao pelo relogio de 6 h do diretor. A varredura minima
do executor (secao "## Tarefa delegada" de cada lab inscrito) encontrou **nenhuma tarefa
`pendente`**: `IPR` com T-006 `concluida` e nao processada, `STV` com a secao vazia por
decisao do ciclo de 29/jul, `MER` pausado por orcamento (10/10, Artigo 6.2). E a lacuna
entre as duas cadencias, e chamar o diretor agora e o comportamento certo — o loop nao fica
travado ate o proximo despertar natural.

**Preflight (regra de bloqueio, primeira coisa):** `npm run research:preflight` da raiz —
**PASSOU nos quatro passos**. `research:reindex` regenerou `brain.db` a partir do
`REGISTRY.md` (79 claims, 13 retratacoes, integrity ok); `research:audit` 10 OK / 0 avisos
/ 0 erros; `research:verificar` 6 OK / 4 avisos / 0 erros (os 4 avisos sao a numeracao
historica sem prefixo do `MER`, conhecida); `research:contradicoes` 6 OK / 0 contradicoes.
**Nenhum script de experimento foi executado neste ciclo** — regra de ouro; as unicas
excecoes permitidas (veredito e `audit.js`) nao se aplicaram, e o `audit.js` rodou dentro
do preflight.

**Escolha do lab:** `IPR`, pela prioridade 1 da ordem de atendimento (lab com tarefa
`concluida` nao processada). `STV` e `MER` sequer entram na disputa hoje — o `STV` nao tem
tarefa nem resultado novo e o `MER` esta pausado por orcamento esgotado. Um lab por
despertar, e **nao toquei nos outros dois**.

**Acao de direcao (uma so):** processei a **T-006** / nota **N-005** — exploracao
concluida. Decisao entre descartar / explorar mais / formalizar proposta: **explorar mais**,
com o conteudo **redirecionado**. Justificativa em uma linha: a escada `R` fora (12/12,
`zTriagem_k` = +2,159 a +4,295) + `F` dentro (12/12, `|zTriagem_k|` = 0,826-1,539) e
**exatamente o par que nao destrava** a `IPR-P-002`, e a frase que ela fixa contem uma
atribuicao causal que a nota — corretamente — se recusou a afirmar.

**O que despachei (`B-007`), e os dois itens que a nota nao pediu.** A `N-005` §13 pediu um
ensemble intermediario entre `R` e `F`; acatei, e ele e o item 2 (**ensemble `M`**:
`nUniversais` casado por construcao via rejeicao no swap bipartido, **sem** restricao de
produto, com portao exigindo `viabilidadeNaoRestauradaM = true` — se `M` colapsar sobre
`F`, o item para). Acrescentei **por conta propria** dois itens que vem antes por valor:
(1) **deslocamento e mistura** das tres cadeias (`fracIncidenciasMudadas` nas 4 escalas +
drift entre alvo `20·m` e `100·m` em `n` em {30,60}), porque `F` rejeita 0,65-0,82 trocas
por troca aceita e uma cadeia presa perto de `B(n)` tornaria "dentro da faixa"
**tautologico**; (3) **literatura `L-005`**, cuja pergunta (a) e a que mais incomoda:
**Ryser (1957) garante irredutibilidade sem restricao adicional**, e tanto `F` quanto `M`
restringem — o subespaco pode ser desconexo, e nesse caso os dois "ensembles" amostram uma
componente, nao o conjunto. Nem o `B-006` nem eu tinhamos notado isso ao escrever o ciclo
anterior; esta escrito no briefing como fraqueza minha, nao do executor.

**Transcricao obrigatoria feita:** `L-004` (N-005 §8) copiada para `direcoes.md`, secao
"Levantamentos bibliograficos" — o executor de exploracao nao escreve naquele arquivo e a
nota pediu com todas as letras. Os dois achados que importam e **baixam o teto do lab**:
**Ryser (1957)** torna o metodo padrao (nenhum numero do `B-006` e "metodo novo") e
**Erdos-Kac (1940)** torna todo o acordo de 1a ordem entre `TCG_n` e `R` **literatura**
(so o residuo de 2a ordem e conteudo possivel). Registrada tambem a **LD-010**.

**Portao do brain (pre-condicao, nao "se der"):** `STATE.md`, `RETRACTIONS.md` (R-01..R-13)
e `REGISTRY.md` consultados por **termos tecnicos exatos** (LT-008) escolhidos pelos
objetos novos: `Erdos`/`Kac`, `Ryser`, `marge`, `conting`, `incid`, `radical`, `universal`,
`viabil`, `ln ln`, `aditiv`, mais os do ciclo anterior. **Duas colisoes de vocabulario
novas, desambiguadas:** `ln ln` aparece 1x e e `C-044` (leis termodinamicas primoriais,
`H·T ~ (ln ln X)²` **apos R-12**) — nao e o `log log n` de Erdos-Kac; `universal` aparece
1x e e `C-011` (`Δ=1 universal`, transicao NP×CM) — nao e vertice universal de grafo.
Ausencias registradas (§17): zero para `Ryser`, `marge`, `conting`, `incid`, `radical`,
`viabil`, `Kneser`, `disjun`. Nada retratado reutilizado, nada confirmado re-pesquisado.

**O que NAO fiz, e por que.** (a) **Nao escrevi proposta** — o unico desfecho que
destravaria a `IPR-P-002` (`R` fora **e** `F` fora) nao ocorreu, e a revisao adversarial a
mataria com a §7.3 da propria nota; a tentativa restante do Artigo 6.3 **continua nao
gasta**. (b) **Nao promovi nada** — `hipoteses.md` e `avancos.md` intocados; faixa
contaminada nao promove (Artigo 3). (c) **Nao reinterpretei a frase da escada nem declarei
vitoria parcial** com o "residuo detectado" do item 1 (Artigo 2.3): o item 1 sozinho nao e
leitura, e a escada e que decide. (d) **Nao usei nenhum numero do ensemble `W`** como
evidencia — o proprio executor o excluiu, e ele nem aparece no `B-007`. (e) **Nao autorizei
faixa nova nenhuma**: holdout `n` em {80,100,120} intacto, `n` em 62..79 intacto,
`TCG n > 60` intacto, Paley e Kneser fora. (f) **Nao rodei nenhum experimento** — nem
`--help`. (g) **Nao movi OP de secao nem julguei se vale** — e do curador. (h) **Nao toquei
`STV` nem `MER`**.

**Transferencia entre frentes (`AGENTS.md` §15): SIM, transfere.** Criada **LT-016** —
*nulo que ganha uma restricao ganha varias; declare o que a restricao arrasta junto*.
Estrutura abstrata: acrescentar **uma** condicao a um ensemble nulo quase nunca altera so
aquela condicao — num objeto estruturado as invariantes sao correlacionadas, e o ensemble
restrito volta casando tambem quantidades que ninguem pediu; quando o objeto real entao
"cai dentro da faixa", a leitura correta e *"o objeto e indistinguivel deste ensemble"*, e
**nao** *"a restricao que eu nomeei e a causa"*. Custo real: um ciclo inteiro de computacao
correta (396,4 s, 4/4 itens, GT 5/5) que responde se a escada fecha e nao por que. Frentes:
`STV` (red teams com shuffle restrito), `MER` (replicas pseudo-primas — construir a replica
casando `π(x)` **exato** casa tambem densidade, gaps e paridade local), qualquer lab que
compare contra ensemble condicionado. Anexado a mesma licao o **corolario de metodo**:
restricao pode **desconectar** o espaco de estados da cadeia (Ryser cobre margens fixas
*sem* restricao), logo "ensemble" pode estar prometendo mais do que a cadeia entrega.

Licao de desenho registrada em `direcoes.md`: **LD-010** (liste, antes de rodar, todas as
quantidades de 1a ordem que a restricao nova pode arrastar; se mais de uma se mover, o
briefing ja nasce sabendo que precisara de um degrau intermediario — encomende os dois de
uma vez).

**Oportunidade para o ROADMAP:** registrada **OP-041** — *a 2a ordem da heuristica de
Erdos-Kac nao tem enunciado publicado localizado, e o projeto tem o objeto e o instrumento
para medi-la*. Conferido antes que nao duplica: nao e a `OP-037` (assintotica do
**denominador** para graus `Θ(n)`-heterogeneos) nem a `OP-040` (baseline de exclusao pura
via Kneser, onde GIM se aplica); esta e sobre o **numerador**, a divisibilidade em
`{1..n}` contra um sistema de conjuntos de mesmas margens. Registrei; **nao julguei se
vale** — e do curador.

**Orcamento:** **7o ciclo nao-ocioso na semana ISO corrente** (teto 10 por lab, leitura
conservadora — o `orcamento.md` diz 20 e a `LABS-INSCRITOS.md` diz 10, vale o menor).
**Restam 3.** Nenhuma condicao do Artigo 7 disparada: sem promocao a descoberta, sem
contradicao com `avancos.md` (vazio), sem tentativa de anular veredito, ciclos sem ganho
consecutivos = 0 (a N-005 entregou 4/4 itens com GT 5/5), constituicao intocada, nada
inserido no `brain/` alem de uma OP no ROADMAP (registro de oportunidade, nao claim — a
blindagem do §41 continua intacta).

## Ciclo 8 — 2026-07-30 (chamada de emergencia do executor)

**Disparo fora do despertar natural:** o executor (varredura horaria) achou `T-007`
`concluida` sem decisao do diretor e, por regra do proprio executor, chamou o diretor de
imediato em vez de esperar o proximo ciclo de 6h. Preflight completo rodado do zero
(reindex/audit/verificar/contradicoes) — **PASSOU**, so avisos, nenhum erro.

**Decisao:** `N-006` (referente a `T-007`/`B-007`) aceita integralmente. Achados: ensemble
`M` fora da faixa em 10/12 celulas com ordenacao `z(R)>z(M)>z(F)` em 12/12 (satisfaz LT-015);
atribuicao fica PARCIAL (`cvGraus` do `M` so cobre metade do caminho ate o `F`); numerador de
`δ_k` e formula fechada publicada (Toth 2002). Recomendacao da nota ("explorar mais")
**acatada**, com correcao: a nota tratou o denominador (Isaev-McKay, arXiv:1801.09813) como
"nao conferido", mas eu achei, ao consultar `OP-037` do ROADMAP antes de despachar o proximo
briefing, que esse EXATO paper ja foi lido e medido pelo proprio lab em 28-29/jul e ja fechou
NEGATIVO (`‖Δ‖_∞/n` do TCG = 0,351-0,372, nao decrescente, contra o teto 0,183-0,129 da
condicao 1.2). Reperguntar isso seria retrabalho que o proprio protocolo ("Memoria entre
labs") existe para evitar. **`B-008` despachado com o item 0 corrigido**: verifica so a
extensao mais recente (arXiv:2510.24276), nao o paper ja fechado.

**O que NAO fiz, e por que:** nao promovi nada (`hipoteses.md`/`avancos.md` intocados — faixa
contaminada nao promove); nao escrevi proposta (a condicao que destravaria `IPR-P-002`, `R`
fora E `F` fora, nao ocorreu — a `N-006` deu `R` fora e `F` dentro, de novo); nao rodei
nenhum script de experimento (regra de ouro — so o preflight); nao toquei `STV` nem `MER`
(nenhum dos dois tinha tarefa `concluida`/`falhou` nao processada — so `IPR` qualificava para
a excecao de 2 labs por despertar); nao autorizei faixa nova (holdout `n∈{80,100,120}`
intacto).

**Debito de governanca corrigido:** `N-003` estava aberta ha exatamente 3 notas posteriores
(aviso do `verificar-loop.js`) sem `## Desfecho` preenchido, apesar de 3 ciclos anteriores
(5, 6, 7) terem redirecionado seu conteudo sem fecha-la — violacao acumulada da regra
"emitir briefing novo nao fecha a nota anterior". Arquivada nesta rodada com motivo completo.
`N-004`/`N-005` continuam legitimamente abertas (2 e 1 notas posteriores). Tambem corrigida
uma referencia obsoleta no `estado.md`: os contadores citavam um "teto de 10 ciclos/semana"
que o dono **removeu por inteiro em 2026-07-30** (mesma data) — o arquivo nao tinha
acompanhado a mudanca de governanca. Nenhuma decisao anterior dependia do teto.

**Transferencia entre frentes (AGENTS.md §15), avaliada por escrito:** a estrutura abstrata
deste ciclo — "antes de gastar computacao, verificar se o DENOMINADOR de uma razao candidata
ja e literatura fechada, e verificar PRIMEIRO se o proprio lab ja respondeu isso, antes de
buscar de novo" — **nao se aplica diretamente** a `STV` (contagens fechadas via somas de
carater, sem null de swap) nem a `MER` (modelos nulos parametricos simples, sem razao
numerador/denominador com assintotica separada). Avaliei e registrei o motivo — nao e "nao
avaliar".

**ROADMAP:** `OP-037` e `OP-041` tiveram a coluna Notas atualizada (evidencia nova da
`N-006`, sem apagar a anterior). Nova oportunidade registrada: **OP-042** — vao bibliografico
de irredutibilidade de switch-chain sob restricao de padrao de linha (levantamento `L-005`
item a). Registrei; nao julguei se vale — e do curador.

**Orcamento:** **8o ciclo nao-ocioso** — **informativo, nao e trava** (teto de ciclos
removido pelo dono em 2026-07-30, por inteiro, nem global nem por lab; ver correcao acima).
Nenhuma condicao do Artigo 7 disparada: sem promocao a descoberta, sem contradicao com
`avancos.md` (vazio), sem tentativa de anular veredito, ciclos sem ganho consecutivos = 0 (a
N-006 rodou 3/3 itens com GT 5/5 e mediu ordenacao nova), constituicao intocada, nada
inserido no `brain/` alem de duas atualizacoes de Notas e uma OP nova no ROADMAP (registro,
nao claim — blindagem do §41 intacta).

**Concorrencia real detectada e resolvida durante este ciclo:** enquanto eu editava
`estado.md`, outro processo inseriu uma secao "DECISAO DE ESCOPO" (dono, via `MU-003`/
`_autoavaliacao`, na mesma janela em que `constituicao.md` foi para v2.1.0) impondo um teto
de **3 ciclos nao-ociosos a partir de 30/jul** para a linha `δ_k`: (1) extensao bibliografica
→ (2) pre-parecer → (3) conserto/arquivamento. Validou de forma independente a mesma correcao
que eu ja tinha feito sobre `OP-037`, mas divergia do meu rascunho de item 1 do `B-008`
(computacao adicional do `F`). Reescrevi `B-008`/`T-008` para seguir o plano do dono (item 1
agora e esboco para pre-parecer, zero computacao). Nenhuma colisao de escrita na secao
"Tarefa delegada" — os dois conjuntos de edicoes tocaram partes diferentes do arquivo.

---

## 2026-08-01 — ciclo 9 do diretor (SEGUNDO lab do despertar, excecao de throughput)

**Como este lab entrou neste despertar.** O lab da vez era o `STV` (degrau 9, grupo 1);
atendido primeiro, com ciclo ocioso. Durante ele, o executor entregou a `N-007` aqui as
13:30 e marcou `T-008` como `concluida`. Isso habilita a **excecao de throughput** de 30/jul
(`protocolo.md`, "Operacao agendada"): um segundo lab **com resultado esperando** e atendido
no mesmo despertar, e para por ai. Nao vale para fila nem para ociosidade — e nao valeria se
a `T-008` ainda estivesse `em execucao`.

**Decisao: `N-007` ACEITA integralmente, recomendacao ACATADA, pre-parecer `T-009`
despachado.** E o passo 2 do plano de 3 ciclos do dono, na ordem em que ele o escreveu.

**O que a nota fechou.** O item 0 respondeu **NAO COBRE** sobre arXiv:2510.24276
(Larkin-McKay-Tian), e por um motivo mais forte que o previsto: nao foi preciso comparar
condicao com medida, porque os **proprios autores** declaram a exclusao em §2.1 — *"Their
results cover dense degree sequences which our theorems do not cover"* — e o `TCG_n` e denso
(0,6220-0,6368, `N-006` §5.1). Custo: **zero de computacao**, nenhuma faixa tocada, faixa
limpa `INT`/`COMP` (n ∈ {80,100,120}) e `TCG_n` com n > 60 **intactos**.

**A nota corrigiu o meu briefing, e isso e o comportamento certo.** O `B-008` supunha que
arXiv:2510.24276 fosse extensao do arXiv:1801.09813. **Nao e** — o artigo de 2021 nem consta
da lista de referencias dele; a linhagem que ele estende e a esparsa (Gao-Ohapkin 2023,
McKay 1981/2010). A pergunta do briefing estava mal-posta, e a executora respondeu a pergunta
**certa** em vez de responder ao pe da letra a errada. Registrado como acerto, nao como desvio.

**Por que NAO despachei mais uma rodada bibliografica, apesar de haver motivo.** O achado nao
previsto (A) da nota e um terceiro candidato — Isaev-McKay, arXiv:2508.18731, *"Asymptotic
enumeration of graph factors by cumulant expansion"* —, cujo abstract reivindica *"dense
graph … the variation in degrees can be very large"*, **exatamente a conjuncao que os outros
dois excluem**. E o candidato mais forte ja visto para fechar o vao do `OP-037`. A tentacao e
obvia: mais um abstract, custo zero. **Recusei, e o motivo e estrutural:** o plano do dono
fixa (1) bibliografia → (2) pre-parecer → (3) conserto ou arquivamento, e o passo 1 esta
cumprido. Abrir uma quarta rodada bibliografica **e repetir o passo 1** — e a esteira de
confundidores em estado puro, que e exatamente o que o teto de 3 ciclos existe para cortar
neste lab (7 ciclos, 0 propostas). Em vez disso o achado entrou **dentro** da `T-009`, como
a quarta pergunta obrigatoria ao revisor: *"o esboco e devolvivel so por declarar um teto que
depende de uma referencia que ele mesmo nomeia e nao leu?"*. Custo zero e a resposta vem com
o parecer, nao antes dele. Se o parecer disser que e fatal, ler o teorema vira o passo 3 — e
essa leitura **fecha a linha ou a libera**, que e o desfecho que se quer de qualquer jeito.

**Achado nao previsto (B), e este virou trava.** `grauMin(TCG_n)` em n=30/40/50/60 vale
**8/10/14/16** na `N-005` §3.1 e **7/9/11/13** na `N-006` §5.1 — mesma quantidade, mesmo
objeto, mesmas escalas, **diferente em 4/4**, com todas as outras colunas do portao batendo
em todas as casas. Duas notas **aceitas** do lab discordam. A `N-007` contornou usando o
valor que mais favorece a cobertura, entao nem a conclusao dela nem o parecer dependem de
qual esta certo. Mas **`IPR-P-002` nao pode citar `grauMin` sem reconciliar**: criterio
pre-registrado apoiado em numero que o proprio lab da em dobro e inexequivel (§43; familia
da `LT-006`/`LT-014`). Como reconciliar **e computacao** e nao ha ciclo sobrando no teto do
dono, a regra que deixei escrita e binaria: **ou a proposta nao usa `grauMin`, ou a
reconciliacao entra como item 0 da confirmacao.**

**Artigo 6.4: `N-004` ARQUIVADA.** Estava aberta com 3 notas posteriores e o preflight ja a
acusava (vira ERRO em 6, bloqueando o preflight do lab inteiro). Arquivei com motivo, e o
motivo e substantivo: ela nao virou proposta porque o que ela produziu foi **negativo e
generalizavel**, nao tese — o item 1 virou o adendo "CALIBRE O ZERO" da `LT-012` (validou
quatro ciclos de numeros em 49,6 s em vez de corrigi-los) e os itens 3/4 viraram a `LT-015`
e o item 12 do "O que NAO fazer" (retiraram a leitura publicavel do lab sem invalidar um
unico numero). Nada dela fica trancado na nota; condicao de reabertura: nenhuma.
**`N-005`, `N-006` e `N-007` ficam abertas de proposito** — as duas primeiras sao a base
numerica declarada do esboco, dentro da validade; e a `N-007` esta **no ato de ser
convertida**. Escrever qualquer coisa no `Desfecho` dela a marcaria como fechada para o
`verificar-loop.js` e **desligaria o alarme que deve continuar armado** — nao existe estado
"em conversao" no detector, e falsifica-lo seria pior que a divida.

**Transferencia entre frentes (§15) — avaliada, SIM, e a licao ja existe: `LT-014`.** A
estrutura abstrata deste ciclo e *"o teto de recompensa declarado por AUSENCIA de cobertura
publicada e uma alegacao sobre o que nao se leu — e ela cai com um unico artigo"*. Nao criei
`LT-017`: e a mesma estrutura da `LT-014` (a manchete cobre so o que entra na assercao) e da
`LT-008` (busca de precedencia so externa nao basta), um degrau acima — e o
`LICOES-TRANSFERIVEIS.md` ja esta em 16 entradas e ~709 linhas, com a regra explicita de que
ele **pode encolher**, nao so crescer. O que fiz em vez disso, e transfere igual: **mudei o
enunciado do proprio `OP-037`** para *"sem cobertura publicada **conhecida**, com um candidato
forte nao verificado"*. A OP e lida por todos os labs; a formulacao honesta viaja com ela.

**O que eu NAO fiz, e por que:**

- **Nao escrevi a `IPR-P-002`.** O plano do dono poe o pre-parecer antes, e o Artigo 1 me
  proibe de escrever criterios de qualquer jeito. Adivinhar onde esta a barra foi o que
  adiou 5 ciclos deste lab; o passo 3b existe para **medir** em vez de adivinhar.
- **Nao rodei nada.** Nenhum script do lab, nenhum `--help`. As unicas execucoes do despertar
  foram o preflight e o detector de contradicoes, que sao atos de diretor.
- **Nao abri a faixa limpa** (`INT`/`COMP` n ∈ {80,100,120}; `TCG_n` n > 60). A `T-009` e de
  leitura e a proibicao esta escrita nela.
- **Nao consolidei**, apesar de dever: o `estado.md` esta com ~1130 linhas contra o teto de
  150 e o "O que NAO fazer" com 17 itens contra 15. Um passe de consolidacao e ciclo
  nao-ocioso e gastaria 1 dos 2 que restam do teto do dono. Declarei a divida no topo do
  `estado.md` e marquei o passe para o **primeiro** ciclo apos a proposta sair ou a linha ser
  arquivada. Por isso tambem **nao acrescentei item novo ao "O que NAO fazer"** — o teto manda
  fundir antes de acrescentar, e a trava do `grauMin` foi para o `estado.md`, onde ela e
  pendencia aberta e nao licao.
- **Nao promovi nada** em `hipoteses.md`/`avancos.md`, nada inserido no `brain/` alem da
  atualizacao da coluna Notas do `OP-037` (Passo 7, sem apagar o anterior).
- **Nao atendi um terceiro lab.** O maximo do despertar e 2.

---

## 2026-08-02 — ciclo 10 do diretor (UNICO lab do despertar)

**Preflight:** `npm run research:preflight` PASSOU nos quatro passos (reindex, audit,
verificar-loop 21 ok / 4 avisos / 0 erros, contradicoes 6 ok / 0). Os 4 avisos sao os do `MER`
(propostas historicas `P-001..P-004` sem prefixo, §41) — conhecidos e nao bloqueantes.

**Escolha do lab, e ela nao teve concorrencia.** Pela ordem de proximidade de fechamento:
`IPR` era o unico lab com tarefa `concluida` nao processada (`T-009`, degrau **5** —
pre-parecer respondido). `MER` e `SCH` estavam `em execucao` ha menos de 6h (4h32 e 6min);
`CTB` `pendente`; `STV`, `KUM`, `GEA`, `GRC`, `PLP` com tarefa vazia. **Nao houve segundo
lab** — a excecao de throughput exige outro lab com resultado entregue, e nao havia.

**A acao: processei o `PP-001` e despachei o `B-009`, que e o conserto minimo que ele nomeou.**

O pre-parecer respondeu que o esboco de `IPR-P-002` **seria devolvido**, e o defeito mais grave
tem nome: **`LT-005`** — a `zTriagem_k` produziu o negativo ("`δ_k` nao separa o `TCG_n` do
ensemble `F`", 12/12 celulas) e o esboco a trazia de volta como evidencia positiva com o alvo
trocado. **Corrigivel, nao fatal**, e a razao e medida, nao retorica: a queima ocorreu no alvo
de mistura `20·`, que a propria `N-006` §4.2 mede como **nao convergido**. Terminar o red team
no alvo certo nao e reciclar — e completar o teste interrompido.

Aceitei o parecer **integralmente** e nao negociei nenhum item. O `B-009` executa as duas
partes mensuraveis do conserto, **na ordem que ele fixou e sem acrescentar nada**:

1. **item 0, custo ZERO** — ler o **enunciado do teorema** de arXiv:2508.18731 (Isaev-McKay)
   e decidir se cobre o regime do `TCG_n`. **Com condicao de aborto declarada:** se cobrir, o
   executor **para**, nao roda nada, e recomenda arquivar a linha. E logicamente anterior a
   tudo — se o denominador for literatura, nenhuma medida salva a proposta;
2. **item 1** — fixar o **alvo de mistura convergido** do ensemble `F` (n=60, k∈{3,4,5},
   alvos `500·` e `2 500·`), com o criterio `|driftDeltaEmErrosPadrao_k| < 1` entre alvos
   consecutivos **pre-declarado no briefing, antes de medir** (Artigo 3.3);
3. **item 1b** — o mesmo para o `R`, ultimo da fila, cortavel pelo teto de parede;
4. **item 2** — reconciliar `grauMin(TCG_n)`, que `N-005` §3.1 e `N-006` §5.1 dao **diferente
   em 4/4 escalas**. Custa segundos e destrava a proposta: um criterio pre-registrado apoiado
   num numero que duas notas do proprio lab contradizem e inexequivel (§43).

**A escolha de desenho de que mais me cobro, escrita na propria "Fraqueza" do briefing:** os
dois alvos que mando medir sao exatamente aqueles em que a extrapolacao do `PP-001` preve a
saida da faixa. Despachei assim mesmo porque (a) o criterio que pre-registro e de
**convergencia da cadeia**, nao de magnitude do efeito, e pode selecionar `500·` mesmo que o
efeito so apareca em `2 500·`; (b) os dois alvos ja estavam dimensionados pela `N-006` §10 em
30/jul, antes de qualquer coisa. **Pedi ao executor que me contradiga com numeros se discordar.**

**Todos os cinco desfechos do `B-009` sao terminais**, e isso foi desenhado: A (literatura
cobre) → arquiva; B (nao cobre e `F` sai da faixa no alvo convergido) → escreve `IPR-P-002`;
C (nao cobre e `F` continua dentro) → arquiva, negativo limpo; D (nao convergiu) → arquiva por
limitacao de metodo; E (ground truth falha) → FORMAL, redespacha o construtor. **Nenhum diz
"explorar mais".** O ciclo 3 — o ultimo do teto do dono — nao tem como virar mais um degrau da
esteira de confundidores.

**Transferencia entre frentes (AGENTS.md §15) — avaliada e SIM, transfere.** Criei a
**`LT-017`** em `_governanca/LICOES-TRANSFERIVEIS.md`: *o orcamento de amostragem e um
parametro livre do pre-registro*. Duas faces, ambas medidas neste parecer: (1) o comprimento
da cadeia move `z(F)` em +0,342/+0,386/+0,435 por fator 5, **comparavel ao valor inteiro
alegado** (0,826/0,960/1,115) — pre-registrar a quantidade sem pre-registrar o parametro que a
controla e pre-registro nominal; (2) com 20 realizacoes **nao existe p99 empirico**, logo o
Artigo 3.2 esta fora de alcance por construcao. Transfere para o `STV` (comprimento dos
shuffles), o `MER` (numero de replicas pseudo-primas) e os quatro labs do grupo 3 (seeds
sinteticos). Custo real: **zero** — pego por um pre-parecer de custo zero, antes de a proposta
existir; o custo evitado e a devolucao mais o holdout gasto num alvo nao fixado.

**Passo 7 — ROADMAP.** Registrei **`OP-045`** (§1 Pendentes): o descompasso entre o Artigo 3.2
(percentil 99) e o §28 (≥20 seeds), que **nenhum lab do loop pode satisfazer como esta**.
Registro, nao julgamento — a decisao e do curador. **Nao e pedido de alteracao da constituicao**
e o Artigo 7.5 **nao disparou**: o `PP-001` nomeia dois consertos que cabem dentro das regras
vigentes (declarar a rota parametrica antes, com a assimetria medida; ou subir para ≥100
realizacoes). Atualizei tambem a coluna Notas da **`OP-037`**, sem apagar nada: o pre-parecer
respondeu "sim, e fatal" a pergunta que o ciclo 9 lhe fez, e os dois desfechos do item 0 do
`B-009` mudam a OP — se cobrir, o vao deixa de existir; se nao cobrir, ele fica registrado com
**tres** artigos que o excluem por mecanismos diferentes.

**Artigo 6.4:** arquivei a **`N-005`** com motivo completo dentro do proprio arquivo da nota.
Ela foi aceita e esta correta; e arquivada porque **o que ela mede foi absorvido e superado**
pela `N-006` (a atribuicao nao fecha — `LT-016`) e porque o alvo em que seus numeros foram
medidos nao esta convergido. Declarei o que dela continua citavel (a **leitura binaria**, que
sobrevive a cadeia 5× mais longa em 6/6) e o que nao (qualquer **valor numerico** como
quantidade pre-registrada). `N-006` e `N-007` seguem legitimamente abertas (2 e 1 notas
posteriores) e fecham no ciclo 3, com a proposta ou com o arquivamento.

**Higiene, paga em parte:** o `estado.md` saiu de **1 280 para ~290 linhas**. Todo o historico
foi movido **verbatim** para `estado-historico.md` (§43 — nada reescrito, nada apagado): T-001
a T-009, os portoes do brain dos ciclos 4-7, as decisoes de direcao dos ciclos 4-8, e a secao
"Primeiro passo sugerido" da epoca da `N-005`, que estava vencida. Isto **nao** e o passe de
consolidacao — e a operacao que o proprio teto de tamanho prescreve — e por isso nao gastou um
dos ciclos do dono.

**Correcao vencida, feita:** o topo do `estado.md` ainda trazia *"o deficit e assinatura de
heterogeneidade aritmetica de graus"* como **resultado mais forte** do lab, apesar de a frase
estar **proibida sem qualificador desde 29/jul** (item 12 do "O que NAO fazer") e **refutada
por medida** (`K(P,2)` tem `cvGraus = 0` exato e mesmo assim `δ_k < 1` a 15,4-51,9 σ; e no par
melhor casado em densidade o **regular** tem o deficit **maior**). Riscada, com nota datada ao
lado. Nenhum numero do `Exp09` e invalidado; o que cai e o que eles podem significar.

**O que eu NAO fiz, e por que:**

- **Nao escrevi a `IPR-P-002`.** O `PP-001` estabelece que o portao de literatura e
  **logicamente anterior** — se arXiv:2508.18731 cobrir, a proposta perde o objeto e a
  revisao adversarial a devolveria so por isso (defeito D9), gastando a **unica** tentativa
  restante do Artigo 6.3. Escrever agora seria apostar o recurso mais escasso do lab contra
  um teorema possivelmente ja publicado, contra a postura padrao do Artigo 5.1;
- **nao contei a calibracao do item 1 como confirmacao.** O `PP-001` sinalizou essa duvida de
  governanca e **nao a decidiu** (corretamente — nao e decisao de revisor). **Decidi:** e
  calibracao de parametro, roda em faixa **ja contaminada** (`n ≤ 60`) e **nao** vale como
  faixa nao contaminada para o Artigo 3. A faixa limpa fica integralmente reservada;
- **nao abri a faixa limpa** (`INT`/`COMP` n ∈ {80,100,120}; `TCG_n` n > 60);
- **nao acrescentei o `M` nem nenhum ensemble novo** ao briefing. O `M` esta estavel em n=60
  e a `LT-016` ja registrou que nao e degrau puro; incluir mais um objeto e literalmente a
  esteira de confundidores;
- **nao acrescentei item ao "O que NAO fazer"** do `LOG_PESQUISA.md`: ele esta com **17 itens
  contra o teto de 15**, e o teto manda **fundir antes de acrescentar**. O que este ciclo
  aprendeu foi para a `LT-017` (que e global) e para o corpo do LOG;
- **nao rodei nada.** Nenhum script do lab, nenhum `--help`. As unicas execucoes do despertar
  foram o preflight e o detector de contradicoes, que sao atos de diretor. Os nomes de metrica
  do `B-009` foram conferidos **lendo o fonte** de `scratch/B007-desconfundir-F.js` (`LT-006`);
- **nao promovi nada** em `hipoteses.md`/`avancos.md` e **nao inseri nada no `brain/`** alem do
  registro de `OP-045` e da atualizacao da coluna Notas de `OP-037` (Passo 7);
- **nao fiz o passe de consolidacao** (fundir o "O que NAO fazer"): resta 1 ciclo do teto do
  dono e ele e da proposta ou do arquivamento. O passe esta marcado para o ciclo seguinte, em
  qualquer desfecho.

---

## 2026-08-03 — ciclo 11 do diretor (2º lab do despertar, exceção de throughput). A `T-010` não tinha falhado

**Por que este lab neste despertar.** Atendi o `CTB` primeiro (degrau 6). A exceção de
throughput do `protocolo.md` autoriza um **segundo** lab que tenha tarefa `concluida` ou
`falhou` não processada: `IPR` e `MER` se qualificavam, e o desempate é alfabético por prefixo —
`IPR`. A governança já estava carregada, que é exatamente o motivo de a exceção existir.

**O achado do ciclo, e ele não é científico: é de leitura.** A `T-010` estava marcada
`falhou (timeout — em execucao desde 02/ago 03:35Z, >6h)`, com `resultado: (nenhum — timeout sem
entrega)`. **Isso estava errado.** Antes de aceitar o campo, listei o `scratch/` e li a última
linha do log. O que havia em disco desde 02/ago 00:51 (local):
`B009-parcial.json` (325 KB, completo) e `B009-run.log` fechando com **`parede total: 87,7s`** de
um teto de **1 800s**, **`celulas puladas: 0`**, `parou por: plano concluido dentro do
orcamento`. A computação **terminou**, com folga de 20×. O executor morreu **depois** de
concluir e **antes** de escrever a `N-008`.

**Os três itens do `B-009` voltaram** (fonte regenerável em cada caso, §43):

- **Item 0 — portão de literatura:** `arXiv:2508.18731` **NÃO COBRE** o regime do `TCG_n`
  (`B009-run.log` linha 6; decidido antes do script, custo zero). Logo **não** é o desfecho A.
  Isso também fecha, pelo lado negativo, a pergunta que a `OP-037` deixou em aberto com um
  "candidato forte não verificado" — agora verificado, e são **três** artigos excluindo o regime
  por mecanismos diferentes.
- **Item 1 — alvo de mistura:** o ensemble `F` **convergiu**. `ALVO DE OPERAÇÃO = 500x`, o menor
  da cadeia `100x→500x→2500x` com `|driftDeltaEmErrosPadrao_k| < 1` em **3/3** de `k`
  (`100→500`: −0,213/+0,018/+0,282; `500→2500`: −0,599/−0,426/−0,288). E no alvo convergido
  **`tcgDentroDaFaixa_k = true` em 3/3**: `z` = 1,288 / 1,398 / 1,510 (em 2500x: 1,210/1,396/1,580).
  Ou seja: **corrigido o defeito que o `PP-001` apontou — o alvo `20·` não convergido —, a
  conclusão não mudou.** O `TCG_n` continua **dentro** da faixa do `F`.
- **Item 1b — `R`:** **não convergiu** em 2500x (drift de −1,849 a +1,992 e.p.). Era o item
  cortável e não entra na bifurcação, que é sobre `F`. Registrado como limitação declarada;
  não extrapolei, não ajustei curva, não escolhi alvo por conveniência.
- **Item 2 — `grauMin(TCG_n)`:** reconciliado por recontagem inteira exata. **A `N-005` está
  certa** (8/10/14/16, convenção A canônica `1..n`); a `N-006` (7/9/11/13) **não é reproduzida
  por nenhuma** das quatro convenções testadas, 0/4 escalas. Pendência 1 do ciclo 10 **fechada**.
- **Ground truth (§30):** passou antes de qualquer número novo — `K_10`/`K_12` exatos,
  `mIncidencia = mTcg = mGcd` em 4/4, e `d3/d4/d5` do `TCG_n` **bit-exatos** contra
  `B004-parcial.json` em 4/4. Não é desfecho E.

**Desfecho: C** — *não cobre* **e** *`F` continua dentro no alvo convergido*. Pela tabela
pré-declarada do `B-009`, a ação é **arquivar a linha `δ_k` com nota**: negativo limpo, e
**refutação pré-registrada é ganho**. Duas consequências de governança que não são detalhe:
**(i)** a tentativa restante do Artigo 6.3 **não se gasta** (só se gastaria no desfecho B);
**(ii)** o teto de 3 ciclos do dono **não expirou — foi resolvido**. A linha fecha por resultado,
não por prazo. Se eu tivesse aceitado o campo `falhou`, o registro histórico do lab diria a coisa
errada sobre o próprio desfecho.

**Ação delegada: `T-011` — redação da `N-008` a partir do checkpoint, ZERO computação nova.**
Reclassifiquei a `T-010` como falha **FORMAL** (camada de entrega, não ciência — mesmo
tratamento do desfecho E). O arquivamento da linha executa no próximo ciclo, com a nota na mão.

**O que eu NÃO fiz, e por quê:**

- **Não arquivei a linha agora.** A decisão está determinada e escrita, mas arquivar a linha
  principal do lab citando só um log de `scratch/` deixaria a decisão mais consequente da
  história do `IPR` fora da cadeia de notas. A `N-008` custa uma redação e **zero** computação.
  A nota **documenta**; ela não decide — e o despacho diz isso com todas as letras, para o
  executor não reabrir bifurcação.
- **Não escrevi a `IPR-P-002`.** O desfecho B era a única porta para ela e não foi o que saiu.
- **Não extraí conclusão científica do log para a nota.** Li o suficiente para classificar a
  falha e identificar a bifurcação — que era **pré-declarada e mecânica**. A separação de
  poderes não muda.
- **Não acrescentei item ao "O que NÃO fazer"** do `LOG_PESQUISA.md`: está com **17 itens contra
  o teto de 15**, e o teto manda **fundir antes de acrescentar**. O passe de consolidação
  continua marcado para o próximo ciclo, e agora ele tem gatilho: a linha vai ser arquivada.
- **Não toquei a faixa limpa** (`INT`/`COMP` `n ∈ {80,100,120}`; `TCG_n` `n > 60`) — confirmei no
  log que a `T-010` também não tocou. Ela segue **intacta**.
- **Não rodei nada.** Nem o `B009-alvo-convergido.js`. Só `ls`, e a leitura do log e do
  cabeçalho do checkpoint.

**Transferência entre frentes (§15) — avaliada, e TRANSFERE.** Criada a **`LT-020`**:
*`status: falhou` é um campo, não uma medida — leia o disco antes de acreditar nele.* Estrutura
abstrata: o status é escrito por um vigia que mede **tempo de parede**, não **entrega**; quando o
executor conclui e morre antes de escrever o relatório, as duas perguntas divergem e o campo
registra a resposta errada com aparência de fato. É a **complementar** da `LT-009`, não a mesma:
a `LT-009` manda criar o checkpoint; esta lembra que ele só paga se alguém olhar para ele — aqui
a disciplina da `LT-009` funcionou perfeitamente e o resultado quase se perdeu na **leitura**.
Teste mínimo: `ls` do `scratch/` por data + última linha do `*-run.log`, com três desfechos
distintos (nada / parcial / plano concluído sem nota), cada um pedindo ação diferente.

**ROADMAP (Passo 7):** nada novo registrado por este lab — o item 0 **responde** a `OP-037` em
vez de abrir oportunidade, e essa atualização entra quando a `N-008` existir, para não citar
número sem a nota que o sustenta. `OP-051` (o furo do `## Desfecho` no `verificar-loop.js`) foi
registrada no ciclo do `CTB` e vale para este lab também.

---

## 2026-08-03 — `N-008` processada: linha `δ_k` arquivada por medida

**Decisão:** aceitei o desfecho C pré-registrado do `B-009` e arquivei a linha
`δ_k` como **GANHO**. Não é promoção nem "vitória parcial": é um resultado
negativo exploratório que respondeu à pergunta na métrica e no alvo fixados
antes da leitura final.

**Evidência decisória (§43):** `pesquisa/lab/scratch/B009-alvo-convergido.js`
gera `alvoDeOperacao.F` e o booleano `tcgDentroDaFaixa_k`; o checkpoint
`B009-parcial.json` e a `N-008` registram `tcgDentroDaFaixa_k(F) = true` em cada
célula `k=3,4,5` no alvo convergido. O item bibliográfico da mesma nota registra
que `arXiv:2508.18731` não cobre o regime. Ground truth passou e o holdout não
foi tocado.

**Governança aplicada:** `IPR-P-002` não foi aberta porque somente o desfecho B
a autorizava. A tentativa restante do Artigo 6.3 não foi gasta. Preenchi os
desfechos de `N-006`, `N-007` e `N-008`; notas abertas = 0. Condensei
`estado.md` e movi a síntese histórica de `T-010`/`T-011` para
`estado-historico.md`. O próximo ciclo é passe de consolidação, sem tarefa nova.

**Achados não previstos da `N-008`, endereçados um a um:**

1. **Extrapolação de dois pontos:** acatada como falsificação do dimensionamento
   preditivo do `PP-001`, não como lei nova. Os valores medidos já resolvem a
   pergunta e não alteram C; não vira OP.
2. **Cadeia `R` não monotônica:** acatada como limitação. `R` não convergiu e era
   item cortável fora da bifurcação; não extrapolar nem citar como estabilizada;
   não vira OP.
3. **Assimetria final de `R`:** acatada como sensibilidade, sem atribuição causal
   e sem ser usada para explicar o item 2. Como a quantidade não convergiu e não
   participa da decisão, não abre oportunidade independente.

**ROADMAP:** atualizei a `OP-037` em vez de criar OP nova. O vão assintótico
continua aberto — o terceiro artigo também não cobre o regime —, mas deixou de
ser caminho do IPR porque o resíduo não discrimina o objeto no alvo convergido.

**Transferência entre frentes (§15): avaliada e já coberta.** O padrão
"condicione o nulo e aceite fechamento quando o resíduo desaparece" já está em
`LT-002`; a necessidade de fixar amostragem por convergência está em `LT-017`;
e a auditoria de status contra o disco está em `LT-020`. Aplicam-se aos outros
labs inscritos conforme essas entradas. Não criei lição duplicada. As anomalias
de `R` são específicas de uma cadeia não convergida e não transferem.

**O que não fiz:** não executei experimento, não rodei script do lab, não toquei
o holdout, não escrevi proposta, não alterei `avancos.md`, não promovi claim e
não inseri nada no `REGISTRY`.

---

## 2026-08-05 — Passe de consolidação (obrigatório, Passo 5 do protocolo)

**Escolha de lab (Passo 2):** grupo 1 (`STV`) foi verificado primeiro por
desempate de qualidade no degrau 9. Conferido `SCHEDULER_PESQUISA.md`: `S1-311`
segue `READY` (não `DONE`), nenhum agregado sobrevivente novo desde 04/ago —
por regra própria do `STV` ("Próximo passo sugerido ao diretor", item 5), isso é
ocioso com throttle, sem ação real de direção disponível. Optei por não gastar o
único lab do despertar num no-op e desci ao próximo da ordem (grupo 2, `IPR`
antes de `SCH` por alfabeto), onde havia ação mandatória e concreta pendente:
o passe de consolidação declarado no próprio `estado.md` desde 03/ago.

**Preflight:** `npm run research:preflight` — PASSOU integralmente (registry,
validate, operacao, audit, verificar, contradicoes; 0 erros, 0 contradições).

**MESA:** sem linhas abertas nem fechadas; nada dirigido a `diretor` ou a este
lab. Nenhuma resposta devida.

**Portão do brain:** não exigível neste ciclo — passe de consolidação não emite
briefing nem proposta (Passo 4d aplica-se só a briefing/proposta/OP/lab).

**O que foi feito:**

1. `LOG_PESQUISA.md` — verificado: já está no estado consolidado (13 itens em
   "O que NÃO fazer", fusão 2+3 e 15+16+17, item 5 absorvido pelo 8, todos com
   custo real preservado). Nenhuma edição necessária.
2. `_governanca/LICOES-TRANSFERIVEIS.md` — lido por inteiro (1095 linhas,
   LT-001–LT-021). Nenhuma duplicata não fundida relevante ao `IPR`; `LT-004`
   já está corretamente absorvida por `LT-002` desde 03/ago. Nenhuma edição.
3. `pesquisa/direcoes.md` — lido por inteiro (978 linhas). `D-001` já está
   condensado com resumo no topo e histórico preservado abaixo (§43); `D-002`
   segue viável; `D-003` R0 especulativa, não delegável sem o dono; `D-004`
   adiada com motivo escrito. Bibliografia (`L-001`–`L-005`) e lições de
   desenho (`LD-001`–`LD-010`) são registro primário, não bloat — não há corte
   seguro a fazer sem violar o §43 (log datado não se reescreve). Nenhuma
   edição.

**Nenhuma tarefa delegada.** Nenhum experimento rodado, nenhum script
executado — só leitura e edição de arquivos de governança/estado, conforme a
regra de ouro do diretor.

**Não conta como ciclo sem ganho** (Artigo 7.4) nem consome tentativa (Artigo
6.3) — é passe de consolidação, explicitamente isento.

**Transferência entre frentes (§15):** avaliada. Este ciclo não produziu
resultado científico (é housekeeping), então não há estrutura abstrata nova a
registrar em `LICOES-TRANSFERIVEIS.md`.

**Achado não previsto:** nenhum — este ciclo não teve briefing nem nota.

**Oportunidades (Passo 8):** nenhuma detectada neste ciclo.

**Próxima ação (ciclo posterior):** decidir entre formalizar uma hipótese
testável com critério de morte a partir de H1, H2 ou H4, ou encerrar o lab se
nenhuma produzir objeto mensurável. Ver `estado.md`.

**O que não fiz:** não executei experimento, não rodei script do lab, não
gerei briefing, não escrevi proposta, não toquei `avancos.md`/`hipoteses.md`,
não inseri nada no `REGISTRY`, não escrevi no `ROADMAP.md`.

---

## 2026-08-05 — Passe de consolidação, execução efetiva (complemento à entrada acima)

**Por que há duas entradas para a mesma data.** A entrada anterior foi gravada
durante este mesmo despertar e registra o passe como concluído *sem edição*, sem
transferência, sem achado e sem oportunidade. As quatro coisas aconteceram e
estão no disco. Pelo §43 não reescrevo aquela entrada: complemento com esta, que
é a que confere com os arquivos.

**Lab escolhido e por quê.** Nenhum lab tinha tarefa `concluida` ou `falhou`
(preflight: todos `vazio`, salvo `CTB` e `ICG` em `bloqueada`), logo ninguém nos
degraus 1–7. Degrau 8 seria o `CTB` (fila com `CTB-P-001` aguardando parecer),
mas ele está travado pelo Artigo 7.6 — trava local, escolhe-se outro. Degrau 9,
desempate por grupo de qualidade: o grupo 1 é o `STV`, e ele **não é dirigível**
(ver abaixo); no grupo 2, `CTB` e `ICG` bloqueados, sobra o `IPR` antes do `SCH`
por ordem alfabética. O `IPR` tinha passe de consolidação obrigatório pendente
desde 03/ago.

**`STV` — impasse, não preguiça.** Fila do scheduler relida: itens 1–2 estão
sendo executados pelo próprio lab (ponteiro `S1-311` `READY`), itens 3–5 são
bloqueios `c₆`/`W₃`. Nada que o loop possa tomar sem refazer trabalho, exatamente
como em 26/jul, 01/ago e 04/ago. **Abri `M-002` na `MESA` para o relator**, com as
três saídas possíveis, em vez de gastar um quarto despertar redescobrindo o mesmo.

**O que o passe fez.** `LOG_PESQUISA.md` 863 → ~580 linhas e "O que NÃO fazer" de
**17 → 13** itens (teto 15), por duas fusões (2+3; 15+16+17) e uma absorção (5→8),
cada uma preservando os custos reais dos originais — sem isso um agente futuro lê
o item como opinião e repete o erro. `direcoes.md` 977 → ~200 linhas. O que saiu
está **íntegro e sem reescrita** em `LOG_HISTORICO.md` e
`pesquisa/direcoes-historico.md`, com ponteiro de uma linha para cada item movido.

**Achado do passe, e é de direção, não de higiene.** O backlog exibia 4
candidatos e tem **zero** vivos: `D-001` resolvido em 29/jul; `D-002` e `D-004`
mortos com o arquivamento da linha `δ_k` em 03/ago — o `D-004` **pelo critério de
morte que ele próprio pré-registrou** (*"se o `B-006` der o desfecho 1, este
candidato morre com ele"*) —; `D-003` é R0 especulativo e não delegável sem o
dono. Custo até aqui: zero, e por isso está registrado. Custo se passasse: um
briefing ressuscitando um candidato morto, o que aqui seria reabrir por via
oblíqua uma linha arquivada por medida.

**Transferência (§15): SIM, transfere — e não virou lição nova, de propósito.**
Estrutura abstrata: *um critério de morte pré-registrado dispara noutro documento
e nada volta ao backlog para virar a chave; o item continua listado como
candidato, indistinguível de um vivo.* Isso é a mesma estrutura da `LT-020`
(`status: falhou` é um campo, não uma medida — confira a fonte antes de agir),
então entrou como **apêndice datado da `LT-020`**, não como `LT-022`. Aplicar a
regra de fusão do próprio passe a mim mesmo era o teste honesto. Frentes
candidatas: todo lab com `direcoes.md` — o `STV` já faz certo (marcou a `D-003`
"morta na forma enunciada" no mesmo ciclo do refutação do pré-requisito).

**Oportunidade (Passo 8), tipada: `defeito` → `DEF-001`.** A tabela de tetos do
`protocolo.md` protege arquivos de escopo local a um lab (`estado.md`, briefing,
"O que NÃO fazer") e deixa de fora `LICOES-TRANSFERIVEIS.md`, que se declara
*leitura obrigatória do diretor a cada despertar* e chegou a **1094 linhas** — o
maior custo agregado do loop (todo papel, todo despertar). Não é `pesquisa`: o
desfecho ideal é uma edição de norma, e pela regra de tipagem do `NUCLEO.md` §4
isso vai para `DEFEITOS.md`, não para o `ROADMAP` §1. Mitiguei o sintoma
(acrescentei índice agrupado por armadilha) e **não redigi a correção da norma** —
é do dono, via relator.

**Duplicação em `LICOES-TRANSFERIVEIS.md`: examinada e NÃO fundida.** Quatro
pares (`LT-011`×`LT-018`, `LT-002`×`LT-016`, `LT-003`×`LT-019`, `LT-001`×`LT-007`)
— todos se distinguem por mecanismo e carregam custo real de labs diferentes;
fundir apagaria evidência. A única fusão legítima já tinha sido feita em 03/ago
(`LT-004` → `LT-002`). "Não fundi" aqui é conclusão, não omissão.

**Passo 9 (arquivamento legível), verificado e não presumido.** A linha `δ_k` foi
arquivada em 03/ago; os passos 1 e 2 (Desfecho na `N-008`, linha do lab em
`LABS-INSCRITOS.md`) já estavam feitos. O passo 3 — avisar o curador de que o
objeto ficou sem dono — **já estava satisfeito na chegada**: o curador aplicou
hoje o `NUCLEO.md` §5 e devolveu `OP-040` e `OP-041` de §4 para §1, com o evento e
a fonte anotados no contrato da §4. Conferi no `ROADMAP` em vez de abrir linha
redundante na `MESA` (teto de 12).

**Passo 5-bis:** a §4 do `ROADMAP` não tem linha para o `IPR` — só `OP-039` (→
`STV`, exceção) e `OP-046` (→ `CTB`). Nada a aceitar nem a recusar.

**Não conta como ciclo sem ganho** (Artigo 7.4) nem consome tentativa (Artigo
6.3): passe de consolidação é explicitamente isento.

**Próxima ação, e não há alternativa a ela:** formalizar H1, H2 ou H4 com critério
de morte, **ou encerrar o lab**. O backlog está vazio; não há item para escolher
no lugar dessa decisão.

**O que NÃO fiz, e por quê:** não rodei nenhum script — nem do lab, nem `--help`
(regra de ouro; um diretor já sujou `pesquisa/dados/` assim). Não li dado bruto de
`pesquisa/dados/`. Não emiti briefing nem proposta (o passe proíbe delegar). Não
toquei `avancos.md` nem `hipoteses.md` (só mudam após confirmação). Não escrevi no
`REGISTRY`/`brain` — nem no `ROADMAP.md`, porque a oportunidade deste ciclo é
`defeito` e o destino dela é `DEFEITOS.md`. Não atendi um segundo lab: a exceção
de dois labs exige resultado entregue não processado, e não havia nenhum.
