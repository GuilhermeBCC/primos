---
id: bundle:086a9208-07f3-4c67-a8b8-995c07f45dd8:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:086a9208-07f3-4c67-a8b8-995c07f45dd8
---

# Instrucoes

Proposta pelo executor de T-088, confirmada por agente-1. Motivo declarado: T-088 mediu que os dois fontes implementam a MESMA formula de detrend (S2 - mu*pi(X), secao 4.1 do resultado) mas motores de a_p DIFERENTES (fast L99 cornacchia+fallback, detrended L81 eisenstein; teto de busca de ponto L103 x<200 contra L68 x<min(p,1000)), e mu e a media de a_p/sqrt(p) sobre a faixa inteira, logo taxas de falha diferentes produzem mu diferentes sem que nada no output acuse; OP-288 ja mede que compute_ap devolve 0 em cinco caminhos de falha num codominio onde a_p=0 e o valor certo do primo inerte, entao a falha e indistinguivel da resposta; sem isso, comparar 0.894 com 0.96 como a mesma medida em duas escalas assume uma concordancia que nenhuma fonte do bundle mediu CRITERIO DE MORTE: morre se a contagem de divergencias for zero em toda a faixa, e nesse caso o resultado e que os dois motores concordam e a comparacao de theta entre os dois runs nao herda esse risco; morre tambem se algum dos dois nao puder ser portado sem alterar a semantica dos cinco caminhos de retorno 0 que OP-288 enumera, e nesse caso o resultado e qual caminho impediu NAO promover claim e nao escrever em obsidian/.


---

### Nota de montagem (montador-contexto, agente-3, 2026-08-21)

Escrita por quem montou, sobre o que a montagem mediu. Nao altera o objetivo nem o criterio
de morte acima — os dois vieram da proposta `PROP-T-088`, confirmada por `agente-1`.

#### 1. O objetivo e o criterio de morte NAO estao truncados aqui

`OP-138` mede que `propor.js` corta campo de proposta na primeira quebra de linha, e tres
bundles ja tiveram de repor texto por isso (T-056, T-058, T-088). **Conferi este caso e ele
nao ocorreu.** Comparei `objetivo`, `morte` e `porque` de `tarefa.md` contra o bloco
`### tarefa: contar em quantos primos...` de `research/tarefas/T-088/outbox/propostas.md`:
os tres campos sao de UMA linha na proposta e chegaram inteiros. Registro a conferencia para
que voce nao gaste rodada procurando texto escondido — nao ha.

#### 2. Portao de precedencia — o que existe, e a cerca que ele impoe

Varri `REGISTRY.md` (285 linhas), `RETRACTIONS.md` (21) e `STATE.md` (70) por **constante e
termo exato**, com `grep -F` (lista literal, sem regex de tema): `compute_ap_fast`,
`compute_ap`, `cornacchia`, `eisenstein_bf`, `find_point`, `divergenc`, `x<200`,
`min(p,1000)`, `0.894`, `0.96`. Contagens: **zero em tudo, exceto `0.894`, com 1 linha em
`REGISTRY.md`**:

```
REGISTRY.md:101 | C-013 | θ_EC(Σa_p/√p, detrend linear) = 0.894 | ⚠️ | Drift residual é logarítmico | 14/mai |
```

`C-013` **nao esta retratado**. `RETRACTIONS.md` vai ate `R-13` e nenhuma linha cita `C-013`:
`R-10` retrata `θ_S1=0.363`, que e outra estatistica. O resumo do `REGISTRY` diz o contrario,
e isso ja e achado registrado — `OP-053`, estado `em_tarefa`. Nao e seu para arbitrar.

**A cerca, entao:** `C-013` esta em `⚠️`, nem confirmado nem retratado. Pelo §2 do papel
`montador-contexto` a leitura conservadora e a que **nao promove**, e ela vale nos dois
sentidos aqui. Esta tarefa mede o **instrumento** — se dois motores de `a_p` concordam —, nao
o valor de `θ_EC`. Voce **nao** conclui nada sobre `0.894`, nao o confirma, nao o retrata e
nao o compara com `0.96` como se fossem a mesma medida: e exatamente essa comparacao que a
tarefa existe para instrumentar, e faze-la seria supor o que se quer medir.

