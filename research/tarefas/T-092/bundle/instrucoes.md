---
id: bundle:7d690702-2bbc-40ac-8ea3-d855c340c393:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:7d690702-2bbc-40ac-8ea3-d855c340c393
---

# Instrucoes

Proposta pelo executor de T-091, confirmada por agente-2. Motivo declarado: `RES-T-091` secao 9 limitacao 1 declara que a fracao 0,083951 e o fator 53,26 em `mu` valem para UMA faixa e que nada foi medido em outra, e `m2_ec_detrended.cpp:98` fixa `MAX_P = 10^7`, isto e a escala da corrida original desse fonte e dez vezes a de `T-091`; o instrumento ja existe e aceita o teto por argumento (`./divap.exe 10000000 100000`), entao o custo e de reexecucao e nao de construcao; sem isso, qualquer leitura que transporte a fracao de `10^6` para a escala em que os fontes rodaram assume estabilidade que nenhuma fonte mediu — o mesmo defeito de escala que `OP-310` registrou noutra medicao CRITERIO DE MORTE: morre se a fracao de divergencia em `p<=10^7` diferir de 0,083951 por mais de 0,01, e nesse caso o resultado e que a fracao nao e transportavel entre escalas e o numero de `T-091` descreve so a sua faixa NAO promover claim e nao escrever em obsidian/.


---

### Nota de montagem (agente-cientifico etapa 0, agente-2, 2026-08-26)

Escrita por quem montou, que e quem vai executar. Nao altera o objetivo nem o criterio de
morte acima — os dois vieram da proposta do executor de `T-091`, confirmada por `agente-2`.

#### 1. O objetivo e o criterio de morte NAO estao truncados aqui

`OP-138` mede que `propor.js` corta campo de proposta na primeira quebra de linha. **Conferi
este caso e ele nao ocorreu.** Comparei `objetivo`, `morte` e `porque` de `tarefa.md` contra
`research/tarefas/T-091/outbox/propostas.md:39`, `:40` e `:41` (bloco
`### tarefa: medir a mesma divergencia ... p<=10^7`): os tres campos sao de UMA linha na
proposta e chegaram inteiros.

#### 2. Portao de precedencia — o que existe, e a cerca que ele impoe

Varri `legacy/brain/REGISTRY.md`, `legacy/brain/.research/RETRACTIONS.md` (21 linhas) e
`legacy/brain/.research/STATE.md` por **constante e termo exato**, com `grep -F` (lista
literal, sem regex de tema): `0.083951`, `0,083951`, `6590`, `6.590`, `10^7`, `10000000`,
`compute_ap_fast`, `compute_ap`, `divergencia_ap`, `divap`, `m2_ec_detrended`, `MAX_P`,
`78498`, `664579`, `cornacchia`, `eisenstein`, `0.11828358`, `6478`. **Zero em todos os
dezoito.** Varri depois os vizinhos: `0.894`, `0,894`, `0.96`, `C-013`, `theta_EC`, `θ_EC`.

Registro o limite da propria varredura, porque `OP-093`, `OP-247`, `OP-253` e `OP-377` medem
que lista de grafias sem canone produz negativo que e artefato da lista: **este negativo vale
para as 24 grafias acima e nao mais que isso.**

O que aparece:

```
REGISTRY.md:101 | C-013 | θ_EC(Σa_p/√p, detrend linear) = 0.894 | ⚠️ | Drift residual é logarítmico | 14/mai |
REGISTRY.md:22  - **Claims retratados**: C-012, C-013 (R-09, R-10) ...
RETRACTIONS.md:14 R-09 | ... "Σa_p/√p é soma correta para M₂ EC" | ... | C-012, m2_generic_run.cpp
RETRACTIONS.md:15 R-10 | ... "θ_S1=0.363 confirma GRH via soma convergente" | ...
```

`RETRACTIONS.md` vai ate `R-13` e **nenhuma linha dela cita `C-013`**: `R-09` nomeia `C-012` e
`R-10` retrata `θ_S1=0.363`, que e outra estatistica. O resumo do `REGISTRY` em `:22` diz o
contrario da tabela em `:101`. Essa contradicao ja e achado registrado — `OP-053` — e **nao e
sua para arbitrar**.