#### 3. O que a montagem ja mediu nos dois fontes — confira, nao refaca do zero

Isto esta aqui por `OP-027`: achado que nao viaja junto com o bundle nao alcanca quem
executa. Li os dois fontes congelados e registro o que **a leitura** ja resolve, para que a
sua rodada gaste tempo na **execucao**, que e o que a tarefa pede.

**Os dois motores de decomposicao de Eisenstein sao o MESMO algoritmo.** `eisenstein_bf` de
`m2_ec_fast.cpp:69-78` e `eisenstein` de `m2_ec_detrended.cpp:28-37` sao linha a linha a
mesma busca (`for ss` enquanto `ss*ss<=p`, `disc=4p-3ss^2`, `sd=round(sqrt(disc))`, teste
`sd*sd==disc` com `(-ss+sd)%2==0`, guarda `t>=ss` e verificacao `ss^2+ss*t+t^2==p`),
diferindo so no tipo (`i64` contra `long long`, identicos nesta plataforma). A frase da
instrucao *"cornacchia+fallback contra eisenstein forca bruta"* esta certa, mas o **fallback
e o proprio motor do outro**: a diferenca real e que `fast` tenta `cornacchia` PRIMEIRO
(`m2_ec_fast.cpp:99`). Se `cornacchia` devolver um par `(s,t)` diferente do que a busca por
forca bruta devolveria, a lista de candidatos muda — e e ai que a divergencia pode nascer,
nao na forca bruta.

**Cinco assimetrias medidas, todas candidatas a produzir divergencia:**

| eixo | `m2_ec_fast.cpp` (`compute_ap_fast`, L96-127) | `m2_ec_detrended.cpp` (`compute_ap`, L79-89) |
|---|---|---|
| guarda de entrada | `p<5`, `p%3==2`, `(27*D*D)%p==0` devolvem `0` (L97) | `p==2` ou `p==3`, `p%3==2`, `(27*D*D)%p==0` devolvem `0` (L80) |
| decomposicao | `cornacchia` e, so se falhar, `eisenstein_bf` (L99) | `eisenstein` direto (L81) |
| busca de ponto | inline, `for(x=1;x<200;x++)`, com atalho `p%4==3` e Tonelli-Shanks (L103-118) | `find_point`, `for(x=1;x<p e x<1000;x++)`, via `sqrt_mod` (L67-77) |
| candidatos | usa `c[6]` cru, pulando so `c[i]==c[0]` ou `-c[0]` (L121-122) | filtra `c[6]` para lista unica `u[]` **excluindo `c[i]==0`** (L83-84) |
| desempate | devolve o PRIMEIRO `c[i]` que anula (L124) | coleta todos em `res[]` e devolve `res[0]` (L86-88) |
| teto do `main` | `MAX_P=10^9` (L131) | `MAX_P=10^7` (L98) |

As guardas de entrada sao equivalentes **sobre primos** (`p<5` cobre 2 e 3), e registro isso
para que a diferenca de escrita nao vire achado falso.

**A assimetria dos candidatos e a mais provavel, e ela e exatamente `OP-288`.**
`m2_ec_detrended.cpp:84` exclui `c[i]==0` da lista de candidatos; `m2_ec_fast.cpp:121-124`
nao exclui. Onde um candidato legitimo VALE `0`, `fast` pode devolve-lo como resposta e
`detrended` cai no `return 0` final da L88 — **mesmo valor impresso, significado oposto**.
Esse e o codominio ambiguo que `OP-288` (aberta, `papel_alvo: agente-cientifico`) enumera em
cinco caminhos, e por isso a clausula 2 do seu criterio de morte fala em *"nao poder ser
portado sem alterar a semantica dos cinco caminhos"*. Consequencia direta: **contar
`ap_fast != ap` nao basta**. Um `0` de falha e um `0` de primo inerte sao o mesmo inteiro, e
a contagem crua os funde. Instrumente os caminhos de retorno `0` dos DOIS lados antes de
contar, e reporte a contagem em tres baldes — divergem em valor nao-zero; um devolve zero e
o outro nao; ambos devolvem zero por caminhos diferentes.

**Nenhum dos dois le arquivo externo.** `grep -n '#include'` nos dois da so cabecalho de
biblioteca padrao (`cstdio`, `cstdint`, `cmath`, `vector`, `algorithm`, `chrono`). Os dois
compilam isolados, o que e o que torna o porte da clausula 2 viavel.

#### 4. Segunda copia viva dos dois fontes — nao e conflito

`legacy/labs/curvas_elipticas_schoof/codigo/m2_ec_fast.cpp` e `.../m2_ec_detrended.cpp` sao
byte a byte identicos aos congelados (mesmos `sha256 4a367ad3...` e `f2c17abe...`, medidos
com `sha256sum` sobre os quatro arquivos). Congelei a copia `brain/` pelo mesmo motivo de
`T-088`: o corpus da linhagem e o de `brain/`. **A escolha nao muda resposta nenhuma.**

Nenhum dos dois aparece em `research/migracao/propriedade.md`, logo permanecem **legados** e
o caminho pedido esta em `legacy/`, que e onde a ausencia resolve (§1 do papel, `OP-025`).

#### 5. O que voce herda sem parecer critico — declarado, nao escondido

`research/tarefas/T-088/outbox/resultado.md` esta congelado aqui e e a fonte que originou
esta tarefa. **Ele ainda NAO foi criticado**: nao existe `RC-T-088` em `research/revisoes/`
na data desta montagem, e a fila recusa servi-lo porque quem o entregou nao pode julga-lo.
Voce esta construindo sobre uma medicao que ainda nao passou pelo crivo. Isso nao a invalida
— mas se a sua execucao contradisser a secao 4.1 de `RES-T-088`, **a contradicao e resultado
seu, e nao erro seu a corrigir em silencio**. Registre e siga.

`RC-T-061` esta congelado por outro motivo: e o parecer que ja barrou uma leitura anterior
destes mesmos `.cpp`. Voce herda o que ele barrou.

#### 6. Modelo nulo — o que o §4 do papel exige aqui

O §4 exige modelo nulo quando a tarefa propoe **estatistica candidata**. Esta nao propoe: o
objeto e uma **contagem de discordancia entre duas implementacoes**, e o segundo numero
(*quanto a divergencia move `mu`*) e uma diferenca aritmetica entre dois `mu` que voce mesmo
calcula sobre os MESMOS primos. Nao ha `R²` a inflar nem replica de mesma densidade que
reproduza o efeito. O controle honesto ja esta pre-registrado na clausula 1: **divergencia
zero mata a tarefa e ISSO E O RESULTADO** — os dois motores concordam, e a comparacao de
`θ` entre os dois runs nao herda esse risco.  Registro a decisao para que a ausencia nao se
leia como esquecimento.

#### 7. Fronteira desta tarefa

Voce mede **uma** coisa: em quantos primos `p <= 10^6` os dois motores discordam, com que
anatomia, e de quanto isso move `mu = media de a_p/sqrt(p)` sobre a mesma faixa. Voce **nao**
arbitra `C-013`, **nao** compara `0.894` com `0.96`, **nao** re-executa os dois `main()` nas
escalas originais (`10^9` e `10^7`) — porte so as duas rotinas de `a_p` — e **nao** conserta
`OP-288` nem `OP-152`: instrumentar para contar nao e instrumentar para corrigir.

A faixa e `p <= 10^6`, onde `pi(10^6) = 78.498`. Os dois `main()` originais rodam em tetos
maiores; a faixa desta tarefa e a que a proposta fixou, e sair dela sem dizer que saiu e o
defeito que `OP-310` registrou noutra medicao.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