**A cerca, entao, e a mesma que a montagem de `T-091` impos e voce a herda inteira:** `C-013`
esta em `⚠️`, nem confirmado nem retratado, e a leitura conservadora e a que nao promove.
Esta tarefa mede o **instrumento** — a fracao de primos em que os dois motores devolvem
inteiros diferentes —, nao o valor de `θ_EC`. Voce **nao** conclui nada sobre `0.894`, nao o
confirma, nao o retrata e nao o compara com `0.96`.

#### 3. O custo em `10^7` NAO e dez vezes o de `10^6` — leia isto antes de compilar

A proposta afirma que o custo *"e de reexecucao e nao de construcao"*. A primeira metade e
verdadeira e a segunda esconde um fator que medi na leitura do fonte congelado, e que e o
principal achado desta montagem.

`ref_ap`, o oraculo de `divergencia_ap.cpp:248-258`, e **O(p) em tempo e O(p) em memoria**:
faz `qrbuf.assign(p, 0)`, preenche os residuos quadraticos com um laco `i <= (p-1)/2`, e
depois varre `x` de `0` a `p-1`.

Na **Fase 1** ele e barrado por `REF_MAX` — a linha `:299` diz `if (p > REF_MAX) break;` —,
que e o segundo argumento, e por isso a linha de comando da proposta passa `100000`.

Na **Fase 2** ele **nao e barrado por nada**. A linha `:372` diz
`if (af != ad || na > 1 || nr > 1) { ar = ref_ap(p); ... }`, dentro do laco que percorre
`primes` inteiro ate `MAXP`. Em `p <= 10^6` isso deu 6.595 chamadas
(`tabelas/saida_divergencia.txt`, Fase 4) e o run inteiro levou 50,8 s.

Em `p <= 10^7`, com a fracao de divergencia perto de `0,084` sobre `pi(10^7) = 664.579`, a
contagem esperada de chamadas fica na casa de `5,5 x 10^4`, cada uma sobre um `p` dez vezes
maior. O produto (numero de chamadas) x (custo por chamada) cresce por volta de **10 x 10 =
100 vezes**, e as chamadas dominam. **A extrapolacao ingenua de 50,8 s x 10 = 8 min esta
errada por cerca de uma ordem de magnitude: a leitura do fonte aponta horas, nao minutos.**
Nao executei nada para medir isso — a secao 0.6 do papel proibe executar durante a montagem —,
entao o numero acima e **aritmetica sobre a complexidade lida**, e nao medicao. Trate-o como
estimativa e meca o tempo real na sua rodada.

#### 4. O criterio de morte nao precisa do oraculo — decida isso conscientemente

Isto e consequencia direta de 3 e voce tem de decidir com ela na mao, nao depois.

O criterio de morte pre-registrado fala de **uma** grandeza: a fracao de divergencia em
`p<=10^7`, contra `0,083951`, com tolerancia `0,01`. Essa fracao sai da **Fase 2** —
`DIVERGEM / primos processados` —, que so chama os dois motores e **nao chama o oraculo**.
As Fases 1 e 4 foram extras que `T-091` acrescentou por conta propria; `RC-T-091` registra
que o oraculo *"nao foi pedido pela tarefa"* e que e ele que da valor aquela entrega.

Voce tem duas rotas legitimas, e **as duas exigem que voce declare qual tomou e por que**:

- **rodar o instrumento como esta**, pagando o custo de 3 e entregando as quatro fases em
  `10^7`, comparaveis linha a linha com `10^6`;
- **rodar sem o oraculo da Fase 2** (por exemplo passando `REF_MAX` tambem como teto da
  chamada de `:372`, ou desligando-a), entregando a fracao que o criterio de morte pede e
  declarando explicitamente que `mu_oraculo`, os baldes contra ground truth e a Fase 4 **nao
  foram medidos em `10^7`**.

O que **nao** e legitimo e entregar so a fracao e deixar o leitor supor que as demais colunas
de `saida_divergencia.txt` tambem valem em `10^7`. `OP-310` esta congelada aqui exatamente
por esse defeito de escala, e a proposta que criou esta tarefa o cita pelo nome.

Se voce alterar o instrumento, ele e **codigo novo seu** e cai sob a secao 3 do papel: a
verificacao contra tabela conhecida (`pi(10^4)=1229`, `pi(10^5)=9592`, `pi(10^6)=78498`,
`pi(10^7)=664579`) tem de aparecer no **output**. A Fase 0 do fonte congelado ja imprime as
tres primeiras; `10^7` acrescenta uma quarta e ela precisa estar la.

#### 5. A premissa do titulo — "a escala em que m2_ec_detrended.cpp de fato rodou" — nao esta medida

Conferi o fonte congelado: `m2_ec_detrended.cpp:1` traz `escala 10M` no comentario de
cabecalho e `:98` traz `const int MAX_P = 10000000;  // 10M`. Isso e **o teto compilado do
programa**, e e o unico lastro do titulo desta tarefa.

`OP-310` (congelada aqui, `estado: aberta`) mede que o corpus legado da **duas escalas
incompativeis** para esse mesmo fonte: `LOG_PESQUISA.md:34` diz `10M primos` e
`resultados_m2_ec_2026-05-14.md:54` diz `26s, 664K primos`, fator ~15. A propria `OP-310`
registra que as duas sao *"compativel, nao medido"* — `10M` sendo o teto e `664K` sendo
`pi(10^6)` de um run anterior —, e que **nenhum dos dois binarios foi executado** para
decidir.

**Consequencia para a sua entrega:** `MAX_P = 10^7` autoriza dizer *"a escala que o fonte
compila"*. Nao autoriza dizer *"a escala em que ele de fato rodou"*, que e o que o titulo da
tarefa diz. Escreva a frase que a evidencia sustenta e registre a diferenca. Voce **nao**
arbitra `OP-310`: decidir qual das duas fontes legadas descreve o run e outra tarefa, e
tentar fecha-la aqui seria alargar escopo.

#### 6. O que voce herda de `RES-T-091`, e os dois defeitos que ainda estao la

`RES-T-091` e `RC-T-091` estao os dois congelados. **`RC-T-091` esta `aberta` e nenhum dos
dois consertos menores dela foi aplicado** — conferi no texto congelado de `RES-T-091`:

- o titulo (`:13`) ainda diz *"fica 53 vezes acima do verdadeiro"*, quando `:237` do proprio
  corpo distingue `52,26 acima` de `vale 53,26`. **Nao repita a grafia do titulo.** Se citar a
  razao, cite `mu_fast/mu_oraculo = 53,257`; se citar o excesso, `52,257`;
- `:298` ainda diz que `cornacchia`, *"medido, ele nao e"* a origem da divergencia.
  `RC-T-091` achado 2 mede que essa frase e mais forte que a medicao que a sustenta:
  `cornacchia` nao **cria** a divergencia, mas **seleciona `c[0]`** e portanto qual candidato
  o pulo de `m2_ec_fast.cpp:122` torna inalcancavel. Rodando a logica de `FAST` inalterada com
  o representante de `eisenstein`, `RC-T-091` mediu `nenhum-candidato` caindo de `6.589` para
  `6.478` e `mu` de `0,12853071` para `0,11828358`, com `1.809` primos em que o `a_p` muda.

Isso importa para o **seu** numero: `RC-T-091` conclui que `0,083951` **nao e transportavel
nem entre faixas nem entre implementacoes de decomposicao**. Sua tarefa testa a primeira
metade. Se a fracao em `10^7` bater com a de `10^6`, isso **nao** promove `0,083951` a
constante — a dependencia de representante continua de pe, medida e nao testada por voce.

`RC-T-091` tambem confere e reproduz 18 grandezas de `RES-T-091` com instrumento independente,
e confirma o `sha256 1536011459ea...0e8eaf` de `divergencia_ap.cpp`, que e o mesmo congelado
neste bundle. O instrumento que voce vai rodar ja passou por crivo externo.

#### 7. Os defeitos dos dois motores, congelados e nao seus para consertar

`OP-288` (aberta) enumera os cinco caminhos em que `compute_ap` de `m2_ec_detrended.cpp:79-89`
devolve `0` num codominio onde `a_p = 0` e a resposta certa do primo inerte. `OP-152` (aberta)
mede a mesma anatomia do lado `compute_ap_fast`, em `m2_ec_psiE.cpp`. `OP-329` (aberta,
observacao de `RC-T-091`) mede que `m2_ec_fast.cpp:159` declara `corn_ok` e `corn_fail` e
**nunca os incrementa nem os imprime** — o contador de falha foi comecado e abandonado.

Os tres estao congelados como **contexto**, nao como trabalho: instrumentar para contar nao e
instrumentar para corrigir, e consertar qualquer um deles mudaria o objeto que a comparacao
com `10^6` exige que fique identico.

#### 8. Modelo nulo — a decisao da secao 0.4 do papel, declarada e nao esquecida

A secao 0.4 exige modelo nulo quando a tarefa propoe **estatistica candidata**. Esta nao
propoe: o objeto e uma **contagem de discordancia entre duas implementacoes deterministicas**
sobre um conjunto fixo de primos. Nao ha semente, nao ha realizacao, nao ha R2 a inflar, e nao
existe replica de mesma densidade que reproduza o efeito — trocar os primos por outros numeros
muda o objeto, nao o controla.

O controle honesto ja esta pre-registrado no proprio criterio de morte: **a fracao sair da
banda `0,083951 +/- 0,01` mata a hipotese de estabilidade em escala, e ISSO E O RESULTADO** —
a fracao descreve so a faixa de `T-091`. Registro a decisao para que a ausencia nao se leia
como esquecimento.

#### 10. Uma exclusao que a primeira montagem desta rodada errou, e o conserto

Registro porque o registro e o controle que a etapa 0 tem. A primeira passagem do `build`
declarou `research/migracao/propriedade.md` nas DUAS tabelas — Arquivos, onde a ferramenta a
pos sozinha por Wikilink normativo de `agente-cientifico.md`, e Exclusoes, onde eu a pus.
Conferi o bundle produzido: `prova-contexto.md:42` a lista em Fontes incorporadas com
193.463 B, isto e, **a linha de Arquivos venceu e a exclusao era falsa** — o bundle teria
afirmado que excluiu o que congelou. E exatamente o defeito que `OP-175` mede noutro
manifesto, e ele chegou a esta ordem por `papel_alvo` declarado.

Consertei removendo a linha da tabela de Arquivos e reconstruindo o bundle. O digest que
congela este bundle e o da SEGUNDA construcao; a primeira nao foi assinada e nao existe como
contexto. `OP-175` continua aberta: nao a fechei, so nao a repeti aqui.

#### 9. Fronteira desta tarefa

Voce mede **uma** coisa: a fracao de primos `p <= 10^7` em que os dois motores de `a_p`
devolvem inteiros diferentes, e se ela fica a menos de `0,01` de `0,083951`.

Voce **nao** arbitra `C-013`, **nao** compara `0.894` com `0.96`, **nao** arbitra `OP-310`,
**nao** conserta `OP-288`, `OP-152` nem `OP-329`, **nao** aplica os consertos menores de
`RC-T-091` em `RES-T-091` (o alvo esta fora da sua outbox e a revisao e de outro ator), e
**nao** promove `0,083951` a constante caso ela se confirme.

Os dois `.cpp` de `legacy/labs/curvas_elipticas_schoof/codigo/` sao byte a byte identicos aos
congelados (mesmos `sha256 4a367ad3...` e `f2c17abe...`, medidos com `sha256sum` sobre os
quatro arquivos) e por isso ficam nas Exclusoes: congelar as duas copias seria dual-copy sem
ganho, e a escolha nao muda resposta nenhuma. Nenhum dos dois aparece em
`research/migracao/propriedade.md`, logo permanecem **legados**, e o caminho pedido esta em
`legacy/`, que e onde a ausencia resolve (secao 0.1 do papel, `OP-025`).

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
